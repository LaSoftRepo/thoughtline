import { combineReducers } from 'redux'

import allAuthors from './User/allAuthors'
import authorsSide from './User/authorsSide'
import allNews from './User/allNews'
import allPosts from './User/allPublicationsReducer'
import amountAuthors from './User/amountAuthors'
import bookmarkAuthors from './User/authorToBookmark'
import bookmark from './User/bookmark'
import categories, { categoryId } from './User/categories'
import categoryPost from './User/categoryPost'
import drafts from './User/drafts'
import discussionArchive from './User/discussionArchive'
import discussionInfo from './User/discussionInfo'
import myWork from './User/myWork'
import newsInfo from './User/news'
import notifications from './User/notification'
import thoughtlineInfo from './User/rightSideInfo'
import pollArchive from './User/pollArchive'
import pollInfo from './User/poll'
import profile from './User/profile'
import post from './User/publication'
import regions from './User/region'
import recomended from './User/recomended'
import recomendationPost from './User/recomendation'
import search from './User/search'
import donateAmount from './User/donate'
import searchValue from './User/searchValue'
import topPosts from './User/topPosts'
import userInfo from './User/userInfo'

import adminAuth from './Admin/adminAuth'
import allAdmins from './Admin/allAdmins'
import allUsers from './Admin/allUsers'
import allAdminNews from './Admin/allNews'
import adminEditNews from './Admin/adminEditNews'
import adminDataPubl from './Admin/adminDataPublication'
import adminPostInfo from './Admin/adminPostInfo'
import adminPostNotification from './Admin/adminPostNotification'
import adminDiscusions from './Admin/adminDiscusions'
import adminDiscusionsInfo from './Admin/adminDiscusionInfo'
import adminCategories from './Admin/adminCategories'
import adminPolls from './Admin/adminPoll'
import adminPollInfo from './Admin/adminPollInfo'

import messageNotifications from './Admin/adminMessageNotifications'
import userMessage from './Admin/adminUserMessages'
import messageSearch from './Admin/adminMessageSearch'

import snackBarReducer from './Common/snackbar'
import reduceImage from './Common/images'

export default combineReducers({
  userInfo,
  allPosts,
  allAuthors,
  authorsSide,
  allNews,
  amountAuthors,
  bookmark,
  bookmarkAuthors,
  categoryId,
  categories,
  categoryPost,
  drafts,
  discussionArchive,
  discussionInfo,
  myWork,
  newsInfo,
  pollArchive,
  thoughtlineInfo,
  pollInfo,
  profile,
  post,
  recomended,
  search,
  regions,
  recomendationPost,
  topPosts,
  donateAmount,

  notifications,
  messageNotifications,
  userMessage,
  messageSearch,
  searchValue,

  adminAuth, //admin stores
  allAdmins,
  allUsers,
  allAdminNews,
  adminEditNews,
  adminDataPubl,
  adminCategories,
  adminPostInfo,
  adminPostNotification,
  adminDiscusions,
  adminDiscusionsInfo,
  adminPolls,
  adminPollInfo,

  snackBarReducer, //common props
  reduceImage,
})
