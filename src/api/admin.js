import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setAllAdmins = payload => ({
  type: ACTIONS.ALL_ADMINS,
  payload,
})

export const setNotifications = payload => ({
  type: ACTIONS.ADMIN_POST_NOTIFICATION,
  payload,
})

export const setMessageNotification = payload => ({
  type: ACTIONS.ADMIN_MESSAGE_NOTIFICATION,
  payload,
})

export const setMessageSearch = payload => ({
  type: ACTIONS.ADMIN_MESSAGE_SEARCH,
  payload,
})

export const setUserMessages = payload => ({
  type: ACTIONS.SET_USER_MESSAGES,
  payload,
})

const setAllUsers = payload => ({
  type: ACTIONS.ALL_USERS,
  payload,
})

const setDiscusionInfo = payload => ({
  type: ACTIONS.ADMIN_DISCUSION_INFO,
  payload,
})

const setAllNews = payload => ({
  type: ACTIONS.ALL_ADMIN_NEWS,
  payload,
})

export function inviteAdmin(data, success, close, sendMail) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_INVITE}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        success()
        sendMail(data.username)
      })
      .catch(err => {
        success()
        close()
        return err
      })
  }
}

export function getAllAdminsList(success, path) {
  const ednpoint = !path ? `${URLS.ADMIN_GET_ADMINS}` : path
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: ednpoint,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setAllAdmins(response.data))
        success(response.data.results)
      })
      .catch(err => {
        return err
      })
  }
}

export function getAllUsersList(success, loader, path) {
  const ednpoint = path ? path : `${URLS.ADMIN_GET_USERS}`
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: ednpoint,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setAllUsers(response.data))
        success(response.data.results)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getAllBlockedUsers(success, loader, path) {
  const endpoint = !path ? `${URLS.ADMIN_GET_BLOCKED_USERS}` : path
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: endpoint,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setAllUsers(response.data))
        success(response.data.results)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function adminRemoveSomeone(data, refresh) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_REMOVE_SOMEONE}`,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id: data,
      },
    })
      .then(response => {
        refresh()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminBlockSomeone(data, action, refresh) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_BLOCK_SOMEONE}`,
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id: data,
        action,
      },
    })
      .then(response => {
        refresh()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminBlockUser(data, action, refresh) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_BLOCK_USERS}`,
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        id: data,
        action,
      },
    })
      .then(response => {
        refresh()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminImportFile(type) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_EXPORT_FILE}${type}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: 'blob', // important
    })
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `thoughtLine-users.${type}`)
        document.body.appendChild(link)
        link.click()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminGetAllNews(success, path) {
  const token = localStorage.getItem('access')
  const endpoint = !path ? `${URLS.ADMIN_GET_ALL_NEWS}` : path

  return dispatch => {
    axios({
      url: endpoint,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setAllNews(response.data))
        success(response.data.results)
      })
      .catch(err => {
        return err
      })
  }
}

export function adminDiscusionInfo(id, loader) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_DISCUSION_INFO}${id}/`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setDiscusionInfo(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function sendMessageToUser(data, loader, closePopup) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios(`${URLS.ADMIN_USER_MESSAGE}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        loader()
        closePopup()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}
