import React, { Component, Fragment } from 'react'
import auth0 from 'auth0-js'
import PropTypes from 'prop-types'
import { NavLink } from 'react-router-dom'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { Loader, UniversalInput } from 'components/common'
import Checkbox from 'components/ui/@Checkbox'
import Button from 'components/ui/@Button'

import { showSnackBar } from 'api/snackbar'
import { loginWithMail, getDataFromSocials, setUserSession } from 'api/authorization'
import { setUnauthorizePublication } from 'api/publication'

import { logo, facebook, google } from 'assets/svg'

import './style.scss'

class SignIn extends Component {
  constructor(props) {
    super(props)
    this.auth0 = new auth0.WebAuth({
      domain: process.env.REACT_APP_DOMAIN,
      clientID: process.env.REACT_APP_CLIENT_ID,
      responseType: 'id_token',
      redirectUri: `${process.env.REACT_APP_REDIRECT_URL}/sign-in`,
      scope: 'openid profile email ',
    })

    this.state = {
      show: false,
      mail: '',
      password: '',
      checked: false,
      loader: false,
    }
  }

  handleChangeCheckbox = () => {
    const { checked } = this.state
    this.setState({ checked: !checked })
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
    const { loginWithMail } = this.props

    this.setState({ loader: true })

    this.auth0.client.login(
      {
        audience: process.env.REACT_APP_AUDIENCE,
        scope: 'openid profile email',
        password: this._password.value,
        realm: process.env.REACT_APP_CONNECTION,
        redirectUri: process.env.REACT_APP_REDIRECT_URL,
        username: this._mail.value,
      },
      (err, data) => {
        if (err) {
          this.setState({
            mail: 'Некоректний емейл',
            password: 'Невірний пароль',
            loader: false,
          })
          return err
        }

        const token = data.idToken
        const { checked } = this.state
        setUserSession(checked)
        loginWithMail(
          token,
          this.handleSetSignIn,
          this.handleErrorSignIn,
          this.handleSetMarkFromLocalStorage
        )
        return ''
      }
    )
  }

  handleSetSignIn = () => {
    this.setState(
      {
        mail: '',
        password: '',
        loader: false,
      },
      () => {
        this.props.history.push('/')
      }
    )
  }

  handleErrorSignIn = () => {
    this.setState({
      mail: 'Некоректний емейл',
      password: 'Невірний пароль',
    })
  }

  handleShowPassword = () => {
    this.setState({
      show: !this.state.show,
    })
  }

  handleSetSnackBar = () => {
    const data = localStorage.getItem('unAuthorizedData')
    if (data) {
      this.props.showSnackBar({
        open: true,
        message: 'Ваша оцінка буде зарахована, після того, як Ви увійдете на сайт',
        type: 'info',
      })
    }
  }

  componentDidMount() {
    const token = localStorage.getItem('thoughtLine')

    if (token) localStorage.removeItem('thoughtLine')

    this.handleSetSnackBar()
    this.handleLoginFromSocial()
  }

  handleLoginFromSocial = () => {
    try {
      const data = window.location.hash.split('&')[0].split('=')[1]

      if (data) {
        const { getDataFromSocials } = this.props
        getDataFromSocials(data, this.handleSetMarkFromLocalStorage)
        localStorage.setItem('thoughtLine', data)
        setUserSession(true)

        this.props.history.push('/')
      }
    } catch (e) {
      return e
    }
  }

  render() {
    const { show, mail, password, loader, checked } = this.state

    return (
      <Fragment>
        <div className="auth-wrapper auth-signin">
          <NavLink to="/">
            <img className="logo" src={logo} alt="" />
          </NavLink>
          <div className="auth-block">
            <h2 className="auth-title">Вхід</h2>

            <div>
              <UniversalInput
                text="Email"
                type="email"
                id="signIn-mail"
                errorMesage={mail}
                refs={node => (this._mail = node)}
              />

              <UniversalInput
                text="Пароль"
                type={show ? 'text' : 'password'}
                show={show}
                src={true}
                id="signIn-password"
                errorMesage={password}
                showPassword={this.handleShowPassword}
                refs={node => (this._password = node)}
              />

              <div className="sign-form__block">
                <Checkbox color="primary" checked={checked} onChange={this.handleChangeCheckbox} />

                <p className="agree-with-rulles signinblock">
                  Запам'ятати мене{' '}
                  <NavLink to="/forgot-password" className="link-without-background">
                    Втратили свій пароль?
                  </NavLink>
                </p>
              </div>

              <div className="auth-btn-wrapper">
                <Button variant="contained" color="primary" onClick={this.handleSubmit} fullWidth>
                  Увійти
                </Button>
              </div>

              <p className="other-way">Увійти через</p>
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
                Ще не маєте аккаунту?{' '}
                <NavLink to="/sign-up" className="way-to-login">
                  Зареєструватись
                </NavLink>
              </p>
            </div>
          </div>
        </div>
        {loader ? <Loader /> : ''}
      </Fragment>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      loginWithMail,
      getDataFromSocials,
      setUnauthorizePublication,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(SignIn))

SignIn.propTypes = {
  loginWithMail: PropTypes.func.isRequired,
  getDataFromSocials: PropTypes.func.isRequired,
}
