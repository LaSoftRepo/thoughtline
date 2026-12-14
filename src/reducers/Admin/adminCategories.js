import * as ACTIONS from '../../constans/actions'

const initialState = []

export default function adminCategories(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_ALL_CATEGORIES) {
    return payload
  }
  return state
}
