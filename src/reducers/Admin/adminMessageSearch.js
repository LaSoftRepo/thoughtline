import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminMessageSearch(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_MESSAGE_SEARCH) {
    return payload
  }
  return state
}
