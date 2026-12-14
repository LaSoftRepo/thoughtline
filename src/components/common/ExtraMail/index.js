import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { setExtraMail } from 'api/authorization'

import { UniversalInput } from 'components/common'

import { logo } from 'assets/svg'

import './style.scss'

class ExtraMail extends Component {
  constructor(props) {
    super(props)
    this.state = {
      open: false,
      errorMessage: '',
    }
    this.myRef = React.createRef()
  }

  onOpenModal = () => {
    this.setState({ open: true })
  }

  onCloseModal = () => {
    this.setState({ open: false })
  }

  handleSubmit = () => {
    const { setExtraMail } = this.props
    const mail = this._extra.validity
    const mailLength = this._extra.value.length

    if (mailLength === 0) {
      this.setState({ errorMessage: 'Заповніть будь ласка це поле' })
    } else if (!mail.valid) {
      this.setState({ errorMessage: 'Введіть валідну адресу' })
    } else if (mail.valid && mailLength !== 0) {
      this.setState({ errorMessage: '' })
      setExtraMail(this._extra.value, this.onCloseModal)
    }
  }

  render() {
    const { open, errorMessage } = this.state
    const { email } = this.props.userData

    if (email === '' && !open) {
      this.onOpenModal()
    }

    return (
      <div>
        <Modal
          open={open}
          onClose={this.onCloseModal}
          focusTrapped={false}
          showCloseIcon={false}
          center
        >
          <div className="auth-wrapper extra-mail-wrapper">
            <img className="logo" src={logo} alt="" />
            <div className="extra-mail-block">
              <h2 className="auth-title">Реєстрація</h2>

              <p className="extra-title">
                Будь ласка, вкажіть ваш Email, щоб ми могли з вами зв’язатися в разі потреби
              </p>

              <div className="extra-mail-form">
                <UniversalInput
                  text="Email"
                  type="text"
                  refs={node => (this._extra = node)}
                  errorMesage={errorMessage}
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
                />

                <div className="button" onClick={this.handleSubmit}>
                  Підтвердити
                </div>
              </div>
            </div>
          </div>
        </Modal>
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
      setExtraMail,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(ExtraMail))

ExtraMail.propTypes = {
  userData: PropTypes.object,
  setExtraMail: PropTypes.func,
}
