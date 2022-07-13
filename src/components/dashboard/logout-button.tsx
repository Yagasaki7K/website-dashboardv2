import { useNavigate } from "react-router-dom";
import logout from "../services/logout";

const LogoutButton: React.FC = () => {
  const navigate = useNavigate();
  const handle = () => {
    logout()
    navigate('/login')
  }

  return (
    <button type="button" onClick={ handle }><i className="uil uil-signout"></i> Sair</button>
  )
}

export default LogoutButton;