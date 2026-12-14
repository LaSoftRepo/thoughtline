import React from 'react'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import Button from 'components/ui/@Button'

import { close } from 'assets/svg'

import './style.scss'

export default function ModalWindow(props) {
  const { open, onCloseModal } = props
  return (
    <div>
      <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
        <header className="modal-header">
          <span className="modal-header__title">Правила використання ThoughtLine</span>
          <img
            className="modal-header__close"
            onClick={onCloseModal}
            src={close}
            title="close"
            alt=""
          />
        </header>

        <section className="modal-section">
          <p className="terms-section__paragraph bold">
            Всі матеріали публікуються на ThoughtLine українською мовою
          </p>

          <div className="terms-line"></div>

          <p className="terms-section__paragraph bold">
            Редакція ThoughtLine має право не публікувати Ваш матеріал, якщо він:
          </p>

          <ul className="terms-rulles-list">
            <li className="terms-section__paragraph bold">
              містить плагіат або неправдиву інформацію
            </li>
            <li className="terms-section__paragraph bold">несе загрозу для нацбезпеки України</li>
            <li className="terms-section__paragraph bold">
              пропагує нетерпимість або ображає честь та гідність інших осіб
            </li>
            <li className="terms-section__paragraph bold">є неякісним, неактуальним</li>
          </ul>

          <p className="terms-section__paragraph bold">А також з інших причин, на свій розсуд</p>

          <div className="terms-line"></div>

          <ul className="terms-rulles-list">
            <li className="terms-section__paragraph bold">
              Редакція сайту може змінювати заголовок та скорочувати текст, заміняти чи доставляти
              фото, виправляти помилки, видаляти коментарі, в яких містяться образи або заклики до
              протиправних дій, блокувати злісних порушників
            </li>
            <li className="terms-section__paragraph bold">
              ThoughtLine не несе відповідальності за правдивість і достовірність опублікованої
              користувачами інформації
            </li>
            <li className="terms-section__paragraph bold">
              Відправляючи нам публікацію, Ви гарантуєте, що є автором або дієте за його дозволом
            </li>
          </ul>

          <div className="terms-line"></div>

          <p className="terms-section__paragraph bold">
            Рейтинг авторів формується виключно на основі оцінок читачів
          </p>

          <div className="terms-line"></div>

          <p className="terms-section__paragraph bold">
            Ваш доступ до сервісу і його використання означає Вашу згоду бути обмеженим дією цих
            Правил, викладених на цій сторінці.
          </p>

          <p className="terms-section__paragraph bold">
            Наш сайт працює у такому вигляді, в якому Ви його зараз бачите і який для Вас доступний.
          </p>

          <p className="terms-section__paragraph bold">
            Ми не контролюємо якість і оперативність надання послуг наших партнерів (третьої
            сторони), тому не відповідаємо за затримки або неякісний сервіс з їхнього боку.
          </p>

          <p className="terms-section__paragraph bold">
            Ми надаємо користувачу обмежену, не унікальну і без права субліцензування ліцензію на
            доступ та використання будь-якого контенту на нашому сайті з некомерційною метою.
          </p>

          <p className="terms-section__paragraph bold">Сервіси і всі права ThoughtLine захищено.</p>

          <p className="terms-section__paragraph bold">
            Зареєстрований користувач має змогу повідомити адміністрацію про порушення правил сайту,
            надіславши скаргу на скриньку <span className="thoughtline-info-mail">info@example.com</span>
          </p>
        </section>
        <div className="modal-btn-wrapper">
          <Button variant="contained" color="primary" onClick={onCloseModal}>
            Погоджуюсь
          </Button>
        </div>
      </Modal>
    </div>
  )
}

ModalWindow.propTypes = {
  open: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
}
