import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CheckoutPage } from './pages/CheckoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { EnterprisePage } from './pages/EnterprisePage';
import { HomePage } from './pages/HomePage';
import { LivePage } from './pages/LivePage';
import { LoginPage } from './pages/LoginPage';
import { NotificationPage } from './pages/NotificationsPage';
import { OrderHistoryPage } from './pages/OrderHistoryPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProfilePage } from './pages/ProfilePage';
import { WishlistPage } from './pages/WishlistPage';
import { AffiliatePage } from './pages/AffiliatePage';
import './App.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'live', element: <LivePage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      {
        path: 'orders',
        element: (
          <ProtectedRoute roles={['buyer', 'seller', 'admin']}>
            <OrderHistoryPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'orders/:id',
        element: (
          <ProtectedRoute roles={['buyer', 'seller', 'admin']}>
            <OrderDetailPage />
          </ProtectedRoute>
        ),
      },
      { path: 'notifications', element: <NotificationPage /> },
      {
        path: 'affiliate',
        element: (
          <ProtectedRoute roles={['buyer', 'seller', 'admin']}>
            <AffiliatePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute roles={['buyer', 'seller', 'admin']}>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      { path: 'products/:id', element: <ProductDetailPage /> },
      {
        path: 'enterprise',
        element: (
          <ProtectedRoute roles={['seller', 'admin']}>
            <EnterprisePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'seller',
        element: (
          <ProtectedRoute roles={['seller', 'admin']}>
            <DashboardPage type="seller" />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin',
        element: (
          <ProtectedRoute roles={['admin']}>
            <DashboardPage type="admin" />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
