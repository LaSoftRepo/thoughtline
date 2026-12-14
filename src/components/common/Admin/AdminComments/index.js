import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import ShowMoreText from 'react-show-more-text'

import { convertTime } from 'components/common/Functions/functions'

import { more, time, deleteIcon } from 'assets/svg'

import './style.scss'

export default class AdminComments extends Component {
  state = {
    dropList: false,
  }

  handleOpenList = () => {
    const { dropList } = this.state
    this.setState({ dropList: !dropList }, () => {
      document.addEventListener('click', this.handleCloseList)
    })
  }

  handleRemoveComment = () => {
    const { id, removeComment } = this.props
    removeComment(id)
  }

  handleCloseList = () => {
    this.setState({ dropList: false }, () => {
      document.removeEventListener('click', this.handleCloseList)
    })
  }

  render() {
    const { dropList } = this.state
    const { author, content, created_at } = this.props
    const dropClass = classnames('adminPost-dropList', { 'open-list': dropList })

    return (
      <div className="adminPost-commentar__block">
        <div className="adminPost-commentar__top">
          <div className="adminPost-img-wrapper">
            <img src={author.avatar} alt="" />
          </div>
          <span className="adminPost-author-name">{author.full_name}</span>
        </div>
        <p className="adminPost-paragraph">
          <ShowMoreText
            lines={5}
            more="Розгорнути відповідь"
            less="Згорнути відповідь"
            anchorClass="show-more-less"
          >
            {content}
          </ShowMoreText>
        </p>

        <div className="adminPost-time">
          <img className="adminPost-image" src={time} alt="" />
          <span className="adminPost-text">{convertTime(created_at)}</span>
        </div>

        <div
          className="adminPost-more__wrapper"
          ref={node => (this._block = node)}
          onClick={this.handleOpenList}
        >
          <img
            className="adminPost-img__more"
            src={more}
            alt=""
            onClick={this.handleShowDropList}
            ref={node => (this._img = node)}
          />
          <ul className={dropClass} ref={node => (this._list = node)}>
            <li className="adminPost-list__item" onClick={this.handleRemoveComment}>
              <img src={deleteIcon} alt="" />
              Видалити
            </li>
          </ul>
        </div>
      </div>
    )
  }
}

AdminComments.propTypes = {
  author: PropTypes.object.isRequired,
  content: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
}
