import { Component } from "react";
import { UserConsumer, UserProvider } from "../context/CartContext";
import ProductList from "./ProductList";
class Header extends Component {
    
    render() {
        return <div>
            <h1>My Shopping Store.</h1>
            <h2>
            <UserConsumer>
                {
                    (value)=>{
                        return (
                            <>
                            {
                                console.log(value)
                            }
                            </>
                        )
                    }
                }
            </UserConsumer>

            </h2>
        </div>
    }
}
export default Header