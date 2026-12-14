import React from 'react'
import PropTypes from 'prop-types'

import './style.scss'

export default function UniversalSelect(props) {
  const { text, refs, value, regions, name } = props //params
  return (
    <div className="input-block">
      {name ? <label className="label-text">{text}</label> : null}

      <select className="select-region" ref={refs} defaultValue={value}>
        {regions.map(({ type }, index) => {
          return (
            <option value={type} key={index}>
              {type}
            </option>
          )
        })}
      </select>
    </div>
  )
}

UniversalSelect.propTypes = {
  text: PropTypes.string.isRequired,
  refs: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  regions: PropTypes.array.isRequired,
}
