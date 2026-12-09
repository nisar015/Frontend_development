import { Component } from "react";
// import HOCRP from "./HOCRP";
import Counter from "./Counter";

class ClickRP extends Component{
    render(){
        return (
            <div>

                <Counter render={({count,handleincrease,handledecrease,handlereset})=>(
                    <div>
                        <h2>click count</h2>
                        <h3>Count: {count}</h3>
                        <button onClick={handleincrease}>Increament</button>
                        <button onClick={handledecrease}>decreament</button>
                        <button onClick={handlereset}>reset</button>
                    </div>
                )}/>
            </div>
        )
    }
}
export default ClickRP