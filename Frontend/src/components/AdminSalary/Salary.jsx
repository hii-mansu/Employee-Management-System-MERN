import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Building2, Users, Wallet, Gift, Scissors, CalendarDays, Key, ArrowLeft, CheckCircle } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const Salary = () => {

  const navigate = useNavigate();
    const [departments, setDepartments] = useState([
        {
            depart_name:"",
            id:""
    }
    ]);
    const [depId, setDepId] = useState([{
        departmentId:""
    }]);

    const [allEmployees, setAllEmployees] = useState([{
        name:"",
        id:""
    }])

    const [empSalary, setEmpSalary] = useState({
      salary: "",
      bonus: "",
      deduction:"",
      total: "",
      date:"",
      userId:"",
      department:""
    });

      useState(()=>{
        const depList = async()=>{
            try {
                const response = await axios.get('http://localhost:5000/api/department/fatchDeplist', {
                    headers:{
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }
                })
                if(response.data.success){
                    console.log(response.data)
                    const fatchedDepList = response.data.departmentList.map((dep)=>({
                        depart_name: dep.depart_name,
                        id: dep._id
                    }));
                    setDepartments(fatchedDepList);
                }
            } catch (error) {
                if(error.response){
                    console.log(error.response)
                }
            }
        }
        depList();
  },[]);

  const changeHandler = async(e)=>{
    const {name, value} = e.target;
    setDepId({...depId, [name]: value});

    
        try {
            const id = value;
        const response = await axios.get(`http://localhost:5000/api/employee/empListByDepId/${id}`, {
            headers:{
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        if(response.data.success){
            console.log(response.data)
            const employessListt = response.data.employeesList.map((emp)=>({
                name:emp.userId.name,
                id:emp._id
            }));
            setAllEmployees(employessListt)
        }
        } catch (error) {
            if(error){
                console.log(error.response)
            }
        }
    
  }

  const EmpchangeHandler = async (e) => {
    const {name, value} = e.target;
    try {
        const id = value;
        const response = await axios.get(`http://localhost:5000/api/employee/fatchEmpDetailsByEmpId/${id}`, {
            headers:{
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        })
        if(response.data.success){
            console.log(response.data)
            setEmpSalary({
              salary:response.data.empdtl.salary,
              userId:response.data.empdtl.userId,
              department:response.data.empdtl.department,
            })
        }
    } catch (error) {
        if(error){
            console.log(error.response)
        }
    }
  }

  const empBonusDeducChandeHandler = (e)=>{
    const {name, value} = e.target;
    setEmpSalary(prev=>({...prev, [name]: value}));
  }

  useEffect(()=>{
    const {salary, bonus, deduction} = empSalary;
    setEmpSalary(prev =>({
      ...prev, total: (Number(salary) + Number(bonus) - Number(deduction))
    }))
  },[empSalary.salary, empSalary.bonus, empSalary.deduction])


  const submitHandle = async(e)=>{
    console.log(empSalary);
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/salary/add', empSalary, {
        headers:{
          "Authorization":  `Bearer ${localStorage.getItem("token")}`
        }
      });

      if(response.data.success){
        console.log(response)
        navigate('/admin-dashboard/salary')
      }
    } catch (error) {
      if(error){
        console.log(error.response)
      }
    }
  }

  return (
    <div className="flex flex-col h-auto max-w-4xl mx-auto mt-12 gap-6 p-6 rounded-2xl border border-gray-200 shadow-md bg-white">
      <h2 className="text-2xl font-semibold text-gray-800">Salary Issuance</h2>

<form onSubmit={submitHandle} className='flex flex-col mx-auto w-full gap-6 p-6'>
      <div className="flex items-center gap-3">
        <Building2 className="w-5 h-5 text-gray-600" />
        <select name='departmentId' value={depId.departmentId} onChange={changeHandler} className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none">
          <option>Select</option>
          {
            departments.map((dep)=>(
                <option Key={dep.id} value={dep.id}>{dep.depart_name}</option>
            ))
          }
        </select>
      </div>

      <div className="flex items-center gap-3">
        <Users className="w-5 h-5 text-gray-600" />
        <select onChange={EmpchangeHandler} value={empSalary.name} className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none">
          <option>Select</option>
          {
            allEmployees.map((emp)=>(
                <option id={emp.id} value={emp.id}>{emp.name}</option>
            ))
          }
        </select>
      </div>

      <div className="flex items-center gap-3">
        <Wallet className="w-5 h-5 text-gray-600" />
        <input
          type="text"
          placeholder="Salary Amount"
          name='salary'
          value={empSalary.salary}
          required
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <Gift className="w-5 h-5 text-gray-600" />
        <input
          type="number"
          name='bonus'
          value={empSalary.bonus}
          onChange={empBonusDeducChandeHandler}
          placeholder="Bonus Amount"
          required
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <Scissors className="w-5 h-5 text-gray-600" />
        <input
          type="number"
          name='deduction'
          value={empSalary.deduction}
          onChange={empBonusDeducChandeHandler}
          required
          placeholder="Deduction Amount"
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <CalendarDays className="w-5 h-5 text-gray-600" />
        <input
          type="date"
          name='date'
          value={empSalary.date}
          onChange={empBonusDeducChandeHandler}
          required
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

<div className='flex flex-row gap-2 justify-between'><button onClick={()=> navigate('/admin-dashboard/salary')}
          className="mt-4 flex flex-row items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"><ArrowLeft className="w-4 h-4 text-white" />Back
          </button>
      <button type='submit' className="mt-4 flex flex-row items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"> <CheckCircle className="w-4 h-4 text-white" />
        Issue Salary
      </button></div>
      </form>
    </div>
  );
}

export default Salary