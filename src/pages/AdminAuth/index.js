import React, { Fragment } from 'react'
import { Redirect, Route } from 'react-router-dom'

import SignIn from 'components/AdminAuth/SignIn'
import SetPassword from 'components/AdminAuth/SetPassword'

export default function Auth() {
  const refreshToken = localStorage.getItem('refresh')

  if (refreshToken) {
    return <Redirect push to="/admin" />
  }

  return (
    <Fragment>
      <Route exact path="/admin/login" component={SignIn} />
      <Route exact path="/set-password" component={SetPassword} />
    </Fragment>
  )
}
