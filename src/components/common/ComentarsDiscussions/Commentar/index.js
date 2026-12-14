import React, { Component } from 'react'
import classnames from 'classnames'
import ShowMoreText from 'react-show-more-text'
import PropTypes from 'prop-types'
import { withRouter, NavLink } from 'react-router-dom'
import { connect } from 'react-redux'

import { convertTime } from 'components/common/Functions/functions'

import { ResizableTextarea } from 'components/common'
import { Subcomment } from './Subcomment'

import { time, send, showMore as showMoreIcon, showLess } from 'assets/svg'

import './style.scss'

class Commentar extends Component {
  state = {
    answerBtn: false,
    textArea: true,
    value: '',
    showMore: false,
  }

  handleShowMore = () => {
    const { showMore } = this.state
    this.setState({
      showMore: !showMore,
    })
  }

  handleSetTextArea = value => {
    this.setState({ value })
  }

  handleClearTextArea = () => {
    this.setState({
      value: '',
      answerBtn: false,
      textArea: true,
    })
  }

  handleSendSubcomment = () => {
    if (this._subcomment.value.trim().length) {
      const { id, sendSubComment } = this.props
      const data = {
        comment: id,
        content: this._subcomment.value.trim(),
      }
      this.handleClearTextArea()
      sendSubComment(data)
    }
  }

  handleClickAnswer = () => {
    this.setState({ answerBtn: true, textArea: false }, () => {
      this._subcomment.focus()
    })
  }

  render() {
    const { author, answer, created_at, content, id, onlyRead } = this.props
    const { avatar } = this.props.userInfo
    const { answerBtn, textArea, value, showMore } = this.state
    let source = showMoreIcon
    const btnClass = classnames('give-answer', {
      'subcomment-none': answerBtn,
    })
    const areaClass = classnames('create-subcomment', {
      'subcomment-none': textArea,
    })
    let updatedAnswers = [...answer]

    if (answer.length >= 2) {
      updatedAnswers = updatedAnswers.slice(0, 2)
    }

    if (showMore) {
      source = showLess
      updatedAnswers = [...answer]
    }

    return (
      <div className="comentar" id={`commentar-${id}`}>
        <div className="comentar-container">
          <NavLink to={`/profile/${author.id}`} className="commentar-image__block">
            <div className="mainPage-author__wrapper">
              <img src={author.avatar} alt="" />
            </div>
            <div className="mainPage-author__info">
              <span className="mainPage-author__name">{author.full_name}</span>
              <div className="mainPage-time__wrapper">
                <img src={time} alt="" />
                <time className="mainPage-author__time">{convertTime(created_at)}</time>
              </div>
            </div>
          </NavLink>
          <p className="commentar-content">
            <ShowMoreText
              lines={5}
              more="Розгорнути відповідь"
              less="Згорнути відповідь"
              anchorClass="show-more-less"
            >
              {content}
            </ShowMoreText>
          </p>
          {avatar && !onlyRead ? (
            <div className={btnClass} onClick={this.handleClickAnswer}>
              Відповісти
            </div>
          ) : null}

          <div className={areaClass}>
            <div className="user-comment__avatar">
              <img src={avatar} alt="" />
            </div>
            <div className="user-comment__area">
              <ResizableTextarea
                refs={node => (this._subcomment = node)}
                placeholder="Написати коментар"
                setArea={this.handleSetTextArea}
                value={value}
              />
            </div>
            <div className="user-comment__send">
              <img src={send} alt="" onClick={this.handleSendSubcomment} />
            </div>
          </div>

          {answer.length ? (
            <div className="subcomment">
              {updatedAnswers.map((subcomment, index) => (
                <Subcomment key={index} {...subcomment} />
              ))}
            </div>
          ) : null}
        </div>
        {answer.length > 2 ? (
          <div className="show-more" onClick={this.handleShowMore}>
            <div className="show-more__inside">
              <span>{showMore ? 'Приховати всі відповіді' : 'Показати всі відповіді'}</span>
              <img src={source} alt="" />
            </div>
          </div>
        ) : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    userInfo: state.userInfo,
  }
}

export default withRouter(connect(mapStateToProps, null)(Commentar))

Commentar.propTypes = {
  userInfo: PropTypes.object.isRequired,
  author: PropTypes.object.isRequired,
  answer: PropTypes.array.isRequired,
  created_at: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
}
