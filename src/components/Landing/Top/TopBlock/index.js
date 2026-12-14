import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { NavLink } from 'react-router-dom'

import { PostStatistics } from 'components/common'

import { more, bigStar } from 'assets/svg'

import './style.scss'

class TopPost extends Component {
  constructor(props) {
    super(props)
    this._img = React.createRef()
    this.state = {
      dropList: false,
    }
  }

  handleCancelDefault = e => {
    e.stopPropagation()
    e.preventDefault()
  }

  handleGoToAuthorPage = e => {
    this.handleCancelDefault(e)
    const { author } = this.props
    this.props.history.push(`/profile/${author.id}`)
  }

  handleShowDropList = e => {
    this.handleCancelDefault(e)
    this.setState({ dropList: true }, () => {
      document.addEventListener('click', this.handleCloseDropList)
    })
  }

  handleCloseDropList = () => {
    this.setState(
      { dropList: false },
      document.removeEventListener('click', this.handleCloseDropList)
    )
  }

  render() {
    const { dropList } = this.state
    const {
      id,
      place_in_top,
      title,
      author,
      created_at,
      get_number_of_comments,
      views_number,
      favorite,
      handleSetToBookmark,
      main_image,
    } = this.props

    const dropClass = classnames('post-list', { 'no-active': !dropList })

    return (
      <NavLink className="top-post" to={`/post/${id}`}>
        <div className="top-post__container">
          <img src={main_image} alt="" />
        </div>
        <div className="top-post__info">
          <div className="top-curent__position">
            <img src={bigStar} alt="" />
            <span>{place_in_top}</span>
          </div>
          <div className="top-post__author">
            <span className="top-author__text">Автор:</span>
            <span className="top-author__name" onClick={e => this.handleGoToAuthorPage(e)}>
              {author.full_name}
            </span>
          </div>
          <div className="top-paragraph__wrapper">
            <p className="top-post__par">{title}</p>
          </div>
          <div className="top-post__statistic">
            <PostStatistics
              time={created_at}
              comment={get_number_of_comments}
              views={views_number}
            />
          </div>
        </div>

        <div
          className="post-more__wrapper"
          ref={node => (this._block = node)}
          onClick={this.handleCancelDefault}
        >
          <img
            className="posts-img__more"
            src={more}
            alt=""
            onClick={this.handleShowDropList}
            ref={node => (this._img = node)}
          />
          <ul className={dropClass} ref={node => (this._list = node)}>
            <li className="post-list__item" onClick={() => handleSetToBookmark(id, favorite)}>
              {favorite ? 'Видалити з закладок' : 'Додати до закладок'}
            </li>
          </ul>
        </div>
      </NavLink>
    )
  }
}

TopPost.propTypes = {
  id: PropTypes.number.isRequired,
  main_image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  author: PropTypes.object.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}

export default TopPost
