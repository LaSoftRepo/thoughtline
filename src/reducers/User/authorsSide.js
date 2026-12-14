import * as ACTIONS from '../../constans/actions'

export default function authorsSide(state = [], { type, payload }) {
  if (type === ACTIONS.AUTHORS_SIDE) {
    return payload
  }
  return state
}
