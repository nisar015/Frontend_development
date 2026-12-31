import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Footer extends Component{
    render(){
        return <div>
            <UserConsumer>
                {
                    (value)=>{
                        return (
                            <>
                            {
                                value.cartitems.map((cartval)=>{
                                    <li>{cartval}</li>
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