import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { convertTime } from 'components/common/Functions/functions'

import { adminGetDataOnePost } from 'api/adminPublications'

import { time } from 'assets/svg'

import './style.scss'

class Preview extends Component {
  constructor(props) {
    super(props)
    this.previewId = sessionStorage.getItem('previewId')

    this.state = {
      croppedUrl: '',
      data: {
        tags: [],
      },
      loader: true,
    }
  }

  handleSetLoaderToFalse = () => {
    this.setState({
      loader: false,
    })
  }

  handleSetResponse = data => {
    this.setState({
      loader: false,
      data,
    })

    this._editor.innerHTML = data?.body
  }

  componentDidMount() {
    try {
      if (this.previewId) {
        const { adminGetDataOnePost } = this.props
        adminGetDataOnePost(this.previewId, this.handleSetResponse, this.handleSetLoaderToFalse)
      } else {
        this.props.history.goBack()
        return null
      }
    } catch (e) {
      return e
    }
  }

  render() {
    const { category, title, author, tags, created_at, main_image } = this.state.data

    return (
      <section className="publication-page">
        <div className="mainPage-avatar">
          <img src={main_image} alt="" />
          <div className="mainPage-category">
            {category ? (
              <div
                className="mainPage-category__type"
                onClick={this.handleGoToCategory}
                style={{ backgroundColor: category.color }}
              >
                {category.value}
              </div>
            ) : null}
            <div className="mainPage-category__top ">Топ</div>
          </div>
        </div>
        <h3 className="mainPage-title">{title}</h3>

        <div className="mainPage-smaller__size">
          {author ? (
            <div className="mainPage-author">
              <div className="mainPage-author__wrapper">
                <img src={author.avatar} alt="" />
              </div>
              <div className="mainPage-author__info">
                <span className="mainPage-author__name">
                  {author.first_name + ' ' + author.last_name}
                </span>
                <div className="mainPage-time__wrapper">
                  <img src={time} alt="" />
                  <time className="mainPage-author__time">{convertTime(created_at)}</time>
                </div>
              </div>
            </div>
          ) : null}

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
      </section>
    )
  }
}

const mapStateToProps = state => {
  return {
    publication: state.post,
    userInfo: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminGetDataOnePost,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Preview))
