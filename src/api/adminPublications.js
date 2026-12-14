import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setDataPublications = payload => ({
  type: ACTIONS.ADMIN_DATA_PUBLICATION,
  payload,
})

const setAdminPostInfo = payload => ({
  type: ACTIONS.ADMIN_POST_INFO,
  payload,
})

const setAllCategories = payload => ({
  type: ACTIONS.ADMIN_ALL_CATEGORIES,
  payload,
})

export function GetAllCategoriesForAdmin(success) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios(URLS.ADMIN_GET_CATEGORIES, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setAllCategories(response.data))
        success(response.data)
      })
      .catch(err => {
        return err
      })
  }
}

export function adminGetDataPublications(success, loader, path) {
  const token = localStorage.getItem('access')
  const endpoint = !path ? URLS.ADMIN_DATA_PUBLICATION : path

  return dispatch => {
    axios({
      url: endpoint,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        dispatch(setDataPublications(response.data))
        success(response.data.results, response.data.count)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function createDraftPublication(data, success, error) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios(`${URLS.ADMIN_POST_PREVIEW}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(({ data }) => {
        success(data)
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function getUserDraftPublication(id, resolve, reject) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios(`${URLS.GET_USER_PUBLICATION}/${id}/`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        resolve(data)
      })
      .catch(err => {
        reject()
        return err
      })
  }
}

export function removeDraft(id, loader, allDrafts) {
  const token = localStorage.getItem('access')
  return dispatch => {
    axios(`${URLS.ADMIN_POST_INFO}${id}/edit/`, {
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

export function adminGetDataOnePost(id, success, error) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_POST_INFO}${id}/edit/`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(({ data }) => {
        dispatch(setAdminPostInfo(data))
        success(data)
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function adminEditThisPost(id, data, openPopup, error) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_POST_INFO}${id}/edit/`,
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(({ data }) => {
        openPopup(data)
      })
      .catch(err => {
        error()
        return err
      })
  }
}

export function adminCreateComment(data, refresh) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_POST_CREATE_COMMENT}`,
      method: 'POST',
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

export function adminRemoveComment(id, remove) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_POST_DELETE_COMMENT}${id}/delete/`,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        remove()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminRemoveCategory(id, success) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_REMOVE_CATEGORY}${id}/delete/`,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        success()
      })
      .catch(err => {
        return err
      })
  }
}

export function adminCreateCategory(categories, reloadData, doEmptyDataState, onClose) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_CREATE_CATEGORY}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        categories,
      },
    })
      .then(response => {
        reloadData()
        doEmptyDataState()
        onClose()
      })
      .catch(err => {
        return err
      })
  }
}
