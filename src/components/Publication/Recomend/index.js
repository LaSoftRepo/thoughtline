import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { withRouter } from 'react-router-dom'

import { PostStatistics } from 'components/common'

import './style.scss'

class Recomendations extends Component {
  handleGoToPost = () => {
    const { id, updatePost } = this.props
    this.props.history.push(`/post/${id}`)
    updatePost(id)
  }

  handleGoToProfile = e => {
    e.stopPropagation()
    const { author } = this.props
    this.props.history.push(`/profile/${author.id}`)
  }

  render() {
    const {
      author,
      title,
      created_at,
      get_number_of_comments,
      views_number,
      main_image,
    } = this.props

    return (
      <section className="post-recomendation__block" onClick={this.handleGoToPost}>
        <img src={main_image} alt="" className="recomend-mainImg" />
        <div className="recomend-info">
          <div className="recomend-author">
            Автор:{' '}
            <span onClick={this.handleGoToProfile}>
              {author.first_name} {author.last_name}
            </span>
          </div>
          <h3 className="recomend-post__title">{title}</h3>

          <div className="recomend-change__size">
            <PostStatistics
              time={created_at}
              comment={get_number_of_comments}
              views={views_number}
            />
          </div>
        </div>
      </section>
    )
  }
}

export default withRouter(Recomendations)

Recomendations.propTypes = {
  author: PropTypes.object.isRequired,
  title: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  get_number_of_comments: PropTypes.number.isRequired,
  views_number: PropTypes.number.isRequired,
}
