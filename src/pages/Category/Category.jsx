import React, { Component, Fragment } from 'react'
import { withRouter } from 'react-router-dom'

import Category from 'components/Landing/Category'
import LeftSide from 'components/Landing/Aside'
import RightSide from 'components/Landing/RightSide'

import '../Landing/style.scss'

class Landing extends Component {
  handleSetRegionRedirect = path => {
    this.props.history.push(`/region/${path}`)
  }

  render() {
    return (
      <Fragment>
        <section className="landing-wrapper">
          <LeftSide regionRedirect={this.handleSetRegionRedirect} />
          <Category />
          <RightSide />
        </section>
      </Fragment>
    )
  }
}

export default withRouter(Landing)
