import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import { down, upTop } from 'assets/svg'

import './style.scss'

export default class Details extends Component {
  state = {
    open: false,
  }

  handleCloseDetails = () => {
    this.setState({ open: false }, () => {
      document.removeEventListener('click', this.handleCloseDetails)
    })
  }

  handleOpenDetails = () => {
    this.setState({ open: true }, () => {
      document.addEventListener('click', this.handleCloseDetails)
    })
  }

  render() {
    const { open } = this.state
    const { choice, amount_votes, votes } = this.props
    const detailClass = classnames('detailPoll-dropdown__list', 'custom-scroll', {
      'display-none': !open,
    })
    const img = open ? upTop : down

    return (
      <div
        className="detailPoll-dropdown"
        onClick={this.handleOpenDetails}
        ref={node => (this._category = node)}
      >
        <span className="detailPoll-dropdown__title" ref={node => (this._span = node)}>
          {choice} ({amount_votes})
        </span>
        <img src={img} alt="" className="detailPoll-ico" ref={node => (this._img = node)} />
        <div className={detailClass}>
          {votes && votes.length
            ? votes.map((props, index) => {
                return (
                  <NavLink to={`/profile/${props.id}`} className="detailPoll-link" key={index}>
                    <img src={props.avatar} alt="" />
                    {props.full_name}
                  </NavLink>
                )
              })
            : null}
        </div>
      </div>
    )
  }
}

Details.propTypes = {
  choice: PropTypes.string.isRequired,
  amount_votes: PropTypes.number.isRequired,
  votes: PropTypes.array.isRequired,
}
