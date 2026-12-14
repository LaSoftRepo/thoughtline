import * as ACTIONS from '../../constans/actions'

const initialState = { error: false }

export default function publication(state = initialState, { type, payload }) {
  if (type === ACTIONS.PUBLICATION_DATA) {
    return payload
  } else if (type === ACTIONS.PUBLICATION_DATA_REMOVE) {
    return {}
  }
  return state
}
