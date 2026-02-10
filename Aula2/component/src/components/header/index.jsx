import Logo from "../../assets/Vector.png"
import "./style.css"
function Header(){

    return(

        <header>
            <div className="logo">
                <img src={Logo} alt="" />
                <h1>Open designers</h1>
            </div>

            <nav>
                <a href="">Contact</a>
                <a href="">Research</a>
                <a href="">Friends</a>
            </nav>

            <div className="login">
                <button id="login">Login</button>
                <button>SignUp</button>
            </div>
        </header>
    )
};
export default Header;