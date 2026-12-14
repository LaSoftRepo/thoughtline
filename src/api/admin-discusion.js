import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setDiscusions = payload => ({
  type: ACTIONS.ADMIN_DISCUSIONS,
  payload,
})

export function adminGetDiscusions(success, path) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: path,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setDiscusions(response.data))
        success(response.data)
      })
      .catch(err => {
        return err
      })
  }
}

export function adminCreateDiscusion(data, reload, close, success, error) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_CREATE_DISCUSION}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        reload()
        success()
        close()
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function adminArchiveDiscusion(id, status, reload) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_ARCHIVE_DISCUSION}${id}/edit/`,
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        is_active: !status,
      },
    })
      .then(response => {
        reload()
      })
      .catch(err => {
        return err
      })
  }
}
