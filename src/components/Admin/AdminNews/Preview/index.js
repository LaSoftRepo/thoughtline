import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { convertTime } from 'components/common/Functions/functions'

import { getUserDraftPublication } from 'api/workshop-action'
import { adminCreateNewNews, adminGetInfoAboutNews } from 'api/admin-news'

import { time, logo } from 'assets/svg'

class Preview extends Component {
  constructor(props) {
    super(props)
    this.previewNewsId = sessionStorage.getItem('previewNewsId')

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
      if (this.previewNewsId) {
        const { adminGetInfoAboutNews } = this.props
        adminGetInfoAboutNews(
          this.previewNewsId,
          this.handleSetLoaderToFalse,
          this.handleSetResponse
        )
      } else {
        this.props.history.goBack()
        return null
      }
    } catch (e) {
      return e
    }
  }

  render() {
    const { title, created_at, main_image } = this.state.data

    return (
      <section className="publication-page">
        <div className="mainPage-avatar">
          <img src={main_image} alt="" />
        </div>

        <h3 className="mainPage-title">{title}</h3>

        <div className="mainPage-smaller__size">
          <div className="mainPage-author">
            <div className="mainPage-author__wrapper">
              <img src={logo} alt="" />
            </div>
            <div className="mainPage-author__info">
              <span className="mainPage-author__name">Редакція ThoughtLine</span>
              <div className="mainPage-time__wrapper">
                <img src={time} alt="" />
                <time className="mainPage-author__time">{convertTime(created_at)}</time>
              </div>
            </div>
          </div>

          <div className="editor" ref={node => (this._editor = node)}></div>
        </div>
      </section>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getUserDraftPublication,
      adminCreateNewNews,
      adminGetInfoAboutNews,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(Preview))
