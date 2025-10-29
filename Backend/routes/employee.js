import express from 'express'
import authMiddlware from '../middlware/authMiddlware.js'
import { addEmployee, fatchEmployee, deleteEmployee, FatchOne, updateEmployee, empListByDepId, fatchEmpDetailsByEmpId, fatchEmpDtlForEmpprofile, setEmployeePassword } from '../controllers/EmployeeController.js';

const router = express.Router();
 router.get('/empListByDepId/:id', authMiddlware, empListByDepId);
 router.get('/get/:id', authMiddlware, FatchOne);
 router.get('/', authMiddlware, fatchEmployee);
 router.get('/fatchEmpDetailsByEmpId/:id', authMiddlware, fatchEmpDetailsByEmpId);
 router.get('/fatchEmpDtlForEmpprofile/:id', authMiddlware, fatchEmpDtlForEmpprofile);
 router.post('/add', authMiddlware, addEmployee);
 router.put('/edit/:id', authMiddlware, updateEmployee);
 router.put('/setPassword/:id', authMiddlware, setEmployeePassword);
 router.delete('/delete/:id', authMiddlware, deleteEmployee);

 export default router;