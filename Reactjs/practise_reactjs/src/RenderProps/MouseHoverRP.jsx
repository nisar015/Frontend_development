import { Component } from "react";
// import HOCRP from "./HOCRP";
import Counter from "./Counter";

class MouseHoverRP extends Component {
    render() {
        return (
            <div>
                <Counter render={({ count, handleincrease, handledecrease, handlereset }) => (
                    <div>
                        console.log({count});
                        <h2>Hover count</h2>
                        <h3>Count: {count}</h3>
                        <button onMouseOver={handleincrease}>Increament</button>
                        <button onMouseOver={handledecrease}>decreament</button>
                        <button onMouseOver={handlereset}>reset</button>
                    </div>
                )} />
            </div>
        )
    }
}
export default MouseHoverRP