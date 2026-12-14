import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import { Loader } from 'components/common'

import { setPollVote, getPollInfo } from 'api/polls'
import { showSnackBar } from 'api/snackbar'

import { calendar, voted } from 'assets/svg'

import { ERRORS } from 'constans'

import './style.scss'

class PollPopup extends Component {
  state = {
    loader: false,
  }

  handleVote = choice => {
    const { id, is_voted } = this.props.pollInfo
    const { userInfo, showSnackBar } = this.props

    if (!is_voted && userInfo.id) {
      const { setPollVote } = this.props
      const data = {
        choice,
      }
      this.handleSetLoader()
      setPollVote(data, id, this.handleRefreshData, this.handleStopLoader)
    } else if (!userInfo?.id) {
      showSnackBar({
        open: true,
        message: 'Спочатку залогіньтесь',
        type: 'warning',
      })
    }
  }

  handleStopLoader = err => {
    const { showSnackBar } = this.props

    showSnackBar({
      open: true,
      message: `${ERRORS.get(err)}`,
      type: 'error',
    })

    this.setState({
      loader: false,
    })
  }

  handleRefreshData = id => {
    const { getPollInfo } = this.props
    getPollInfo(id, this.handleSetLoader)
  }

  handleShowDetails = () => {
    const { openDetails, onCloseModal } = this.props
    onCloseModal()
    openDetails()
  }

  handleSetLoader = () => {
    const { loader } = this.state
    this.setState({ loader: !loader })
  }

  render() {
    const { loader } = this.state
    const { open, onCloseModal } = this.props
    const {
      question,
      period,
      id,
      choices,
      general_votes,
      is_voted,
      participants,
    } = this.props.pollInfo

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
                  : '-'}
              </div>

              {choices.map(props => {
                const { id, choice, amount_votes, vote } = props
                const progress = (amount_votes / general_votes) * 100
                return (
                  <div key={id} className="userPoll-choice" onClick={() => this.handleVote(id)}>
                    <span className="userPoll-choice__text">{choice}</span>

                    {is_voted ? (
                      <div className="userPoll-choice__wrapper">
                        {vote ? <img src={voted} alt="" /> : null}
                        <span className="userPoll-choice__stat">{amount_votes}</span>
                      </div>
                    ) : null}

                    {is_voted ? (
                      <div
                        className="userPoll-progress-bar"
                        style={{ width: `${progress}%` }}
                      ></div>
                    ) : null}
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
                {is_voted ? (
                  <span className="userPoll-voted__text" onClick={this.handleShowDetails}>
                    Проголосувало {general_votes} людей
                  </span>
                ) : null}
              </div>
            </section>
          ) : null}
        </Modal>
        {loader ? <Loader /> : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    pollInfo: state.pollInfo,
    userInfo: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      setPollVote,
      getPollInfo,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(PollPopup))

PollPopup.propTypes = {
  userInfo: PropTypes.object.isRequired,
  pollInfo: PropTypes.object.isRequired,
  getPollInfo: PropTypes.func.isRequired,
  setPollVote: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
}
