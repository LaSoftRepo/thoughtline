import React, { Component } from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types'
import { withRouter, Redirect, NavLink } from 'react-router-dom'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'

import { regions } from '../../../Landing/Aside/regions'

import { setdataCategoryId } from 'api/landing'

import * as icons from 'assets/svg'

import './style.scss'

class MobileCategories extends Component {
  state = {
    none: true,
  }

  setCategory = () => {
    this.setState({ none: false }, () => {
      const { none } = this.state
      if (none) {
        this._category.scrollTop = this._category.scrollHeight
        this._list.scrollTop = 0
      }

      document.addEventListener('click', this.outsideClickListener)
    })
  }

  handleSetMouseEffect = (id, color) => {
    const classes = document.getElementsByClassName('category-span')
    classes[id].style.color = color
  }

  handleOnChangeSelect = type => {
    const { id } = this.props.match.params
    const { setMobileCategories, regionRedirect } = this.props
    if (id !== 'all') {
      const region = regions.filter(item => item.type === type)[0]
      setMobileCategories()
      regionRedirect(region.src)
    }
  }

  outsideClickListener = () => {
    this.setState({ none: true }, () => {
      document.removeEventListener('click', this.outsideClickListener)
    })
  }

  handleSetCategory = id => {
    const { setMobileCategories, setdataCategoryId } = this.props
    setMobileCategories()
    setdataCategoryId(id)
  }

  render() {
    const { none } = this.state
    const { setMobileCategories, active, categories } = this.props
    let { selectedRegion } = this.props
    const { params } = this.props.match
    const dropdownList = classnames('custom-list-ul custom-scroll', { 'display-none': none })
    const categoryIco = none ? icons.down : icons.upTop

    if (params.id === 'all') {
      return <Redirect push to="/" />
    }

    if (!selectedRegion) {
      selectedRegion = {
        type: 'Всі',
      }
    }

    const categoryBlock = classnames('hamburger-category__block', {
      'hamburger-category__open': active,
    })

    return (
      <div className="header-category">
        <div
          className="header-category__icon"
          onClick={setMobileCategories}
          style={{
            WebkitMaskImage: `url(${icons.mobileCategories})`,
            background: active ? '#0e64d6' : '#354052',
          }}
        ></div>
        <div className={categoryBlock} ref={node => (this._category = node)}>
          <h3 className="header-category__title">Категорії</h3>

          <div className="leftSide-categories__list">
            {categories.map(({ id, color, image, value, path }, index) => {
              const selectCategory = path === params.id
              let defaultColor = '#354052'
              if (selectCategory) {
                defaultColor = color
              }

              return (
                <NavLink
                  to={`/category/${path}`}
                  onMouseEnter={() => this.handleSetMouseEffect(index, color)}
                  onClick={() => this.handleSetCategory(id)}
                  onMouseLeave={() => this.handleSetMouseEffect(index, defaultColor)}
                  className="leftSide-categories__item"
                  key={id}
                >
                  <img className="land-wrapper" src={image} alt="" />

                  <span className="category-span" style={{ color: defaultColor }}>
                    {value}
                  </span>
                </NavLink>
              )
            })}
          </div>

          <div className="input-custom__lock">
            <h2 className="leftSide-region">Регіон</h2>

            <div className="my-custom__list" onClick={this.setCategory}>
              <div className="div-custom_input" ref={node => (this._category = node)}>
                <span ref={node => (this._span = node)} onClick={this.setCategory}>
                  {selectedRegion.type}
                </span>
                <img
                  src={categoryIco}
                  ref={node => (this._img = node)}
                  className="img-dropdown"
                  alt=""
                  onClick={this.setCategory}
                />
              </div>

              <div className={dropdownList} ref={node => (this._list = node)}>
                {regions
                  ? regions.map(({ type, src }, index) => {
                      return (
                        <NavLink
                          to={`/region/${src}`}
                          onClick={() => this.handleOnChangeSelect(type)}
                          className="custom-list-li"
                          key={index}
                        >
                          {type}
                        </NavLink>
                      )
                    })
                  : null}
              </div>
            </div>

            <div className="newPassError"></div>
          </div>
        </div>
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
      setdataCategoryId,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MobileCategories))

MobileCategories.propTypes = {
  categories: PropTypes.array.isRequired,
  setMobileCategories: PropTypes.func.isRequired,
  regionRedirect: PropTypes.func.isRequired,
  active: PropTypes.bool.isRequired,
}
