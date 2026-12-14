import React, { Component } from 'react'
import { NavLink, Route } from 'react-router-dom'
import classnames from 'classnames'

import Top from '../Top'
import Recomend from '../Recomend'
import Space from '../Space'
import { MobileSearch } from 'components/common'

import './style.scss'

class Posts extends Component {
  render() {
    const url = this.props.match.path
    const empty = classnames('landing-link', { 'active-link': url === '/' })
    const topClass = classnames('landing-link', { 'active-link': url === '/top' })
    const recomendClass = classnames('landing-link', { 'active-link': url === '/recomend' })

    return (
      <section className="section">
        <div className="nav-wrapper">
          <nav className="myWork-navigation">
            <NavLink to="/" className={empty}>
              Всі
            </NavLink>
            <NavLink to="/top" className={topClass}>
              Топ
            </NavLink>
            <NavLink to="/recomend" className={recomendClass}>
              ThoughtLine рекомендує
            </NavLink>
          </nav>
        </div>

        <MobileSearch />

        <div className="wrapper">
          <Route exact path="/" component={Space} />
          <Route exact path="/top" component={Top} />
          <Route exact path="/recomend" component={Recomend} />
        </div>
      </section>
    )
  }
}

export default Posts
