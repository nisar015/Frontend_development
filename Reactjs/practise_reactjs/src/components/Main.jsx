import { Component } from "react";
import Parent from "./parent";

class Main extends Component{
    constructor(){
        super()
        this.state={
            msg:"this is a message"
        }
    }
    render(){
        return <>
        <h1>thios heading</h1>
        <Parent  message={this.state.msg}/>
        </>
    }
}
export default Main