import { Component } from "react";
import Fourth from "./Fourth";

class Third extends Component{
    render(){
        return <div>
            <Fourth msg={this.props.msg}/>
        </div>
    }
}
export default Third