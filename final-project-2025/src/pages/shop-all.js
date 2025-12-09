import { useEffect, useState } from 'react';
import Card from '../components/cards';
import { useCart } from '../context/cartContext';
import http from '../api/http';

const ShopAll = () => {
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

  return (
    <div className="w-full max-w-7xl mx-auto">
      <section className="grid grid-cols-4 gap-4 p-4">
            {products.map((product) => (
              <Card
                key={product.id || product.name}
                {...product}
                onAdd={handleAdd}
                inCartQty={cart[product.id]?.quantity || 0}
              />
            ))}
      </section>
    </div>
  );
};

export default ShopAll;
