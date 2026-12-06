import type { Dispatch, SetStateAction } from "react";
import { faSearch, faUserAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router";

type NavberProps = {
  authenticate: boolean;
  setAthenticate: Dispatch<SetStateAction<boolean>>;
};

const Navber = (props: NavberProps) => {
  const menuList: string[] = ["여성", "남성", "신생아/유아", "아동"];
  const navigate = useNavigate();
  const goToLogin = () => {
    if (props.authenticate) {
      props.setAthenticate(false);
    } else {
      navigate("/login");
    }
  };

  return (
    <div>
      <div>
        <div className="login-butten" onClick={goToLogin}>
          <FontAwesomeIcon icon={faUserAlt} />
          <div>{props.authenticate ? "Logout" : "Login"}</div>
        </div>
      </div>
      <div className="nav-section">
        <img
          width="200"
          src="https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg?utm_source=ko.wikipedia.org&utm_campaign=index&utm_content=original"
          alt=""
        />
      </div>
      <div className="menu-area">
        <ul className="menu-list">
          {menuList.map((list) => (
            <li key={list}>{list}</li>
          ))}
        </ul>
        <div className="search-input-area">
          <FontAwesomeIcon icon={faSearch} />
          <input type="text" />
        </div>
      </div>
    </div>
  );
};

export default Navber;
