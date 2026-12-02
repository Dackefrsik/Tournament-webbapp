import PropTypes from "prop-types"
import { useRef, useState } from "react"


function EditUserDialog({dialogRef, selectedUser}){

    const UsernameRef = useRef()
    const PasswordRef = useRef()
    const RoleRef = useRef()
    const StatusRef = useRef()

    const [usernameAsterix, setUsernameAsterix] = useState("")
    const [passwordAsterix, setPasswordAsterix] = useState("")
    const [roleAsterix, setRoleAsterix] = useState("")
    const [statusAsterix, setStatusAsterix] = useState("")

    function usernameChange(){
        if(UsernameRef.current.value === ""){
            setUsernameAsterix("")
        }
        else if(UsernameRef.current.value !== selectedUser.Username){
            setUsernameAsterix("*")
        }
        else{
            setUsernameAsterix("")
        }
    }

    function passwordChange(){
        if(PasswordRef.current.value === ""){
            setPasswordAsterix("")
        }
        else if(UsernameRef.current.value !== selectedUser.Username){
            setPasswordAsterix("*")
        }
        else{
            setPasswordAsterix("")
        }
    }

    function roleChange(){
        if(RoleRef.current.value === ""){
            setRoleAsterix("")
        }
        else if(RoleRef.current.value !== selectedUser.Role){
            setRoleAsterix("*")
        }
        else {
            setRoleAsterix("")
        }
    }

    function statusChange(){

        if(StatusRef.current.value === ""){
            setStatusAsterix("")
        }
        else if(Number(StatusRef.current.value) !== selectedUser.Is_active){
            setStatusAsterix("*")
        }
        else{
            setStatusAsterix("")
        }
    }

    return(
        <>
            <dialog className="dialog p-0 border-0 rounded-2 w-50" id="editUserDialog" aria-labelledby="exampleDialogLabel" ref={dialogRef}>
                <div className="dialog-header bg-primary w-100">
                    <h1 className="dialog-title text-white p-2" id="exampleDialogLabel">Edit {selectedUser?.Username}</h1>
                </div>
                <div className="dialog-body p-2">
                    <form action="post">
                        <label htmlFor="username" className="ps-2">
                            Usernmame
                            <span className="text-danger">
                                {usernameAsterix}
                            </span>
                        </label>
                        <input type="text" name="username" id="username" placeholder={selectedUser?.Username} className="form-control" ref={UsernameRef} onChange={() => usernameChange()}/>
                        
                        <label htmlFor="password" className="ps-2 mt-2">
                            Password
                            <span className="text-danger">
                                {passwordAsterix}
                            </span>
                        </label>
                        <input type="password" name="pasword" id="password" placeholder="*****" className="form-control" ref={PasswordRef} onChange={() => passwordChange()} />

                        <label htmlFor="role" className="ps-2 nt-2">
                            Role
                            <span className="text-danger">
                                {roleAsterix}
                            </span>
                        </label>
                        <select name="role" id="role" className="form-control" ref={RoleRef} onChange={() => roleChange()}>
                            <option value="" selected disabled>Change role</option>
                            <option value="admin">admin</option>
                            <option value="user">user</option>
                        </select>

                        <label htmlFor="status" className="ps-2 mt-2">
                            Status
                            <span className="text-danger">
                                {statusAsterix}
                            </span>
                        </label>
                        <select name="status" id="status" className="form-control mb-2" ref={StatusRef} onChange={() => statusChange()}>
                            <option value="" selected disabled>Change status</option>
                            <option value="1">Active</option>
                            <option value="0">Inactive</option>
                        </select>
                    
                    </form>
                </div>
                <div className="dialog-footer d-flex justify-content-end p-2 border-top border-dark">
                    <button type="button" className="btn btn-outline-secondary ms-2" data-bs-dismiss="dialog" onClick={() => dialogRef.current.close()}>Cancel</button>
                    <button type="button" className="btn btn-success ms-1 me-2">Save changes</button>
                </div>
            </dialog>
        </>
    )
}

EditUserDialog.propTypes = {
    dialogRef : PropTypes.any.isRequired,
    selectedUser : PropTypes.any.isRequired
}

export default EditUserDialog