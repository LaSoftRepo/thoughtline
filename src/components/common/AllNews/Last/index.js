import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { PostStatistics } from 'components/common'

import './style.scss'

export default class Last extends Component {
  render() {
    const {
      id,
      title,
      author,
      main_image,
      created_at,
      get_number_of_comments,
      views_number,
    } = this.props

    return (
      <NavLink className="popular-block" to={`/news/${id}`}>
        <div className="popular-author">
          <span className="popular-author__text">Автор:</span>
          <span className="popular-author__text popular-author__name">{author.last_name}</span>
        </div>
        <div className="popular-avatar__wrapper">
          <img className="popular-avatar" src={main_image} alt="" />
        </div>
        <h3 className="popular-title">{title}</h3>

        <PostStatistics time={created_at} comment={get_number_of_comments} views={views_number} />
      </NavLink>
    )
  }
}

Last.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  author: PropTypes.object.isRequired,
  main_image: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
