import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'

import { workshopLogo } from 'assets/svg'

import { ReturnBack } from 'components/common'

import './style.scss'

export default class Setting extends Component {
  render() {
    return (
      <div className="workshop">
        <div>
          <ReturnBack title="Майстерня" />
        </div>

        <div className="workshop-logo">
          <img src={workshopLogo} alt="" className="workshop-img" />
        </div>
        <p className="workshop-text">Що б ви хотіли створити?</p>
        <div className="workshop-btns">
          <NavLink to="/workshop/publication" className="workshop-btn">
            Публікацію
          </NavLink>
          <NavLink to="/workshop/longread" className="workshop-btn workshop-btn__noActive">
            Лонгрід
          </NavLink>
          <NavLink to="/workshop/test" className="workshop-btn workshop-btn__noActive">
            Тест
          </NavLink>
        </div>
      </div>
    )
  }
}
