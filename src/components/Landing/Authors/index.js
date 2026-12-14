import React, { Fragment, Component } from 'react'
import classnames from 'classnames'
import InfiniteScroll from 'react-infinite-scroll-component'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { getAllAuthors, updateAllAuthors, clearAllAuthors } from 'api/landing'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { Loader } from 'components/common'
import AuthorBlok from './AuthorBlok'

import './style.scss'

class Authors extends Component {
  state = {
    all: false,
    lastMonth: true,
    loader: false,
    period: '?period=month',
    hasMoreItems: true,
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleUpdateDataAfterBookmark = id => {
    const { period } = this.state
    const { getAllAuthors } = this.props
    const count = this.props.allAuthors?.results?.length

    this.handleStartLoader()
    this.setState({ favoriteId: id })
    getAllAuthors(period, this.handleStopLoader, count)
  }

  handleGetByAll = () => {
    const { getAllAuthors, clearAllAuthors } = this.props
    this.setState({
      all: true,
      lastMonth: false,
      period: '?period=all',
      hasMoreItems: true,
    })
    const period = '?period=all'
    this.handleStartLoader()
    clearAllAuthors()
    getAllAuthors(period, this.handleStopLoader)
  }

  handleGetByMonth = () => {
    const { getAllAuthors } = this.props
    this.setState({
      all: false,
      lastMonth: true,
      period: '?period=month',
      hasMoreItems: true,
    })
    const period = '?period=month'
    this.handleStartLoader()
    getAllAuthors(period, this.handleStopLoader)
  }

  loadMoreItems = () => {
    const { updateAllAuthors } = this.props
    let { next } = this.props.allAuthors

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    } else {
      try {
        next = changeOnHTTPS(next)
        updateAllAuthors(this.handleStopLoader, next)
      } catch (e) {
        return e
      }
    }
  }

  componentDidMount() {
    if (this.props.allAuthors?.results?.length === 0) {
      this.handleGetByAll()
    }
  }

  render() {
    const { all, lastMonth, loader, hasMoreItems } = this.state
    const { amount } = this.props.amountAuthors
    const authors = this.props?.allAuthors?.results

    const allList = classnames('authors-list__item', {
      'authors-list__active': all,
    })
    const lastList = classnames('authors-list__item', {
      'authors-list__active': lastMonth,
    })

    return (
      <Fragment>
        <div className="authors-page">
          <h3 className="authors-title">Топ авторів</h3>

          <ul className="authors-list">
            <li className={allList} onClick={this.handleGetByAll}>
              Всі
            </li>
            <li className="authors-list__item">/</li>
            <li className={lastList} onClick={this.handleGetByMonth}>
              Останній місяць
            </li>
          </ul>
          <InfiniteScroll
            dataLength={authors.length}
            next={this.loadMoreItems}
            hasMore={hasMoreItems}
            loader=""
          >
            {authors.map((props, index) => {
              return (
                <AuthorBlok
                  {...props}
                  key={index}
                  amount={amount}
                  refreshStore={this.handleUpdateDataAfterBookmark}
                />
              )
            })}
          </InfiniteScroll>
        </div>

        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    allAuthors: state.allAuthors,
    amountAuthors: state.amountAuthors,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllAuthors,
      updateAllAuthors,
      clearAllAuthors,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Authors))
