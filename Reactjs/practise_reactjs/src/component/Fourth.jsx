import { Component } from "react";
import { ContextConsumer } from "./UserContext";

class Fourth extends Component{
    render(){
        return <div>
            <ContextConsumer>
                {
                    (value)=>{
                        return <h1 style={{color:"green"}}>{value}</h1>
                    }
                }
            </ContextConsumer>
        </div>
    }
}
export default Fourth