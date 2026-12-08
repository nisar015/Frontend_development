import { Component } from "react";
import Second from "./Second";
import { ContextProvider } from "./UserContext";

class First extends Component {
    constructor() {
        super()
        this.state = {
            message: "this is another message"
        }
    }
    render() {
        return <div>
            <ContextProvider value={this.state.message}>
                <Second />
            </ContextProvider>
        </div>
    }
}
export default First