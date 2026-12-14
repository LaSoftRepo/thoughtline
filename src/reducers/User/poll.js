import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function pollInfo(state = initialState, { type, payload }) {
  if (type === ACTIONS.POLL_INFO) {
    return payload
  }
  return state
}
