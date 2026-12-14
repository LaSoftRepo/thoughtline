import React, { Component, Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { withRouter } from 'react-router-dom'
import classnames from 'classnames'
import InfiniteScroll from 'react-infinite-scroll-component'
import PropTypes from 'prop-types'

import Post from './Post'
import UserInfo from 'components/Profile/UserInfo'
import { Loader } from 'components/common'

import { getUserData, getUserDataByCategory } from 'api/profile'
import { changeOnHTTPS } from 'components/common/Functions/functions'

import { emptyStatePublication } from 'assets/svg'

import './style.scss'

class UserPost extends Component {
  constructor(props) {
    super(props)

    this.width = document.documentElement.clientWidth

    this.state = {
      userProfileSize: document.documentElement.clientWidth < 992,
      publication: document.documentElement.clientWidth > 992,
      longread: false,
      tests: false,
      hasMoreItems: true,
      loading: false,
      publications: [],
      loader: false,
      category: false,
    }
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleGetCategory = category => {
    const { getUserDataByCategory } = this.props
    const { id } = this.props.match.params
    this.setState({ category })
    this.handleSetLoaderToTrue()
    getUserDataByCategory(
      id,
      category,
      this.handleSetCategoryPublications,
      this.handleSetLoaderToFalse
    )
  }

  handleShowProfile = () => {
    this.setState({
      userProfileSize: true,
      publication: false,
      longread: false,
      tests: false,
    })
  }

  handleShowPublication = () => {
    this.setState({
      userProfileSize: false,
      publication: true,
      longread: false,
      tests: false,
    })
  }

  handleShowLongreads = () => {
    this.setState({
      userProfileSize: false,
      publication: false,
      longread: true,
      tests: false,
    })
  }

  handleShowTests = () => {
    this.setState({
      userProfileSize: false,
      publication: false,
      longread: false,
      tests: true,
    })
  }

  handleWatchResize = () => {
    if (this.width !== document.documentElement.clientWidth) {
      this.setState({
        userProfileSize: document.documentElement.clientWidth < 992,
        publication: document.documentElement.clientWidth > 992,
        longread: false,
        tests: false,
      })
    }
    this.width = document.documentElement.clientWidth
  }

  loadMoreItems = () => {
    const { category } = this.state
    const { getUserData, getUserDataByCategory } = this.props
    let { next } = this.props.profile
    const { id } = this.props.match.params

    if (next !== null) {
      next = changeOnHTTPS(next)
      if (category) {
        getUserDataByCategory(
          id,
          category,
          this.handleSetCategoryPublications,
          this.handleSetLoaderToFalse,
          next
        )
      } else {
        getUserData(id, this.handleSetPublications, this.handleSetLoaderToFalse, next)
      }
    }

    if (next === null) {
      this.setState({
        hasMoreItems: false,
      })
    }
  }

  handleSetCategoryPublications = ({ results }) => {
    this.setState({ publications: results })
  }

  handleSetPublications = ({ results, next }) => {
    const { publications } = this.state
    this.setState({
      publications: [...publications, ...results],
      hasMoreItems: next ? true : false,
    })
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleWatchResize)
  }

  handleRefreshDataAfterBookmark = () => {
    const { category } = this.state
    const { getUserData, getUserDataByCategory } = this.props
    const { id } = this.props.match.params

    this.handleSetLoaderToTrue()

    if (category) {
      getUserDataByCategory(
        id,
        category,
        this.handleSetCategoryPublications,
        this.handleSetLoaderToFalse
      )
    } else {
      getUserData(id, this.handleSetCategoryPublications, this.handleSetLoaderToFalse)
    }
  }

  componentDidMount() {
    const { id } = this.props.match.params
    const { getUserData } = this.props
    this.handleSetLoaderToTrue()
    getUserData(id, this.handleSetPublications, this.handleSetLoaderToFalse)

    window.addEventListener('resize', this.handleWatchResize)
  }

  render() {
    const { publication, userProfileSize, hasMoreItems, publications, loader } = this.state

    const { categories_summary } = this.props.profile
    const { userData, profile } = this.props
    const profileClass = classnames('post-navigation post-navigation__profile', {
      'post-navigation__active': userProfileSize,
    })

    const publicClass = classnames('post-navigation', {
      'post-navigation__active': publication,
    })

    // const longreadClass = classnames(
    //   "post-navigation",
    //   "temporary-disabled-btn",
    //   { "post-navigation__active": longread }
    // )

    // const testClass = classnames("post-navigation", "temporary-disabled-btn", {
    //   "post-navigation__active": tests
    // })

    return (
      <Fragment>
        {!!categories_summary ? (
          <section className="user-posts">
            <div className="user-navigation__wrapper">
              <nav className="user-navigation">
                <div className={profileClass} onClick={this.handleShowProfile}>
                  Профіль
                </div>
                <div className={publicClass} onClick={this.handleShowPublication}>
                  Публікації
                </div>
                {/* <div
                  className={longreadClass}
                  onClick={this.handleShowLongreads}
                >
                  Лонгріди
                </div>
                <div className={testClass} onClick={this.handleShowTests}>
                  Тести
                </div> */}
              </nav>
            </div>

            {userProfileSize ? <UserInfo /> : null}

            {publication && !!publications.length ? (
              <div className="userPublication-container">
                <div className="user-categories__wrapper">
                  {categories_summary.map(({ category, color, amount, id }) => {
                    return (
                      <div
                        key={id}
                        onClick={() => this.handleGetCategory(id)}
                        className="post-category"
                        style={{ backgroundColor: color }}
                      >
                        {`${category} (${amount})`}
                      </div>
                    )
                  })}
                </div>

                <div className="profile-wrapper__posts">
                  {publications.length ? (
                    <InfiniteScroll
                      dataLength={publications.length}
                      next={this.loadMoreItems}
                      hasMore={hasMoreItems}
                      loader={<span className="loader">Завантаження...</span>}
                    >
                      {publications.map(
                        ({ id, created_at, views_number, get_number_of_comments, ...props }) => (
                          <Post
                            key={id}
                            id={id}
                            data={created_at}
                            views={views_number}
                            comments={get_number_of_comments}
                            refresh={this.handleRefreshDataAfterBookmark}
                            {...props}
                          />
                        )
                      )}
                    </InfiniteScroll>
                  ) : (
                    <div className="empty-publication-state">
                      <img src={emptyStatePublication} alt="" />
                      <p className="empty-publication-text">
                        В цього користувача, ще немає публікацій
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              !userProfileSize && (
                <span className="no-saved__publication">
                  {profile.author.id === userData.id
                    ? 'У вас ще немає публікацій :('
                    : 'У цього користувача ще немає публікацій :('}
                </span>
              )
            )}
          </section>
        ) : null}
        {loader ? <Loader /> : null}
      </Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    profile: state.profile,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getUserData,
      getUserDataByCategory,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(UserPost))

UserPost.propTypes = {
  userData: PropTypes.object.isRequired,
  profile: PropTypes.object.isRequired,
  getUserDataByCategory: PropTypes.func.isRequired,
  getUserData: PropTypes.func.isRequired,
}
