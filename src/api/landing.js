import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

const setAllCategories = payload => ({
  type: ACTIONS.ALL_CATEGORIES,
  payload,
})

const setAuthorsSide = payload => ({
  type: ACTIONS.AUTHORS_SIDE,
  payload,
})

const setSearchValue = payload => ({
  type: ACTIONS.SET_SEARCH_VALUE,
  payload,
})

const setId = payload => ({
  type: ACTIONS.CATEGORY_ID,
  payload,
})

const setCategoriesPost = payload => ({
  type: ACTIONS.CATEGORY_POST,
  payload,
})

const UpdateCategoriesPost = payload => ({
  type: ACTIONS.UPDATE_CATEGORY_POST,
  payload,
})

const setTopPosts = payload => ({
  type: ACTIONS.TOP_POSTS,
  payload,
})

const updateTopPost = payload => ({
  type: ACTIONS.UPDATE_TOP_POSTS,
  payload,
})

const clearTopPosts = payload => ({
  type: ACTIONS.CLEAR_TOP_POSTS,
  payload,
})

const setRecomendationPosts = payload => ({
  type: ACTIONS.RECOMENDATION_POSTS,
  payload,
})

const updateRecomendationPosts = payload => ({
  type: ACTIONS.UPDATE_RECOMENDATION_POSTS,
  payload,
})

const setAllPublication = payload => ({
  type: ACTIONS.ALL_PUBLICATIONS,
  payload,
})

const updateAllPublication = payload => ({
  type: ACTIONS.UPDATE_ALL_PUBLICATIONS,
  payload,
})

const setRegionData = payload => ({
  type: ACTIONS.DATA_REGION,
  payload,
})

const updateRegionData = payload => ({
  type: ACTIONS.UPDATE_DATA_REGION,
  payload,
})

const removeAllAuthors = payload => ({
  type: ACTIONS.CLEAR_ALL_AUTHORS,
  payload,
})

const setAllAuthors = payload => ({
  type: ACTIONS.ALL_AUTHORS,
  payload,
})

const updateAuthors = payload => ({
  type: ACTIONS.UPDATE_ALL_AUTHORS,
  payload,
})

const setSearchResult = payload => ({
  type: ACTIONS.SEARCH_DATA,
  payload,
})

const setDefaultSearch = payload => ({
  type: ACTIONS.DEFAULT_SEARCH,
  payload,
})

const setThoughtlineInfo = payload => ({
  type: ACTIONS.THOUGHTLINE_ACTIVITY,
  payload,
})

export function getAllCategories() {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(URLS.CATEGORY_CREATE, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setAllCategories(response.data))
      })
      .catch(err => {
        return err
      })
  }
}

export function setdataCategoryId(id) {
  return dispatch => {
    dispatch(setId(id))
  }
}

export function GetDataCategory(id, filters, loader, emptyCheck) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_CATEGOTY_DATA}${id}${filters}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setCategoriesPost(response.data))
        loader()
        if (emptyCheck) emptyCheck(response.data.results.length > 0)
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function updateDataCategory(id, filters, loader, next) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(next, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(UpdateCategoriesPost(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getDataForLanding(loaderStop, count = 10) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.ALL_PUBLICATIONS}?number=${count}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setAllPublication(response.data))
        loaderStop()
      })
      .catch(err => {
        loaderStop()
        return err
      })
  }
}

export function updateDataForLanding(loaderStop, next) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(next, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(updateAllPublication(response.data))
        loaderStop()
      })
      .catch(err => {
        loaderStop()
        return err
      })
  }
}

export function getAuthors(count, period) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_AUTHORS}${count}${period}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(({ data: { results } }) => {
        dispatch(setAuthorsSide(results))
      })
      .catch(err => {
        return err
      })
  }
}

export function getInfoForLanding() {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.GET_ALL_INFO}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setThoughtlineInfo(response.data))
      })
      .catch(err => {
        return err
      })
  }
}

export function getDataByRegion(id, loader, notEmpty) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_REGION_DATA}${id}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setRegionData(response.data))
        if (notEmpty) notEmpty(response.data.results.length > 0)
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function updateDataByRegion(id, loader, next) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(next, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(updateRegionData(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function filterDataByRegionType(id, filter, loader) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.GET_REGION_DATA}${id}${filter}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(({ data }) => {
        loader()
        dispatch(setRegionData(data))
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function clearTopPost() {
  return dispatch => {
    dispatch(clearTopPosts())
  }
}

export function getTopPosts(searchBy, loader) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.TOP_POSTS}/${searchBy}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setTopPosts(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function updateTopPosts(loader, next) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(next, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(updateTopPost(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function clearAllAuthors() {
  return dispatch => {
    dispatch(removeAllAuthors())
  }
}

export function getAllAuthors(period, loader, count = 10) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.ALL_AUTHORS}/${period}&number=${count}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(({ data }) => {
        dispatch(setAllAuthors(data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function updateAllAuthors(loader, next) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(next, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(updateAuthors(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getRecomendedPostsByThoughtline(loader, count = 10) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.RECOMENDED_POSTS}?count=all${`&number=${count}`}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(setRecomendationPosts(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function updateRecomendedPosts(loader, next) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(next, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        dispatch(updateRecomendationPosts(response.data))
        loader()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function getSearchData(value, loader) {
  const token = localStorage.getItem('thoughtLine')

  return dispatch => {
    axios(`${URLS.SEARCH_DATA}/${value}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(response => {
        loader()
        dispatch(setSearchResult(response.data))
        dispatch(setSearchValue(value))
      })
      .catch(err => {
        loader()
        return err
      })
  }
}

export function setDefaultStore() {
  return dispatch => {
    dispatch(setDefaultSearch())
  }
}
