import React, { Component } from 'react'
import { NavLink, BrowserRouter, Route, Switch } from 'react-router-dom'
import classnames from 'classnames'

import Publication from './Publication'
import Authors from './Authors'
import { ReturnBack } from 'components/common'

import './style.scss'

export default class Setting extends Component {
  state = {
    way: '',
  }

  handleGoToLanding = () => {
    this.props.history.push('/')
  }

  handleGoSomewhere = path => {
    this.props.history.push(path)
  }

  render() {
    const { path } = this.props.match
    const publicClass = classnames('saved-link', { 'saved-link__active': path === '/saved' })
    const authorsClass = classnames('saved-link', {
      'saved-link__active': path === '/saved/authors',
    })

    return (
      <div className="saved">
        <div>
          <ReturnBack title="Закладки" />
        </div>

        <div className="draft-navigation__container">
          <nav className="draft-navigation">
            <NavLink to="/saved" className={publicClass}>
              Публікації
            </NavLink>
            <NavLink to="/saved/authors" className={authorsClass}>
              Автори
            </NavLink>
          </nav>
        </div>
        <div className="saved-body">
          <BrowserRouter>
            <Switch>
              <Route
                exact
                path="/saved"
                render={() => (
                  <Publication
                    redirect={this.handleGoToLanding}
                    goToPost={this.handleGoSomewhere}
                  />
                )}
              />
              <Route
                exact
                path="/saved/authors"
                render={() => (
                  <Authors redirect={this.handleGoToLanding} goToAuthor={this.handleGoSomewhere} />
                )}
              />
            </Switch>
          </BrowserRouter>
        </div>
      </div>
    )
  }
}
