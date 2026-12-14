import React from 'react'
import { withRouter, Route } from 'react-router-dom'

import LeftSide from 'components/Landing/Aside'
import RightSide from 'components/Landing/RightSide'
import CenterSide from 'components/Landing/CenterSide'
import Authors from 'components/Landing/Authors'
import Search from 'components/Landing/Search'

import './style.scss'

const Landing = () => {
  return (
    <>
      <section className="landing-wrapper">
        <section className="order-section">
          <Route exact path="/" component={CenterSide} />
          <Route exact path="/top" component={CenterSide} />
          <Route exact path="/recomend" component={CenterSide} />
          <Route exact path="/search" component={Search} />
          <Route exact path="/authors" component={Authors} />
        </section>
        <LeftSide />
        <RightSide />
      </section>
    </>
  )
}

export default withRouter(Landing)
