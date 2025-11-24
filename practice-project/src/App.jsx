import { BrowserRouter, Routes,Route } from "react-router-dom"
import PostData from "./components/PostData"

function App()
{
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/axiosdata" element={<PostData/>}/>

    </Routes>
    </BrowserRouter>
    </>
  )


}
export default App