import React, { Component } from 'react'
import auth0 from 'auth0-js'
import { Redirect, NavLink } from 'react-router-dom'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import Checkbox from 'components/ui/@Checkbox'
import Button from 'components/ui/@Button'
import { UniversalInput } from 'components/common'
import Success from './Success'

import { getDataFromSocials } from 'api/authorization'
import { showSnackBar } from 'api/snackbar'

import { logo, facebook, google } from 'assets/svg'

import './style.scss'

class SignUp extends Component {
  constructor(props) {
    super(props)

    this.auth0 = new auth0.WebAuth({
      domain: process.env.REACT_APP_DOMAIN,
      clientID: process.env.REACT_APP_CLIENT_ID,
      responseType: 'id_token',
      redirectUri: `${process.env.REACT_APP_REDIRECT_URL}/sign-up`,
      scope: 'openid profile email ',
    })

    this.state = {
      show: false,
      success: false,
      name: '',
      lastName: '',
      mail: '',
      password: '',
      checked: false,
    }
  }

  handleChangeCheckbox = () => {
    const { checked } = this.state
    this.setState({ checked: !checked })
  }

  handleCheckValidation = () => {
    let success = false
    let name = this._firstName
    let lastname = this._lastName
    let mail = this._mail
    let password = this._password

    if (name.value.length === 0) {
      name = false
      this.setState({ name: 'Заповніть будь ласка це поле' })
    } else if (!name.validity.valid) {
      name = false
      this.setState({ name: 'Тільки літери (від 2 до 30 літер)' })
    } else {
      name = true
      this.setState({ name: '' })
    }

    if (lastname.value.length === 0) {
      lastname = false
      this.setState({ lastName: 'Заповніть будь ласка це поле' })
    } else if (!lastname.validity.valid) {
      lastname = false
      this.setState({ lastName: 'Тільки літери (від 2 до 30 літер)' })
    } else {
      lastname = true
      this.setState({ lastName: '' })
    }

    if (mail.value.length === 0) {
      mail = false
      this.setState({ mail: 'Заповніть будь ласка це поле' })
    } else if (!mail.validity.valid) {
      mail = false
      this.setState({ mail: 'Введіть валідну адресу' })
    } else {
      mail = true
      this.setState({ mail: '' })
    }

    if (password.value.length === 0) {
      password = false
      this.setState({ password: 'Заповніть будь ласка це поле' })
    } else if (!password.validity.valid) {
      password = false
      this.setState({ password: 'Пароль має містити від 8 до 16 знаків(лише літери та цифри)' })
    } else {
      password = true
      this.setState({ password: '' })
    }

    if (name && lastname && mail && password) {
      success = true

      this.setState({
        name: '',
        lastName: '',
        mail: '',
        password: '',
      })
    }

    return success
  }

  handleSuccessModal = () => {
    const { success } = this.state
    this.setState({ success: !success })
  }

  handleSetMarkFromLocalStorage = id => {
    const data = localStorage.getItem('unAuthorizedData')
    if (data) {
      const { setUnauthorizePublication } = this.props
      const parsedData = JSON.parse(data)
      parsedData.forEach(item => {
        item.user = id
        setUnauthorizePublication(item)
      })
      localStorage.removeItem('unAuthorizedData')
    }
  }

  handleSubmit = () => {
    const read = this.state.checked

    if (this.handleCheckValidation() && !read) {
      this.props.showSnackBar({
        open: true,
        message: 'Будь ласка, погодьтесь з правилами ThoughtLine',
        type: 'error',
      })
    } else if (this.handleCheckValidation() && read) {
      const mail = this._mail.value.split('@')

      this.auth0.signup(
        {
          connection: process.env.REACT_APP_CONNECTION,
          email: this._mail.value,
          password: this._password.value,
          username: `${mail[0]}${mail[1].split('.')[0]}`,
          given_name: this._firstName.value,
          family_name: this._lastName.value,
          name: `${this._firstName.value} ${this._lastName.value}`,
        },
        err => {
          if (err) {
            this.setState({ mail: 'Такий email вже зареєстровано' })

            return ''
          }
          this.handleSuccessModal()
          return ''
        }
      )
    }
  }

  handleLoginWithFacebook = () => {
    this.auth0.authorize({
      connection: 'facebook',
      audience: process.env.REACT_APP_AUDIENCE,
    })
  }

  handleLoginWithGoogle = () => {
    this.auth0.authorize({
      connection: 'google-oauth2',
      audience: process.env.REACT_APP_AUDIENCE,
    })
  }

  handleShowPassword = () => {
    this.setState({
      show: !this.state.show,
    })
  }

  render() {
    const data = window.location.hash.split('&')[0].split('=')[1]
    const { show, success, checked } = this.state
    const { name, lastName, mail, password } = this.state
    const { getDataFromSocials } = this.props

    if (data) {
      getDataFromSocials(data, this.handleSetMarkFromLocalStorage)
      return <Redirect push to="/" />
    }

    return (
      <>
        <div className="auth-wrapper">
          <NavLink to="/">
            <img className="logo" src={logo} alt="" />
          </NavLink>
          <div className="auth-block">
            <h2 className="auth-title">Реєстрація</h2>
            <div>
              <UniversalInput
                text="Ім'я"
                type="text"
                id="signUp-name"
                errorMesage={name}
                refs={node => (this._firstName = node)}
                pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,30}"
              />

              <UniversalInput
                text="Прізвище"
                type="text"
                id="signUp-lastname"
                errorMesage={lastName}
                refs={node => (this._lastName = node)}
                pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,30}"
              />

              <UniversalInput
                text="Email"
                type="text"
                id="signUp-mail"
                errorMesage={mail}
                refs={node => (this._mail = node)}
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
              />

              <UniversalInput
                text="Пароль"
                type={show ? 'text' : 'password'}
                show={show}
                src={true}
                id="signUp-password"
                showPassword={this.handleShowPassword}
                errorMesage={password}
                refs={node => (this._password = node)}
                pattern="[A-Za-z0-9]{8,16}"
              />

              <div className="sign-form__block">
                <Checkbox color="primary" checked={checked} onChange={this.handleChangeCheckbox} />

                <p className="agree-with-rulles signUp-rulles">
                  Я погоджуюсь з
                  <NavLink to="/privacy" target="_black" className="link-without-background">
                    Правилами використання ThoughtLine
                  </NavLink>
                </p>
              </div>

              <div className="auth-btn-wrapper">
                <Button variant="contained" color="primary" onClick={this.handleSubmit} fullWidth>
                  Зареєструватись
                </Button>
              </div>

              <p className="other-way">Зареєструватись через</p>

              <div className="socials">
                <img
                  className="facebook"
                  src={facebook}
                  alt="facebook"
                  title="facebook"
                  onClick={this.handleLoginWithFacebook}
                />
                <img
                  src={google}
                  className="user-google-login"
                  alt="google"
                  title="google"
                  onClick={this.handleLoginWithGoogle}
                />
              </div>

              <p className="other-way">
                Вже маєте аккаунт?{' '}
                <NavLink to="/sign-in" className="way-to-login">
                  Залогінитись
                </NavLink>
              </p>
            </div>
          </div>
        </div>

        <Success mail={this._mail} open={success} onCloseModal={this.handleSuccessModal} />
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getDataFromSocials,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(SignUp))
