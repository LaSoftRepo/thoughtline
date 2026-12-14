import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function recomendation(state = initialState, { type, payload }) {
  if (type === ACTIONS.RECOMENDATION_POSTS) {
    return payload
  } else if (type === ACTIONS.UPDATE_RECOMENDATION_POSTS) {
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
