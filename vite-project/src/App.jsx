import { BrowserRouter,Routes,Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from "./pages/Home";
import Users from "./pages/Users";
import Contact from "./pages/Contact";
import Layout from "./layout/Layout";


function App() {
 
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path="user" element={<Users/>}/>
            <Route path="contact" element={<Contact/>}/>
        </Route>

      {/* <Route path="/navbar" element={<NavBar/>} />
      <Route path="/sidebar" element={<Sidebar/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/user" element={<Users/>}/>
      <Route path="/contact" element={<Contact/>}/>
       <Route path="/footer" element={<Footer/>}/> */}
    </Routes>

    </BrowserRouter>
    
      
    </>
  )
}

export default App
