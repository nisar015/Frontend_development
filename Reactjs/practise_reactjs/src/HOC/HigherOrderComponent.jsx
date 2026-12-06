import { Component } from "react"

const HigherOrderComponent = (WraperComp) => {
    return class Newcomp extends Component {
        constructor() {
            super()
            this.state = {
                count: 0
            }
        }
        handleincreament=()=>{
            this.setState({count:this.state.count+1})
        }
        handleDecreament=()=>{
            this.setState({count:this.state.count-1})
        }
        handlereset=()=>{
            this.setState({count:0})
        }
        render(){
            return <WraperComp {...this.state}
            handleincreament={this.handleincreament}
            handleDecreament={this.handleDecreament}
            handlereset={this.handlereset}
            >
            </WraperComp>
        }
    }
}
export default HigherOrderComponent