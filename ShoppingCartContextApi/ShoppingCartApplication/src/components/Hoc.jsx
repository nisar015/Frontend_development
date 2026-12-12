import { Component } from "react";

const Hoc =(WrapperComp)=>{
    return class NewComp extends Component{
        constructor(){
            super()
            this.state={
                cart:[

                ],
                newcart:{
                    id:"",
                    name:"",
                    price:""
                }
            }
        }
        handleaddtocart=()=>{
            const newcart=[...this.state.cart]
            newcart.push()
            this.setState()
        }
        render(){
            return <WrapperComp 
            {...this.state} 
            handleaddcart={this.handleaddtocart}/>
        }
    }

}
export default Hoc