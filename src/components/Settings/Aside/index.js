import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import Rules from '../../Auth/Rules'
import { Contact } from 'components/common'

import { sendMessageToSomeone } from 'api/user-messaging'

import './style.scss'

class Aside extends Component {
  state = {
    rules: false,
    contact: false,
  }

  handleCheckRules = () => {
    const { rules } = this.state
    this.setState({ rules: !rules })
  }

  componentDidMount() {
    this.shouldComponentUpdate()
  }

  handleContactUs = () => {
    const { contact } = this.state
    this.setState({ contact: !contact })
  }

  shouldComponentUpdate() {
    const path = window.location.pathname.split('/')
    const arr = document.getElementsByClassName('side-list__link')
    if (path[path.length - 1] !== 'settings') {
      arr[3].classList.remove('active')
    } else {
      arr[3].classList.add('active')
    }
    return true
  }

  render() {
    const { rules, contact } = this.state
    const { sendMessageToSomeone } = this.props
    return (
      <Fragment>
        <aside className="setting-side">
          <ul className="side-list">
            {/* <li className='side-list__item' onClick={this.shouldComponentUpdate}>
              <NavLink className='side-list__link' to='/workshop'>Майстерня</NavLink>
            </li> */}
            <li className="side-list__item" onClick={this.shouldComponentUpdate}>
              <NavLink className="side-list__link" to="/draft">
                Чернетки
              </NavLink>
            </li>
            <li className="side-list__item" onClick={this.shouldComponentUpdate}>
              <NavLink className="side-list__link" to="/my-work">
                Роботи
              </NavLink>
            </li>
            <li className="side-list__item" onClick={this.shouldComponentUpdate}>
              <NavLink className="side-list__link" to="/saved">
                Закладки
              </NavLink>
            </li>
            <li className="side-list__item" onClick={this.shouldComponentUpdate}>
              <NavLink className="side-list__link" to="/settings">
                Налаштування
              </NavLink>
            </li>

            <li className="side-popup side-first" onClick={this.handleCheckRules}>
              Правила ThoughtLine
            </li>
            <li className="side-popup" onClick={this.handleContactUs}>
              Зв’язатись з редакцією
            </li>
          </ul>
        </aside>
        <Rules open={rules} onCloseModal={this.handleCheckRules} />
        {contact ? (
          <Contact
            open={contact}
            title={`Зв'язатись з редакцією`}
            onCloseModal={this.handleContactUs}
            sendMessageToSomeone={sendMessageToSomeone}
            typeId="admin"
          />
        ) : null}
      </Fragment>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      sendMessageToSomeone,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(Aside))

Aside.propTypes = {
  sendMessageToSomeone: PropTypes.func.isRequired,
}
