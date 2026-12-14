import React, { Fragment, Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { Loader } from 'components/common'

import { convertTime } from 'components/common/Functions/functions'
import { getUserDraftPublication } from 'api/workshop-action'

import { time } from 'assets/svg'

import './style.scss'

class Preview extends Component {
  state = {
    loader: false,
    response: {},
  }

  handleSetLoadertToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoadertToFalse = response => {
    this.setState({ loader: false, response }, () => {
      const { body } = response
      if (this._editor) {
        this._editor.innerHTML = body
      }
    })
  }

  handleError = () => {
    this.props.history.push('/')
  }

  componentDidMount() {
    const { id } = this.props.match.params
    const { getUserDraftPublication } = this.props
    this.handleSetLoadertToTrue()
    getUserDraftPublication(id, this.handleSetLoadertToFalse, this.handleError)
  }

  componentDidUpdate(prepProps) {
    if (prepProps.match.params.id !== this.props.match.params.id) {
      const { id } = this.props.match.params
      const { getUserDraftPublication } = this.props
      this.handleSetLoadertToTrue()
      getUserDraftPublication(id, this.handleSetLoadertToFalse, this.handleError)
    }
  }

  render() {
    const { loader } = this.state
    const { main_image, category, top, author, created_at, tags } = this.state.response

    return (
      <Fragment>
        {main_image ? (
          <section className="publication-page">
            <div className="mainPage-avatar">
              <img src={main_image} alt="" />
              <div className="mainPage-category">
                <div
                  className="mainPage-category__type"
                  onClick={this.handleGoToCategory}
                  style={{ backgroundColor: category.color }}
                >
                  {category.value}
                </div>
                {top ? (
                  <NavLink to="/top" className="mainPage-category__top ">
                    Топ
                  </NavLink>
                ) : null}
              </div>
            </div>

            <div className="mainPage-author">
              <div className="mainPage-author__wrapper">
                <img src={author.avatar} alt="" />
              </div>
              <div className="mainPage-author__info">
                <span className="mainPage-author__name">
                  {author.first_name} {author.last_name}
                </span>
                <div className="mainPage-time__wrapper">
                  <img src={time} alt="" />
                  <time className="mainPage-author__time">{convertTime(created_at)}</time>
                </div>
              </div>
            </div>

            <div className="editor user-publication" ref={node => (this._editor = node)}></div>

            <div className="publication-tags">
              {tags.map((item, index) => {
                return (
                  <div key={index} className="publication-tag">
                    {item}
                  </div>
                )
              })}
            </div>
          </section>
        ) : null}
        {loader ? <Loader /> : null}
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

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getUserDraftPublication,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Preview))

Preview.propTypes = {
  userInfo: PropTypes.object.isRequired,
  publication: PropTypes.object.isRequired,
  getUserDraftPublication: PropTypes.func.isRequired,
}
