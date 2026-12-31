import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
import Footer from "./Footer";

class Cart extends Component {
    
    render() {
        return <div>
            <h1>Cart</h1>
            <UserConsumer>
                {
                    (value) => {
                        // console.log(value)   
                        return (
                            <>
                                {
                                    value.cartitems.map((val,id) => {
                                        return (
                                            <ul key={id}>
                                                <li>{val.id}</li>
                                                <li>{val.name}</li>
                                                <li>{val.price}</li>
                                                <li><button onClick={()=>value.cartitems.handleRemoveFromCart(id)}>RemoveFromCart</button></li>
                                            </ul>
                                        )
                                    })

                                }
                            
                            </>
                        )
                    }
                }
            </UserConsumer >
        </div>
    }
}
export default Cart