import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/AuthContext";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../api/authApi";
import { loginSchema, LoginType } from "../schemas/authSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const Login = () => {
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setToken(data.token);
      navigate("/todos");
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || "Invalid email or password");
    },
  });

  const onSubmit = (data: LoginType) => mutation.mutate(data);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-[#1b1b2f]/60 backdrop-blur-xl shadow-2xl border border-white/10 rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-extrabold text-center text-white tracking-wide drop-shadow-lg">
          Welcome Back
        </h2>

        {/* email */}
        <div className="space-y-2">
          <label className="text-gray-300 text-sm font-medium">Email</label>
          <input
            {...register("email")}
            placeholder="Enter your email"
            type="email"
            className="w-full px-4 py-2 bg-[#282846] text-white border border-white/20 rounded-xl"
          />
          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* password */}
        <div className="space-y-2">
          <label className="text-gray-300 text-sm font-medium">Password</label>
          <input
            {...register("password")}
            placeholder="Enter your password"
            type="password"
            className="w-full px-4 py-2 bg-[#282846] text-white border border-white/20 rounded-xl"
          />
          {errors.password && (
            <p className="text-red-400 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* login button */}
        <button
          type="submit"
          className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl"
        >
          Login
        </button>

        <div className="text-center space-y-2">
          <p className="text-gray-300 text-sm">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-purple-400 font-semibold">
              Create Account
            </Link>
          </p>

          <p>
            <Link
              to="/forgot-password"
              className="text-blue-400 text-sm font-semibold"
            >
              Forgot Password?
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
