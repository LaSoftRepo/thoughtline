import React, { Component } from 'react'
import classnames from 'classnames'
import InfiniteScroll from 'react-infinite-scroll-component'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { GetDataCategory, updateDataCategory } from 'api/landing'
import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'

import { Loader, Post } from 'components/common'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { clear, emptyStatePublication } from 'assets/svg'

import './style.scss'

class Category extends Component {
  state = {
    all: true,
    lastMonth: false,
    inputValue: '',
    searchValue: '',
    filter: '',
    hasMoreItems: true,
    loader: false,
    token: localStorage.getItem('thoughtLine'),
    notEmpty: true,
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetFilterData = e => {
    const { id } = this.props.match.params
    const { value } = this._filter
    const enterCode = 13

    this.setState({ inputValue: value })

    if (e.keyCode === enterCode) {
      const { GetDataCategory } = this.props
      this.setState({ searchValue: value })
      let { filter } = this.state
      filter += `&search=${value}`
      this.handleSetLoaderToTrue()
      GetDataCategory(id, filter, this.handleSetLoaderToFalse)
    }
  }

  handleClearInput = () => {
    const { GetDataCategory } = this.props
    const { id } = this.props.match.params
    const { filter } = this.state

    this.setState({ inputValue: '', searchValue: '' })
    this._filter.focus()
    this.handleSetLoaderToTrue()
    GetDataCategory(id, filter, this.handleSetLoaderToFalse)
  }

  handleGetAll = id => {
    const { GetDataCategory } = this.props
    this.setState({ all: true, lastMonth: false, filter: '', inputValue: '' })
    this.handleSetLoaderToTrue()
    GetDataCategory(id, '', this.handleSetLoaderToFalse)
  }

  handleGetLastMonth = id => {
    const { GetDataCategory } = this.props
    this.setState({
      all: false,
      lastMonth: true,
      filter: '&period=month',
      inputValue: '',
    })
    this.handleSetLoaderToTrue()
    GetDataCategory(id, '&period=month', this.handleSetLoaderToFalse)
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
    const { filter, searchValue } = this.state
    const { GetDataCategory, categoryPost } = this.props
    const { id } = this.props.match.params
    GetDataCategory(
      id,
      `${filter}&search=${searchValue}&number=${categoryPost.results.length}`,
      this.handleSetLoaderToFalse
    )
  }

  shouldComponentUpdate(nextProps) {
    if (nextProps.categoryId !== this.props.categoryId) {
      const { id } = nextProps.match.params

      this.setState(
        {
          inputValue: '',
          searchValue: '',
          filter: '',
        },
        () => {
          this.handleGetDataByCategory(id)
        }
      )
    }
    return true
  }

  handleGetDataByCategory = id => {
    const { filter, searchValue } = this.state
    const { GetDataCategory } = this.props
    this.handleSetLoaderToTrue()
    GetDataCategory(
      id,
      `${filter}&search=${searchValue}`,
      this.handleSetLoaderToFalse,
      this.handleFirstDataLoad
    )
  }

  handleFirstDataLoad = notEmpty => {
    this.setState({ notEmpty })
  }

  loadMoreItems = () => {
    const { filter, searchValue } = this.state
    const { updateDataCategory } = this.props
    const { id } = this.props.match.params
    let { next } = this.props.categoryPost

    if (!!next) {
      next = changeOnHTTPS(next)

      updateDataCategory(id, `${filter}&search=${searchValue}`, this.handleSetLoaderToFalse, next)
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  componentDidMount() {
    const { id } = this.props.match.params

    this.handleGetDataByCategory(id)
  }

  render() {
    const { inputValue, hasMoreItems, loader, notEmpty } = this.state
    const { categories, categoryPost } = this.props
    const { id } = this.props.match.params

    const curentCategory = categories.filter(({ path }) => path === id)[0]

    const { all, lastMonth } = this.state
    const allList = classnames('top-list__item', { 'top-list__active': all })
    const lastList = classnames('top-list__item', {
      'top-list__active': lastMonth,
    })

    return (
      <section className="category-side">
        {curentCategory ? (
          <div className="category-title">
            <img src={curentCategory.image} alt="" className="category-title__img" />
            <h3>{curentCategory.value}</h3>
          </div>
        ) : null}

        {notEmpty ? (
          <div className="category-settings">
            <ul className="top-list">
              <li className={allList} onClick={() => this.handleGetAll(id)}>
                Всі
              </li>
              <li className="top-list__item">/</li>
              <li className={lastList} onClick={() => this.handleGetLastMonth(id)}>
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
        ) : null}

        {categoryPost.results.length ? (
          <InfiniteScroll
            dataLength={categoryPost.results.length}
            next={this.loadMoreItems}
            hasMore={hasMoreItems}
            loader=""
          >
            {categoryPost.results.map(props => (
              <Post {...props} key={props.id} handleSetBookmark={this.handleSetPostToBookmark} />
            ))}
          </InfiniteScroll>
        ) : (
          <div className="category-empty__state">
            <img src={emptyStatePublication} alt="" />
            <p className="categoty-state__text">
              {this.props.location.pathname === '/category/longrid'
                ? 'Любиш великі розміри? Вже незабаром лонгріди задовольнять твої бажання!'
                : 'Вибачте, але про це ще ніхто не писав.  Ми також здивовані'}
            </p>
          </div>
        )}
        {loader ? <Loader /> : null}
      </section>
    )
  }
}

const mapStateToProps = state => {
  return {
    categories: state.categories,
    categoryId: state.categoryId,
    categoryPost: state.categoryPost,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      GetDataCategory,
      updateDataCategory,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Category))
