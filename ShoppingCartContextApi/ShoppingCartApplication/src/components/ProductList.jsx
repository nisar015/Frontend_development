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
                                {value.map((val) => {
                                    <div key={val.id}>
                                        <h3>{val.id}</h3>
                                        <p>Price : {val.price}</p>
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