import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { convertData } from 'components/common/Functions/functions'

import {
  icoPublication,
  icoLongread,
  icoTest,
  statusNew,
  statusPublished,
  statusPause,
  statusEdit,
  statusCancel,
} from 'assets/svg'

import './style.scss'

const TYPES = {
  article: icoPublication,
  longread: icoLongread,
  test: icoTest,
}

export default function PostBlock(props) {
  const { author, title, category, status, type, created_at, editor, id } = props
  const image = TYPES[type] || ''

  let statusIco = null
  switch (status) {
    case 'new':
      statusIco = statusNew
      break

    case 'pause':
      statusIco = statusPause
      break

    case 'in_progress':
      statusIco = statusEdit
      break

    case 'published':
      statusIco = statusPublished
      break
    case 'cancel':
      statusIco = statusCancel
      break
    default:
      statusIco = null
      break
  }
  return (
    <NavLink to={`/admin/publication-edit/${id}`} className="own-tr">
      <div data-label="Тип" className="own-td__space">
        <img src={image} alt="" />
      </div>
      <time data-label="Дата" className="own-td__data own-tr__child">
        {convertData(created_at)}
      </time>
      <div data-label="Автор" className="own-td__author own-tr__child">
        {author.full_name}
      </div>
      <div data-label="Назва" className="own-td__topic own-tr__child">
        <span>{title}</span>
      </div>
      <div data-label="Категорії" className="own-td__category own-tr__child">
        {category.value}
      </div>
      <div data-label="Статус" className="own-td__status own-tr__child">
        <img src={statusIco} alt="" />
        {editor ? <span>{editor.full_name}</span> : null}
      </div>
    </NavLink>
  )
}

PostBlock.propTypes = {
  author: PropTypes.object.isRequired,
  category: PropTypes.object.isRequired,
  title: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  created_at: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
}
