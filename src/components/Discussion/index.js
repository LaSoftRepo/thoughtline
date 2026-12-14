import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { getDiscussionInfo, sendCommentToDiscussion, sendSubcommentToNews } from 'api/discussion'

import { ComentarsDiscussions } from 'components/common'

import './style.scss'

class Discussion extends Component {
  handleSendComment = comentar => {
    const { id } = this.props.info
    const { sendCommentToDiscussion } = this.props
    const data = {
      discussion: id,
      content: comentar,
    }

    sendCommentToDiscussion(data, this.handleGetData)
  }

  handleSendSubComment = data => {
    const { sendSubcommentToNews } = this.props

    sendSubcommentToNews(data, this.handleGetData)
  }

  handleGetData = () => {
    const { getDiscussionInfo } = this.props
    const { id } = this.props.match.params
    getDiscussionInfo(id)
  }

  componentDidMount() {
    this.handleGetData()
  }

  render() {
    const { topic, comment, is_active } = this.props.info

    return (
      <div className="landing-discussion">
        <h4 className="landing-discussion__title">{topic}</h4>

        <ComentarsDiscussions
          comentars={comment}
          sendComment={this.handleSendComment}
          sendSubComment={this.handleSendSubComment}
          onlyRead={!is_active}
        />
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    info: state.discussionInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getDiscussionInfo,
      sendCommentToDiscussion,
      sendSubcommentToNews,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Discussion))

Discussion.propTypes = {
  getDiscussionInfo: PropTypes.func.isRequired,
  sendCommentToDiscussion: PropTypes.func.isRequired,
  sendSubcommentToNews: PropTypes.func.isRequired,
}
