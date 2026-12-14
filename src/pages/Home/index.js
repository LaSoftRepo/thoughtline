import React from 'react'
import { Route } from 'react-router-dom'

import { Header, Messanger, ScrollToTop } from 'components/common'
import Footer from 'components/Landing/Footer'
import AllNews from 'components/AllNews'
import Discussion from 'components/Discussion'
import DiscussionArchive from 'components/DiscussionArchive'
import PollArchive from 'components/PollArchive'
import News from 'components/News'
import Preview from 'components/Preview'
import Privacy from 'components/Privacy'
import Donate from 'components/Donate'

import Landing from '../Landing'
import Category from '../Category'
import Region from '../Region'
import Profile from '../Profile'
import Post from '../Post'
import Settings from '../Settings'
import Workshop from '../Workshop'
import DraftEdit from '../Settings/DraftEdit'

import './style.scss'

function Home() {
  return (
    <>
      <Header />
      <main className="home-wrapper-padding">
        <Route exact path="/" component={Landing} />
        <Route exact path="/top" component={Landing} />
        <Route exact path="/recomend" component={Landing} />

        <Route exact path="/search" component={Landing} />

        <Route exact path="/news" component={AllNews} />

        <Route exact path="/messanger" component={Messanger} />

        <Route exact path="/authors" component={Landing} />

        <Route exact path="/category/:id" component={Category} />
        <Route exact path="/region/:id" component={Region} />

        <Route exact path="/news/:id" component={News} />

        <Route exact path="/poll/archive" component={PollArchive} />
        <Route exact path="/discussions/archive" component={DiscussionArchive} />
        <Route exact path="/discussion/:id" component={Discussion} />

        <Route exact path="/post/:id" component={Post} />

        <Route exact path="/preview/:id" component={Preview} />

        <Route exact path="/profile/:id" component={Profile} />

        <Route exact path="/settings" component={Settings} />
        <Route exact path="/my-work" component={Settings} />
        <Route exact path="/my-work/longreads" component={Settings} />
        <Route exact path="/my-work/tests" component={Settings} />

        <Route exact path="/saved" component={Settings} />
        <Route exact path="/saved/authors" component={Settings} />

        <Route exact path="/workshop" component={Settings} />
        <Route exact path="/workshop/publication" component={Workshop} />
        <Route exact path="/workshop/publication/preview" component={Workshop} />
        <Route exact path="/workshop/longread" component={Workshop} />
        <Route exact path="/workshop/test" component={Workshop} />

        <Route exact path="/draft" component={Settings} />
        <Route exact path="/draft-edit/:id" component={DraftEdit} />
        <Route exact path="/draft/tests" component={Settings} />
        <Route exact path="/draft/longreads" component={Settings} />

        <Route exact path="/privacy" component={Privacy} />

        <Route exact path="/donate" component={Donate} />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default Home
