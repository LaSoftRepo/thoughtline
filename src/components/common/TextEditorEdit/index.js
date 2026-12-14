import React, { Component, Fragment } from 'react'
import classNames from 'classnames'
import Resizer from 'react-image-file-resizer'
import PropTypes from 'prop-types'
import * as R from 'ramda'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import Checkbox from 'components/ui/@Checkbox'
import Button from 'components/ui/@Button'
import Rules from '../../Auth/Rules'
import ErrorPopup from '../TextEditor/ErrorPopup'
import { PublicationPopup as SuccessLoader, Loader, UniversalInput } from 'components/common'
import SelectCategory from '../TextEditor/SelectCategory'
import CropImage from '../TextEditor/CropImage'
import Editor from '../TextEditor/Editor'

import { checkOnZero } from 'components/common/Functions/functions'
import getCroppedImg from 'components/common/Functions/useGetCroppedUrl'

import { showSnackBar } from 'api/snackbar'
import {
  getUserDraftPublication,
  getAllCategories,
  editUserPublication,
  createNewPublication,
} from 'api/workshop-action'
import { removeDraft } from 'api/draft-action'

import { close, down, upTop } from 'assets/svg'

import '../TextEditor/style.scss'

class EditorEdit extends Component {
  constructor(props) {
    super(props)
    this._editor = React.createRef()

    this.state = {
      rules: false,
      mainImage: true,
      imageBorder: false,
      none: true,
      tags: [],
      selectedCategory: '',
      response: {},
      loader: false,
      successData: {
        open: false,
        title: '',
        path: '/',
        text: '',
        mainPage: '/',
        value1: '',
        value2: '',
      },
      errorMainImage: '',
      errorPopup: false,
      errorPopupText: '',
      checkStorage: true,
      preview: false,
      image: '',
      cropepdUrl: '',
      crop: { x: 0, y: 0 },
      zoom: 1,
      croppedAreaPixels: {},
      initialCroppedAreaPixels: undefined,
      checked: true,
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
      .catch(() => this.setCroppedImage(image, cropped))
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

  handleChangeCheckbox = () => {
    const { checked } = this.state
    this.setState({ checked: !checked })
  }

  handlePreview = () => {
    try {
      const { checked } = this.state

      if (this.handleValidation()) {
        const editor = this._editor.current
        const { image, croppedUrl, tags, croppedAreaPixels } = this.state
        const { width, height, x, y } = croppedAreaPixels
        const {
          userData: { id },
          createNewPublication,
        } = this.props
        let { category } = this.state
        category = category.filter(item => item.value === this._category.innerText)[0]

        const data = {
          category: category.id,
          title: this._title.value.trim(),
          main_image: croppedUrl,
          original_image: image,
          body: editor.innerHTML,
          tags,
          author: id,
          type: 'article',
          status: 'preview',
          main_image_width: width,
          main_image_height: height,
          main_image_x: x,
          main_image_y: y,
          checked,
        }

        this.handleSetLoaderToTrue()

        createNewPublication(data, this.handleSetPreviewSuccess, this.handleError)
      }
    } catch (e) {
      console.error(e)
    }
  }

  handleSetPreviewSuccess = ({ id }) => {
    this.handleSetLoaderToFalse()

    sessionStorage.setItem('previewId', id)

    this.setState({ accessRoutes: true }, () => {
      this.props.history.push('/workshop/publication/preview')
    })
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

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetRedirect = () => {
    this.setState({ redirect: true, path: '/draft' })
  }

  handleSetSuccess = () => {
    const { status } = this.state
    if (status === 'draft') {
      this.setState({
        loader: false,
        successData: {
          open: true,
          title: 'Публікація',
          path: '/draft',
          text: 'В чернетки',
          mainPage: '/',
          value1: 'Ваша публікація була збережена!',
          value2: 'Ви зможете знайти її в чернетках',
        },
      })
    } else {
      this.setState({
        loader: false,
        successData: {
          open: true,
          title: 'Публікація',
          path: '/my-work',
          text: 'Мої роботи',
          mainPage: '/',
          value1: 'Ваша публікація була відправлена!',
          value2: 'Після модерації вона з’явиться на сайті.',
        },
      })
    }
  }

  handleError = () => {
    this.setState({ loader: false })

    this.props.showSnackBar({
      open: true,
      message: 'Ой, щось пішло не так. Спробуйте пізніше',
      type: 'error',
    })
  }

  handleRulesModal = () => {
    const { rules } = this.state
    this.setState({ rules: !rules })
  }

  handleValidation = () => {
    const { mainImage } = this.state
    let title = this._title.value.trim().length
    let img = true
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
      this.setState({
        titleError: 'Максимальна довжина заголовка становить 120 символів',
      })
      this.props.showSnackBar({
        open: true,
        message: 'Максимальна довжина заголовка становить 120 символів',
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

  handlePasteCode = () => {
    const { response } = this.state
    const { body, title } = response
    this._editor.current.innerHTML = body
    this._title.value = title
  }

  handleSetResponse = data => {
    const { tags, main_image, category } = data

    const x = R.propOr(0, 'main_image_x', data)
    const y = R.propOr(0, 'main_image_y', data)

    const cropped = {
      width: R.propOr(0, 'main_image_width', data),
      height: R.propOr(0, 'main_image_height', data),
      x,
      y,
    }
    const validData = checkOnZero(cropped)

    this.setState({
      response: data,
      tags,
      selectedCategory: category.value,
      divIcon: category.image,
      image: main_image,
      croppedUrl: main_image,
      crop: {
        x,
        y,
      },
      initialCroppedAreaPixels: validData ? { ...cropped } : undefined,
      croppedAreaPixels: { ...cropped },
    })
    this.handlePasteCode()
  }

  handleSendData = status => {
    const checkbox = this.state.checked
    const { params } = this.props.match

    if (this.handleValidation() && checkbox) {
      const editor = this._editor.current
      const { croppedUrl, tags, croppedAreaPixels } = this.state
      const { width, height, x, y } = croppedAreaPixels
      const { id } = this.props.userData
      const { editUserPublication } = this.props
      let { category } = this.state
      category = category.filter(item => item.value === this._category.innerText)[0]

      this.setState({ status })

      const data = {
        category: category.id,
        title: this._title.value.trim(),
        main_image: croppedUrl,
        body: editor.innerHTML,
        tags,
        author: id,
        type: 'article',
        status: status,
        main_image_width: width,
        main_image_height: height,
        main_image_x: x,
        main_image_y: y,
      }

      this.handleSetLoaderToTrue()
      editUserPublication(params.id, data, this.handleSetSuccess, this.handleError)
    } else if (this.handleValidation() && !checkbox) {
      this.props.showSnackBar({
        open: true,
        message: 'Будь ласка, погодьтесь з правилами ThoughtLine',
        type: 'error',
      })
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
              cropepdUrl: '',
              mainImage: false,
              imageBorder: true,
              errorMainImage: 'Не коректний формат зображення',
            })
          }
        } else {
          this.setState({
            image: '',
            cropepdUrl: '',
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

  handleSetCategories = data => {
    data = data.filter(item => item.value !== 'Лонгрід')

    this.setState({ category: data })
  }

  setCategory = () => {
    this.setState({ none: false }, () => {
      document.addEventListener('click', this.outsideClickListener)
    })
  }

  handleSetValue = (value, image) => {
    this.setState({
      selectedCategory: value,
      divIcon: image,
      none: true,
    })
  }

  outsideClickListener = () => {
    this.setState({ none: true }, () => {
      document.removeEventListener('click', this.outsideClickListener)
    })
  }

  handleSetPreviewResponse = data => {
    const previewId = sessionStorage.getItem('previewId')
    const { removeDraft } = this.props
    const { original_image, main_image, title, tags, category, checked } = data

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
    this._editor.current.innerHTML = data?.body
    this.setState({
      image: original_image,
      croppedUrl: main_image,
      selectedCategory: category.value,
      tags,
      mainImage: true,
      checked,
      crop: {
        x,
        y,
      },
      initialCroppedAreaPixels: validData ? { ...cropped } : undefined,
      croppedAreaPixels: { ...cropped },
    })

    removeDraft(previewId, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
    sessionStorage.removeItem('previewId')
  }

  componentDidMount() {
    try {
      const { getUserDraftPublication } = this.props
      const inputTags = this._tags

      const previewId = sessionStorage.getItem('previewId')

      if (previewId) {
        this.handleSetLoaderToTrue()
        getUserDraftPublication(
          previewId,
          this.handleSetPreviewResponse,
          this.handleSetLoaderToFalse
        )
      } else {
        const { id } = this.props.match.params
        getUserDraftPublication(id, this.handleSetResponse, this.handleSetRedirect)
      }

      const { getAllCategories } = this.props
      getAllCategories(this.handleSetCategories)

      const tab = 9
      const space = 13
      const enter = 32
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
    const {
      errorPopup,
      errorPopupText,
      rules,
      none,
      selectedCategory,
      loader,
      successData,
      checked,
    } = this.state
    const {
      tags,
      image,
      titleError,
      imageBorder,
      category,
      divIcon,
      errorMainImage,
      mainImage,
    } = this.state //data for editor
    const { crop, zoom, initialCroppedAreaPixels } = this.state

    const cropClass = classNames('crop-container ', { 'dasher-red': imageBorder })
    const dropdownList = classNames('list-ul', { 'display-none': none })
    const categoryIco = none ? down : upTop

    return (
      <Fragment>
        <SelectCategory
          setCategory={this.setCategory}
          divIcon={divIcon}
          selectedCategory={selectedCategory}
          handleSetValue={this.handleSetValue}
          categoryIco={categoryIco}
          dropdownList={dropdownList}
          category={category}
          selectedRefs={node => (this._category = node)}
          imgRefs={node => (this._img = node)}
          listRefs={node => (this._list = node)}
        />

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
                    src={close}
                    alt=""
                    title="видалити"
                    onClick={() => this.handleRemoveTag(item)}
                  />
                </span>
              )
            })}
            <input ref={this.handleTags} className="tags-input" />
          </div>

          <div className="sign-form__block">
            <Checkbox color="primary" checked={checked} onChange={this.handleChangeCheckbox} />

            <p className="agree-with-rulles signUp-rulles">
              Я погоджуюсь з{' '}
              <span className="rulles" onClick={this.handleRulesModal}>
                Правилами використання ThoughtLine
              </span>
            </p>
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
                onClick={() => this.handleSendData('new')}
              >
                Відправити публікацію
              </Button>
            </div>
          </div>
        </div>

        <Rules open={rules} onCloseModal={this.handleRulesModal} />

        <ErrorPopup open={errorPopup} onCloseModal={this.handleErrorPopup} text={errorPopupText} />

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
      </Fragment>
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
      getUserDraftPublication,
      getAllCategories,
      editUserPublication,
      showSnackBar,
      createNewPublication,
      removeDraft,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(EditorEdit))

EditorEdit.propTypes = {
  userData: PropTypes.object.isRequired,
  getUserDraftPublication: PropTypes.func.isRequired,
  getAllCategories: PropTypes.func.isRequired,
  editUserPublication: PropTypes.func.isRequired,
}
