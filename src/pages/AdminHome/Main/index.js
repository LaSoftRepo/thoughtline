import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, Route, NavLink, Redirect } from 'react-router-dom'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import { adminPublicationNotification } from 'api/websockets'
import { setNotifications } from 'api/admin'

import Administrators from 'components/Admin/Administrators'
import AdminPublication from 'components/Admin/AdminPublication/index'
import AdminNews from 'components/Admin/AdminNews'
import Users from 'components/Admin/Users'
import AdminDiscussion from 'components/Admin/AdminDiscusion'
import AdminPoll from 'components/Admin/AdminPoll'

import './style.scss'

class Main extends Component {
  constructor(props) {
    super(props)

    this.state = {
      count: 0,
    }

    this.handleStartSocket()
  }

  handleStartSocket = () => {
    const data = { command: 'fetch_admin' }

    adminPublicationNotification(data, this.handleSetSuccess)
  }

  handleSetSuccess = data => {
    const { content } = data
    const { setNotifications } = this.props
    this.setState({ count: content })

    setNotifications(data)
  }

  render() {
    const { is_superuser } = this.props.adminData
    const { content } = this.props.postNotifications
    const { counter } = this.props.messageNotif

    let url = this.props.match.path.split('/')
    url = url[url.length - 1]
    const users = classnames('admin-list__link', { 'admin-active': url === 'admin' })
    const newAdmin = classnames('admin-list__link', { 'admin-active': url === 'admins' })
    const messages = classnames('admin-list__link', { 'admin-active': url === 'messages' })
    const publication = classnames('admin-list__link', { 'admin-active': url === 'publication' })
    const discussion = classnames('admin-list__link', { 'admin-active': url === 'discussion' })
    const poll = classnames('admin-list__link', { 'admin-active': url === 'poll' })
    const news = classnames('admin-list__link', { 'admin-active': url === 'news' })
    const settings = classnames('admin-list__link', { 'admin-active': url === 'settings' })

    if (url === 'admins' && is_superuser === false) {
      //do not change on this - !is_superuser
      return <Redirect push to="/admin" />
    }

    return (
      <section className="admin-wrapper">
        <aside className="setting-side">
          <ul className="side-list">
            <li className="admin-list__item">
              <div className={users}>
                <NavLink to="/admin">Користувачі</NavLink>
              </div>
            </li>
            {is_superuser ? (
              <li className="admin-list__item">
                <div className={newAdmin}>
                  <NavLink to="/admin/admins">Адміністратори</NavLink>
                </div>
              </li>
            ) : null}
            <li className="admin-list__item">
              <div className={messages}>
                <NavLink to="/admin/messages">Повідомлення</NavLink>
                {counter > 0 ? <div className="admin-post__counter"> {counter}</div> : null}
              </div>
            </li>
            <li className="admin-list__item">
              <div className={publication}>
                <NavLink to="/admin/publication">Публікації</NavLink>
                {content > 0 ? <div className="admin-post__counter"> {content}</div> : null}
              </div>
            </li>
            <li className="admin-list__item">
              <div className={poll}>
                <NavLink to="/admin/poll">Опитування</NavLink>
              </div>
            </li>
            <li className="admin-list__item">
              <div className={discussion}>
                <NavLink to="/admin/discussion">Дискусії</NavLink>
              </div>
            </li>
            <li className="admin-list__item">
              <div className={news}>
                <NavLink to="/admin/news">Новини</NavLink>
              </div>
            </li>
            <li className="admin-list__item">
              <div className={settings}>
                <NavLink to="/admin/settings" className="disabled-link">
                  Налаштування
                </NavLink>
              </div>
            </li>
          </ul>
        </aside>

        <div className="admin-route__container">
          <Route exact path="/admin" component={Users} />
          {is_superuser === true ? (
            <Route exact path="/admin/admins" component={Administrators} />
          ) : null}
          {/* <Route exact path="/admin/messages" component={AdminLanding} /> */}
          <Route
            exact
            path="/admin/publication"
            render={() => (
              <AdminPublication handlePostSocket={this.handleStartSocket} count={content} />
            )}
          />
          <Route exact path="/admin/discussion" component={AdminDiscussion} />
          <Route exact path="/admin/poll" component={AdminPoll} />
          <Route exact path="/admin/news" component={AdminNews} />
          {/* <Route exact path="/admin/settings" component={AdminLanding} /> */}
        </div>
      </section>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminData: state.adminAuth,
    postNotifications: state.adminPostNotification,
    messageNotif: state.messageNotifications,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      setNotifications,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Main))

Main.propTypes = {
  adminData: PropTypes.object.isRequired,
  postNotifications: PropTypes.object.isRequired,
  messageNotif: PropTypes.object.isRequired,
  setNotifications: PropTypes.func.isRequired,
}
