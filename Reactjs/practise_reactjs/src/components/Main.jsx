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
        <Parent/>
        </>
    }
}
export default Main