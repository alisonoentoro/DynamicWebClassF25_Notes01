import { useCart } from '../context/cartContext';
import Button from '../components/buttons';

const Cart = () => {
  const { cart, increase, decrease, clearCart } = useCart();

  const cartItems = Object.values(cart);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.product?.price || 0) * (item.quantity || 0),
    0
  );

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Shopping Cart</h1>

      <div className="mb-4">
        <p className="text-lg">
          Total Items: <span className="font-bold">{totalItems}</span>
        </p>
        {totalItems > 0 && <Button cancel onClick={clearCart}>Clear Cart</Button>}
      </div>

      {totalItems === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => {
            const { product, quantity } = item;
            const id = product.id;
            return (
              <div 
                key={id} 
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  {product.images && product.images.length > 0 && (
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-gray-600">${product.price}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {/* //decrease product */}
                    <button 
                      onClick={() => decrease(id)}
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                    >
                      -
                    </button>
                    {/* // how many in cart */}
                    <span className="w-8 text-center">{quantity}</span>
                    {/* //increase product */}
                    <button 
                      onClick={() => increase(id)}
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-bold w-20 text-right">
                     {/* total in the line  */}
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
          
          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold">Total:</span>
              <span className="text-xl font-bold">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
