import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'

import Button from 'components/ui/@Button'

import { logo } from 'assets/svg'

import './style.scss'

function HeaderAboutUs() {
  const logined = !!localStorage.getItem('thoughtLine')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <header className="header-about-us">
      <div className="h-a">
        <NavLink to="/">
          <img src={logo} alt="" className="h-a-logo" />
        </NavLink>
        <span className="h-a-title">Ти пишеш - тебе читають!</span>
      </div>
      <div className="header-login">
        <Button component={NavLink} to="/sign-in" variant="outlined" color="primary" fullWidth>
          {logined ? 'Вихід' : 'Вхід'}
        </Button>
      </div>
    </header>
  )
}

export default HeaderAboutUs
