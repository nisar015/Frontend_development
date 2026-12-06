import { Component } from "react";

class Four extends Component{
    render(){
        return <div>
            <h2>four comp</h2>
            <h2>{this.props.msg}</h2>
        </div>
    }
}
export default Four