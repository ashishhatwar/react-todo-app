import "./styles.css";
import { Component } from "react";
import { List } from "./List";
import { Form } from "./Form";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [
        { text: "Do the laundry" },
        { text: "Iron the clothes" },
        { text: "Go for a walk" }
      ]
    };
  }
  handleAdd = (text) => {
    
    if(text.trim() === ''){
      return
    }

    this.setState({
      todos: [...this.state.todos, { text }]
    })

  };

  handleRemove = (index) => {
    
    const updatedTodos = this.state.todos.filter((_, i) => i !== index);
    this.setState({ todos: updatedTodos });

  };
  render() {
    return (
      <div className="App">
        <span>Todo</span>
        
        <Form handleAdd={this.handleAdd} />
        <List todos={this.state.todos} handleRemove={this.handleRemove}/>
      </div>
    );
  }
}
