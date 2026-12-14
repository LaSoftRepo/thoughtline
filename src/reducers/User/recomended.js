import * as ACTIONS from '../../constans/actions'

const initialState = []

export default function getRecomendedPosts(state = initialState, { type, payload }) {
  if (type === ACTIONS.RECOMENDED_POSTS) {
    return payload
  }
  return state
}
