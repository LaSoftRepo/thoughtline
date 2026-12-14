import * as ACTIONS from '../../constans/actions'

const initialState = {
  defaultData: 'empty',
  publications: [],
  authors: [],
  news: [],
}

export default function search(state = initialState, { type, payload }) {
  if (type === ACTIONS.SEARCH_DATA) {
    return payload
  } else if (type === ACTIONS.DEFAULT_SEARCH) {
    return initialState
  }
  return state
}
