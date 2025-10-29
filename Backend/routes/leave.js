import express from 'express'
import authMiddlware from '../middlware/authMiddlware.js'
import {addLeave, fatchOwnLeave, fatchAllLeaves, updateStatus} from '../controllers/leaveController.js'

const router = express.Router();
 router.get('/get', authMiddlware, fatchAllLeaves);
 router.get('/getOne/:id', authMiddlware, fatchOwnLeave);
 //router.get('/salaries', authMiddlware, fatchSalaries);
 router.post('/add', authMiddlware, addLeave);
 router.put('/edit/:id', authMiddlware, updateStatus);
 //router.delete('/delete/:id', authMiddlware, deleteDepartment);

 export default router;