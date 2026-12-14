import React, { Component } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { Loader } from 'components/common'

import { getRecomendedPostsByThoughtline, updateRecomendedPosts } from 'api/landing'
import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'

import { changeOnHTTPS } from 'components/common/Functions/functions'

import { emptyStatePublication } from 'assets/svg'

import { Post } from 'components/common'

class Recomend extends Component {
  state = {
    loader: false,
    hasMoreItems: true,
    token: localStorage.getItem('thoughtLine'),
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleSetPostToBookmark = (id, favorite) => {
    const { token } = this.state
    const { removePostFromFavorite, addToPostToFavorite } = this.props
    if (favorite && token) {
      this.handleStartLoader()
      removePostFromFavorite(id, this.handleGetDataForLanding)
    } else if (!favorite && token) {
      this.handleStartLoader()
      addToPostToFavorite(id, this.handleGetDataForLanding)
    }
  }

  handleGetDataForLanding = () => {
    const { getRecomendedPostsByThoughtline } = this.props

    this.handleStartLoader()
    getRecomendedPostsByThoughtline(this.handleStopLoader, this.props.recomendations.results.length)
  }

  loadMoreItems = () => {
    const { updateRecomendedPosts } = this.props
    let { next } = this.props.recomendations

    if (next !== null) {
      next = changeOnHTTPS(next)
      updateRecomendedPosts(() => {}, next)
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleLoadData = () => {
    const { getRecomendedPostsByThoughtline } = this.props

    this.handleStartLoader()
    getRecomendedPostsByThoughtline(this.handleStopLoader)
  }

  componentDidMount() {
    if (this.props.recomendations.results.length === 0) {
      this.handleLoadData()
    }
  }

  render() {
    const { hasMoreItems, loader } = this.state
    const publications = this.props.recomendations.results

    return (
      <>
        <section className="space-block">
          {publications.length ? (
            <InfiniteScroll
              dataLength={publications.length}
              next={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader={<span className="loader">Завантаження...</span>}
            >
              {publications.map((item, index) => (
                <Post {...item} key={index} handleSetBookmark={this.handleSetPostToBookmark} />
              ))}
            </InfiniteScroll>
          ) : (
            <div className="empty-publication-state">
              <img src={emptyStatePublication} alt="" />
              <p className="empty-publication-text">Немає рекомендованих публікацій</p>
            </div>
          )}
        </section>
        {loader ? <Loader /> : null}
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    recomendations: state.recomendationPost,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getRecomendedPostsByThoughtline,
      updateRecomendedPosts,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Recomend))
