import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { UniversalInput } from 'components/common'
import Button from 'components/ui/@Button'
import { adminLogin } from 'api/adminAuth'

import { logo } from 'assets/svg'

import './style.scss'
class SignIn extends Component {
  state = {
    show: false,
    mail: '',
    password: '',
  }

  handleSuccessLogin = () => {
    this.props.history.push('/admin')
  }

  handleError = () => {
    this.setState({
      mail: 'Некоректний емейл',
      password: 'Невірний пароль',
    })
  }

  handleSubmit = () => {
    const { adminLogin } = this.props
    const data = {
      username: this._mail.value,
      password: this._password.value,
    }
    adminLogin(data, this.handleSuccessLogin, this.handleError)
  }

  handleShowPassword = () => {
    const { show } = this.state
    this.setState({
      show: !show,
    })
  }

  render() {
    const { show, mail, password } = this.state
    const typeOfPass = show ? 'text' : 'password'

    return (
      <div className="auth-wrapper auth-signin">
        <img className="logo" src={logo} alt="" />
        <div className="auth-block">
          <h2 className="auth-title">Вхід</h2>

          <div className="admin-auth-wrapper">
            <UniversalInput
              text="Email"
              type="text"
              id="signIn-mail"
              errorMesage={mail}
              refs={node => (this._mail = node)}
            />

            <UniversalInput
              text="Пароль"
              type={typeOfPass}
              show={show}
              src={true}
              id="signIn-password"
              errorMesage={password}
              showPassword={this.handleShowPassword}
              refs={node => (this._password = node)}
            />

            <div className="auth-btn-wrapper">
              <Button variant="contained" color="primary" onClick={this.handleSubmit}>
                Увійти
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminLogin,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(SignIn))

SignIn.propTypes = {
  adminLogin: PropTypes.func.isRequired,
}
