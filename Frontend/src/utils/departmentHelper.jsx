import axios from 'axios'

export const fatchDepartments = async()=>{
    try {
        const response = await axios.get('http://localhost:5000/api/department/fatchDeplist', {
            headers:{
                "Authorization": `Bearer ${localStorage.getItem('token')}`
            }
        })
        if(response.data.success){
        }
    } catch (error) {
        
    }
}