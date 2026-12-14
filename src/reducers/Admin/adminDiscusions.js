import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function adminDiscusions(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_DISCUSIONS) {
    return payload
  }
  return state
}
