import { Component } from "react";
import { UserConsumer } from "../context/CartContext";
class ProductList extends Component{
    render(){
        return <>
        <UserConsumer>
            {
                (value)=>{
                    return <h2>{value}</h2>
                }
            }
        </UserConsumer>
        </>
    }
}
export default ProductList