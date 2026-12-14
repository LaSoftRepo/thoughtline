import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import classnames from 'classnames'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import { adminCreateDiscusion } from '../../../../api/admin-discusion'

import './style.scss'

class ErrorModalWindow extends Component {
  state = {
    hideError: true,
  }

  handleOnCloseModal = () => {
    const { onCloseModal } = this.props
    this.setState({ hideError: true }, () => onCloseModal())
  }

  handleCreateDiscusion = () => {
    const { adminCreateDiscusion, reload, onCloseModal } = this.props
    const data = {
      topic: this._topic.value.trim(),
    }
    adminCreateDiscusion(data, reload, onCloseModal, this.handleSuccess, this.handleError)
  }

  handleSuccess = () => {
    this._topic.value = ''
  }

  handleError = () => {
    this.setState({ hideError: false })
  }

  render() {
    const { open } = this.props
    const { hideError } = this.state
    const errorClass = classnames('adminDiscusion-input__error', { 'display-none': hideError })
    return (
      <div>
        <Modal
          open={open}
          onClose={this.handleOnCloseModal}
          focusTrapped={false}
          showCloseIcon={false}
          center
        >
          <section className="adminDiscusion-popup">
            <h3 className="adminDiscusion-popup__title">Створити Дискусію</h3>
            <input
              className="adminDiscusion-popup__input"
              defaultValue=""
              ref={node => (this._topic = node)}
              placeholder="Введіть назву"
            />
            <p className={errorClass}>Закрийте попередню дискусію</p>

            <div className="adminDiscusion-popup__btns">
              <div className="adminDiscusion-popup__cancel" onClick={this.handleOnCloseModal}>
                Відмінити
              </div>
              <div className="adminDiscusion-popup__create" onClick={this.handleCreateDiscusion}>
                Створити
              </div>
            </div>
          </section>
        </Modal>
      </div>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminCreateDiscusion,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(ErrorModalWindow))

ErrorModalWindow.propTypes = {
  open: PropTypes.bool.isRequired,
  adminCreateDiscusion: PropTypes.func.isRequired,
  reload: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
}
