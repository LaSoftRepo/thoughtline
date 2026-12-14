import * as ACTIONS from 'constans/actions'

export default function setSearchValue(state = '', { type, payload }) {
  if (type === ACTIONS.SET_SEARCH_VALUE) {
    return payload
  }
  return state
}
