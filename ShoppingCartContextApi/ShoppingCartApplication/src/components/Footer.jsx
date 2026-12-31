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
                                    return (
                                        cartval.reduce((a,b)=>{
                                            return a+b.price
                                        },0)
                                    )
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