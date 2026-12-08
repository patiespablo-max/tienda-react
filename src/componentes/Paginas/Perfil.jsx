import { useAuth } from "../../componentes/Context/AuthContext";
export default function Perfil(){
    const {user,logout} = useAuth();
    return(
        <div>
            <h2>Mi PERFIL</h2>
            <P>Email:{user.email}</P>
            <P>UID: {user.uid}</P>
            <button onClick={logout}> Cerrar Sesión</button>
        </div>
    );
}