import React, { Component, Fragment } from 'react'
import classNames from 'classnames'
import PropTypes from 'prop-types'
import Resizer from 'react-image-file-resizer'
import * as R from 'ramda'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import Button from 'components/ui/@Button'
import ErrorPopup from 'components/common/TextEditor/ErrorPopup'
import { PublicationPopup as SuccessLoader, Loader, UniversalInput } from 'components/common'
import CropImage from 'components/common/TextEditor/CropImage'
import Editor from 'components/common/TextEditor/Editor'

import { adminCreateNewNews, adminGetInfoAboutNews, adminDeletePreviwNews } from 'api/admin-news'
import { showSnackBar } from 'api/snackbar'

import { checkOnZero } from 'components/common/Functions/functions'
import getCroppedImg from 'components/common/Functions/useGetCroppedUrl'

import * as SVG from 'assets/svg'

import './style.scss'

class Publication extends Component {
  constructor(props) {
    super(props)
    this._editor = React.createRef()

    this.state = {
      quotes: false,
      open: false,
      mainImage: false,
      imageBorder: false,
      tags: [],
      image: '',
      croppedUrl: '',
      loader: false,
      errorMainImage: '',
      errorPopup: false,
      errorPopupText: '',
      path: '',
      checkStorage: true,
      preview: false,
      newsSuccessDraft: false,
      successData: {
        open: false,
        title: 'Новини',
        path: '/admin/news',
        text: 'Повернутись до новин',
        mainPage: '/admin',
        value1: '',
        value2: '',
      },
      crop: { x: 0, y: 0 },
      zoom: 1,
      croppedAreaPixels: {},
      initialCroppedAreaPixels: undefined,
    }
  }

  onCropChange = crop => {
    this.setState({ crop })
  }

  onCropComplete = (_, croppedAreaPixels) => {
    const { image } = this.state
    const cropped = {
      width: R.propOr(0, 'width', croppedAreaPixels),
      height: R.propOr(0, 'height', croppedAreaPixels),
      x: R.propOr(0, 'x', croppedAreaPixels),
      y: R.propOr(0, 'y', croppedAreaPixels),
    }

    getCroppedImg(image, cropped)
      .then(croppedUrl => this.setCroppedImage(croppedUrl, cropped))
      .catch(e => {
        console.error(e)
        this.setCroppedImage(image, cropped)
      })
  }

  setCroppedImage = (croppedImage, coordinates) => {
    this.setState({
      croppedAreaPixels: { ...coordinates },
      croppedUrl: croppedImage,
    })
  }

  onZoomChange = zoom => {
    this.setState({ zoom })
  }

  handleOpenSuccessPopup = () => {
    const { status, successData } = this.state
    if (status === 'draft') {
      this.setState({
        loader: false,
        successData: {
          ...successData,
          open: true,
          value1: 'Ваша новина була відправлена!',
        },
      })
    } else {
      this.setState({
        loader: false,
        successData: {
          ...successData,
          open: true,
          value1: 'Ваша новина збережена як чернетка!!',
        },
      })
    }
  }

  handleSetErrorPopup = error => {
    this.setState({
      errorPopup: true,
      errorPopupText: error,
    })
  }

  handleErrorPopup = () => {
    const { errorPopup } = this.state
    this.setState({ errorPopup: !errorPopup })
  }

  handleSetPreviewSuccess = ({ id }) => {
    this.handleSetLoaderToFalse()

    sessionStorage.setItem('previewNewsId', id)

    this.props.history.push('/admin/news/preview')
  }

  handlePreview = () => {
    try {
      if (this.handleValidation()) {
        const editor = this._editor.current
        const { image, croppedUrl, tags, croppedAreaPixels } = this.state
        const { width, height, x, y } = croppedAreaPixels
        const { adminCreateNewNews } = this.props

        const data = {
          title: this._title.value.trim(),
          main_image: croppedUrl,
          original_image: image,
          body: editor.innerHTML,
          tags,
          status: 'preview',
          main_image_width: width,
          main_image_height: height,
          main_image_x: x,
          main_image_y: y,
        }

        this.handleSetLoaderToTrue()
        adminCreateNewNews(data, this.handleSetPreviewSuccess, this.handleError)
      }
    } catch (e) {
      console.error(e)
    }
  }

