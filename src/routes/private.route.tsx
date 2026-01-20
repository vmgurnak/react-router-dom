import type { FC } from 'react';
import { Navigate } from 'react-router';

interface IProps {
  isAuth: boolean;
  children: React.ReactNode;
}

const PrivateRoute: FC<IProps> = ({ children, isAuth }) => {
  return isAuth ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
