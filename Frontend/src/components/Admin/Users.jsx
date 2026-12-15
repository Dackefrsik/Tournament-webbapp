
import {useRef, useState } from "react"
import EditUserDialog from "./EditUserDialog";
import PropTypes from "prop-types";

function Users({users, setUsers}){

    //#region useRefs and useStates
    const dialogRef = useRef(null)

    const[selectedUser, setSelectedUser] = useState(null)
    const[modalTitle, setModalTitle] = useState("")
    const[buttonText, setButtonText] = useState("")
    //#endregion

    //#region Functions for open dialog
    // Update user
    function openDialog(user){
        dialogRef.current.showModal()
        setSelectedUser(user)
        setModalTitle("Edit user")
        setButtonText("Update user")
    }

    // Add new user
    function addUser(){
        dialogRef.current.showModal()
        setModalTitle("Add user")
        setButtonText("Add user")
    }
    //#endregion

    //#region Returning HTML from component
    return (
        <>
            <div className="w-100">
                <div className="d-flex justify-content-between align-items-center gap-md-2 mb-2 pe-1">
                    <h2 className="fs-4 mb-0">User management</h2>
                    <button className="btn button-color-main text-white d-inline-flex align-items-center text-nowrap me-4"
                            onClick={() => addUser()}>
                        Add user 
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#FFFFFF" className="bi bi-plus-lg ms-1" viewBox="0 0 16 16" stroke="white" strokeWidth="0.8">
                            <path fillRule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
                        </svg>
                    </button>
                </div>

                <table className="table user-table align-middle">
                    <thead>
                        <tr>
                            <th className="px-2 px-md-4 table-border-top table-border-left">ID</th>
                            <th className="px-2 px-md-4 table-border-top">Username</th>
                            <th className="px-2 px-md-4 table-border-top">Role</th>
                            <th className="px-2 px-md-4 table-border-top table-border-right">Status</th>
                            <th className="user-action p-0"></th>
                        </tr>
                    </thead>
                    <tbody className="">
                        {users.map((user, i) => {
                            return (
                                <tr key={i} >
                                    <td className="px-2 px-md-4 table-border-left">
                                        {user.User_id}
                                    </td>
                                    <td className="px-2 px-md-4 ">
                                        {user.Username}
                                    </td>
                                    <td className="px-2 px-md-4 ">
                                        {user.Role}
                                    </td>
                                    <td className="px-2 px-md-4 table-border-right">
                                        <span className={`badge rounded-pill ${
                                            user.Is_active === 1
                                                ? "bg-active"
                                                : "bg-inactive text-secondary-emphasis"
                                        }`}>
                                            {user.Is_active === 1 ? "Active" : "Inactive"}
                                        </span>
                                    </td>
                                    <td
                                        className="user-action border-0 p-0"
                                        onClick={() => openDialog(user)}
                                    >
                                        <i className="bi bi-three-dots" >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-three-dots" viewBox="0 0 16 16">
                                                <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3"/>
                                            </svg>
                                        </i>
                                    </td>
                                </tr>
                            )                          
                        })
                        }
                    </tbody>
                </table>
            </div>
            <EditUserDialog dialogRef={dialogRef} selectedUser={selectedUser} title={modalTitle} buttonText={buttonText} setUsers={setUsers}/>
        </>
    )
    //#endregion
}

//#region propTypes validation
Users.propTypes = {
    users : PropTypes.array.isRequired,
    setUsers : PropTypes.func.isRequired
}
//#endregion

export default Users