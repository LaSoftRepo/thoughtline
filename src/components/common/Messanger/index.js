import React, { Component } from 'react'
import { connect } from 'react-redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import LeftMessageSide from './LeftSide'
import AreaMessage from './AreaMessage'
import { EmptyMessageBlock as EmptyBlock } from 'components/common'

import { clipMessageSend as emptyState } from 'assets/svg'

import './style.scss'

class Messaging extends Component {
  state = {
    showMessages: false,
    size: document.documentElement.clientWidth,
    breakPoint: 992,
    leftSide: true,
    socket: '',
  }

  handleClearSocket = socket => {
    const { size, breakPoint } = this.state

    if (size < breakPoint) this.setState({ socket })
  }

  handleShowMessages = () => {
    this.setState({ showMessages: true })
  }

  handleChangeSidesToFalse = () => {
    this.setState({ leftSide: false })
  }

  handleChangeSidesToTrue = () => {
    this.setState({ leftSide: true })
  }

  handleWatchResize = () => {
    this.setState({
      size: document.documentElement.clientWidth,
    })
  }

  componentDidMount() {
    window.addEventListener('resize', this.handleWatchResize)
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleWatchResize)
  }

  render() {
    const { showMessages, size, breakPoint, leftSide, socket } = this.state
    const { messages } = this.props.messageNotif

    return (
      <>
        {messages && messages.length ? (
          <div className="messages-wrapper">
            {size > breakPoint ? (
              <>
                <LeftMessageSide
                  showMessages={this.handleShowMessages}
                  changeSide={this.handleChangeSidesToFalse}
                />
                {showMessages ? (
                  <AreaMessage changeSide={this.handleChangeSidesToTrue} />
                ) : (
                  <EmptyBlock />
                )}
              </>
            ) : (
              <>
                {leftSide ? (
                  <LeftMessageSide
                    setMobileSocket={this.handleClearSocket}
                    showMessages={this.handleShowMessages}
                    changeSide={this.handleChangeSidesToFalse}
                  />
                ) : (
                  <>
                    {showMessages ? (
                      <AreaMessage socket={socket} changeSide={this.handleChangeSidesToTrue} />
                    ) : (
                      <EmptyBlock />
                    )}
                  </>
                )}
              </>
            )}
          </div>
        ) : (
          <div className="message-empty__block">
            <img src={emptyState} alt="" />
            <p className="message-empty__text">
              У вас ще немає повідомлень :( <br />
              Щоб зв’язатись з автором, ви можете написати йому повідомлення з його сторінки
              <span role="img" aria-label="sheep">
                🙂
              </span>
            </p>
            <NavLink to="/saved/authors" className="messages-empty__btn">
              Користувачі
            </NavLink>
          </div>
        )}
      </>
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
