import React, { Component } from 'react'
import { withRouter } from 'react-router-dom'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import DetailBlock from './DetailBlock'

import './style.scss'

class PollPopupDetail extends Component {
  render() {
    const { open, onCloseModal, data } = this.props
    const { general_votes, choices, is_voted } = data

    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <section className="pollDetails">
            <div className="pollDetails-voted" onClick={this.handleShowDetails}>
              Проголосувало {general_votes} людей
            </div>
            {choices
              ? choices.map(props => <DetailBlock key={props.id} {...props} show={is_voted} />)
              : null}
          </section>
        </Modal>
      </div>
    )
  }
}

export default withRouter(PollPopupDetail)

PollPopupDetail.propTypes = {
  open: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  data: PropTypes.object.isRequired,
}
