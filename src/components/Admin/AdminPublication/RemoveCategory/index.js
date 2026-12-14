import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import Modal from 'react-responsive-modal'
import PropTypes from 'prop-types'

import { adminRemoveCategory } from '../../../../api/adminPublications'

import './style.scss'

class RemoveCategoryPopup extends Component {
  handleRemoveCategory = () => {
    const { adminRemoveCategory, dataForRemove, onCloseModal, removed } = this.props
    adminRemoveCategory(dataForRemove.id, removed)
    onCloseModal()
  }

  render() {
    const { open, onCloseModal } = this.props
    const { value } = this.props.dataForRemove
    return (
      <div>
        <Modal open={open} onClose={onCloseModal} focusTrapped={false} showCloseIcon={false} center>
          <section className="category-create__popup category-remove__popup">
            <h3 className="category-remove__title">Видалити</h3>

            <p className="category-remove__text">Ви дійсно хочете видалити категорію “{value}”?</p>

            <div className="adminCategory-remove__btns">
              <div
                onClick={onCloseModal}
                className="adminCategory-remove__btn adminCategory-remove__cancel"
              >
                Скасувати
              </div>
              <div
                onClick={this.handleRemoveCategory}
                className="adminCategory-remove__btn adminCategory-remove__save"
              >
                Видалити
              </div>
            </div>
          </section>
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
      adminRemoveCategory,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(RemoveCategoryPopup))

RemoveCategoryPopup.propTypes = {
  categories: PropTypes.array.isRequired,
  dataForRemove: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  adminRemoveCategory: PropTypes.func.isRequired,
  removed: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
}
