import { Button } from 'antd';
import { useAuth } from '../../hooks/useAuth';

function SettingsPage() {
  const { logout } = useAuth();
  return (
    <Button type="primary" onClick={logout}>
      Выйти
    </Button>
  );
}

export default SettingsPage;
