export const registerUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return false;

  if (user.email === email && user.password === password) {
    localStorage.setItem("isLogin", "true");
    return true;
  }

  return false;
};

export const logoutUser = () => {
  localStorage.removeItem("isLogin");
};

export const checkLogin = () => {
  return localStorage.getItem("isLogin") === "true";
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};
