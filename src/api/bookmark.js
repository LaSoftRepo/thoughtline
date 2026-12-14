import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setBookmarks = payload => ({
  type: ACTIONS.POST_TO_BOOKMARK,
  payload,
})
export const setBookmarsAuthors = payload => ({
  type: ACTIONS.AUTHOR_TO_BOOKMARK,
  payload,
})

export function getAllPostBookmark(success, loader, path) {
  const token = localStorage.getItem('thoughtLine')
  const patendPoint = path ? path : `${URLS.ADD_PUBLICATION_TO_FAVORITE}`

  return dispatch => {
    axios(patendPoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setBookmarks(response.data))
        success(response.data)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getBookmarkByCategory(id, loader) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_BOOKMARKS_BY_CATEGORY}${id}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setBookmarks(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getAllAuthorsBookmark(success, path) {
  const token = localStorage.getItem('thoughtLine')
  const endpoint = path ? path : `${URLS.ADD_AUTHOR_TO_FAVORITE}`
  return dispatch => {
    axios(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setBookmarsAuthors(response.data))
        success(response.data)
      })
      .catch(err => {
        return err
      })
  }
}
