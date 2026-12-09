import { Component } from "react";
// import HOCRP from "./HOCRP";
import Counter from "./Counter";

class ClickRP extends Component {
    render() {
        return (
            <div>
                <Counter render={({ count, handleincrease, handledecrease   , handlereset }) => {
                    <div>
                        <h2>count:{count}</h2>
                        <button onClick={handleincrease}>increse</button>
                        <button onClick={handledecrease}>decrease</button>
                        <button onClick={handlereset}>reset</button>
                    </div>
                }} />
            </div>
        )
    }
}
export default ClickRP