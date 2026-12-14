import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'
import axios from 'axios'

export const setUserInfo = payload => ({
  type: ACTIONS.USER_INFO,
  payload,
})

export const setAllAuthors = payload => ({
  type: ACTIONS.AMOUNT_AUTHORS,
  payload,
})

export function SettingUserProfile(data, loader, success) {
  const token = localStorage.getItem('thoughtLine')
  return async dispatch => {
    await axios(`${URLS.PROFILE}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        dispatch(setUserInfo(response.data))
        loader()
        success()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function SettingUserPhoto(data, loader, success) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.PROFILE}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        dispatch(setUserInfo(response.data))
        loader()
        success()
      })
      .catch(err => {
        return err
      })
  }
}

export function getAmountAuthors() {
  return dispatch => {
    axios(`${URLS.AMOUNT_AUTHORS}`, {
      method: 'GET',
    })
      .then(response => {
        dispatch(setAllAuthors(response.data))
      })
      .catch(err => {
        return err
      })
  }
}
