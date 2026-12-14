import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setPostInfo = payload => ({
  type: ACTIONS.PUBLICATION_DATA,
  payload,
})

export const cleartPost = () => ({
  type: ACTIONS.PUBLICATION_DATA_REMOVE,
  payload: {},
})

export const setRecomendedPost = payload => ({
  type: ACTIONS.RECOMENDED_POSTS,
  payload,
})

export function getPublicationData(id, loader, error) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_POST_BY_ID}${id}/`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(({ data }) => {
        dispatch(setPostInfo(data))
        loader()
      })
      .catch(err => {
        error()
        dispatch(
          setPostInfo({
            error: true,
          })
        )
        return err
      })
  }
}

export function getRecomendedPosts(id) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_RECOMENDED_POSTS}${id}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setRecomendedPost(response.data))
      })
      .catch(err => {
        return err
      })
  }
}

export function setPublicationMark(data, refresh) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.SET_PUBLICATION_MARK}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      data,
    })
      .then(response => {
        refresh() //refresh - refresh page with curent params
        return response
      })
      .catch(err => {
        return err
      })
  }
}

export function setUnauthorizePublication(data) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.SET_PUBLICATION_MARK}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      data,
    }).catch(err => {
      return err
    })
  }
}

export function sendCommentToPublication(data, success) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.SET_COMMENTS}`, {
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

export function sendSubcommentToPublication(data, success) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.SET_ANSWER_TO_PUBLICATIOM}`, {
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
