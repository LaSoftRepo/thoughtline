import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminAuth(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_AUTH) {
    return payload
  }
  return state
}
