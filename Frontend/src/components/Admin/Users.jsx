
import {useRef, useState } from "react"
import EditUserDialog from "./EditUserDialog";
import PropTypes from "prop-types";

function Users({users, setUsers}){

    const dialogRef = useRef(null)

    const[selectedUser, setSelectedUser] = useState(null)
    const[modalTitle, setModalTitle] = useState(null)
    const[buttonText, setButtonText] = useState(null)

    function openDialog(user){
        dialogRef.current.showModal()
        setSelectedUser(user)
        setModalTitle("Edit")
        setButtonText("Update user")
    }

    function addUser(){
        dialogRef.current.showModal()
        setModalTitle("Add user")
        setButtonText("Add user")
    }

    return (
        <>
            <div className="w-100">
                <div className="d-flex justify-content-between mb-1 pe-2">
                    <h2>User management</h2>
                    <button className="btn btn-success me-4 text-white d-inline-flex align-items-center"
                            onClick={() => addUser()}>
                        Add user 
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#FFFFFF" className="bi bi-plus-lg ms-1" viewBox="0 0 16 16" stroke="white" strokeWidth="0.8">
                            <path fillRule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
                        </svg>
                    </button>
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle">ID</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle">Username</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle">Role</th>
                            <th className="px-2 px-md-4 border border-1 border-secondary-subtle">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, i) => {
                            return (
                                <tr key={i} >
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle">
                                        {user.User_id}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle">
                                        {user.Username}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle">
                                        {user.Role}
                                    </td>
                                    <td className="px-2 px-md-4 border border-1 border-secondary-subtle">
                                        <span className={`badge rounded-pill ${
                                            user.Is_active === 1
                                                ? "bg-success-subtle text-success-emphasis"
                                                : "bg-secondary-subtle text-secondary-emphasis"
                                        }`}>
                                            {user.Is_active === 1 ? "Active" : "Inactive"}
                                        </span>
                                    </td>
                                    <td
                                        className="user-action border-0"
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
}

Users.propTypes = {
    users : PropTypes.array.isRequired,
    setUsers : PropTypes.array.isRequired
}

export default Users