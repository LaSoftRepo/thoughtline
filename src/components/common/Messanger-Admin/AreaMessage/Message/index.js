import React, { Component, Fragment } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import Parser from 'html-react-parser'

import { more, deleteIcon } from 'assets/svg'

import './style.scss'

export default class Message extends Component {
  constructor(props) {
    super(props)
    this.changed = false

    this.state = {
      hideContext: true,
    }
  }

  handleRemove = () => {
    const { id, removeMessage } = this.props
    removeMessage(id)
    this.setState({ hideContext: true })
  }

  handleOpenContextMenu = () => {
    this.setState({ hideContext: false }, () => {
      document.addEventListener('click', this.handleCloseContextMenu)
    })
  }

  handleCloseContextMenu = () => {
    this.setState({ hideContext: true }, () => {
      document.removeEventListener('click', this.handleCloseContextMenu)
    })
  }

  handleDetectURL = message => {
    const urlRegex = /(((https?:\/\/)|(www\.))[^\s]+)/g

    return message.replace(urlRegex, urlMatch => {
      this.changed = true
      return '<a href="' + urlMatch + '" target="_blank">' + urlMatch + '</a>'
    })
  }

  render() {
    const { hideContext } = this.state
    const { content, read, sender, index, messagesLength, oldData, newData } = this.props
    const classItem = classnames('messageArea-item', { 'messageArea-item__owner': sender.is_staff })
    const context = classnames('messageRemove-list', { 'display-none': hideContext })
    const lastMessage = index + 1 === messagesLength ? true : false
    const last = sender.is_staff ? lastMessage : false

    const data = this.handleDetectURL(content)

    return (
      <Fragment>
        {oldData === newData ? <div className="messageArea-data">{newData}</div> : null}
        <div
          className="messageArea-item__wrapper"
          style={{ alignItems: sender.is_staff ? 'flex-end' : 'flex-start' }}
        >
          <div className="messageArea-item__container">
            {sender.is_staff ? null : (
              <a
                href={`/profile/${sender.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="messageArea-item__avatar"
              >
                <img src={sender.avatar} alt="" />
              </a>
            )}
            <div className={classItem}>
              <div className="paste-message-data">{this.changed ? Parser(data) : content}</div>
              {sender.is_staff ? (
                <div className="messageArea-remove">
                  <img
                    ref={node => (this._img = node)}
                    src={more}
                    alt=""
                    className="messageArea-remove__img"
                    onClick={this.handleOpenContextMenu}
                  />
                  <ul className={context}>
                    <li
                      ref={node => (this._list = node)}
                      onClick={this.handleRemove}
                      className="messageArea-remove__item"
                    >
                      <img src={deleteIcon} alt="" />
                      Видалити
                    </li>
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
          {last && read ? <span className="message-is-read">Прочитано</span> : null}
        </div>
      </Fragment>
    )
  }
}

Message.propTypes = {
  content: PropTypes.string.isRequired,
  read: PropTypes.bool.isRequired,
  sender: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  messagesLength: PropTypes.number.isRequired,
  oldData: PropTypes.any.isRequired,
  newData: PropTypes.any.isRequired,
}
