import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { PostStatistics } from 'components/common'

import './style.scss'

export default class News extends Component {
  render() {
    const {
      id,
      author,
      main_image,
      title,
      views_number,
      get_number_of_comments,
      created_at,
    } = this.props
    return (
      <NavLink to={`/news/${id}`} className="news-block">
        <div className="news-block__author">
          <span className="news-span__text">Автор:</span>
          <span className="news-span__text news-span__author">{author.full_name}</span>
        </div>

        <img src={main_image} alt="" className="news-block__mainImage" />

        <h2 className="news-title">{title}</h2>

        <PostStatistics time={created_at} comment={get_number_of_comments} views={views_number} />
      </NavLink>
    )
  }
}

News.propTypes = {
  id: PropTypes.number.isRequired,
  author: PropTypes.object.isRequired,
  main_image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
