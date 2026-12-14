import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setUserData = payload => ({
  type: ACTIONS.USER_DATA,
  payload,
})

export const setUserNotifications = payload => ({
  type: ACTIONS.USER_NOTIFICATIONS,
  payload,
})

export function getUserData(id, success, loader, path) {
  const token = localStorage.getItem('thoughtLine')
  const endPoint = path ? path : `${URLS.GET_USER_DATA}${id}/`

  return dispatch => {
    axios(endPoint, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setUserData(response.data))
        success(response.data)
        loader()
      })
      .catch(err => {
        if (loader) loader()
        return err
      })
  }
}

export function getUserDataByCategory(id, category, success, loader, path) {
  const token = localStorage.getItem('thoughtLine')
  const endPoint = path ? path : `${URLS.GET_USER_DATA}${id}/?category=${category}`

  return dispatch => {
    axios(endPoint, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setUserData(response.data))
        success(response.data)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function addToAuthorToFavorite(id) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.ADD_AUTHOR_TO_FAVORITE}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id,
      },
    })
      .then(response => {
        return response.data
      })
      .catch(err => {
        return err
      })
  }
}

export function removeAuthorFromFavorite(id) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.ADD_AUTHOR_TO_FAVORITE}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id,
      },
    })
      .then(response => {
        return response.data
      })
      .catch(err => {
        return err
      })
  }
}

export function addToPostToFavorite(id, refreshData) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.ADD_PUBLICATION_TO_FAVORITE}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id,
      },
    })
      .then(response => {
        if (refreshData) refreshData()
        return response.data
      })
      .catch(err => {
        return err
      })
  }
}

export function removePostFromFavorite(id, refreshData) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.ADD_PUBLICATION_TO_FAVORITE}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id,
      },
    })
      .then(response => {
        if (refreshData) refreshData()
        return response.data
      })
      .catch(err => {
        return err
      })
  }
}
