import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Cart extends Component {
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
                                                <li style={{ color: "white" }}>{val.id}</li>
                                                <li>{val.name}</li>
                                                <li>{val.price}</li>
                                                <li><button onClick={this.handleRemoveFromCart}>RemoveFromCart</button></li>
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