import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from './component/Layot';
import GetAllProduct from './features/products/GetAllProduct';
import AddProduct from './features/products/AddProduct';
import UpdateProduct from "./features/products/UpdateProduct"
import GetById from "./features/products/GetById"
import Register from './features/user/Register';
import Login from './features/user/Login';
import LogOut from './features/user/LogOut';
// import GetAll from './features/basket/GetAll';
import AddToBasket from './features/basket/AddToBasket';
import SideBarBasket from './features/basket/SideBarBasket';
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Layout></Layout>}>
            <Route path="/" element={<h1>HOME PAGE</h1>}> </Route>
            <Route path="/login" element={<Login></Login>}></Route>
            <Route path='/register' element={<Register></Register>}></Route>
            <Route path="/logOut" element={<LogOut></LogOut>}></Route>
            <Route path="/products" element={<GetAllProduct></GetAllProduct>}></Route>
            <Route path="/addProduct" element={<AddProduct></AddProduct>}></Route>
            <Route path="/updateProduct" element={<UpdateProduct></UpdateProduct>}></Route>
            <Route path="/products/:id" element={<GetById></GetById>}></Route>
            <Route path="/basket" element={<SideBarBasket></SideBarBasket>}></Route>
            <Route path='/AddToBasket' element={<AddToBasket></AddToBasket>}></Route>
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
