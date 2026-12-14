import React from 'react'

import List from 'components/BlocksAbout/List'

import original from 'assets/png/original.png'

function Original() {
  const list = [
    <>Абсолютно вільна та незалежна інформаційна платформа, контент якої створюєш ти! <br /> Автором може стати кожен!</>,
    'Поєднання функцій соцмережі, блогу та інформаційного ресурсу',
    'Нагода розвиватись як аналітик, оглядач, публіцист за дружньої підтримки редакторів ThoughtLine',
    'Сприяти формуванню громадянського суспільства в Україні',
    'Можливість вибороти перше місце у щотижневому рейтингу авторів'
  ]
  return (
    <div className='about-block about-block-reverse'>
      <img src={original} alt='' className='about-block-logo about-block-logo-reverse' />
      <List
        title='Особливість'
        items={list}
      />
    </div>
  )
}

export default Original