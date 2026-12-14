import React, { Component } from 'react'
import classnames from 'classnames'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { convertData } from 'components/common/Functions/functions'
import { adminArchiveDiscusion } from 'api/admin-discusion'

import * as SVG from 'assets/svg'

import './style.scss'

class DiscusionBlock extends Component {
  state = {
    open: false,
  }

  handleArchive = () => {
    const { id, adminArchiveDiscusion, reload, is_active } = this.props
    adminArchiveDiscusion(id, is_active, reload)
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
    const { id, created_at, topic, is_active } = this.props
    const newSatus = is_active ? 'На сайті' : 'Архів'

    const popup = classnames('admin-discusion__popup', { 'display-none': !open })

    return (
      <tr className="adminDiscusion-row" onClick={this.handleRedirect} onSelect={this.handleSelect}>
        <td
          data-label="Дата створення"
          className="adminDiscusion-table__data adminDiscusion-row__data"
        >
          {convertData(created_at)}
        </td>
        <td
          data-label="Тема новини"
          className="adminDiscusion-table__topic adminDiscusion-row__topic"
        >
          {topic}
        </td>
        <td data-label="Статус" className="adminDiscusion-table__status">
          {newSatus}
        </td>
        <td
          data-label=""
          className="adminDiscusion-table__space adminDiscusion-space__absolute"
          onClick={this.handleOpenDropdownMenu}
        >
          <img
            src={SVG.more}
            alt="show more"
            title="show more"
            ref={node => (this._open = node)}
            className="adminDiscusion-show__more"
          />
          <ul className={popup} ref={node => (this._delete = node)}>
            <li className="adminDiscusion-popup__item">
              <NavLink to={`/admin/discussion/edit/${id}`}>Редагувати</NavLink>
            </li>
            <li
              className="adminDiscusion-popup__item adminDiscusion-archive"
              onClick={this.handleArchive}
            >
              {is_active ? 'В архів' : 'Розархівувати'}
              <img src={SVG.clear} alt="clear" title="clear" />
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
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminArchiveDiscusion,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(DiscusionBlock))

DiscusionBlock.propTypes = {
  adminList: PropTypes.object.isRequired,
  adminArchiveDiscusion: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  created_at: PropTypes.string.isRequired,
  topic: PropTypes.string.isRequired,
  is_active: PropTypes.bool.isRequired,
}
