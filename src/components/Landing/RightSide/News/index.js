import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import NewsBlock from './NewsBlock'
import Button from 'components/ui/@Button'

import './style.scss'

export default function News(props) {
  const { news } = props
  return (
    <div className="right-news">
      <h3 className="right-news__title">Новини</h3>

      {news.map(props => (
        <NewsBlock {...props} key={props.id} />
      ))}

      <div style={{ marginTop: '20px' }}>
        <Button component={NavLink} to="/news" variant="contained" color="primary" fullWidth>
          Всі новини
        </Button>
      </div>
    </div>
  )
}

News.propTypes = {
  news: PropTypes.array.isRequired,
}
