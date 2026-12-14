import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'

import { Contact } from 'components/common'
import Button from 'components/ui/@Button'

import { setTextToPublication } from 'components/common/Functions/functions'

import { addToAuthorToFavorite, removeAuthorFromFavorite, getUserData } from 'api/profile'
import { sendMessageToSomeone } from 'api/user-messaging'
import { showSnackBar } from 'api/snackbar'

import { star, bookmark, bookmarkHover, bookmarkFill } from 'assets/svg'

import './style.scss'

class UserInfo extends Component {
  state = {
    token: localStorage.getItem('thoughtLine'),
    contact: false,
    userId: 0,
  }

  handleHoverBookmark = () => {
    const img = this._bookmark
    img.src = bookmarkHover
  }

  handleRemoveHover = () => {
    const img = this._bookmark
    const { favorite } = this.props.profile.author
    if (favorite) {
      img.src = bookmarkFill
    } else {
      img.src = bookmark
    }
  }

  handleAddToBookmark = () => {
    const { token } = this.state
    const { addToAuthorToFavorite, removeAuthorFromFavorite, getUserData } = this.props
    const { favorite } = this.props.profile.author
    const { id } = this.props.match.params
    if (favorite && token) {
      removeAuthorFromFavorite(id)
      getUserData(id, () => {})
    } else if (!favorite && token) {
      addToAuthorToFavorite(id)
      getUserData(id, () => {})
    }
  }

  handleContactUsClose = () => {
    this.setState({ contact: false })
  }

  handleContactUsOpen = id => {
    const { id: userId } = this.props.userData
    if (userId) {
      this.setState({ contact: true, userId: id })
    } else {
      this.props.showSnackBar({
        open: true,
        message: 'Спочатку залогіньтесь',
        type: 'warning',
      })
    }
  }

  render() {
    const { contact, userId } = this.state
    const { author } = this.props.profile
    const { userData, sendMessageToSomeone } = this.props

    let image = bookmark
    if (author) {
      if (author.favorite) {
        image = bookmarkFill
      }
    }

    let publication = ''
    if (author) {
      publication = setTextToPublication(author.amount_publications)
    }

    return (
      <Fragment>
        {author ? (
          <section className="user-info">
            <div className="user-img__container">
              <img src={author.avatar} alt="" />
            </div>

            <h3 className="user-title">{author.full_name}</h3>

            {userData.id !== author.id && userData?.id ? (
              <div className="user-addToBookMark">
                <img
                  onMouseOver={this.handleHoverBookmark}
                  onMouseLeave={this.handleRemoveHover}
                  ref={node => (this._bookmark = node)}
                  src={image}
                  alt=""
                />

                <ul className="user-favorite__list" ref={node => (this._list = node)}>
                  {author.favorite ? (
                    <li className="post-list__item" onClick={this.handleAddToBookmark}>
                      Відписатись від автора
                    </li>
                  ) : (
                    <li className="post-list__item" onClick={this.handleAddToBookmark}>
                      Підписатись на автора
                    </li>
                  )}
                </ul>
              </div>
            ) : null}

            {author.top ? (
              <div className="user-top">
                <img src={star} alt="" />
                <span>Топ</span>
              </div>
            ) : null}

            <div className="user-counter">
              <div className="user-counter__type">
                <span className="user-counter__number">{author.amount_publications}</span>
                <span className="user-counter__name">{publication}</span>
              </div>
              <div className="user-counter__type">
                <span className="user-counter__number">{author.total_days}</span>
                <span className="user-counter__name">Днів на сайті</span>
              </div>
              <div className="user-counter__type">
                <span className="user-counter__number">{author.views}</span>
                <span className="user-counter__name">Переглядів</span>
              </div>
            </div>

            <div className="user-btn-wrapper">
              {userData.id === author.id ? (
                <Button
                  component={NavLink}
                  to="/settings"
                  variant="contained"
                  defBtn={true}
                  fullWidth
                >
                  Налаштування
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    this.handleContactUsOpen(author.id)
                  }}
                  variant="contained"
                  defBtn={true}
                  fullWidth
                >
                  Повідомлення
                </Button>
              )}
            </div>

            {author.description.length ? (
              <div className="user-aboutMe">
                <div className="user-aboutMe__text">Про себе</div>
                <div className="user-aboutMe__value">{author.description}</div>
              </div>
            ) : null}

            {author.favorite_book.length ? (
              <div className="user-aboutMe">
                <div className="user-aboutMe__text">Улюблена книга</div>
                <div className="user-aboutMe__value">{author.favorite_book}</div>
              </div>
            ) : null}

            {author.favorite_film.length ? (
              <div className="user-aboutMe">
                <div className="user-aboutMe__text">Улюблений фільм</div>
                <div className="user-aboutMe__value">{author.favorite_film}</div>
              </div>
            ) : null}

            {author.hobby.length ? (
              <div className="user-aboutMe">
                <div className="user-aboutMe__text">Хобі</div>
                <div className="user-aboutMe__value">{author.hobby}</div>
              </div>
            ) : null}

            {author.credo.length ? (
              <div className="user-aboutMe">
                <div className="user-aboutMe__text">Життєве кредо</div>
                <div className="user-aboutMe__value">{author.credo}</div>
              </div>
            ) : null}

            <span className="user-region">{author.region}</span>
          </section>
        ) : null}
        {contact ? (
          <Contact
            open={contact}
            title={`Зв'язатись з користувачем`}
            onCloseModal={this.handleContactUsClose}
            sendMessageToSomeone={sendMessageToSomeone}
            typeId={userId}
          />
        ) : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    profile: state.profile,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      addToAuthorToFavorite,
      removeAuthorFromFavorite,
      getUserData,
      sendMessageToSomeone,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(UserInfo))

UserInfo.propTypes = {
  userData: PropTypes.object.isRequired,
  profile: PropTypes.object.isRequired,
  sendMessageToSomeone: PropTypes.func.isRequired,
  getUserData: PropTypes.func.isRequired,
  removeAuthorFromFavorite: PropTypes.func.isRequired,
  addToAuthorToFavorite: PropTypes.func.isRequired,
}
