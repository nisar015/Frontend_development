import { Component } from "react";
import HigherOrderComponent from "./HigherOrderComponent";

class MouseHoverHOC extends Component {
    render() {
        return <div>
            <button onMouseOver={this.props.handleincreament}>Increament</button>
            <button onMouseOver={this.props.handleDecreament}>Decreament</button>
            <button onMouseOver={this.props.handlereset}>reset</button>
            <h2>{this.props.count}</h2>
        </div>
    }
}
export default HigherOrderComponent(MouseHoverHOC)