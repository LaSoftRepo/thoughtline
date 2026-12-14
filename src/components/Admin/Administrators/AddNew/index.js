import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { Loader, UniversalInput } from 'components/common'

import { inviteAdmin } from 'api/admin'

import './style.scss'

class AddNew extends Component {
  state = {
    loader: false,
    name: '',
    lastName: '',
    mail: '',
  }

  handleSetLoader = () => {
    const { loader } = this.state
    this.setState({ loader: !loader })
  }

  handleCheckValidation = () => {
    let success = false
    let name = this._firstName
    let lastname = this._lastName
    let mail = this._mail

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

    if (name && lastname && mail) {
      success = true

      this.setState({
        name: '',
        lastName: '',
        mail: '',
      })
    }

    return success
  }

  handleSendRequest = () => {
    if (this.handleCheckValidation()) {
      this.handleSetLoader()
      const { inviteAdmin, onCloseModal, setMail } = this.props
      const data = {
        first_name: this._firstName.value.trim(),
        last_name: this._lastName.value.trim(),
        username: this._mail.value.trim(),
      }

      inviteAdmin(data, this.handleSetLoader, onCloseModal, setMail)
    }
  }

  render() {
    const { loader, name, lastName, mail } = this.state
    const { open, onCloseModal } = this.props
    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <div className="contact-admin__container">
            <h2 className="contact-title">Додати адміністратора</h2>

            <div className="admin-form">
              <div className="admin-add__admina">
                <UniversalInput
                  text="Ім'я"
                  type="text"
                  id="signUp-name"
                  errorMesage={name}
                  refs={node => (this._firstName = node)}
                  pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,30}"
                />
              </div>
              <div className="admin-add__admina">
                <UniversalInput
                  text="Прізвище"
                  type="text"
                  id="signUp-lastname"
                  errorMesage={lastName}
                  refs={node => (this._lastName = node)}
                  pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,30}"
                />
              </div>

              <div className="admin-add__mail">
                <UniversalInput
                  text="Email"
                  type="text"
                  id="signUp-mail"
                  errorMesage={mail}
                  refs={node => (this._mail = node)}
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
                />
              </div>
            </div>

            <div className="admin-contact__btns">
              <div className="add-newAdmin__btn" onClick={onCloseModal}>
                Скасувати
              </div>
              <div className="add-newAdmin__btn" onClick={this.handleSendRequest}>
                Надіслати запит
              </div>
            </div>
          </div>
        </Modal>
        {loader ? <Loader /> : ''}
      </div>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      inviteAdmin,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(AddNew))

AddNew.propTypes = {
  inviteAdmin: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  setMail: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
}
