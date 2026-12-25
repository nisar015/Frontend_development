import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Cart extends Component {
    
    render() {
        return <div>
            <UserConsumer>
                {
                    (value) => {
                        console.log(value)
                        return (
                            <>
                                {
                                    value.map((val,i) => {
                                        return (
                                            <ul key={val.id}>
                                                <li>{val.id}</li>
                                                <li>{val.name}</li>
                                                <li>{val.price}</li>
                                                <li><button onClick={()=>value.handleRemoveFromCart(i)}>RemoveFromCart</button></li>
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