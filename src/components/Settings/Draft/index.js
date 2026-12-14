import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink, BrowserRouter, Route, Switch } from 'react-router-dom'
import classnames from 'classnames'
import PropTypes from 'prop-types'

import Publication from './Publication'
// import Tests from './Test'
// import Longread from './Longread'
import { ReturnBack } from 'components/common'

import { getAllDrafts, sortDraftBy, getCategoryDrafts } from 'api/draft-action'

import './style.scss'

const Draft = props => {
  const url = props.match.path

  const publicClass = classnames('draft-links', { 'draft-link__active': url === '/draft' })
  // const testClass = classnames('draft-links', { 'draft-link__active': url === '/draft/tests' })
  // const longreadClass = classnames('draft-links', { 'draft-link__active': url === '/draft/longreads' })

  const handleSetRedirect = path => {
    props.history.push(path)
  }
  return (
    <div className="draft-container">
      <div>
        <ReturnBack title="Чернетки" />
      </div>

      <div className="draft-nav">
        <div className="draft-navigation__container">
          <nav className="draft-navigation">
            <NavLink to="/draft" className={publicClass}>
              Публікації
            </NavLink>
            {/* <NavLink to='/draft/tests' className={testClass}>Тести</NavLink>
              <NavLink to='/draft/longreads' className={longreadClass}>Лонгріди</NavLink> */}
          </nav>
        </div>

        <div className="draft-body">
          <BrowserRouter>
            <Switch>
              <Route
                exact
                path="/draft"
                render={() => <Publication redirect={handleSetRedirect} />}
              />
              {/* <Route exact path='/draft/tests' render={() => <Tests redirect={handleSetRedirect} />} />
                <Route exact path='/draft/longreads' render={() => <Longread redirect={handleSetRedirect} />} /> */}
            </Switch>
          </BrowserRouter>
        </div>
      </div>
    </div>
  )
}

const mapStateToProps = state => {
  return {
    drafts: state.drafts,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getCategoryDrafts,
      getAllDrafts,
      sortDraftBy,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Draft))

Draft.propTypes = {
  drafts: PropTypes.object.isRequired,
  getCategoryDrafts: PropTypes.func.isRequired,
  getAllDrafts: PropTypes.func.isRequired,
  sortDraftBy: PropTypes.func.isRequired,
}
