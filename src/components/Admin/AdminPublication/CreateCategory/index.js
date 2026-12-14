import React, { Component } from 'react'
import PropTypes from 'prop-types'
import Modal from 'react-responsive-modal'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'

import { adminCreateCategory, GetAllCategoriesForAdmin } from 'api/adminPublications'
import { showSnackBar } from 'api/snackbar'
import { colors } from './list'

import { deleteIcon, plus, addIco, check, bullet, other } from 'assets/svg'

import './style.scss'

const types = ['svg']

class CreateCategoryPopup extends Component {
  state = {
    showinput: false,
    selectedColor: '#2ea2f8',
    selectedIcoSvg: addIco,
    selectedSvg: false,
    categoriesFromState: [],
    newCategories: [],
  }

  handleRemoveCategory = data => {
    if (data.id) {
      const { setDataToState } = this.props
      setDataToState(data)
    } else {
      const { categoriesFromState } = this.state
      const { categories } = this.props
      const newData = categoriesFromState.filter(item => item.value !== data.value)
      this.setState({
        categoriesFromState: [...categories, ...newData],
        newCategories: newData,
      })
    }
  }

  handleChangeMainPhoto = e => {
    const file = e.target.files[0]

    if (file) {
      const convertToKilobytes = file.size / 1000
      if (convertToKilobytes < 2048) {
        const arr = file.name.split('.')
        const type = arr[arr.length - 1]
        const imgValid = types.includes(type)

        if (imgValid) {
          const reader = new FileReader()
          reader.onloadend = () => {
            this.setState({
              selectedIcoSvg: reader.result,
              selectedSvg: true,
            })
          }

          if (file && imgValid) {
            reader.readAsDataURL(file)
          }

          if (imgValid) {
            this.setState({ file: file })
          }
        } else {
          this.handleSetErrorNofitication('Виберіть зображення формату .svg')
        }
      }
    }
  }

  handleCloseModal = () => {
    const { onCloseModal } = this.props
    this.setState(
      {
        showinput: false,
        selectedIcoSvg: addIco,
        selectedSvg: false,
        selectedColor: '#23a2f8',
      },
      () => onCloseModal()
    )
  }

  handleSetColorForCategory = color => {
    this.setState({ selectedColor: color })
  }

  handleGlobalSave = () => {
    const { adminCreateCategory, onCloseModal } = this.props
    const { newCategories } = this.state
    adminCreateCategory(newCategories, this.handleGetdata, this.handleRemoveDataState, onCloseModal)
  }

  handleRemoveDataState = () => {
    this.setState({ newCategories: [] })
  }

  handleSaveCategory = () => {
    const {
      selectedSvg,
      categoriesFromState,
      selectedColor,
      selectedIcoSvg,
      newCategories,
    } = this.state
    const { value } = this._newCategory

    if (selectedSvg && value.length > 2) {
      const categoryList = this._categoryList
      const newObj = {
        color: selectedColor,
        image: selectedIcoSvg,
        value,
      }
      this.setState(
        {
          showinput: false,
          categoriesFromState: [...categoriesFromState, newObj],
          newCategories: [...newCategories, newObj],
          selectedIcoSvg: addIco,
          selectedSvg: false,
          selectedColor: '#23a2f8',
        },
        () => (categoryList.scrollTop = categoryList.scrollHeight)
      )
    } else if (!selectedSvg) {
      this.handleSetErrorNofitication('Додайте іконку для категорії')
    } else if (value.length < 2) {
      this.handleSetErrorNofitication('Додайте назву для категорії')
    }
  }

  handleSetErrorNofitication = errorText => {
    this.props.showSnackBar({
      open: true,
      message: errorText,
    })
  }

  handleShowInput = () => {
    this.setState({ showinput: true }, () => this._newCategory.focus())
  }

  handleGetCategories = data => {
    this.setState({ categoriesFromState: data })
  }

  handleGetdata = () => {
    const { GetAllCategoriesForAdmin } = this.props
    GetAllCategoriesForAdmin(this.handleGetCategories)
  }

  componentDidMount() {
    this.handleGetdata()
  }

