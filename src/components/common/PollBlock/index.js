import React, { Component } from 'react'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { convertTime } from '../Functions/functions'

import { time } from 'assets/svg'

import './style.scss'

class PollBlock extends Component {
  render() {
    const { id, question, created_at, getData, hidden } = this.props

    return (
      <div className="discussion-block poll-block" onClick={() => getData(id)}>
        <h4 className="discussion-block__title">{question}</h4>
        {hidden ? null : (
          <p className="discussion-block__text">
            Цікаве опитування від редакції ThoughtLine, в якому беруть участь всі охочі. Нам важлива твоя
            думка!
          </p>
        )}

        <div className="discussion-block__info">
          <div className="discussion-block__time">
            <img src={time} alt="" />
            {convertTime(created_at)}
          </div>
        </div>
      </div>
    )
  }
}

export default withRouter(PollBlock)

PollBlock.propTypes = {
  id: PropTypes.number.isRequired,
  question: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  getData: PropTypes.func.isRequired,
}
