import React from 'react'
import PropTypes from 'prop-types'

import { MAX_LENGTH } from '../../../constans'

import './style.scss'

export default function UniversalTextArea(props) {
  const { text, error, refs, message, value } = props //params
  const border = error ? '1px solid red' : '1px solid rgb(229, 233, 237)'
  return (
    <div className="input-block">
      <label className="label-text">{text}</label>

      <textarea
        style={{ border: border }}
        type="text"
        className="form-textArea"
        defaultValue={value}
        ref={refs}
        maxLength={MAX_LENGTH}
      ></textarea>

      <div style={{ color: error ? 'red' : '#7f8fa4' }} className="message-textArea">
        {message}
      </div>
    </div>
  )
}

UniversalTextArea.propTypes = {
  text: PropTypes.string.isRequired,
  refs: PropTypes.func.isRequired,
  message: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
}
