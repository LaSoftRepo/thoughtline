import React, { useState } from 'react'
import { useMount } from 'react-use'
import { useSelector, useDispatch } from 'react-redux'

import { Loader } from 'components/common'

import { getDonateAmount, updateDonateAmount } from 'api/donate'

import paymentPng from 'assets/png/payment.png'
import goalPng from 'assets/png/goal.png'

import './style.scss'

export default function Donate() {
  const dispatch = useDispatch()
  const [loader, setLoader] = useState(true)
  const donateAmount = useSelector(state => state.donateAmount)

  const getAmount = () => {
    dispatch(getDonateAmount())
  }

  const updateAnount = amount => {
    const data = {
      amount: amount.toFixed(2),
    }

    dispatch(updateDonateAmount(data, getAmount))
  }

  useMount(() => {
    try {
      getAmount()
      window.LiqPayCheckout.init({
        data: process.env.REACT_APP_LIQPAY_DATA,
        signature: process.env.REACT_APP_LIQPAY_SIGNATURE,
        embedTo: '#liqpay',
        language: 'uk',
        mode: 'embed',
      })
        .on('liqpay.callback', function (data) {
          updateAnount(data?.amount)
        })
        .on('liqpay.ready', function (data) {
          // ready
          setLoader(false)
        })
        .on('liqpay.close', function (data) {
          // close
          setLoader(false)
        })
    } catch (e) {
      console.error(e)
    }

    return null
  })

  return (
    <>
      <section className="donate-page">
        <div className="donate-info-side donate-blocks">
          <img src={paymentPng} alt="" className="donate-info-logo" />

          <div className="donate-thoughtline-goal">
            <img src={goalPng} alt="" />
            <h3 className="donate-goal-title"> Опис проекту: </h3>
          </div>

          <p className="donate-p-description">
            ThoughtLine – україномовна платформа публікацій. Сайт надає можливість користувачам створити
            власний профіль, обмінюватись повідомленнями, користуватись майстернею для оформлення
            матеріалів та публікувати їх на платформі. ThoughtLine надає безкоштовну послугу
            літературного редагування тексту. Користувачі також можуть ставити оцінки публікаціям,
            на основі яких формується рейтинг матеріалів та авторів. У користувачів ThoughtLine є
            можливість підписатись на улюблених авторів та зберегти публікації, які сподобались.
            Потрапляння матеріалу на головну сторінку сайту, в топ-публікацій чи в особисті
            рекомендації залежить виключно від оцінок користувачів сайту, а не від вподобань
            редакторів.
          </p>

          <br />

          <div className="donate-thoughtline-goal">
            <img src={goalPng} alt="" />
            <h3 className="donate-goal-title">На що підуть Ваші кошти: </h3>
          </div>

          <p className="donate-p-description">
            Задля функціонування платформи й регулярного запровадження нових функцій потребуємо
            також Вашої фінансової допомоги.
          </p>

          <p className="donate-p-description">
            Ми не залучаємо кошти інвесторів, аби залишатись незалежними й забезпечувати абсолютну
            прозорість щодо розміщення публікацій на ThoughtLine.
          </p>

          <p className="donate-p-description">
            Запевняємо, що кожна гривня, яку ви перешлете, йтиме на розвиток і вдосконалення
            ресурсу.
          </p>

          <p className="donate-p-description">
            Необхідна сума: 200 000 гривень на технічну підтримку та промоцію платформи ThoughtLine.
            <br />
            Термін збору коштів - до 31.12.2020
          </p>

          <p className="donate-p-description">
            Зібрано: {`${donateAmount || 0} гривень з 200 000 гривень`}
          </p>

          <p className="donate-p-description">Всі пожертвувані кошти, поверненню не підлягають.</p>

          <p className="donate-p-description">
            У разі, якщо проект закриється, всі вилучені кошти будуть спрямовані на рахунок
            благодійного фонду "Із янголом на плечі"
          </p>

          <p className="donate-p-description">Хочемо ставати кращими для Вас – з Вашою допомогою</p>

          <br />
          <div className="donate-thoughtline-goal">
            <img src={goalPng} alt="" />
            <h3 className="donate-goal-title"> Наша мета: </h3>
          </div>

          <p className="donate-p-description">
            - Зробити ThoughtLine найбільшою соціальною платформою, яка стане банком
            інформаційно-аналітичного доробку українців
            <br />- <b>С</b>прияти формуванню громадянського суспільства в Україні та за її межами
            <br />- <b>С</b>тати якісною альтернативою ЗМІ, яка не залежить від власників
          </p>
        </div>

        <div className="donate-payment-side donate-blocks">
          <h1 className="donate-goal-title" style={{ fontSize: '30px' }}>
            ThoughtLine
          </h1>
          <div id="liqpay"></div>
        </div>
      </section>
      {loader ? <Loader /> : null}
    </>
  )
}
