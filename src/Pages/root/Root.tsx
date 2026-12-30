import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";

function Root() {
  const navigate = useNavigate();
  const { session } = useAuthContext();

  function handleButtonClick() {
    navigate("login");
  }

  return (
    <div>
      {session ? (
        <Button onClick={() => console.log("test")}>Logout</Button>
      ) : (
        <div>
          <Button onClick={handleButtonClick}>Login</Button>
          <Button onClick={handleButtonClick}>sign Up</Button>
        </div>
      )}

      <Outlet />
    </div>
  );
}

export default Root;
