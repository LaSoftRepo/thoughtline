import React, { Fragment, Component } from 'react'
import ReactPaginate from 'react-paginate'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import Download from 'components/common/Popups/Download'
import AdminBlock from '../Administrators/AdminBlock'
import { Contact, Loader } from 'components/common'

import { changeOnHTTPS } from 'components/common/Functions/functions'
import {
  getAllUsersList,
  getAllBlockedUsers,
  adminRemoveSomeone,
  adminBlockUser,
  sendMessageToUser,
} from 'api/admin'
import { ADMIN_GET_USERS, ADMIN_GET_BLOCKED_USERS } from 'constans/links'

import * as SVG from 'assets/svg'

import './style.scss'

class Users extends Component {
  state = {
    mail: '',
    showSuccess: false,
    users: [],
    blackList: [],
    inputValue: '',
    searchValue: '',
    hiddenDropDown: true,
    selected: 'all',
    openPopup: false,
    currentPage: 1,
    usersOnPage: 10,
    removing: false,
    loader: false,
    contact: false,
    userId: 0,
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleAddUserToBlackList = id => {
    let { blackList } = this.state
    const check = blackList.includes(id)
    if (check) {
      for (let i = blackList.length; i >= 0; i--) {
        if (blackList[i] === id) {
          blackList.splice(i, 1)
        }
      }
    } else {
      blackList = [...blackList, id]
    }

    this.setState({ blackList })
  }

  handleSelectFilter = () => {
    const { hiddenDropDown } = this.state
    this.setState({ hiddenDropDown: !hiddenDropDown }, () => {
      document.addEventListener('click', this.handleCloseSelectFilter)
    })
  }

  handleSetSuccesss = users => {
    this.setState({ users })
  }

  handleGetAllUsersList = () => {
    const { getAllUsersList } = this.props
    const { usersOnPage } = this.state
    let next = ADMIN_GET_USERS

    next = next.split('/')
    next[next.length - 1] = `?number=${usersOnPage}`
    next = next.join('/')
    this.handleSetLoaderToTrue()
    getAllUsersList(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleSelectAll = () => {
    const checkbox = document.getElementsByClassName('admin-remove__block')
    const { users } = this.state
    let { blackList } = this.state
    for (let i = 0; i < checkbox.length; i++) {
      checkbox[i].checked = this._selectAll.checked
      const check = blackList.includes(users[i].id)

      if (!check && this._selectAll.checked) {
        blackList = [...blackList, users[i].id]
      } else if (!this._selectAll.checked) {
        blackList = []
      }
    }
    this.setState({ blackList })
  }

  handlePageClick = e => {
    const { searchValue, selected, usersOnPage } = this.state
    let { blackList } = this.state
    const { getAllUsersList, getAllBlockedUsers } = this.props
    let { next } = this.props.usersList
    if (!next) next = selected === 'all' ? ADMIN_GET_USERS : ADMIN_GET_BLOCKED_USERS
    else next = changeOnHTTPS(next)

    next = next.split('/')
    next[next.length - 1] =
      selected === 'all'
        ? `?number=${usersOnPage}&page=${e.selected + 1}&search=${searchValue}`
        : `?number=${usersOnPage}&is_blocked=True&page=${e.selected + 1}&search=${searchValue}`
    next = next.join('/')

    this._selectAll.checked = false
    blackList = []
    this.setState({ blackList, currentPage: e.selected + 1 })

    this.handleSetLoaderToTrue()
    if (selected === 'all')
      getAllUsersList(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
    else getAllBlockedUsers(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleSetFilterData = e => {
    const { getAllUsersList, getAllBlockedUsers } = this.props
    const { selected, usersOnPage } = this.state
    const { value } = this._filter
    const enter = 13
    let { next } = this.props.usersList

    if (!next) {
      next = selected === 'all' ? ADMIN_GET_USERS : ADMIN_GET_BLOCKED_USERS
    } else {
      next = changeOnHTTPS(next)
    }

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.setState({ searchValue: value })
      if (next) {
        next = next.split('/')
        next[next.length - 1] =
          selected === 'all'
            ? `?number=${usersOnPage}&page=1&search=${value}`
            : `?number=${usersOnPage}&is_blocked=True&?page=1&search=${value}`
        next = next.join('/')
      }

      this.handleSetLoaderToTrue()
      if (selected === 'all')
        getAllUsersList(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
      else getAllBlockedUsers(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
    }
  }

  handleOpenDownload = () => {
    const { openPopup } = this.state
    this.setState({ openPopup: !openPopup })
  }

  handleGetAll = () => {
    this.setState({ selected: 'all', inputValue: '', searchValue: '' })
    this.handleGetAllUsersList()
  }

  handleGetBlocked = () => {
    const { getAllBlockedUsers } = this.props
    const { usersOnPage } = this.state
    this.setState({ selected: 'blocked', inputValue: '', searchValue: '' })
    let next = ADMIN_GET_BLOCKED_USERS

    next = next.split('/')
    next[next.length - 1] = `?is_blocked=True&number=${usersOnPage}`
    next = next.join('/')

    this.handleSetLoaderToTrue()
    getAllBlockedUsers(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleRefreshData = () => {
    const {
      selected,
      currentPage,
      searchValue,
      removing,
      users,
      blackList,
      usersOnPage,
    } = this.state
    const { getAllUsersList, getAllBlockedUsers } = this.props
    const { count } = this.props.usersList
    let { next } = this.props.usersList
    const number = Math.ceil(count / usersOnPage)

    if (!next) next = selected === 'all' ? ADMIN_GET_USERS : ADMIN_GET_BLOCKED_USERS
    else next = changeOnHTTPS(next)

    this.setState({ blackList: [] })
    const checkbox = document.getElementsByClassName('admin-remove__block')
    for (let i = 0; i < checkbox.length; i++) {
      checkbox[i].checked = false
    }

    next = next.split('/')

    if (removing && currentPage === number && users.length === blackList.length) {
      this.setState({ currentPage: currentPage - 1, removing: false })
      next[next.length - 1] =
        selected === 'all'
          ? `?number=${usersOnPage}&page=${currentPage - 1}&search=${searchValue}`
          : `?number=${usersOnPage}&is_blocked=True&page=${currentPage}&search=${searchValue}`
    } else {
      next[next.length - 1] =
        selected === 'all'
          ? `?number=${usersOnPage}&page=${currentPage}&search=${searchValue}`
          : `?number=${usersOnPage}&is_blocked=True&page=${currentPage}&search=${searchValue}`
    }

    next = next.join('/')
    this.handleSetLoaderToTrue()
    if (selected === 'all')
      getAllUsersList(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
    else getAllBlockedUsers(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleGroupBlock = () => {
    const { blackList } = this.state
    const { adminBlockUser } = this.props

    adminBlockUser(blackList, 'block', this.handleRefreshData)
  }

  handleGroupUnBlock = () => {
    const { blackList } = this.state
    const { adminBlockUser } = this.props
    adminBlockUser(blackList, 'unblock', this.handleRefreshData)
  }

  handleContactUsClose = () => {
    this.setState({ contact: false })
  }

  handleContactUsOpen = id => {
    this.setState({ contact: true, userId: id })
  }

  handleGroupSuicide = () => {
    const { blackList } = this.state
    const { adminRemoveSomeone } = this.props
    this.setState({ removing: true })
    adminRemoveSomeone(blackList, this.handleRefreshData)
  }

  handleCloseSelectFilter = () => {
    this.setState({ hiddenDropDown: true }, () => {
      document.removeEventListener('click', this.handleCloseSelectFilter)
    })
  }

  componentDidMount() {
    this.handleGetAllUsersList()
  }

  render() {
    const { adminRemoveSomeone, adminBlockUser, sendMessageToUser } = this.props
    const { mail, selected, openPopup, showSuccess, users, inputValue } = this.state
    const {
      hiddenDropDown,
      currentPage,
      usersOnPage,
      blackList,
      loader,
      contact,
      userId,
    } = this.state
    const { count, users_amount, blocked_users_amount } = this.props.usersList
    const { is_superuser } = this.props.adminInfo
    const number = Math.ceil(count / usersOnPage) //for showing count pages
    const dropClass = classnames('admin-hidden__menu', { 'display-none': hiddenDropDown })
    const dynamicImg = hiddenDropDown ? SVG.arrowDown : SVG.arrowUp
    const styles = !blackList.length
      ? { opacity: 0.1, pointerEvents: 'none' }
      : { opacity: 1, pointerEvents: 'auto' }

    return (
      <Fragment>
        <div className="administrators">
          <div className="administrators-filters">
            <div className="administrators-filters__left">
              <div className="admin-user__dropdown" onClick={this.handleSelectFilter}>
                {blocked_users_amount >= 0 ? (
                  <div className="admin-filter" ref={node => (this._selected = node)}>
                    {selected === 'all'
                      ? `Всі користувачі (${users_amount})`
                      : `Заблоковані (${blocked_users_amount})`}
                    <img
                      src={dynamicImg}
                      ref={node => (this._img = node)}
                      className="div-dropdown"
                      alt=""
                    />
                  </div>
                ) : null}

                <ul className={dropClass}>
                  {selected !== 'all' ? (
                    <li className="admin-hidden__item" onClick={this.handleGetAll}>
                      Всі користувачі ({users_amount})
                    </li>
                  ) : (
                    <li className="admin-hidden__item" onClick={this.handleGetBlocked}>
                      Заблоковані ({blocked_users_amount})
                    </li>
                  )}
                </ul>
              </div>
              <div className="admin-export__file" onClick={this.handleOpenDownload}>
                <img src={SVG.download} alt="" />
                <span>Завантажити</span>
              </div>
              <div className="admin-action__btn" onClick={this.handleGroupBlock} style={styles}>
                Заблокувати
              </div>
              <div className="admin-action__btn" onClick={this.handleGroupUnBlock} style={styles}>
                Розблокувати
              </div>
              {is_superuser ? (
                <div className="admin-action__btn" onClick={this.handleGroupSuicide} style={styles}>
                  Видалити
                </div>
              ) : null}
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

          {users.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr className="administrators-tr">
                    <th className="administrators-table__checkbox">
                      <label className="admin-select__all">
                        <input
                          onClick={this.handleSelectAll}
                          type="checkbox"
                          ref={node => (this._selectAll = node)}
                          className="select-block"
                        />
                        <span className="checkmark" />
                      </label>
                    </th>
                    <th className="administrators-table__name">Ім'я</th>
                    <th className="administrators-table__lastName">Прізвище</th>
                    <th className="administrators-table__mail">Email</th>
                    <th className="administrators-table__status">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(props => {
                    return (
                      <AdminBlock
                        key={props.id}
                        {...props}
                        refresh={this.handleRefreshData}
                        removeSomeone={adminRemoveSomeone}
                        blockSomeone={adminBlockUser}
                        addOneUserToList={this.handleAddUserToBlackList}
                        openPopupMessage={this.handleContactUsOpen}
                      />
                    )
                  })}
                </tbody>
              </table>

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
                    breakLabel="..."
                    breakClassName="break-me"
                    pageCount={number}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={2}
                    initialPage={currentPage - 1}
                    onPageChange={this.handlePageClick}
                    containerClassName={'admin-pagination__list'}
                    subContainerClassName={'pages pagination'}
                    activeClassName={'pagination-active'}
                  />
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
        {showSuccess ? (
          <div className="administrators-success__send">
            <span>Запит надіслано {mail}</span>
            <img src={SVG.check} alt="" />
          </div>
        ) : null}
        {contact ? (
          <Contact
            open={contact}
            title={`Зв'язатись з користувачем`}
            onCloseModal={this.handleContactUsClose}
            sendMessageToSomeone={sendMessageToUser}
            typeId={userId}
          />
        ) : null}
        <Download open={openPopup} onCloseModal={this.handleOpenDownload} />
        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    usersList: state.allUsers,
    adminInfo: state.adminAuth,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllUsersList,
      getAllBlockedUsers,
      adminRemoveSomeone,
      adminBlockUser,
      sendMessageToUser,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Users))

Users.propTypes = {
  getAllUsersList: PropTypes.func.isRequired,
  getAllBlockedUsers: PropTypes.func.isRequired,
  adminRemoveSomeone: PropTypes.func.isRequired,
  adminBlockUser: PropTypes.func.isRequired,
  sendMessageToUser: PropTypes.func.isRequired,
  usersList: PropTypes.object.isRequired,
  adminInfo: PropTypes.object.isRequired,
}
