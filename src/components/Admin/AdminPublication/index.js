import React, { Component } from 'react'
import ReactPaginate from 'react-paginate'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { adminGetDataPublications } from 'api/adminPublications'
import { removeDraft } from 'api/draft-action'

import { ADMIN_DATA_PUBLICATION } from 'constans/links'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { AdminPost } from 'components/common'
import { Loader } from 'components/common'
import CreateCategory from './CreateCategory'
import RemoveCategory from './RemoveCategory'

import { TYPES } from 'constans'
import * as SVG from 'assets/svg'
import filterUp from 'assets/png/filterUp.png'

import './style.scss'

class AdminPublication extends Component {
  state = {
    hiddenDropDown: true,
    posts: [],
    categoryId: '',
    inputValue: '',
    searchValue: '',
    selectedValue: 'Всі типи',
    selectedIco: '',
    myStatus: '',
    selectedType: '',
    categoryOpen: false,
    statusOpen: false,
    selectedCategory: 'Категорії',
    selectedStatus: 'Статус',
    ordering: '',
    usersOnPage: 10,
    currentPage: 1,
    amount: 0,
    usedFilters: false,
    loader: false,
    categoryPopup: false,
    removePopup: false,
    dataForRemove: {},
    removedSuccessfull: false,
  }

  handleChangeSuccesfullRemoved = () => {
    this.setState({ removedSuccessfull: false })
  }

  handleSuccessfullRemoved = () => {
    this.setState({ removedSuccessfull: true }, () => this.handleOpenCategoryPopup())
  }

  handleSetDataToState = data => {
    this.handleOpenCategoryPopup()
    this.setState({ dataForRemove: data }, () => this.handleOpenRemovePopup())
  }

  handleOpenRemovePopup = () => {
    const { removePopup } = this.state
    this.setState({ removePopup: !removePopup })
  }

