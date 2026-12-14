import React, { useState, useEffect } from 'react'
import classnames from 'classnames'
import { useThrottleCallback } from '@react-hook/throttle'
import { animateScroll as scroll } from 'react-scroll'

import { top } from 'assets/svg'

import './style.scss'

function ScrollToTop() {
  const [pinTop, setPinTop] = useState(false)
  const pinBtnTop = classnames('pin-top', { 'pin-top__active': pinTop })

  const handleShowBtnTop = useThrottleCallback(() => {
    if (window.pageYOffset > 200) {
      setPinTop(true)
    } else {
      setPinTop(false)
    }
  }, 1)

  const scrollToTop = () => {
    scroll.scrollToTop()
  }

  useEffect(() => {
    const cb = handleShowBtnTop
    document.addEventListener('scroll', cb)
    return () => {
      document.removeEventListener('scroll', cb)
    }
  }, [handleShowBtnTop])

  return (
    <div className={pinBtnTop} onClick={scrollToTop}>
      <span>Нагору</span>
      <img src={top} alt="" />
    </div>
  )
}

export default ScrollToTop
