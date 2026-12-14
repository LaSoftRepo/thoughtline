import React from 'react'

function SelectCategory({
  setCategory,
  selectedRefs,
  imgRefs,
  listRefs,
  divIcon,
  selectedCategory,
  categoryIco,
  dropdownList,
  category,
  handleSetValue,
}) {
  return (
    <div className="input-block">
      <label className="label-text">Категорія</label>

      <div className="my-list" onClick={setCategory}>
        <div className="div-form__input" ref={selectedRefs}>
          {divIcon ? <img className="div-form__img" src={divIcon} alt="" /> : null}
          {selectedCategory}
          <img
            src={categoryIco}
            ref={imgRefs}
            className="div-dropdown"
            alt=""
            onClick={setCategory}
          />
        </div>

        <ul className={dropdownList} ref={listRefs}>
          {category
            ? category.map(({ value, image }, index) => {
                return (
                  <li onClick={() => handleSetValue(value, image)} className="list-li" key={index}>
                    <img className="div-form__img" src={image} alt="" />
                    {value}
                  </li>
                )
              })
            : null}
        </ul>
      </div>

      <div className="newPassError" />
    </div>
  )
}

export default SelectCategory
