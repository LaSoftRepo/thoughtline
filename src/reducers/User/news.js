import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function newsInfo(state = initialState, { type, payload }) {
  if (type === ACTIONS.NEWS_INFO) {
    return payload
  }
  return state
}
