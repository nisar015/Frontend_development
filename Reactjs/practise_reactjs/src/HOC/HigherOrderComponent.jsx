import { Component } from "react"

const HigherOrderComponent = (WrapperComp)=>{
    return class NewComp extends Component{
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
            return <WrapperComp {...this.state}
            handleincreament={this.handleincrease()}
            handleDecreament={this.handledecrease()}
            handlereset={this.handlereset()}
            ></WrapperComp>
        }
    }
}
export default HigherOrderComponent