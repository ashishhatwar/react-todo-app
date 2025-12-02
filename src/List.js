import { Component } from "react";
import { Todo } from "./Todo";

export class List extends Component {
  render() {

      const {todos, handleRemove} = this.props;

    return (
      <div className="list">
        

        {todos.map((item, index) => (
          <Todo 
            key = {index}
            text = {item.text}
            index = {index}
          handleRemove={handleRemove}/>
        ))}

      </div>
    );
  }
}
