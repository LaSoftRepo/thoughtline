import React, { Component } from 'react'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { pageLeft } from 'assets/svg'

import './style.scss'

class ReturnBack extends Component {
  render() {
    const { title } = this.props
    return (
      <div className="return-back__link">
        <img src={pageLeft} alt="" onClick={() => this.props.history.goBack()} />
        <span>{title}</span>
      </div>
    )
  }
}

export default withRouter(ReturnBack)

ReturnBack.propTypes = {
  title: PropTypes.string.isRequired,
}
