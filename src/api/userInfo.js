export const userInfo = payload => ({
  type: 'USER_INFO',
  payload,
})

export function setMyUser(data) {
  return dispatch => {
    dispatch(userInfo(data))
  }
}
