import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { NavLink } from 'react-router-dom'

import { PostStatistics } from 'components/common'

import { more } from 'assets/svg'

import './style.scss'

export default class Post extends Component {
  state = {
    dropList: false,
  }

  handleRemoveBookmark = () => {
    const { id, remove } = this.props
    remove(id)
  }

  handleGoToPost = () => {
    const { id, redirect } = this.props
    redirect(`/post/${id}`)
  }

  handleGoToAuthor = e => {
    e.stopPropagation()
    const { redirect, author } = this.props

    redirect(`/profile/${author.id}`)
  }

  handleStopPropogation = e => {
    e.stopPropagation()
  }

  handleShowDropList = () => {
    this.setState({ dropList: true }, () => {
      document.addEventListener('click', this.handleCloseDropList)
    })
  }

  handleCloseDropList = () => {
    this.setState({ dropList: false }, () => {
      document.removeEventListener('click', this.handleCloseDropList)
    })
  }

  render() {
    const { title, favorite, author, comments, id, views, data, main_image } = this.props
    const { dropList } = this.state
    const dropClass = classnames('post-list', { 'no-active': !dropList })

    return (
      <NavLink to={`/post/${id}`} className="posts-wrapper" onClick={this.handleGoToPost}>
        <div className="post-image">
          <img className="post-logo" src={main_image} alt="" />
        </div>
        <div className="post-info bookmark-info">
          <div className="saved-block__author">
            <span className="saved-block__text">Автор: </span>
            <div className="saved-block__name" onClick={this.handleGoToAuthor}>
              {author.first_name} {author.last_name}
            </div>
          </div>

          <p className="post-title">{title}</p>

          <PostStatistics time={data} comment={comments} views={views} />
        </div>
        <div
          className="post-more__wrapper"
          ref={node => (this._block = node)}
          onClick={this.handleStopPropogation}
        >
          <img
            className="posts-img__more"
            src={more}
            alt=""
            onClick={this.handleShowDropList}
            ref={node => (this._img = node)}
          />
          <ul className={dropClass} ref={node => (this._list = node)}>
            {favorite ? (
              <li className="post-list__item" onClick={this.handleRemoveBookmark}>
                Видалити з закладок
              </li>
            ) : (
              <li className="post-list__item" onClick={this.handleRemoveBookmark}>
                Додати в закладки
              </li>
            )}
          </ul>
        </div>
      </NavLink>
    )
  }
}

Post.propTypes = {
  img: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  favorite: PropTypes.bool.isRequired,
  author: PropTypes.object.isRequired,
  comments: PropTypes.number.isRequired,
  views: PropTypes.number.isRequired,
  data: PropTypes.string.isRequired,
}
