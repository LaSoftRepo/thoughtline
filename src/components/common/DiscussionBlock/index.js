import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { convertTime } from '../Functions/functions'

import { time, eye, commentIco } from 'assets/svg'

import './style.scss'

export default function DiscussionBlock(props) {
  const { topic, id, created_at, get_number_of_comments, views_number, hideParagraph } = props

  return (
    <NavLink to={`/discussion/${id}`} className="discussion-block">
      <h4 className="discussion-block__title">{topic}</h4>
      {!hideParagraph ? (
        <p className="discussion-block__text">
          Цікава дискусія від редакції ThoughtLine, в якій приймають участь всі охочі, тож ми чекаємо
          саме на тебе!
        </p>
      ) : null}

      <div className="discussion-block__wrapper">
        <div className="discussion-block__time">
          <img src={time} alt="" />
          <time>{convertTime(created_at)}</time>
        </div>

        <div className="discussion-block__info">
          <div className="discussion-counter">
            <img src={eye} alt="" />
            <time>{views_number}</time>
          </div>
          <div className="discussion-counter">
            <img src={commentIco} alt="" />
            <time>{get_number_of_comments}</time>
          </div>
        </div>
      </div>
    </NavLink>
  )
}

DiscussionBlock.propTypes = {
  topic: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  created_at: PropTypes.string.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
