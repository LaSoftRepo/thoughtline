import React, { Fragment, Component } from 'react'
import PropTypes from 'prop-types'
import moment from 'moment'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'

import PollPopup from 'components/common/PollBlock/PollPopup'
import PollPopupDetail from 'components/common/PollBlock/PollPopupDetain'
import { PollBlock } from 'components/common'

import { getPollInfo } from 'api/polls'

class Poll extends Component {
  state = {
    open: false,
    details: false,
  }

  handleSetDetails = () => {
    const { details } = this.state
    this.setState({ details: !details })
  }

  handleGetData = id => {
    const { getPollInfo } = this.props
    getPollInfo(id, this.handleSetPopup)
  }

  handleSetPopup = () => {
    const { open } = this.state
    this.setState({ open: !open })
  }

  handleDateValidator(date) {
    const currentDate = moment().valueOf()
    const endDate = moment(date).valueOf()

    return currentDate < endDate
  }

  render() {
    const { open, details } = this.state
    const { data, pollInfo } = this.props
    return (
      <>
        <div className="main-discussion">
          <div className="discussion-titles">
            <span className="discussion-main__title">Опитування</span>
            <NavLink to="/poll/archive" className="discussion-arhive__link">
              Архів
            </NavLink>
          </div>

          {data.length
            ? data.map(props => (
                <Fragment key={props.id}>
                  {this.handleDateValidator(props.ended_at) ? (
                    <PollBlock key={props.id} {...props} getData={this.handleGetData} />
                  ) : null}
                </Fragment>
              ))
            : null}
        </div>
        <PollPopup
          open={open}
          onCloseModal={this.handleSetPopup}
          openDetails={this.handleSetDetails}
        />

        <PollPopupDetail open={details} onCloseModal={this.handleSetDetails} data={pollInfo} />
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    pollInfo: state.pollInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getPollInfo,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Poll))

Poll.propTypes = {
  data: PropTypes.array,
}
