import * as URLS from '../constans/links'
import axios from 'axios'

export function adminSearchMessage(search, success) {
  const token = localStorage.getItem('access')

  return dispatch => {
    axios({
      url: `${URLS.ADMIN_SEARCH_MESSAGES}?search=${search}`,
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        success(response.data)
      })
      .catch(err => {
        return err
      })
  }
}
