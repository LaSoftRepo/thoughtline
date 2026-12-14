import * as ACTIONS from '../../constans/actions'

const initialState = {
  discussion: [],
  news: [],
  poll: [],
}

export default function thoughtLineActivity(state = initialState, { type, payload }) {
  if (type === ACTIONS.THOUGHTLINE_ACTIVITY) {
    return payload
  }
  return state
}
