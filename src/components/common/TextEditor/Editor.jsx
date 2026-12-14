import React, { Component } from 'react'

import LinkPopup from './LinkPopup'

import * as SVG from 'assets/svg'

import './style.scss'

class Editor extends Component {
  constructor(props) {
    super(props)
    this.buttons = [
      {
        url: SVG.pageLeft,
        hover: SVG.pageLeftHover,
        title: 'Назад',
        onClick: this.handleReturnPreviousChanges,
      },
      {
        url: SVG.pageRight,
        hover: SVG.pageRightHover,
        title: 'Вперед',
        onClick: () => this.formatDoc('redo'),
      },
      {
        url: SVG.subtitle,
        hover: SVG.subtitleHover,
        title: 'Підзаголовок',
        onClick: () => this.formatDoc('formatBlock', 'h2'),
      },
      {
        url: SVG.mainText,
        hover: SVG.mainTextHover,
        title: 'Основний текст',
        onClick: () => this.formatDoc('formatBlock', 'p'),
      },
      {
        url: SVG.important,
        hover: SVG.importantHover,
        title: 'Важливе',
        onClick: () => this.formatDoc('bold', null),
      },
      {
        url: SVG.imageIco,
        hover: SVG.imageIcoHover,
        title: 'Зображення Менше 2 МБ в форматі jpeg, png',
        image: true,
      },
      {
        url: SVG.linkTo,
        hover: SVG.linkToHover,
        title: 'Посилання',
        onClick: this.handleAddLink,
      },
      {
        url: SVG.blockquoteFrom,
        hover: SVG.blockquoteHover,
        title: 'Цитата',
        onClick: () => this.handleBlockquote('<blockquote>'),
      },
    ]

    this.state = {
      open: false,
      quotes: false,
      range: null,
      insideEditor: false,
    }
  }

  handleReturnPreviousChanges = () => {
    const { editorRef } = this.props
    if (editorRef.current?.innerHTML?.length > 0) {
      this.formatDoc('undo')
    }
  }

  handleClosePopup = () => {
    this.setState({ open: false })
  }

  handleBlockquote = type => {
    const { quotes } = this.state

    if (quotes && type === '<blockquote>') {
      this.formatDoc('formatBlock', 'p')
    } else {
      this.formatDoc('formatBlock', type)
    }
    this.setState({ quotes: !quotes })
  }

  setCursorToEnd = block => {
    const range = document.createRange()
    range.selectNodeContents(block)
    range.collapse(false)
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
  }

  handleAddLink = () => {
    try {
      const selection = window.getSelection()
      const range = selection.getRangeAt(0)

      range.deleteContents()
      if (range.endOffset === 0) {
      }
      this.setState({ open: true, range, insideEditor: selection.anchorNode.nodeName === '#text' })
    } catch (e) {
      return e
    }
  }

  handlePasteLink = (text, url) => {
    const { range, insideEditor } = this.state
    const { editorRef } = this.props

    if (range === null || !insideEditor) {
      const link = `<a class='added-link' target="_blank" href=${url}>${text}</a>`

      this.setCursorToEnd(editorRef.current)
      this.formatDoc('insertHTML', link)
    } else {
      const node = document.createElement('a')
      node.target = '_blank'
      node.href = url
      node.className = 'added-link'
      node.appendChild(document.createTextNode(text))

      range.insertNode(node)
    }

    this.setCursorToEnd(editorRef.current)
    this.setState({ open: false, range: null, insideEditor: false })
  }

  handleMouseAction = (url, index) => {
    let img = document.getElementsByClassName('editor-img__button')
    img[index].src = url
  }

  handleImage = url => {
    const img = `
        <section class='image__wrapper' id='paste-container' readonly contentEditable='false'>
            <div class='wrapper-hidden' style="width: 99%;">
            <div class='modal-btns'>
              <img class='image-btn' id='leftSideImage' src=${SVG.leftSide} onclick="this.parentNode.parentNode.style.width = '49.99%'; this.parentNode.parentNode.style.float = 'left'; this.parentNode.parentNode.style.margin = '6px 10px 0 0'; this.parentNode.parentNode.parentNode.style.display = 'inline';" alt='' />
              <img class='image-btn' id='allSideImage' src=${SVG.fullSize} onclick="this.parentNode.parentNode.style.width = '99%'; this.parentNode.parentNode.style.float = 'none'; this.parentNode.parentNode.style.margin = '0';  this.parentNode.parentNode.parentNode.style.alignItems = 'center'; this.parentNode.parentNode.parentNode.style.display = 'flex';" alt='' />
              <img class='image-btn tr-rotate' id='centerSideImage' src=${SVG.leftSide} onclick="this.parentNode.parentNode.style.width = '50.01%'; this.parentNode.parentNode.style.float = 'right'; this.parentNode.parentNode.style.margin = '6px 0 0 10px'; this.parentNode.parentNode.parentNode.style.display = 'inline';" alt='' />
              <img class='image-btn' id='removeThisBlock' src=${SVG.remove} onmouseover="this.src='${SVG.removeHover}'" onmouseleave="this.src='${SVG.remove}'" onclick="const block=this.parentNode.parentNode.parentNode; block.parentNode.removeChild(block)" alt='' title='видалити' />
            </div>
            <img class='paste-img' src=${url} alt='' 
                    onmouseover="
                    let div = this.parentNode;
                    let img = div.childNodes[1].childNodes;
                    if(div.style.width === '49.99%'){
                        img[1].src = '${SVG.leftSideHover}'
                    } else {
                        img[1].src = '${SVG.leftSide}'
                    }
                    if(div.style.width === '99%'){
                        img[3].src = '${SVG.fullSizeHover}'
                    } else {
                        img[3].src = '${SVG.fullSize}'
                    }
                    if( div.style.width === '50.01%'){
                        img[5].src = '${SVG.leftSideHover}'
                    } else {
                        img[5].src = '${SVG.leftSide}'
                    }
            " /> 
            </div>
        </section>
        <br>`

    if (document.all) {
      const range = document.selection.createRange()
      range.pasteHTML(img)
      range.collapse(false)
      range.select()
    } else {
      this.formatDoc('insertHTML', img)
      this._form.reset()
    }
    return null
  }

