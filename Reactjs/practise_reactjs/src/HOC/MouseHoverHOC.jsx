import { Component } from "react";
import HigherOrderComponent from "./HigherOrderComponent";

class MouseHoverHOC extends Component {
    render() {
        return <div>
            <button onClick={this.props.handleincreament}>Increament</button>
            <button onClick={this.props.handleDecreament}>Decreament</button>
            <button onClick={this.props.handlereset}>reset</button>
            <h2>{this.props.count}</h2>
        </div>
    }
}
export default HigherOrderComponent(MouseHoverHOC)