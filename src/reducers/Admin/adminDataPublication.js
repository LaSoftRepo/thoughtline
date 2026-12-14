import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function adminDataPublication(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_DATA_PUBLICATION) {
    return payload
  }
  return state
}
