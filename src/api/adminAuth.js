import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setAdminAuth = payload => ({
  type: ACTIONS.ADMIN_AUTH,
  payload,
})

export function adminLogin(data, success, error) {
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_LOGIN}`,
      method: 'POST',
      data,
    })
      .then(response => {
        const { access, refresh } = response.data
        const token = localStorage.getItem('access')
        const refreshToken = localStorage.getItem('refresh')

        if (token) localStorage.removeItem('access')
        if (refreshToken) localStorage.removeItem('refresh')

        localStorage.setItem('access', access)
        localStorage.setItem('refresh', refresh)

        success()

        dispatch(setAdminAuth(response.data.user))
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function adminRefreshToken(relogin, redirect) {
  const refresh = localStorage.getItem('refresh')
  localStorage.removeItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_TOKEN_REFRESH}`,
      method: 'POST',
      data: {
        refresh,
      },
    })
      .then(response => {
        const { access } = response.data
        localStorage.setItem('access', access)
        relogin(access)
      })
      .catch(() => {
        redirect()
      })
  }
}

export function adminRefreshData(token, refreshToken) {
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_LOGIN}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setAdminAuth(response.data.user))
      })
      .catch(err => {
        localStorage.removeItem('access')
        if (refreshToken) refreshToken()
        return err
      })
  }
}

export function adminCreateAdmin(data, success) {
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_SET_PASSWORD}`,
      method: 'PATCH',
      data,
    })
      .then(response => {
        success()
      })
      .catch(err => {
        return err
      })
  }
}
