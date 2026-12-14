import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import ShowMoreText from 'react-show-more-text'

import SubComment from './SubComment'

import { convertTime } from 'components/common/Functions/functions'

import { time, more, deleteIcon, showMore as showMoreIco, showLess } from 'assets/svg'

import './style.scss'

export default class UserComment extends Component {
  state = {
    dropList: false,
    showMore: false,
  }

  handleShowMore = () => {
    const { showMore } = this.state
    this.setState({
      showMore: !showMore,
    })
  }

  handleRemoveComment = () => {
    const { remove, id } = this.props
    remove(id)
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
    const { dropList, showMore } = this.state
    const { answer, author, content, created_at, remove } = this.props
    const dropClass = classnames('adminUser-dropList', { 'display-none': !dropList })
    let source = showMoreIco

    let updatedAnswers = [...answer]

    if (answer.length >= 2) {
      updatedAnswers = updatedAnswers.slice(0, 2)
    }

    if (showMore) {
      source = showLess
      updatedAnswers = [...answer]
    }

    return (
      <div className="adminUser-comment">
        <div className="adminUser-block__author">
          <div className="adminUser-author__avatar">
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

        {answer.length
          ? updatedAnswers.map(props => (
              <SubComment key={props.id} {...props} removeSubcomment={remove} />
            ))
          : null}

        {answer.length > 2 ? (
          <div className="show-more" onClick={this.handleShowMore}>
            <div className="show-more__inside">
              <span>{showMore ? 'Приховати всі відповіді' : 'Показати всі відповіді'}</span>
              <img src={source} alt="" />
            </div>
          </div>
        ) : null}

        <div className="adminUser-more__wrapper" ref={node => (this._more = node)}>
          <img
            className="adminUser-img__more"
            src={more}
            alt=""
            onClick={this.handleOpenDropList}
            ref={node => (this._img = node)}
          />
          <ul className={dropClass} ref={node => (this._list = node)}>
            <li className="adminUser-list__item" onClick={this.handleRemoveComment}>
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
  answer: PropTypes.array.isRequired,
  author: PropTypes.object.isRequired,
  content: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  remove: PropTypes.func.isRequired,
}
