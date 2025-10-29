import express from 'express'
import authMiddlware from '../middlware/authMiddlware.js'
import { addDepartment, deleteDepartment, depList, getOneDeparment, gtDepartments, updateDepartment } from '../controllers/departmentController.js';

const router = express.Router();
 router.get('/', authMiddlware, gtDepartments);
 router.get('/get/:id', authMiddlware, getOneDeparment);
 router.get('/fatchDeplist', authMiddlware, depList);
 router.post('/add', authMiddlware, addDepartment);
 router.put('/edit/:id', authMiddlware, updateDepartment);
 router.delete('/delete/:id', authMiddlware, deleteDepartment);

 export default router;