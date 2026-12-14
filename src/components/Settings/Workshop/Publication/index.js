import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import { Beforeunload } from 'react-beforeunload'

import { getAllCategories } from 'api/workshop-action'

import Button from 'components/ui/@Button'
import { Example, TextEditor } from 'components/common'

import './style.scss'

class Publication extends Component {
  state = {
    open: false,
  }

  handleSetExamplePopup = () => {
    const { open } = this.state
    this.setState({ open: !open })
  }

  render() {
    const { open } = this.state
    return (
      <Beforeunload
        onBeforeunload={() =>
          'Ви впевнені, що хочете покинути цю сторінку? Всі ваші зміни не будуть збережені!'
        }
      >
        <div className="example-wrapper">
          <Button variant="contained" color="primary" onClick={this.handleSetExamplePopup}>
            Подивитись приклад
          </Button>
        </div>
        <div className="workshop-container">
          <div className="editor-container">
            <TextEditor />
          </div>
        </div>
        <Example open={open} onCloseModal={this.handleSetExamplePopup} />
      </Beforeunload>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
  }
}
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllCategories,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Publication))
