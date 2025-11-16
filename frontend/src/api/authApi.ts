import axios from "axios";
import { LoginType } from "../schemas/authSchemas";
import {SignupType } from "../schemas/authSchemas";

export const loginUser = async (data: LoginType) => {
  const res = await axios.post("http://localhost:5000/api/auth/login", data);
  return res.data;
};

export const signupUser = async (data: SignupType) => {
  const res = await axios.post("http://localhost:5000/api/auth/signup", data);
  return res.data;
};
