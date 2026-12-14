import React from 'react'
import PropTypes from 'prop-types'
import ShowMoreText from 'react-show-more-text'
import { NavLink } from 'react-router-dom'

import { convertTime } from 'components/common/Functions/functions'

import { time } from 'assets/svg'

import './style.scss'

export function Subcomment(props) {
  const { author, created_at, content } = props

  return (
    <div className="subcomment-block">
      <div className="subcomment-image__block">
        <NavLink to={`/profile/${author.id}`} className="subcomment-avatar">
          <img src={author.avatar} alt="" />
        </NavLink>
        <div className="subcomment-container">
          <div className="subcomment-info">
            <NavLink to={`/profile/${author.id}`} className="mainPage-author__name">
              {author.full_name}
            </NavLink>
            <div className="mainPage-time__wrapper">
              <img src={time} alt="" />
              <time className="mainPage-author__time">{convertTime(created_at)}</time>
            </div>
          </div>
          <p className="commentar-content">
            <ShowMoreText
              lines={5}
              more="Розгорнути відповідь"
              less="Згорнути відповідь"
              anchorClass="show-more-less"
            >
              {content}
            </ShowMoreText>
          </p>
        </div>
      </div>
    </div>
  )
}

Subcomment.propTypes = {
  created_at: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  author: PropTypes.object.isRequired,
}
