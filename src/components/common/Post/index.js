import React from 'react'
import PropTypes from 'prop-types'
import { withRouter } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { connect } from 'react-redux'

import { PostStatistics } from 'components/common'

import { bookmarkAdded, bookmarkAdd } from 'assets/svg'

import './style.scss'

class Post extends React.Component {
  handleCancelDefault = e => {
    e.stopPropagation()
    e.preventDefault()
  }

  handleGoToTop = e => {
    this.handleCancelDefault(e)
    this.setState({ post: true, path: '/top' })
  }

  handleGoToCategory = e => {
    this.handleCancelDefault(e)
    const { category } = this.props
    const { id } = this.props.match.params
    if (id !== category.path) {
      this.props.history.push(`/category/${category.path}`)
    }
  }

  handleSetBookmark = e => {
    this.handleCancelDefault(e)
    const { handleSetBookmark, id, favorite } = this.props
    handleSetBookmark(id, favorite)
  }

  handleRedirect = (e, path) => {
    this.handleCancelDefault(e)
    this.props.history.push(path)
  }

  render() {
    const {
      favorite,
      id,
      category,
      title,
      top,
      author,
      created_at,
      get_number_of_comments,
      views_number,
      userData,
      main_image,
    } = this.props

    return (
      <NavLink className="category-post" to={`/post/${id}`}>
        <div className="image-block">
          <img src={main_image} alt="" />
          <div className="absolute-block">
            <span
              className="category-block"
              style={{ backgroundColor: category.color }}
              onClick={this.handleGoToCategory}
            >
              {category.value}
            </span>
            {top ? (
              <span className="top-block" onClick={this.handleGoToTop}>
                Toп
              </span>
            ) : null}
          </div>
        </div>
        <div className="info-block">
          <div className="info-block__author">
            <div>
              <span className="info-block__text">Автор: </span>
              <div
                onClick={e => this.handleRedirect(e, `/profile/${author.id}`)}
                className="info-block__name"
              >
                {author.first_name} {author.last_name}
              </div>
            </div>
            <div className="info-block-events">
              {userData.id ? (
                <img
                  src={favorite ? bookmarkAdded : bookmarkAdd}
                  title={favorite ? `Видалити з закладок` : `Додати в закладки`}
                  alt={favorite ? `Видалити з закладок` : `Додати в закладки`}
                  onClick={this.handleSetBookmark}
                />
              ) : null}
            </div>
          </div>
          <h2 className="info-block__title">{title}</h2>

          <PostStatistics time={created_at} comment={get_number_of_comments} views={views_number} />
        </div>
      </NavLink>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
  }
}

export default withRouter(connect(mapStateToProps, null)(Post))

Post.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  main_image: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  category: PropTypes.object.isRequired,
  author: PropTypes.object.isRequired,
  top: PropTypes.bool.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
