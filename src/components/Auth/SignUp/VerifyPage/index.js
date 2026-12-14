import React, { Component } from 'react'
import { Redirect, NavLink } from 'react-router-dom'

import { logo } from 'assets/svg'

import './style.scss'

export default class Success extends Component {
  render() {
    const text = window.location.href.length

    if (text < 200) {
      return <Redirect push to="/" />
    }

    return (
      <div className="verify-bg">
        <img src={logo} alt="" className="verify-logo" />
        <div className="verify-block">
          <h2 className="verify-title">Реєстрація завершена</h2>
          <NavLink to="/sign-in" className="verify-btn">
            Перейти на сайт
          </NavLink>
        </div>
      </div>
    )
  }
}
