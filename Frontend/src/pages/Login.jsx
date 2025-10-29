import React, { useEffect, useState } from "react";
import axios from 'axios';
import {useNavigate} from 'react-router-dom'
import { useAuth } from "../context/AuthContext";
import { LogIn } from "lucide-react";
import loginHero from "../assets/loginHero.jpg";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorOrSuc, setErrorOrSuc] = useState(null);
    const {login} = useAuth();
    const navigate = useNavigate();

    const {user} = useAuth();

   useEffect(()=>{
    if(user){
      //navigate('/admin-dashboard');
      if(user.role === "admin"){
        navigate('/admin-dashboard')
      }
      else{
        navigate('/employee-dashboard');
      }
    }
   },[user, navigate])

    const submitHandler = async(e)=>{
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/api/auth/login", {email, password});
            if(response.data.success){
              setErrorOrSuc(response.data.message);
              login(response.data.user);
              localStorage.setItem("token", response.data.token);
              if(response.data.user.role === "admin"){
                navigate('/admin-dashboard');
              }
              else{
                navigate('/employee-dashboard/profile');
              }
            }
          console.log(response);
        } catch (error) {
          if(error.response.data){
            console.log(error.response);
            setErrorOrSuc(error.response.data.error);
          }
        }
    }
  return (
    <div className="h-screen w-full gap-7 bg-gradient-to-r from-violet-200 to-pink-200 items-center flex">
      <div className="flex flex-row mx-auto bg-white max-w-[600px] rounded-2xl overflow-hidden p-5 items-center border-[1px] shadow-2xl border-blue-600">
        <img src={loginHero} alt="Example" className="w-64 ml-[-35px] h-auto" />
      <div>
              <div className="mx-auto flex flex-col">
        <h2 className="mx-auto font-bold text-2xl text-blue-700">
          Login to your account.
        </h2>
        <p className="text-center text-gray-700 font-semibold text-xl">
          Welcome back!
        </p>
      </div>
      <form onSubmit={submitHandler} className="flex flex-col mx-auto gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-gray-700 font-semibold text-sm">
            Email
          </label>
          <input
            className="border-2 border-gray-600 font-semibold text-sm px-5 py-2 rounded-xl"
            type="email"
            placeholder="user@gmail.com"
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-gray-700 font-semibold text-sm">
            Password
          </label>
          <input
            className="border-2 border-gray-600 text-sm font-light px-5 py-2 rounded-xl"
            type="password"
            placeholder="*******"
            onChange={(e)=>setPassword(e.target.value)}
          />
        </div>
        <div>
            <a href="#" className="text-blue-700 font-semibold text-sm hover:underline">Forgot Password?</a>
        </div>

        <div className="flex flex-col gap-2">
          <button
            className="w-full bg-blue-700 rounded-xl px-5 py-2 font-semibold text-white text-sm hover:bg-blue-600 flex flex-row gap-1 items-center justify-center"
            type="submit"
          >
           
           <LogIn/> Login
          </button>
          <p className="py-2 text-center text-sm text-black">{errorOrSuc}</p>
        </div>
      </form>
      </div>
      </div>
      

    </div>
  );
};

export default Login;