  handlePasteImage = e => {
    const { handleSetError } = this.props
    const file = e.target.files[0]
    if (file) {
      let arr = file.name.split('.')
      const type = arr[arr.length - 1]
      const types = ['png', 'jpg', 'jpeg']
      const imgValid = types.includes(type)
      if (imgValid) {
        const convertToKilobytes = file.size / 1000
        if (convertToKilobytes < 2048) {
          const reader = new FileReader()
          reader.onloadend = () => {
            this.handleImage(reader.result)
          }
          if (file && imgValid) {
            reader.readAsDataURL(file)
          }
        } else {
          handleSetError('Надто великий розмір зображення')
        }
      } else {
        handleSetError('Не коректний формат зображення')
      }
    }
  }

  handleValidUrl = str => {
    try {
      new URL(str)
    } catch (_) {
      return false
    }

    return true
  }

  handlePasteText = e => {
    e.preventDefault()
    const paste = (e.originalEvent || e).clipboardData.getData('text/plain')
    this.handleValidUrl(paste)
    if (this.handleValidUrl(paste) && paste.includes('youtube.com/watch?')) {
      try {
        let url = paste.replace('watch?', 'embed/')
        url = url.split('/embed/')
        let arr = url[1].split('&')
        arr = arr.filter(i => i.includes('v='))
        url = `${url[0]}/embed/${arr[0].replace('v=', '')}`

        const node = `<div class="video-wrapper">
          <iframe 
          title="video"
          class='video-iframe'
          modestbranding="0"
          allowfullscreen
          src=${url}></iframe>
          </div><br>`

        this.formatDoc('insertHTML', node)
      } catch (e) {
        return false
      }
    } else if (this.handleValidUrl(paste)) {
      const link = `<a class='added-link' target="_blank" href=${paste}>${paste}</a>`

      this.formatDoc('insertHTML', link)
    } else {
      this.formatDoc('insertHTML', paste)
    }
  }

  componentDidUpdate() {
    try {
      const { editorRef } = this.props
      editorRef.addEventListener('paste', e => {
        e.preventDefault()
        const text = (e.originalEvent || e).clipboardData.getData('text/plain')
        this.formatDoc('insertText', text)
      })

      editorRef.addEventListener('keydown', e => {
        if (e.keyCode === 13) {
          setTimeout(() => {
            this.formatDoc('formatBlock', 'p')
          }, 0)
          this.setState({ quotes: false })
        }
      })
    } catch (e) {
      return e
    }
  }

  componentDidMount() {
    const { editorRef } = this.props

    editorRef.current.addEventListener('paste', this.handlePasteText)

    editorRef.current.addEventListener('keydown', e => {
      if (e.keyCode === 13) {
        setTimeout(() => {
          this.formatDoc('formatBlock', 'p')
        }, 0)
        this.setState({ quotes: false })
      }
    })
  }

  formatDoc = (sCmd, value) => {
    const { editorRef } = this.props

    document.execCommand(sCmd, false, value)
    editorRef.current.focus()
  }

  render() {
    const { open } = this.state
    const { editorRef } = this.props

    return (
      <>
        <div className="editor-border">
          <div className="editor-btns">
            {this.buttons.map((type, index) => {
              const { url, hover, title, onClick, image } = type
              return (
                <div key={index} className="editor-img">
                  <img
                    src={url}
                    alt=""
                    onClick={onClick}
                    className="editor-img__button"
                    onMouseEnter={() => this.handleMouseAction(hover, index)}
                    onMouseLeave={() => this.handleMouseAction(url, index)}
                  />
                  <span className="editor-img__title">{title}</span>
                  {image ? (
                    <form
                      className="btn-form editor-before__type"
                      ref={node => (this._form = node)}
                    >
                      <input
                        type="file"
                        onChange={this.handlePasteImage}
                        onMouseEnter={() => this.handleMouseAction(hover, index)}
                        onMouseLeave={() => this.handleMouseAction(url, index)}
                        title=""
                        className="btn-map editor-before__input"
                      />
                    </form>
                  ) : null}
                </div>
              )
            })}
          </div>
          <div ref={editorRef} contentEditable={true} className="editor" id="editor"></div>
        </div>

        <LinkPopup
          open={open}
          onCloseModal={this.handleClosePopup}
          onSuccess={this.handlePasteLink}
        />
      </>
    )
  }
}

export default Editor
