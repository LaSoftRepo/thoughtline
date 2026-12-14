import React, { Fragment, Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import { Element } from 'react-scroll'
import PropTypes from 'prop-types'

import { Loader } from 'components/common'
import { ComentarsBlock } from 'components/common'

import { convertTime } from 'components/common/Functions/functions'
import { getNewsInfo, sendCommentToNews, sendSubcommentToNews } from 'api/news'

import { time, eye, commentIco } from 'assets/svg'

import './style.scss'

class News extends Component {
  state = {
    loader: false,
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleSendComment = comentar => {
    const { id } = this.props.newsInfo
    const { sendCommentToNews } = this.props
    const data = {
      news: id,
      content: comentar,
    }

    sendCommentToNews(data, this.handleGetAllData)
  }

  handleSendSubComment = data => {
    const { sendSubcommentToNews } = this.props

    sendSubcommentToNews(data, this.handleGetAllData)
  }

  handleGetAllData = () => {
    const { getNewsInfo } = this.props
    const { id } = this.props.match.params
    getNewsInfo(id, this.handleStopLoader)
  }

  componentDidMount() {
    this.handleStartLoader()
    this.handleGetAllData()
  }

  componentDidUpdate() {
    const { body } = this.props.newsInfo
    if (this._editor) {
      this._editor.innerHTML = body
    }
  }

  render() {
    const { loader } = this.state
    const {
      main_image,
      author,
      created_at,
      get_number_of_comments,
      views_number,
      title,
      comment,
    } = this.props.newsInfo

    return (
      <Fragment>
        {author ? (
          <div className="main-news__page">
            <h2 className="news-content__title">{title}</h2>

            <div className="main-news__author">
              <span className="main-news__text">Автор:</span>
              <span className="main-news__text main-news__fullName">{author.last_name}</span>
            </div>

            <div className="news-content__statistic">
              <div className="news-time">
                <img className="news-time__image" src={time} alt="" />
                <span className="news-time__text">{convertTime(created_at)}</span>
              </div>
              <div className="news-bot__wrapper">
                <div className="news-bot__block">
                  <img src={commentIco} alt="" />
                  <span>{get_number_of_comments}</span>
                </div>
                <div className="news-bot__block news-bot__comment">
                  <img src={eye} alt="" />
                  <span>{views_number}</span>
                </div>
              </div>
            </div>

            <div className="news-avatar">
              <img className="news-avatar__img" src={main_image} alt="" />
            </div>
            <div className="news-content">
              <div className="editor news-editor" ref={node => (this._editor = node)}></div>

              <Element name="comments">
                <ComentarsBlock
                  comentars={comment}
                  sendComment={this.handleSendComment}
                  sendSubComment={this.handleSendSubComment}
                />
              </Element>
            </div>
          </div>
        ) : null}
        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    newsInfo: state.newsInfo,
    userInfo: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getNewsInfo,
      sendCommentToNews,
      sendSubcommentToNews,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(News))

News.propTypes = {
  userInfo: PropTypes.object.isRequired,
  newsInfo: PropTypes.object.isRequired,
  getNewsInfo: PropTypes.func.isRequired,
  sendCommentToNews: PropTypes.func.isRequired,
  sendSubcommentToNews: PropTypes.func.isRequired,
}
