import React, { Component } from 'react'
import classNames from 'classnames'
import PropTypes from 'prop-types'
import Resizer from 'react-image-file-resizer'
import * as R from 'ramda'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { showSnackBar } from 'api/snackbar'
import {
  adminGetDataOnePost,
  adminEditThisPost,
  adminCreateComment,
  adminRemoveComment,
  createDraftPublication,
  removeDraft,
  getUserDraftPublication,
} from 'api/adminPublications'
import { getAllCategories } from 'api/workshop-action'

import getCroppedImg from 'components/common/Functions/useGetCroppedUrl'

import Checkbox from 'components/ui/@Checkbox'
import Button from 'components/ui/@Button'
import Rules from 'components/Auth/Rules'
import ErrorPopup from 'components/common/TextEditor/ErrorPopup'
import SuccessLoader from 'components/common/CreatedPublicationPopup'
import {
  AdminComments,
  Loader,
  AdminUserComments,
  ResizableTextarea,
  UniversalInput,
} from 'components/common'
import AlreadyBusy from './AlreadyBusy'

import SelectCategory from 'components/common/TextEditor/SelectCategory'
import CropImage from 'components/common/TextEditor/CropImage'
import Editor from 'components/common/TextEditor/Editor'

import { checkOnZero } from 'components/common/Functions/functions'

import { close, down, upTop, rejectPost, previewShow, send } from 'assets/svg'

import 'components/common/TextEditor/style.scss'
import './style.scss'

