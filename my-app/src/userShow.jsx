import { useContext } from "react";
import { UserContext } from "./UserContext";

function UserShow() {
  const user = useContext(UserContext);

  return <h2>Hello from Context: {user}</h2>;
}

export default UserShow;