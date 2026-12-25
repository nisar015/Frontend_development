import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Cart extends Component {
    render() {
        return <div>
            <UserConsumer>
                {
                    (value) => {
                        // return <h1>{value}</h1>
                        return (
                            <>
                            {
                                console.log(value)
                            }
                            </>
                        )
                        // return <ul>
                        //     <li style={{color:"white"}}>{value.id}</li>
                        //     <li>{value.name}</li>
                        //     <li>{value.price}</li>
                        //     <li><button onClick={this.handleRemoveFromCart}>RemoveFromCart</button></li>
                        // </ul>
                    }
                }
            </UserConsumer>
        </div>
    }
}
export default Cart