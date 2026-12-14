import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { setExtraMail } from '../../../../api/authorization'

import { logo } from 'assets/svg'

import './style.scss'

class ExtraMail extends Component {
  render() {
    const { open, onCloseModal } = this.props
    let { mail } = this.props
    mail = !mail ? '' : mail
    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <div className="success-wrapper">
            <img className="logo" src={logo} alt="" />
            <div className="success-block">
              <h2 className="success-title">Реєстрація</h2>

              <p className="extra-title">Перевірте, будь ласка, вашу пошту для її підтвердження!</p>

              <form className="extra-mail-form">
                <div className="input-block">
                  <span className="extra-mail-span">Email</span>
                  <div>
                    <input
                      readOnly={true}
                      className="form-input"
                      type="text"
                      defaultValue={mail.value}
                    />
                  </div>
                </div>
              </form>
              <div className="success-btn-wrapper">
                <NavLink to="/" className="success-btn">
                  Перейти на сайт
                </NavLink>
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
  userData: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  mail: PropTypes.string,
  setExtraMail: PropTypes.func.isRequired,
}
