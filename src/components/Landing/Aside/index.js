import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, Redirect, NavLink } from 'react-router-dom'

import Rules from '../../Auth/Rules'
import { Contact } from 'components/common'
import Select from 'components/ui/@Select'

import { sendMessageToSomeone } from 'api/user-messaging'
import { setdataCategoryId } from 'api/landing'
import { showSnackBar } from 'api/snackbar'

import { regions } from './regions'

import { facebookIco, instagram } from 'assets/svg'

import './style.scss'

class LeftSide extends Component {
  state = {
    rules: false,
    contact: false,
  }

  handleCheckRules = () => {
    const { rules } = this.state
    this.setState({ rules: !rules })
  }

  handleContactUs = () => {
    const { contact } = this.state
    const { id } = this.props.userInfo
    if (id) {
      this.setState({ contact: !contact })
    } else {
      this.props.showSnackBar({
        open: true,
        message: 'Спочатку залогіньтесь',
        type: 'warning',
      })
    }
  }

  handleOnChangeSelect = path => {
    const { id } = this.props.match.params
    if (id !== 'all') {
      this.props.history.push(`/region/${path}`)
    }
  }

  render() {
    const { rules, contact } = this.state
    const { categories, sendMessageToSomeone, setdataCategoryId } = this.props
    let { selectedRegion } = this.props
    const { params } = this.props.match

    if (params.id === 'all') {
      return <Redirect push to="/" />
    }

    if (!selectedRegion) {
      selectedRegion = { type: 'Всі', src: 'all' }
    }

    return (
      <aside className="leftSide-categories">
        <h3 className="leftSide-categories__title">Категорії</h3>
        <div className="leftSide-categories__list">
          {categories.map(({ id, color, image, value, path }) => {
            const defaultColor = path === params.id ? color : '#354052'

            return (
              <NavLink
                to={`/category/${path}`}
                className="leftSide-categories__item"
                key={id}
                onClick={() => setdataCategoryId(id)}
              >
                <img src={image} alt="" className="land-wrapper" />

                <div className="div-wrapper">
                  <span className="category-span" style={{ color: defaultColor }}>
                    {value}
                  </span>
                  <span className="category-new-span" style={{ color: color }}>
                    {value}
                  </span>
                </div>
              </NavLink>
            )
          })}
        </div>

        <div className="input-custom__lock">
          <h2 className="leftSide-region">Регіон</h2>

          <div className="my-custom__list">
            <Select
              selectedRegion={selectedRegion.src}
              data={regions}
              changeRegion={this.handleOnChangeSelect}
            />
          </div>

          <div className="newPassError"></div>
        </div>

        <div className="leftSide-icons">
          <a href={process.env.REACT_APP_INSTAGRAM} rel="noopener noreferrer" target="_blank">
            <div style={{ WebkitMaskImage: `url(${instagram})` }}></div>
          </a>
          <a href={process.env.REACT_APP_FACEBOOK} rel="noopener noreferrer" target="_blank">
            <div style={{ WebkitMaskImage: `url(${facebookIco})` }}></div>
          </a>
        </div>

        <NavLink to="/about" className="leftSide-popup leftSide-first">
          Про ThoughtLine
        </NavLink>
        <div className="leftSide-popup leftSide-first" onClick={this.handleCheckRules}>
          Правила ThoughtLine
        </div>
        <div className="leftSide-popup leftSide-last__popup" onClick={this.handleContactUs}>
          Зв’язатись з редакцією
        </div>
        <Rules open={rules} onCloseModal={this.handleCheckRules} />
        {contact && (
          <Contact
            open={contact}
            title="Зв'язатись з редакцією"
            onCloseModal={this.handleContactUs}
            sendMessageToSomeone={sendMessageToSomeone}
            typeId="admin"
          />
        )}
      </aside>
    )
  }
}

const mapStateToProps = state => {
  return {
    categories: state.categories,
    userInfo: state.userInfo,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      sendMessageToSomeone,
      setdataCategoryId,
      showSnackBar,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(LeftSide))

LeftSide.propTypes = {
  categories: PropTypes.array.isRequired,
  sendMessageToSomeone: PropTypes.func.isRequired,
  userInfo: PropTypes.object.isRequired,
}
