import { createContext, useReducer, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import reducer from "../reducers/auth-reducer";
import users from "../users-data.json";
//AuthContext
export const AuthContext = createContext();

const initialState = {
  isLoggedIn: false,
  user: null,
};

// AuthProvider
export function AuthProvider(props) {
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const id = localStorage.getItem("id");
    if (id) {
      const user = users.find((ele) => ele.id === Number(id));
      dispatch({ type: "LOGIN", payload: user });
    }
  }, []);

  const handleLogin = (user) => {
    dispatch({ type: "LOGIN", payload: user });
    localStorage.setItem("id", user.id);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("id");
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ ...state, dispatch, handleLogin, handleLogout }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
