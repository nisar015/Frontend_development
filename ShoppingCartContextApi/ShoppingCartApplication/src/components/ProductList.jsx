import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
import Hoc from "./Hoc";
// import './ProductList.css'
class ProductList extends Component {
    render() {
        return <>
            <UserConsumer>
                {
                    (value) => {
                        return (
                            <div id="main_card">
                                {value.map((val) => {
                                    return (
                                        <div className="card" key={val.id}>
                                            <h3>ID : {val.id}</h3>
                                            <h3>Name : {val.name}</h3>
                                            <p>Price : {val.price}</p>
                                            <button type="button" onClick={this.props.handleaddcart}>AddToCart</button>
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
export default Hoc(ProductList)