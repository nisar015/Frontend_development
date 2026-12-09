import { Component } from "react";

class Counter extends Component{
    constructor(){
        super()
        this.state={
            count:0
        }
    }
    handleincrease=()=>{
        this.setState({count:this.state.count+1})
    }
    handledecrease=()=>{
        this.setState({count:this.state.count-1})
    }
    handlereset=()=>{
        this.setState({count:0})
    }
    render(){
        return (
            <div>
                {this.props.render(
                    {
                    count:this.state.count,
                    handleincrease:this.handleincrease,
                    handledecrease:this.handledecrease,
                    handlereset:this.handlereset
                    }
                    )
                }
            </div>
        )
    }
}
export default Counter