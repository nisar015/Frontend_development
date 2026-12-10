import { Component } from "react";
import { userConsumer } from "../context/CartContext";
class ProductList extends Component{
    render(){
        return <>
        <userConsumer>
            return {
                (value)=>{
                    return <h2>{value}</h2>
                }
            }
        </userConsumer>
        </>
    }
}
export default ProductList