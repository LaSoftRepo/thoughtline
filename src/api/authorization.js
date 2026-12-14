import axios from 'axios'
import LogRocket from 'logrocket'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'
import { showSnackBar } from './snackbar'

const errorObj = {
  open: true,
  message: 'Упс, щось пішло не так.',
}

export const setUserInfo = payload => ({
  type: ACTIONS.USER_INFO,
  payload,
})

export const setNotification = payload => ({
  type: ACTIONS.NOTIFICATION,
  payload,
})

const setLogrocket = ({ id, first_name, last_name, email }) => {
  if (!process.env.REACT_APP_LOGROCKET_ID) return
  LogRocket.identify(id, {
    name: `${first_name || ''} ${last_name || ''} `,
    email: email || '',
  })
}

export function loginWithMail(token, success, failed, setUnauthorizedMakr) {
  return dispatch => {
    axios({
      url: `${URLS.AUTHORIZATION}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        setLogrocket(data)
        localStorage.setItem('thoughtLine', token)

        dispatch(setUserInfo(data))
        success()
        if (setUnauthorizedMakr) {
          setUnauthorizedMakr(data.id)
        }
      })
      .catch(err => {
        failed()
        dispatch(showSnackBar(errorObj))
      })
  }
}

export function loginWithToken(token, success, failed) {
  return dispatch => {
    axios({
      url: `${URLS.AUTHORIZATION}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        localStorage.setItem('thoughtLine', token)

        setLogrocket(data)

        dispatch(setUserInfo(data))
        success(data)
      })
      .catch(err => {
        failed()
        dispatch(showSnackBar(errorObj))
      })
  }
}

export function setUserSession(session) {
  if (session) {
    localStorage.setItem('s', session)
  } else {
    sessionStorage.setItem('s', session)
  }
  return session
}

export function userLogoutSesion(token, redirect) {
  return dispatch => {
    axios({
      url: `${URLS.LOGOUT}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(() => {
        localStorage.removeItem('s')
        sessionStorage.removeItem('s')
        localStorage.removeItem('thoughtLine')
        localStorage.removeItem('id')
        redirect()
      })
      .catch(err => {
        dispatch(showSnackBar(errorObj))
      })
  }
}

export function checkUserSession() {
  let token = ''
  if (localStorage.getItem('s')) {
    sessionStorage.setItem('s', localStorage.getItem('s'))
  }
  if (!sessionStorage.getItem('s')) {
    localStorage.removeItem('thoughtLine')
  }
  const item = sessionStorage.getItem('s')

  if (item) {
    token = localStorage.getItem('thoughtLine')
  }

  return token
}

export function getDataFromSocials(token, setMarkForPublication) {
  return dispatch => {
    axios({
      url: `${URLS.AUTHORIZATION}`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        if (setMarkForPublication) {
          setMarkForPublication(data?.id)
        }

        setLogrocket(data)

        localStorage.setItem('thoughtLine', token)
        localStorage.setItem('id', data?.id)
        setUserSession(true)
        dispatch(setUserInfo(data))
      })
      .catch(err => {
        dispatch(showSnackBar(errorObj))
      })
  }
}

export function setExtraMail(mail, closeFunction) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios({
      url: `${URLS.PROFILE}`,
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        contact_email: mail,
      },
    })
      .then(response => {
        dispatch(setUserInfo(response.data))
        closeFunction()
      })
      .catch(err => {
        dispatch(showSnackBar(errorObj))
      })
  }
}
