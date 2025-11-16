import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { signupSchema, SignupType } from "../schemas/authSchemas";
import { signupUser } from "../api/authApi";


const Signup = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignupType>({
    resolver: zodResolver(signupSchema),
  });

  const signupMutation = useMutation({
    mutationFn: signupUser,
    onSuccess: () => {
      alert("Signup successful! Please login.");
      navigate("/");
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || "Signup failed");
    }
  });

  const onSubmit = (data: SignupType) => {
    signupMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-[#1b1b2f]/60 backdrop-blur-xl shadow-2xl border border-white/10 rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-extrabold text-center text-white tracking-wide drop-shadow-lg">
          Create Your Account
        </h2>

        {/* email */}
        <div className="space-y-2">
          <label className="text-gray-300 text-sm font-medium">Email</label>
          <input
            type="email"
            {...register("email")}
            placeholder="Enter your email"
            className="w-full px-4 py-2 bg-[#282846] text-white border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500"
          />
          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* password */}
        <div className="space-y-2">
          <label className="text-gray-300 text-sm font-medium">Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter your password"
            className="w-full px-4 py-2 bg-[#282846] text-white border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500"
          />
          {errors.password && (
            <p className="text-red-400 text-sm">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={signupMutation.isPending}
          className="w-full py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold rounded-xl shadow-lg active:scale-95"
        >
          {signupMutation.isPending ? "Signing Up..." : "Sign Up"}
        </button>

        <p className="text-center text-gray-300 text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-purple-400 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
