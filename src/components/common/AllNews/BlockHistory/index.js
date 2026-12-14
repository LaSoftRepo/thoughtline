import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { PostStatistics } from 'components/common'

import './style.scss'

export default function BlockHistory(props) {
  const { id, title, author, main_image, created_at, get_number_of_comments, views_number } = props

  return (
    <NavLink to={`/news/${id}`} className="history-block">
      <div>
        <span className="history-text">Автор:</span>
        <span className="history-text history-lastName">{author.last_name}</span>
      </div>

      <div className="history-image__wrapper">
        <img src={main_image} alt="" className="history-image" />
      </div>

      <h3 className="history-title">{title}</h3>

      <PostStatistics time={created_at} comment={get_number_of_comments} views={views_number} />
    </NavLink>
  )
}

BlockHistory.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  author: PropTypes.object.isRequired,
  main_image: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
