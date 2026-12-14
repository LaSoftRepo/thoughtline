import React, { Component } from 'react'
import classnames from 'classnames'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { convertData } from 'components/common/Functions/functions'

import { more, clear } from 'assets/svg'

import './style.scss'

class PollBlock extends Component {
  state = {
    open: false,
  }

  handleOpenuDropdownMenu = e => {
    e.stopPropagation()
    const { open } = this.state
    this.setState({ open: !open }, () => {
      document.addEventListener('click', this.handleCloseDropdownMenu)
    })
  }

  handleEditPoll = () => {
    const { openEditPopup, id } = this.props
    openEditPopup(id)
  }

  handleCloseDropdownMenu = () => {
    this.setState({ open: false }, () => {
      document.removeEventListener('click', this.handleCloseDropdownMenu)
    })
  }

  handleGetInfo = () => {
    const { getPollInfo, id } = this.props
    getPollInfo(id)
  }

  render() {
    const { open } = this.state
    const { id, created_at, question, period, is_active, archivePoll } = this.props
    let newSatus = ''
    if (is_active) newSatus = 'На сайті'
    else newSatus = 'Архів'

    const popup = classnames('admin-discusion__popup', { 'display-none': !open })

    return (
      <tr className="adminDiscusion-row adminPoll-row" onClick={this.handleGetInfo}>
        <td data-label="Дата створення" className="adminPoll-table__data">
          {convertData(created_at)}
        </td>
        <td data-label="Тема новини" className="adminPoll-table__topic">
          {question}
        </td>

        <td className="adminPoll-table__period">
          {period
            ? `Залишилося ${period.count} днів до ${period.ended_at
                .split('-')
                .reverse()
                .join('-')
                .replace(/-/g, '.')}`
            : '-'}
        </td>
        <td data-label="Статус" className="adminDiscusion-table__status">
          {newSatus}
        </td>
        <td
          data-label=""
          className="adminDiscusion-table__space adminDiscusion-space__absolute"
          onClick={this.handleOpenuDropdownMenu}
        >
          <img
            src={more}
            alt=""
            ref={node => (this._open = node)}
            className="adminDiscusion-show__more"
          />
          <ul className={popup} ref={node => (this._delete = node)}>
            <li className="adminDiscusion-popup__item" onClick={this.handleEditPoll}>
              Редагувати
            </li>
            <li
              className="adminDiscusion-popup__item adminDiscusion-archive"
              onClick={() => archivePoll(is_active, id)}
            >
              В архів
              <img src={clear} alt="" />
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

export default withRouter(connect(mapStateToProps, null)(PollBlock))

PollBlock.propTypes = {
  adminList: PropTypes.object.isRequired,
  adminAuth: PropTypes.object.isRequired,
  id: PropTypes.number.isRequired,
  openEditPopup: PropTypes.func.isRequired,
  getPollInfo: PropTypes.func.isRequired,
  archivePoll: PropTypes.func.isRequired,
  created_at: PropTypes.string.isRequired,
  question: PropTypes.string.isRequired,
  is_active: PropTypes.bool.isRequired,
}
