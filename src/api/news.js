import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setNewsInfo = payload => ({
  type: ACTIONS.NEWS_INFO,
  payload,
})

const setAllNews = payload => ({
  type: ACTIONS.ALL_NEWS,
  payload,
})

const clearNews = payload => ({
  type: ACTIONS.CLEAR_NEWS,
  payload,
})

export function clearAllNews() {
  return dispatch => {
    dispatch(clearNews())
  }
}

export function getAllNews(success, loader, url) {
  const token = localStorage.getItem('thoughtLine')
  const endPoint = url ? url : `${URLS.GET_ALL_NEWS}`

  return dispatch => {
    axios(endPoint, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        loader()
        dispatch(setAllNews(response.data))
        success(response.data)
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getNewsInfo(id, loader) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_NEWS_INFO}/${id}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        loader()
        dispatch(setNewsInfo(response.data))
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function sendCommentToNews(data, success) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.NEWS_COMMENTS}`, {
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
    axios(`${URLS.SET_ANSWER_TO_NEWS}`, {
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
