import { useState } from "react";
import AuthForm from "../components/AuthForm";
import { login } from "../api/AuthAPI";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
  });
  const [msg, setMsg] = useState(null);
  const { setUser, setAccessToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    const data = await login(formData);

    console.log(data.message);
    
    if (data.type) {
      setMsg(data.message);
      if (data.user.status === "Banned") return;
      setAccessToken(data.accessToken);
      setUser(data.user);
      data.user?.role === "admin" ? navigate("/admin") : navigate("/");
    }
    setMsg(data.message);
  };

  return (
    <AuthForm
      isLogin={true}
      handleChange={handleChange}
      onSubmit={handleSubmit}
      formData={formData}
      msg={msg}
    />
  );
};

export default LoginPage;
