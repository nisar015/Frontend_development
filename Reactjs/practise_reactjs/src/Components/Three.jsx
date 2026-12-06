import { Component } from "react";
import Four from "./Four";

class Three extends Component{
    render(){
        return <div>
            <h2>Three comp</h2>
            <Four/>
        </div>
    }
}
export default Three