import { Component } from "react";
import { UserProvider } from "../context/CartContext";
import ProductList from "./ProductList";
class Header extends Component {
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
        return <div>
            <h1 style={{color:"black"}}>My Shopping Store.</h1>
            <UserProvider value={this.state.products}>
                <ProductList/>
            </UserProvider>
        </div>
    }
}
export default Header 