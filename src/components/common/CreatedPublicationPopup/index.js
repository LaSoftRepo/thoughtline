import React from 'react'
import Modal from 'react-responsive-modal'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import Button from 'components/ui/@Button'

import { createdPublication } from 'assets/svg'

import './style.scss'

export default function SuccessCreatedPopup(props) {
  const { open, onCloseModal, text, value1, value2, path, mainPage, title } = props
  return (
    <div>
      <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
        <div className="created">
          <h2 className="created-title">{title}</h2>
          <div className="created-img__wrapper">
            <img src={createdPublication} alt="" />
          </div>
          <p className="created-text">{value1}</p>
          <p className="created-text">{value2}</p>
          <div className="created-btns">
            <div className="succes-popup-btn-wrapper">
              <Button component={NavLink} to={path} variant="outlined" color="primary">
                {text}
              </Button>
            </div>
            <div className="succes-popup-btn-wrapper active-space">
              <Button component={NavLink} to={mainPage} variant="contained" color="primary">
                На головну
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}

SuccessCreatedPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  mainPage: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  value1: PropTypes.string,
  value2: PropTypes.string,
  path: PropTypes.string.isRequired,
}
