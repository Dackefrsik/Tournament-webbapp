import PropTypes from "prop-types"
import { useRef, useState } from "react"
import axios from "axios"
const API_URL = import.meta.env.VITE_API_URL;

function EditUserDialog({dialogRef, selectedUser, title, buttonText, setUsers}){

    // #region useRef
    const UsernameRef = useRef()
    const PasswordRef = useRef()
    const RoleRef = useRef()
    const StatusRef = useRef()
    // #endregion

    // #region useState 
    const [usernameAsterix, setUsernameAsterix] = useState("")
    const [passwordAsterix, setPasswordAsterix] = useState("")
    const [roleAsterix, setRoleAsterix] = useState("")
    const [statusAsterix, setStatusAsterix] = useState("")
    // #endregion

    // #region functions for updating form indicating changes in information that needs to be saved
    // username
    function usernameChange(){
        if(title !== "Add user"){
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
    }
        
    // password
    function passwordChange(){
        if(title !== "Add user"){
            if(PasswordRef.current.value === ""){
                setPasswordAsterix("")
            }
            else if(PasswordRef.current.value !== selectedUser.Password){
                setPasswordAsterix("*")
            }
            else{
                setPasswordAsterix("")
            }
        }
    }

    // role
    function roleChange(){
        if(title !== "Add user"){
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
    }

    // status
    function statusChange(){
        if(title !== "Add user"){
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
    }
    // #endregion

    // #region function for managing userinformation
    async function submit() {

        // Adding a new user
        if (title === "Add user") {
            try {
                const response = await axios.post(
                    `${API_URL}/api/createUser`,
                    {
                        Username: UsernameRef.current.value,
                        Password: PasswordRef.current.value,
                        Role: RoleRef.current.value,
                        Is_active: StatusRef.current.value
                    }
                );

                setUsers(prevUsers => [...prevUsers, response.data.user]);

                console.log(response.data);
                dialogRef.current.close();
                clearForm()

            } catch (error) {
                console.error(error);
            }
        }
        // Editing a user
        else if(title === "Edit"){
            try {
                let username = null
                if(UsernameRef.current.value === ""){
                    username = selectedUser.Username
                }
                else{
                    username = UsernameRef.current.value
                }

                let password = null
                if(PasswordRef.current.value === ""){
                    password = selectedUser.Password_hash
                }
                else{
                    password = PasswordRef.current.value
                }

                let role = null
                if(RoleRef.current.value === ""){
                    role = selectedUser.Role
                }
                else{
                    role = RoleRef.current.value
                }

                let is_active = null
                if (StatusRef.current.value === ""){
                    is_active = selectedUser.Is_active
                }
                else{
                    is_active = StatusRef.current.value
                }
                const response = await axios.patch(
                    `${API_URL}/api/users/${selectedUser.User_id}`,
                    {
                        Username: username,
                        Password: password,
                        Role: role,
                        Is_active: is_active,
                        Id : selectedUser.User_id
                    }
                )

                setUsers(prevUsers => prevUsers.map(user =>
                    user.User_id === selectedUser.User_id
                        ? response.data.user
                        : user
                ));

                dialogRef.current.close();
                clearForm()
            } catch (error) {
                console.log(error)
            }
        }
    }
    // #endregion

    // #region clearing information in form 
    function clearForm(){
        UsernameRef.current.value = ""
        setUsernameAsterix("")
        PasswordRef.current.value = ""
        setPasswordAsterix("")
        RoleRef.current.value = ""
        setRoleAsterix("")
        StatusRef.current.value = ""
        setStatusAsterix("")
    }
    // #endregion

    // #region Returning HTML from component
    return(
        <>
            <dialog className="dialog p-0 border-0 rounded-2 w-75 w-md-50" id="editUserDialog" aria-labelledby="exampleDialogLabel" ref={dialogRef}>
                <div className="dialog-header modal-header">
                    <h1 className="dialog-title text-white" id="exampleDialogLabel">{title} {selectedUser?.Username}</h1>
                </div>
                <div className="dialog-body p-2">
                    <form action="post">
                        <label htmlFor="username" className="ps-2">
                            Usernmame
                            <span className="text-Error">
                                {usernameAsterix}
                            </span>
                        </label>
                        <input type="text" name="username" id="username" placeholder={selectedUser?.Username} className="form-control" ref={UsernameRef} onChange={() => usernameChange()}/>
                        
                        <label htmlFor="password" className="ps-2 mt-2">
                            Password
                            <span className="text-Error">
                                {passwordAsterix}
                            </span>
                        </label>
                        <input type="password" name="pasword" id="password" placeholder="*****" className="form-control" ref={PasswordRef} onChange={() => passwordChange()} />

                        <label htmlFor="role" className="ps-2 mt-2">
                            Role
                            <span className="text-Error">
                                {roleAsterix}
                            </span>
                        </label>
                        <select name="role" id="role" className="form-control" ref={RoleRef} onChange={() => roleChange()} defaultValue="default">
                            <option value="default" disabled>Change role</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                        </select>

                        <label htmlFor="status" className="ps-2 mt-2">
                            Status
                            <span className="text-Error">
                                {statusAsterix}
                            </span>
                        </label>
                        <select name="status" id="status" className="form-control mb-2" ref={StatusRef} onChange={() => statusChange()} defaultValue="default">
                            <option value="default" disabled>Change status</option>
                            <option value="1">Active</option>
                            <option value="0">Inactive</option>
                        </select>
                    
                    </form>
                </div>
                <div className="dialog-footer d-flex justify-content-end modal-border-top pe-3 pb-2 mt-2 gap-2">
                    <button type="button" className="btn button-color-secondary" data-bs-dismiss="dialog" onClick={() => dialogRef.current.close()}>Cancel</button>
                    <button type="button" className="btn button-color-main" onClick={() => submit()}>{buttonText}</button>
                </div>
            </dialog>
        </>
    )
    // #endregion
}

// #region propType validation
EditUserDialog.propTypes = {
    dialogRef : PropTypes.object.isRequired,
    selectedUser : PropTypes.array,
    title : PropTypes.string.isRequired,
    buttonText : PropTypes.string.isRequired,
    setUsers : PropTypes.func
}
// #endregion

export default EditUserDialog