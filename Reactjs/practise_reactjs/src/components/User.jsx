import { Component } from "react";

class User extends Component{
    render(){
        return <>
        <h2>{this.props.message}</h2>
        </>
    }
}
export default User