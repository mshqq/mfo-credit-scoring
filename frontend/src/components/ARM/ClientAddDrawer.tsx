import { Drawer, Form, Input } from 'antd';

type ClientAddDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ClientAddDrawer({ isOpen, onClose }: ClientAddDrawerProps) {
  return (
    <Drawer open={isOpen} onClose={onClose} title="Новый клиент" size="large">
      <Form layout="vertical" className="grid grid-cols-2 gap-6">
        <Form.Item label="Фамилия" name="last_name">
          <Input />
        </Form.Item>

        <Form.Item label="Имя" name="first_name">
          <Input />
        </Form.Item>

        <Form.Item label="Отчество" name="middle_name">
          <Input />
        </Form.Item>

        <Form.Item label="Дата рождения" name="birth_date">
          <Input />
        </Form.Item>

        <Form.Item label="Телефон" name="phone">
          <Input />
        </Form.Item>

        <Form.Item label="Пол" name="gender">
          <Input />
        </Form.Item>

        <Form.Item label="Паспорт" name="passport">
          <Input />
        </Form.Item>

        <Form.Item label="Адрес регистрации" name="registration_address">
          <Input />
        </Form.Item>

        <Form.Item label="СНИЛС" name="snils">
          <Input />
        </Form.Item>

        <Form.Item label="ИНН" name="inn">
          <Input />
        </Form.Item>
      </Form>
    </Drawer>
  );
}
