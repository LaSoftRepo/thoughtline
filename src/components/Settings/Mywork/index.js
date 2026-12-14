import React, { Component } from 'react'
import { connect } from 'react-redux'
import { withRouter, NavLink, BrowserRouter, Route, Switch } from 'react-router-dom'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import Publication from './Publication'
import Longread from './Longread'
import Test from './Test'
import { ReturnBack } from 'components/common'

import { star } from 'assets/svg'

import './style.scss'

class Mywork extends Component {
  state = {
    path: 0,
  }

  handleGoToPost = id => {
    this.props.history.push(`/post/${id}`)
  }

  handleGoToPreview = id => {
    this.props.history.push(`/preview/${id}`)
  }

  handleSetRedirect = () => {
    this.props.history.push('/workshop/publication')
  }

  render() {
    const url = this.props.match.path
    const publicClass = classnames('myWork-links', { 'myWork-link__active': url === '/my-work' })
    // const testClass = classnames('myWork-links', { 'myWork-link__active': url === '/my-work/tests' })
    // const longreadClass = classnames('myWork-links', { 'myWork-link__active': url === '/my-work/longreads' })

    const { avatar, first_name, last_name, author_position } = this.props.userData
    const { amount } = this.props.allAuthors

    return (
      <section className="myWork">
        <div>
          <ReturnBack title="Мої роботи" />
        </div>

        <div className="myWork-author">
          <div className="author-image__wrapper">
            <img src={avatar} alt="" />
          </div>
          <div className="author-info">
            <p>
              {first_name} {last_name}
            </p>
            <div className="author-position">
              <img src={star} alt="" />
              <div className="author-curent__position">
                {author_position || author_position === 0
                  ? `${author_position + 1} місце з ${amount} авторів`
                  : ''}
              </div>
            </div>
          </div>
        </div>

        <div className="draft-navigation__container myWork-navigation">
          <nav className="draft-navigation">
            <NavLink to="/my-work" className={publicClass}>
              Публікації
            </NavLink>
            {/* <NavLink to='/my-work/longreads' className={longreadClass}>Лонгріди</NavLink>
            <NavLink to='/my-work/tests' className={testClass}>Тести</NavLink> */}
          </nav>
        </div>

        <BrowserRouter>
          <Switch>
            <Route
              exact
              path="/my-work"
              component={() => (
                <Publication
                  redirect={this.handleSetRedirect}
                  goToPreview={this.handleGoToPreview}
                  goToPost={this.handleGoToPost}
                />
              )}
            />
            <Route
              exact
              path="/my-work/longreads"
              component={() => <Longread redirect={this.handleSetRedirect} />}
            />
            <Route
              exact
              path="/my-work/tests"
              component={() => <Test redirect={this.handleSetRedirect} />}
            />
          </Switch>
        </BrowserRouter>
      </section>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    allAuthors: state.amountAuthors,
  }
}

export default withRouter(connect(mapStateToProps, null)(Mywork))

Mywork.propTypes = {
  userData: PropTypes.object.isRequired,
  allAuthors: PropTypes.object.isRequired,
}
