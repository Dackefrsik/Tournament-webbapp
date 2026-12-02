
import {useRef, useState } from "react"
import EditUserDialog from "./EditUserDialog";
import PropTypes from "prop-types";

function Users({users}){

    const dialogRef = useRef(null)

    const[selectedUser, setSelectedUser] = useState(null)

    

    function openDialog(user){
        dialogRef.current.showModal()
        setSelectedUser(user)
    }

    return (
        <>
            <div className="w-100">
                <h2>User management</h2>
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
                                        {user.Is_active === 1 ? "Active" : "Inactive"}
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
            <EditUserDialog dialogRef={dialogRef} selectedUser={selectedUser}/>
        </>
    )
}

Users.propTypes = {
    users : PropTypes.array.isRequired
}

export default Users