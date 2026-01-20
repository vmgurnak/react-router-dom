import { Button, Typography } from 'antd';

interface IProps {
  isAuth: boolean;
  setIsAuth: (isAuth: boolean) => void;
}

const Login: React.FC<IProps> = ({ isAuth, setIsAuth }) => {
  return (
    <>
      <Typography.Title level={4}>
        {isAuth ? 'User is authorized' : 'User is not authorized'}
      </Typography.Title>
      <Button onClick={() => setIsAuth(!isAuth)}>
        {isAuth ? 'Logout' : 'Login'}
      </Button>
    </>
  );
};

export default Login;
