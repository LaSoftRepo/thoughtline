import * as ACTIONS from '../../constans/actions'

const initialState = {
  //default state
  family_name: '',
  given_name: '',
  locale: '',
  name: '',
  nickname: '',
  picture: '',
  sub: '',
  updated_at: '',
}

export default function userInfo(state = initialState, { type, payload }) {
  if (type === ACTIONS.USER_INFO) {
    return payload
  }
  return state
}
