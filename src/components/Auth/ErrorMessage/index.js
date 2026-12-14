import React from 'react'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import './style.scss'

export default function ErrorModalWindow(props) {
  const { open, onCloseModal } = props
  return (
    <div>
      <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
        <div className="agree-with__rulles">Будь ласка, погодьтесь з правилами ThoughtLine</div>
      </Modal>
    </div>
  )
}

ErrorModalWindow.propTypes = {
  open: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
}
