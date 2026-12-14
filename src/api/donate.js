import axios from 'axios'

import * as URLS from '../constans/links'
import * as ACTIONS from '../constans/actions'

export const dispatchDonateAmount = payload => ({
  type: ACTIONS.SET_DONATE,
  payload,
})

export function getDonateAmount() {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.DONATE_AMOUNT}`, {
      method: 'GET',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then(({ data }) => {
        dispatch(dispatchDonateAmount(data?.amount__sum))
      })
      .catch(err => {
        return err
      })
  }
}

export function updateDonateAmount(data, getData) {
  const token = localStorage.getItem('thoughtLine')
  return dispatch => {
    axios(`${URLS.DONATE_AMOUNT}`, {
      method: 'POST',
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
      },
      data,
    })
      .then(() => {
        getData()
      })
      .catch(err => {
        return err
      })
  }
}
