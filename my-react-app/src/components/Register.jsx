import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../utils/auth";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      toast.error("همه فیلدها را پر کنید");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("رمز عبور یکسان نیست");
      return;
    }

    registerUser({
      name,
      email,
      password,
    });

    toast.success("ثبت نام با موفقیت انجام شد");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <form
        onSubmit={submitHandler}
        className="bg-white w-[380px] rounded-2xl shadow-xl p-8"
      >

        <h1 className="text-3xl font-bold text-center text-red-600 mb-8">
          ثبت نام
        </h1>

        <input
          type="text"
          placeholder="نام و نام خانوادگی"
          className="w-full border rounded-lg h-12 px-4 mb-4 outline-none focus:border-red-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          className="w-full border rounded-lg h-12 px-4 mb-4 outline-none focus:border-red-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="تکرار رمز عبور"
          className="w-full border rounded-lg h-12 px-4 mb-6 outline-none focus:border-red-500"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          className="w-full bg-red-600 text-white rounded-lg h-12 hover:bg-red-700 transition"
        >
          ثبت نام
        </button>

        <p className="text-center mt-5">
          حساب کاربری دارید؟

          <Link
            to="/login"
            className="text-red-600 mr-2"
          >
            ورود
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Register;