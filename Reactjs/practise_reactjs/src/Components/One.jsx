import { Component } from 'react'
import Two from './Two'
class One extends Component {
  render() {
    return (
      <div>
        <h2>One comp</h2>
        <Two />
      </div>
    )
  }
}
export default One
