import * as ACTIONS from 'constans/actions'

const initialState = {}

export default function adminUserMessages(state = initialState, { type, payload }) {
  if (type === ACTIONS.SET_USER_MESSAGES) {
    return payload
  }
  return state
}
