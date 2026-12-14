import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import PropTypes from 'prop-types'

import { Loader } from 'components/common'

import { getSearchData } from 'api/landing'

import { searchIcon } from 'assets/svg'

class MobileSearch extends Component {
  state = {
    inputValue: '',
    loader: false,
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleSetFilterData = e => {
    const { value } = this._filter
    const enter = 13

    this.setState({ inputValue: value })

    if (e.keyCode === enter) {
      const { getSearchData } = this.props
      const searchBy = `?search=${value}`
      this.handleSetLoaderToTrue()
      getSearchData(searchBy, this.handleSetLoaderToFalse)
      this.props.history.push('/search')
    }
  }

  render() {
    const { inputValue, loader } = this.state

    return (
      <Fragment>
        <div className="user-mobile__search">
          <img src={searchIcon} alt="" className="search-mobile__icon" />
          <input
            className="search-mobile__input"
            placeholder="Пошук"
            value={inputValue}
            onChange={this.handleSetFilterData}
            onKeyDown={this.handleSetFilterData}
            ref={node => (this._filter = node)}
          />
        </div>
        {loader ? <Loader /> : null}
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
      getSearchData,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MobileSearch))

MobileSearch.propTypes = {
  userData: PropTypes.object.isRequired,
  getSearchData: PropTypes.func.isRequired,
}
