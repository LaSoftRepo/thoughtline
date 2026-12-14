import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { Loader } from 'components/common'
import Button from 'components/ui/@Button'

import { showSnackBar } from 'api/snackbar'
import { MAX_LENGTH } from 'constans'

import './style.scss'

class ContactUs extends Component {
  state = {
    loader: false,
    value: '',
    errorMessage: '',
  }

  handleSetLoader = () => {
    const { loader } = this.state
    this.setState({ loader: !loader })
  }

  handleSetMessage = () => {
    const { value } = this._message
    if (value.length <= MAX_LENGTH) this.setState({ value })
    else this.setState({ errorMessage: 'Максимальна довжина повідомлення 5000 символів' })
  }

  handleSendMessage = () => {
    const { value } = this._message
    const { sendMessageToSomeone, onCloseModal, typeId } = this.props
    if (!value.length) {
      this.props.showSnackBar({
        open: true,
        message: 'Введіть Ваше повідомлення',
      })
    } else {
      const data = {
        recipient: typeId,
        content: value,
      }
      this.handleSetLoader()
      sendMessageToSomeone(data, this.handleSetLoader, onCloseModal)
    }
  }

  render() {
    const { loader, value, errorMessage } = this.state
    const { open, onCloseModal, title } = this.props

    return (
      <>
        <Modal
          open={open}
          onClose={onCloseModal}
          focusTrapped={false}
          showCloseIcon={false}
          styles={{ overlay: { padding: 0 } }}
          center
        >
          <div className="contact-admin__container">
            <h2 className="contact-title">{title}</h2>

            <form className="contact-form">
              <span className="contact-form__text">Повідомлення</span>
              <textarea
                value={value}
                onChange={this.handleSetMessage}
                ref={node => (this._message = node)}
                className="contact-form__textarea"
              ></textarea>
              <span className="contactAdmin-error">{errorMessage}</span>
            </form>
            <div className="contact-btns">
              <div className="contact-wrapper-btn">
                <Button variant="outlined" color="primary" onClick={onCloseModal} fullWidth>
                  Скасувати
                </Button>
              </div>

              <div className="contact-wrapper-btn">
                <Button
                  variant="contained"
                  color="primary"
                  onClick={this.handleSendMessage}
                  fullWidth
                >
                  Відправити
                </Button>
              </div>
            </div>
          </div>
        </Modal>
        {loader ? <Loader /> : ''}
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    categories: state.categories,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(ContactUs))

ContactUs.propTypes = {
  categories: PropTypes.array.isRequired,
  sendMessageToSomeone: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  typeId: PropTypes.any.isRequired,
  open: PropTypes.bool.isRequired,
}
