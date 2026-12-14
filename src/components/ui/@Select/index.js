import React from 'react'
import { makeStyles } from '@material-ui/core/styles'
import { Select, MenuItem, FormControl } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {
    height: '40px',
  },
  formControl: {
    width: '100%',
    maxWidth: '195px',
    marginTop: '20px',
    backgroundColor: '#fff',
  },
}))

function CustomSelect({ data, changeRegion, selectedRegion }) {
  const classes = useStyles()
  const [region, setRegion] = React.useState(selectedRegion)

  const handleChange = ({ target }) => {
    setRegion(target.value)
    changeRegion(target.value)
  }

  return (
    <FormControl className={classes.formControl}>
      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        value={region}
        onChange={handleChange}
        className={classes.root}
        MenuProps={{ disableScrollLock: true }}
        inputProps={{
          className: 'input-padding-left',
        }}
      >
        {data.map(({ type, src }) => (
          <MenuItem key={src} value={src}>
            {type}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export default CustomSelect
