import React, { Component, Fragment } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { Loader } from 'components/common'
import Post from './Post'
import Button from 'components/ui/@Button'

import { removePostFromFavorite } from 'api/profile'
import { getAllPostBookmark, getBookmarkByCategory } from 'api/bookmark'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { savedEmptyLogo } from 'assets/svg'

import './style.scss'

class Publication extends Component {
  state = {
    loader: false,
    bookmark: [],
    hasMoreItems: true,
  }

  handleStartLoader = () => {
    this.setState({ loader: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false })
  }

  handleSetLoader = () => {
    this.setState({ loader: true })
  }

  handleSetToBookmark = ({ results }) => {
    const { bookmark } = this.state
    this.setState({ bookmark: [...bookmark, ...results] })
  }

  handleGetBookmarks = () => {
    const { getAllPostBookmark } = this.props
    getAllPostBookmark(this.handleSetToBookmark, this.handleStopLoader)
  }

  handleRemove = id => {
    const { removePostFromFavorite, getAllPostBookmark } = this.props
    removePostFromFavorite(id)
    setTimeout(() => {
      getAllPostBookmark(this.handleSetNewBookmark, this.handleStopLoader)
    }, 100)
  }

  handleSetNewBookmark = ({ results }) => {
    this.setState({ bookmark: [...results] })
  }

  handleGetCategory = id => {
    const { getBookmarkByCategory } = this.props
    this.handleSetLoader()
    getBookmarkByCategory(id, this.handleStopLoader)
  }

  handleEmptyBlock = () => {
    const { redirect } = this.props
    return (
      <div className="saved-empty">
        <div className="saved-img__wrapper">
          <img src={savedEmptyLogo} alt="" />
        </div>
        <span className="no-saved__publication">У вас ще немає збережених публікацій :(</span>

        <div className="center-btn-wrapper">
          <Button onClick={redirect} variant="contained" color="primary">
            На головну
          </Button>
        </div>
      </div>
    )
  }

  loadMoreItems = () => {
    const { getAllPostBookmark } = this.props
    let { next } = this.props.bookmark

    if (next) {
      next = changeOnHTTPS(next)
      this.handleStartLoader()
      getAllPostBookmark(this.handleSetToBookmark, this.handleStopLoader, next)
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  shouldComponentUpdate() {
    return true
  }

  componentDidMount() {
    this.handleGetBookmarks()
  }

  render() {
    const { loader, bookmark, hasMoreItems } = this.state
    const { goToPost } = this.props
    const { categories_summary } = this.props.bookmark

    return (
      <Fragment>
        {bookmark ? (
          <Fragment>
            {bookmark.length !== 0 ? (
              <div className="saved-publ">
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

                <div className="draft-post">
                  <InfiniteScroll
                    dataLength={bookmark.length}
                    next={this.loadMoreItems}
                    hasMore={hasMoreItems}
                    loader={<span className="loader">Завантаження...</span>}
                  >
                    {bookmark.map(
                      ({ created_at, id, get_number_of_comments, views_number, ...props }) => {
                        return (
                          <Post
                            key={id}
                            id={id}
                            data={created_at}
                            favorite={true}
                            redirect={goToPost}
                            comments={get_number_of_comments}
                            views={views_number}
                            remove={this.handleRemove}
                            {...props}
                          />
                        )
                      }
                    )}
                  </InfiniteScroll>
                </div>
              </div>
            ) : (
              this.handleEmptyBlock()
            )}
          </Fragment>
        ) : (
          this.handleEmptyBlock()
        )}

        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    bookmark: state.bookmark,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllPostBookmark,
      removePostFromFavorite,
      getBookmarkByCategory,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Publication))

Publication.propTypes = {
  getAllPostBookmark: PropTypes.func.isRequired,
  getBookmarkByCategory: PropTypes.func.isRequired,
  removePostFromFavorite: PropTypes.func.isRequired,
  redirect: PropTypes.func.isRequired,
  goToPost: PropTypes.func.isRequired,
  bookmark: PropTypes.object.isRequired,
}
