import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import auth0 from 'auth0-js'
import PropTypes from 'prop-types'

import Button from 'components/ui/@Button'

import * as icons from 'assets/svg'

import './style.scss'

export default class HamburgerUnauthorize extends Component {
  constructor(props) {
    super(props)
    this.auth0 = new auth0.WebAuth({
      domain: process.env.REACT_APP_DOMAIN,
      clientID: process.env.REACT_APP_CLIENT_ID,
      responseType: 'id_token',
      redirectUri: `${process.env.REACT_APP_REDIRECT_URL}/sign-up`,
      scope: 'openid profile email ',
    })
  }

  handleLoginWithFacebook = () => {
    this.auth0.authorize({
      connection: 'facebook',
      audience: process.env.REACT_APP_AUDIENCE,
    })
  }

  handleLoginWithGoogle = () => {
    this.auth0.authorize({
      connection: 'google-oauth2',
      audience: process.env.REACT_APP_AUDIENCE,
    })
  }

  render() {
    const { rules, hideMenu } = this.props

    return (
      <div className="unauthorize-menu">
        <NavLink to="/sign-up" className="unauthorize-menu__signUp">
          Зареєструватись
        </NavLink>

        <span className="unauthorize-menu__text">Зареєструватись через</span>

        <div className="unauthorize-menu__icons">
          <img src={icons.facebook} alt="" onClick={this.handleLoginWithFacebook} />
          <img src={icons.google} alt="" onClick={this.handleLoginWithGoogle} />
        </div>

        <div className="unauthorize-menu__alternate">
          Вже маєте аккаунт?
          <NavLink to="/sign-in" className="unauthorize-menu__login">
            Залогінитись
          </NavLink>
        </div>

        <div className="unauthorize-menu__rules" onClick={rules}>
          Правила ThoughtLine
        </div>
        <NavLink to="/sign-in" className="unauthorize-menu__rules">
          Зв’язатись з редакцією
        </NavLink>

        <div className="unauthorize-donate-wrapper">
          <Button
            component={NavLink}
            to="/donate"
            variant="contained"
            onClick={hideMenu}
            color="primary"
          >
            Donate
          </Button>
        </div>

        <div className="unauthorize-menu__socials">
          <a href={process.env.REACT_APP_INSTAGRAM} rel="noopener noreferrer" target="_blank">
            <img src={icons.instagram} alt="" />
          </a>
          <a href={process.env.REACT_APP_FACEBOOK} rel="noopener noreferrer" target="_blank">
            <img src={icons.facebookIco} alt="" />
          </a>
        </div>
      </div>
    )
  }
}

HamburgerUnauthorize.propTypes = {
  rules: PropTypes.func.isRequired,
}
