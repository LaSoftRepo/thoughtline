import React, { Fragment } from 'react'
import { Route } from 'react-router-dom'

import SignUp from 'components/Auth/SignUp'
import SignIn from 'components/Auth/SignIn'
import Forgot from 'components/Auth/Forgot'

export default function Auth() {
  window.scrollTo(0, 0)
  return (
    <Fragment>
      <Route path="/sign-up" component={SignUp} />
      <Route path="/sign-in" component={SignIn} />
      <Route path="/forgot-password" component={Forgot} />
    </Fragment>
  )
}
