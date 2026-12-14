import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import Modal from 'react-responsive-modal'
import classnames from 'classnames'
import DatePicker, { registerLocale } from 'react-datepicker'
import uk from 'date-fns/locale/uk'
import PropTypes from 'prop-types'

import { adminEditPoll, adminPollInfo } from '../../../../api/admin-poll'

import { calendar, plus } from 'assets/svg'

import 'react-datepicker/dist/react-datepicker.css'

class PollPopup extends Component {
  constructor(props) {
    super(props)
    this.state = {
      startDate: new Date(),
      dataNow: new Date(),
      changed: false,
      errorQuestion: '',
      data: {},
      choices: [],
    }
    this.data = ''
  }

  handleAddChoice = () => {
    const { choices } = this.state
    this.setState({ choices: [...choices, {}] })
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
    const { adminEditPoll, curentPoll, refresh, onCloseModal } = this.props
    const { changed } = this.state
    const { period } = this.props.pollInfo
    const data = {
      question: this._question.value,
      ended_at: changed ? this.data : period.ended_at,
      choices: [],
    }

    for (const i in this.refs) {
      const { value, id } = this.refs[i]
      if (value.length && id) data.choices.push({ choice: value, id })
      else if (value.length) data.choices.push({ choice: value })
    }

    if (this.handleValidation(data)) {
      adminEditPoll(curentPoll, data, refresh, onCloseModal)
    }
  }

  handleSetSelectedData = data => {
    data = data.replace(/\//g, '-')
    this.data = data
  }

  handleChange = date => {
    this.setState({
      startDate: date,
      changed: true,
    })
  }

  handleSetData = data => {
    this.setState({ data, choices: data.choices })
  }

  componentDidMount() {
    const { adminPollInfo, curentPoll } = this.props
    adminPollInfo(curentPoll, this.handleSetData)
  }

  render() {
    const { open, onCloseModal } = this.props
    const { choices, errorQuestion, data } = this.state
    const { question, period } = data

    registerLocale('uk', uk)

    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <section className="adminDiscusion-popup adminPoll-popup">
            <h3 className="adminDiscusion-popup__title">Редагувати опитування</h3>

            <input
              className="adminDiscusion-popup__input"
              defaultValue={question}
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
                dateFormat="yyyy/MM/dd"
                customInput={
                  <ExampleCustomInput
                    {...this.state}
                    writeToState={this.handleSetSelectedData}
                    period={period}
                  />
                }
              />
            </div>

            <span className="adminPoll-popup__choose">Варіанти відповіді</span>

            {choices && choices.length
              ? choices.map((item, index) => {
                  return (
                    <input
                      className="adminDiscusion-popup__input adminPoll-popup__input"
                      defaultValue={item ? item.choice : ''}
                      key={index}
                      id={item.id}
                      ref={`choice${index + 1}`}
                      placeholder={`Варіант ${index}`}
                    />
                  )
                })
              : null}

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
                Зберегти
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
    const { value, onClick, changed, writeToState, period } = this.props
    const dataClass = classnames('adminPoll-popup__period')
    const endPeriod = period ? period.ended_at.replace(/-/g, '/') : 'Період'
    if (changed) writeToState(value)

    return (
      <div className={dataClass} onClick={onClick}>
        <img src={calendar} alt="" />
        {changed ? value : endPeriod}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    pollInfo: state.adminPollInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminEditPoll,
      adminPollInfo,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(PollPopup))

PollPopup.propTypes = {
  adminPollInfo: PropTypes.func.isRequired,
  adminEditPoll: PropTypes.func.isRequired,
  refresh: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  pollInfo: PropTypes.object.isRequired,
  curentPoll: PropTypes.number.isRequired,
  open: PropTypes.bool.isRequired,
}
