import axios from '@/utils/axios'
import {jwtDecode} from "jwt-decode";

type JwtPayload = {
  exp: number;
};

export const signup = async (formData: { username: string; email: string; password: string }) => {
  const res = await axios.post('/auth/signup', formData);
  return res.data;
};

export const login = async (formData: {email: string, password: string}) => {
  const res = await axios.post('/auth/login', formData);
  return res.data
}

export const isTokenValid = (): boolean => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp > now;
  } catch (err) {
    console.error(err)
    return false;
  }
};
