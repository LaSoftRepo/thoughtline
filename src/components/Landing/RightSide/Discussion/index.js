import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'

import { DiscussionBlock } from 'components/common'

import './style.scss'

export default function Discussion(props) {
  const { data } = props
  return (
    <div className="main-discussion">
      <div className="discussion-titles">
        <span className="discussion-main__title">Дискусії</span>
        <NavLink to="/discussions/archive" className="discussion-arhive__link">
          Архів
        </NavLink>
      </div>

      {data.length ? data.map(props => <DiscussionBlock key={props.id} {...props} />) : null}
    </div>
  )
}

Discussion.propTypes = {
  data: PropTypes.array.isRequired,
}
