import express from 'express'
import authMiddlware from '../middlware/authMiddlware.js'
import { addSalary, fatchSalaries, getSalaryForOneEmployee } from '../controllers/salaryController.js';

const router = express.Router();
 //router.get('/', authMiddlware, gtDepartments);
 router.get('/getOne/:id', authMiddlware, getSalaryForOneEmployee);
 router.get('/salaries', authMiddlware, fatchSalaries);
 router.post('/add', authMiddlware, addSalary);
 //router.put('/edit/:id', authMiddlware, updateDepartment);
 //router.delete('/delete/:id', authMiddlware, deleteDepartment);

 export default router;