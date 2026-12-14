import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setAllDrafts = payload => ({
  type: ACTIONS.ALL_DRAFTS,
  payload,
})

export function getAllDrafts(loader) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_ALL_DRAFTS}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        loader()
        dispatch(setAllDrafts(response.data))
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function sortDraftBy(type, loader) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_ALL_DRAFTS}&${type}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        loader()
        dispatch(setAllDrafts(response.data))
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getCategoryDrafts(id, loader) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_ONE_DRAFT}${id}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        loader()
        dispatch(setAllDrafts(response.data))
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function removeDraft(id, loader, allDrafts) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.DELETE_DRAFT}${id}/`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        loader()
        allDrafts()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}
