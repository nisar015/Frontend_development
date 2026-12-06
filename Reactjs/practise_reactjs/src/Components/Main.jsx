import { Component } from "react";
import Parent from "./parent";
class Main extends Component{
    constructor(){
        super()
        this.state={
            message:"this ia a msg"
        }
    }
    render(){
        return <div>
            <Parent />
        </div>
    }
}
export default Main 