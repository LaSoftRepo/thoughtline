import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component'
import PropTypes from 'prop-types'

import AuthorBlock from './Block'
import Button from 'components/ui/@Button'

import { getAllAuthorsBookmark } from 'api/bookmark'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { savedLogo } from 'assets/svg'

import './style.scss'

class Authors extends Component {
  state = {
    authors: [],
    hasMoreItems: true,
  }

  handleSetSuccess = ({ results }) => {
    this.setState({ authors: results })
  }

  handleSetEmptyLogo = () => {
    const { redirect } = this.props
    return (
      <div className="saved-empty">
        <div className="saved-img__wrapper">
          <img src={savedLogo} alt="" />
        </div>
        <span className="no-saved__publication">Ви ще не підписались на авторів :(</span>

        <div className="center-btn-wrapper">
          <Button onClick={redirect} variant="contained" color="primary">
            На головну
          </Button>
        </div>
      </div>
    )
  }

  handleMixAuthors = ({ results }) => {
    const { authors } = this.state
    this.setState({ authors: [...authors, ...results] })
  }

  loadMoreItems = () => {
    const { getAllAuthorsBookmark } = this.props
    let { next } = this.props.bookmarkAuthors

    next = changeOnHTTPS(next)
    getAllAuthorsBookmark(this.handleMixAuthors, next)

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleGetData = () => {
    const { getAllAuthorsBookmark } = this.props
    getAllAuthorsBookmark(this.handleSetSuccess)
  }

  componentDidMount() {
    this.handleGetData()
  }

  render() {
    const { goToAuthor } = this.props
    const { authors, hasMoreItems } = this.state

    return (
      <Fragment>
        {authors && authors.length !== 0 ? (
          <div className="bookmark-authors">
            <InfiniteScroll
              dataLength={authors.length}
              next={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader=""
            >
              {authors.map(({ id, avatar, full_name, top, amount_article }, index) => {
                return (
                  <AuthorBlock
                    key={index}
                    id={id}
                    avatar={avatar}
                    name={full_name}
                    top={top}
                    count={amount_article}
                    redirect={goToAuthor}
                  />
                )
              })}
            </InfiniteScroll>
          </div>
        ) : (
          this.handleSetEmptyLogo()
        )}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    bookmarkAuthors: state.bookmarkAuthors,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllAuthorsBookmark,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Authors))

Authors.propTypes = {
  bookmarkAuthors: PropTypes.object.isRequired,
  getAllAuthorsBookmark: PropTypes.func.isRequired,
  goToAuthor: PropTypes.func.isRequired,
}