  handleValidation = () => {
    const { mainImage } = this.state
    let title = this._title.value.trim().length
    let img = false
    let success = false

    if (title === 0) {
      this.setState({
        titleError: 'Заповніть будь ласка це поле',
      })
      this.props.showSnackBar({
        open: true,
        message: 'Заповніть будь ласка заголовок',
      })
      title = false
    } else if (title > 120) {
      const message = 'Максимальна довжина заголовка новини становить 120 символів'
      this.setState({
        titleError: message,
      })
      this.props.showSnackBar({
        open: true,
        message,
      })
      title = false
    } else {
      this.setState({
        titleError: '',
      })
      title = true
    }

    if (!mainImage) {
      this.setState({
        imageBorder: true,
        errorMainImage: 'Додайте будь ласка основне зображення',
      })
      this.props.showSnackBar({
        open: true,
        message: 'Додайте будь ласка основне зображення',
      })
      img = false
    } else {
      this.setState({ imageBorder: false, errorMainImage: '' })
      img = true
    }

    if (title && img) {
      success = true
    } else {
      success = false
    }

    return success
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleError = () => {
    this.setState({ loader: false })

    this.props.showSnackBar({
      open: true,
      message: 'Ой, щось пішло не так. Спробуйте пізніше',
      type: 'error',
    })
  }

  handleSendData = status => {
    if (this.handleValidation()) {
      const editor = this._editor.current
      const { image, tags, croppedAreaPixels } = this.state
      const { width, height, x, y } = croppedAreaPixels
      const { adminCreateNewNews } = this.props

      this.setState({ status })

      const data = {
        title: this._title.value.trim(),
        main_image: image,
        body: editor.innerHTML,
        tags,
        status: status,
        main_image_width: width,
        main_image_height: height,
        main_image_x: x,
        main_image_y: y,
      }

      this.handleSetLoaderToTrue()
      adminCreateNewNews(data, this.handleOpenSuccessPopup, this.handleError)
    }
  }

  handleTags = node => (this._tags = node)

  handleAllTags = node => (this._summary = node)

  handleTagClick = () => {
    this._tags.focus()
  }

  handleRemoveTag = value => {
    let { tags } = this.state
    tags = tags.filter(item => item !== value)
    this.setState({ tags: tags })
  }

  handleChangeMainPhoto = e => {
    try {
      const file = e.target.files[0]

      if (file) {
        const convertToKilobytes = file.size / 1000
        if (convertToKilobytes < 2048) {
          const arr = file.name.split('.')
          const type = arr[arr.length - 1].toLowerCase()
          const types = ['png', 'jpg', 'jpeg']
          const imgValid = types.includes(type)

          if (imgValid) {
            const reader = new FileReader()
            reader.onloadend = () => {
              Resizer.imageFileResizer(
                file,
                1035,
                800,
                'JPEG',
                100,
                0,
                uri => {
                  this.setState({
                    image: uri,
                    croppedUrl: uri,
                    mainImage: true,
                    imageBorder: false,
                    errorMainImage: '',
                    croppedAreaPixels: {},
                    initialCroppedAreaPixels: undefined,
                  })
                },
                'base64'
              )
            }

            if (file && imgValid) {
              reader.readAsDataURL(file)
            }

            if (imgValid) {
              this.setState({ file: file })
            }
          } else {
            this.setState({
              image: '',
              croppedUrl: '',
              mainImage: false,
              imageBorder: true,
              errorMainImage: 'Не коректний формат зображення',
            })
          }
        } else {
          this.setState({
            image: '',
            croppedUrl: '',
            mainImage: false,
            imageBorder: true,
            errorMainImage: 'Надто велике зображення',
          })
        }
      }
    } catch (e) {
      console.error(`Error: ${e}`)
    }
  }

  handleSetPreviewResponse = data => {
    const { adminDeletePreviwNews } = this.props
    const previewNewsId = sessionStorage.getItem('previewNewsId')

    const { original_image, main_image, title, tags, body } = data

    const width = R.propOr(0, 'main_image_width', data),
      height = R.propOr(0, 'main_image_height', data),
      x = R.propOr(0, 'main_image_x', data),
      y = R.propOr(0, 'main_image_y', data)

    const cropped = {
      width,
      height,
      x,
      y,
    }

    const validData = checkOnZero(cropped)

    this._title.value = title
    this._editor.current.innerHTML = body
    this.setState({
      image: original_image,
      croppedUrl: main_image,
      checkStorage: false,
      tags,
      mainImage: true,
      initialCroppedAreaPixels: validData ? { ...cropped } : undefined,
      croppedAreaPixels: { ...cropped },
    })

    adminDeletePreviwNews(previewNewsId, this.handleSetLoaderToFalse)
    sessionStorage.removeItem('previewNewsId')
  }

  componentDidMount() {
    try {
      const previewNewsId = sessionStorage.getItem('previewNewsId')
      const inputTags = this._tags

      const tab = 9
      const space = 13
      const enter = 32

      if (previewNewsId) {
        const { adminGetInfoAboutNews } = this.props
        adminGetInfoAboutNews(
          previewNewsId,
          this.handleSetLoaderToFalse,
          this.handleSetPreviewResponse
        )
      }

      inputTags.addEventListener('keydown', e => {
        if (e.keyCode === tab || e.keyCode === space || e.keyCode === enter) {
          const { tags } = this.state
          let value = this._tags.value.trim()
          value = value.replace(new RegExp(' ', 'g'), '')
          const exist = tags.includes(value)
          if (value.length >= 2 && value.length <= 25 && !exist && tags.length < 10) {
            const arr = [...tags, value]
            this.setState({ tags: arr })
          }

          if (value.length > 25) {
            this.handleSetErrorPopup('Максимальна довжина тега складає 25 символів')
          }

          if (tags.length === 10) {
            this.handleSetErrorPopup('Досягнуто максимальну кількість тегів')
          }

          this._tags.value = ''
        }
      })
    } catch (e) {
      console.error(`error in mounting: ${e}`)
      return e
    }
  }

  render() {
    const { errorPopup, errorPopupText, loader, successData, initialCroppedAreaPixels } = this.state
    const { crop, zoom } = this.state
    const { tags, image, titleError, imageBorder, errorMainImage, mainImage } = this.state //data for editor

    const cropClass = classNames('crop-container ', { 'dasher-red': imageBorder })

    return (
      <Fragment>
        <section className="adminNews-create">
          <UniversalInput
            text="Заголовок"
            type="text"
            errorMesage={titleError}
            refs={node => (this._title = node)}
          />

          <CropImage
            cropClass={cropClass}
            image={image}
            crop={crop}
            zoom={zoom}
            onCropChange={this.onCropChange}
            onCropComplete={this.onCropComplete}
            onZoomChange={this.onZoomChange}
            initialCAP={initialCroppedAreaPixels}
            handleChangeMainPhoto={this.handleChangeMainPhoto}
            mainImage={mainImage}
            errorMainImage={errorMainImage}
          />

          <div className="newPassError" style={{ minHeight: '20px' }}></div>

          <div className="editor-wrapper edit-true">
            <Editor handleSetError={this.handleSetErrorPopup} editorRef={this._editor} />

            <label className="tags-label">Теги (додайте до 10)</label>
            <div className="tag-block" onClick={this.handleTagClick}>
              {tags.map((item, index) => {
                return (
                  <span key={index} className="tag-container">
                    {item}
                    <img
                      className="tag-container__img"
                      src={SVG.close}
                      alt=""
                      title="видалити"
                      onClick={() => this.handleRemoveTag(item)}
                    />
                  </span>
                )
              })}
              <input ref={this.handleTags} className="tags-input" />
            </div>

            <div className="editor-save__btns">
              <div className="save-changes">
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => this.handleSendData('draft')}
                >
                  Зберегти в чернетках
                </Button>
              </div>
              <div className="save-changes">
                <Button variant="outlined" color="primary" onClick={this.handlePreview}>
                  Попередній перегляд
                </Button>
              </div>
              <div className="save-changes">
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => this.handleSendData('published')}
                >
                  Створити новину
                </Button>
              </div>
            </div>
          </div>

          <ErrorPopup
            open={errorPopup}
            onCloseModal={this.handleErrorPopup}
            text={errorPopupText}
          />

          {loader ? <Loader /> : null}

          {successData.open ? (
            <SuccessLoader
              open={successData.open}
              onCloseModal={() => {}}
              title={successData.title}
              path={successData.path}
              text={successData.text}
              mainPage="/"
              value1={successData.value1}
              value2={successData.value2}
            />
          ) : null}
        </section>
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminInfo: state.adminAuth,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      adminCreateNewNews,
      showSnackBar,
      adminGetInfoAboutNews,
      adminDeletePreviwNews,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Publication))

Publication.propTypes = {
  adminCreateNewNews: PropTypes.func.isRequired,
}
