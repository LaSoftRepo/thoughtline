import React from 'react'
import PropTypes from 'prop-types'

import { convertTime } from 'components/common/Functions/functions'

import { time as clock, eye, commentIco } from 'assets/svg'

import './style.scss'

export default function Statistics(props) {
  const { time, comment, views } = props
  const result = convertTime(time)
  return (
    <div className="info-bot">
      <div className="info-time">
        <img className="info-time__image" src={clock} alt="" />
        <time className="info-time__text">{result}</time>
      </div>
      <div className="info-bot__wrapper">
        <div className="info-bot__block">
          <img src={commentIco} alt="" />
          <time>{comment}</time>
        </div>
        <div className="info-bot__block info-bot__comment">
          <img src={eye} alt="" />
          <time>{views}</time>
        </div>
      </div>
    </div>
  )
}

Statistics.propTypes = {
  comment: PropTypes.number.isRequired,
  time: PropTypes.string.isRequired,
  views: PropTypes.number.isRequired,
}
