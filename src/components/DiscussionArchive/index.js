import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroller'
import PropTypes from 'prop-types'

import { getDiscussionArchive } from 'api/discussion'

import { DiscussionBlock, Loader, Search as SearchInput } from 'components/common'
import { changeOnHTTPS } from 'components/common/Functions/functions'
import { USER_ALL_DISCUSSIONS } from 'constans/links'

import { emptyStatePublication } from 'assets/svg'

import './style.scss'

class DiscussionArchive extends Component {
  state = {
    hasMoreItems: true,
    archive: [],
    loadingState: false,
    loader: false,
    numberOnPage: 20, //dont change this number less than 20
    loadNext: true,
    inputValue: '',
    searchValue: '',
  }

  handleStartLoader = () => {
    this.setState({ loader: true, loadNext: false, loadingState: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false, loadNext: true, loadingState: false })
  }

  loadMoreItems = () => {
    const { archive, loadingState, loadNext, searchValue } = this.state
    const { getDiscussionArchive } = this.props
    const { count } = this.props.discussionArchive
    let { next } = this.props.discussionArchive

    if (next && archive.length < count && loadNext && !loadingState) {
      next = changeOnHTTPS(next)
      this.handleStartLoader()
      getDiscussionArchive(
        this.handleSetDataToArray,
        this.handleStopLoader,
        `${next}&search=${searchValue}`
      )
    }
    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleClearInput = () => {
    this.setState({ inputValue: '', searchValue: '' })
    this.handleGetAllArchive()
  }

  handleSetFilterData = e => {
    const { value } = this._filter
    const enter = 13

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      const { numberOnPage, inputValue } = this.state
      const { getDiscussionArchive } = this.props
      this.setState({ searchValue: value })
      const number = `?number=${numberOnPage}&search=${inputValue}`
      const next = `${USER_ALL_DISCUSSIONS}${number}`
      getDiscussionArchive(this.handleSetSearchDataToArray, this.handleStopLoader, next)
    }
  }

  handleSetSearchDataToArray = data => {
    this.setState({ archive: data })
  }

  handleSetDataToArray = data => {
    const { archive } = this.state
    this.setState({ archive: [...archive, ...data] })
  }

  handleGetAllArchive = () => {
    const { numberOnPage } = this.state
    const { getDiscussionArchive } = this.props
    const number = `?number=${numberOnPage}`
    const next = `${USER_ALL_DISCUSSIONS}${number}`
    getDiscussionArchive(this.handleSetDataToArray, this.handleStopLoader, next)
  }

  componentDidMount() {
    this.handleGetAllArchive()
  }

  render() {
    const { hasMoreItems, archive, loader, inputValue } = this.state
    return (
      <div className="archiveDisc-wrapper">
        <div className="archiveDisc-top">
          <h3 className="archiveDisc-title">Дискусії</h3>

          <SearchInput
            watcher={this.handleSetFilterData}
            refs={node => (this._filter = node)}
            inputValue={inputValue}
            clearInput={this.handleClearInput}
          />
        </div>

        <div className="archiveDisc-list">
          {archive.length ? (
            <InfiniteScroll
              pageStart={0}
              loadMore={this.loadMoreItems}
              hasMore={hasMoreItems}
              loader={
                <div className="loader" key={0}>
                  Завантаження...{' '}
                </div>
              }
              useWindow={true}
            >
              {archive.map((props, index) => {
                return (
                  <div className="archiveDisc-item" key={index}>
                    <DiscussionBlock {...props} hideParagraph={true} />
                  </div>
                )
              })}
            </InfiniteScroll>
          ) : (
            <div className="empty-publication-state">
              <img src={emptyStatePublication} alt="" />
              <p className="empty-publication-text">Дискусій ще немає</p>
            </div>
          )}
        </div>
        {loader ? <Loader /> : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    discussionArchive: state.discussionArchive,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getDiscussionArchive,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(DiscussionArchive))

DiscussionArchive.propTypes = {
  discussionArchive: PropTypes.object.isRequired,
  getDiscussionArchive: PropTypes.func.isRequired,
}
