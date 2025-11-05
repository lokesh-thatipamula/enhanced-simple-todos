import {Component} from 'react'

import './index.css'
import TodoItem from '../TodoItem'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  state = {todosList: initialTodosList, id: initialTodosList.length, item: ''}

  deleteTodo = id => {
    const {todosList} = this.state
    const filteredTodosList = todosList.filter(each => each.id !== id)
    this.setState({todosList: filteredTodosList})
  }

  updateItem = evt => {
    this.setState({item: evt.target.value})
  }

  onAddTodo = () => {
    const {item, id} = this.state

    const temp = item.split(' ')

    const last = temp[temp.length - 1]

    if (Number(last)) {
      temp.pop()
      const s = temp.join(' ')

      for (let i = 0; i < Number(last); i + 1) {
        if (s.trim() !== '') {
          initialTodosList.push({
            id: id + i,
            title: s,
          })
        }
      }
      this.setState(prevState => ({
        todosList: initialTodosList,
        id: prevState.id + Number(last),
        item: '',
      }))
    } else if (item.trim() !== '') {
      initialTodosList.push({
        id: id + 1,
        title: item,
      })
      this.setState(prevState => ({
        todosList: initialTodosList,
        id: prevState.id + 1,
        item: '',
      }))
    }
  }

  render() {
    const {todosList, item} = this.state

    return (
      <div className="bg">
        <div className="container">
          <h1>Simple Todos</h1>
          <div>
            <input
              className="title-input"
              type="textbox"
              value={item}
              onChange={this.updateItem}
            />
            <button type="button" onClick={this.onAddTodo}>
              Add
            </button>
          </div>
          <ul>
            {todosList.map(each => (
              <TodoItem
                todoDetails={each}
                key={each.id}
                deleteTodo={this.deleteTodo}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
