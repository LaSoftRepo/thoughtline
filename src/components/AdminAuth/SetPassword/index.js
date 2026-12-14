import React from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { UniversalInput } from 'components/common'
import Button from 'components/ui/@Button'

import { adminCreateAdmin } from 'api/adminAuth'

import { logo } from 'assets/svg'

class CreateNewAdmin extends React.Component {
  state = {
    showPass: false,
    showRepeat: false,
    password: '',
    repeat: '',
  }

  handleShowPassword = () => {
    const { showPass } = this.state
    this.setState({
      showPass: !showPass,
    })
  }

  handleRedirect = () => {
    this.props.history.push('/admin/login')
  }

  handleShowRepeat = () => {
    const { showRepeat } = this.state
    this.setState({
      showRepeat: !showRepeat,
    })
  }

  handleCheckValidation = () => {
    let success = false
    const password = this._password
    let passwordCheck = false
    let repeatCheck = false
    const repeat = this._repeat

    if (password.value.length === 0) {
      passwordCheck = false
      this.setState({ password: 'Заповніть будь ласка це поле' })
    } else if (!password.validity.valid) {
      passwordCheck = false
      this.setState({ password: 'Мінімальна довжина паролю 8 символів' })
    } else {
      passwordCheck = true
      this.setState({ password: '' })
    }

    if (repeat.value.length === 0) {
      repeatCheck = false
      this.setState({ repeat: 'Заповніть будь ласка це поле' })
    } else if (!repeat.validity.valid) {
      repeatCheck = false
      this.setState({ repeat: 'Мінімальна довжина паролю 8 символів' })
    } else {
      repeatCheck = true
      this.setState({ mail: '' })
    }

    if (repeatCheck && passwordCheck) {
      if (this._repeat.value !== this._password.value) {
        repeatCheck = false
        passwordCheck = false
        this.setState({
          password: 'Паролі не співпадають',
          repeat: 'Паролі не співпадають',
        })
      } else {
        success = true

        this.setState({
          password: '',
          repeat: '',
        })
      }
    }

    return success
  }

  handleSetPassword = () => {
    const mail = window.location.search.split('=')
    if (this.handleCheckValidation()) {
      const { adminCreateAdmin } = this.props
      const data = {
        username: mail[mail.length - 1],
        password: this._repeat.value.trim(),
      }
      adminCreateAdmin(data, this.handleRedirect)
    }
  }

  render() {
    const { showRepeat, showPass, password, repeat } = this.state
    const typeOfPass = showPass ? 'text' : 'password'
    const typeOfRepeat = showRepeat ? 'text' : 'password'

    return (
      <div className="auth-wrapper forgot-wrapper">
        <img className="logo" src={logo} alt="" />
        <div className="auth-block">
          <h2 className="auth-title">Новий пароль</h2>

          <div>
            <UniversalInput
              text="Новий пароль"
              type={typeOfPass}
              show={showPass}
              src={true}
              id="signIn-password"
              errorMesage={password}
              showPassword={this.handleShowPassword}
              refs={node => (this._password = node)}
              pattern="[A-Za-z0-9]{8,16}"
            />

            <UniversalInput
              text="Підтвердити пароль"
              type={typeOfRepeat}
              show={showRepeat}
              src={true}
              id="signIn-password-2"
              errorMesage={repeat}
              showPassword={this.handleShowRepeat}
              refs={node => (this._repeat = node)}
              pattern="[A-Za-z0-9]{8,16}"
            />

            <div className="auth-btn-wrapper">
              <Button variant="contained" color="primary" onClick={this.handleSetPassword}>
                Зберегти пароль
              </Button>
            </div>
          </div>
        </div>
      </div>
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
      adminCreateAdmin,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(CreateNewAdmin))

CreateNewAdmin.propTypes = {
  userData: PropTypes.object.isRequired,
  adminCreateAdmin: PropTypes.func.isRequired,
}
