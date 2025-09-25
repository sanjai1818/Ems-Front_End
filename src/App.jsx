import EmployeeList from "./components/EmployeeList";
import EmployeesComponents from "./components/EmployeesComponents";
import FooterComponents from "./components/FooterComponents";
import HeaderComponents from "./components/HeaderComponents";
import {BrowserRouter,Routes,Route} from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>

       <HeaderComponents />
       
       <Routes>
         <Route path='/' element ={<EmployeeList />}></Route>
         
         <Route path='/employees' element ={<EmployeeList />}></Route>
       
        <Route path='/add-employee' element ={<EmployeesComponents />}></Route>
        
        <Route path='/update-employee/:id' element={<EmployeesComponents />}></Route>


       </Routes>

      <FooterComponents />



      
      
      </BrowserRouter>

      
    </>
  );
}
export default App;

