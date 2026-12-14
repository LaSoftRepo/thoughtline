import * as URLS from '../constans/links'

export const notifications = (data, id, success) => {
  const socket = new WebSocket(`${URLS.NOTIFICAION}/ws/user/${id}/notification/`)

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }
  }

  socket.onerror = function (e) {
    return 'Error'
  }

  socket.onclose = function (e) {
    return 'Error'
  }

  socket.onopen = () => socket.send(JSON.stringify(data))
}

export const userMessageNotifications = (id, data, success) => {
  const socket = new WebSocket(`${URLS.USER_MESSAGE_NOTIFICATION}/${id}/new/messages/`)

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }
  }

  socket.onerror = function (e) {
    return 'Error'
  }

  socket.onclose = function (e) {
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
  }
}

export const userMessageSearch = (id, data, success) => {
  const socket = new WebSocket(`${URLS.USER_MESSAGE_NOTIFICATION}s/${id}/messages/all/`)

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }
  }

  socket.onerror = function (e) {
    return 'Error'
  }

  socket.onclose = function (e) {
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
  }
}

export const userMessages = (id, data, success, setSocket, close, oldSocket) => {
  const socket = new WebSocket(
    `${URLS.USER_MESSAGE_NOTIFICATION}s/${id.myId}/messages/all/?dialog=${id.user}`
  )

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }

    if (setSocket) setSocket(socket)
  }

  socket.onerror = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onclose = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
    if (close) {
      socket.close(1000, 'close')
      if (oldSocket) oldSocket.close(1000, 'close')
    }
  }
}

export const userMessagesMore = (id, data, success, setSocket, close, oldSocket) => {
  const socket = new WebSocket(
    `${URLS.USER_MESSAGE_NOTIFICATION}s/${id.myId}/messages/all/?dialog=${id.user}`
  )
  let count = 1
  socket.onmessage = function (e) {
    if (success && count % 2 !== 0) {
      const data = JSON.parse(e.data)
      success(data)
      count++
    }

    if (setSocket) setSocket(socket)
  }

  socket.onerror = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onclose = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
    if (close) {
      socket.close(1000, 'close')
      if (oldSocket) oldSocket.close(1000, 'close')
    }
  }
}
/*_____________________________________________________________________________*/

export const adminPublicationNotification = (data, success) => {
  const socket = new WebSocket(`${URLS.ADMIN_PUBLICATION_NOTIFICATION}/ws/admin/notification/`)

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }
  }

  socket.onerror = function (e) {
    return 'Error'
  }

  socket.onclose = function (e) {
    return 'Error'
  }

  socket.onopen = () => socket.send(JSON.stringify(data))
}

export const adminMessageNotifications = (socketUrl, data, success) => {
  const socket = new WebSocket(socketUrl)

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }
  }

  socket.onerror = function (e) {
    return 'Error'
  }

  socket.onclose = function (e) {
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
  }
}

export const adminMessages = (id, data, success, setSocket, close, oldSocket) => {
  const socket = new WebSocket(`${URLS.ADMIN_MESSAGE_NEW}?dialog=${id}`)

  socket.onmessage = function (e) {
    if (success) {
      const data = JSON.parse(e.data)
      success(data)
    }

    if (setSocket) setSocket(socket)
  }

  socket.onerror = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onclose = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
    if (close) {
      socket.close(1000, 'close')
      if (oldSocket) oldSocket.close(1000, 'close')
    }
  }
}

export const adminMessagesMore = (id, data, success, setSocket, close, oldSocket) => {
  const socket = new WebSocket(`${URLS.ADMIN_MESSAGE_NEW}?dialog=${id}`)
  let count = 1
  socket.onmessage = function (e) {
    if (success && count % 2 !== 0) {
      const data = JSON.parse(e.data)
      success(data)
      count++
    }

    if (setSocket) setSocket(socket)
  }

  socket.onerror = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onclose = function (e) {
    socket.close(1000, 'close')
    return 'Error'
  }

  socket.onopen = () => {
    socket.send(JSON.stringify(data))
    if (close) {
      socket.close(1000, 'close')
      if (oldSocket) oldSocket.close(1000, 'close')
    }
  }
}
