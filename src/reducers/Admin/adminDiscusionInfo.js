import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminDiscusion(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_DISCUSION_INFO) {
    return payload
  }
  return state
}
