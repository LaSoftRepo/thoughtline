import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setImageReduce = payload => ({
  type: ACTIONS.ADD_IMAGE_REDUCE,
  payload,
})

export const removeImageReduce = payload => ({
  type: ACTIONS.REMOVE_IMAGE_REDUCE,
  payload,
})

export const clearImageReduce = payload => ({
  type: ACTIONS.CLEAR_IMAGE_REDUCE,
  payload,
})

export function fetchImageAPI(data, callback) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(URLS.FETCH_IMAGES, {
      method: 'POST',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
      data,
    }).then(({ data }) => {
      callback(data)
    })
  }
}

export function removeImageAPI(data) {
  const token = localStorage.getItem('thoughtLine')

  return () => {
    axios(URLS.FETCH_IMAGES, {
      method: 'DELETE',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
      data: {
        images: [...data],
      },
    })
  }
}
