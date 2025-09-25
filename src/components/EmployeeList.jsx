import React, { useEffect, useState } from 'react';
import { deleteEmployee, listEmployee } from '../services/employeeService';
import { useNavigate } from 'react-router-dom';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate(); 




  useEffect(() => {
    getAllEmployee()
  }, []);

   function getAllEmployee(){
    listEmployee()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
   }


  function addNewEmployee() {
    navigate('/add-employee'); 
  }

function updateEmployee(id){

navigate(`/update-employee/${id}`)
}


function removeEmployee(id){
console.log(id);

deleteEmployee(id).then((response)=>{
getAllEmployee();
}).catch(error=>{
    console.log(error);
})
}



  return (
    <div className='container'>
      <h1>List of Employees</h1>
      <button className='btn btn-primary mb-2' onClick={addNewEmployee}>
        Add Employee
      </button>

      <table className='table table-striped table-bordered'>
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>Employee First Name</th>
            <th>Employee Last Name</th>
            <th>Employee Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>
               <button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button>
                <button className='btn btn-danger' onClick={()=>removeEmployee(employee.id)}
                    style={{marginLeft:'10px'}}
                    
                    >Delete</button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
