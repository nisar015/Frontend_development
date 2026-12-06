import { Component } from "react";
import Third from "./Third";

class Second extends Component{
    render(){
        return <div>
            <Third msg={this.props.msg}/>
        </div>
    }
}
export default Second