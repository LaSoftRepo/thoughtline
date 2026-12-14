import React, { Fragment, Component } from 'react'
import classnames from 'classnames'
import ReactPaginate from 'react-paginate'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter, NavLink } from 'react-router-dom'

import NewsBlock from './NewsBlock'
import { Loader } from 'components/common'

import { changeOnHTTPS } from 'components/common/Functions/functions'
import { ADMIN_GET_ALL_NEWS } from 'constans/links'

import { adminGetAllNews } from 'api/admin'
import { adminRemoveNews, adminDeletePreviwNews } from 'api/admin-news'

import * as SVG from 'assets/svg'
import filterUp from 'assets/png/filterUp.png'

import './style.scss'
class AdminNews extends Component {
  state = {
    news: [],
    inputValue: '',
    searchValue: '',
    loader: false,
    newsOnPage: 10,
    currentPage: 1,
    removing: false,
    ordering: '',
  }

  handleSetLoader = () => {
    const { loader } = this.state
    this.setState({ loader: !loader })
  }

  handlePageClick = e => {
    const { searchValue, newsOnPage } = this.state
    const { adminGetAllNews } = this.props
    let { next } = this.props.allAdminNews
    if (!next) next = ADMIN_GET_ALL_NEWS
    else next = changeOnHTTPS(next)

    next = next.split('/')
    next[next.length - 1] = `?number=${newsOnPage}&page=${e.selected + 1}&search=${searchValue}`
    next = next.join('/')

    this.setState({ currentPage: e.selected + 1 })
    adminGetAllNews(this.handleSetSuccesss, next)
  }

  handleMakeRequest = () => {
    const { ordering, newsOnPage } = this.state
    const { adminGetAllNews } = this.props
    let next = ADMIN_GET_ALL_NEWS

    next = next.split('/')
    next[next.length - 1] = `?number=${newsOnPage}&ordering=${ordering}`
    next = next.join('/')

    adminGetAllNews(this.handleSetSuccesss, next)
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
    const sortBy = ordering === 'title' ? '-title' : 'title'
    this.setState(
      {
        ordering: sortBy,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByStatus = () => {
    const { ordering } = this.state
    const sortBy = ordering === 'status' ? '-status' : 'status'
    this.setState(
      {
        ordering: sortBy,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSetFilterData = e => {
    const { adminGetAllNews } = this.props
    const { newsOnPage } = this.state
    const { value } = this._filter
    const enter = 13
    let { next } = this.props.allAdminNews

    if (!next) {
      next = ADMIN_GET_ALL_NEWS
    } else {
      next = changeOnHTTPS(next)
    }

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.setState({ searchValue: value })
      if (next) {
        next = next.split('/')
        next[next.length - 1] = `?number=${newsOnPage}&page=1&search=${value}`
        next = next.join('/')
      }
      adminGetAllNews(this.handleSetSuccesss, next)
    }
  }

  handleRefreshData = () => {
    const { adminGetAllNews } = this.props
    const { searchValue, currentPage, removing, news, newsOnPage } = this.state
    let { next } = this.props.allAdminNews

    if (!next) {
      next = ADMIN_GET_ALL_NEWS
    } else {
      next = changeOnHTTPS(next)
    }

    if (next) {
      next = next.split('/')
      let page = currentPage
      if (news.length === 1 && removing) {
        page -= 1
        this.setState({ currentPage: currentPage - 1 })
      }
      next[next.length - 1] = `?number=${newsOnPage}&page=${page}&search=${searchValue}`
      next = next.join('/')

      adminGetAllNews(this.handleSetSuccesss, next)
    }
  }

  handleRemoveNews = id => {
    const { adminRemoveNews } = this.props
    this.handleSetLoader()
    this.setState({ removing: true })
    adminRemoveNews(id, this.handleRefreshData, this.handleSetLoader)
  }

  handleSetSuccesss = news => {
    this.setState({ news, removing: false })
  }

  handleGetAllNews = () => {
    const { adminGetAllNews } = this.props
    const { newsOnPage } = this.state
    let next = ADMIN_GET_ALL_NEWS

    next = next.split('/')
    next[next.length - 1] = `?number=${newsOnPage}`
    next = next.join('/')
    adminGetAllNews(this.handleSetSuccesss, next)
  }

  componentDidMount() {
    this.handleGetAllNews()
    const previewNewsId = sessionStorage.getItem('previewNewsId')

    if (previewNewsId) {
      const { adminDeletePreviwNews } = this.props
      adminDeletePreviwNews(previewNewsId, () => {})
      sessionStorage.removeItem('previewNewsId')
    }
  }

  render() {
    const { inputValue, loader, newsOnPage, currentPage } = this.state
    const { ordering, news } = this.state
    const imgSortData = ordering === 'created_at' ? filterUp : SVG.filterDown
    const imgSortName = ordering === 'title' ? filterUp : SVG.filterDown
    const imgSortStatus = ordering === 'status' ? SVG.arrowUp : SVG.arrowDown

    const { count } = this.props.allAdminNews
    const number = Math.ceil(count / newsOnPage)

    const adminDateClassName = classnames('adminNews-table__data', {
      'table-filter-selected': ordering === 'created_at' || ordering === '-created_at',
    })
    const adminTitleClassName = classnames('adminNews-table__topic', {
      'table-filter-selected': ordering === 'title' || ordering === '-title',
    })
    const adminStatusClassName = classnames('adminNews-table__status', {
      'table-filter-selected': ordering === 'status' || ordering === '-status',
    })

    return (
      <Fragment>
        <div className="administrators admin-news">
          <div className="administrators-filters">
            <div className="admin-news__add" onClick={this.handleOpenPopupAdd}>
              <img src={SVG.plus} alt="create" title="Створити новину" />
              <NavLink to="news/create" className="admin-create__link">
                Створити Новину
              </NavLink>
            </div>
            <div className="administrators-search">
              <img
                src={SVG.searchIcon}
                alt="searct"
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

          <div className="table-wrap table-news">
            <table>
              <thead>
                <tr className="administrators-tr admin-news__tr">
                  <th className={adminDateClassName} onClick={this.handleSortByData}>
                    Дата створення
                    <img
                      src={imgSortData}
                      alt="sort"
                      title="Сортувати за датою"
                      className="admin-news__margin"
                    />
                  </th>
                  <th className={adminTitleClassName} onClick={this.handleSortByName}>
                    Тема Новини
                    <img
                      src={imgSortName}
                      alt="sort"
                      title="Сортувати за темою"
                      className="admin-news__margin"
                    />
                  </th>
                  <th className={adminStatusClassName} onClick={this.handleSortByStatus}>
                    Статус
                    <img
                      src={imgSortStatus}
                      alt="sort"
                      title="Сортувати за статусом"
                      className="admin-news__margin"
                    />
                  </th>
                  <th className="adminNews-table__space"></th>
                </tr>
              </thead>
              <tbody>
                {news.map(props => {
                  return <NewsBlock key={props.id} {...props} removeNews={this.handleRemoveNews} />
                })}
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
      </Fragment>
    )
  }
}
const mapStateToProps = state => {
  return {
    allAdminNews: state.allAdminNews,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminGetAllNews,
      adminRemoveNews,
      adminDeletePreviwNews,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AdminNews))

AdminNews.propTypes = {
  allAdminNews: PropTypes.object.isRequired,
  adminGetAllNews: PropTypes.func.isRequired,
  adminRemoveNews: PropTypes.func.isRequired,
}
