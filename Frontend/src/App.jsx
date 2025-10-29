import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import React from "react";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBasedRoutes from "./utils/RoleBasedRoutes";
import DashboardDetails from "./components/DashboardDetails";
import AdminEmployees from "./components/AdminEmployee/AdminEmployeesDash";
import Department from "./components/Departments/Department";
import AddDepartment from "./components/Departments/AddDepartment";
import EditDepartment from "./components/Departments/EditDepartment";
import AdminAddEmployee from "./components/AdminEmployee/AdminAddEmployee";
import EditEmployee from "./components/AdminEmployee/EditEmployee";
import AdminemployeeDetails from "./components/AdminEmployee/AdminemployeeDetails";
import Salary from "./components/AdminSalary/Salary";
import SalaryDash from "./components/AdminSalary/SalaryDash";
import EmployeeProfile from "./components/Departments/Employee/EmployeeProfile";
import ApplyLeaves from "./components/Departments/Employee/ApplyLeaves";
import EmployeeDashboardindex from "./components/Departments/Employee/EmployeeDashboardIndex";
import EmployeeSalary from "./components/Departments/Employee/EmployeeSalary";
import LeavesDashboard from "./components/Departments/Employee/LeavesDashboard";
import LeaveDashboard from "./components/AdminLeave/LeaveDashboard";
import SettingUserPass from "./components/Departments/Employee/SettingUserPass";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin-dashboard" />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoutes>
              <RoleBasedRoutes requiredRole={["admin"]}>
                <AdminDashboard />
              </RoleBasedRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<DashboardDetails />}></Route>
          <Route
            path="/admin-dashboard/employees"
            element={<AdminEmployees />}
          ></Route>
          <Route
            path="/admin-dashboard/employees/edit/:id"
            element={<EditEmployee />}
          ></Route>
          <Route
            path="/admin-dashboard/employees/info/:id"
            element={<AdminemployeeDetails />}
          ></Route>
          <Route
            path="/admin-dashboard/departments"
            element={<Department />}
          ></Route>
          <Route
            path="/admin-dashboard/add-departments"
            element={<AddDepartment />}
          ></Route>
          <Route
            path="/admin-dashboard/departments/:id"
            element={<EditDepartment />}
          ></Route>
          <Route
            path="/admin-dashboard/add-employee"
            element={<AdminAddEmployee />}
          ></Route>
          <Route
            path="/admin-dashboard/salary"
            element={<SalaryDash />}
          ></Route>
          <Route
            path="/admin-dashboard/salary/add"
            element={<Salary />}
          ></Route>
          <Route
            path="/admin-dashboard/leaves"
            element={<LeaveDashboard />}
          ></Route>
        </Route>
        <Route
          path="/employee-dashboard"
          element={
            <PrivateRoutes>
              <RoleBasedRoutes requiredRole={['employee', 'admin']}>
                <EmployeeDashboard />
              </RoleBasedRoutes>
            </PrivateRoutes>
            
          }
        >
          <Route index element={<EmployeeDashboardindex/>}></Route>
          <Route
            path="/employee-dashboard/profile"
            element={<EmployeeProfile />}
          ></Route>
          <Route
            path="/employee-dashboard/salary"
            element={<EmployeeSalary />}
          ></Route>
          <Route
            path="/employee-dashboard/leaves"
            element={<LeavesDashboard />}
          ></Route>
          <Route
            path="/employee-dashboard/leaves/add"
            element={<ApplyLeaves />}
          ></Route>
          <Route
            path="/employee-dashboard/setting"
            element={<SettingUserPass />}
          ></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
