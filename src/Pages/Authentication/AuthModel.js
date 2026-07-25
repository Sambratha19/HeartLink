import Login from "./login";
import Signup from "./signup";
import "../Pages_Styles/AuthModel.css";

function AuthModel({mode, close}){
    return(
        <>
        <div className="popup">
            <div className="popup-content">
                <button className="close" onClick={close}>✖</button>
                {
                    mode==="login" ?(
                        <Login close={close}/>
                    ):(
                        <Signup close={close}/>
                    )
                }
            </div>
        </div>
        </>
    )
}

export default AuthModel;