import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Footer extends Component{
    render(){
        return <div>
            <UserConsumer>
                {
                    (value)=>{
                        return <h2>{value}</h2>
                    }
                }
            </UserConsumer>
        </div>
    }
}
export default Footer