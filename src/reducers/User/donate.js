import * as ACTIONS from '../../constans/actions'

export default function donateReducer(state = 0, { type, payload }) {
  if (type === ACTIONS.SET_DONATE) {
    return payload
  }

  return state
}
