import React, { Component } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { Redirect, withRouter, NavLink } from 'react-router-dom'
import classnames from 'classnames'

import { SIGN_IN } from 'constans/links'
import { getPublicationData } from 'api/publication'
import { getAmountAuthors } from 'api/userAction'
import { getUserData, setUserNotifications } from 'api/profile'
import { getSearchData, getAllCategories, getDataByRegion } from 'api/landing'
import { setMessageNotification } from 'api/admin'
import { sendMessageToSomeone } from 'api/user-messaging'
import { notifications, userMessageNotifications } from 'api/websockets'
import {
  checkUserSession,
  loginWithToken,
  userLogoutSesion,
  getDataFromSocials,
} from 'api/authorization'
import { removeDraft } from 'api/draft-action'

import { regions } from '../../Landing/Aside/regions'

import Cookie from './Cookie'
import Rules from '../../Auth/Rules'
import { Contact, Loader } from 'components/common'
import MobileCategories from './MobileCategories'
import HamburgerUnauthorize from './HamburgerUnauthorize'
import { AboutPopupWindow, Notification } from 'components/common'
import Button from 'components/ui/@Button'

import * as icons from 'assets/svg'
import defUserIcon from 'assets/png/user.png'
import pero from 'assets/png/write.png'
import thoughtlineLogo from 'assets/png/logo.png'

import './style.scss'
import './mobile.scss'

class HeaderAuth extends Component {
  state = {
    getBack: false,
    loader: false,
    cookie: localStorage.getItem('pennAllCookies'),
    unread: 0,
    notification: [],
    hidden: true,
    showIcon: true,
    inputValue: '',
    classHamburger: false,
    active: false,
    rules: false,
    contact: false,
    size: document.documentElement.clientWidth,
    breakPoint: 576,
    showNotifications: false,
    showModalWindow: false,
  }

  handleSetMobileCategories = () => {
    const { active } = this.state

    this.setState({
      active: !active,
      classHamburger: false,
      showNotifications: false,
    })
  }

  handleHideAll = () => {
    this.setState({
      active: false,
      classHamburger: false,
      showNotifications: false,
    })
  }

  handleSetHamburger = () => {
    const { classHamburger } = this.state
    this.setState(
      {
        classHamburger: !classHamburger,
        active: false,
        showNotifications: false,
      },
      () => {
        document.addEventListener('keydown', this.handleKeyDown)
      }
    )
  }

  handleStartMessageSocket = () => {
    const body = { command: 'fetch_notifications_about_new_messages' }
    const { userData } = this.props

    if (userData.id) {
      userMessageNotifications(userData.id, body, this.handleSetSuccess)
    }
  }

  handleSetSuccess = data => {
    const { setMessageNotification } = this.props
    setMessageNotification(data)
  }

