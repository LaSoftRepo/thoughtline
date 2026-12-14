import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import ShowMoreText from 'react-show-more-text'

import { convertTime } from './../../../Functions/functions'

import { time, more, deleteIcon } from 'assets/svg'

import './style.scss'

export default class UserComment extends Component {
  state = {
    dropList: false,
  }

  handleOpenDropList = () => {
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
    const { author, content, created_at, id, removeSubcomment } = this.props
    const dropClass = classnames('adminUser-dropList', { 'display-none': !dropList })

    return (
      <div className="adminUser-subcomment">
        <div className="adminUser-block__author">
          <div className="adminSubcomment-author__avatar">
            <img src={author.avatar} alt="" />
          </div>
          <div className="adminUser-author__info">
            <span className="adminUser-author__fullName">{author.full_name}</span>
            <div className="adminUser-period">
              <img src={time} alt="" />
              <span>{convertTime(created_at)}</span>
            </div>
          </div>
        </div>
        <p className="adminUser-content">
          <ShowMoreText
            lines={5}
            more="Розгорнути відповідь"
            less="Згорнути відповідь"
            anchorClass="show-more-less"
          >
            {content}
          </ShowMoreText>
        </p>
        <div className="adminUser-more__wrapper" ref={node => (this._more = node)}>
          <img
            className="adminSubcomment-img__more"
            src={more}
            alt=""
            onClick={this.handleOpenDropList}
            ref={node => (this._img = node)}
          />
          <ul className={dropClass} ref={node => (this._list = node)}>
            <li className="adminUser-list__item" onClick={() => removeSubcomment(id)}>
              <img src={deleteIcon} alt="" />
              Видалити
            </li>
          </ul>
        </div>
      </div>
    )
  }
}

UserComment.propTypes = {
  author: PropTypes.object.isRequired,
  content: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  removeSubcomment: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
}
