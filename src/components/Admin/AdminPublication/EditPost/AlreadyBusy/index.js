import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { edit } from 'assets/svg'

import './style.scss'

export default function alreadyBusy(props) {
  const { first_name, last_name } = props.editor
  return (
    <div className="adminBusy-block">
      <p className="adminBusy-text">В даний момент над цим запитом працює інший Адміністратор</p>

      <div className="adminBusy-wrapper">
        <img src={edit} alt="" />
        <span className="adminBusy-span">
          {first_name} {last_name}
        </span>
      </div>

      <NavLink className="adminBusy-btnBack" to={`/admin/publication`}>
        Назад до списку
      </NavLink>
    </div>
  )
}

alreadyBusy.propTypes = {
  editor: PropTypes.object.isRequired,
}
