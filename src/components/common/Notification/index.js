import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

import './style.scss'

const COLOR_REJECT = '#ed1c24'

export default class NotificationBlock extends Component {
  handleReadNews = e => {
    const { reload, onread, id, action_object_object_id, count, verb, hideAll } = this.props
    let data = {}

    if (verb === 'decline') {
      e.preventDefault()
    } else {
      reload(action_object_object_id)
    }

    if (count > 0) data = { command: 'read', action_object_object_id, verb }
    else data = { command: 'read', id }

    onread(data)

    if (hideAll) hideAll()
  }

  handleSetToData = time => {
    return time.split('T')[0].split('-').reverse().join('-')
  }

  handleTest = ({ text, title, secondaryText, color }) => {
    return (
      <p className="notification-info__type">
        {text} <b>{title}</b> <span style={{ color }}>{secondaryText}</span>
      </p>
    )
  }

  render() {
    const {
      actor,
      verb,
      timestamp,
      action_object_object_id,
      unread,
      count,
      description,
      data,
    } = this.props
    const background = unread ? '#f8f9fa' : '#ffffff'
    const titles = {
      text: '',
      title: '',
      secondaryText: '',
      color: '#354052',
    }
    let scrollTo = false

    if (verb === 'comment' && count > 0) {
      titles.text = 'Прокоментували вашу публікацію'
      scrollTo = 'comments'
    } else if (verb === 'comment' && count === 0) {
      titles.text = 'Прокоментував(ла) вашу публікацію'
      scrollTo = 'comments'
    } else if (verb === 'mark' && count > 0) titles.text = 'Оцінили вашу публікацію'
    else if (verb === 'mark' && count === 0) titles.text = 'Оцінив(ла) вашу публікацію'
    else if (verb === 'answer' && count > 0 && description === 'post') {
      titles.text = 'Відповіли на ваш коментар'
      scrollTo = 'comments'
    } else if (verb === 'answer' && count === 0) {
      titles.text = 'Відповів(ла) на ваш коментар'
      scrollTo = 'comments'
    } else if (verb === 'follow' && count === 0) {
      titles.text = 'Опублікував'
      titles.title = data.title
    } else if (verb === 'decline' && count === 0) {
      titles.text = 'Вашу роботу'
      titles.title = data.title
      titles.secondaryText = 'відхилено'
      titles.color = COLOR_REJECT
    } else if (verb === 'publish' && description === 'post') {
      titles.text = 'Вашу публікацію'
      titles.title = data.title
      titles.secondaryText = 'опубліковано'
      titles.color = '#0e64d6'
    } else if (verb === 'discussion_closed' && description === 'discussion') {
      titles.text = 'Дискусію'
      titles.title = data.title
      titles.secondaryText = 'закрито'
      titles.color = COLOR_REJECT
    }

    return (
      <Link
        to={{ pathname: `/${description}/${action_object_object_id}`, scrollTo }}
        onClick={this.handleReadNews}
        style={{ backgroundColor: background }}
        className="notification-inside"
      >
        <div className="notification-user__img">
          <img src={actor.avatar} alt="" />
        </div>
        <div className="notification-info">
          <p className="notification-info__name">
            {actor.full_name} {count ? `та ще ${count} людина` : null}
          </p>

          <div className="notification-info__footer">
            {/* <p className='notification-info__type'>{text}</p> */}
            {this.handleTest(titles)}
            <span className="popup-menu__data">{this.handleSetToData(timestamp)}</span>
          </div>
        </div>
      </Link>
    )
  }
}

NotificationBlock.propTypes = {
  actor: PropTypes.object.isRequired,
  verb: PropTypes.string.isRequired,
  timestamp: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  action_object_object_id: PropTypes.string.isRequired,
  unread: PropTypes.bool.isRequired,
  count: PropTypes.number.isRequired,
}
