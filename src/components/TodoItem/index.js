import {useState} from 'react'

import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo} = props
  const {id, title} = todoDetails

  const [mode, toogleEditAndSave] = useState('save')

  const [check, updateCheck] = useState(false)

  const [item, updateItem] = useState(title)

  const titleClass = check ? 'title' : ''

  const onDelete = () => {
    deleteTodo(id)
  }

  const onClickCheck = () => {
    updateCheck(prevState => !prevState)
  }

  const changeMode = () => {
    if (mode === 'save') {
      toogleEditAndSave('edit')
    } else {
      toogleEditAndSave('save')
    }
  }

  const onEditTitle = evt => {
    updateItem(evt.target.value)
  }

  return (
    <li className="eachTodo">
      <input type="checkbox" onChange={onClickCheck} />
      {mode === 'save' ? (
        <p className={titleClass}>{item}</p>
      ) : (
        <input
          className="title-input"
          type="textbox"
          value={item}
          onChange={onEditTitle}
        />
      )}
      <button type="button" onClick={changeMode}>
        {mode === 'save' ? 'Edit' : 'Save'}
      </button>
      <button type="button" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
