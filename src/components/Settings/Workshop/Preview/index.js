import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { getUserDraftPublication } from 'api/workshop-action'

import { ReturnBack } from 'components/common'

import { convertTime } from 'components/common/Functions/functions'

import { time } from 'assets/svg'

import './style.scss'

class Preview extends Component {
  constructor(props) {
    super(props)
    this.previewId = sessionStorage.getItem('previewId')

    this.state = {
      data: {
        tags: [],
      },
      loader: true,
    }
  }

  handleSetResponse = data => {
    this.setState({
      loader: false,
      data,
    })

    this._editor.innerHTML = data?.body
  }

  handleSetLoaderToFalse = () => {
    this.setState({
      loader: false,
    })
  }

  componentDidMount() {
    if (!this.previewId) {
      this.props.history.goBack()
      return null
    } else {
      const { getUserDraftPublication } = this.props
      getUserDraftPublication(this.previewId, this.handleSetResponse, this.handleSetLoaderToFalse)
    }
  }

  render() {
    const { userData } = this.props
    const { category, title, tags, main_image, created_at } = this.state.data

    return (
      <Fragment>
        <div className="setting-back__wrapper">
          <ReturnBack title="Попередній перегляд" />
        </div>
        <div className="publication-page">
          <div className="mainPage-avatar">
            <img src={main_image} alt="" />
            {category ? (
              <div className="mainPage-category">
                <div
                  className="mainPage-category__type"
                  onClick={this.handleGoToCategory}
                  style={{ backgroundColor: category.color }}
                >
                  {category.value}
                </div>
                <div className="mainPage-category__top ">Топ</div>
              </div>
            ) : null}
          </div>
          <h3 className="mainPage-title">{title}</h3>

          <div className="mainPage-smaller__size">
            <div className="mainPage-author">
              <div className="mainPage-author__wrapper">
                <img src={userData.avatar} alt="" />
              </div>

              <div className="mainPage-author__info">
                <span className="mainPage-author__name">
                  {userData.first_name + ' ' + userData.last_name}
                </span>
                <div className="mainPage-time__wrapper">
                  <img src={time} alt="" />
                  <time className="mainPage-author__time">{convertTime(created_at)}</time>
                </div>
              </div>
            </div>

            <div className="editor" ref={node => (this._editor = node)}></div>

            <div className="publication-tags">
              {tags.map((item, index) => {
                return (
                  <div key={index} className="publication-tag">
                    {item}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Fragment>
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
      getUserDraftPublication,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Preview))
