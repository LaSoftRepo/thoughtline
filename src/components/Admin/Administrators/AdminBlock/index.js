import React, { Component } from 'react'
import classnames from 'classnames'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { more } from 'assets/svg'

import './style.scss'

class AdminBlock extends Component {
  state = {
    open: false,
  }

  handleClickOnShow = () => {
    const { open } = this.state
    this.setState({ open: !open }, () => {
      document.addEventListener('click', this.handleCloseShowOptions)
    })
  }

  handleRemoveAdmin = () => {
    const { id, removeSomeone, refresh } = this.props
    removeSomeone(id, refresh)
  }

  handleBlockAdmin = () => {
    const { blockSomeone, status, id, refresh } = this.props
    const action = status === 'blocked' ? 'unblock' : 'block'
    blockSomeone(id, action, refresh)
  }

  handleOpenPopup = () => {
    const { openPopupMessage, id } = this.props
    openPopupMessage(id)
  }

  handleCloseShowOptions = () => {
    this.setState({ open: false }, () => {
      document.removeEventListener('click', this.handleCloseShowOptions)
    })
  }

  render() {
    const { open } = this.state
    const { is_superuser } = this.props.adminAuth
    const { email, first_name, last_name, id, status, addOneUserToList } = this.props

    let newSatus = ''
    const { path } = this.props.match

    if (status === 'active') newSatus = 'Активний'
    else if (status === 'waiting') newSatus = 'Очікується'
    else if (status === 'blocked') newSatus = 'Заблоковано'

    const popup = classnames('administrators-popup', { 'display-none': !open })
    return (
      <tr>
        <td data-label="Вибрати">
          <label className="admin-select__all">
            <input
              type="checkbox"
              ref={`admin-${id}`}
              className="select-block admin-remove__block"
              onChange={() => addOneUserToList(id)}
            />
            <span className="checkmark" />
          </label>
        </td>
        <td data-label="Ім'я" className="admin-one__name">
          {first_name}
        </td>
        <td data-label="Прізвище" className="admin-one__lastname">
          {last_name}
        </td>
        <td data-label="Email" className="admin-one__mail">
          {email}
        </td>
        <td data-label="Статус" className="administrators-status__block">
          <span className="administrator-status__text">{newSatus}</span>
          <div className="admim-status__absolute" onClick={this.handleClickOnShow}>
            <img
              src={more}
              alt="more"
              title="Показати більше"
              ref={node => (this._open = node)}
              className="administrators-show__more"
            />
            <ul className={popup} ref={node => (this._menu = node)}>
              {path === '/admin' ? (
                <li className="administrators-popup__item" onClick={this.handleOpenPopup}>
                  Повідомлення
                </li>
              ) : null}
              <li className="administrators-popup__item" onClick={this.handleBlockAdmin}>
                {status === 'blocked' ? 'Розблокувати' : 'Заблокувати'}
              </li>
              {is_superuser ? (
                <li
                  className="administrators-popup__item administrators-item__delete"
                  onClick={this.handleRemoveAdmin}
                >
                  Видалити
                </li>
              ) : null}
            </ul>
          </div>
        </td>
      </tr>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminAuth: state.adminAuth,
  }
}
export default withRouter(connect(mapStateToProps, null)(AdminBlock))

AdminBlock.propTypes = {
  adminAuth: PropTypes.object.isRequired,
  email: PropTypes.string.isRequired,
  first_name: PropTypes.string.isRequired,
  last_name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  status: PropTypes.string.isRequired,
  addOneUserToList: PropTypes.func.isRequired,
  removeSomeone: PropTypes.func.isRequired,
  refresh: PropTypes.func.isRequired,
  blockSomeone: PropTypes.func.isRequired,
}
