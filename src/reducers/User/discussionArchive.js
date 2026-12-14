import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function pollArchive(state = initialState, { type, payload }) {
  if (type === ACTIONS.DISCUSSION_ARCHIVE) {
    return payload
  }
  return state
}
