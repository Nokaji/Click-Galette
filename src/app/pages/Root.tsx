import { Outlet } from 'react-router';
import { CartProvider } from '../context/CartContext';

export default function Root() {
  return (
    <CartProvider>
      <div className="bg-white flex items-center justify-center min-h-screen">
        <div className="bg-white relative rounded-[30px] w-[390px] h-[844px] shadow-2xl overflow-hidden flex flex-col">
          <Outlet />
        </div>
      </div>
    </CartProvider>
  );
}
