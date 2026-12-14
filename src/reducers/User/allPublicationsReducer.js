import * as ACTIONS from 'constans/actions'
import { initialState } from '../../constans'

export default function allPublicationsReducer(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_PUBLICATIONS) {
    return payload
  } else if (type === ACTIONS.UPDATE_ALL_PUBLICATIONS) {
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
