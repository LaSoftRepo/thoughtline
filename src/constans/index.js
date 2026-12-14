import * as SVG from 'assets/svg'

export { default as ERRORS } from './errors'
export { default as initialState } from './initialState'

export const MAX_LENGTH = 5000

export const TYPES = {
  article: { title: 'Публікації', icon: SVG.icoPublication },
  longread: { title: 'Лонгріди', icon: SVG.icoLongread },
  test: { title: 'Тести', icon: SVG.icoTest },
}
