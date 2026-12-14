import React, { Component } from 'react'
import classNames from 'classnames'
import PropTypes from 'prop-types'
import Resizer from 'react-image-file-resizer'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import UniversalTextArea from 'components/common/UniversalTextArea'
import UniversalSelect from 'components/common/UniversalSelect'
import ErrorPopup from 'components/common/TextEditor/ErrorPopup'
import { Loader, ReturnBack, UniversalInput } from 'components/common'
import Button from 'components/ui/@Button'

import { regions } from './regions'

import { showSnackBar } from 'api/snackbar'
import { SettingUserProfile, SettingUserPhoto } from 'api/userAction'
import * as icons from 'assets/svg'

import './style.scss'

class Setting extends Component {
  constructor(props) {
    super(props)
    this.state = {
      image: '',
      progress: false,
      errorArea: false,
      changed: false,
      file: null,
      name: '',
      lastname: '',
      book: '',
      film: '',
      hobbyError: '',
      credoError: '',
      loader: false,
      errorPopup: false,
      errorPopupText: '',
    }
  }

  handleErrorPopup = () => {
    this.setState({ errorPopup: false })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleCheckValidation = () => {
    let name = this._name
    let lastname = this._last_name
    let success = false
    let desc = this._desc.value
    let book = this._book.value
    let film = this._film.value
    let hobby = this._hobby.value
    let credo = this._credo.value

    if (name.value.length === 0) {
      name = false
      this.setState({ name: 'Заповніть будь ласка це поле' })
    } else if (!name.validity.valid) {
      name = false
      this.setState({ name: 'Тільки літери (від 2 до 30 літер)' })
    } else {
      name = true
      this.setState({ name: '' })
    }

    if (lastname.value.length === 0) {
      lastname = false
      this.setState({ lastName: 'Заповніть будь ласка це поле' })
    } else if (!lastname.validity.valid) {
      lastname = false
      this.setState({ lastName: 'Тільки літери (від 2 до 30 літер)' })
    } else {
      lastname = true
      this.setState({ lastName: '' })
    }

    if (desc.length >= 1000) {
      desc = false
      this.setState({ errorArea: true })
    } else {
      desc = true
      this.setState({ errorArea: false })
    }

    if (book.length >= 1000) {
      book = false
      this.setState({ book: 'Літери, цифри, знаки – до 1000 символів' })
    } else {
      book = true
      this.setState({ book: '' })
    }

    if (film.length >= 1000) {
      film = false
      this.setState({ film: 'Літери, цифри, знаки – до 1000 символів' })
    } else {
      film = true
      this.setState({ film: '' })
    }

    if (hobby.length >= 1000) {
      hobby = false
      this.setState({ hobbyError: 'Літери, цифри, знаки – до 1000 символів' })
    } else {
      hobby = true
      this.setState({ hobbyError: '' })
    }

    if (credo.length >= 1000) {
      credo = false
      this.setState({ credoError: 'Літери, цифри, знаки – до 1000 символів' })
    } else {
      credo = true
      this.setState({ credoError: '' })
    }

    if (name && lastname && desc && book && film && hobby && credo) {
      success = true

      this.setState({
        name: '',
        lastName: '',
        errorArea: false,
        book: '',
        film: '',
        hobbyError: '',
        credoError: '',
      })
    }

    return success
  }

  handleChangePhoto = e => {
    try {
      const file = e.target.files[0]

      if (file) {
        const convertToKilobytes = file.size / 1000
        if (convertToKilobytes < 2048) {
          const arr = file.name.split('.')
          const type = arr[arr.length - 1].toLowerCase()
          const types = ['png', 'jpg', 'jpeg']
          const imgValid = types.includes(type)

          const reader = new FileReader()
          reader.onloadend = () => {
            reader.onloadend = () => {
              Resizer.imageFileResizer(
                file,
                250,
                800,
                'JPEG',
                100,
                0,
                uri => {
                  this.setState({ image: uri })
                },
                'base64'
              )
            }
          }
          if (file && imgValid) {
            reader.readAsDataURL(file)
          }

          if (imgValid) {
            this.setState({ file: file, changed: true })
          } else {
            this.setState({
              errorPopup: true,
              errorPopupText: 'Не коректний формат зображення',
            })
          }
        } else {
          this.setState({
            errorPopup: true,
            errorPopupText: 'Надто велике зображення. Максимальний розмір зображення - 2МБ',
          })
        }
      }
    } catch (e) {
      console.error(`Error: ${e}`)
    }
  }

  handleSetUserData = () => {
    if (this.handleCheckValidation()) {
      const { SettingUserProfile, SettingUserPhoto } = this.props
      const { file, changed } = this.state
      const formData = new FormData()
      formData.append('avatar', file)

      const data = {
        first_name: this._name.value,
        last_name: this._last_name.value,
        favorite_book: this._book.value,
        favorite_film: this._film.value,
        region: this._regions.value,
        description: this._desc.value,
        hobby: this._hobby.value,
        credo: this._credo.value,
      }

      this.handleSetLoaderToTrue()
      this.setState({ progress: true })
      SettingUserProfile(data, this.handleSetLoaderToFalse, this.handleSetSavedMessages)

      if (changed) {
        setTimeout(() => {
          this.handleSetLoaderToTrue()
          SettingUserPhoto(formData, this.handleSetLoaderToFalse, this.handleSetSavedMessages)
        }, 100)
      }

      this.setState({ changed: false })
    }
  }

  handleSetSavedMessages = () => {
    this.props.showSnackBar({
      open: true,
      message: 'Всі зміни успішно збережено!',
      type: 'success',
    })
    this.setState({ progress: false })
  }

  render() {
    const {
      errorArea,
      book,
      film,
      hobbyError,
      credoError,
      name,
      lastName,
      progress,
      image,
      loader,
      errorPopup,
      errorPopupText,
    } = this.state
    const {
      author_position,
      description,
      hobby,
      favorite_book,
      favorite_film,
      credo,
    } = this.props.userData
    let { avatar } = this.props.userData
    const { first_name, last_name, region } = this.props.userData
    const { amount } = this.props.allAuthors

    const imgClass = classNames('setting-type__photo')

    if (image) {
      avatar = image
    }

    if (avatar) {
      return (
        <div className="setting-page">
          <div className="setting-back__wrapper">
            <ReturnBack title="Налаштування" />
          </div>

          <div className="setting-photo">
            <div className="setting-photo__block">
              <img className="setting-photo__img" src={avatar} alt="" />
            </div>

            <label className="uploadBtnWrap" htmlFor="thefile">
              <input type="file" id="thefile" onChange={this.handleChangePhoto} />
              <span className="btn">Змінити фото профіля</span>
            </label>

            <p className={imgClass}>(jpg, jpeg, png)</p>

            <div className="setting-position">
              <img className="setting-position__star" src={icons.star} alt="" />
              <span className="setting-curent__position">
                {author_position + 1} місце з {amount} авторів
              </span>
            </div>
          </div>

          <section className="setting-info">
            <h3 className="setting-private">Особиста інформація</h3>

            <UniversalInput
              text="Ім'я"
              type="text"
              errorMesage={name}
              value={first_name}
              refs={node => (this._name = node)}
              pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,30}"
            />

            <UniversalInput
              text="Прізвище"
              type="text"
              value={last_name}
              errorMesage={lastName}
              refs={node => (this._last_name = node)}
              pattern="[A-Za-zА-Яа-яЇїІіЄєЁёҐґ]{2,30}"
            />

            <UniversalTextArea
              message="Літери, цифри, знаки – до 1000 символів"
              text="Про мене"
              value={description}
              error={errorArea}
              refs={node => (this._desc = node)}
            />

            <UniversalSelect
              text="Регіон"
              value={region}
              name={true}
              refs={node => (this._regions = node)}
              regions={regions}
            />

            <UniversalInput
              text="Улюблена книга"
              type="text"
              errorMesage={book}
              value={favorite_book}
              refs={node => (this._book = node)}
            />

            <UniversalInput
              text="Улюблений фільм"
              type="text"
              errorMesage={film}
              value={favorite_film}
              refs={node => (this._film = node)}
            />

            <UniversalInput
              text="Хоббі"
              type="text"
              errorMesage={hobbyError}
              value={hobby}
              refs={node => (this._hobby = node)}
            />

            <UniversalInput
              text="Життєве кредо"
              type="text"
              errorMesage={credoError}
              value={credo}
              refs={node => (this._credo = node)}
            />

            <Button
              onClick={this.handleSetUserData}
              variant="contained"
              color="primary"
              disabled={progress ? true : false}
            >
              Зберегти зміни
            </Button>
            {loader ? <Loader /> : null}
            <ErrorPopup
              open={errorPopup}
              onCloseModal={this.handleErrorPopup}
              text={errorPopupText}
            />
          </section>
        </div>
      )
    }
    return ''
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    allAuthors: state.amountAuthors,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      SettingUserProfile,
      SettingUserPhoto,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Setting))

Setting.propTypes = {
  userData: PropTypes.object.isRequired,
  allAuthors: PropTypes.object.isRequired,
  SettingUserPhoto: PropTypes.func.isRequired,
  SettingUserProfile: PropTypes.func.isRequired,
}
