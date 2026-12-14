import React from 'react'
import Cropper from 'react-easy-crop'

function CropImage({
  cropClass,
  image,
  crop,
  zoom,
  initialCAP,
  mainImage,
  errorMainImage,
  onCropChange,
  onCropComplete,
  onZoomChange,
  handleChangeMainPhoto,
}) {
  const aspect = 16 / 9

  return (
    <>
      <div className={cropClass}>
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          onCropChange={onCropChange}
          onCropComplete={onCropComplete}
          onZoomChange={onZoomChange}
          showGrid={false}
          initialCroppedAreaPixels={initialCAP}
          classes={{
            containerClassName: 'containerClassName',
            mediaClassName: 'mediaClassName',
            cropAreaClassName: 'cropAreaClassName',
          }}
        />

        <div className="box-wrapper">
          <input
            type="file"
            name="file-2"
            id="main-image"
            className="inputfile inputfile-2"
            onChange={handleChangeMainPhoto}
          />
          <label htmlFor="main-image">
            <div className="oval">
              <div className="vertical" />
              <div className="horizontal" />
            </div>
            <p className="add-image">{mainImage ? 'Змінити' : 'Додати'} основне зображення</p>
            <span className="type-image">(Менше 2 МБ в форматі jpeg, jpg, png)</span>
          </label>
        </div>
      </div>

      <div className="editor-error__mainImage">{errorMainImage}</div>
    </>
  )
}

export default CropImage
