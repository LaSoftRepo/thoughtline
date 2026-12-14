import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function notification(state = initialState, { type, payload }) {
  if (type === ACTIONS.USER_NOTIFICATIONS) {
    return payload
  }
  return state
}
