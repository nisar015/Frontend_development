import { Component } from "react";
import '.ProductList.css'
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
                                    return (
                                        <div key={val.id}>
                                            <h3>ID : {val.id}</h3>
                                            <h3>Name : {val.name}</h3>
                                            <p>Price : {val.price}</p>
                                        </div>

                                    )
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