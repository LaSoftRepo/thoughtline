import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { PostStatistics } from 'components/common'

import './style.scss'

export default function NewsBlock(props) {
  const { id, author, title, created_at, get_number_of_comments, views_number } = props
  return (
    <NavLink to={`/news/${id}`} className="newsBlock-post">
      <div>
        <span className="newsBlock-span">Автор:</span>
        <span className="newsBlock-span newsBlock-author">{author.last_name}</span>
      </div>

      <h3 className="newsBlock-title">{title}</h3>

      <PostStatistics time={created_at} comment={get_number_of_comments} views={views_number} />
    </NavLink>
  )
}

NewsBlock.propTypes = {
  id: PropTypes.number.isRequired,
  author: PropTypes.object.isRequired,
  title: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
