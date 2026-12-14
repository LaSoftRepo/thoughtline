import React, { Component } from 'react'
import PropTypes from 'prop-types'
import Modal from 'react-responsive-modal'

import './style.scss'

export default class ErrorModalWindow extends Component {
  render() {
    const { open, onCloseModal, text } = this.props
    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <div className="errorPopup">{text}</div>
        </Modal>
      </div>
    )
  }
}

ErrorModalWindow.propTypes = {
  text: PropTypes.string.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
}
