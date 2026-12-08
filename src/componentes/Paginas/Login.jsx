import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const from = location.state?.from?.pathname || "/";
    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await login(email, password);
            navigate(from, { replace: true });
        } catch (err) {
            setError(traducirError(err.code))
        } finally {
            setSubmitting(false);
        }

    };
    return (
        <form className="form-login" onSubmit={handleSubmit}>
            <h2>Iniciar Sesión</h2>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            {error && <p className="login-error">{error}</p>}

            <button type="submit" disabled={submitting}>
                {submitting ? "Ingresando..." : "Ingresar"}
            </button>

            <p className="login-register">
                ¿No tenés cuenta? <Link to="/registro">Registrate</Link>
            </p>
        </form>

    );
}

export function traducirError(code) {
    const errores = {
        "auth/invalid-credential": "Email o contraseña incorrectos",
        "auth/invalid-email": "El email no es válido",
        "auth/email-already-in-use": "Ese email ya está registrado",
        "auth/weak-password": "La contraseña debe tener al menos 6 caracteres",
        "auth/too-many-requests": "Demasiados intentos, probá más tarde",
    };
    return errores[code] || "Ocurrió un error, intentá de nuevo";
}