import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Cart extends Component {
    handleRemoveFromCart=()={

    }
    render() {
        return <div>
            <UserConsumer>
                {
                    (value) => {
                        return (
                            <>
                                {
                                    value.map((val) => {
                                        return (
                                            <ul key={val.id}>
                                                <li>{val.id}</li>
                                                <li>{val.name}</li>
                                                <li>{val.price}</li>
                                                <li><button onClick={this.handleRemoveFromCart(val)}>RemoveFromCart</button></li>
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