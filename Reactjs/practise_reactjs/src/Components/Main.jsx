import { Component } from "react";
import Parent from "./parent";
class Main extends Component {
    constructor() {
        super()
        this.state = {
            message: "this ia a msg"
        }
    }
    render() {
        return <div>

            <h2>Main Component</h2>
            <Parent msg={this.state.message}/>
        </div>
    }
}
export default Main 