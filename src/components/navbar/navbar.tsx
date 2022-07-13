import LogoutButton from "../dashboard/logout-button"

const logotipo = 'https://i0.wp.com/multarte.com.br/wp-content/uploads/2019/03/logo-instagram-png-fundo-transparente3.png?fit=3500%2C3393&ssl=1'

const Navbar: React.FC = () => {
    return (
        <header>
            <div className="logotipo">
                <a href="link da home"><img src={logotipo} alt="Logotipo" width={90} height={80} /></a>
                <div className="campaigns">
                    <ul>
                        <li><a href="/">Campanhas</a></li>
                        <li><a href="/users">Usuários</a></li>
                    </ul>
                </div>
            </div>
            <div className="avatarMenu">
                <a>
                    <img src="https://github.com/Yagasaki7K.png" alt="" />
                </a>
                    <LogoutButton />
            </div>
        </header>
    )
}

export default Navbar