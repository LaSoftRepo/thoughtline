import React from 'react'
import PropTypes from 'prop-types'
import Checkbox from '@material-ui/core/Checkbox'
import { makeStyles } from '@material-ui/core/styles'

const useStyles = makeStyles(theme => ({
  checked: {
    marginLeft: '-9px',
  },
}))

function CustomCheckbox({ checked, onChange, ...props }) {
  const classes = useStyles()

  return (
    <Checkbox
      checked={checked}
      onChange={onChange}
      inputProps={{ 'aria-label': 'secondary checkbox' }}
      className={classes.checked}
      {...props}
    />
  )
}

CustomCheckbox.propTypes = {
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
}

export default CustomCheckbox
