import { AppBar } from "../component/Appbar"
import {Balance} from "../component/Balance"
import { Users} from "../component/User"
export const Dashboard= ()=>{
    return <div>
        <AppBar/>
        <div className="m-8">
            <Balance value={"10,000"}/>
            <Users/>
        </div>
    </div>
}