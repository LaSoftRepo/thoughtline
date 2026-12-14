import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Button from 'components/ui/@Button'

import { myWorkLogo } from 'assets/svg'

export default class Longreads extends Component {
  render() {
    const { redirect } = this.props
    return (
      <div className="myWork-empty">
        <div className="myWork-logo">
          <img src={myWorkLogo} alt="" className="myWork-img" />
        </div>
        <p className="myWork-empty__text">На жаль, у вас ще немає лонгрідів :(</p>

        <div className="center-btn-wrapper">
          <Button onClick={redirect} variant="contained" color="primary">
            Написати лонгрід
          </Button>
        </div>
      </div>
    )
  }
}

Longreads.propTypes = {
  redirect: PropTypes.func.isRequired,
}
