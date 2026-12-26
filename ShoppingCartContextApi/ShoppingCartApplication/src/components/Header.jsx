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
                        return <>
                        {
                            value.map((val)=>{
                                return <ul>
                                    <li>{val.cartitems}</li>
                                </ul>
                            })
                        }
                        </>
                    }
                }
            </UserConsumer>
        </div>
    }
}
export default Header