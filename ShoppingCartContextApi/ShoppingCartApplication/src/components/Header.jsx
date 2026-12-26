import { Component } from "react";
import { UserConsumer, UserProvider } from "../context/CartContext";
import ProductList from "./ProductList";
import Cart from "./Cart";
class Header extends Component {
    
    render() {
        return <div>
            <h1>My Shopping Store.</h1>
            <Cart/>
            {/* <UserConsumer>
                {
                    (value)=>{
                        console.log(value)
                        return <>
                        {
                            <h2>{value.cartitems.length}</h2>
                        }
                        </>
                    }
                }
            </UserConsumer> */}
        </div>
    }
}
export default Header