import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { PostStatistics } from 'components/common'

import { inProcess, cancel, success } from 'assets/svg'

import './style.scss'
import { NavLink } from 'react-router-dom'

export default class Post extends Component {
  handleGoToPost = (id, status) => {
    if (status === 'published') {
      const { redirect } = this.props
      redirect(id)
    } else {
      const { goToPreview } = this.props
      goToPreview(id)
    }
  }

  handleSetStatus = status => {
    if (status === 'in_progress') {
      return (
        <div className="status-block">
          <img src={inProcess} alt="" />
          <span className="status-block__type in_progress">В обробці</span>
        </div>
      )
    } else if (status === 'cancel') {
      return (
        <div className="status-block">
          <img src={cancel} alt="" />
          <span className="status-block__type cancel">Відхилено</span>
        </div>
      )
    } else if (status === 'published') {
      return (
        <div className="status-block">
          <img src={success} alt="" />
          <span className="status-block__type published">Опубліковано</span>
        </div>
      )
    }
    return status
  }

  render() {
    const { main_image, status, title, views, comments, id, data } = this.props
    const url = status === 'published' ? `/post/${id}` : `/preview/${id}`

    return (
      <NavLink to={url} className="myWork-post" onClick={() => this.handleGoToPost(id, status)}>
        <div className="myWork-post__wrapper">
          <img src={main_image} alt="" className="" />
        </div>
        <div className="myWork-post__info">
          {this.handleSetStatus(status)}
          <h3 className="myWork-post__title">{title}</h3>

          <PostStatistics time={data} comment={comments} views={views} />
        </div>
      </NavLink>
    )
  }
}

Post.propTypes = {
  status: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  views: PropTypes.number.isRequired,
  comments: PropTypes.number.isRequired,
  id: PropTypes.number.isRequired,
  data: PropTypes.string.isRequired,
}
