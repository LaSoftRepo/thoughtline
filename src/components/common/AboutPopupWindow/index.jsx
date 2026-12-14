import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'
import auth0 from 'auth0-js'

import Button from 'components/ui/@Button'

import { googleBlack, clear, facebookBlack } from 'assets/svg'

import './style.scss'

export default function AboutUs(props) {
  const { classProps, onClose } = props
  const OAuth = new auth0.WebAuth({
    domain: process.env.REACT_APP_DOMAIN,
    clientID: process.env.REACT_APP_CLIENT_ID,
    responseType: 'id_token',
    redirectUri: `${process.env.REACT_APP_REDIRECT_URL}/sign-in`,
    scope: 'openid profile email ',
  })

  const handleLoginWithFacebook = () => {
    OAuth.authorize({
      connection: 'facebook',
      audience: process.env.REACT_APP_AUDIENCE,
    })
  }

  const handleLoginWithGoogle = () => {
    OAuth.authorize({
      connection: 'google-oauth2',
      audience: process.env.REACT_APP_AUDIENCE,
    })
  }

  return (
    <div className={classProps}>
      <img
        className="close-window-popup"
        src={clear}
        alt="close"
        onClick={onClose}
        title="Закрити"
      />
      <h2 className="window-popup-title">Вітаємо у ThoughtLine</h2>
      <p className="window-popup-text">
        Якщо ти пишеш цікаво – Тебе неодмінно помітять! У ThoughtLine великі плани! Впевнені, що у тебе
        також!
      </p>

      <div className="window-popup-wrapper">
        <NavLink to="/about" className="window-popup-btn-more">
          Дізнатись більше про платформу
        </NavLink>
      </div>

      <div className="window-popup-login">
        <div className="window-popup__btn">
          <Button component={NavLink} to="/sign-up" variant="contained" color="primary" fullWidth>
            Зареєструватись
          </Button>
        </div>

        <div className="window-popup__login">або увійти</div>
        <div className="window-login-icons">
          <img src={facebookBlack} alt="" onClick={handleLoginWithFacebook} />
          <img
            alt=""
            src={googleBlack}
            className="window-login-google"
            onClick={handleLoginWithGoogle}
          />
        </div>
      </div>
    </div>
  )
}

AboutUs.propTypes = {
  classProps: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
}
