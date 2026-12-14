import React from 'react'
import { Button } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'

const useStyles = makeStyles(theme => ({
  root: {
    borderRadius: '4px',
    minWidth: '40px',
    height: '40px',
    padding: '0 30px',
  },
  label: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontWeight: '600',
    fontSize: '18px',
    textTransform: 'none',
    whiteSpace: 'nowrap',
  },
  contained: {
    backgroundColor: '#f8f9fa',
    color: '#0e64d6',
    boxShadow: 'none',
  },
}))

function CustomButtom({ defBtn, children, ...props }) {
  const classes = useStyles()

  return (
    <Button
      {...props}
      classes={{
        root: classes.root,
        label: classes.label,
        contained: defBtn ? classes.contained : undefined,
      }}
    >
      {children}
    </Button>
  )
}

export default CustomButtom
