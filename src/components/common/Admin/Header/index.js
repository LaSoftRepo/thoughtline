import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'

import { adminMessageNotifications } from 'api/websockets'
import { adminRefreshData, adminRefreshToken } from 'api/adminAuth'
import { setMessageNotification } from 'api/admin'
import { ADMIN_MESSAGE_NOTIFICATIONS as socketUrl } from 'constans/links'

import { logo, left } from 'assets/svg'
import avatar from 'assets/png/user.png'

import './style.scss'
import './global.scss'

class AdminHeader extends Component {
  constructor(props) {
    super(props)
    this.handleStartSocket()
  }

  handleStartSocket = () => {
    const messages = { command: 'fetch_notifications_about_new_messages' }

    adminMessageNotifications(socketUrl, messages, this.handleSetSuccess)
  }

  handleSetSuccess = data => {
    const { setMessageNotification } = this.props
    setMessageNotification(data)
  }

  handleRefreshToken = () => {
    const { adminRefreshData, adminRefreshToken } = this.props
    localStorage.removeItem('access')
    adminRefreshToken(adminRefreshData, this.handleRedirect)
  }

  handleRedirect = () => {
    localStorage.removeItem('refresh')
    this.props.history.push('/admin/login')
  }

  handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    this.props.history.push('/admin/login')
  }

  handleLogin = () => {
    const { adminRefreshData } = this.props
    const token = localStorage.getItem('access')

    adminRefreshData(token, this.handleRefreshToken)
  }

  componentDidMount() {
    this.handleLogin()
  }

  render() {
    const { id } = this.props.adminData
    let showBtnBack = false
    const { path } = this.props.match

    if (path === '/admin/publication/preview' || path === '/admin/news/preview') showBtnBack = true
    else showBtnBack = false

    return (
      <header className="header-auth header-admin">
        <div className="header-admin__wrapper">
          {showBtnBack ? (
            <div onClick={() => this.props.history.goBack()} className="back-to-workshop">
              <img src={left} alt="" />
              <span>Назад до майстерні</span>
            </div>
          ) : null}

          <NavLink to="/admin" className="header-logo__wrapper">
            <img src={logo} alt="" className="header-admin__logo" />
          </NavLink>
          <div className="header-admin__avatar">
            {id ? <img src={avatar} alt="" /> : null}
            <div className="header-logout__wrapper">
              <ul className="header-logout__menu">
                <li className="header-logout__item" onClick={this.handleLogout}>
                  Вийти
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminData: state.adminAuth,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminRefreshData,
      adminRefreshToken,
      setMessageNotification,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AdminHeader))
