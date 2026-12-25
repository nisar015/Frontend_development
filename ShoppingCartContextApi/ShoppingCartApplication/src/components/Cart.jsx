import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Cart extends Component{
    render(){
        return <div>
            <UserConsumer>
                            {
                                (value)=>{
                                    return <h1 style={{color:"green"}}>{value}</h1>
                                }
                            }
            </UserConsumer>
        </div>
    }
}
export default Cart