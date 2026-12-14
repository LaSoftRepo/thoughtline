import * as ACTIONS from '../../constans/actions'
import { initialState as emptyState } from '../../constans'

const initialState = {
  ...emptyState,
  user_amount: 0,
  blocked_users_amount: 0,
}

export default function allUsers(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_USERS) {
    return payload
  }
  return state
}
