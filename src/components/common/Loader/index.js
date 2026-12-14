import React from 'react'

import './style.scss'

export default function Loader() {
  return (
    <section className="loader-wrapper">
      <div className="sk-double-bounce">
        <div className="sk-child sk-double-bounce-1"></div>
        <div className="sk-child sk-double-bounce-2"></div>
      </div>
    </section>
  )
}
