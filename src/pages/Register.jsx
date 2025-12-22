import { useState } from "react";
import Swal from "sweetalert2";
import AuthService from "../services/authentication.service";

const Register = () => {
  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!user.username || !user.password) {
      Swal.fire({
        title: "Error",
        text: "Username or Password cannot be empty!",
        icon: "error",
      });
      return;
    }

    try {
      const response = await AuthService.register(
        user.username,
        user.password
      );

      if (response.status === 200) {
        // 🔑 auto login เพื่อให้ cookie มา
        await AuthService.login(user.username, user.password);

        Swal.fire({
          title: "Success",
          text: response.data.message || "Register success",
          icon: "success",
        });
      }
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.response?.data?.message || "Register failed",
        icon: "error",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 w-96 shadow-md">
        {/* ใช้ label ตามโค้ดอาจารย์ */}
        <label className="card-body space-y-4">
          <h2 className="card-title justify-center">Register</h2>

          <label className="input input-bordered flex items-center gap-2">
            Username
            <input
              type="text"
              className="grow"
              placeholder="username"
              name="username"
              value={user.username}
              onChange={handleChange}
            />
          </label>

          <label className="input input-bordered flex items-center gap-2">
            Password
            <input
              type="password"
              className="grow"
              placeholder="*****"
              name="password"
              value={user.password}
              onChange={handleChange}
            />
          </label>

          <button
            type="button"
            className="btn btn-soft btn-success"
            onClick={handleSubmit}
          >
            Register
          </button>
        </label>
      </div>
    </div>
  );
};

export default Register;
