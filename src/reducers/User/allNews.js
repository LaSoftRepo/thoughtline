import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function allNews(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_NEWS) {
    return payload
  } else if (type === ACTIONS.CLEAR_NEWS) {
    return {}
  }
  return state
}
