import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter, NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { News, Post } from 'components/common'
import AuthorBlok from '../Authors/AuthorBlok'
import Button from 'components/ui/@Button'

import { addToPostToFavorite, removePostFromFavorite } from 'api/profile'
import { getSearchData } from 'api/landing'

import { emptySearch } from 'assets/svg'

import './style.scss'

class Search extends Component {
  state = {
    token: localStorage.getItem('thoughtLine'),
    loader: false,
  }

  handleSetLoader = () => {
    const { loader } = this.state
    this.setState({ loader: !loader })
  }

  handleSetPostToBookmark = (id, favorite) => {
    const { token } = this.state
    const { removePostFromFavorite, addToPostToFavorite } = this.props
    if (favorite && token) {
      this.handleSetLoader()
      removePostFromFavorite(id, this.handleRefreshData)
    } else if (!favorite && token) {
      this.handleSetLoader()
      addToPostToFavorite(id, this.handleRefreshData)
    }
  }

  handleRefreshData = () => {
    const { getSearchData, searchValue } = this.props
    getSearchData(searchValue, this.handleSetLoader)
  }

  render() {
    const { defaultData, authors, news, publications } = this.props.searchData
    const { amount } = this.props.amountAuthor
    return (
      <div className="search-page">
        {!publications.length && !authors.length && !news.length ? (
          <div className="search-page__empty">
            <img src={emptySearch} alt="" />
            {!defaultData ? (
              <p className="search-emty__text">На жаль за вашим запитом нічого не знайдено :(</p>
            ) : null}
          </div>
        ) : null}

        {publications.length ? (
          <div>
            {publications.map(props => (
              <Post key={props.id} {...props} handleSetBookmark={this.handleSetPostToBookmark} />
            ))}
            <Button component={NavLink} to="/" variant="contained" color="primary" fullWidth>
              Всі публікації
            </Button>
          </div>
        ) : null}

        {authors.length ? (
          <div>
            {authors.map((props, index) => {
              return (
                <AuthorBlok
                  {...props}
                  key={index}
                  amount={amount}
                  refreshStore={this.handleRefreshData}
                />
              )
            })}

            <Button component={NavLink} to="/authors" variant="contained" color="primary" fullWidth>
              Всі автори
            </Button>
          </div>
        ) : null}

        {news.length ? (
          <div>
            {news.map(props => (
              <News {...props} key={props.id} />
            ))}
            <Button component={NavLink} to="/news" variant="contained" color="primary" fullWidth>
              Всі новини
            </Button>
          </div>
        ) : null}
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    searchData: state.search,
    amountAuthor: state.amountAuthors,
    searchValue: state.searchValue,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getSearchData,
      addToPostToFavorite,
      removePostFromFavorite,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Search))

Search.propTypes = {
  searchData: PropTypes.object.isRequired,
  amountAuthor: PropTypes.object.isRequired,
  getSearchData: PropTypes.func.isRequired,
  addToPostToFavorite: PropTypes.func.isRequired,
  removePostFromFavorite: PropTypes.func.isRequired,
}
