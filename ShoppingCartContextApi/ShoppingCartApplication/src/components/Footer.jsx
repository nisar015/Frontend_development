import { Component } from "react";

class Footer extends Component{
    render(){
        return <div>
            <h2>Footer</h2>
            {
                (value)=>{
                    console.log(value)
                }
            }
        </div>
    }
}
export default Footer