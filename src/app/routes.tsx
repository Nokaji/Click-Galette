import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Delivery from "./pages/Delivery";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Orders from "./pages/Orders";
import OrderTracking from "./pages/OrderTracking";
import Info from "./pages/Info";
import Payment from "./pages/Payment";
import PaymentCheckout from "./pages/PaymentCheckout";
import Promo from "./pages/Promo";
import Notifications from "./pages/Notifications";
import Help from "./pages/Help";
import About from "./pages/About";
import OrderConfirmation from "./pages/OrderConfirmation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "menu", Component: Menu },
      { path: "cart", Component: Cart },
      { path: "delivery", Component: Delivery },
      { path: "checkout", Component: Checkout },
      { path: "payment-checkout", Component: PaymentCheckout },
      { path: "order-confirmation", Component: OrderConfirmation },
      { path: "account", Component: Account },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "forgot", Component: ForgotPassword },
      { path: "orders", Component: Orders },
      { path: "order-tracking/:orderNumber", Component: OrderTracking },
      { path: "info", Component: Info },
      { path: "payment", Component: Payment },
      { path: "promo", Component: Promo },
      { path: "notifications", Component: Notifications },
      { path: "help", Component: Help },
      { path: "about", Component: About },
    ],
  },
]);