import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setAdminPolls = payload => ({
  type: ACTIONS.ADMIN_POLLS,
  payload,
})

const setPollInfo = payload => ({
  type: ACTIONS.ADMIN_POLL_INFO,
  payload,
})

export function adminCreatePoll(data, refresh, onClose) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_CREATE_POLL}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        refresh()
        onClose()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminEditPoll(id, data, refresh, close) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_POLL_INFO}${id}/edit/`,
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        refresh()
        close()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminGetAllPoll(success, loader, path) {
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
        loader()
        dispatch(setAdminPolls(response.data))
        success(response.data.results)
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function adminArchivePoll(data, id, refresh) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_ARCHIVE_POLL}${id}/edit/`,
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        refresh()
      })

      .catch(err => {
        return err
      })
  }
}

export function adminPollInfo(id, popup) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios({
      url: `${URLS.ADMIN_POLL_INFO}${id}/results/`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        popup(response.data)
        dispatch(setPollInfo(response.data))
      })
      .catch(err => {
        return err
      })
  }
}
