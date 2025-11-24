import { BrowserRouter,Routes,Route } from 'react-router-dom'
import GreetClass from "./components/GreetClass"
import CounterClass from './components/CounterClass'
import GreetFunction from './components/GreetFunction'
import LinkComponent from './components/LinkComponent'
import MultipleObj from './components/MultipleObj'
import NavBar from './components/NavBar'
import UseEffectApi from './components/UseEffectApi'
import UseStateHook from './components/UseStateHook'

function App()
{
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/greet" element={<GreetClass/>}  />
      <Route path="/counterclass" element={<CounterClass/>} />
      <Route path="/greetFunction" element={<GreetFunction/>}/>
      <Route path="/link" element={<LinkComponent/>}/>
      <Route path="/multi" element={<MultipleObj/>}/>
      <Route path="/" element={<NavBar/>}>
          <Route path="greet" element={<GreetClass/>}/>
          <Route path="counterclass" element={<CounterClass/>}/>
          <Route path="greetFunction" element={<GreetFunction/>}/>
      </Route>
      <Route path="/useeffect" element={<UseEffectApi/>}/>
      <Route path="/usestatehook" element={<UseStateHook/>}/>
      
    </Routes>
    </BrowserRouter>
  )
}
export default App