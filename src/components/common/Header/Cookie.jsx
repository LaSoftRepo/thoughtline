import React from 'react'

import { cookies, check } from 'assets/svg'

const BREAKPOINT = 576

export default function Cookie({ size, cookieAgree }) {
  return (
    <div className="header-cookies">
      <div className="cookies-container">
        <div className="cookies-left">
          <div className="cookies-img" style={{ WebkitMaskImage: `url(${cookies})` }}></div>
          <p className="cookies-text">
            {size >= BREAKPOINT
              ? 'Сайт ThoughtLine використовує файли cookie для персоналізації контенту та реклами для надання корисних функцій та аналізу трафіку.'
              : 'Ми використовуємо файли Cookie для покращення роботи нашого сайту'}
          </p>
        </div>
        {size >= BREAKPOINT ? (
          <div className="cookies-btn" onClick={cookieAgree}>
            Зрозуміло
          </div>
        ) : (
          <div className="small-cookies__btn">
            <div
              className="small-btn__check"
              onClick={cookieAgree}
              style={{
                WebkitMaskImage: `url(${check})`,
                background: '#ffffff',
              }}
            ></div>
          </div>
        )}
      </div>
    </div>
  )
}
