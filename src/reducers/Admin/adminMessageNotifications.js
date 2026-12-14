import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminMessageNotifications(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_MESSAGE_NOTIFICATION) {
    return payload
  }
  return state
}
