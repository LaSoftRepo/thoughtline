import { month } from '../../Settings/Draft/Publication/Post/mounth'

export function setTextToPublication(count) {
  let value = ''
  const newCount = (count + '').split('').slice(-1).pop() * 1
  if (newCount === 0 || (newCount >= 5 && newCount <= 9) || (count > 10 && count <= 14)) {
    value = 'Публікацій'
  } else if (newCount === 1) {
    value = 'Публікація'
  } else {
    value = 'Публікації'
  }
  return value
}

export function setTextToMark(count) {
  let value = ''
  const newCount = (count + '').split('').slice(-1).pop() * 1
  if (newCount === 0 || (newCount >= 5 && newCount <= 9) || (count > 10 && count <= 14)) {
    value = 'оцінок'
  } else if (newCount === 1) {
    value = 'оцінка'
  } else {
    value = 'оцінки'
  }
  return value
}

export function convertTime(time) {
  if (time) {
    const data = time.split('T')

    let period = data[0].split('-').reverse()
    const value = month.filter(item => item.number === period[1])
    const times = data[1].split('.')[0].split(':').slice(0, 2).join(':')
    period[1] = value[0].value
    period = period.join(' ')

    return period + ' ' + times
  } else {
    return ''
  }
}

export function numberAndMounth(time) {
  if (time) {
    const data = time.split('T')[0].split('-').reverse().slice(0, 2)
    const value = month.filter(item => item.number === data[1])[0].value
    data[1] = value

    return data.join(' ')
  }
}

export function convertData(time) {
  const data = time.split('T')
  const retult = data[0].split('-').reverse()

  return retult.join('.')
}

export function changeOnHTTPS(http) {
  if (http) {
    const data = http.split(':')
    data[0] = 'https'

    return data.join(':')
  }
  return http
}

export function checkOnZero({ width, height }) {
  if (width === 0 || height === 0) return false
  return true
}

export const removeEmptyTags = editor => {
  try {
    const emptyTags = editor.getElementsByTagName('p')

    for (let i = emptyTags.length - 1; i >= 0; i--) {
      if (emptyTags[i].textContent.trim().length === 0) {
        editor.removeChild(emptyTags[i])
      }
    }
  } catch (e) {
    return e
  }
}
