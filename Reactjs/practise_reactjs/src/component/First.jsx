import { Component } from "react";
import Second from "./Second";

class First extends Component{
    constructor(){
        super()
        this.state={
            message:"this is another msg"
        }
    }
    render(){
        return <div>
            <Second msg={this.state.message}/>
        </div>
    }
}
export default First