import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setPollInfo = payload => ({
  type: ACTIONS.POLL_INFO,
  payload,
})

const setPollsArchive = payload => ({
  type: ACTIONS.POLL_ARCHIVE,
  payload,
})

export function getPollInfo(id, openPopup) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.USER_POLL_INFO}${id}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setPollInfo(response.data))
        openPopup()
      })
      .catch(err => {
        return err
      })
  }
}

export function setPollVote(data, id, refresh, error) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.USER_POLL_INFO}${id}/vote/`, {
      method: 'POST',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
      data,
    })
      .then(response => {
        refresh(id)
      })
      .catch(({ response: { data } }) => {
        error(data?.error)
      })
  }
}

export function getPollArchive(success, loader, path) {
  const token = localStorage.getItem('thoughtLine')
  const endpoing = path ? path : `${URLS.USER_ALL_POLLS}`

  return dispatch => {
    axios(endpoing, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setPollsArchive(response.data))
        success(response.data.results)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}
