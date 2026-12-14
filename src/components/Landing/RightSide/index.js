import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { getInfoForLanding } from 'api/landing'

import Authors from './Authors'
import News from './News'
import Discussion from './Discussion'
import Poll from './Poll'

import './style.scss'

class RightSide extends Component {
  componentDidMount() {
    const { getInfoForLanding } = this.props
    getInfoForLanding()
  }

  render() {
    const { discussion, poll, news } = this.props.thoughtlineInfo //all data

    return (
      <div className="right-side">
        <News news={news} />
        <Authors />
        <Poll data={poll} />
        <Discussion data={discussion} />
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    thoughtlineInfo: state.thoughtlineInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getInfoForLanding,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(RightSide))

RightSide.propTypes = {
  thoughtlineInfo: PropTypes.object.isRequired,
  getInfoForLanding: PropTypes.func.isRequired,
}
