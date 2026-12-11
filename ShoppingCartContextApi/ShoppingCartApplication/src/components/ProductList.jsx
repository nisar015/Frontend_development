import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
class ProductList extends Component {
    render() {
        return <>
            <UserConsumer>
                {
                    (value) => {
                        return (
                            <div style={{width:150,height:150}}>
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