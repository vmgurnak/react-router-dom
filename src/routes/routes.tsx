import { Route, Routes, useNavigate } from 'react-router';
import { lazy, Suspense, useState } from 'react';

import { Button, Flex, Spin, Typography } from 'antd';
import { ErrorBoundary } from 'react-error-boundary';

import PrivateRoute from './private.route';

// Динамический импорт страниц с Lazy
const MainPage = lazy(() => import('../pages/main-page'));
const MyProfile = lazy(() => import('../pages/my-profile'));
const Delivery = lazy(() => import('../pages/delivery'));
const Orders = lazy(() => import('../pages/orders'));
const Settings = lazy(() => import('../pages/settings'));
const Login = lazy(() => import('../pages/login'));
const NoMatchPage = lazy(() => import('../pages/no-match-page'));

interface IFallBack {
  error: Error;
  resetErrorBoundary: () => void;
}

const AppRoutes = () => {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState<boolean>(false);

  const navigationRoutes = [
    // Menu
    { path: '/', element: <MainPage /> },
    { path: '/orders', element: <Orders /> },
    { path: '/delivery', element: <Delivery /> },

    // Dropdown menu
    { path: '/my-profile/:userId', element: <MyProfile /> },
    {
      path: '/settings',
      element: (
        <PrivateRoute isAuth={isAuth}>
          <Settings />
        </PrivateRoute>
      ),
    },
    {
      path: '/login',
      element: <Login isAuth={isAuth} setIsAuth={setIsAuth} />,
    },

    // Not found
    { path: '*', element: <NoMatchPage /> },
  ];

  const handleFallBack: React.FC<IFallBack> = ({
    error,
    resetErrorBoundary,
  }) => {
    return (
      <Flex
        vertical
        style={{
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Typography.Title level={3}>Что-то пошло не так</Typography.Title>
        <Typography.Text>{error.message}</Typography.Text>
        <Button onClick={resetErrorBoundary}>Попробовать снова</Button>
        <Button
          onClick={() => {
            navigate('/');
            resetErrorBoundary();
          }}
        >
          Home
        </Button>
      </Flex>
    );
  };

  return (
    <ErrorBoundary
      FallbackComponent={handleFallBack}
      // onReset={() => window.location.reload()}
      onError={(error, info) => console.log('ошибка:', error, info)}
    >
      <Suspense fallback={<Spin />}>
        <Routes>
          {navigationRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
};

export default AppRoutes;
