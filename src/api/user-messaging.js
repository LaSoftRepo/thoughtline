import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const setPostInfo = payload => ({
  type: ACTIONS.PUBLICATION_DATA,
  payload,
})

export function sendMessageToSomeone(data, loader, closePopup) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.USER_CREATE_MESSAGE}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    })
      .then(response => {
        loader()
        closePopup()
      })
      .catch(err => {
        loader()
        return err
      })
  }
}
