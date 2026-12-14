import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { ResizableTextarea } from 'components/common'
import Commentar from './Commentar'

import { send } from 'assets/svg'

import './style.scss'

class ComentarBlock extends Component {
  state = {
    value: '',
    showMore: false,
  }

  handleShowAllComment = () => {
    const { showMore } = this.state
    this.setState({ showMore: !showMore })
  }

  handleSetTextArea = value => {
    this.setState({ value })
  }

  handleClearTextArea = () => {
    this.setState({ value: '' })
  }

  handleSendComment = () => {
    if (this._comment.value.trim().length) {
      const { sendComment } = this.props
      const { value } = this._comment

      this.handleClearTextArea()
      sendComment(value.trim())
    }
  }

  render() {
    const { value, showMore } = this.state
    const { comentars, sendSubComment, onlyRead } = this.props
    const { avatar } = this.props.userInfo
    let updatedComments = []

    if (comentars) {
      updatedComments = [...comentars]
    }

    if (!showMore) updatedComments = updatedComments.splice(0, 2)

    return (
      <Fragment>
        {avatar ? (
          <div className="create-comment" style={{ display: onlyRead ? 'none' : 'flex' }}>
            <div className="user-comment__avatar">
              <img src={avatar} alt="" />
            </div>
            <div className="user-comment__area">
              <ResizableTextarea
                refs={node => (this._comment = node)}
                placeholder="Написати коментар"
                setArea={this.handleSetTextArea}
                value={value}
              />
            </div>
            <div className="user-comment__send">
              <img src={send} alt="" onClick={this.handleSendComment} />
            </div>
          </div>
        ) : null}
        {updatedComments.map((coment, index) => {
          return (
            <Commentar
              key={index}
              {...coment}
              onlyRead={onlyRead}
              sendSubComment={sendSubComment}
            />
          )
        })}

        {comentars && comentars.length > 2 ? (
          <div className="show-all-comments" onClick={this.handleShowAllComment}>
            {showMore ? ' Приховати всі коментарі' : 'Подивитись всі коментарі'}
          </div>
        ) : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    publication: state.post,
    userInfo: state.userInfo,
  }
}

export default withRouter(connect(mapStateToProps, null)(ComentarBlock))

ComentarBlock.propTypes = {
  userInfo: PropTypes.object.isRequired,
  publication: PropTypes.object.isRequired,
}
