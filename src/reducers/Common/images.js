import * as ACTIONS from '../../constans/actions'

const initialState = []

export default function reduceImagesReducer(state = initialState, { type, payload = {} }) {
  if (type === ACTIONS.ADD_IMAGE_REDUCE) {
    return [...state, ...payload]
  } else if (type === ACTIONS.REMOVE_IMAGE_REDUCE) {
    return state.filter(i => i !== payload)
  } else if (type === ACTIONS.CLEAR_IMAGE_REDUCE) {
    return initialState
  }
  return state
}
