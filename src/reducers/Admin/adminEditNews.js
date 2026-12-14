import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminEditNEws(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_EDIT_NEWS) {
    return payload
  }
  return state
}
