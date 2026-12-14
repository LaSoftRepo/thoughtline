import React from 'react'

import List from 'components/BlocksAbout/List'

import vision from 'assets/png/vision.png'

function Vision() {
  const list = [
    'Створити якісну альтернативу ЗМІ, яка не залежить від власників',
    'Знайти та популяризувати нових талановитих авторів',
    'Створити найбільшу соціальну платформу, яка стане банком інформаційно-аналітичного доробку українців',
    'Сприяти формуванню громадянського суспільства в Україні'
  ]
  return (
    <div className='about-block'>
      <img src={vision} alt='' className='about-block-logo' />
      <List
        title='Візія'
        items={list}
      />
    </div>
  )
}

export default Vision