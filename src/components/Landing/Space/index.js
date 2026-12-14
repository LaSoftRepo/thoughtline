import React, { Component, Fragment } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { getDataForLanding, updateDataForLanding } from 'api/landing'
import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'

import { Loader, Post } from 'components/common'
import News from '../RightSide/News'
import Authors from '../RightSide/Authors'
import Discussion from '../RightSide/Discussion'
import Poll from '../RightSide/Poll'

import { changeOnHTTPS } from 'components/common/Functions/functions'

import { emptyStatePublication } from 'assets/svg'

import './style.scss'

class Space extends Component {
  state = {
    loader: false,
    size: document.documentElement.clientWidth,
    breakPoint: 992,
    hasMoreItems: true,
    token: localStorage.getItem('thoughtLine'),
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleWatchResize = () => {
    this.setState({ size: document.documentElement.clientWidth })
  }

  handleSetPostToBookmark = (id, favorite) => {
    const { token } = this.state
    const { removePostFromFavorite, addToPostToFavorite } = this.props
    if (favorite && token) {
      this.handleStartLoader()
      removePostFromFavorite(id, this.handleRefreshData)
    } else if (!favorite && token) {
      this.handleStartLoader()
      addToPostToFavorite(id, this.handleRefreshData)
    }
  }

  handleRefreshData = () => {
    const { getDataForLanding, allPosts } = this.props
    this.handleStartLoader()
    getDataForLanding(this.handleStopLoader, allPosts.results.length)
  }

  handleGetDataForLanding = () => {
    const { getDataForLanding } = this.props
    this.handleStartLoader()
    getDataForLanding(this.handleStopLoader)
  }

  loadMoreItems = () => {
    const { updateDataForLanding } = this.props
    let { next } = this.props.allPosts

    if (next !== null) {
      next = changeOnHTTPS(next)
      updateDataForLanding(this.handleStopLoader, next)
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleRenderDataInTheEnd = () => {
    const { discussion, poll, news } = this.props.thoughtlineInfo

    return (
      <>
        {news.length ? <News news={news} /> : null}
        <Authors />
        {poll.length ? <Poll data={poll} /> : null}
        {discussion.length ? <Discussion data={discussion} /> : null}
      </>
    )
  }

  componentDidMount() {
    if (this.props.allPosts.results.length === 0) {
      this.handleGetDataForLanding()
    }
    window.addEventListener('resize', this.handleWatchResize)
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleWatchResize)
  }

  render() {
    const { loader, size, breakPoint, hasMoreItems } = this.state
    const { allPosts } = this.props
    const publications = allPosts.results
    const { discussion, poll, news } = this.props.thoughtlineInfo

    const emptyData =
      size <= breakPoint && allPosts?.count < 22 ? (
        <>
          <p className="empty-publication-text">Немає публікацій</p>
          {this.handleRenderDataInTheEnd()}
        </>
      ) : (
        <div className="empty-publication-state">
          <img src={emptyStatePublication} alt="" />
          <p className="empty-publication-text">Немає публікацій</p>
        </div>
      )

    return (
      <section className="space-block">
        {publications.length ? (
          <InfiniteScroll
            dataLength={publications.length}
            next={this.loadMoreItems}
            hasMore={hasMoreItems}
            loader={<span className="loader">Завантаження...</span>}
          >
            {publications.map((item, index) => {
              const maybeDiscussion =
                index === 20 && discussion.length ? <Discussion data={discussion} /> : null
              const maybePoss = index === 12 && poll.length ? <Poll data={poll} /> : maybeDiscussion
              const maybeAuthors = index === 4 ? <Authors /> : maybePoss
              const maybeNews = index === 0 && news.length ? <News news={news} /> : maybeAuthors

              return (
                <Fragment key={index}>
                  <Post {...item} handleSetBookmark={this.handleSetPostToBookmark} />
                  {size <= breakPoint && allPosts?.count > 22 ? maybeNews : null}
                </Fragment>
              )
            })}
            {size <= breakPoint && allPosts?.count < 22 ? this.handleRenderDataInTheEnd() : null}
          </InfiniteScroll>
        ) : (
          emptyData
        )}

        {loader ? <Loader /> : null}
      </section>
    )
  }
}

const mapStateToProps = state => {
  return {
    allPosts: state.allPosts,
    thoughtlineInfo: state.thoughtlineInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getDataForLanding,
      updateDataForLanding,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Space))
