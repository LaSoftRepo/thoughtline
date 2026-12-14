import React, { Component } from 'react'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter, NavLink } from 'react-router-dom'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import { addToAuthorToFavorite, removeAuthorFromFavorite } from 'api/profile'

import { setTextToPublication } from 'components/common/Functions/functions'

import { star, mark, more, king } from 'assets/svg'

import './style.scss'

class AuthorBlok extends Component {
  state = {
    dropList: false,
  }

  handleStopPropogation = e => {
    e.stopPropagation()
    this.setState({ dropList: true }, () => {
      document.addEventListener('click', this.outsideClickListener)
    })
  }

  handleAddToBookmark = () => {
    const { addToAuthorToFavorite, removeAuthorFromFavorite, refreshStore } = this.props
    const { favorite, id } = this.props
    if (favorite) {
      removeAuthorFromFavorite(id)
    } else {
      addToAuthorToFavorite(id)
    }
    refreshStore(id)
  }

  outsideClickListener = () => {
    this.setState({ dropList: false }, () => {
      document.removeEventListener('click', this.outsideClickListener)
    })
  }

  render() {
    const { dropList } = this.state
    const { userData } = this.props
    const {
      id,
      avatar,
      full_name,
      top,
      amount_publications,
      total_days,
      views,
      favorite,
      place_in_top,
      amount,
    } = this.props
    const myClass = classnames('author-block__container')
    const dropClass = classnames('author-dropList', { 'author-dropList__active': dropList })
    const token = localStorage.getItem('thoughtLine')
    const notMe = id !== userData.id

    return (
      <NavLink to={`/profile/${id}`} className={myClass}>
        <div className="author-block__top">
          <div className="author-top__img">
            <img src={avatar} alt="" />
          </div>
          <div className="author-top__info">
            <h3 className="author-top__fullName">{full_name}</h3>
            <div className="author-top_rating">
              {place_in_top ? (
                <span>
                  {place_in_top} місце з {amount} авторів
                </span>
              ) : (
                <>
                  <img src={top ? star : mark} alt="" />
                  <span>{top ? 'У топі авторів' : 'Не в топі авторів'}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="author-bot__statistic">
          <div className="author-statistic__wrapper">
            <span className="author-statistic__number">{amount_publications}</span>
            <span className="author-statistic__type">
              {setTextToPublication(amount_publications)}
            </span>
          </div>
          <div className="author-statistic__border"></div>
          <div className="author-statistic__wrapper">
            <span className="author-statistic__number">{total_days}</span>
            <span className="author-statistic__type">Днів на сайті</span>
          </div>
          <div className="author-statistic__border"></div>
          <div className="author-statistic__wrapper">
            <span className="author-statistic__number">{views}</span>
            <span className="author-statistic__type">Переглядів</span>
          </div>
        </div>

        {token && notMe ? (
          <div
            className="author-more__wrapper"
            ref={node => (this._more = node)}
            onClick={this.handleStopPropogation}
          >
            <img
              className="author-img__more"
              src={more}
              alt=""
              onClick={this.handleShowDropList}
              ref={node => (this._img = node)}
            />
            <ul className={dropClass} ref={node => (this._list = node)}>
              <li className="author-list__item" onClick={this.handleAddToBookmark}>
                {favorite ? 'Видалити з закладок' : 'Додати в закладки'}
              </li>
            </ul>
          </div>
        ) : null}

        {/* triage */}
        <div className="top-author__star">
          <div className="absolute-triagle"></div>
          <img src={king} alt="" />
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

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      addToAuthorToFavorite,
      removeAuthorFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AuthorBlok))

AuthorBlok.propTypes = {
  userData: PropTypes.object.isRequired,
  removeAuthorFromFavorite: PropTypes.func.isRequired,
  addToAuthorToFavorite: PropTypes.func.isRequired,
}
