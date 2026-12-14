import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'

import { PostStatistics } from 'components/common'

import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'

import { more } from 'assets/svg'

class Post extends Component {
  state = {
    dropList: false,
    path: 0,
    token: localStorage.getItem('thoughtLine'),
  }

  handleAddToBookmark = () => {
    const { token } = this.state
    const { id, favorite, addToPostToFavorite, removePostFromFavorite, refresh } = this.props
    if (favorite && token) {
      removePostFromFavorite(id, refresh)
    } else if (!favorite && token) {
      addToPostToFavorite(id, refresh)
    }
  }

  handleGoToCategory = e => {
    e.stopPropagation()
    e.preventDefault()
    const { path } = this.props.category
    this.props.history.push(`/category/${path}`)
  }

  handleStopPropogation = e => {
    e.stopPropagation()
    e.preventDefault()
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
    const { dropList } = this.state
    const { title, category, id, favorite, views, comments, data, main_image } = this.props
    const dropClass = classnames('post-list', { 'no-active': !dropList })

    return (
      <NavLink className="posts-wrapper" to={`/post/${id}`}>
        <div className="post-image">
          <img className="post-logo" src={main_image} alt="" />
        </div>
        <div className="post-info">
          <div
            style={{ backgroundColor: category.color }}
            className="post-category"
            onClick={this.handleGoToCategory}
          >
            {category.value}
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
            <li className="post-list__item" onClick={this.handleAddToBookmark}>
              {favorite ? 'Видалити з закладок' : 'Додати в закладки'}
            </li>
          </ul>
        </div>
      </NavLink>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    categories: state.categories,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Post))

Post.propTypes = {
  userData: PropTypes.object.isRequired,
  categories: PropTypes.array.isRequired,
  removePostFromFavorite: PropTypes.func.isRequired,
  addToPostToFavorite: PropTypes.func.isRequired,
}
