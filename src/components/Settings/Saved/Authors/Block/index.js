import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { setTextToPublication } from 'components/common/Functions/functions'
import { removeAuthorFromFavorite } from 'api/profile'
import { getAllAuthorsBookmark } from 'api/bookmark'

import { star, book } from 'assets/svg'

import './style.scss'

class Block extends Component {
  handleRemoveAuthor = () => {
    const { removeAuthorFromFavorite, getAllAuthorsBookmark, id } = this.props
    removeAuthorFromFavorite(id)
    setTimeout(() => {
      getAllAuthorsBookmark(() => {})
    }, 10)
  }

  handleGoToAuthorProfile = () => {
    const { redirect, id } = this.props
    redirect(`/profile/${id}`)
  }

  render() {
    const { avatar, name, top, count } = this.props
    const text = setTextToPublication(count)
    return (
      <div className="authors-bookmark">
        <div className="authors-bookmark__container" onClick={this.handleGoToAuthorProfile}>
          <img src={avatar} alt="" />
        </div>
        <div className="authors-bookmark__info">
          <div className="authors-bookmark__name" onClick={this.handleGoToAuthorProfile}>
            {name}
          </div>
          <div className="authors-bootom">
            <div className="authors-left">
              <img src={book} alt="" className="author-book" />
              <div className="author-counter">
                {count} &nbsp {text}
              </div>
              {top ? (
                <div className="author-top">
                  <img src={star} alt="" />
                  <span>Топ</span>
                </div>
              ) : null}
            </div>
            <div className="remove-authors" onClick={this.handleRemoveAuthor}>
              Видалити зі збережених
            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    bookmarkAuthors: state.bookmarkAuthors,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      removeAuthorFromFavorite,
      getAllAuthorsBookmark,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Block))

Block.propTypes = {
  bookmarkAuthors: PropTypes.object.isRequired,
  getAllAuthorsBookmark: PropTypes.func.isRequired,
  removeAuthorFromFavorite: PropTypes.func.isRequired,
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  top: PropTypes.bool.isRequired,
  count: PropTypes.number.isRequired,
}
