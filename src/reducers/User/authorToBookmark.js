import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function bookmark(state = initialState, { type, payload }) {
  if (type === ACTIONS.AUTHOR_TO_BOOKMARK) {
    return payload
  }
  return state
}
