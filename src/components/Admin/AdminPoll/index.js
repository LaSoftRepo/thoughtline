import React, { Component, Fragment } from 'react'
import classnames from 'classnames'
import ReactPaginate from 'react-paginate'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { changeOnHTTPS } from 'components/common/Functions/functions'
import { adminGetAllPoll, adminArchivePoll, adminPollInfo } from 'api/admin-poll'
import { ADMIN_POLL_LIST } from '../../../constans/links'

import PollBlock from './PollBlock'
import PollPopup from './PollPopup'
import PollPopupEdit from './PollPopupEdit'
import PopupPollInfo from './PopupPollInfo'
import PollPopupDetail from 'components/common/PollBlock/PollPopupDetain'
import { Loader } from 'components/common'

import * as SVG from 'assets/svg'
import filterUp from 'assets/png/filterUp.png'

import './style.scss'

class AdminPoll extends Component {
  state = {
    inputValue: '',
    popup: false,
    loader: false,
    pollInfo: false,
    amountPoll: 10,
    polls: [],
    currentPage: 1,
    ordering: '',
    searchValue: '',
    details: false,
    editPopup: false,
    curentPoll: 0,
  }

  handleSetDetails = () => {
    const { details } = this.state
    this.setState({ details: !details })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetPollInfo = () => {
    const { pollInfo } = this.state
    this.setState({ pollInfo: !pollInfo })
  }

  handleGetPopupInfo = id => {
    this.setState({ curentPoll: id }, this.handleSetPopupEdit)
  }

  handleSetPopupEdit = () => {
    const { editPopup } = this.state
    this.setState({ editPopup: !editPopup })
  }

  handleSetPopup = () => {
    const { popup } = this.state
    this.setState({ popup: !popup })
  }

  handleSortByData = () => {
    const { ordering } = this.state
    const sortBy = ordering === 'created_at' ? '-created_at' : 'created_at'
    this.setState(
      {
        ordering: sortBy,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByName = () => {
    const { ordering } = this.state
    const sortBy = ordering === 'question' ? '-question' : 'question'
    this.setState(
      {
        ordering: sortBy,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByPeriod = () => {
    const { ordering } = this.state
    const sortBy = ordering === 'ended_at' ? '-ended_at' : 'ended_at'
    this.setState(
      {
        ordering: sortBy,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByStatus = () => {
    const { ordering } = this.state
    const sortBy = ordering === 'is_active' ? '-is_active' : 'is_active'
    this.setState(
      {
        ordering: sortBy,
      },
      () => this.handleMakeRequest()
    )
  }

  handlePollInfo = id => {
    const { adminPollInfo } = this.props
    adminPollInfo(id, this.handleSetPollInfo)
  }

  handlePageClick = e => {
    const { amountPoll, ordering, searchValue } = this.state
    const { adminGetAllPoll } = this.props
    let { next } = this.props.adminPolls

    if (!next) next = ADMIN_POLL_LIST
    else next = changeOnHTTPS(next)

    next = next.split('/')
    next[next.length - 1] = `?number=${amountPoll}&page=${
      e.selected + 1
    }&search=${searchValue}&ordering=${ordering}`
    next = next.join('/')

    this.setState({ currentPage: e.selected + 1 })
    this.handleSetLoaderToTrue()
    adminGetAllPoll(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleMakeRequest = () => {
    const { adminGetAllPoll } = this.props
    const { amountPoll, ordering, searchValue, currentPage } = this.state
    let next = ADMIN_POLL_LIST

    next = next.split('/')
    next[
      next.length - 1
    ] = `?page=${currentPage}&number=${amountPoll}&ordering=${ordering}&search=${searchValue}`
    next = next.join('/')

    this.handleSetLoaderToTrue()
    adminGetAllPoll(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleArchivePoll = (status, id) => {
    const { adminArchivePoll } = this.props
    const data = {
      is_active: false,
    }
    adminArchivePoll(data, id, this.handleMakeRequest)
  }

  handleSetFilterData = e => {
    const { adminGetAllPoll } = this.props
    const { amountPoll, ordering } = this.state
    const { value } = this._filter
    const enter = 13
    let { next } = this.props.adminPolls

    if (!next) next = ADMIN_POLL_LIST
    else next = changeOnHTTPS(next)

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.setState({ searchValue: value })
      if (next) {
        next = next.split('/')
        next[next.length - 1] = `?number=${amountPoll}&page=1&search=${value}&ordering=${ordering}`
        next = next.join('/')
      }
      this.handleSetLoaderToTrue()
      adminGetAllPoll(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
    }
  }

  handleSetSuccesss = polls => {
    this.setState({ polls })
  }

  handleGetAllData = () => {
    const { adminGetAllPoll } = this.props

    const { amountPoll } = this.state
    let next = ADMIN_POLL_LIST

    next = next.split('/')
    next[next.length - 1] = `?number=${amountPoll}`
    next = next.join('/')

    this.handleSetLoaderToTrue()
    adminGetAllPoll(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  componentDidMount() {
    this.handleGetAllData()
  }

  render() {
    const { inputValue, ordering, popup, polls, loader, amountPoll } = this.state
    const { currentPage, pollInfo, details, editPopup, curentPoll } = this.state
    const imgSortData = ordering === 'created_at' ? filterUp : SVG.filterDown
    const imgSortName = ordering === 'question' ? filterUp : SVG.filterDown
    const imgSortStatus = ordering === 'is_active' ? filterUp : SVG.filterDown
    const imgSortPeriod = ordering === 'ended_at' ? filterUp : SVG.filterDown
    const { count } = this.props.adminPolls
    const number = Math.ceil(count / amountPoll)

    const adminDateClassName = classnames('adminPoll-table__data', {
      'table-filter-selected': ordering === 'created_at' || ordering === '-created_at',
    })
    const adminTitleClassName = classnames('adminPoll-table__topic', {
      'table-filter-selected': ordering === 'question' || ordering === '-question',
    })
    const adminPeriodClassName = classnames('adminPoll-table__period', {
      'table-filter-selected': ordering === 'ended_at' || ordering === '-ended_at',
    })
    const adminStatusClassName = classnames('adminDiscusion-table__status', {
      'table-filter-selected': ordering === 'is_active' || ordering === '-is_active',
    })

    return (
      <Fragment>
        <div className="admin-poll">
          <div className="adminDiscusion-filters">
            <div className="admin-discusion__add" onClick={this.handleSetPopup}>
              <img src={SVG.plus} alt="" />
              <div className="admin-create__link">Створити Опитування</div>
            </div>
            <div className="administrators-search">
              <img src={SVG.searchIcon} alt="" className="administrators-search__icon" />
              <input
                className="administrators-search__input"
                placeholder="Пошук"
                value={inputValue}
                onChange={this.handleSetFilterData}
                onKeyDown={this.handleSetFilterData}
                ref={node => (this._filter = node)}
              />
            </div>
          </div>
          {polls.length ? (
            <div className="table-wrap table-poll">
              <table>
                <thead>
                  <tr className="administrators-tr">
                    <th className={adminDateClassName} onClick={this.handleSortByData}>
                      Дата створення
                      <img src={imgSortData} alt="" className="admin-news__margin" />
                    </th>
                    <th className={adminTitleClassName} onClick={this.handleSortByName}>
                      Тема Опитування
                      <img src={imgSortName} alt="" className="admin-news__margin" />
                    </th>
                    <th className={adminPeriodClassName} onClick={this.handleSortByPeriod}>
                      Період
                      <img src={imgSortPeriod} alt="" className="admin-news__margin" />
                    </th>
                    <th className={adminStatusClassName} onClick={this.handleSortByStatus}>
                      Статус
                      <img src={imgSortStatus} alt="" className="admin-news__margin" />
                    </th>
                    <th className="adminDiscusion-table__space"></th>
                  </tr>
                </thead>
                <tbody>
                  {polls.map(props => {
                    return (
                      <PollBlock
                        key={props.id}
                        {...props}
                        archivePoll={this.handleArchivePoll}
                        getPollInfo={this.handlePollInfo}
                        openEditPopup={this.handleGetPopupInfo}
                      />
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : null}
          <div className="adminDiscussion-pagination__wrapper">
            <div className="admin-pagination">
              {number > 1 ? (
                <ReactPaginate
                  previousLabel={
                    <div className="arrow-wrapper">
                      <img src={SVG.pageLeft} className="pag-arrow__left" alt="" />
                    </div>
                  }
                  nextLabel={
                    <div className="arrow-wrapper">
                      <img src={SVG.pageRight} className="pag-arrow__right" alt="" />
                    </div>
                  }
                  breakLabel={'...'}
                  breakClassName={'break-me'}
                  pageCount={number}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={2}
                  onPageChange={this.handlePageClick}
                  initialPage={currentPage - 1}
                  containerClassName={'admin-pagination__list'}
                  subContainerClassName={'pages pagination'}
                  activeClassName={'pagination-active'}
                />
              ) : null}
            </div>
          </div>
        </div>
        {loader ? <Loader /> : null}
        {popup ? (
          <PollPopup
            open={popup}
            onCloseModal={this.handleSetPopup}
            refresh={this.handleMakeRequest}
          />
        ) : null}
        {editPopup ? (
          <PollPopupEdit
            open={editPopup}
            refresh={this.handleMakeRequest}
            onCloseModal={this.handleSetPopupEdit}
            curentPoll={curentPoll}
          />
        ) : null}
        <PopupPollInfo
          open={pollInfo}
          onCloseModal={this.handleSetPollInfo}
          openDetails={this.handleSetDetails}
        />
        <PollPopupDetail
          open={details}
          onCloseModal={this.handleSetDetails}
          data={this.props.pollInfo}
        />
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminPolls: state.adminPolls,
    pollInfo: state.adminPollInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminGetAllPoll,
      adminArchivePoll,
      adminPollInfo,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AdminPoll))

AdminPoll.propTypes = {
  adminGetAllPoll: PropTypes.func.isRequired,
  adminArchivePoll: PropTypes.func.isRequired,
  adminPollInfo: PropTypes.func.isRequired,
  adminPolls: PropTypes.object.isRequired,
  pollInfo: PropTypes.object.isRequired,
}
