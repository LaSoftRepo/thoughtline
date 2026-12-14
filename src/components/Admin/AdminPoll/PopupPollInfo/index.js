import React, { Component } from 'react'
import { connect } from 'react-redux'
import { withRouter, NavLink } from 'react-router-dom'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import { calendar } from 'assets/svg'
// import {calendar, facebook, google} from 'assets/svg'

class PollPopup extends Component {
  handleShowDetails = () => {
    const { openDetails, onCloseModal } = this.props
    onCloseModal()
    openDetails()
  }

  render() {
    const { open, onCloseModal } = this.props
    const { question, period, id, choices, general_votes, participants } = this.props.pollInfo

    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          {id ? (
            <section className="userPoll-popup">
              <h3 className="userPoll-title">{question}</h3>

              <div className="userPoll-data">
                <img src={calendar} alt="" />
                {period
                  ? `Залишилося ${period.count} днів до ${period.ended_at
                      .split('-')
                      .reverse()
                      .join('-')
                      .replace(/-/g, '.')}`
                  : null}
              </div>

              {choices.map(props => {
                const { id, choice, amount_votes } = props
                const progress = (amount_votes / general_votes) * 100

                return (
                  <div key={id} className="userPoll-choice">
                    <span className="userPoll-choice__text">{choice}</span>
                    <div className="userPoll-choice__wrapper">
                      <span className="userPoll-choice__stat">{amount_votes}</span>
                    </div>
                    <div className="userPoll-progress-bar" style={{ width: `${progress}%` }}></div>
                  </div>
                )
              })}

              <div className="userPoll-voted">
                {participants && participants.length ? (
                  <div className="userPoll-voted__container">
                    {participants.map(props => {
                      const { avatar, id } = props
                      return (
                        <NavLink to={`/profile/${id}`} className="userPoll-link" key={id}>
                          <img src={avatar} alt="" className="voted-randoms-guys" />
                        </NavLink>
                      )
                    })}
                  </div>
                ) : null}
                <span className="userPoll-voted__text" onClick={this.handleShowDetails}>
                  Проголосувало {general_votes} людей
                </span>
              </div>

              {/* <div className='userPoll-socials'>
                  <div className='userPoll-social__btn userPoll-social__facebook'
                    style={{ WebkitMaskImage: `url(${facebook})`, background: '#bfc7d1' }}></div>
                  <div className='userPoll-social__btn userPoll-social__google'
                    style={{ WebkitMaskImage: `url(${google})`, background: '#bfc7d1' }}></div>
                </div> */}
            </section>
          ) : null}
        </Modal>
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    pollInfo: state.adminPollInfo,
  }
}

export default withRouter(connect(mapStateToProps, null)(PollPopup))

PollPopup.propTypes = {
  pollInfo: PropTypes.object.isRequired,
  openDetails: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
}
