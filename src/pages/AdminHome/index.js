import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { withRouter, Route } from 'react-router-dom'
import PropTypes from 'prop-types'

import { AdminHeader } from 'components/common'
import Footer from 'components/Landing/Footer'
import Main from './Main'
import CreateNews from 'components/Admin/AdminNews/CreateNews'
import EditNews from 'components/Admin/AdminNews/EditNews'
import NewsPreview from 'components/Admin/AdminNews/Preview/index'
import EditPost from 'components/Admin/AdminPublication/EditPost'
import AdminPostPreview from 'components/Admin/AdminPublication/Preview'
import EditDiscussion from 'components/Admin/AdminDiscusion/EditBlock'
import { MessangerAdmin } from 'components/common'

class Home extends Component {
  render() {
    const { id } = this.props.adminInfo
    return (
      <Fragment>
        <AdminHeader />
        {id && (
          <main style={{ paddingTop: '72px' }}>
            <Route exact path="/admin" component={Main} />
            <Route exact path="/admin/admins" component={Main} />
            <Route exact path="/admin/messages" render={() => <MessangerAdmin />} />
            <Route exact path="/admin/publication" component={Main} />
            <Route exact path="/admin/publication-edit/:id" component={EditPost} />
            <Route exact path="/admin/publication/preview" component={AdminPostPreview} />
            <Route exact path="/admin/discussion" component={Main} />
            <Route exact path="/admin/discussion/edit/:id" component={EditDiscussion} />
            <Route exact path="/admin/poll" component={Main} />
            <Route exact path="/admin/news" component={Main} />
            <Route exact path="/admin/news/create" component={CreateNews} />
            <Route exact path="/admin/news/edit/:id" component={EditNews} />
            <Route exact path="/admin/news/preview" component={NewsPreview} />
            <Route exact path="/admin/settings" component={Main} />
          </main>
        )}
        <Footer />
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminInfo: state.adminAuth,
  }
}

export default withRouter(connect(mapStateToProps, null)(Home))

Home.propTypes = {
  adminInfo: PropTypes.object.isRequired,
}
