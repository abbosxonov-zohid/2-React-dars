import React, { Component } from "react";

export default class Card extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "Zohid",
      age: 16,
    };
  }

  incAge = () => {
    this.setState({
      age: this.state.age + 1,
    });
  };

  minAge = () => {
    this.setState({
      age: this.state.age - 1,
    })
  }

  render() {
    return (
      <div>
        <h2>My name is {this.state.name} </h2>
        <h3>Uning yoshi  {this.state.age} </h3>
        <button onClick={this.incAge}>+</button>
        <button onClick={this.minAge}>-</button>
      </div>
    );
  }
}
