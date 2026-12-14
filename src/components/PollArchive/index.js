import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroller'
import PropTypes from 'prop-types'

import { getPollArchive, getPollInfo } from 'api/polls'
import { changeOnHTTPS } from 'components/common/Functions/functions'
import { USER_ALL_POLLS } from '../../constans/links'

import { Loader, PollBlock, Search as SearchInput } from 'components/common'
import PollPopup from 'components/common/PollBlock/PollPopup'
import PollPopupDetail from 'components/common/PollBlock/PollPopupDetain'

import { emptyStatePublication } from 'assets/svg'

import './style.scss'

class PollArchive extends Component {
  state = {
    hasMoreItems: true,
    polls: [],
    loadingState: false,
    loader: false,
    numberOnPage: 20, //dont change this number less than 20
    loadNext: true,
    open: false,
    details: false,
    inputValue: '',
    searchValue: '',
  }

  handleStartLoader = () => {
    this.setState({ loader: true, loadNext: false, loadingState: true })
  }

  handleStopLoader = () => {
    this.setState({ loader: false, loadNext: true, loadingState: false })
  }

  handleSetDataToArray = data => {
    const { polls } = this.state
    this.setState({ polls: [...polls, ...data] })
  }

  handleGetData = id => {
    const { getPollInfo } = this.props
    getPollInfo(id, this.handleSetPopup)
  }

  handleSetPopup = () => {
    const { open } = this.state
    this.setState({ open: !open })
  }

  handleSetDetails = () => {
    const { details } = this.state
    this.setState({ details: !details })
  }

  handleClearInput = () => {
    this.setState({ inputValue: '', searchValue: '' })
    this.handleGetAllData()
  }

  handleSetFilterData = e => {
    const { value } = this._filter
    const enter = 13

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      const { numberOnPage } = this.state
      const { getPollArchive } = this.props
      this.setState({ searchValue: value })
      const number = `?number=${numberOnPage}&search=${value}`
      const next = `${USER_ALL_POLLS}${number}`
      getPollArchive(this.handleSetSearchDataToArray, this.handleStopLoader, next)
    }
  }

  handleSetSearchDataToArray = data => {
    this.setState({ polls: data })
  }

  loadMoreItems = () => {
    const { polls, loadingState, loadNext, searchValue } = this.state
    const { getPollArchive } = this.props
    const { count } = this.props.pollArchive
    let { next } = this.props.pollArchive

    if (next && polls.length < count && loadNext && !loadingState) {
      next = changeOnHTTPS(next)
      this.handleStartLoader()
      getPollArchive(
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

  handleGetAllData = () => {
    const { numberOnPage } = this.state
    const { getPollArchive } = this.props
    const number = `?number=${numberOnPage}`
    const next = `${USER_ALL_POLLS}${number}`
    getPollArchive(this.handleSetDataToArray, this.handleStopLoader, next)
  }

  componentDidMount() {
    this.handleGetAllData()
  }

  render() {
    const { hasMoreItems, polls, loader, open, details, inputValue } = this.state
    const { pollInfo } = this.props
    return (
      <Fragment>
        <div className="archiveDisc-wrapper">
          <div className="archiveDisc-top">
            <h3 className="archiveDisc-title">Опитування</h3>

            <SearchInput
              watcher={this.handleSetFilterData}
              refs={node => (this._filter = node)}
              inputValue={inputValue}
              clearInput={this.handleClearInput}
            />
          </div>

          <div className="archiveDisc-list">
            {polls.length ? (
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
                {polls.map((props, index) => {
                  return (
                    <div className="archiveDisc-item" key={index}>
                      <PollBlock {...props} hidden={true} getData={this.handleGetData} />
                    </div>
                  )
                })}
              </InfiniteScroll>
            ) : (
              <div className="empty-publication-state">
                <img src={emptyStatePublication} alt="" />
                <p className="empty-publication-text">Опитувань ще немає</p>
              </div>
            )}
          </div>
          {loader ? <Loader /> : null}
        </div>
        <PollPopup
          open={open}
          onCloseModal={this.handleSetPopup}
          openDetails={this.handleSetDetails}
        />

        <PollPopupDetail open={details} onCloseModal={this.handleSetDetails} data={pollInfo} />
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    pollArchive: state.pollArchive,
    pollInfo: state.pollInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getPollArchive,
      getPollInfo,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(PollArchive))

PollArchive.propTypes = {
  pollArchive: PropTypes.object.isRequired,
  pollInfo: PropTypes.object.isRequired,
  getPollInfo: PropTypes.func.isRequired,
  getPollArchive: PropTypes.func.isRequired,
}
