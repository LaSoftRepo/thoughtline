import * as ACTIONS from '../../constans/actions'

const initialState = {}

export default function discussionInfo(state = initialState, { type, payload }) {
  if (type === ACTIONS.USER_DISCUSSION_INFO) {
    return payload
  }
  return state
}
