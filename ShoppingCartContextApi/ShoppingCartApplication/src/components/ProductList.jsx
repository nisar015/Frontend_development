import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
import Hoc from "./Hoc";
// import './ProductList.css'
class ProductList extends Component {
    constructor() {
        super()
        this.state = {
            products : [
                { id: 1, name: "Laptop", price: 55000 }, 
                { id: 2, name: "Mobile", price: 25000 }, 
                { id: 3, name: "Headphones", price: 2000 },
                { id: 4, name: "Keyboard", price: 1500 }, 
                { id: 5, name: "Mouse", price: 800 }
            ]
        }
    }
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