import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setDiscussionInfo = payload => ({
  type: ACTIONS.USER_DISCUSSION_INFO,
  payload,
})

export const setDiscussionArchive = payload => ({
  type: ACTIONS.DISCUSSION_ARCHIVE,
  payload,
})

export function getDiscussionInfo(id) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_INFO_DISCUSSION}${id}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setDiscussionInfo(response.data))
      })
      .catch(err => {
        return err
      })
  }
}

export function getDiscussionArchive(success, loader, path) {
  const token = localStorage.getItem('thoughtLine')
  const endpoing = path ? path : `${URLS.USER_ALL_DISCUSSIONS}`
  return dispatch => {
    axios(endpoing, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setDiscussionArchive(response.data))
        success(response.data.results)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function sendCommentToDiscussion(data, success) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.CREATE_DISCUSSION_COMMENT}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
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

export function sendSubcommentToNews(data, success) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.CREATE_DISCUSSION_SUBCOMMENT}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
