import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'
import axios from 'axios'

const setOneNews = payload => ({
  type: ACTIONS.ADMIN_EDIT_NEWS,
  payload,
})

export function adminCreateNewNews(data, success, error) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_CREATE_NEWS}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(({ data }) => {
        setTimeout(() => success(data), 2000)
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function adminDeletePreviwNews(id, loader) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_REMOVE_PREVIEW}${id}`,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(() => {
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function adminRemoveNews(id, refresh, loader) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_EDIT_NEWS}/${id}`,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        refresh()
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function adminGetInfoAboutNews(id, loader, success) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_EDIT_NEWS}/${id}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        loader()
        dispatch(setOneNews(data))
        success(data)
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function adminEditNews(data, id, loader, error) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_EDIT_NEWS}/${id}/`,
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(() => {
        loader()
      })
      .catch(err => {
        error()
        return err
      })
  }
}
