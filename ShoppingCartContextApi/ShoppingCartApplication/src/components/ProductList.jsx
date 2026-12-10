import { Component } from "react";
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