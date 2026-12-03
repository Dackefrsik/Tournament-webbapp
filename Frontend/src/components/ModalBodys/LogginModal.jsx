import PropTypes from "prop-types"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;
import axios from "axios";

function LogginModal({setLoggedin, title}){

    const navigation = useNavigate();

    const modalRef = useRef(null)
    const usernameRef = useRef()
    const passwordRef = useRef()

    const [usernameErrorText, setUsernameErrorText] = useState("")
    const [passwordErrorText, setPasswordErrorText] = useState("")

    useEffect(() => {
        modalRef.current.showModal();
    }, [])

    async function loggin(){
        clearErrorText()

        if(usernameRef.current.value.trim() !== ""){
            if(passwordRef.current.value.trim() !== ""){
                
                try{
                    const response = await logginControl()

                    console.log("Response: ", response)

                    if(response.data.success && response.data.Is_active === 1){
                        setLoggedin(true)
                        if(response.data.role === "admin"){
                            navigation("/admin")
                        }
                        else if(response.data.role === "user"){
                            navigation("/")
                        }
                    }
                    else{
                        setLoggedin(false)
                    }
                }catch(error){
                setLoggedin(false)

                setPasswordErrorText(
                    error.response?.data?.error ||
                    "Inloggningen misslyckades, inaktiverad användare"
                )
            }

                
            }
            else{    
                setPasswordErrorText("Måste ange ett lösenord!")
            }
        }
        else{
            setUsernameErrorText("Måste ange ett användarnamn!")
        }   

    }

    function clearErrorText(){
        setPasswordErrorText("")
        setUsernameErrorText("")
    }

    async function logginControl(){
        const respons = await axios.post(`${API_URL}/api/Loggin`,
            {
                username : usernameRef.current.value.trim(),
                password : passwordRef.current.value.trim()
            }
        )

        return respons
    }


    return(
        
        <dialog className="dialog p-0 rounded-2 border-0 responsive-with-login" id="loginDialog" aria-labelledby="logginDialog" ref={modalRef}>
            <div className="dialog-header bg-primary w-100 p-3">
                <h1 className="dialog-title text-white" id="LogginDialogLabel">{title}</h1>
            </div>
            <div className="dialog-body ps-3 pe-3">
        
                <form action="POST" className="form-group">
                    <p className="textError">{usernameErrorText}</p>
                    <div className="form-floating">
                        <input type="text" id="username" name="username" className="mb-2 form-control" ref={usernameRef} />
                        <label htmlFor="username">Användarnamn</label>
                    </div>

                    <p className="textError">{passwordErrorText}</p>
                    <div className="form-floating">
                        <input type="password" name="password" id="password" className="mb-2 form-control" ref={passwordRef} />
                        <label htmlFor="passwoed">Lösenord</label>

                    </div>

                </form>
            </div>
            <div className="dialog-footer d-flex justify-content-end pe-3 pb-2">
                <button 
                    type="button" 
                    className="btn btn-success"
                    onClick={() => loggin()}>
                        Loggin
                </button>
            </div>
        </dialog>
    )
}

LogginModal.propTypes = {
    setLoggedin : PropTypes.func.isRequired,
    title : PropTypes.string.isRequired,
}

export default LogginModal