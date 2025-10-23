import { Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home";
import NavBar from "./components/NavBar/NavBar";
import Footer from "./components/Footer/Footer";
import Posts from "./components/Posts/Posts";
import PostDetail from "./components/Posts/PostDetail/PostDetail";
import Categories from "./components/Categories/Categories";

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <NavBar/>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:id" element={<Posts/>} />
            <Route path="PostDetails/:id" element={<PostDetail/>} />
            <Route path="categories" element={<Categories/>} />
          </Routes>
      <hr/>
      <Footer/>
    </div>
  );
}

export default App;
