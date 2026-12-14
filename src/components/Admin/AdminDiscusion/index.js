import React, { Component } from 'react'
import classnames from 'classnames'
import ReactPaginate from 'react-paginate'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { adminGetDiscusions } from 'api/admin-discusion'
import { ADMIN_GET_DISCUSIONS } from 'constans/links'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import DiscusionBlock from './DiscusionBlock'
import DiscusionPopup from './DiscusionPopup'

import * as SVG from 'assets/svg'
import filterUp from 'assets/png/filterUp.png'

import './style.scss'

class AdminDiscusion extends Component {
  state = {
    inputValue: '',
    popup: false,
    discusions: [],
    discusionsOnPage: 10,
    currentPage: 1,
    ordering: '',
    searchValue: '',
  }

  handleSetPopup = () => {
    const { popup } = this.state
    this.setState({ popup: !popup })
  }

  handleSortByData = () => {
    const { ordering } = this.state
    const params = ordering === 'created_at' ? '-created_at' : 'created_at'
    this.setState(
      {
        ordering: params,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByName = () => {
    const { ordering } = this.state
    const params = ordering === 'topic' ? '-topic' : 'topic'
    this.setState(
      {
        ordering: params,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByStatus = () => {
    const { ordering } = this.state
    const params = ordering === 'is_active' ? '-is_active' : 'is_active'
    this.setState(
      {
        ordering: params,
      },
      () => this.handleMakeRequest()
    )
  }

  handlePageClick = e => {
    const { discusionsOnPage, searchValue, ordering } = this.state
    const { adminGetDiscusions } = this.props
    let { next } = this.props.adminDiscusion

    if (!next) next = ADMIN_GET_DISCUSIONS
    else next = changeOnHTTPS(next)

    this.setState({ currentPage: e.selected + 1 })

    next = next.split('/')
    next[next.length - 1] = `?number=${discusionsOnPage}&page=${
      e.selected + 1
    }&search=${searchValue}&ordering=${ordering}`
    next = next.join('/')
    adminGetDiscusions(this.handleSetDataToState, next)
  }

  handleMakeRequest = () => {
    const { discusionsOnPage, searchValue, ordering, currentPage } = this.state
    const { adminGetDiscusions } = this.props
    let { next } = this.props.adminDiscusion

    if (!next) next = ADMIN_GET_DISCUSIONS
    else next = changeOnHTTPS(next)

    if (next) {
      next = next.split('/')
      next[
        next.length - 1
      ] = `?page=${currentPage}&number=${discusionsOnPage}&search=${searchValue}&ordering=${ordering}`
      next = next.join('/')
    }
    adminGetDiscusions(this.handleSetDataToState, next)
  }

  handleSetFilterData = e => {
    const { adminGetDiscusions } = this.props
    const { discusionsOnPage } = this.state
    const { value } = this._filter
    const enter = 13
    let { next } = this.props.adminDiscusion

    if (!next) next = ADMIN_GET_DISCUSIONS
    else next = changeOnHTTPS(next)

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.setState({ searchValue: value })
      if (next) {
        next = next.split('/')
        next[next.length - 1] = `?number=${discusionsOnPage}&page=1&search=${value}`
        next = next.join('/')
      }
      adminGetDiscusions(this.handleSetDataToState, next)
    }
  }

  handleSetDataToState = ({ results }) => {
    this.setState({ discusions: results })
  }

  handleGetData = () => {
    const { adminGetDiscusions } = this.props
    const { discusionsOnPage } = this.state
    let next = ADMIN_GET_DISCUSIONS

    next = next.split('/')
    next[next.length - 1] = `?number=${discusionsOnPage}`
    next = next.join('/')

    adminGetDiscusions(this.handleSetDataToState, next)
  }

  componentDidMount() {
    this.handleGetData()
  }

  render() {
    const { inputValue, popup, discusions } = this.state
    const { discusionsOnPage, currentPage, ordering } = this.state
    const { count } = this.props.adminDiscusion
    const imgSortData = ordering === 'created_at' ? filterUp : SVG.filterDown
    const imgSortName = ordering === 'topic' ? filterUp : SVG.filterDown
    const imgSortStatus = ordering === 'is_active' ? SVG.arrowUp : SVG.arrowDown
    const number = Math.ceil(count / discusionsOnPage)

    const adminDateClassName = classnames('adminDiscusion-table__data', {
      'table-filter-selected': ordering === 'created_at' || ordering === '-created_at',
    })
    const adminTitleClassName = classnames('adminDiscusion-table__topic', {
      'table-filter-selected': ordering === 'topic' || ordering === '-topic',
    })
    const adminStatusClassName = classnames('adminDiscusion-table__status', {
      'table-filter-selected': ordering === 'is_active' || ordering === '-is_active',
    })

    return (
      <div className="adminDiscusion">
        <div className="adminDiscusion-filters">
          <div className="admin-discusion__add" onClick={this.handleSetPopup}>
            <img src={SVG.plus} alt="create discussion" title="Створити Дискусію" />
            <div className="admin-create__link">Створити Дискусію</div>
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
        <div className="table-wrap table-discusion">
          <table>
            <thead>
              <tr className="administrators-tr">
                <th className={adminDateClassName} onClick={this.handleSortByData}>
                  Дата створення
                  <img
                    src={imgSortData}
                    alt="sort"
                    title="Сортувати за"
                    className="admin-news__margin"
                  />
                </th>
                <th className={adminTitleClassName} onClick={this.handleSortByName}>
                  Тема Дискуії
                  <img
                    src={imgSortName}
                    alt="sort"
                    title="Сортувати за"
                    className="admin-news__margin"
                  />
                </th>
                <th className={adminStatusClassName} onClick={this.handleSortByStatus}>
                  Статус
                  <img
                    src={imgSortStatus}
                    alt="sort"
                    title="Сортувати за"
                    className="admin-news__margin"
                  />
                </th>
                <th className="adminDiscusion-table__space"></th>
              </tr>
            </thead>
            <tbody>
              {discusions.length
                ? discusions.map(props => (
                    <DiscusionBlock key={props.id} {...props} reload={this.handleMakeRequest} />
                  ))
                : null}
            </tbody>
          </table>
          <div className="admin-pagination publication-pagination">
            {number > 1 ? (
              <ReactPaginate
                previousLabel={
                  <div className="arrow-wrapper">
                    <img
                      src={SVG.pageLeft}
                      className="pag-arrow__left"
                      alt="Preview"
                      title="попередня"
                    />
                  </div>
                }
                nextLabel={
                  <div className="arrow-wrapper">
                    <img
                      src={SVG.pageRight}
                      className="pag-arrow__right"
                      alt="Next"
                      title="наступна"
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

        <DiscusionPopup
          open={popup}
          onCloseModal={this.handleSetPopup}
          reload={this.handleMakeRequest}
        />
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminDiscusion: state.adminDiscusions,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminGetDiscusions,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AdminDiscusion))

AdminDiscusion.propTypes = {
  adminDiscusion: PropTypes.object.isRequired,
  adminGetDiscusions: PropTypes.func.isRequired,
}
