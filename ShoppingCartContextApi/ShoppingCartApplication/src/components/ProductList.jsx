import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
class ProductList extends Component{
    render(){
        // console.log({});
        return <>
        <UserConsumer>
            {
                (value)=>{
                    return <h2>Head
                    </h2>
                }
            }
        </UserConsumer>
        </>
    }
}
export default ProductList