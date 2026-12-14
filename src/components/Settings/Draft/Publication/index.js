import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import { getAllDrafts, sortDraftBy, getCategoryDrafts, removeDraft } from 'api/draft-action'

import Button from 'components/ui/@Button'
import { Loader } from 'components/common'
import Post from './Post'

import { draftLogo } from 'assets/svg'

import './style.scss'

class Publication extends Component {
  state = {
    all: true,
    data: false,
    names: false,
    loader: false,
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleGetAllDrafts = () => {
    const { getAllDrafts } = this.props
    this.setState({ all: true, data: false, names: false })
    this.handleSetLoaderToTrue()
    getAllDrafts(this.handleSetLoaderToFalse)
  }

  handleSortByData = () => {
    const { sortDraftBy } = this.props
    this.setState({ all: false, data: true, names: false })
    const sortBy = 'ordering=-created_at'
    this.handleSetLoaderToTrue()
    sortDraftBy(sortBy, this.handleSetLoaderToFalse)
  }

  handleSortByName = () => {
    const { sortDraftBy } = this.props
    this.setState({ all: false, data: false, names: true })
    const sortBy = 'ordering=title'
    this.handleSetLoaderToTrue()
    sortDraftBy(sortBy, this.handleSetLoaderToFalse)
  }

  handleGetCategory = id => {
    const { getCategoryDrafts } = this.props
    this.handleSetLoaderToTrue()
    getCategoryDrafts(id, this.handleSetLoaderToFalse)
  }

  componentDidMount() {
    this.handleGetAllDrafts()

    const previewId = sessionStorage.getItem('previewId')
    if (previewId) {
      const { removeDraft } = this.props

      removeDraft(previewId, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
      sessionStorage.removeItem('previewId')
    }
  }

  render() {
    const { all, data, names, loader } = this.state
    const { redirect } = this.props
    const {
      drafts: { results = [], categories_summary },
    } = this.props
    const classAll = classnames('draft-sort__type', { active: all })
    const classData = classnames('draft-sort__type', { active: data })
    const classNames = classnames('draft-sort__type', { active: names })

    return (
      <Fragment>
        {!results.length ? (
          <div className="draft-empty">
            <div className="draft-logo">
              <img src={draftLogo} alt="" className="draft-img" />
            </div>
            <p className="draft-empty__text">У вас ще немає чернеток :(</p>

            <div className="center-btn-wrapper">
              <Button
                onClick={() => {
                  redirect('/')
                }}
                variant="contained"
                color="primary"
                component={NavLink}
                to="/"
              >
                На головну
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="draft-block">
              <div className="post-categor__container">
                {categories_summary.map(({ category, color, amount, id }) => {
                  return (
                    <div
                      key={id}
                      onClick={() => this.handleGetCategory(id)}
                      className="post-category"
                      style={{ backgroundColor: color }}
                    >
                      {`${category} (${amount})`}
                    </div>
                  )
                })}
              </div>
              <ul className="draft-sort">
                <li className={classAll} onClick={this.handleGetAllDrafts}>
                  Всі
                </li>
                <li className="draft-sort__type">/</li>
                <li className={classData} onClick={this.handleSortByData}>
                  За датою
                </li>
                <li className="draft-sort__type">/</li>
                <li className={classNames} onClick={this.handleSortByName}>
                  За назвою
                </li>
              </ul>
            </div>
            <div className="draft-post">
              {results.map(({ main_image, created_at, id, category, ...props }) => {
                const type = categories_summary.filter(item => item.id === category)

                return (
                  <Post
                    key={id}
                    id={id}
                    img={main_image}
                    data={created_at}
                    redirect={redirect}
                    categoryType={type[0]}
                    {...props}
                  />
                )
              })}
            </div>
          </div>
        )}
        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    drafts: state.drafts,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getCategoryDrafts,
      getAllDrafts,
      sortDraftBy,
      removeDraft,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Publication))

Publication.propTypes = {
  drafts: PropTypes.object.isRequired,
  getCategoryDrafts: PropTypes.func.isRequired,
  getAllDrafts: PropTypes.func.isRequired,
  sortDraftBy: PropTypes.func.isRequired,
}
