import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const resetPasswordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type ResetPasswordType = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ResetPasswordType>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = (data: ResetPasswordType) => {
    console.log("Mock Reset Password Request:", data);
    alert("Password has been reset (Demo Only)");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-[#1b1b2f]/60 backdrop-blur-xl shadow-2xl border border-white/10 rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-white">Reset Password</h2>

        <div className="space-y-2">
          <label className="text-gray-300 text-sm font-medium">New Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter new password"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
          />
          {errors.password && (
            <p className="text-red-400 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-gray-300 text-sm font-medium">Confirm Password</label>
          <input
            type="password"
            {...register("confirmPassword")}
            placeholder="Confirm password"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
          />
          {errors.confirmPassword && (
            <p className="text-red-400 text-sm">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
