import { useNavigate } from "react-router-dom";//output pa login email=riddhi@gmail.com password:riddhi

export default function Home() {
  const navigate = useNavigate();

  const imgUrl = 'https://stimg.cardekho.com/images/cms/carnewsimages/editorimages/6ad1be7fe5ae4.jpg';

  function signup() {
    navigate("/signup");
  }

  function signin() {
    navigate("/signin");
  }

  return (
    <div
      className="hf bgi"
      style={{
        backgroundImage: `url('${imgUrl}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <nav className="fxc jsb p2">
        <h3 className="clr2">LOGO</h3>

        <div>
          <button
            onClick={signup}
            className="bg20 b1 fsm px2 sh2"
            style={{ color: "silver" }}
          >
            SignUp
          </button>

          <button
            onClick={signin}
            className="bg20 b1 fsm px2 sh2 ml2"
            style={{ color: "silver" }}
          >
            SignIn
          </button>
        </div>
      </nav>
    </div>
  );
}