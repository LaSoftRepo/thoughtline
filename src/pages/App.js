import React from 'react'
import thunk from 'redux-thunk'
import LogRocket from 'logrocket'
import { useMount } from 'react-use'
import { createStore, applyMiddleware, compose } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Switch } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/core/styles'

import SnackBar from 'components/ui/@SnackBar'
import { ExtraMail } from 'components/common'
import { theme } from 'theme'

import AboutUs from './AboutUs'
import Auth from './Auth'
import Verify from 'components/Auth/SignUp/VerifyPage'
import Home from './Home'
import AdminAuth from './AdminAuth'
import AdminHome from './AdminHome'
import PrivateRoute from './PrivateRouter'
import AdminRoute from './AdminRouter'
import reducers from '../reducers'

export default function App() {
  const dynamicCompose = process.env.NODE_ENV === 'development' ? composeWithDevTools : compose
  const store = createStore(reducers, dynamicCompose(applyMiddleware(thunk)))

  useMount(() => {
    if (process.env.REACT_APP_LOGROCKET_ID) LogRocket.init(process.env.REACT_APP_LOGROCKET_ID)
  })

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Switch>
            <Route exact path="/sign-up" component={Auth} /> {/*Authentification*/}
            <Route exact path="/sign-in" component={Auth} />
            <Route exact path="/forgot-password" component={Auth} />
            <Route exact path="/about" component={AboutUs} />
            <Route exact path="/verify" component={Verify} />
            <Route exact path="/" component={Home} />
            <Route exact path="/top" component={Home} />
            <Route exact path="/recomend" component={Home} />
            <Route exact path="/search" component={Home} />
            <Route exact path="/authors" component={Home} />
            <Route exact path="/news" component={Home} />
            <Route exact path="/category/:id" component={Home} />
            <Route exact path="/discussions/archive" component={Home} />
            <Route exact path="/poll/archive" component={Home} />
            <Route exact path="/discussion/:id" component={Home} />
            <Route exact path="/region/:id" component={Home} />
            <Route exact path="/news/:id" component={Home} />
            <Route exact path="/post/:id" component={Home} />
            <Route exact path="/preview/:id" component={Home} />
            <Route exact path="/profile/:id" component={Home} />
            <PrivateRoute exact={true} path="/messanger" component={Home} />
            <PrivateRoute exact={true} path="/settings" component={Home} /> {/*Settings*/}
            <PrivateRoute exact={true} path="/my-work" component={Home} />
            <PrivateRoute exact={true} path="/my-work/longreads" component={Home} />
            <PrivateRoute exact={true} path="/my-work/tests" component={Home} />
            <PrivateRoute exact={true} path="/saved" component={Home} />
            <PrivateRoute exact={true} path="/saved/authors" component={Home} />
            <PrivateRoute exact={true} path="/workshop" component={Home} />
            <PrivateRoute exact={true} path="/workshop/publication" component={Home} />
            <PrivateRoute exact={true} path="/workshop/publication/preview" component={Home} />
            <PrivateRoute exact={true} path="/workshop/longread" component={Home} />
            <PrivateRoute exact={true} path="/workshop/test" component={Home} />
            <PrivateRoute exact={true} path="/draft" component={Home} />
            <PrivateRoute exact={true} path="/draft-edit/:id" component={Home} />
            <PrivateRoute exact={true} path="/draft/tests" component={Home} />
            <PrivateRoute exact={true} path="/draft/longreads" component={Home} />
            <Route exact path="/privacy" component={Home} />
            <Route exact path="/donate" component={Home} />
            {/* adminka */}
            <Route exact path="/admin/login" component={AdminAuth} />
            <Route exact path="/set-password" component={AdminAuth} />
            <AdminRoute exact={true} path="/admin" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/admins" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/messages" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/publication" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/publication-edit/:id" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/publication/preview" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/discussion" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/discussion/edit/:id" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/poll" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/news" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/news/edit/:id" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/news/create" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/news/preview" component={AdminHome} />
            <AdminRoute exact={true} path="/admin/settings" component={AdminHome} />
          </Switch>

          <SnackBar />
          <ExtraMail />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  )
}
