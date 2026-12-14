import * as ACTIONS from '../../constans/actions'

const initialState = {
  //default state
  amount: undefined,
}

export default function amountAuthors(state = initialState, { type, payload }) {
  if (type === ACTIONS.AMOUNT_AUTHORS) {
    return payload
  }
  return state
}
