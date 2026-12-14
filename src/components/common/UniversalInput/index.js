import React from 'react'
import PropTypes from 'prop-types'

import { eye, eyeText } from 'assets/svg'

import './style.scss'

export default function UniversalInput(props) {
  const {
    text,
    type,
    id,
    required,
    refs,
    pattern,
    src,
    show,
    errorMesage,
    hideError,
    value,
    blur,
  } = props //params
  const { showPassword } = props //function
  const img = show ? eyeText : eye
  let clas = ''
  src ? (clas = 'div-wrapper pos-relative') : (clas = 'div-wrapper')

  return (
    <div className="input-block">
      <label className="label-text">
        {text} {required ? <span className="signup-star">*</span> : ''}
      </label>

      <form className={clas}>
        <input
          className="form-input"
          style={errorMesage ? { border: '1px solid red' } : { border: '1px solid #e5e9ed' }}
          type={type}
          ref={refs}
          defaultValue={value}
          pattern={pattern}
          required={required}
          onBlur={blur}
        />
        {src ? <img className="input-img" src={img} alt="" onClick={showPassword} /> : ''}
      </form>
      {!hideError ? (
        <div className="newPassError" id={id}>
          {errorMesage}
        </div>
      ) : null}
    </div>
  )
}

UniversalInput.propTypes = {
  text: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  refs: PropTypes.func.isRequired,
}