  handleOpenCategoryPopup = () => {
    const { categoryPopup } = this.state
    this.setState({ categoryPopup: !categoryPopup })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleRecoveryAll = () => {
    const { count } = this.props.adminDataPubl

    this.setState({
      selectedCategory: 'Категорії',
      categoryText: '',
      categoryId: '',
      selectedStatus: 'Статус',
      myStatus: '',
      selectedValue: 'Всі типи',
      ordering: '',
      amount: count,
      selectedIco: '',
      selectedType: '',
      usedFilters: false,
    })
    this.handleGetDataPublications()
  }

  handleSortByData = () => {
    const { ordering } = this.state
    const params = ordering === 'created_at' ? '-created_at' : 'created_at'
    this.setState(
      {
        ordering: params,
        usedFilters: true,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByAuthor = () => {
    const { ordering } = this.state
    const params = ordering === 'author__first_name' ? '-author__first_name' : 'author__first_name'
    this.setState(
      {
        ordering: params,
        usedFilters: true,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSortByName = () => {
    const { ordering } = this.state
    const params = ordering === 'title' ? '-title' : 'title'
    this.setState(
      {
        ordering: params,
        usedFilters: true,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSeltectFilter = () => {
    const { hiddenDropDown } = this.state
    this.setState({ hiddenDropDown: !hiddenDropDown }, () => {
      document.addEventListener('click', this.outsideClickListener)
    })
  }

  handleResetType = e => {
    e.stopPropagation()
    const { count } = this.props.adminDataPubl
    this.setState(
      {
        selectedValue: 'Всі типи',
        amount: count,
        selectedIco: '',
        selectedType: '',
        usedFilters: false,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSelectType = (type, count, title, ico) => {
    this.setState(
      {
        selectedValue: type,
        amount: count,
        selectedIco: ico,
        selectedType: title,
        usedFilters: true,
      },
      () => this.handleMakeRequest()
    )
  }

  handleOpenCategoryDropdown = () => {
    const { categoryOpen } = this.state
    this.setState({ categoryOpen: !categoryOpen }, () => {
      document.addEventListener('click', this.outsideClickListener)
    })
  }

  handleOpenStatusDropdown = () => {
    const { statusOpen } = this.state
    this.setState({ statusOpen: !statusOpen }, () => {
      document.addEventListener('click', this.outsideClickListener)
    })
  }

  handleSelectCategory = props => {
    const { category, amount, id } = props
    let categoryText = `${category} (${amount})`
    let categoryDefault = true

    if (category === 'Всі') categoryText = category
    if (amount === '') categoryDefault = false

    this.setState(
      {
        selectedCategory: categoryText,
        categoryId: id,
        usedFilters: categoryDefault,
      },
      () => this.handleMakeRequest()
    )
  }

  handleSelectStatus = (text, count, title) => {
    this.setState(
      {
        selectedStatus: `${text} ${count}`,
        myStatus: title,
        usedFilters: true,
      },
      () => this.handleMakeRequest()
    )
  }

  handleResetStatus = () => {
    const { selectedStatus, statusOpen } = this.state
    if (selectedStatus !== 'Статус' && statusOpen) {
      this.setState(
        {
          selectedStatus: 'Статус',
          myStatus: '',
          usedFilters: false,
        },
        () => this.handleMakeRequest()
      )
    }
  }

  handlePageClick = e => {
    const { searchValue, selectedType, ordering, categoryId, myStatus, usersOnPage } = this.state
    const { adminGetDataPublications } = this.props
    let { next } = this.props.adminDataPubl
    if (!next) next = ADMIN_DATA_PUBLICATION
    else next = changeOnHTTPS(next)

    this.setState({ currentPage: e.selected + 1 })

    next = next.split('/')
    next[next.length - 1] = `?number=${usersOnPage}&page=${
      e.selected + 1
    }&search=${searchValue}&type=${selectedType}&ordering=${ordering}&category=${categoryId}&status=${myStatus}`
    next = next.join('/')
    this.handleSetLoaderToTrue()
    adminGetDataPublications(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleMakeRequest = () => {
    const { adminGetDataPublications } = this.props
    const { selectedType, searchValue, ordering, categoryId, myStatus, usersOnPage } = this.state
    let { next } = this.props.adminDataPubl

    if (!next) next = ADMIN_DATA_PUBLICATION
    else next = changeOnHTTPS(next)

    if (next) {
      next = next.split('/')
      next[
        next.length - 1
      ] = `?number=${usersOnPage}&search=${searchValue}&type=${selectedType}&ordering=${ordering}&category=${categoryId}&status=${myStatus}`
      next = next.join('/')
    }
    this.handleSetLoaderToTrue()
    adminGetDataPublications(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  handleSetFilterData = e => {
    const { adminGetDataPublications } = this.props
    const { selectedType, ordering, categoryId, myStatus, usersOnPage } = this.state
    const { value } = this._filter
    const enter = 13
    let { next } = this.props.adminDataPubl

    if (!next) next = ADMIN_DATA_PUBLICATION
    else next = changeOnHTTPS(next)

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      this.setState({ searchValue: value, usedFilters: value.length > 0 ? true : false })
      if (next) {
        next = next.split('/')
        next[
          next.length - 1
        ] = `?number=${usersOnPage}&search=${value}&type=${selectedType}&ordering=${ordering}&category=${categoryId}&status=${myStatus}`
        next = next.join('/')
      }

      this.handleSetLoaderToTrue()
      adminGetDataPublications(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
    }
  }

  outsideClickListener = () => {
    this.setState(
      {
        hiddenDropDown: true,
        categoryOpen: false,
        statusOpen: false,
      },
      () => {
        document.removeEventListener('click', this.outsideClickListener)
      }
    )
  }

  handleSetSuccesss = (posts, count) => {
    this.setState({ posts, amount: count })
  }

  handleGetDataPublications = () => {
    const { adminGetDataPublications } = this.props
    const { usersOnPage } = this.state
    let next = ADMIN_DATA_PUBLICATION

    next = next.split('/')
    next[next.length - 1] = `?number=${usersOnPage}`
    next = next.join('/')

    this.handleSetLoaderToTrue()
    adminGetDataPublications(this.handleSetSuccesss, this.handleSetLoaderToFalse, next)
  }

  componentDidMount() {
    const previewId = sessionStorage.getItem('previewId')

    this.handleGetDataPublications()

    if (previewId) {
      const { removeDraft } = this.props
      removeDraft(previewId, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
      sessionStorage.removeItem('previewId')
    }
  }

  render() {
    const {
      inputValue,
      selectedIco,
      selectedCategory,
      statusOpen,
      selectedStatus,
      usersOnPage,
      currentPage,
    } = this.state
    const {
      amount,
      posts,
      myStatus,
      loader,
      usedFilters,
      categoryPopup,
      removePopup,
      dataForRemove,
    } = this.state
    const { categoryOpen, hiddenDropDown, selectedValue, removedSuccessfull, ordering } = this.state
    const { count, categories_summary, status_summary, type_summary } = this.props.adminDataPubl

    const dropClass = classnames('admin-hidden__menu', { 'display-none': hiddenDropDown })
    const adminPublCategoryClass = classnames('adminPubl-category__dropDown', {
      'display-none': !categoryOpen,
    })
    const adminPublStatus = classnames('adminPubl-status__dropDown', {
      'display-none': !statusOpen,
    })
    const adminDateClassName = classnames('admin-tableHead__title', {
      'table-filter-selected': ordering === 'created_at' || ordering === '-created_at',
    })
    const adminAuthorClassName = classnames('admin-tableHead__title', {
      'table-filter-selected':
        ordering === 'author__first_name' || ordering === '-author__first_name',
    })
    const adminTitleClassName = classnames('admin-tableHead__title', {
      'table-filter-selected': ordering === 'title' || ordering === '-title',
    })

    const dynamicArrowData = ordering === 'created_at' ? filterUp : SVG.filterDown
    const dynamicArrowAuthor = ordering === 'author__first_name' ? filterUp : SVG.filterDown
    const dynamicArrowName = ordering === 'title' ? filterUp : SVG.filterDown
    const categoryArrow = categoryOpen ? SVG.arrowUp : SVG.arrowDown
    const statusIco = statusOpen ? SVG.reset : SVG.arrowDown
    const number = Math.ceil(count / usersOnPage)
    const styles = !usedFilters
      ? { opacity: 0.1, pointerEvents: 'none' }
      : { opacity: 1, pointerEvents: 'auto' }

    return (
      <div className="adminPublications">
        <div className="adminPublications-filters">
          <div className="administrators-filters__left">
            <div className="admin-user__dropdown" onClick={this.handleSeltectFilter}>
              <div className="adminPublications-filter" ref={node => (this._selected = node)}>
                <div className="adminPublications-filter__left">
                  <img ref={node => (this._ico = node)} src={selectedIco} alt="" />
                  <span ref={node => (this._span = node)}>
                    {selectedValue} ({amount})
                  </span>
                </div>
                {selectedValue !== 'Всі типи' ? (
                  <img
                    src={SVG.reset}
                    ref={node => (this._img = node)}
                    className="div-dropdown"
                    alt=""
                    title="Скинути"
                    onClick={this.handleResetType}
                  />
                ) : null}
              </div>

              <ul className={dropClass}>
                {type_summary
                  ? type_summary.map((props, index) => {
                      const { title, count } = props

                      const text = TYPES[title].title || ''

                      const typeIcon = TYPES[title].icon || ''

                      return (
                        <li
                          key={index}
                          className="admin-hidden__item"
                          onClick={() => this.handleSelectType(text, count, title, typeIcon)}
                        >
                          <div
                            className="admin-publication__icon"
                            style={{
                              WebkitMaskImage: `url(${typeIcon})`,
                              background: selectedValue === text ? '#0e64d6' : '#354052',
                            }}
                          ></div>
                          <span
                            style={{
                              color: selectedValue === text ? '#0e64d6' : '#354052',
                              fontWeight: selectedValue === text ? '600' : 'normal',
                            }}
                          >
                            {text} ({count})
                          </span>
                        </li>
                      )
                    })
                  : null}
              </ul>
            </div>

            <div className="adminPublications-create" onClick={this.handleOpenCategoryPopup}>
              <img src={SVG.createCategory} alt="" />
              <span>Категорії</span>
            </div>

            <div
              className="adminPublications-create adminPublications-recovery"
              style={styles}
              onClick={this.handleRecoveryAll}
            >
              <span>Скинути все</span>
            </div>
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

        <div className="table-wrap">
          <div className="own-table">
            <div className="own-thead">
              <div className="administrators-tr adminPublications-tr">
                <div className="adminPublications-space"></div>
                <div className="adminPublications-table__data" onClick={this.handleSortByData}>
                  <div className={adminDateClassName}>
                    Дата
                    <img src={dynamicArrowData} alt="" className="admin-news__margin" />
                  </div>
                </div>
                <div className="adminPublications-table__author" onClick={this.handleSortByAuthor}>
                  <div className={adminAuthorClassName}>
                    Автор
                    <img src={dynamicArrowAuthor} alt="" className="admin-news__margin" />
                  </div>
                </div>
                <div className="adminPublications-table__topic" onClick={this.handleSortByName}>
                  <div className={adminTitleClassName}>
                    Назва
                    <img src={dynamicArrowName} alt="" className="admin-news__margin" />
                  </div>
                </div>
                <div
                  className="adminPublications-table__category"
                  onClick={this.handleSortByStatus}
                >
                  <div className="admin-publ__category" onClick={this.handleOpenCategoryDropdown}>
                    <div className="admin-publ__selected" ref={node => (this._category = node)}>
                      <span ref={node => (this._catSpan = node)}>{selectedCategory}</span>
                      <img src={categoryArrow} alt="" ref={node => (this._catIco = node)} />
                    </div>
                    <ul className={adminPublCategoryClass}>
                      <li
                        className="adminPubl-item"
                        onClick={() =>
                          this.handleSelectCategory({ category: 'Категорії', amount: '', id: '' })
                        }
                      >
                        Всі
                      </li>
                      {categories_summary
                        ? categories_summary.map(props => {
                            return (
                              <li
                                key={props.id}
                                className="adminPubl-item"
                                onClick={() => this.handleSelectCategory(props)}
                              >
                                {props.category} ({props.amount})
                              </li>
                            )
                          })
                        : null}
                    </ul>
                  </div>
                </div>
                <div className="adminPublications-table__status" onClick={this.handleSortByStatus}>
                  <div className="admin-publ__status" onClick={this.handleOpenStatusDropdown}>
                    <div
                      className="admin-status__selected"
                      ref={node => (this._statusBlock = node)}
                    >
                      <span ref={node => (this._statusSpan = node)}>{selectedStatus}</span>
                      <img
                        onClick={this.handleResetStatus}
                        src={statusIco}
                        alt=""
                        className="admin-news__margin"
                        ref={node => (this._statusIco = node)}
                      />
                    </div>
                    <ul className={adminPublStatus}>
                      {status_summary
                        ? status_summary.map((props, index) => {
                            const { title, count } = props
                            let text = ''
                            if (title === 'new') text = 'Нові'
                            else if (title === 'in_progress') text = 'В процесі'
                            else if (title === 'pause') text = 'Пауза'
                            else if (title === 'published') text = 'Опубліковані'
                            else if (title === 'cancel') text = 'Відхилені'
                            return (
                              <li
                                key={index}
                                className="adminPubl-item"
                                style={{ color: myStatus === title ? '#0e64d6' : '#354052' }}
                                onClick={() => this.handleSelectStatus(text, count, title)}
                              >
                                {text} ({count})
                              </li>
                            )
                          })
                        : null}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="own-tbody">
              {posts.map(props => (
                <AdminPost key={props.id} {...props} />
              ))}
            </div>
          </div>
        </div>

        <div className="admin-pagination publication-pagination">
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
              initialPage={currentPage - 1}
              onPageChange={this.handlePageClick}
              containerClassName={'admin-pagination__list'}
              subContainerClassName={'pages pagination'}
              activeClassName={'pagination-active'}
            />
          ) : null}
        </div>

        {loader ? <Loader /> : null}
        <CreateCategory
          open={categoryPopup}
          successfull={removedSuccessfull}
          dataForRemove={dataForRemove}
          changeStatus={this.handleChangeSuccesfullRemoved}
          setDataToState={this.handleSetDataToState}
          onCloseModal={this.handleOpenCategoryPopup}
        />

        <RemoveCategory
          dataForRemove={dataForRemove}
          open={removePopup}
          removed={this.handleSuccessfullRemoved}
          onCloseModal={this.handleOpenRemovePopup}
        />
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminDataPubl: state.adminDataPubl,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminGetDataPublications,
      removeDraft,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AdminPublication))

AdminPublication.propTypes = {
  adminGetDataPublications: PropTypes.func.isRequired,
  adminDataPubl: PropTypes.object.isRequired,
}
