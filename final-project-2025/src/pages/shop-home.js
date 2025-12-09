import { useEffect, useState } from 'react';
import Card from '../components/cards';
import { useCart } from '../context/cartContext';
import http from '../api/http';

const ShopHome = () => {
  const [products, setProducts] = useState([]);
  const { cart, addToCart } = useCart();
  
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await http.get('/products');
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load products', err);
        setProducts([]);
      }
    };
    load();
  }, []);

  const handleAdd = (product) => addToCart(product);

  const topProducts = products.slice(0, 4);

  return (
    <div className="">
        <div className="">
          <div className="relative rounded-[10px] overflow-hidden flex items-center justify-center px-4 pt-4 pb-6">
            <img
              src="/images/shop-home-banner.png"
              alt="Shop Home Banner"
              className="w-full max-h-96 object-cover rounded-[10px]"
            />
            <h1
              className="absolute flex items-center justify-center text-3xl md:text-5xl font-semibold text-white drop-shadow"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Welcome to Muzigae Maison
            </h1>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto">
        <section className="">
          <div className="grid grid-cols-4 gap-4 p-4">
            {topProducts.map((product) => (
              <Card
                key={product.id || product.name}
                {...product}
                onAdd={handleAdd}
                inCartQty={cart[product.id]?.quantity || 0}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ShopHome
