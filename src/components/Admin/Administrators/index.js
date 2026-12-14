import React, { Fragment, Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import ReactPaginate from 'react-paginate'
import PropTypes from 'prop-types'

import AddNew from './AddNew'
import AdminBlock from './AdminBlock'

import { getAllAdminsList, adminRemoveSomeone, adminBlockSomeone } from 'api/admin'
import { ADMIN_GET_ADMINS } from 'constans/links'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import * as SVG from 'assets/svg'

import './style.scss'

class Administrators extends Component {
  state = {
    open: false,
    mail: '',
    showSuccess: false,
    admins: [],
    blackList: [],
    inputValue: '',
    searchValue: '',
    currentPage: 1,
    usersOnPage: 10,
    removing: false,
  }

  handleAddAdminToBlackList = id => {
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

  handleOpenPopupAdd = () => {
    const { open } = this.state

    this.setState({ open: !open })
  }

  handleSetMail = mail => {
    this.setState({ mail: mail, open: false, showSuccess: true })
    this.handleGetAllAdminsList()
    setTimeout(() => this.setState({ showSuccess: false }), 2500)
  }

  handleSetSuccesss = admins => {
    this.setState({ admins })
  }

  handleGetAllAdminsList = () => {
    const { getAllAdminsList } = this.props
    const { usersOnPage } = this.state
    let next = ADMIN_GET_ADMINS

    next = next.split('/')
    next[next.length - 1] = `?number=${usersOnPage}`
    next = next.join('/')
    getAllAdminsList(this.handleSetSuccesss, next)
  }

  handleSelectAll = () => {
    const checkbox = document.getElementsByClassName('admin-remove__block')
    const { admins } = this.state
    let { blackList } = this.state
    for (let i = 0; i < checkbox.length; i++) {
      checkbox[i].checked = this._selectAll.checked
      const check = blackList.includes(admins[i].id)

      if (!check && this._selectAll.checked) {
        blackList = [...blackList, admins[i].id]
      } else if (!this._selectAll.checked) {
        blackList = []
      }
    }
    this.setState({ blackList })
  }

  handlePageClick = e => {
    const { searchValue, usersOnPage } = this.state
    let { blackList } = this.state
    const { getAllAdminsList } = this.props
    let { next } = this.props.adminList
    if (!next) next = ADMIN_GET_ADMINS
    else next = changeOnHTTPS(next)

    this._selectAll.checked = false
    blackList = []
    this.setState({ blackList, currentPage: e.selected + 1 })

    next = next.split('/')
    next[next.length - 1] = `?number=${usersOnPage}&page=${e.selected + 1}&search=${searchValue}`
    next = next.join('/')
    getAllAdminsList(this.handleSetSuccesss, next)
  }

  handleSetFilterData = e => {
    const { getAllAdminsList } = this.props
    const { usersOnPage } = this.state
    const { value } = this._filter
    const enter = 13
    let { next } = this.props.adminList

    if (!next) {
      next = ADMIN_GET_ADMINS
    } else {
      next = changeOnHTTPS(next)
    }

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.setState({ searchValue: value })
      if (next) {
        next = next.split('/')
        next[next.length - 1] = `?number=${usersOnPage}&page=1&search=${value}`
        next = next.join('/')
      }
      getAllAdminsList(this.handleSetSuccesss, next)
    }
  }

  handleRefreshData = () => {
    const { currentPage, searchValue, removing, admins, blackList, usersOnPage } = this.state
    const { getAllAdminsList } = this.props
    const { count } = this.props.adminList
    const number = Math.ceil(count / usersOnPage)
    let { next } = this.props.adminList
    let page = currentPage

    if (!next) next = ADMIN_GET_ADMINS
    else next = changeOnHTTPS(next)

    this.setState({ blackList: [] })
    const checkbox = document.getElementsByClassName('admin-remove__block')
    this._selectAll.checked = false
    for (let i = 0; i < checkbox.length; i++) {
      checkbox[i].checked = false
    }

    next = next.split('/')
    if (removing && currentPage === number && admins.length === blackList.length) {
      this.setState({ currentPage: currentPage - 1, removing: false })
      page -= 1
    }
    next[next.length - 1] = `?number=${usersOnPage}&page=${page}&search=${searchValue}`

    next = next.join('/')
    getAllAdminsList(this.handleSetSuccesss, next)
  }

  handleGroupBlock = () => {
    const { blackList } = this.state
    const { adminBlockSomeone } = this.props

    adminBlockSomeone(blackList, 'block', this.handleRefreshData)
  }

  handleGroupUnBlock = () => {
    const { blackList } = this.state
    const { adminBlockSomeone } = this.props

    adminBlockSomeone(blackList, 'unblock', this.handleRefreshData)
  }

  handleGroupSuicide = () => {
    const { blackList } = this.state
    const { adminRemoveSomeone } = this.props
    this.setState({ removing: true })
    adminRemoveSomeone(blackList, this.handleRefreshData)
  }

  handleAdminRemoveAdmin = id => {
    const { adminRemoveSomeone } = this.props
    this.setState({ removing: true })
    adminRemoveSomeone(id, this.handleRefreshData)
  }

  componentDidMount() {
    this.handleGetAllAdminsList()
  }

  render() {
    const { adminBlockSomeone } = this.props
    const { is_superuser } = this.props.adminInfo
    const {
      open,
      mail,
      showSuccess,
      admins,
      inputValue,
      blackList,
      usersOnPage,
      currentPage,
    } = this.state
    const styles = !blackList.length
      ? { opacity: 0.1, pointerEvents: 'none' }
      : { opacity: 1, pointerEvents: 'auto' }
    const { count } = this.props.adminList
    const number = Math.ceil(count / usersOnPage)

    return (
      <Fragment>
        <div className="administrators">
          <div className="administrators-filters">
            <div className="admin-filter__buttons">
              <div className="administrators-add" onClick={this.handleOpenPopupAdd}>
                <img src={SVG.plus} alt="add" title="Додати адміністратора" />
                <span>Додати адміністратора</span>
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
              <img
                src={SVG.searchIcon}
                alt="search"
                title="Пошук"
                className="administrators-search__icon"
              />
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
          {admins.length ? (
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
                  {admins.map(props => (
                    <AdminBlock
                      key={props.id}
                      {...props}
                      refresh={this.handleRefreshData}
                      removeSomeone={this.handleAdminRemoveAdmin}
                      blockSomeone={adminBlockSomeone}
                      addOneUserToList={this.handleAddAdminToBlackList}
                    />
                  ))}
                </tbody>
              </table>

              <div className="admin-pagination">
                {number > 1 ? (
                  <ReactPaginate
                    previousLabel={
                      <div className="arrow-wrapper">
                        <img
                          src={SVG.pageLeft}
                          className="pag-arrow__left"
                          alt="Preview"
                          title="Попередня"
                        />
                      </div>
                    }
                    nextLabel={
                      <div className="arrow-wrapper">
                        <img
                          src={SVG.pageRight}
                          className="pag-arrow__right"
                          alt="Next"
                          titl="Наступна"
                        />
                      </div>
                    }
                    breakLabel={'...'}
                    breakClassName={'break-me'}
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
            <img src={SVG.check} alt="success" title="Запит успішно надіслано" />
          </div>
        ) : null}

        <AddNew open={open} onCloseModal={this.handleOpenPopupAdd} setMail={this.handleSetMail} />
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminList: state.allAdmins,
    adminInfo: state.adminAuth,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllAdminsList,
      adminRemoveSomeone,
      adminBlockSomeone,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Administrators))

Administrators.propTypes = {
  adminList: PropTypes.object.isRequired,
  adminInfo: PropTypes.object.isRequired,
  getAllAdminsList: PropTypes.func.isRequired,
  adminRemoveSomeone: PropTypes.func.isRequired,
  adminBlockSomeone: PropTypes.func.isRequired,
}
