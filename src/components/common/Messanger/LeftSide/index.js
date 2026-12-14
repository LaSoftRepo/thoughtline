import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import UserMessageBlock from './UserMessageBlock'
import { Loader } from 'components/common'

import { userMessages, userMessageNotifications, userMessageSearch } from 'api/websockets'
import { setUserMessages, setMessageSearch, setMessageNotification } from 'api/admin'

import { searchIcon, filterDown } from 'assets/svg'

import './style.scss'

class LeftMessageSide extends Component {
  state = {
    inputValue: '',
    showSearch: false,
    activeDialog: false,
    socket: '',
    loader: false,
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleSetOldSocket = socket => {
    const { setMobileSocket } = this.props

    if (setMobileSocket) setMobileSocket(socket)
    this.setState({ socket })
  }

  handleGetMessages = newId => {
    const { activeDialog, socket } = this.state
    const body = { command: 'get_dialog', id: newId }
    const { userData } = this.props

    const ids = {
      myId: userData.id,
      user: newId,
    }

    if (activeDialog) {
      const dataClose = { command: 'close_ws' }
      userMessages(
        ids,
        dataClose,
        () => {},
        () => {},
        true,
        socket
      )
    }

    this.setState({ showSearch: false, inputValue: '', activeDialog: userData.id })

    userMessages(ids, body, this.handleSetMessages, this.handleSetOldSocket)
  }

  handleSetMessages = data => {
    const { setUserMessages, showMessages, changeSide } = this.props
    setUserMessages(data)
    showMessages()
    if (changeSide) changeSide()
  }

  loadMoreItems = () => {
    const { next, page } = this.props.messageNotif

    if (next) {
      const body = { command: 'fetch_notifications_about_new_messages', page: page + 1 }
      const { userData } = this.props

      this.handleStartLoader()
      userMessageNotifications(userData.id, body, this.handleSetSuccess)
    }
  }

  handleSetSuccess = data => {
    const { setMessageNotification } = this.props
    this.handleStopLoader()
    setMessageNotification(data)
  }

  handleSetFilterData = e => {
    const { value } = this._filter
    const enter = 13

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      const body = { command: 'search', search: value }
      const { userData } = this.props

      userMessageSearch(userData.id, body, this.handleSetSearch)
    }
  }

  handleSetSearch = data => {
    const { setMessageSearch } = this.props
    const { value } = this._filter
    this.setState({ showSearch: value.length === 0 ? false : true })
    setMessageSearch(data)
  }

  render() {
    const { inputValue, showSearch, loader } = this.state
    const { next } = this.props.messageNotif
    let { messages } = this.props.messageNotif

    if (showSearch) {
      messages = this.props.messageSearch.messages
    }

    return (
      <div className="left-userMessage-block">
        <div className="administrators-search message-search">
          <img src={searchIcon} alt="" className="administrators-search__icon" />
          <input
            className="administrators-search__input"
            placeholder="Пошук"
            value={inputValue}
            onChange={this.handleSetFilterData}
            onKeyDown={this.handleSetFilterData}
            ref={node => (this._filter = node)}
          />
        </div>
        <div className="people-list__messages custom-scroll">
          {messages && messages.length
            ? messages.map((props, index) => {
                return (
                  <UserMessageBlock
                    key={index}
                    index={index}
                    {...props}
                    click={this.handleGetMessages}
                  />
                )
              })
            : null}

          {next ? (
            <div className="left-message__loadMore" onClick={this.loadMoreItems}>
              Показати більше діалогів
              <img src={filterDown} alt="" />
            </div>
          ) : null}
        </div>
        {loader ? <Loader /> : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    messageNotif: state.messageNotifications,
    messageSearch: state.messageSearch,
    userData: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      setUserMessages,
      setMessageSearch,
      setMessageNotification,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(LeftMessageSide))

LeftMessageSide.propTypes = {
  userData: PropTypes.object.isRequired,
  messageSearch: PropTypes.object.isRequired,
  messageNotif: PropTypes.object.isRequired,
  setMessageNotification: PropTypes.func.isRequired,
  setMessageSearch: PropTypes.func.isRequired,
  setUserMessages: PropTypes.func.isRequired,
}
