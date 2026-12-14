import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setAllPublication = payload => ({
  type: ACTIONS.MY_PUBLICATION,
  payload,
})

export function getAllWokr(type, loader, success, path) {
  const token = localStorage.getItem('thoughtLine')
  const endpoint = path ? path : `${URLS.GET_MY_WORK}?${type}`

  return dispatch => {
    axios(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        loader()
        dispatch(setAllPublication(response.data))
        success(response.data)
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getWorkByCategory(id, status, success, loader) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_ONE_MY_WORK}${id}&${status}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        loader()
        dispatch(setAllPublication(response.data))
        success(response.data)
      })
      .catch(err => {
        loader()
        return err
      })
  }
}
