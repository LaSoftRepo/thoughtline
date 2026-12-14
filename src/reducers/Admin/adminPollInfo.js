import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminPollInfo(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_POLL_INFO) {
    return payload
  }
  return state
}
