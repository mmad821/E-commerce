import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../utils/auth";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("همه فیلدها را پر کنید");
      return;
    }

    const success = loginUser(email, password);

    if (success) {
      toast.success("ورود موفق");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } else {
      toast.error("ایمیل یا رمز عبور اشتباه است");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <form
        onSubmit={submitHandler}
        className="bg-white w-[380px] rounded-2xl shadow-xl p-8"
      >

        <h1 className="text-3xl font-bold text-center text-red-600 mb-8">
          ورود
        </h1>

        <input
          type="email"
          placeholder="ایمیل"
          className="w-full border rounded-lg h-12 px-4 mb-4 outline-none focus:border-red-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="رمز عبور"
          className="w-full border rounded-lg h-12 px-4 mb-6 outline-none focus:border-red-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-red-600 text-white rounded-lg h-12 hover:bg-red-700 transition"
        >
          ورود
        </button>

        <p className="text-center mt-5">
          حساب کاربری ندارید؟

          <Link
            to="/register"
            className="text-red-600 mr-2"
          >
            ثبت نام
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;