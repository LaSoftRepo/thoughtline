import React from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import { numberAndMounth } from '../../../Functions/functions'

import './style.scss'

export default function UserMessageBlock(props) {
  const { sender, content, read, created_at, index, click } = props
  const classText = classnames('people-item__text', { 'people-item__unread': !read })

  return (
    <div className="people-item" tabIndex={index} onClick={() => click(sender.id)}>
      <div className="people-item__wrapper">
        <img src={sender.avatar} alt="" />
        <div
          className="people-status__online"
          style={{ backgroundColor: sender.online_status ? '#0e64d6' : '#bfc7d1' }}
        ></div>
      </div>
      <div className="people-item__info">
        <h3 className="people-item__name">{sender.full_name}</h3>
        <p className={classText}>{content}</p>
      </div>
      <div className="people-item__data">{numberAndMounth(created_at)}</div>
    </div>
  )
}

UserMessageBlock.propTypes = {
  sender: PropTypes.object.isRequired,
  content: PropTypes.string.isRequired,
  read: PropTypes.bool.isRequired,
  created_at: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  click: PropTypes.func.isRequired,
}
