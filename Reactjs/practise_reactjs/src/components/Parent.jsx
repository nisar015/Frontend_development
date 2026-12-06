import { Component } from "react";
import Child from "./child";

class Parent extends Component{
    render(){
        console.log("thisi is",this.props.message);
        return <>
        <Child message={this.props.message}/>
        </>
    }
}
export default Parent