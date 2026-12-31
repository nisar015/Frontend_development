import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Footer extends Component{
    render(){
        return <div>
            <h2>Footer</h2>
            <UserConsumer>
                {
                    (value)=>{
                        return (
                            <>
                            {
                                value.cartitems.map((cartval)=>{
                                    <li>{cartval.Price}</li>
                                })
                            }
                            </>
                        )
                    }
                }
            </UserConsumer>
        </div>
    }
}
export default Footer