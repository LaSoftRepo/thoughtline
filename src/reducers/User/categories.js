import * as ACTIONS from '../../constans/actions'

const initialState = []

export default function categories(state = initialState, { type, payload }) {
  if (type === ACTIONS.ALL_CATEGORIES) {
    return payload
  }
  return state
}

export function categoryId(state = 0, { type, payload }) {
  if (type === ACTIONS.CATEGORY_ID) {
    return payload
  }
  return state
}