class EditorEdit extends Component {
  constructor(props) {
    super(props)
    this._editor = React.createRef()

    this.state = {
      author: {},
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
        title: 'Публікація',
        path: '/admin/publication',
        text: 'До публікацій',
        mainPage: '/admin',
        value1: '',
      },
      errorMainImage: '',
      errorPopup: false,
      errorPopupText: '',
      checkStorage: true,
      preview: false,
      isRecomended: false,
      value: '',
      showMore: false,
      busy: false,
      image: '',
      crop: { x: 0, y: 0 },
      initialCroppedAreaPixels: undefined,
      croppedAreaPixels: {},
      zoom: 1,
      croppedUrl: '',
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

  handleShowAllComment = () => {
    const { showMore } = this.state
    this.setState({ showMore: !showMore })
  }

  handleRefresh = () => {
    const { id } = this.props.match.params
    const { adminGetDataOnePost } = this.props
    adminGetDataOnePost(id, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
  }

  handleRemoveComment = id => {
    const { adminRemoveComment } = this.props
    this.handleSetLoaderToTrue()
    adminRemoveComment(id, this.handleRefresh)
  }

  handleSendComment = () => {
    const { value } = this.state
    const { adminCreateComment } = this.props
    const { id } = this.props.adminPostInfo
    const data = {
      publication: id,
      content: value,
    }
    this.setState({ value: '' })
    adminCreateComment(data, this.handleRefresh)
  }

  handleSetTextArea = value => {
    this.setState({ value })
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
    this.props.history.push('/admin/publication')
  }

  handleRulesModal = () => {
    const { rules } = this.state
    this.setState({ rules: !rules })
  }

  handleSetToRecomended = () => {
    const { isRecomended } = this.state
    this.setState({ isRecomended: !isRecomended })
  }

  handleSetSuccess = () => {
    const { status, successData } = this.state
    if (status === 'pause') {
      this.setState({
        successData: {
          ...successData,
          open: true,
          value1: 'Зміни збережено!',
        },
      })
    } else if (status === 'published') {
      this.setState({
        successData: {
          ...successData,
          open: true,
          value1: 'Дана публікація успішно опублікована!',
        },
      })
    } else {
      this.setState({
        successData: {
          ...successData,
          open: true,
          value1: 'Данy публікацію відхилено!',
        },
      })
    }
    this.setState({ loader: false })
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
      this.setState({
        imageBorder: false,
        errorMainImage: '',
      })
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
    const { response, main_image } = this.state
    const { body, title } = response
    this._editor.current.innerHTML = body
    this._title.value = title
    this.setState({ image: main_image, croppedUrl: main_image })
  }

  handleSetResponse = data => {
    const {
      tags,
      main_image,
      author,
      category,
      is_recommended,
      status,
      editor,
      main_image_width,
      main_image_height,
      main_image_x,
      main_image_y,
    } = data
    const { id } = this.props.adminInfo
    const busy = status === 'in_progress' && editor.id !== id
    const cropped = {
      width: main_image_width,
      height: main_image_height,
      x: main_image_x,
      y: main_image_y,
    }
    const validData = checkOnZero(cropped)

    this.setState({
      response: data,
      tags,
      selectedCategory: category.value,
      divIcon: category.image,
      main_image,
      author,
      isRecomended: is_recommended,
      loader: false,
      busy,
      crop: {
        x: main_image_x,
        y: main_image_y,
      },
      initialCroppedAreaPixels: validData ? { ...cropped } : undefined,
      croppedAreaPixels: { ...cropped },
    })
    this.handlePasteCode()
  }

  handleSetPreviewSuccess = ({ id }) => {
    this.handleSetLoaderToFalse()

    sessionStorage.setItem('previewId', id)

    this.props.history.push('/admin/publication/preview')
  }

  handlePreview = () => {
    try {
      const checkbox = this.state.isRecomended

      if (this.handleValidation()) {
        const { createDraftPublication, adminPostInfo } = this.props
        const editor = this._editor?.current
        const { croppedUrl, tags, croppedAreaPixels, image, author } = this.state
        const { width, height, x, y } = croppedAreaPixels
        let { category } = this.state
        category = category.filter(item => item.value === this._category.innerText)[0]

        const data = {
          category: category.id,
          title: this._title.value.trim(),
          main_image: croppedUrl || adminPostInfo?.main_image,
          author: author?.id,
          original_image: image,
          body: editor.innerHTML,
          tags,
          type: 'article',
          status: 'preview',
          main_image_width: width,
          main_image_height: height,
          main_image_x: x,
          main_image_y: y,
          checked: checkbox,
        }

        this.handleSetLoaderToTrue()

        createDraftPublication(data, this.handleSetPreviewSuccess, this.handleError)
      } else if (!this.handleValidation()) {
        this.props.showSnackBar({
          open: true,
          message: 'Заповніть всі поля',
          type: 'error',
        })
      }
    } catch (e) {
      console.error(e)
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

  handleSendData = status => {
    const checkbox = this.state.isRecomended
    const { params } = this.props.match

    if (this.handleValidation()) {
      const editor = this._editor.current
      const { croppedUrl, tags, author, croppedAreaPixels } = this.state
      const { width, height, x, y } = croppedAreaPixels

      const { id } = author
      const { adminEditThisPost, adminPostInfo } = this.props
      let { category } = this.state

      category = category.filter(item => item.value === this._category.innerText)[0]

      this.setState({ status })
      const data = {
        category: category.id,
        title: this._title.value.trim(),
        main_image: croppedUrl || adminPostInfo?.main_image,
        body: editor.innerHTML,
        tags,
        author: id,
        type: 'article',
        status: status,
        is_recommended: checkbox,
        main_image_width: width,
        main_image_height: height,
        main_image_x: x,
        main_image_y: y,
      }

      this.handleSetLoaderToTrue()
      adminEditThisPost(params.id, data, this.handleSetSuccess, this.handleError)
    } else if (!this.handleValidation()) {
      this.props.showSnackBar({
        open: true,
        message: 'Заповніть всі поля',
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

  handleSetCategories = data => {
    data = data.filter(item => item.value !== 'Лонгрід')

    this.setState({ category: data })
  }

  handleSetCategoryOpen = () => {
    const { none } = this.state
    this.setState({ none: !none }, () => {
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
    const { main_image, title, tags, category, checked, author } = data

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
      image: main_image,
      croppedUrl: main_image,
      selectedCategory: category.value,
      tags,
      author,
      mainImage: true,
      isRecomended: checked,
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
      const previewId = sessionStorage.getItem('previewId')

      const { id } = this.props.match.params
      const { adminGetDataOnePost } = this.props
      const inputTags = this._tags

      this.handleSetLoaderToTrue()
      if (previewId) {
        adminGetDataOnePost(previewId, this.handleSetPreviewResponse, this.handleSetLoaderToFalse)
      } else {
        adminGetDataOnePost(id, this.handleSetResponse, this.handleSetRedirect)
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
      console.error(`error in mount: ${e}`)
      return e
    }
  }

  render() {
    const { crop, zoom, initialCroppedAreaPixels } = this.state
    const { loader, successData, showMore } = this.state
    const { errorPopup, errorPopupText, rules, none, selectedCategory, value, busy } = this.state
    const {
      tags,
      image,
      titleError,
      imageBorder,
      category,
      divIcon,
      errorMainImage,
      mainImage,
      isRecomended,
    } = this.state //data for editor

    const cropClass = classNames('crop-container ', { 'dasher-red': imageBorder })
    const dropdownList = classNames('list-ul', { 'display-none': none })
    const categoryIco = none ? down : upTop
    const { admin_comment, comment, status, editor } = this.props.adminPostInfo
    const { avatar } = this.props.adminInfo

    let updatedComments = []

    if (comment && status === 'published') {
      updatedComments = [...comment]
    } else if (admin_comment && status !== 'published') {
      updatedComments = [...admin_comment]
    }

    if (!showMore) {
      updatedComments = updatedComments.splice(0, 2)
    }

    return (
      <>
        <div className="admin-edit__post" style={{ display: busy ? 'none' : 'block' }}>
          <div className="editor-container">
            <SelectCategory
              setCategory={this.handleSetCategoryOpen}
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

            <div className="editor-title">
              <UniversalInput
                text="Заголовок"
                type="text"
                errorMesage={titleError}
                refs={node => (this._title = node)}
              />
            </div>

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
                <Checkbox
                  color="primary"
                  checked={isRecomended}
                  onChange={this.handleSetToRecomended}
                />

                <p className="agree-with-rulles signUp-rulles">ThoughtLine рекомендує</p>
              </div>

              <div className="editor-save__btns admin-editor__btns">
                <div className="do-not-published">
                  <Button variant="outlined" onClick={() => this.handleSendData('cancel')}>
                    <img src={rejectPost} alt="" />
                    Не публікувати
                  </Button>
                </div>

                <div className="adminEditPost-right__btns">
                  <Button variant="outlined" color="primary" onClick={this.handlePreview}>
                    <img src={previewShow} alt="" />
                  </Button>

                  <div className="adminBtn-save">
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => this.handleSendData('pause')}
                    >
                      Зберегти / Пауза
                    </Button>
                  </div>
                  <div className="adminBtn-save">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => this.handleSendData('published')}
                    >
                      Опублікувати
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {status === 'published' ? (
              <div className="adminPost-user__comments">
                {comment.length
                  ? updatedComments.map(props => (
                      <AdminUserComments
                        key={props.id}
                        {...props}
                        remove={this.handleRemoveComment}
                      />
                    ))
                  : null}
                {comment && comment.length > 2 ? (
                  <div className="show-all-comments" onClick={this.handleShowAllComment}>
                    {showMore ? ' Приховати всі коментарі' : 'Подивитись всі коментарі'}
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="adminPost-comments__block">
                <div className="create-admin__comment">
                  <div className="admin-comment__avatar">
                    <img src={avatar} alt="" />
                  </div>
                  <div className="user-comment__area">
                    <ResizableTextarea
                      refs={node => (this._comment = node)}
                      placeholder="Написати коментар"
                      setArea={this.handleSetTextArea}
                      value={value}
                    />
                  </div>
                  <div className="user-comment__send">
                    <img src={send} alt="" onClick={this.handleSendComment} />
                  </div>
                </div>
                {admin_comment
                  ? updatedComments.map(props => (
                      <AdminComments
                        key={props.id}
                        {...props}
                        removeComment={this.handleRemoveComment}
                      />
                    ))
                  : null}

                {admin_comment && admin_comment.length > 2 ? (
                  <div className="show-all-comments" onClick={this.handleShowAllComment}>
                    {showMore ? ' Приховати всі коментарі' : 'Подивитись всі коментарі'}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
        <Rules open={rules} onCloseModal={this.handleRulesModal} />

        <ErrorPopup open={errorPopup} onCloseModal={this.handleErrorPopup} text={errorPopupText} />

        {loader ? <Loader /> : null}

        {busy ? <AlreadyBusy editor={editor} /> : null}

        {successData.open ? (
          <SuccessLoader
            open={successData.open}
            onCloseModal={() => {}}
            title={successData.title}
            path={successData.path}
            text={successData.text}
            mainPage={successData.mainPage}
            value1={successData.value1}
          />
        ) : null}
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    adminPostInfo: state.adminPostInfo,
    adminInfo: state.adminAuth,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getAllCategories,
      adminGetDataOnePost,
      adminEditThisPost,
      adminCreateComment,
      adminRemoveComment,
      showSnackBar,
      createDraftPublication,
      getUserDraftPublication,
      removeDraft,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(EditorEdit))

EditorEdit.propTypes = {
  adminRemoveComment: PropTypes.func.isRequired,
  adminCreateComment: PropTypes.func.isRequired,
  adminEditThisPost: PropTypes.func.isRequired,
  adminGetDataOnePost: PropTypes.func.isRequired,
  getAllCategories: PropTypes.func.isRequired,
  adminInfo: PropTypes.object.isRequired,
  adminPostInfo: PropTypes.object.isRequired,
}
