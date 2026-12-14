import React, { Component } from 'react'
import classnames from 'classnames'
import InfiniteScroll from 'react-infinite-scroll-component'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { regions as currentRegion } from '../Aside/regions'

import { Loader, Post } from 'components/common'

import { filterDataByRegionType, getDataByRegion, updateDataByRegion } from 'api/landing'
import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'

import { changeOnHTTPS } from 'components/common/Functions/functions'

import { emptyStatePublication, clear } from 'assets/svg'

import './style.scss'

class Region extends Component {
  state = {
    all: true,
    lastMonth: false,
    inputValue: '',
    filter: '',
    loader: true,
    hasMoreItems: true,
    regionType: '',
    token: localStorage.getItem('thoughtLine'),
    notEmpty: false,
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleGetAll = type => {
    const { filterDataByRegionType } = this.props
    this.setState({ all: true, lastMonth: false, filter: '?period=', inputValue: '' })
    this.handleSetLoaderToTrue()
    filterDataByRegionType(type, '', this.handleSetLoaderToFalse)
  }

  handleGetLastMonth = type => {
    const { filterDataByRegionType } = this.props
    this.setState({ all: false, lastMonth: true, filter: '?period=month', inputValue: '' })
    this.handleSetLoaderToTrue()
    filterDataByRegionType(type, '?period=month', this.handleSetLoaderToFalse)
  }

  handleSetFilterData = e => {
    const { id } = this.props.match.params
    const myRegion = currentRegion.filter(({ src }) => src === id)[0]
    const { filterDataByRegionType } = this.props
    const { value } = this._filter
    const enter = 13
    let { filter } = this.state

    filter += `&search=${value}`
    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.handleSetLoaderToTrue()
      filterDataByRegionType(myRegion.type, filter, this.handleSetLoaderToFalse)
    }
  }

  handleClearInput = type => {
    const { filterDataByRegionType } = this.props
    const { filter } = this.state
    this.setState({ inputValue: '' })
    this._filter.focus()
    this.handleSetLoaderToTrue()
    filterDataByRegionType(type, filter, this.handleSetLoaderToFalse)
  }

  loadMoreItems = () => {
    const { regionType } = this.state
    const { updateDataByRegion } = this.props
    let { next } = this.props.regions

    if (next) {
      next = changeOnHTTPS(next)
      this.handleSetLoaderToTrue()
      updateDataByRegion(regionType, this.handleSetLoaderToFalse, next)
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleSetPostToBookmark = (id, favorite) => {
    const { token } = this.state
    const { removePostFromFavorite, addToPostToFavorite } = this.props
    if (favorite && token) {
      this.handleSetLoaderToTrue()
      removePostFromFavorite(id, this.handleRefreshData)
    } else if (!favorite && token) {
      this.handleSetLoaderToTrue()
      addToPostToFavorite(id, this.handleRefreshData)
    }
  }

  handleRefreshData = () => {
    const { filter, inputValue } = this.state
    const { filterDataByRegionType } = this.props
    const { id } = this.props.match.params
    const region = currentRegion.filter(({ src }) => src === id)[0]

    filterDataByRegionType(
      region.type,
      `${filter}&search=${inputValue}&number=${region.length}`,
      this.handleSetLoaderToFalse
    )
  }

  handleCheckOnEmptyData = notEmpty => {
    this.setState({ notEmpty })
  }

  handleGetDataByRegion = () => {
    const { id } = this.props.match.params
    const region = currentRegion.filter(({ src }) => src === id)[0]
    const { getDataByRegion } = this.props
    this.setState({ regionType: region.type })
    this.handleSetLoaderToTrue()
    getDataByRegion(region.type, this.handleSetLoaderToFalse, this.handleCheckOnEmptyData)
  }

  componentDidUpdate(pervProps) {
    if (pervProps?.match?.params?.id !== this.props?.match?.params?.id) {
      this.handleGetDataByRegion()
    }
  }

  componentDidMount() {
    //for save our cursor if user go back. Customer want it
    if (this.props.regions.results.length === 0) {
      this.handleGetDataByRegion()
    }
  }

  render() {
    const { all, lastMonth, inputValue, hasMoreItems, notEmpty, loader } = this.state
    const { results: regionPosts } = this.props.regions
    const { id } = this.props.match.params
    const myRegion = currentRegion.filter(({ src }) => src === id)[0]
    const allList = classnames('top-list__item', { 'top-list__active': all })
    const lastList = classnames('top-list__item', { 'top-list__active': lastMonth })

    return (
      <section className="region-side">
        <h2 className="region-side__title">{myRegion.type}</h2>

        {notEmpty ? (
          <div className="category-settings">
            <ul className="top-list">
              <li className={allList} onClick={() => this.handleGetAll(myRegion.type)}>
                Всі
              </li>
              <li className="top-list__item">/</li>
              <li className={lastList} onClick={() => this.handleGetLastMonth(myRegion.type)}>
                Останній місяць
              </li>
            </ul>

            <div className="category-search">
              <input
                className="category-input"
                value={inputValue}
                ref={node => (this._filter = node)}
                onChange={this.handleSetFilterData}
                onKeyDown={this.handleSetFilterData}
                placeholder="Пошук"
              />
              <img src={clear} alt="" onClick={() => this.handleClearInput(myRegion.type)} />
            </div>
          </div>
        ) : null}

        {regionPosts.length ? (
          <>
            <InfiniteScroll
              dataLength={regionPosts.length}
              next={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader=""
            >
              {regionPosts.map(item => (
                <Post {...item} key={item.id} handleSetBookmark={this.handleSetPostToBookmark} />
              ))}
            </InfiniteScroll>
          </>
        ) : (
          <div className="category-empty__state">
            <img src={emptyStatePublication} alt="" />
            <p className="categoty-state__text">Публікацій даного регіону, поки що немає :(</p>
          </div>
        )}
        {loader ? <Loader /> : null}
      </section>
    )
  }
}

const mapStateToProps = state => {
  return {
    regions: state.regions,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      filterDataByRegionType,
      getDataByRegion,
      updateDataByRegion,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Region))
