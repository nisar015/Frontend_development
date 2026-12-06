import { Component } from "react";
import Child from "./child";

class Parent extends Component{
    render(){
        return <>
        <Child message={this.props.message}/>
        </>
    }
}
export default Parent