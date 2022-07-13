import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginDetails from "../components/LoginDetails";
import postLogin from "../components/services/post-login";

const LoginPage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState({ message: '' });
    const navigate = useNavigate();

    const handle = async () => {
        postLogin({ email, password }).then((response) => {
            localStorage.setItem("token", response.token);
            localStorage.setItem("user", JSON.stringify(response.user));
            setLoading(false)
        }).catch(err => {
            setError({ message: err.response.data.error })
        })
    }

    useEffect(() => {
        if (!loading || localStorage.getItem("token") !== null) {
            navigate("/");
        }
    }, [loading]);

    const logotipo = 'https://i0.wp.com/multarte.com.br/wp-content/uploads/2019/03/logo-instagram-png-fundo-transparente3.png?fit=3500%2C3393&ssl=1'

    return (
        <LoginDetails>
            <section>
                <div>
                    <img src={logotipo} alt="Logotipo" width={90} height={80} />
                    <form action="" method="post">
                        {error.message && <span>{error.message}</span>}
                        <input name="username" type="email" placeholder="Seu usuário" onChange={({ target }) => { setEmail(target.value) }} />
                        <input name="password" type="password" placeholder="Sua senha" onChange={({ target }) => { setPassword(target.value) }} />
                        <a href="">Esqueceu sua senha?</a>
                        <button type="button" onClick={handle}>Acessar</button>
                    </form>
                </div>
            </section>
        </LoginDetails>
    )
}

export default LoginPage;