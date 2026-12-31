import { Component } from "react";
import { UserProvider } from "../context/CartContext";
import './ProductList.css'
import Header from "./Header";
import Cart from "./Cart";
import Footer from "./Footer";
class ProductList extends Component {
    constructor() {
        super()
        this.state = {
            products: [
                { id: 1, name: "Laptop", price: 55000 },
                { id: 2, name: "Mobile", price: 25000 },
                { id: 3, name: "Headphones", price: 2000 },
                { id: 4, name: "Keyboard", price: 1500 },
                { id: 5, name: "Mouse", price: 800 }
            ],
            cartitems: [],
            cartlength:null
        }
    }
    handleAtoCart = (pro) => {
        console.log(pro)
        const cartitem = [...this.state.cartitems];
        cartitem.push(pro);
        console.log(cartitem.length)
        this.setState({ cartitems: cartitem });
        // console.log(this.state.cartitems)

    };
    handleRemoveFromCart = (id) => {
        console.log(id)
        const newc=this.state.cartitems.filter((cartitem)=>{
            return cartitem.id !== id
        })
        this.setState({cartitems:newc})
    }
    render() {
        return <>
        <h1>My Shopping Cart</h1>
            {
                this.state.products.map((pro) => {
                    return <ul key={pro.id}>
                        <li>{pro.id}</li>
                        <li>{pro.name}</li>
                        <li>{pro.price}</li>
                        <li><button onClick={() => { this.handleAtoCart(pro) }}>AddToCart</button></li>

                    </ul>

                })
            }
            <UserProvider value={{
                cartitems: this.state.cartitems,
                cartlength:this.state.cartitems.length,
                handleRemoveFromCart: this.handleRemoveFromCart
            }}>
                <Header/>
                <hr style={{width:100}} />
                <Cart/>
                {this.state.cartitems.length !== 0 ? <hr style={{width:100}} /> : <hr style={{width:0}} />}
                <Footer/>
            </UserProvider>
        </>
    }
}
export default ProductList