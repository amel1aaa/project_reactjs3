import { BrowserRouter, Route, Routes } from "react-router";
import Homes from "./Pages/home_router";
import Contacts from "./Pages/contact_router";
import Teams from "./Pages/team_router";
import Books from "./Pages/book_router";
import NewBook from "./components/booknew";


function App() {
  return (
    <div className="container-fluid">
      <BrowserRouter>
        <Routes>
          <Route index element={<Homes />} />
          <Route path="/contect" element={<Contacts/>}/>
          <Route path="/tim" element={<Teams/>}/>
          <Route path="/book" element={<Books/>}/>
          <Route path="/new" element={<NewBook/>}/>       
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App;