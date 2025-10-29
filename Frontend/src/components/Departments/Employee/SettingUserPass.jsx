import React, { useState } from 'react'
import axios from 'axios'
import { Eye, EyeOff, Lock } from "lucide-react";
import{useAuth} from '../../../context/AuthContext'

const SettingUserPass = () => {

    const {user} = useAuth();
    const id = user._id;

    const [current, SetCurrent] = useState();
    const [newpass, SetNewpass] = useState();
    const [confirmPass, SetConfirmPass] = useState();
    const [warn, SetWarn] = useState(" ");



    const OnSubmit = async(e)=>{

        e.preventDefault();
        if(current && newpass && confirmPass){
            if(newpass === confirmPass){
                try {

            const response = await axios.put(`http://localhost:5000/api/employee/setPassword/${id}`, {newpass, current}, {
                headers:{
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            if(response.data.success){
                console.log(response)
            }
        } catch (error) {
           if(error){
            console.log(error.response)
           } 
        }
            }
            else{
                SetWarn("New pass. x= Confirm pass.")
            }
        }
        else{
            SetWarn("Please fill all the feilds.")
        }


    }

return (
    <div className="max-w-md mx-auto mt-7 w-full bg-white rounded-2xl shadow-md p-6 grid gap-4">
      <h2 className="text-xl font-semibold">Update Password</h2>


<form onSubmit={OnSubmit}>
    <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Current Password</span>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock size={16} />
          </div>
          <input
            type="password"
            onChange={(e)=> SetCurrent(e.target.value)}
            value={current}
            className="pl-10 pr-10 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-300"
            placeholder="Enter current password"
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-2 flex items-center"
          >
            <EyeOff size={16} />
          </button>
        </div>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">New Password</span>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock size={16} />
          </div>
          <input
            value={newpass}
            onChange={(e)=> SetNewpass(e.target.value)}
            type="password"
            className="pl-10 pr-10 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-300"
            placeholder="Enter new password"
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-2 flex items-center"
          >
            <Eye size={16} />
          </button>
        </div>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Confirm Password</span>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock size={16} />
          </div>
          <input
            type="password"
            onChange={(e)=> SetConfirmPass(e.target.value)}
            value={confirmPass}
            className="pl-10 pr-10 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-300"
            placeholder="Confirm new password"
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-2 flex items-center"
          >
            <EyeOff size={16} />
          </button>
        </div>
      </label>

      <div className="flex flex-col items-center justify-end gap-3 mt-2">
        <button
          type="submit"
          className="px-4 py-2 w-full bg-sky-600 text-white rounded-lg shadow-sm"
        >
          Update Password
        </button>
        <p>{warn}</p>
      </div>
</form>
      
    </div>
  );
}


export default SettingUserPass