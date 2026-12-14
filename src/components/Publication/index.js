import React, { Component, Fragment } from 'react'
import Helmet from 'react-helmet'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import { withRouter, NavLink } from 'react-router-dom'
import { Element, scroller } from 'react-scroll'

import { ComentarsBlock, Contact, Loader } from 'components/common'
import Rating from './Rating'
import Recomend from './Recomend'

import setUnauthorizeRating from './useSetUnauthorizeRating'
import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'
import { sendMessageToSomeone } from 'api/user-messaging'
import { showSnackBar } from 'api/snackbar'

import {
  getPublicationData,
  getRecomendedPosts,
  setPublicationMark,
  sendCommentToPublication,
  sendSubcommentToPublication,
} from 'api/publication'

import { setTextToPublication, convertTime } from 'components/common/Functions/functions'

import {
  time as timeImg,
  facebookPublication as facebook,
  linked,
  twitter,
  copyLink,
  bookmarkAdded,
  bookmarkAdd,
} from 'assets/svg'
import { titleRating, titleRatingMobile } from 'assets/png'

import './style.scss'

const shareList = [
  {
    url: 'https://www.facebook.com/sharer/sharer.php?u=',
    icon: facebook,
  },
  {
    url: 'https://www.linkedin.com/sharing/share-offsite/?url=',
    icon: linked,
  },
  {
    url: 'https://twitter.com/share?url=',
    icon: twitter,
  },
]

class Publication extends Component {
  state = {
    loader: true,
    success: false,
    showMore: false,
    scroll: true,
    contact: false,
    userId: 0,
  }

  handleContactUsClose = () => {
    this.setState({ contact: false })
  }

  handleContactUsOpen = id => {
    this.setState({ contact: true, userId: id })
  }

  handleScrollTo = element => {
    this.setState(
      {
        scroll: false,
      },
      () => {
        setTimeout(() => {
          scroller.scrollTo(element, {
            duration: 800,
            delay: 100,
            smooth: true,
          })
        }, 1000)
      }
    )
  }

  handleShowAllComment = () => {
    const { showMore } = this.state
    this.setState({ showMore: !showMore })
  }

  handleSendComment = comentar => {
    const { id } = this.props.publication
    const { sendCommentToPublication } = this.props
    const data = {
      publication: id,
      content: comentar,
    }
    sendCommentToPublication(data, this.handleRefreshData)
  }

  handleSendSubComment = data => {
    const { sendSubcommentToPublication } = this.props

    sendSubcommentToPublication(data, this.handleRefreshData)
  }

  handleGoToCategory = () => {
    const { category } = this.props.publication
    this.props.history.push(`/category/${category.path}`)
  }

