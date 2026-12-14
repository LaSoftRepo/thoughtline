import React, { Component } from 'react'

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
        <p className="myWork-empty__text">На жаль, у вас ще немає тестів :(</p>

        <div className="center-btn-wrapper">
          <Button onClick={redirect} variant="contained" color="primary">
            Створити тест
          </Button>
        </div>
      </div>
    )
  }
}
