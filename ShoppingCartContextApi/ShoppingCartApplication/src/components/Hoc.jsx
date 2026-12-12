import { Component } from "react";

const Hoc =(WrapperComp)=>{
    return class NewComp extends Component{
        constructor(){
            super()
            this.state={
                cart:[
                    
                ]
            }
        }
        handleaddtocart=()=>{

        }
        render(){
            return <WrapperComp 
            {...this.state} 
            handleaddcart={this.handleaddtocart}/>
        }
    }

}
export default Hoc