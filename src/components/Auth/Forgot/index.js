import React from 'react'
import { NavLink } from 'react-router-dom'
import auth0 from 'auth0-js'
import classNames from 'classnames'

import { UniversalInput } from 'components/common'
import Button from 'components/ui/@Button'

import { logo } from 'assets/svg'

import './style.scss'

export default class Forgot extends React.Component {
  constructor() {
    super()
    this.state = {
      status: false,
      btnText: {
        success: 'Відправити ще раз',
        fail: 'Відновити пароль',
        errorMessage: false,
      },
    }
    this.auth0 = new auth0.WebAuth({
      domain: process.env.REACT_APP_DOMAIN,
      clientID: process.env.REACT_APP_CLIENT_ID,
      redirectUri: process.env.REACT_APP_REDIRECT_URL,
      responseType: 'token id_token',
      scope: 'openid',
    })
  }

  handleChangePassword = () => {
    const validity = this._mail.validity
    let right = false

    if (validity.valid && this._mail.value.length !== 0) {
      this.setState({ errorMessage: '' })
      right = true
      this.setState({ status: true })
    } else {
      this.setState({ errorMessage: 'Введіть валідну адресу' })
      right = false
      this.setState({ status: false })
    }

    if (right) {
      this.auth0.changePassword(
        {
          connection: process.env.REACT_APP_CONNECTION,
          email: this._mail.value,
        },
        function (err, resp) {
          if (err) {
            return err
          } else {
            return resp
          }
        }
      )
    }
  }

  render() {
    const { status, btnText, errorMessage } = this.state
    const title = classNames('forgot-titile ', { none: status })
    const text = classNames('hidden-text', { visibility: status })
    const btn = classNames('forgot-btn-wrapper', { 'auth-btn-wrapper': status })

    return (
      <div className="auth-wrapper forgot-wrapper">
        <NavLink to="/">
          <img className="logo" src={logo} alt="" />
        </NavLink>
        <div className="auth-block">
          <h2 className="auth-title">Відновити пароль</h2>

          <p className={title}>
            Буль ласка, вкажіть ваш Email і ми відправимо вам лист з посиланням на зміну пароля
          </p>

          <div>
            <UniversalInput
              text="Email"
              type="text"
              id="forgot-email"
              refs={node => (this._mail = node)}
              errorMesage={errorMessage}
              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
            />

            <div className={text}>
              Ми відправили вам посилання на зміну пароля. Перевірте, будь ласка, пошту
            </div>

            <div className={btn}>
              <Button
                variant={status ? 'outlined' : 'contained'}
                color="primary"
                onClick={this.handleChangePassword}
              >
                {status ? btnText.success : btnText.fail}
              </Button>
            </div>

            <div className="back-wrapper">
              <Button component={NavLink} to="sign-in" color="primary">
                Назад
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
