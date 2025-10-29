import React, { useEffect, useState } from "react";
import AdminDashCard from "./AdminDashCard";
import SalaryImage from ".././assets/EMS_Salary.jpg";
import EMPImage from ".././assets/EMS_Employee.jpg";
import DEPImage from ".././assets/EMS_Departments.jpg";
import {
  FaTachometerAlt,
  FaBuilding,
  FaCalendarAlt,
  FaCogs,
  FaMoneyBillWave,
  FaUsers,
  FaWpforms,
  FaClock,
  FaTimesCircle,
  FaCheckCircle,
} from "react-icons/fa";
import Mychart from "./Extra/Mychart";
import axios from "axios";
import MyCardDash from "./Extra/MyCardDash";
import { Banknote, Clock, Clock1, Locate, User } from "lucide-react";

const DashboardDetails = () => {
  const [valueCount, setValueCount] = useState({
    emp: "",
    dep: "",
    sal: "",
  });
  const [leaveDtl, setLeaveDtl] = useState([]);
  const [salDtl, setSalDtl] = useState([]);

  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [dateInfo, setDateInfo] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDateInfo(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const day = dateInfo.toLocaleDateString("en-US", { weekday: "long" });
  const month = dateInfo.toLocaleDateString("en-US", { month: "long" });
  const year = dateInfo.getFullYear();

  const [resData, setResData] = useState([]);
  useEffect(() => {
    const fatchDetails = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/dashboard/fatch",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          setResData(response.data);
          setValueCount({
            emp: response.data.employeeCount.length,
            dep: response.data.departmentCount.length,
            sal: response.data.salaryCount.length,
          });
          const data = response.data.salaryCount.map((item) => ({
            name: item.mainUserId.name,
            total: item.total,
          }));
          setSalDtl(data);

          const dataa = response.data.leaveCount.map((item) => ({
            name: item.name,
            status: item.status,
          }));
          setLeaveDtl(dataa);
          
        }

        
      } catch (error) {
        if (error) {
          console.log(error.response);
        }
      }
    };
    fatchDetails();
  }, []);

  return (
    <div className="h-screen flex flex-col p-5 gap-5">
      <h2 className="text-2xl font-semibold bg-blue-700 text-white border-[1px] px-6 py-3 rounded-xl border-gray-300  flex flex-row gap-2 items-center">
        <Locate /> Admin Dashboard
      </h2>
      <div className="flex flex-row gap-2">
        <div className="w-[50%]">
          <Mychart data={resData} />
        </div>
        <div className="w-full flex flex-col gap-3 h-full">
          <div className="flex flex-col gap-2 w-full h-full">
            <div className="grid grid-cols-3 gap-3">
              <MyCardDash
                image={EMPImage}
                title="Employees"
                value={valueCount.emp}
              />
              <MyCardDash
                image={DEPImage}
                title="Departments"
                value={valueCount.dep}
              />
              <MyCardDash
                image={SalaryImage}
                title="Times Salary Paid"
                value={valueCount.sal}
              />
            </div>
            <div className="h-full flex flex-row justify-evenly items-center w-full rounded-xl border-gray-300 border-[1px] bg-gradient-to-r from-violet-200 to-pink-200">
              <span className="text-5xl font-bold bg-gradient-to-r from-rose-500 to-indigo-800 bg-clip-text text-transparent">
                {time}
              </span>
              <div className="text-5xl font-bold text-blue-600">
                {day} {month} {year}
              </div>
            </div>
          </div>
          <div className="w-full h-full grid grid-cols-2 gap-2">
            <div className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 border-[1px] border-gray-300 flex flex-col gap-3 p-4 rounded-xl">
              <div className="flex flex-row gap-3 justify-between  text-md text-white px-2 font-semibold">
                <span className="flex flex-row gap-1 items-center">
                  <User />
                  Leave Applicant
                </span>
                <div className="flex flex-row gap-5 justify-between">
                  <span className="flex flex-row gap-1 items-center">
                    <Clock1 />
                    Status
                  </span>
                </div>
              </div>
              <div>
                {leaveDtl.map((map) => {
                  return (
                    <div className="flex flex-row gap-2 mt-1.5 justify-between mx-auto text-[12px] text-white px-2 py-1 rounded-md bg-blue-500">
                      <span>{map.name}</span>
                      <div className="flex flex-row gap-5 justify-between">
                        <span>{map.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="h-full bg-gradient-to-r from-violet-400 to-pink-400 border-[1px] border-gray-300 flex flex-col gap-3 p-4 rounded-xl">
              <div className="flex flex-row gap-3 justify-between  text-md text-white px-2 font-semibold">
                <span className="flex flex-row gap-1 items-center">
                  <User />
                  Salary To
                </span>
                <div className="flex flex-row gap-5 justify-between">
                  <span className="flex flex-row gap-1 items-center">
                    <Banknote />
                    Paid
                  </span>
                </div>
              </div>
              <div>
                {salDtl.map((map, index) => (
                  <div
                    key={index}
                    className="flex flex-row gap-2 mt-1.5 justify-between mx-auto text-[12px] text-white px-2 py-1 border-[1px] rounded-md border-gray-500 hover:bg-blue-800"
                  >
                    <span>{map.name}</span>
                    <div className="flex flex-row gap-5 justify-between">
                      <span>{map.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardDetails;
