import { Component } from "react";
import Three from "./Three";
class Two extends Component{
    render(){
        console.log(this.props.msg);
        return <div>
            <h2>Two comp</h2>
            <Three msg={this.props.msg}/>
        </div>
    }
}
export default Two