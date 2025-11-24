import Greet from "./components/ClassComp"
import CounterClass from "./components/ClassCounter"
import Greetings from "./components/FunctionComp"
import LinkComp from "./components/LinkComp"
import {BrowserRouter, Route,Routes}  from 'react-router-dom'
import UseNavigateHook from "./components/UseNavigateHook"
import NavBar from "./components/NavBar"
import Nested from "./components/Nested"
import DynamicRoute from "./components/DynamicRoute"
import UseStateHook from "./components/UseStateHook"
import UseStateHookLiked from "./components/UseStateHookLiked"
import UseStateHookDisplay from "./components/UseStateHookDisplay"
import UseStateHookChangeBackground from "./components/UseStateHookChangeBackground"
import UseEffectHook from "./components/UseEffectHook"
import UseEffectHookTwo from "./components/UseEffectHookTwo"
import UseEffectHookCounter from "./components/UseEffectHookCounter"
import UseEffectApi from "./components/UseEffectApi"
import WithoutKeys from "./components/WithoutKeys"
import WithKeys from "./components/WithKeys"
import MultipleObject from "./components/MultipleObject"
import ChildComp from "./PropsAndStates/ChildComp"
import PropsPass from "./PropsAndStates/PropsPass"
import Parent from "./PropsAndStates/PropsDrilling"
import ColorChange from "./UseContextProgram/ColorChange"
import userContext from "./UseContextProgram/usercontext"
import { useState } from "react"
import UserContextComponent from "./UseContextProgram/usercontextcomponent"
import UseCallBack from "./seminar/UseCallBack"
import UseReducerHook from "./seminar/UseReducerHook"
import UseEffectLayout from "./seminar/UseEffectLayout"
import UseRef from "./seminar/UseRef"
import  UseMemo from "./seminar/UseMemo"
import GetData from "./components/Axios/GetData"
import PostData from "./components/Axios/PostData"
import UpdateData from "./components/Axios/UpdateData"
import DeleteData from "./components/Axios/DeleteData"
import SetItem from "./components/Local Storage/SetItem"
import GetItem from "./components/Local Storage/GetItem"
import RemoveData from "./components/Local Storage/RemoveData"
import SetData from "./components/Session Storage/SetData"
import GetDatas from "./components/Session Storage/GetDatas"
import FormValidation from "./components/Form Validation/FormValidation"
function App() {

  const[color, setColor] = useState("wheat");

  const user = "Anu"

  return (
    // <>
    // <Greet/>
    // <CounterClass/>  
    // <Greetings/>
    // </>
    <userContext.Provider value={{color,setColor}}>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Greet />} />
      <Route path="/greet" element={<Greetings/>} />
      <Route path="/counter" element={<CounterClass/>} />
      <Route path="/link" element={<LinkComp/>}/>
      <Route path="/navigate" element={<UseNavigateHook/>}/>
      <Route path="/nested" element={<Nested/>}>
          <Route path="link" element={<NavBar/>}/>
    </Route> 

      <Route path="/navbar" element={<NavBar/>}>
            <Route path="greet" element={<Greetings/>} />
            <Route path="counter" element={<CounterClass/>} />  
             <Route path="link" element={<LinkComp/>}/>
      </Route>

      <Route path="/dynamic/:id" element={<DynamicRoute/>}/>
      <Route path="/usestate" element={<UseStateHook/>}/>

      <Route path="/usestatehookliked" element={<UseStateHookLiked/>}/>
      <Route path="/inputdisplay" element={<UseStateHookDisplay/>}/>
      <Route path="/changebackground" element={<UseStateHookChangeBackground/>}/>
      
       <Route path="/useeffectexample" element={< UseEffectHook/>}/>
       <Route path="/useeffecthooktwo" element={< UseEffectHookTwo/>}/>
       <Route path="/useeffecthookcounter" element={< UseEffectHookCounter/>}/>
        <Route path="/useeffectapi" element={< UseEffectApi/>}/>
         <Route path="/withoutkey" element={< WithoutKeys/>}/>
         <Route path="/withkey" element={< WithKeys/>}/>
          <Route path="/multipleObj" element={< MultipleObject/>}/>
           <Route path="/parentProps" element={< PropsPass/>}/>
           <Route path="/parentDrill" element={< Parent/>}/>
           <Route path="/useContextpgm" element={<UserContextComponent/>}/>
           <Route path="/colorchange" element={<ColorChange/>}/>
           <Route path="/greet" element={<Greetings username={user}/>}/>


            {/* seminar */}
           <Route path="/usecallback" element={<UseCallBack/>}/>
           <Route path="/userreducer" element={<UseReducerHook/>}/>
           <Route path="/useeffectLayout" element={<UseEffectLayout/>}/>
           <Route path="/useRef" element={<UseRef/>}/>
           <Route path="/useMemo" element={<UseMemo/>}/>
           <Route path="/axiosgetdata" element={<GetData/>}/>
           <Route path="/axiospostdata" element={<PostData/>}/>
           <Route path="/axiosupdatedata" element={<UpdateData/>}/>
           <Route path="/axiosdeletedata" element={<DeleteData/>}/>

            <Route path="/localstorageSetitem" element={<SetItem/>}/>
            <Route path="/localstorageGetitem" element={<GetItem/>}/>
              <Route path="/localstorageRemoveitem" element={<RemoveData/>}/>

            <Route path="/sessionstorageSetitem" element={<SetData/>}/>
             <Route path="/sessionstorageGetitem" element={<GetDatas/>}/>

             <Route path="/formvalidation" element={<FormValidation/>}/>



    </Routes>
    
    </BrowserRouter>

    </userContext.Provider>
  )
}

export default App


