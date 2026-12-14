import React, { Component } from 'react'
import Modal from 'react-responsive-modal'
import classnames from 'classnames'
import DatePicker, { registerLocale } from 'react-datepicker'
import PropTypes from 'prop-types'
import uk from 'date-fns/locale/uk'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

import { adminCreatePoll } from 'api/admin-poll'

import { calendar, plus } from 'assets/svg'

import 'react-datepicker/dist/react-datepicker.css'
import './style.scss'

class PollPopup extends Component {
  constructor(props) {
    super(props)
    this.state = {
      startDate: new Date(),
      dataNow: new Date(),
      changed: false,
      amountInput: 2,
      errorQuestion: '',
      errorData: false,
    }
    this.data = ''
  }

  handleAddChoice = () => {
    const { amountInput } = this.state
    this.setState({ amountInput: amountInput + 1 })
  }

  handleValidation = ({ choices }) => {
    const { value } = this._question
    let check = false

    if (value.length) {
      this.setState({ errorQuestion: '' })
      check = true
    } else {
      this.setState({ errorQuestion: 'Введіть назву опитування' })
      check = false
    }

    if (this.data.length) {
      this.setState({ errorData: false })
      check = true
    } else {
      this.setState({ errorData: true })
      check = false
    }

    if (!choices.length) {
      check = false
      alert('Добавте варіанти відповіді')
    } else {
      check = true
    }

    return check
  }

  handleRemoveErrorMessage = () => {
    this.setState({ errorQuestion: '' })
  }

  handleCreatePoll = () => {
    const { adminCreatePoll, refresh, onCloseModal } = this.props
    const data = {
      question: this._question.value,
      ended_at: this.data,
      choices: [],
    }
    for (const i in this.refs) {
      const { value } = this.refs[i]
      if (value.length) data.choices.push({ choice: value })
    }

    if (this.handleValidation(data)) {
      adminCreatePoll(data, refresh, onCloseModal)
    }
  }

  handleSetSelectedData = data => {
    data = data.replace(/\//g, '-')
    this.data = data
  }

  handleChange = date => {
    this.setState({
      startDate: date,
      errorData: false,
      changed: true,
    })
  }

  render() {
    const { open, onCloseModal } = this.props
    const { amountInput, errorQuestion } = this.state
    const inputs = []
    for (let i = 1; i <= amountInput; i++) {
      inputs[i] = i
    }
    registerLocale('uk', uk)

    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <section className="adminDiscusion-popup adminPoll-popup">
            <h3 className="adminDiscusion-popup__title">Створити опитування</h3>

            <input
              className="adminDiscusion-popup__input"
              defaultValue=""
              ref={node => (this._question = node)}
              onChange={this.handleRemoveErrorMessage}
              placeholder="Введіть назву"
            />
            <p className="adminDiscussion-question__error">{errorQuestion}</p>

            <div className="datapicker-wrapper">
              <DatePicker
                selected={this.state.startDate}
                onChange={this.handleChange}
                minDate={this.state.dataNow}
                locale="uk"
                className="zzzzzz"
                dateFormat="yyyy/MM/dd"
                customInput={
                  <ExampleCustomInput {...this.state} writeToState={this.handleSetSelectedData} />
                }
              />
            </div>

            <span className="adminPoll-popup__choose">Варіанти відповіді</span>

            {inputs.map((item, index) => {
              return (
                <input
                  className="adminDiscusion-popup__input adminPoll-popup__input"
                  defaultValue=""
                  key={index}
                  ref={`choice${item}`}
                  placeholder={`Варіант ${item}`}
                />
              )
            })}

            <div>
              <div className="adminDiscusion-add__choice" onClick={this.handleAddChoice}>
                <img src={plus} alt="" />
                Додати варіант
              </div>
            </div>

            <div className="adminDiscusion-popup__btns">
              <div className="adminDiscusion-popup__cancel" onClick={onCloseModal}>
                Відмінити
              </div>
              <div className="adminDiscusion-popup__create" onClick={this.handleCreatePoll}>
                Створити
              </div>
            </div>
          </section>
        </Modal>
      </div>
    )
  }
}

class ExampleCustomInput extends Component {
  render() {
    const { value, onClick, changed, writeToState, errorData } = this.props
    const dataClass = classnames('adminPoll-popup__period', { 'dasher-red': errorData })
    if (changed) writeToState(value)

    return (
      <div className={dataClass} onClick={onClick}>
        <img src={calendar} alt="" />
        {changed ? value : 'Період'}
      </div>
    )
  }
}

ExampleCustomInput.propTypes = {
  changed: PropTypes.bool.isRequired,
  writeToState: PropTypes.func.isRequired,
  errorData: PropTypes.bool.isRequired,
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminCreatePoll,
    },
    dispatch
  )

export default withRouter(connect(null, mapDispatchToProps)(PollPopup))

PollPopup.propTypes = {
  adminCreatePoll: PropTypes.func.isRequired,
  refresh: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  // open: PropTypes.bool.isRequired,
}
