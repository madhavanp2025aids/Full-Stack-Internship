import {Navigate} from "react-router-dom";
function ProtectedRoute({children}){
    const isAuthenticated=false;
    if(!isAuthenticated)
    {return <Navigate to="/"></Navigate>}

    return children;
}
export default ProtectedRoute