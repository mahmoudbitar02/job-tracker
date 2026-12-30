import { useAuthContext } from "@/context/AuthContext";

function DashBoard() {
  const { user } = useAuthContext();
  return <div>{user?.email}</div>;
}

export default DashBoard;
