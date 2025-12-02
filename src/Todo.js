import { Component } from "react";

export class Todo extends Component {
  render() {
    const { text, index, handleRemove } = this.props;
    return (
      <div className="todo">
        <p>{text}</p>
        
      
        <button onClick={() => handleRemove(index)}>x</button>
      </div>
    );
  }
}
