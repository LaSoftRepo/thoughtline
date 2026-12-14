import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function myWork(state = initialState, { type, payload }) {
  if (type === ACTIONS.MY_PUBLICATION) {
    return payload
  }
  return state
}
