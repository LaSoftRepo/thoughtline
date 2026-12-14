import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { Loader } from 'components/common'

import { adminImportFile } from 'api/admin'

import './style.scss'

class ImportFile extends Component {
  state = {
    loader: false,
  }

  handleSetLoader = () => {
    const { loader } = this.state
    this.setState({ loader: !loader })
  }

  handleImportFile = type => {
    const { adminImportFile } = this.props
    adminImportFile(type)
  }

  render() {
    const { loader } = this.state
    const { open, onCloseModal } = this.props
    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <div className="contact-admin__container">
            <h2 className="contact-title">Завантажити список користувачів</h2>
            <div className="contact-btns">
              <div className="download-btn btn-cancel" onClick={onCloseModal}>
                Скасувати
              </div>
              <div>
                <div className="download-btn btn-type" onClick={() => this.handleImportFile('csv')}>
                  CSV
                </div>
                <div className="download-btn btn-type" onClick={() => this.handleImportFile('txt')}>
                  TXT
                </div>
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
      adminImportFile,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(ImportFile))

ImportFile.propTypes = {
  adminImportFile: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
}
