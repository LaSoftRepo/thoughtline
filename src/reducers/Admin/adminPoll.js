import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function adminPolls(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_POLLS) {
    return payload
  }
  return state
}
