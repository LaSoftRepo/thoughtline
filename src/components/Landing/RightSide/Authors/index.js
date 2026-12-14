import React, { useState } from 'react'
import classnames from 'classnames'
import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useMount } from 'react-use'

import Button from 'components/ui/@Button'

import { getAuthors } from 'api/landing'

import './style.scss'

export default function Authors() {
  const dispatch = useDispatch()
  const authorsData = useSelector(state => state.authorsSide)

  const [all, setAll] = useState(false)
  const [lastMonth, setLastMonth] = useState(true)

  const handleGetAll = () => {
    setAll(true)
    setLastMonth(false)
    dispatch(getAuthors(4, '&period=all'))
  }

  const handleGetLastMonth = () => {
    setAll(false)
    setLastMonth(true)
    dispatch(getAuthors(4, '&period=month'))
  }

  useMount(() => {
    handleGetLastMonth()
  })

  const allList = classnames('top-list__item', { 'top-list__active': all })
  const lastList = classnames('top-list__item', { 'top-list__active': lastMonth })

  return (
    <div className="authors-container">
      {authorsData.length ? (
        <div className="top-authors">
          <div className="author-set">
            <h3 className="author-set__title">Топ авторів</h3>
            <div className="top-block">
              <ul className="top-list">
                <li className={allList} onClick={handleGetAll}>
                  Всі
                </li>
                <li className="top-list__item">/</li>
                <li className={lastList} onClick={handleGetLastMonth}>
                  Останній місяць
                </li>
              </ul>
            </div>
          </div>
          <div className="authors-place">
            {authorsData.map(({ id, avatar, full_name }) => {
              return (
                <NavLink to={`/profile/${id}`} key={id} className="authors-info">
                  <div className="authors-img__wrapper">
                    <img src={avatar} alt="" />
                  </div>
                  <span className="author-fullName" title={`${full_name}`}>
                    {full_name}
                  </span>
                </NavLink>
              )
            })}
          </div>
          <Button component={NavLink} to="/authors" variant="contained" color="primary" fullWidth>
            Всі автори
          </Button>
        </div>
      ) : null}
    </div>
  )
}
