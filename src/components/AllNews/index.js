import React, { Component } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { getAllNews, clearAllNews } from 'api/news'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { BlockHistory, Last, Popular, Loader } from 'components/common'

import { emptyStatePublication } from 'assets/svg'

import './style.scss'

class AllNewsSummary extends Component {
  state = {
    last: [],
    popular: [],
    result: [],
    loader: false,
    hasMoreItems: true,
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetResponce = ({ last, popular, results }) => {
    const { result } = this.state
    if (last) this.setState({ last })
    if (popular) this.setState({ popular })
    if (results) {
      const transformResults = []
      let counter = 0
      for (const i in results) {
        transformResults[counter] = [i, results[i]]
        counter++
      }
      this.setState({
        result: [...result, ...transformResults],
        hasMoreItems: transformResults.length > 0,
      })
    }
  }

  handleGetAllNews = () => {
    const { getAllNews, clearAllNews } = this.props
    this.handleSetLoaderToTrue()
    clearAllNews()
    getAllNews(this.handleSetResponce, this.handleSetLoaderToFalse)
  }

  loadMoreItems = () => {
    const { getAllNews } = this.props
    let { next } = this.props.newsStore

    if (next !== null) {
      next = changeOnHTTPS(next)
      this.handleSetLoaderToTrue()
      getAllNews(this.handleSetResponce, this.handleSetLoaderToFalse, next)
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  componentDidMount() {
    this.handleGetAllNews()
  }

  render() {
    const { loader, last, popular, result, hasMoreItems } = this.state

    return (
      <>
        <div className="allNews-page">
          <h3 className="allnews-title">Новини</h3>
          <div className="last-and-popular">
            {last.length ? (
              <>
                <div className="allNews-date">Останні</div>

                <div className="allNews-last">
                  {last.map(item => (
                    <Last {...item} key={item.id} />
                  ))}
                </div>
              </>
            ) : null}

            {popular.length ? (
              <div className="allNews-popular">
                <div className="allNews-date allNews-date__popular">Популярні</div>
                {popular.map(item => (
                  <Popular {...item} key={item.id} />
                ))}
              </div>
            ) : null}
          </div>

          {result.length ? (
            <InfiniteScroll
              dataLength={result.length}
              next={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader={<span className="loader">Завантаження...</span>}
            >
              {result.map((item, index) => {
                return (
                  <div key={index} className="allNews-block">
                    <span className="allNews-date">{item[0]}</span>
                    {item[1].map(props => (
                      <BlockHistory key={props.id} {...props} />
                    ))}
                  </div>
                )
              })}
            </InfiniteScroll>
          ) : null}

          {!result.length && !popular.length && !last.length ? (
            <div className="empty-publication-state">
              <img src={emptyStatePublication} alt="" />
              <p className="empty-publication-text">Новин ще немає</p>
            </div>
          ) : null}
        </div>
        {loader ? <Loader /> : null}
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    newsStore: state.allNews,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllNews,
      clearAllNews,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AllNewsSummary))

AllNewsSummary.propTypes = {
  newsStore: PropTypes.object.isRequired,
  getAllNews: PropTypes.func.isRequired,
  clearAllNews: PropTypes.func.isRequired,
}
