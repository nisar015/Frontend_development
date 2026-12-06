import { Component } from "react";
import User from "./user";

class Child extends Component{
    render(){
        return<>
        <User message={this.props.message}/>
        </>
    }
}
export default Child