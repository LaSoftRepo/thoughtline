import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import UserInfo from 'components/Profile/UserInfo'
import UserPosts from 'components/Profile/UserPosts'

import { getUserData } from 'api/profile'

import './style.scss'

function Profile() {
  return (
    <section className="landing-wrapper">
      <div className="laptop-userInfo__wrapper">
        <UserInfo />
      </div>
      <UserPosts />
    </section>
  )
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    allAuthors: state.allAuthors,
    myWork: state.myWork,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getUserData,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Profile))

Profile.propTypes = {
  userData: PropTypes.object.isRequired,
  getUserData: PropTypes.func.isRequired,
  allAuthors: PropTypes.object.isRequired,
  myWork: PropTypes.object.isRequired,
}
