import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function categoryPost(state = initialState, { type, payload }) {
  if (type === ACTIONS.CATEGORY_POST) {
    return payload
  } else if (type === ACTIONS.UPDATE_CATEGORY_POST) {
    const updatedState = {
      count: payload.count,
      next: payload.next,
      previous: payload.previous,
      results: [...state.results, ...payload.results],
    }

    return updatedState
  }
  return state
}
