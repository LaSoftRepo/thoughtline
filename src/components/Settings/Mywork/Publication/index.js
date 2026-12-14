import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import { Loader } from 'components/common'
import Post from './Post'
import Button from 'components/ui/@Button'

import { changeOnHTTPS } from 'components/common/Functions/functions'
import { getAllWokr, getWorkByCategory } from 'api/myWork'

import { myWorkLogo } from 'assets/svg'

import './style.scss'

class Publication extends Component {
  state = {
    all: true,
    inProc: false,
    rejected: false,
    published: false,
    loader: false,
    status: 'status=',
    hasMoreItems: true,
    posts: [],
  }

  handleSetCategory = id => {
    const { status } = this.state
    const { getWorkByCategory } = this.props

    this.handleStartLoader()
    getWorkByCategory(id, status, this.handleSetResultsByParams, this.handleStopLoader)
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleSortByAll = () => {
    this.setState({ all: true, inProc: false, rejected: false, published: false })
    const { getAllWokr } = this.props
    const status = 'status='

    this.setState({ status })
    this.handleStartLoader()
    getAllWokr(status, this.handleStopLoader, this.handleSetResultsByParams)
  }

  handleSortByProc = () => {
    this.setState({ all: false, inProc: true, rejected: false, published: false })
    const { getAllWokr } = this.props
    const status = 'status=new,pause,in_progress'
    this.setState({ status })
    this.handleStartLoader()
    getAllWokr(status, this.handleStopLoader, this.handleSetResultsByParams)
  }

  handleSortByReject = () => {
    this.setState({ all: false, inProc: false, rejected: true, published: false })
    const { getAllWokr } = this.props
    const status = 'status=cancel'
    this.setState({ status })
    this.handleStartLoader()
    getAllWokr(status, this.handleStopLoader, this.handleSetResultsByParams)
  }

  handleSortByPublished = () => {
    this.setState({ all: false, inProc: false, rejected: false, published: true })
    const { getAllWokr } = this.props
    const status = 'status=published'
    this.setState({ status })
    this.handleStartLoader()
    getAllWokr(status, this.handleStopLoader, this.handleSetResultsByParams)
  }

  loadMoreItems = () => {
    const { status } = this.state
    const { getAllWokr } = this.props
    let { next } = this.props.myWork

    if (next) {
      next = changeOnHTTPS(next)
      this.handleStartLoader()
      getAllWokr(status, this.handleStopLoader, this.handleSetResults, next)
    }
    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleSetResults = ({ results }) => {
    const { posts } = this.state
    this.setState({ posts: [...posts, ...results] })
  }

  handleSetResultsByParams = ({ results }) => {
    this.setState({ posts: results })
  }

  handleGetByParams = () => {
    const { status } = this.state
    const { getAllWokr } = this.props
    this.handleStartLoader()
    getAllWokr(status, this.handleStopLoader, this.handleSetResultsByParams)
  }

  componentDidMount() {
    this.handleGetByParams()
  }

  render() {
    const { all, inProc, rejected, published, loader, posts, hasMoreItems } = this.state
    const { redirect, goToPost, goToPreview } = this.props
    const { categories_summary } = this.props.myWork
    const allWork = classnames('sort-type__item', { 'sort-type__active': all })
    const inProcWork = classnames('sort-type__item', { 'sort-type__active': inProc })
    const rejectedWork = classnames('sort-type__item', { 'sort-type__active': rejected })
    const publishedWork = classnames('sort-type__item', { 'sort-type__active': published })

    return (
      <Fragment>
        <div className="sort-type">
          <div className={allWork} onClick={this.handleSortByAll}>
            Всі
          </div>
          <div className="sort-type__item">/</div>
          <div className={inProcWork} onClick={this.handleSortByProc}>
            В обробці
          </div>
          <div className="sort-type__item">/</div>
          <div className={rejectedWork} onClick={this.handleSortByReject}>
            Відхилені
          </div>
          <div className="sort-type__item">/</div>
          <div className={publishedWork} onClick={this.handleSortByPublished}>
            Опубліковані
          </div>
        </div>
        {categories_summary && categories_summary.length > 0 ? (
          <div>
            <div className="category-list">
              {categories_summary
                ? categories_summary.map(({ category, color, amount, id }) => {
                    return (
                      <div
                        onClick={() => this.handleSetCategory(id)}
                        className="post-category"
                        key={id}
                        style={{ backgroundColor: color }}
                      >
                        {`${category} (${amount})`}
                      </div>
                    )
                  })
                : null}
            </div>
            <InfiniteScroll
              dataLength={posts.length}
              next={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader={<span className="loader">Завантаження...</span>}
            >
              {posts.map(({ id, get_number_of_comments, views_number, created_at, ...props }) => {
                return (
                  <Post
                    key={id}
                    id={id}
                    views={views_number}
                    comments={get_number_of_comments}
                    data={created_at}
                    goToPreview={goToPreview}
                    redirect={goToPost}
                    {...props}
                  />
                )
              })}
            </InfiniteScroll>
          </div>
        ) : (
          <div className="myWork-empty">
            <div className="myWork-logo">
              <img src={myWorkLogo} alt="" className="myWork-img" />
            </div>
            <p className="myWork-empty__text">На жаль, у вас ще немає публікацій :(</p>

            <div className="center-btn-wrapper">
              <Button onClick={redirect} variant="contained" color="primary">
                Написати публікацію
              </Button>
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
    userData: state.userInfo,
    allAuthors: state.allAuthors,
    myWork: state.myWork,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllWokr,
      getWorkByCategory,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Publication))

Publication.propTypes = {
  userData: PropTypes.object.isRequired,
  myWork: PropTypes.object.isRequired,
  allAuthors: PropTypes.object.isRequired,
  getAllWokr: PropTypes.func.isRequired,
  getWorkByCategory: PropTypes.func.isRequired,
}
