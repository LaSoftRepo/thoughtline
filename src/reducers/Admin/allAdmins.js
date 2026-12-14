import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function allAdmins(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_ADMINS) {
    return payload
  }
  return state
}
