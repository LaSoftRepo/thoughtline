import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import Message from './Message'
import { Loader } from 'components/common'

// import { emojies } from './emojies'
import { userMessages, userMessagesMore } from 'api/websockets'
import { setUserMessages } from 'api/admin'

import { numberAndMounth } from 'components/common/Functions/functions'

import { MAX_LENGTH } from '../../../../constans'

import * as icons from 'assets/svg'

import './style.scss'
import '../../MessageTextArea/style.scss'

class AreaMessage extends Component {
  state = {
    value: '',
    onBottom: false,
    scrollPosition: 0,
    cursorPosition: 0,
    loader: false,
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleRemoveMessage = messageId => {
    const { user_id } = this.props.messages
    const data = { command: 'delete_message', id: messageId }
    const { userData } = this.props

    const ids = {
      myId: userData.id,
      user: user_id,
    }

    userMessages(ids, data, this.handleSetSuccess)
  }

  handleSendMessage = () => {
    const { value } = this._message
    if (value.length) {
      const { user_id } = this.props.messages
      const data = {
        command: 'new_message',
        recipient: user_id,
        content: value,
      }

      const { userData } = this.props

      const ids = {
        myId: userData.id,
        user: user_id,
      }

      this.setState({ value: '' })
      userMessages(ids, data, this.handleSetSuccess)
    }
  }

  handleChange = ({ target }) => {
    if (target.value.length <= MAX_LENGTH) {
      this.setState({
        value: target.value,
        cursorPosition: this.handleGetCurrentPosition(this._message),
      })
    }
  }

  handleSetSuccess = data => {
    const { setUserMessages } = this.props
    const messanger = this._messageBlock

    setUserMessages(data)

    if (messanger && messanger.scrollHeight) {
      messanger.scrollTop = messanger.scrollHeight
      this._message.focus()
    }
  }

  handleLoadMore = () => {
    const { next, user_id, page } = this.props.messages
    if (next) {
      const body = { command: 'get_dialog', id: user_id, page: page + 1 }
      const messanger = this._messageBlock
      const { userData } = this.props

      const ids = {
        myId: userData.id,
        user: user_id,
      }

      this.setState({ scrollPosition: messanger.scrollHeight - messanger.scrollTop }, () => {
        this.handleStartLoader()
        userMessagesMore(ids, body, this.handleSetMessages)
      })
    }
  }

  handleScrolling = () => {
    const messanger = this._messageBlock
    const onBottom = messanger.scrollHeight - messanger.scrollTop === messanger.clientHeight
    this.setState({ onBottom })
  }

  handleCloseChat = () => {
    const { changeSide, userData, socket } = this.props
    const { user_id } = this.props.messages
    const ids = {
      myId: userData.id,
      user: user_id,
    }
    const dataClose = { command: 'close_ws' }
    userMessages(
      ids,
      dataClose,
      () => {},
      () => {},
      true,
      socket
    )
    changeSide()
  }

  handleSetMessages = data => {
    const { setUserMessages } = this.props

    setUserMessages(data)
    this.handleStopLoader()
    const { scrollPosition } = this.state
    const messanger = this._messageBlock
    messanger.scrollTop = messanger.scrollHeight - scrollPosition
  }

  handlePasteEmojies = emoji => {
    const { value, cursorPosition } = this.state
    const newValue = []
    for (let i = 0; i < value.length; i++) {
      if (i === cursorPosition) newValue[i] = `${emoji} ${value[i]}`
      else newValue[i] = value[i]
    }
    if (value.length === cursorPosition) this.setState({ value: value + emoji })
    else this.setState({ value: newValue.join('') })
  }

  handleGetCurrentPosition = objName => {
    const obj = objName
    obj.focus()
    if (document.selection) {
      const sel = document.selection.createRange()
      const clone = sel.duplicate()
      sel.collapse(true)
      clone.moveToElementText(obj)
      clone.setEndPoint('EndToEnd', sel)
      return clone.text.length
    } else if (obj.selectionStart !== false) return obj.selectionStart
    else return 0
  }

  componentDidUpdate(prevProps) {
    const messanger = this._messageBlock
    const { onBottom } = this.state

    if (prevProps?.messages?.contact.id !== this.props?.messages?.contact.id) {
      this.setState({ value: '' })
    }

    if (onBottom) {
      if (messanger && messanger.scrollHeight) {
        messanger.scrollTop = messanger.scrollHeight
        this._message.focus()
      }
    }
  }

  componentDidMount() {
    const messanger = this._messageBlock
    const message = this._message
    if (messanger && messanger.scrollHeight) {
      messanger.scrollTop = messanger.scrollHeight
      this._message.focus()
    }

    messanger.addEventListener('scroll', this.handleScrolling)
    message.addEventListener('keydown', e => {
      if (e.keyCode === 13 && !e.shiftKey) {
        this.handleSendMessage()
      }
    })
  }

  componentWillUnmount() {
    const messanger = this._messageBlock

    messanger.removeEventListener('scroll', this.handleScrolling)
  }

  render() {
    const { value, loader } = this.state
    const { messages, next, contact } = this.props.messages
    let data = ''

    return (
      <div className="messageArea-block">
        <div className="mobile-userBack">
          <img src={icons.pageLeft} alt="" onClick={this.handleCloseChat} />
          {contact && contact.full_name ? <span>{contact.full_name}</span> : null}
          {contact && contact.avatar ? (
            <img className="mobile-userBack__avatar" src={contact.avatar} alt="" />
          ) : null}
        </div>

        <div
          style={{ opacity: loader ? 0 : 1 }}
          className="messageArea-history custom-scroll"
          ref={node => (this._messageBlock = node)}
        >
          {next ? (
            <p className="messageArea-load__more" onClick={this.handleLoadMore}>
              Показати старіші
            </p>
          ) : null}

          {messages && messages.length
            ? messages.map((item, index) => {
                const { created_at } = item
                let curentData = ''
                const itemData = numberAndMounth(created_at)
                if (itemData !== data) {
                  data = numberAndMounth(created_at)
                  curentData = numberAndMounth(created_at)
                }

                return (
                  <Message
                    key={item.id}
                    {...item}
                    oldData={curentData}
                    newData={itemData}
                    index={index}
                    messagesLength={messages.length}
                    removeMessage={this.handleRemoveMessage}
                  />
                )
              })
            : null}
        </div>

        <div className="messageArea-wrapper">
          <input
            value={value}
            placeholder="Напишіть повідомлення…"
            className="messageArea-place custom-scroll"
            ref={node => (this._message = node)}
            onClick={this.handleChange}
            onChange={this.handleChange}
          />

          <div className="messageArea-send__block">
            {/* <div className='messageArea-send__emojies'>
              <div className='messageArea-emoji__wrapper'>
                <div className='messageArea-emojies__block'>
                  {
                    emojies.map((item, index) => {
                      return (
                        <span
                          role='img'
                          aria-label="sheep"
                          key={index}
                          onClick={() => this.handlePasteEmojies(item)}
                        >
                          {item}
                        </span>
                      )
                    })
                  }
                </div> 
              </div>
              <div className='messageArea-send__icon'
                style={{ WebkitMaskImage: `url(${icons.emojiIco})`, background: '#0e64d6' }}></div>
            </div> */}
            <img
              src={icons.send}
              alt=""
              className="messageArea-send"
              onClick={this.handleSendMessage}
              tooltip="Надіслати"
            />
          </div>
        </div>
        {loader ? <Loader /> : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    messages: state.userMessage,
    userData: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      setUserMessages,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AreaMessage))
