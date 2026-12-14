import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import LeftMessageSide from './LeftSide'
import AreaMessage from './AreaMessage'
import { EmptyMessageBlock as EmptyBlock } from 'components/common'

import { clipMessageSend } from 'assets/svg'

import './style.scss'

class Messaging extends Component {
  state = {
    showMessages: false,
  }

  handleShowMessages = () => {
    this.setState({ showMessages: true })
  }

  render() {
    const { showMessages } = this.state
    const { messages } = this.props.messageNotif

    return (
      <Fragment>
        {messages && messages.length ? (
          <div className="messages-wrapper">
            <LeftMessageSide showMessages={this.handleShowMessages} />
            {showMessages ? <AreaMessage /> : <EmptyBlock />}
          </div>
        ) : (
          <div className="message-empty__block">
            <img src={clipMessageSend} alt="" />
            <p className="message-empty__text">
              У вас ще немає повідомлень :( <br />
              Щоб зв’язатись з автором, ви можете написати <br />
              йому повідомлення зі сторінки <NavLink to="/admin">"Користувачі"</NavLink>
              <span role="img" aria-label="sheep">
                🙂
              </span>
            </p>
            <NavLink to="/admin" className="messages-empty__btn">
              Користувачі
            </NavLink>
          </div>
        )}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    messageNotif: state.messageNotifications,
  }
}

export default withRouter(connect(mapStateToProps, null)(Messaging))

Messaging.propTypes = {
  messageNotif: PropTypes.object.isRequired,
}
