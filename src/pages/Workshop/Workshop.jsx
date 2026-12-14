import React from 'react'
import { Route } from 'react-router-dom'

import Publication from 'components/Settings/Workshop/Publication'
import Preview from 'components/Settings/Workshop/Preview/index'

import './style.scss'

export default function Workshop() {
  return (
    <>
      <section className="workshop-section__container">
        <Route exact path="/workshop/publication" component={Publication} />
        <Route exact path="/workshop/publication/preview" component={Preview} />
        {/* <Route exact path="/workshop/longread" component={Workshop} /> */}
        {/* <Route exact path="/workshop/test" component={Workshop} /> */}
      </section>
    </>
  )
}
