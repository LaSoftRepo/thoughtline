import React from 'react'

import Vision from './Vision'
import Original from './Original'
import Func from './Func'

import './style.scss'

function BlocksAbout() {
  return (
    <section className='blocks-about-wrapper'>
      <Vision />
      <Original />
      <Func />
    </section>
  )
}

export default BlocksAbout