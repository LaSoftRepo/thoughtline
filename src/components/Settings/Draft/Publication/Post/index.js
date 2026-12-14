import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'

import { Loader } from 'components/common'

import { removeDraft, getAllDrafts } from 'api/draft-action'

import { convertTime } from 'components/common/Functions/functions'

import { time, more } from 'assets/svg'

import './style.scss'

class Post extends Component {
  state = {
    dropList: false,
    loader: false,
  }

  handleRedirect = () => {
    const { id, redirect } = this.props
    redirect(`/draft-edit/${id}`)
  }

  handleShowDropList = () => {
    this.setState({ dropList: true }, () => {
      document.addEventListener('click', this.handleCloseDropList)
    })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleGetAllDrafts = () => {
    const { getAllDrafts } = this.props
    this.handleSetLoaderToTrue()
    getAllDrafts(this.handleSetLoaderToFalse)
  }

  handleStopPropogation = e => {
    e.preventDefault()
    e.stopPropagation()
  }

  handleRemoveDraft = e => {
    const { removeDraft, id } = this.props
    this.handleSetLoaderToTrue()
    removeDraft(id, this.handleSetLoaderToFalse, this.handleGetAllDrafts)
  }

  handleCloseDropList = () => {
    this.setState({ dropList: false }, () => {
      document.removeEventListener('click', this.handleCloseDropList)
    })
  }

  render() {
    const { dropList, loader } = this.state
    const { title, categoryType, data, img, id } = this.props

    const { category, color } = categoryType
    const dropClass = classnames('post-list', { 'no-active': !dropList })

    const result = convertTime(data)

    return (
      <NavLink to={`/draft-edit/${id}`} className="posts-wrapper" onClick={this.handleRedirect}>
        <div className="post-image">
          <img className="post-logo" src={img} alt="" />
        </div>
        <div className="post-info">
          <div style={{ backgroundColor: color }} className="post-category">
            {category}
          </div>
          <p className="post-title">{title}</p>
          <div className="post-time">
            <img className="post-time__image" src={time} alt="" />
            <time className="post-time__text">{result}</time>
          </div>
        </div>
        <div
          className="post-more__wrapper"
          ref={node => (this._block = node)}
          onClick={this.handleStopPropogation}
        >
          <img
            className="posts-img__more"
            src={more}
            alt=""
            onClick={this.handleShowDropList}
            ref={node => (this._img = node)}
          />
          <ul className={dropClass} ref={node => (this._list = node)}>
            <li className="post-list__item" onClick={this.handleRemoveDraft}>
              Видалити з чернеток
            </li>
          </ul>
        </div>
        {loader ? <Loader /> : null}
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
      getAllDrafts,
      removeDraft,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Post))

Post.propTypes = {
  userData: PropTypes.object,
  removeDraft: PropTypes.func,
  getAllDrafts: PropTypes.func,
  title: PropTypes.string,
  data: PropTypes.string,
}
