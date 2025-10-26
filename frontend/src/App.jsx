import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import { SignUp } from "./pages/SignUp";
import { SignIn } from "./pages/SignIn";
import { SendMoney } from "./pages/Send";
import { Dashboard } from "./pages/Dashboard";

function App() {
  return (
      <div className="p-4">
        <Routes>
         <Route path="/signup" element={<SignUp />}/>
         <Route path="/signin" element={<SignIn />}/>
         <Route path="/dashboard" element={<Dashboard/>}/>
         <Route path="/sendmoney" element={<SendMoney/>}/>
        </Routes>
      </div>
      
  );
}
export default App;
