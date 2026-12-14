function useSetUnauthorizeRating(data) {
  let unAuthorizedData = localStorage.getItem('unAuthorizedData')
  if (!unAuthorizedData) {
    unAuthorizedData = []
  } else {
    unAuthorizedData = JSON.parse(unAuthorizedData)
  }
  return () => {
    let found = false

    unAuthorizedData.map(item => {
      if (item.publication === data.publication) {
        item.value = data.value
        found = true
      }
      return item
    })

    if (!found) {
      unAuthorizedData.push(data)
    }
    localStorage.setItem("unAuthorizedData", JSON.stringify(unAuthorizedData))
  }
}

export default useSetUnauthorizeRating