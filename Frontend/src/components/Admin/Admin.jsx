
import Navbar from "../MainSections/Navbar";
function Admin(){

    //const [isLoggedin, setLoggedin] = useState(true)

    return(
        <>
            <Navbar role={"admin"}/>
            <div className="container">
                <h1>Admin panel</h1>
                <p>Manage usr accounts</p>
            
            </div>
        </>
    );
}

export default Admin;
