import { Component } from "react";
import { UserConsumer } from "../context/CartContext";

class Footer extends Component{
    render(){
        return <div>
            <h2>Footer</h2>
            <h3>Total Cart Value</h3>
            <UserConsumer>
                {
                    (value)=>{
                        return (
                            <>
                            {
                                value.cartitems.reduce((a,b)=>{
                                    return a+b.price
                                },0)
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