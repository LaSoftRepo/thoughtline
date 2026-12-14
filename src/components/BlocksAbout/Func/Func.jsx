import React from 'react'

import List from 'components/BlocksAbout/List'

import func from 'assets/png/func.png'

function Func() {
  const list = [
    'Особистий кабінет користувача',
    'Майстерня автора для оформлення публікації',
    'Підписка на авторів та рубрики, які тобі цікаві',
    'Закладки публікацій, які плануєш прочитати',
    'Можливість оцінювати матеріали авторів ThoughtLine',
    'Месенжер для спілкування',
    'Участь у тематичних дискусіях'
  ]
  return (
    <div className='about-block'>
      <img src={func} alt='' className='about-block-logo' />

      <List
        title='Функціонал'
        items={list}
      />
    </div>
  )
}

export default Func