import { Component } from "react";
import HigherOrderComponent from "./HigherOrderComponent";

class MouseHoverHOC extends Component {
    render() {
        return <div>
            <button onClick={this.props.handleincreament}>Increament</button>
            <button onClick={this.props.handleDecreament}>Decreament</button>
            <button onClick={this.props.handlereset}>reset</button>
        </div>
    }
}
export default HigherOrderComponent(MouseHoverHOC)