import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { adminDiscusionInfo } from 'api/admin'
import { adminRemoveComment } from 'api/adminPublications'

import { AdminUserComments, Loader } from 'components/common'
import './style.scss'

class EditDiscusion extends Component {
  state = {
    showMore: false,
    loader: false,
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleRemoveComment = id => {
    const { adminRemoveComment } = this.props
    this.handleSetLoaderToTrue()
    adminRemoveComment(id, this.handleGetData)
  }

  handleShowAllComment = () => {
    const { showMore } = this.state
    this.setState({ showMore: !showMore })
  }

  handleGetData = () => {
    const { adminDiscusionInfo } = this.props
    const { id } = this.props.match.params
    this.handleSetLoaderToTrue()
    adminDiscusionInfo(id, this.handleSetLoaderToFalse)
  }

  componentDidMount() {
    this.handleGetData()
  }

  render() {
    const { showMore, loader } = this.state
    const { topic, comment } = this.props.info
    let updatedComments = []

    if (comment) {
      updatedComments = [...comment]
    }

    if (!showMore) {
      updatedComments = updatedComments.splice(0, 2)
    }
    return (
      <div className="adminEdit-discusion">
        <h3 className="adminDiscusion-topic">{topic}</h3>
        {comment && comment.length
          ? updatedComments.map(props => (
              <AdminUserComments key={props.id} {...props} remove={this.handleRemoveComment} />
            ))
          : null}
        {comment && comment.length > 2 ? (
          <div className="show-all-comments" onClick={this.handleShowAllComment}>
            {showMore ? ' Приховати всі коментарі' : 'Подивитись всі коментарі'}
          </div>
        ) : null}
        {loader ? <Loader /> : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    info: state.adminDiscusionsInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminDiscusionInfo,
      adminRemoveComment,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(EditDiscusion))

EditDiscusion.propTypes = {
  adminDiscusionInfo: PropTypes.func.isRequired,
  adminRemoveComment: PropTypes.func.isRequired,
  info: PropTypes.object.isRequired,
}
