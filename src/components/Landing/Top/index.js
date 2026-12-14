import React, { Fragment, Component } from 'react'
import classnames from 'classnames'
import InfiniteScroll from 'react-infinite-scroll-component'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'
import { getTopPosts, updateTopPosts, clearTopPost } from 'api/landing'

import { changeOnHTTPS } from 'components/common/Functions/functions'

import TopBlock from './TopBlock'
import { Loader } from 'components/common'

import { emptyStatePublication, clear } from 'assets/svg'

import './style.scss'

class Top extends Component {
  state = {
    all: false,
    lastMonth: true,
    inputValue: '',
    period: 'month',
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

  handleGetByAll = () => {
    const { getTopPosts, clearTopPost } = this.props
    this.setState({
      all: true,
      lastMonth: false,
      inputValue: '',
      period: 'all',
      hasMoreItems: true,
    })
    const period = '?period=all'
    this.handleStartLoader()
    clearTopPost()
    getTopPosts(period, this.handleStopLoader)
  }

  handleSetToBookmark = (id, favorite) => {
    const { token } = this.state
    const { addToPostToFavorite, removePostFromFavorite } = this.props
    if (favorite && token) {
      removePostFromFavorite(id, this.handleRefreshData)
    } else if (!favorite && token) {
      addToPostToFavorite(id, this.handleRefreshData)
    }
  }

  handleRefreshData = () => {
    const { period } = this.state
    const { getTopPosts, topPosts } = this.props

    const params = `?period=${period}&number=${topPosts.results.length}`

    this.handleStartLoader()
    getTopPosts(params, this.handleStopLoader)
  }

  handleGetByMonth = () => {
    const { getTopPosts } = this.props
    this.setState({
      all: false,
      lastMonth: true,
      inputValue: '',
      period: 'month',
      hasMoreItems: true,
    })
    const period = '?period=month'
    this.handleStartLoader()
    getTopPosts(period, this.handleStopLoader)
  }

  handleSetFilterData = e => {
    const { value } = this._filter
    const { period } = this.state
    const enter = 13

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      const { getTopPosts } = this.props
      const searchBy = `?period=${period}&search=${value}`

      this.handleStartLoader()
      getTopPosts(searchBy, this.handleStopLoader)
    }
  }

  handleClearInput = () => {
    const { getTopPosts } = this.props
    const { period } = this.state
    const searchBy = `?period=${period}`

    this.handleStartLoader()
    getTopPosts(searchBy, this.handleStopLoader)

    this.setState({ inputValue: '' })
    this._filter.focus()
  }

  loadMoreItems = () => {
    const { updateTopPosts } = this.props
    let { next } = this.props.topPosts

    next = changeOnHTTPS(next)
    updateTopPosts(this.handleStopLoader, next)

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  componentDidMount() {
    if (this.props?.topPosts?.results?.length === 0) {
      this.handleGetByMonth()
    }
  }

  render() {
    const { all, lastMonth, inputValue, loader, hasMoreItems } = this.state
    const publications = this.props.topPosts.results

    const allList = classnames('top-list__item', { 'top-list__active': all })
    const lastList = classnames('top-list__item', {
      'top-list__active': lastMonth,
    })
    return (
      <Fragment>
        <div className="category-settings top-posts__margin">
          <ul className="top-list">
            <li className={allList} onClick={this.handleGetByAll}>
              Всі
            </li>
            <li className="top-list__item">/</li>
            <li className={lastList} onClick={this.handleGetByMonth}>
              Останній місяць
            </li>
          </ul>

          <div className="category-search">
            <input
              className="category-input"
              value={inputValue}
              onChange={this.handleSetFilterData}
              onKeyDown={this.handleSetFilterData}
              ref={node => (this._filter = node)}
              placeholder="Пошук"
            />
            <img src={clear} alt="" onClick={this.handleClearInput} />
          </div>
        </div>

        <div className="landing-top__posts">
          {publications.length ? (
            <InfiniteScroll
              dataLength={publications.length}
              next={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader={<span className="loader">Завантаження...</span>}
            >
              {publications.map((item, index) => (
                <TopBlock {...item} handleSetToBookmark={this.handleSetToBookmark} key={index} />
              ))}
            </InfiniteScroll>
          ) : (
            <div className="empty-publication-state">
              <img src={emptyStatePublication} alt="" />
              <p className="empty-publication-text">Публікацій ще немає</p>
            </div>
          )}
        </div>
        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    topPosts: state.topPosts,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getTopPosts,
      updateTopPosts,
      clearTopPost,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Top))
