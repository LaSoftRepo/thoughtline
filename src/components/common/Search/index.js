import React from 'react'
import PropTypes from 'prop-types'

import { clear } from '../../../assets/svg'

import './style.scss'

export default function Search(props) {
  const { inputValue, refs, watcher, clearInput } = props
  return (
    <div className="universal-search">
      <input
        className="universal-search__input"
        value={inputValue}
        onChange={watcher}
        onKeyDown={watcher}
        ref={refs}
        placeholder="Пошук"
      />
      <img src={clear} alt="" onClick={clearInput} />
    </div>
  )
}

Search.propTypes = {
  inputValue: PropTypes.string.isRequired,
  refs: PropTypes.func.isRequired,
  watcher: PropTypes.func.isRequired,
  clearInput: PropTypes.func.isRequired,
}
