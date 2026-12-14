import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'

import Button from 'components/ui/@Button'

import { draftLogo } from 'assets/svg'

export default class Longread extends Component {
  render() {
    return (
      <div className="draft-empty">
        <div className="draft-logo">
          <img src={draftLogo} alt="" className="draft-img" />
        </div>
        <p className="draft-empty__text">У вас ще немає лонгрідів :(</p>

        <Button Component={NavLink} to="/" variant="contained" color="primary">
          На головну
        </Button>
      </div>
    )
  }
}
