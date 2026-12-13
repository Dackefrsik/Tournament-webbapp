import PropTypes from "prop-types"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
import axios from "axios";

function LoginModal({setLoggedin, title}){

    // Route navigation
    const navigation = useNavigate();

    //#region useRefs
    const modalRef = useRef()
    const usernameRef = useRef()
    const passwordRef = useRef()
    //#endregion

    //#region useStates
    const [usernameErrorText, setUsernameErrorText] = useState("")
    const [passwordErrorText, setPasswordErrorText] = useState("")
    //#endregion

    //#region showing current modal
    useEffect(() => {
        modalRef.current.showModal();
    }, [])
    //#endregion

    //#region Function for login
    async function Login(){
        clearErrorText()

        if(usernameRef.current.value.trim() !== ""){
            if(passwordRef.current.value !== ""){
                
                try{
                    const response = await LoginControl()

                    console.log("Response: ", response)

                    if(response.data.success){
                        setLoggedin(true)
                        if(response.data.role === "admin"){
                            navigation("/admin")
                        }
                        else if(response.data.role === "user"){
                            navigation("/")
                        }
                    }
                }catch(error){
                    setLoggedin(false)

                    setPasswordErrorText(
                        error.response?.data?.error ||
                        "Login filed"
                    )
                }                
            }
            else{    
                setPasswordErrorText("Enter a password")
            }
        }
        else{
            setUsernameErrorText("Enter a username")
        }   

    }

    //#region function for clearing error
    function clearErrorText(){
        setPasswordErrorText("")
        setUsernameErrorText("")
    }
    //#endregion

    //#region function for validating log in
    async function LoginControl(){
        const respons = await axios.post(`${API_URL}/api/Login`,
            {
                username : usernameRef.current.value.trim(),
                password : passwordRef.current.value.trim()
            }
        )

        return respons
    }
    //#endregion

    //#region Retruning HTML from component
    return(
        <dialog className="dialog p-0 rounded-2 border-0 responsive-with-login" id="loginDialog" aria-labelledby="LoginDialog" ref={modalRef}>
            <div className="dialog-header modal-header w-100">
                <h1 className="dialog-title text-white" id="LoginDialogLabel">{title}</h1>
            </div>
            <div className="dialog-body ps-3 pe-3">
                <form method="POST" className="form-group">
                    <p className="text-Error">{usernameErrorText}</p>
                    <div className="form-floating">
                        <input type="text" id="username" name="username" className="mb-2 form-control" ref={usernameRef} />
                        <label htmlFor="username">Username</label>
                    </div>

                    <p className="text-Error">{passwordErrorText}</p>
                    <div className="form-floating">
                        <input type="password" name="password" id="password" className="mb-2 form-control" ref={passwordRef} />
                        <label htmlFor="password">Password</label>

                    </div>

                </form>
            </div>
            <div className="dialog-footer d-flex justify-content-end pe-3 pb-2 modal-border-top">
                <button 
                    type="button" 
                    className="btn button-color-main"
                    onClick={() => Login()}>
                        Log in
                </button>
            </div>
        </dialog>
    )
    //#endregion
}

//#region propTupes validation
LoginModal.propTypes = {
    setLoggedin : PropTypes.func.isRequired,
    title : PropTypes.string.isRequired,
}
//#endregion

export default LoginModal