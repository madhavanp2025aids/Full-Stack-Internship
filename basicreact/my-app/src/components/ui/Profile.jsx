import {useContext} from "react";
import UserContext from "./UserContext";

function Profile() {
  
   const { username, age } = useContext(UserContext);
  return (
    <>
    <h2> Hello {username}</h2>
    <p>Age: {age}</p>
    </>
  );
}

export default Profile;