  handleError = () => {
    this.setState({
      loader: false,
      handleSetMark: 'none',
    })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false, handleSetMark: 'none', success: true })
  }

  handleSetMark = nextMark => {
    const { userInfo, publication } = this.props
    const { author } = this.props.publication
    const user = localStorage.getItem('thoughtLine')

    if (!!user && author.id !== userInfo.id) {
      const { setPublicationMark, userInfo } = this.props

      this.handleSetLoaderToTrue()

      this.setState({
        handleSetMark: 'none',
      })

      const body = {
        publication: publication.id,
        value: nextMark,
        user: userInfo.id,
      }

      setPublicationMark(body, this.handleRefreshData)
    } else if (!user) {
      const markData = {
        publication: publication.id,
        value: nextMark,
        user: 'need login',
      }
      const setRating = setUnauthorizeRating(markData)
      setRating()
      this.props.history.push('/sign-in')
    }
  }

  handleSetBookmark = () => {
    const { removePostFromFavorite, addToPostToFavorite } = this.props
    const { id, favorite } = this.props.publication

    const token = localStorage.getItem('thoughtLine')

    if (favorite && token) {
      this.handleSetLoaderToTrue()
      removePostFromFavorite(id, this.handleRefreshData)
    } else if (!favorite && token) {
      this.handleSetLoaderToTrue()
      addToPostToFavorite(id, this.handleRefreshData)
    }
  }

  handleRefreshData = () => {
    //refresh without loader
    const { getPublicationData } = this.props
    const { id } = this.props.match.params
    getPublicationData(id, this.handleStopLoader, this.handleError)
  }

  handleCopyLink = () => {
    this.props.showSnackBar({
      open: true,
      message: 'Скопійовано в буфер обміну',
      type: 'success',
    })
  }

  handleGetAllData = (id = this.props.match.params.id) => {
    this.handleSetLoaderToTrue()
    const { getPublicationData, getRecomendedPosts } = this.props
    getPublicationData(id, this.handleStopLoader, this.handleError)
    getRecomendedPosts(id)
  }

  componentDidMount() {
    this.handleGetAllData()
  }

  componentDidUpdate(prevProps) {
    const { scroll } = this.state
    const { body } = this.props.publication
    if (this._editor && body) {
      this._editor.innerHTML = body
    }

    if (prevProps?.location?.scrollTo && scroll) {
      this.handleScrollTo('comments')
    }
  }

  render() {
    const { loader, contact, userId } = this.state

    const { recomendations, sendMessageToSomeone, userInfo, publication } = this.props

    const {
      main_image,
      category,
      top,
      title,
      author,
      created_at,
      tags,
      marks,
      comment,
      rates,
      favorite,
      error,
    } = publication

    return (
      <Fragment>
        {error ? <h1 className="wrong-publication">Такої публікації не існує</h1> : null}
        {main_image ? (
          <>
            <Helmet>
              <title>{title || 'ThoughtLine'}</title>
            </Helmet>
            <article className="publication-page">
              <div className="mainPage-avatar">
                <img src={main_image} alt="" />

                <div className="mainPage-category">
                  <div
                    className="mainPage-category__type"
                    onClick={this.handleGoToCategory}
                    style={{ backgroundColor: category.color }}
                  >
                    {category.value}
                  </div>
                  {top ? (
                    <NavLink to="/top" className="mainPage-category__top ">
                      Топ
                    </NavLink>
                  ) : null}
                </div>
              </div>

              <h1 className="mainPage-title">{title}</h1>
              <div className="mainPage-author">
                <NavLink to={`/profile/${author.id}`} className="mainPage-author__wrapper">
                  <img src={author.avatar} alt="" />
                </NavLink>
                <NavLink to={`/profile/${author.id}`} className="mainPage-author__info">
                  <span className="mainPage-author__name">{author.full_name}</span>
                  <div className="mainPage-time__wrapper">
                    <img src={timeImg} alt="" />
                    <time className="mainPage-author__time">{convertTime(created_at)}</time>
                  </div>
                </NavLink>

                <div className="author-popup">
                  <NavLink to={`/profile/${author.id}`} className="popup-image__block">
                    <div className="popup-publication__img">
                      <img src={author.avatar} alt="" />
                    </div>
                    <h3 className="popup-publication__fullname">{author.full_name}</h3>
                  </NavLink>

                  <div className="popup-statistic__data">
                    <div className="popup-user__data">
                      <span className="popup-user__number">{author.amount_publications}</span>
                      <span className="popup-user__type">
                        {setTextToPublication(author.amount_publications)}
                      </span>
                    </div>

                    <div className="popup-user__data">
                      <span className="popup-user__number">{author.total_days}</span>
                      <span className="popup-user__type">Днів на сайті</span>
                    </div>

                    <div className="popup-user__data">
                      <span className="popup-user__number">{author.views}</span>
                      <span className="popup-user__type">Переглядів</span>
                    </div>
                  </div>

                  {userInfo.id !== author.id ? (
                    <div
                      className="popup-btn__message"
                      onClick={() => this.handleContactUsOpen(author.id)}
                    >
                      Повідомлення
                    </div>
                  ) : (
                    <NavLink className="popup-btn__message" to="/settings">
                      Налаштування
                    </NavLink>
                  )}
                </div>
              </div>

              <div className="mainPage-smaller__size">
                <div className="post-info-wrapper">
                  <div className="post-bookmark">
                    {userInfo.id ? (
                      <img
                        src={favorite ? bookmarkAdded : bookmarkAdd}
                        title={favorite ? `Видалити з закладок` : `Додати в закладки`}
                        alt={favorite ? `Видалити з закладок` : `Додати в закладки`}
                        onClick={this.handleSetBookmark}
                      />
                    ) : null}
                  </div>
                </div>

                <div className="editor user-publication" ref={node => (this._editor = node)}></div>

                {tags.length ? (
                  <div className="publication-tags">
                    {tags.map((item, index) => {
                      return (
                        <div key={index} className="publication-tag">
                          {item}
                        </div>
                      )
                    })}
                  </div>
                ) : null}

                <div className="publication-mark">
                  <div className="pubication-mark__left">
                    <div className="publ-mark__container">
                      <div className="give-mark__publ">
                        <Rating
                          marks={marks}
                          setMark={this.handleSetMark}
                          rates={rates}
                          userId={userInfo?.id}
                          authorId={publication?.author?.id}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="publication-mark__right">
                    {shareList.map(({ url, icon }, index) => (
                      <a
                        href={`${url}${window.location.href}`}
                        key={index}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="publication-mark__icon"
                        style={{ WebkitMaskImage: `url(${icon})` }}
                      >
                        #
                      </a>
                    ))}

                    <CopyToClipboard text={window.location.href} onCopy={this.handleCopyLink}>
                      <div
                        className="publication-mark__icon"
                        style={{ WebkitMaskImage: `url(${copyLink})` }}
                      />
                    </CopyToClipboard>
                  </div>

                  <img className="publication-rating-title" src={titleRating} alt="" />
                  <img className="publication-rating-mobile-title" src={titleRatingMobile} alt="" />
                </div>

                <Element name="comments">
                  <ComentarsBlock
                    comentars={comment}
                    sendComment={this.handleSendComment}
                    sendSubComment={this.handleSendSubComment}
                  />
                </Element>

                <div className="publication-title__wrapper">
                  <NavLink to="/recomend" className="publication-title__recomendation">
                    ThoughtLine рекомендує
                  </NavLink>
                </div>
                {recomendations ? (
                  <div className="post-recomendation__wrapper">
                    {recomendations.map(props => (
                      <Recomend key={props.id} updatePost={this.handleGetAllData} {...props} />
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          </>
        ) : null}
        {loader ? <Loader /> : null}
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
    publication: state.post,
    userInfo: state.userInfo,
    recomendations: state.recomended,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getPublicationData,
      getRecomendedPosts,
      setPublicationMark,
      sendCommentToPublication,
      sendSubcommentToPublication,
      sendMessageToSomeone,
      showSnackBar,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Publication))

Publication.propTypes = {
  id: PropTypes.string.isRequired,
}
