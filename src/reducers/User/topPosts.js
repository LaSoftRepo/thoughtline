import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function topPosts(state = initialState, { type, payload }) {
  if (type === ACTIONS.TOP_POSTS) {
    return payload
  } else if (type === ACTIONS.CLEAR_TOP_POSTS) {
    return initialState
  } else if (type === ACTIONS.UPDATE_TOP_POSTS) {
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
