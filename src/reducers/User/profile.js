import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function userData(state = initialState, { type, payload }) {
  if (type === ACTIONS.USER_DATA) {
    return payload
  }
  return state
}
