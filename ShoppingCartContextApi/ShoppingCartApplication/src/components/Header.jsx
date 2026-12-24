import { Component } from "react";
import { UserProvider } from "../context/CartContext";
import ProductList from "./ProductList";
class Header extends Component {
    
    render() {
        return <div>
            <h1>My Shopping Store.</h1>
            <ProductList/>
        </div>
    }
}
export default Header