import { Component } from "react";
import Three from "./Three";
class Two extends Component{
    render(){
        console.log(this.props.msg);
        return <div>
            <h2>Two comp</h2>
            <Three />
        </div>
    }
}
export default Two