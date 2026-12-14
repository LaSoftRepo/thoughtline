import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function adminEditPost(state = initialState, { type, payload }) {
  if (type === ACTIONS.ADMIN_POST_INFO) {
    return payload
  }
  return state
}
