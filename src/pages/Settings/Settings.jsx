import React, { Fragment } from 'react'

import Aside from 'components/Settings/Aside'
import Settings from 'components/Settings/Settings'
import Mywork from 'components/Settings/Mywork'
import Saved from 'components/Settings/Saved'
import Workshop from 'components/Settings/Workshop'
import Draft from 'components/Settings/Draft'
import PrivateRoute from 'pages/PrivateRouter'

import './style.scss'

export default function Setting() {
  return (
    <Fragment>
      <section className="settings-container">
        <Aside />

        <PrivateRoute exact={true} path="/workshop" component={Workshop} />

        <PrivateRoute exact={true} path="/draft" component={Draft} />
        <PrivateRoute exact={true} path="/draft/tests" component={Draft} />
        <PrivateRoute exact={true} path="/draft/longreads" component={Draft} />

        <PrivateRoute exact={true} path="/my-work" component={Mywork} />
        <PrivateRoute exact={true} path="/my-work/longreads" component={Mywork} />
        <PrivateRoute exact={true} path="/my-work/tests" component={Mywork} />

        <PrivateRoute exact={true} path="/saved" component={Saved} />
        <PrivateRoute exact={true} path="/saved/authors" component={Saved} />

        <PrivateRoute exact={true} path="/settings" component={Settings} />
      </section>
    </Fragment>
  )
}
