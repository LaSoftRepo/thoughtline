import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function getDataByRegion(state = initialState, { type, payload }) {
  if (type === ACTIONS.DATA_REGION) {
    return payload
  } else if (type === ACTIONS.UPDATE_DATA_REGION) {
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