  render() {
    const {
      showinput,
      selectedColor,
      selectedIcoSvg,
      selectedSvg,
      categoriesFromState,
    } = this.state
    const { open, categories, dataForRemove, changeStatus } = this.props
    const { successfull } = this.props
    const createCatIcon = selectedSvg ? selectedIcoSvg : addIco
    const createColorIcon = selectedSvg ? selectedColor : '#bfc7d1'
    const plusColor = showinput ? '#bfc7d1' : '#0e64d6'
    const pointevents = showinput ? 'none' : 'auto'

    if (successfull) {
      this.handleGetdata()
      setTimeout(() => {
        changeStatus()
      }, 3000)
    }

    return (
      <div>
        <Modal
          open={open}
          onClose={this.handleCloseModal}
          focusTrapped={false}
          showCloseIcon={false}
          center
        >
          <section className="category-create__popup">
            <h3 className="category-create__title">Категорії</h3>
            <div
              className="adminCategory-create__list custom-scroll"
              ref={node => (this._categoryList = node)}
            >
              {categories
                ? categoriesFromState.map((props, index) => {
                    const { image, value } = props
                    return (
                      <div key={index} className="adminCategory-create__item">
                        <div className="adminCategory-create__wrapper">
                          <img className="adminCategory-create__ico" src={image} alt="" />
                          {value}
                        </div>
                        <img
                          className="adminCategory-remove"
                          src={deleteIcon}
                          onClick={() => this.handleRemoveCategory(props)}
                          title="Видалити"
                          alt=""
                        />
                      </div>
                    )
                  })
                : null}
            </div>

            {showinput ? (
              <div className="adminCategory-new__category">
                <div className="adminCategory-add__file">
                  <div
                    style={{
                      WebkitMaskImage: `url(${createCatIcon})`,
                      background: createColorIcon,
                    }}
                    className="adminCategory-input__file"
                  >
                    <input
                      type="file"
                      title="Додати іконку .svg"
                      onChange={this.handleChangeMainPhoto}
                    />
                  </div>
                </div>

                <input
                  className="adminCategory-input__value"
                  ref={node => (this._newCategory = node)}
                  defaultValue=""
                />

                <div className="adminCategory-choose__color">
                  <div className="adminCategory-background">
                    {colors.map((item, index) => {
                      return (
                        <div
                          className="adminCategory-bullet__items"
                          key={index}
                          onClick={() => this.handleSetColorForCategory(item.value)}
                          style={{
                            WebkitMaskImage: `url(${bullet})`,
                            background: item.value,
                          }}
                        ></div>
                      )
                    })}
                  </div>
                  <div
                    className="adminCategory-bullet"
                    style={{
                      WebkitMaskImage: `url(${bullet})`,
                      background: selectedColor,
                    }}
                  ></div>
                </div>

                <img
                  src={check}
                  alt=""
                  className="adminCategory-new__check"
                  onClick={this.handleSaveCategory}
                />
              </div>
            ) : null}

            <div
              onClick={this.handleShowInput}
              className="adminCategory-add"
              style={{ color: plusColor, pointerEvents: pointevents }}
            >
              Додати категорію
              <div
                className="adminCategory-add__ico"
                style={{
                  WebkitMaskImage: `url(${plus})`,
                  background: plusColor,
                }}
              ></div>
            </div>

            <div className="adminCategory-other">
              <img src={other} alt="" />
              Інше
            </div>

            <div className="adminCategory-create__btns">
              <div
                onClick={this.handleCloseModal}
                className="adminCategory-create__btn adminCategory-create__cancel"
              >
                Скасувати
              </div>
              <div
                onClick={this.handleGlobalSave}
                className="adminCategory-create__btn adminCategory-create__save"
              >
                Зберегти
              </div>
            </div>
          </section>

          <div className="adminCategory-notifications">
            {successfull ? (
              <div className="adminCategory-error__block">
                <img src={deleteIcon} alt="" />
                Категорію “{dataForRemove.value}” видалено. Публікації переміщено в категорію
                <img src={other} alt="" />
                Інше
              </div>
            ) : null}
          </div>
        </Modal>
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    categories: state.categories,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      GetAllCategoriesForAdmin,
      adminCreateCategory,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(CreateCategoryPopup))

CreateCategoryPopup.propTypes = {
  categories: PropTypes.array.isRequired,
  GetAllCategoriesForAdmin: PropTypes.func.isRequired,
  adminCreateCategory: PropTypes.func.isRequired,
  setDataToState: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  dataForRemove: PropTypes.object.isRequired,
  changeStatus: PropTypes.func.isRequired,
}
