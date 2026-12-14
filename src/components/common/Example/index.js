import React from 'react'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import { close } from 'assets/svg'
import example from 'assets/png/example.png'

import './style.scss'

export default function Example(props) {
  const { open, onCloseModal } = props
  return (
    <div>
      <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
        <header className="modal-header">
          <span className="modal-header__title">Приклад створення публікації</span>
          <img
            className="modal-header__close"
            onClick={onCloseModal}
            src={close}
            title="close"
            alt=""
          />
        </header>
        <div className="example-img__wrapper">
          <img src={example} alt="" />
        </div>
      </Modal>
    </div>
  )
}

Example.propTypes = {
  open: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
}
