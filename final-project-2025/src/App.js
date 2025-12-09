import { Routes, Route } from 'react-router-dom';
import ShopAll from './pages/shop-all';
import ShopHome from './pages/shop-home';
import Cart from './pages/cart';
import Navbar from './components/NavBar';

function App() {
  return (
    <div>
      <Navbar />
      <div className='col-span-5'>
        <Routes>
          <Route
            path="/"
            element={<ShopHome/>}
          />

          <Route
            path="/shop"
            element={<ShopAll />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
