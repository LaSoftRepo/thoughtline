import * as ACTIONS from '../../constans/actions'
import { initialState } from '../../constans'

export default function allNews(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_ADMIN_NEWS) {
    return payload
  }
  return state
}
