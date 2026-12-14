import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function drafts(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_DRAFTS) {
    return payload
  }
  return state
}
