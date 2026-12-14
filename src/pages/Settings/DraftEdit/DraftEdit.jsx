import React from 'react'

import { TextEditorEdit } from 'components/common'

import './style.scss'

export default function Setting() {
  return (
    <>
      <div className="edit-editor">
        <div className="editor-container special-top-space">
          <TextEditorEdit />
        </div>
      </div>
    </>
  )
}
