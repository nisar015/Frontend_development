import { Component } from 'react'
import Two from './Two'
class One extends Component {
    constructor(){
        super()
        this.state={
            message:"this is a message"
        }
    }
  render() {
    return (
      <div>
        <h2>One comp</h2>
        <Two msg={this.state.message}/>
      </div>
    )
  }
}
export default One
