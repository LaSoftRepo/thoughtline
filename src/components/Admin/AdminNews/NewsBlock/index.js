import React, { Component } from 'react'
import classnames from 'classnames'
import { connect } from 'react-redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { convertData } from 'components/common/Functions/functions'

import { more } from 'assets/svg'

import './style.scss'

class AdminBlock extends Component {
  state = {
    open: false,
  }

  handleOpenDropdownMenu = e => {
    e.stopPropagation()
    const { open } = this.state
    this.setState({ open: !open }, () => {
      document.addEventListener('click', this.handleCloseDropdownMenu)
    })
  }

  handleRemoveNews = () => {
    const { removeNews, id } = this.props
    removeNews(id)
  }

  handleCloseDropdownMenu = () => {
    this.setState({ open: false }, () => {
      document.removeEventListener('click', this.handleCloseDropdownMenu)
    })
  }

  handleSelect = e => {
    e.stopPropagation()
  }

  render() {
    const { open } = this.state
    const { id, created_at, title, status } = this.props
    let newSatus = ''
    if (status === 'draft') newSatus = 'Чернетка'
    else if (status === 'published') newSatus = 'На сайті'

    const popup = classnames('admin-news__popup ', { 'display-none': !open })

    return (
      <tr className="adminNews-row" onSelect={this.handleSelect}>
        <td data-label="Дата створення" className="adminNews-table__data adminNews-row__period">
          {convertData(created_at)}
        </td>
        <td data-label="Тема новини" className="adminNews-table__topic adminNews-row__title">
          {title}
        </td>
        <td data-label="Статус" className="adminNews-table__status adminNews-row__status">
          {newSatus}
        </td>
        <td
          data-label=""
          className="adminNews-table__space admin-space__absolute"
          onClick={this.handleOpenDropdownMenu}
        >
          <img
            src={more}
            alt="show more"
            title="Відкрити"
            ref={node => (this._open = node)}
            className="administrators-show__more"
          />
          <ul className={popup} ref={node => (this._delete = node)}>
            <li className="administrators-popup__item">
              <NavLink to={`/admin/news/edit/${id}`}>Редагувати</NavLink>
            </li>
            <li className="administrators-popup__item" onClick={this.handleRemoveNews}>
              Видалити
            </li>
          </ul>
        </td>
      </tr>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminList: state.allAdmins,
    adminAuth: state.adminAuth,
  }
}

export default withRouter(connect(mapStateToProps, null)(AdminBlock))

AdminBlock.propTypes = {
  adminList: PropTypes.object.isRequired,
  adminAuth: PropTypes.object.isRequired,
  removeNews: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  created_at: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
}
