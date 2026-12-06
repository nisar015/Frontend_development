import { Component } from "react";
import Child from "./child";

class Parent extends Component{
    render(){
        return <div>
            
      <h2>Parent Component</h2>
      <Child msg={this.state.message}/>
        </div>
    }
}
export default Parent