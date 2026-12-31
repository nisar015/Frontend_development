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
                                    value.cartlength === null
                                        ? <h2>Cart is empty</h2>
                                        :

                                        value.cartitems.map((val) => {
                                            return (
                                                <ul key={val.id}>
                                                    <li>{val.id}</li>
                                                    <li>{val.name}</li>
                                                    <li>{val.price}</li>
                                                    <li><button onClick={() => value.handleRemoveFromCart(val.id)}>RemoveFromCart</button></li>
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