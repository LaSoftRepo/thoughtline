import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setUserInfo = payload => ({
  type: ACTIONS.USER_INFO,
  payload,
})

export function getAllCategories(resolve) {
  return dispatch => {
    axios(URLS.CATEGORY_CREATE, {
      method: 'GET',
    })
      .then(response => {
        resolve(response.data)
      })
      .catch(err => {
        return err
      })
  }
}

export function createNewPublication(data, success, error) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.CREATE_PUBLICATION}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(({ data }) => {
        success(data)
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function getUserDraftPublication(id, resolve, reject) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_USER_PUBLICATION}/${id}/`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        resolve(data)
      })
      .catch(err => {
        reject()
        return err
      })
  }
}

export function editUserPublication(id, data, popup, error) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.EDIT_ONE_DRAFT}/${id}/`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(() => {
        popup()
      })
      .catch(err => {
        error()
        return err
      })
  }
}
