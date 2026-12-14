import React from 'react'
import PropTypes from 'prop-types'

function List(props) {
  const { title, items } = props
  return (
    <div className="block-about-list">
      <h2 className="block-about-title">{title}</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default List

List.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.array.isRequired,
}
