import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import { UniversalInput } from 'components/common'

import './style.scss'

export default class ModalWindow extends Component {
  state = {
    text: '',
    link: '',
  }

  handleLinkSuccess = () => {
    const { onSuccess } = this.props
    onSuccess(this._text.value, this._link.value)
  }

  render() {
    const { text, link } = this.state
    const { open, onCloseModal } = this.props
    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <div className="linkPopup">
            <h2 className="linkPopup-title">Посилання</h2>

            <UniversalInput
              text="Відображений текст"
              type="text"
              errorMesage={text}
              refs={node => (this._text = node)}
              pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,}"
            />

            <UniversalInput
              text="Посилання"
              type="text"
              errorMesage={link}
              refs={node => (this._link = node)}
            />
            <div className="linkPopup-btns">
              <div className="linkPopup-btn" onClick={onCloseModal}>
                Відмінити
              </div>
              <div
                className="linkPopup-btn linkPopup-btn__success"
                onClick={this.handleLinkSuccess}
              >
                Додати
              </div>
            </div>
          </div>
        </Modal>
      </div>
    )
  }
}

ModalWindow.propTypes = {
  open: PropTypes.bool.isRequired,
  onSuccess: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
}
