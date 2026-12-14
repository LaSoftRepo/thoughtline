import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import LeftSide from 'components/Landing/Aside'
import RightSide from 'components/Landing/RightSide'
import Region from 'components/Landing/Region'

import { regions } from 'components/Landing/Aside/regions'

import { getAllCategories } from 'api/landing'

import '../Landing/style.scss'

class Landing extends Component {
  componentDidMount() {
    const { getAllCategories } = this.props
    getAllCategories()
  }

  render() {
    const { id } = this.props.match.params
    const region = regions.filter(({ src }) => src === id)[0]

    return (
      <section className="landing-wrapper">
        <LeftSide selectedRegion={region} />
        <Region />
        <RightSide />
      </section>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllCategories,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(Landing))

Landing.propTypes = {
  getAllCategories: PropTypes.func.isRequired,
}
