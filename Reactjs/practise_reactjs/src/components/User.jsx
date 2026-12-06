import { Component } from "react";

class User extends Component{
    render(){
        console.log(this.props.message);
        return <>
        <h2 style={{color:"green"}}>{this.props.message}</h2>
        </>
    }
}
export default User