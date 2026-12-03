import { Button, Form, Input, message } from 'antd';
import type { ILoginRequest } from '../types/auth';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { LockOutlined, MailOutlined } from '@ant-design/icons';

function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const handleLogin = async (values: ILoginRequest) => {
    try {
      await login(values);
      navigate('/arm', { replace: true });
    } catch (error) {
      message.error('Не удалось авторизоваться :(');
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-pink-100 via-pink-50 to-white p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-pink-100/50">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">С возвращением!</h1>
          <p className="text-gray-500">Войдите в свой аккаунт</p>
        </div>
        <Form layout="vertical" onFinish={handleLogin} size="large" className="space-y-4">
          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Введите Email' },
              { type: 'email', message: 'Некорректный Email' },
            ]}
            className="mb-0"
          >
            <Input
              prefix={<MailOutlined className="text-gray-400 mr-2" />}
              placeholder="Email (example@fino.ru)"
              className="rounded-lg hover:border-pink-400 focus:border-pink-500"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Введите пароль' }]}
            className="mb-6"
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400 mr-2" />}
              placeholder="Пароль"
              className="rounded-lg hover:border-pink-400 focus:border-pink-500"
            />
          </Form.Item>

          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              loading={isLoading}
              className="w-full h-12 rounded-lg text-lg font-semibold shadow-md hover:shadow-lg transition-all bg-pink-500 hover:bg-pink-600 border-none"
            >
              Войти
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default LoginPage;
