import React, { useEffect, useRef } from 'react'
import classnames from 'classnames'

import { clear } from 'assets/svg'
import ratingOne from 'assets/png/rating.png'
import ratingTwo from 'assets/png/Subtract.png'

import './style.scss'

function setBackgroundColor(value) {
  let color = '#0e64d6'
  if (value <= 33) {
    color = '#7F8FA4'
  } else if (value > 33 && value <= 66) {
    color = '#0E64D6'
  } else if (value > 66) {
    color = '#EBBA0C'
  }
  return color
}

function Rating({ marks, setMark, rates, userId, authorId }) {
  const maxRating = 30
  const markBlock = useRef(null)
  const time = useRef(null)
  const mask = useRef(null)
  const oneItemByPercentile = 2.85
  const percentile = (marks / maxRating) * 100
  const circleClassname = classnames('circle', { 'circle-blocked': marks > 0 })
  const handleResetMArk = e => {
    e.stopPropagation()
    e.preventDefault()
    setMark(marks)
  }

  useEffect(() => {
    const { current: button } = markBlock
    const { current: iconMask } = mask
    let timerInterval
    let newMark = 1
    let percentile = (marks / maxRating) * 100
    let elementActive = false // for blocked request, because events added on windon

    const handlePressOnEllement = () => {
      if (userId !== authorId) {
        timerInterval = setInterval(function () {
          if (newMark < maxRating) {
            newMark = (newMark + 1).toFixed(2) * 1
            time.current.innerText = `+${newMark}`
            time.current.style.color = 'green'
            const waves = document.getElementsByClassName('wave')
            for (let i = 0; i < waves.length; i++) {
              waves[i].style.top = `${3 - (newMark / maxRating) * 100}%`
              const color = setBackgroundColor((newMark / maxRating) * 100)
              button.style.backgroundColor = color
              button.style.border = `2px solid ${color}`
              percentile = (newMark / maxRating) * 100
            }
            iconMask.style.clip = `rect(${
              35 - percentile / oneItemByPercentile
            }px, 50px, 50px, 0px)`
          }
        }, 150)
        elementActive = true
      }
    }

    const handleCancellAllSubscription = () => {
      if (elementActive) {
        clearInterval(timerInterval)
        time.current.style.color = '#7f8fa4'
        setMark(newMark)
        elementActive = false
        newMark = 0
      }
    }

    button.ontouchstart = handlePressOnEllement
    button.onmousedown = function ({ which }) {
      if (which === 1) {
        handlePressOnEllement()
      }
    }

    window.ontouchend = handleCancellAllSubscription
    window.onmouseup = handleCancellAllSubscription
  }, [authorId, markBlock, marks, percentile, rates, setMark, userId])

  useEffect(() => {
    const { current: button } = markBlock
    const { current: iconMask } = mask
    const waves = document.getElementsByClassName('wave')
    const color = setBackgroundColor((marks / maxRating) * 100)

    for (let i = 0; i < waves.length; i++) {
      waves[i].style.top = `${3 - percentile}%`
    }

    if (!marks) {
      button.style.border = `2px solid #0e64d6`
    } else {
      button.style.border = `2px solid ${color}`
    }

    button.style.backgroundColor = color
    iconMask.style.clip = `rect(${35 - percentile / oneItemByPercentile}px, 50px, 50px, 0px)`

    time.current.innerText = rates
  }, [marks, mask, percentile, rates])

  return (
    <div className="circulate">
      <div className={circleClassname} ref={markBlock} title="утримуйте щоб оцінити">
        <div className="wave _one"></div>
        <div className="wave _two"></div>
        <div className="wave _three"></div>
        <img src={ratingOne} alt="" className="circulate-def back-icon" />
        <img src={ratingTwo} className="circulate-def front-icon" ref={mask} alt="" />
        <div className="special-block" />{' '}
        {/* for block context menu in mobile. onContext false, doesn`t help */}
      </div>

      <img src={clear} alt="" className="circulate-clear" onClick={e => handleResetMArk(e)} />
      <span className="circulate-title" ref={time}>
        0
      </span>
    </div>
  )
}

export default Rating
