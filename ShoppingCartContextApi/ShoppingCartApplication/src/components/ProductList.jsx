import { Component } from "react";
import { UserProvider } from "../context/CartContext";
import Hoc from "./Hoc";
import Header from "./Header";
// import './ProductList.css'
class ProductList extends Component {
    constructor() {
        super()
        this.state = {
            products: [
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
            <ul>
                {
                    this.state.products.map((pro) => {
                        return <ul>
                            <li>{pro.id}</li>
                            <li>{pro.name}</li>
                            <li>{pro.price}</li>
                            <li><button>AddToCart</button></li>
                        </ul>
                    })
                }
            </ul>
            <UserProvider value={this.state.products}>
                <Header />
            </UserProvider> 
        </>
    }
}
export default ProductList