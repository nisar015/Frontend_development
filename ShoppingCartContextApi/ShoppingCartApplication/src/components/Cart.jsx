import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Cart extends Component{
    render(){
        return <div>
            <UserConsumer>
                console.log(value)
                            {
                                (value)=>{
                                    return <ul>
                                        <li>{value.id}</li>
                                        <li>{value.name}</li>
                                        <li>{value.price}</li>
                                        <li><button onClick={this.handleRemoveFromCart}>RemoveFromCart</button></li>
                                    </ul>
                                }
                            }
            </UserConsumer>
        </div>
    }
}
export default Cart