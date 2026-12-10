import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
class ProductList extends Component {
    render() {
        return <>
            <UserConsumer>
                {
                    (value) => {
                        return (
                            <div>
                                {value.map((value) => {
                                    <div key={value.id}>
                                        <h3>{value.id}</h3>
                                        <p>Price : {value.price}</p>
                                    </div>
                                })}
                            </div>
                        )
                    }
                }
            </UserConsumer>
        </>
    }
}
export default ProductList