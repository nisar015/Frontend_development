import { Component } from "react";
// import HOCRP from "./HOCRP";
import Counter from "./Counter";

class MouseHoverRP extends Component {
    render() {
        return (
            <div>
                <Counter render={({ count, handleincrease, handledecrease, handlereset }) => (
                    <div>
                        <h2>Hover count</h2>
                        <h3>Count: {count}</h3>
                        <button onMouseEnter={handleincrease}>Increament</button>
                        <button onMouseEnter={handledecrease}>decreament</button>
                        <button onMouseEnter={handlereset}>reset</button>
                    </div>
                )} />
            </div>
        )
    }
}
export default MouseHoverRP