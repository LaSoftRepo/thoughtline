import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function allAuthors(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_AUTHORS) {
    return payload
  } else if (type === ACTIONS.CLEAR_ALL_AUTHORS) {
    return initialState
  } else if (type === ACTIONS.UPDATE_ALL_AUTHORS) {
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
