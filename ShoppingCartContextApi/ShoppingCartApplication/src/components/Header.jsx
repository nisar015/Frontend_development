import { Component } from "react";
import { UserConsumer, UserProvider } from "../context/CartContext";
import ProductList from "./ProductList";
class Header extends Component {
    
    render() {
        return <div>
            <h1>My Shopping Store.</h1>
            <UserConsumer>
                {
                    (value)=>{
                        return (
                            <>
                            {
                                <h2>{value.cartlength}</h2>
                            }
                            </>
                        )
                    }
                }
            </UserConsumer>
        </div>
    }
}
export default Header