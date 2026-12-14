import React, { Component } from 'react'
import PropTypes from 'prop-types'

import './style.scss'
import { MAX_LENGTH } from 'constans'

export default class ResizableTextarea extends Component {
  constructor(props) {
    super(props)
    this.state = {
      rows: 1,
      minRows: 1,
      maxRows: 9,
    }
  }

  handleChange = event => {
    const textareaLineHeight = 24
    const { minRows, maxRows } = this.state
    const { setArea } = this.props

    const previousRows = event.target.rows
    event.target.rows = minRows

    const currentRows = ~~(event.target.scrollHeight / textareaLineHeight)

    if (currentRows === previousRows) {
      event.target.rows = currentRows
    }

    if (currentRows >= maxRows) {
      event.target.rows = maxRows
      event.target.scrollTop = event.target.scrollHeight
    }

    if (event.target.value.length <= MAX_LENGTH) {
      setArea(event.target.value)
      this.setState({
        rows: currentRows < maxRows ? currentRows : maxRows,
      })
    }
  }

  render() {
    const { rows } = this.state
    const { placeholder, refs, value } = this.props

    return (
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        className={'textarea-resizable'}
        ref={refs}
        onChange={this.handleChange}
      />
    )
  }
}

ResizableTextarea.propTypes = {
  placeholder: PropTypes.string.isRequired,
  refs: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
}
