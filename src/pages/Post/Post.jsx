import React, { Component } from 'react'

import Publication from 'components/Publication'

export default class Profile extends Component {
  render() {
    const { id } = this.props.match.params

    return (
      <>
        <Publication id={id} />
      </>
    )
  }
}
