import { Component } from "react";
import Child from "./child";

class Parent extends Component{
    render(){
        return <>
        <Child/>
        </>
    }
}
export default Parent