  handleSetSocketToStart = () => {
    const data = { command: 'fetch' }
    this.handleStartWebSocket(data)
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

  handleClearInput = () => {
    this.setState({ inputValue: '', showIcon: true })
  }

  handleReloadWebSocket = () => {
    const { userData } = this.props
    if (userData.id) {
      const data = { command: 'fetch' }
      notifications(data, userData.id, this.handleSetNotification)
    }
  }

  handleStartWebSocket = data => {
    const { userData } = this.props
    if (userData.id) {
      notifications(data, userData.id, this.handleSetNotification)
    }
  }

  handleLookingFor = () => {
    this.setState({ showIcon: false })
  }

  handleSetNotification = data => {
    const { notification } = this.state
    const { content } = data
    const { setUserNotifications } = this.props
    setUserNotifications(data)

    let arr = []
    if (content.length === undefined) {
      arr = [content, ...notification]
    } else {
      arr = [...content]
    }

    const unread = arr.filter(({ unread }) => unread === true).length
    this.setState({ notification: arr, unread, loader: false })
  }

  handleSetRegionRedirect = path => {
    this.props.history.push(`/region/${path}`)
    setTimeout(() => {
      this.handleGetDataByRegion()
    }, 0)
  }

  handleGetDataByRegion = () => {
    const { id } = this.props.match.params
    const region = regions.filter(({ src }) => src === id)[0]
    const { getDataByRegion } = this.props
    this.handleSetLoaderToTrue()
    getDataByRegion(region.type, () => {}, this.handleSetLoaderToFalse)
  }

  handleAgreeWithCookies = () => {
    localStorage.removeItem('pennAllCookies')
    localStorage.setItem('pennAllCookies', true)
    this.setState({ cookie: true })

    document.getElementById('root').style.paddingTop = '0'

    setTimeout(this.handleShowWindowPopup, 3000)
  }

  handleShowWindowPopup = () => {
    const { userData } = this.props
    this.setState({ showModalWindow: !!!userData.id })
  }

  handleSetDropdownMenu = () => {
    this.setState({ hidden: false }, () => {
      document.addEventListener('click', this.handleCloseDropdownMenu)
    })
  }

  handleLogout = () => {
    const { userLogoutSesion } = this.props
    const token = checkUserSession()
    userLogoutSesion(token, this.handleRedirect)
  }

  handleSetLoaderToTrue = () => {
    this.setState({ loader: true })
  }

  handleSetLoaderToFalse = () => {
    this.setState({ loader: false })
  }

  handleRedirect = () => {
    this.props.history.push(SIGN_IN)
  }

  handleCloseDropdownMenu = () => {
    this.setState({ hidden: true }, () => {
      document.removeEventListener('click', this.handleCloseDropdownMenu)
    })
  }

  handleContactUs = () => {
    const { contact } = this.state
    this.setState({ contact: !contact })
  }

  handleGoToMyProfile = () => {
    const { userData, getUserData } = this.props
    const url = this.props.match.path
    if (url === '/profile/:id') {
      this.handleSetLoaderToTrue()
      getUserData(userData.id, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
      this.props.history.push(`/profile/${userData.id}`)
    }
  }

  handleRulesModal = () => {
    const { rules } = this.state
    this.setState({ rules: !rules })
  }

  handleLogin = token => {
    const { loginWithToken } = this.props

    this.handleSetLoaderToTrue()
    loginWithToken(token, this.handleStartSockets, this.handleSetLoaderToFalse)
  }

  handleStartSockets = ({ id }) => {
    this.setState({ loader: false })
    if (id) {
      this.handleSetSocketToStart()
      this.handleStartMessageSocket()
    }
  }

  handleGoToNotificationPost = id => {
    const oldUrl = this.props.match.path
    if (oldUrl === '/post/:id') {
      const { getPublicationData } = this.props
      this.handleSetLoaderToTrue()
      getPublicationData(id, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
    }
  }

  handleHamburgerHideMenu = () => {
    this.setState({ classHamburger: false })
  }

  handleShowNotifications = () => {
    this.setState({
      showNotifications: true,
      classHamburger: false,
      active: false,
    })
  }

  handleHideNotifications = () => {
    this.setState({
      showNotifications: false,
      classHamburger: false,
      active: false,
    })
  }

  handleCloseModal = () => {
    this.setState({ showModalWindow: false })
  }

  handleKeyDown = e => {
    if (e.keyCode === 27) {
      this.setState({ classHamburger: false, active: false }, () => {
        document.removeEventListener('keydown', this.handleKeyDown)
      })
    }
  }

  handleWatchResize = () => {
    const { cookie, size, breakPoint } = this.state
    if (!cookie && size >= breakPoint) {
      document.getElementById('root').style.paddingTop = `112px`
    } else {
      document.getElementById('root').style.paddingTop = `0px`
    }
    this.setState({ size: document.documentElement.clientWidth })
  }

  shouldComponentUpdate(prevProps) {
    if (prevProps.match.url !== this.props.match.url && prevProps.match.url !== '/search') {
      this.setState({ showIcon: true, inputValue: '' })

      setTimeout(() => {
        if (!this.state.getBack) {
          window.scrollTo(0, 0)
        } else {
          this.setState({ getBack: false })
        }
      }, 100)

      return false
    }
    return true
  }

  handleClearStorage = () => {
    const previewId = sessionStorage.getItem('previewId')
    if (previewId) {
      const { removeDraft } = this.props

      removeDraft(previewId, this.handleSetLoaderToFalse, this.handleSetLoaderToFalse)
      sessionStorage.removeItem('previewId')
    }
  }

  componentDidUpdate() {
    const body = document.getElementById('root')
    if (this.state.showNotifications) {
      body.style.height = '100vh'
      body.style.overflowY = 'hidden'
    } else {
      body.style.height = 'auto'
      body.style.overflowY = 'scroll'
    }
  }

  componentDidMount() {
    const { getAmountAuthors, getAllCategories } = this.props
    const { cookie, size, breakPoint } = this.state
    const { amount } = this.props.amountAuthors

    if (checkUserSession()) this.handleLogin(checkUserSession())
    if (!amount) getAmountAuthors()

    getAllCategories()
    document.body.scrollTop = document.documentElement.scrollTop = 0
    window.addEventListener('resize', this.handleWatchResize)

    if (!cookie && size >= breakPoint) {
      document.getElementById('root').style.paddingTop = '112px'
    }

    setTimeout(() => {
      const random = Math.round(Math.random() * 100)
      if (random >= 90 && cookie) this.handleShowWindowPopup() //only 10 percent for show this for unregister user
    }, 3000)

    window.addEventListener(
      'popstate',
      e => {
        this.setState({ getBack: true })
      },
      false
    )
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleKeyDown)
    window.removeEventListener('resize', this.handleWatchResize)
  }

  render() {
    const state = this.state

    const { userData, sendMessageToSomeone, messanger } = this.props
    const { counter } = messanger
    const { id } = this.props.match.params
    const region = regions.filter(({ src }) => src === id)[0]
    const data = window.location.hash.split('&')[0].split('=')[1]

    const { first_name, last_name } = userData
    let { avatar } = userData
    const logined = localStorage.getItem('thoughtLine')
    let showBtnBack = false

    const headerIcons = classnames('header-mask__img', {
      'header-mask__after': !state.hidden,
    })

    const notificationDropDownMenu = classnames('notification-block', {
      'notification-block__none': state.hidden,
    })

    const notificationEmtyState = classnames('notification-empty-state', {
      'notification-block__none': state.hidden,
    })

    const hamburgerClass = classnames('nav-icon', {
      'nav-icon__open': state.classHamburger,
    })

    const hamburgerMenu = classnames('hamburger-block', {
      'hamburger-block__open': state.classHamburger,
    })

    const headerNotification = classnames('header-notification-block', {
      'header-notification-active': state.showNotifications,
    })

    const windowClass = classnames('window-popup', {
      'window-popup-active': state.showModalWindow && state.cookie && !logined,
    })

    if (this.props.match.path === '/workshop/publication/preview') {
      showBtnBack = true
    } else {
      showBtnBack = false
    }

    if (!avatar) avatar = defUserIcon

    if (data) {
      getDataFromSocials(data)
      return <Redirect push to="/" />
    }

    return (
      <>
        <header className="header-auth user-header">
          {state.cookie ? null : (
            <Cookie size={state.size} cookieAgree={this.handleAgreeWithCookies} />
          )}

          <div className="header-wrapper">
            {showBtnBack ? (
              <div onClick={this.props.history.goBack} className="back-to-workshop">
                <img src={icons.left} alt="" />
                <span>Назад до майстерні</span>
              </div>
            ) : (
              <div className="header-leftSide">
                <Button component={NavLink} to="/donate" variant="contained" color="primary">
                  Donate
                </Button>

                <div className="header-looking-for">
                  {state.showIcon ? (
                    <img
                      className="header-search"
                      src={icons.search}
                      onClick={this.handleLookingFor}
                      alt=""
                    />
                  ) : (
                    <div className="header-search__input">
                      <input
                        className="header-input"
                        value={state.inputValue}
                        autoFocus={true}
                        onChange={this.handleSetFilterData}
                        onKeyDown={this.handleSetFilterData}
                        ref={node => (this._filter = node)}
                        placeholder="Пошук"
                      />
                      <img src={icons.clear} alt="" onClick={this.handleClearInput} />
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className={headerNotification}>
              <div className="header-mobile-notifications">
                {state.notification.length ? (
                  state.notification.map((item, index) => (
                    <Notification
                      {...item}
                      key={index}
                      hideAll={this.handleHideAll}
                      onread={this.handleStartWebSocket}
                      reload={this.handleGoToNotificationPost}
                    />
                  ))
                ) : (
                  <div className="mobile-notification-empty">У вас ще немає нотифікацій</div>
                )}
              </div>
            </div>

            <div className="header-hamburger">
              <div className={hamburgerClass} onClick={this.handleSetHamburger}>
                <div></div>
              </div>
              <div className={hamburgerMenu}>
                {userData.id ? (
                  <>
                    <NavLink
                      to={`/profile/${userData.id}`}
                      className="hamburger-profile"
                      onClick={this.handleHamburgerHideMenu}
                    >
                      <img src={avatar} alt="" className="hamburger-avatar" />
                      <h3 className="hamburger-fullName">
                        {first_name} {last_name}
                      </h3>
                    </NavLink>
                    <nav>
                      <ul className="hamburger-list">
                        <li className="hamburger-item">
                          <div className="hamburger-link" onClick={this.handleShowNotifications}>
                            <div className="hamburger-link__left">
                              <img src={icons.mobileNotif} alt="" />
                              Сповіщення
                            </div>
                            {state.unread > 0 ? (
                              <div className="hamburger-link__right">{state.unread}</div>
                            ) : null}
                          </div>
                        </li>

                        <li className="hamburger-item">
                          <NavLink
                            to="/messanger"
                            className="hamburger-link"
                            onClick={this.handleHamburgerHideMenu}
                          >
                            <div className="hamburger-link__left">
                              <img src={icons.mobileMessages} alt="" />
                              Повідомлення
                            </div>
                            {counter && counter > 0 ? (
                              <div className="hamburger-link__right">{counter}</div>
                            ) : null}
                          </NavLink>
                        </li>

                        <li className="hamburger-item">
                          <NavLink
                            to="/draft"
                            className="hamburger-link"
                            onClick={this.handleHamburgerHideMenu}
                          >
                            <div className="hamburger-link__left">
                              <img src={icons.draftIco} alt="" />
                              Чернетки
                            </div>
                          </NavLink>
                        </li>

                        <li className="hamburger-item">
                          <NavLink
                            to="/my-work"
                            className="hamburger-link"
                            onClick={this.handleHamburgerHideMenu}
                          >
                            <div className="hamburger-link__left">
                              <img src={icons.workIco} alt="" />
                              Роботи
                            </div>
                          </NavLink>
                        </li>

                        <li className="hamburger-item">
                          <NavLink
                            to="/workshop/publication"
                            className="hamburger-link"
                            onClick={() => {
                              this.handleHamburgerHideMenu()
                              this.handleClearStorage()
                            }}
                          >
                            <div className="hamburger-link__left">
                              <img src={icons.pero} alt="" />
                              Майстерня
                            </div>
                          </NavLink>
                        </li>

                        <li className="hamburger-item">
                          <NavLink
                            to="/saved"
                            className="hamburger-link"
                            onClick={this.handleHamburgerHideMenu}
                          >
                            <div className="hamburger-link__left">
                              <img src={icons.bookmarkIcon} alt="" />
                              Закладки
                            </div>
                          </NavLink>
                        </li>

                        <li className="hamburger-item">
                          <NavLink
                            to="/settings"
                            className="hamburger-link"
                            onClick={this.handleHamburgerHideMenu}
                          >
                            <div className="hamburger-link__left">
                              <img src={icons.settingIco} alt="" />
                              Налаштування
                            </div>
                          </NavLink>
                        </li>
                      </ul>

                      <NavLink to="/about" className="hamburger-popups">
                        Про ThoughtLine
                      </NavLink>
                      <div className="hamburger-popups" onClick={this.handleRulesModal}>
                        Правила ThoughtLine
                      </div>
                      <div className="hamburger-popups" onClick={this.handleContactUs}>
                        Зв’язатись з редакцією
                      </div>
                      <div className="hamburger-container__btns">
                        <div className="hamburger-exit" onClick={this.handleLogout}>
                          Вийти
                        </div>
                        <div className="hamburger-donate-wrapper">
                          <Button
                            component={NavLink}
                            to="/donate"
                            variant="contained"
                            color="primary"
                            onClick={this.handleHamburgerHideMenu}
                            fullWidth
                          >
                            Donate
                          </Button>
                        </div>
                      </div>

                      <div className="hamburger-socials">
                        <div
                          className="hamburger-social__icon"
                          style={{
                            WebkitMaskImage: `url(${icons.facebookIco})`,
                          }}
                        ></div>
                        <div
                          className="hamburger-social__icon"
                          style={{ WebkitMaskImage: `url(${icons.instagram})` }}
                        ></div>
                      </div>
                    </nav>
                  </>
                ) : (
                  <HamburgerUnauthorize
                    rules={this.handleRulesModal}
                    hideMenu={this.handleHamburgerHideMenu}
                  />
                )}
              </div>
            </div>

            <NavLink to="/" className="header-logo" onClick={this.handleHideNotifications}>
              <img className="header-logo-__img" src={thoughtlineLogo} alt="" />
            </NavLink>

            <MobileCategories
              active={state.active}
              selectedRegion={region}
              regionRedirect={this.handleSetRegionRedirect}
              setMobileCategories={this.handleSetMobileCategories}
            />

            <nav className="header-leftSide">
              {localStorage.getItem('thoughtLine') ? (
                <ul className="header-list">
                  <li className="header-item">
                    <NavLink to="/messanger">
                      <div
                        ref={node => (this._messages = node)}
                        className={headerIcons}
                        style={{
                          WebkitMaskImage: `url(${icons.messages})`,
                          background: counter ? '#0e64d6' : '#bfc7d1',
                        }}
                      ></div>
                      {counter ? (
                        <div className="notification-oval" style={{ top: '4px' }}></div>
                      ) : null}
                    </NavLink>
                  </li>
                  <li className="header-item">
                    <div
                      ref={node => (this._notificationIcon = node)}
                      onClick={this.handleSetDropdownMenu}
                      className={headerIcons}
                      style={{
                        WebkitMaskImage: `url(${icons.notificationIco})`,
                        background: state.unread > 0 ? '#0e64d6' : '#bfc7d1',
                      }}
                    />
                    {state.unread > 0 ? <div className="notification-oval"></div> : null}
                  </li>
                  <li className="header-item header-setData">
                    <Button
                      component={NavLink}
                      to="/workshop/publication"
                      onClick={this.handleClearStorage}
                      variant="contained"
                      color="primary"
                    >
                      <img style={{ width: '24px', height: '24px' }} src={pero} alt="" />
                    </Button>
                  </li>
                  <li className="header-photo">
                    <img className="header-photo__img" src={avatar} alt="" />
                    <div className="header-hover__menu">
                      <ul className="header-hover__list">
                        <li className="header-menu__item">
                          <NavLink
                            to={`/profile/${userData.id}`}
                            onClick={this.handleGoToMyProfile}
                            className="header-div__item"
                          >
                            Профіль
                          </NavLink>
                        </li>
                        <li className="header-menu__item">
                          <NavLink to="/settings">Налаштування</NavLink>
                        </li>
                        <li className="header-menu__item">
                          <NavLink to="/my-work">Мої роботи</NavLink>
                        </li>
                        <li className="header-menu__item">
                          <NavLink to="/saved">Закладки</NavLink>
                        </li>
                        {/* <li className='header-menu__item'>
                            <NavLink to='/workshop'>
                              Майстерня
                          </NavLink>
                          </li> */}
                        <li className="header-menu__item header-exit" onClick={this.handleLogout}>
                          Вийти
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              ) : (
                <ul className="header-list">
                  <li className="header-item header-setData">
                    <Button component={NavLink} to="/sign-up" variant="contained" color="primary">
                      <img style={{ width: '24px', height: '24px' }} src={pero} alt="" />
                    </Button>
                  </li>
                  <li className="header-login">
                    <Button
                      component={NavLink}
                      to="/sign-in"
                      variant="outlined"
                      color="primary"
                      fullWidth
                    >
                      Вхід
                    </Button>
                  </li>
                </ul>
              )}

              {state.notification && !!state.notification.length ? (
                <div ref={node => (this._notification = node)} className={notificationDropDownMenu}>
                  {state.notification.map((item, index) => (
                    <Notification
                      {...item}
                      key={index}
                      onread={this.handleStartWebSocket}
                      reload={this.handleGoToNotificationPost}
                    />
                  ))}
                </div>
              ) : (
                <div className={notificationEmtyState}>У вас ще немає нотифікацій</div>
              )}
            </nav>
          </div>

          {state.loader && <Loader />}

          <Rules open={state.rules} onCloseModal={this.handleRulesModal} />

          {state.contact && (
            <Contact
              open={state.contact}
              title={`Зв'язатись з редакцією`}
              onCloseModal={this.handleContactUs}
              sendMessageToSomeone={sendMessageToSomeone}
              typeId="admin"
            />
          )}
        </header>
        <AboutPopupWindow classProps={windowClass} onClose={this.handleCloseModal} />
      </>
    )
  }
}

const mapStateToProps = state => {
  return {
    userData: state.userInfo,
    amountAuthors: state.amountAuthors,
    messanger: state.messageNotifications,
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      loginWithToken,
      userLogoutSesion,
      getAmountAuthors,
      getUserData,
      getPublicationData,
      getSearchData,
      setMessageNotification,
      sendMessageToSomeone,
      setUserNotifications,
      getAllCategories,
      getDataByRegion,
      getDataFromSocials,
      removeDraft,
    },
    dispatch
  )

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(HeaderAuth))
