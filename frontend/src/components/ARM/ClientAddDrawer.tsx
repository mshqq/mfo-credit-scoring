import { Button, DatePicker, Drawer, Form, Input, message, Select } from 'antd';
import { useCreateClient } from '../../hooks/useCreateClient';
import type { IClientCreate } from '../../types/client';
import type { Dayjs } from 'dayjs';

type ClientAddDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};
type ClientFormValues = Omit<IClientCreate, 'birth_date'> & {
  birth_date: Dayjs;
};

export default function ClientAddDrawer({ isOpen, onClose, onSuccess }: ClientAddDrawerProps) {
  const { create, isLoading } = useCreateClient();
  const [form] = Form.useForm();
  const handleSubmit = async (values: ClientFormValues) => {
    try {
      await create({ ...values, birth_date: values.birth_date.format('YYYY-MM-DD') });
      message.success('Клиент успешно добавлен!');
      form.resetFields();
      onSuccess();
      onClose();
    } catch (error) {
      message.error('Не удалось добавить клиента');
    }
  };

  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      size="large"
      title={
        <div className="flex flex-col">
          <span className="text-xl font-semibold text-gray-800">Новый клиент</span>
          <span className="text-sm font-normal text-gray-400 mt-1">
            Заполните данные для добавления в базу
          </span>
        </div>
      }
      className="[&_.ant-drawer-header]:border-b-0 [&_.ant-drawer-body]:p-0"
      styles={{ body: { padding: 0 } }}
    >
      <div className="flex flex-col h-full bg-[#fafbfc]">
        <div className="flex-1 overflow-y-auto p-6">
          <Form
            layout="vertical"
            className="grid grid-cols-2 gap-x-5 gap-y-2"
            form={form}
            onFinish={handleSubmit}
          >
            <Form.Item
              label="Фамилия"
              name="last_name"
              rules={[{ required: true, message: 'Введите фамилию!' }]}
            >
              <Input
                placeholder="Иванов"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="Имя"
              name="first_name"
              rules={[{ required: true, message: 'Введите имя!' }]}
            >
              <Input
                placeholder="Иван"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="Отчество"
              name="middle_name"
              rules={[{ required: true, message: 'Введите отчество!' }]}
            >
              <Input
                placeholder="Иванович"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="Дата рождения"
              name="birth_date"
              rules={[{ required: true, message: 'Выберите дату рождения!' }]}
            >
              <DatePicker
                format={'DD.MM.YYYY'}
                placeholder="Выберите дату"
                className="w-full rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="Телефон"
              name="phone"
              rules={[{ required: true, message: 'Введите телефон!' }]}
            >
              <Input
                placeholder="+7 (999) 000-00-00"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="Пол"
              name="gender"
              rules={[{ required: true, message: 'Выберите пол!' }]}
            >
              <Select
                placeholder="Выберите пол"
                className="[&_.ant-select-selector]:rounded-xl [&_.ant-select-selector]:border-gray-200 [&_.ant-select-selector]:py-2 hover:[&_.ant-select-selector]:border-pink-300 transition-all"
                options={[
                  { value: 'male', label: 'Мужской' },
                  { value: 'female', label: 'Женский' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="Паспорт"
              name="passport"
              rules={[{ required: true, message: 'Введите паспорт!' }]}
            >
              <Input
                placeholder="0000 000000"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item label="ИНН" name="inn" rules={[{ required: true, message: 'Введите ИНН!' }]}>
              <Input
                placeholder="000000000000"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="СНИЛС"
              name="snils"
              rules={[{ required: true, message: 'Введите СНИЛС!' }]}
            >
              <Input
                placeholder="000-000-000 00"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>

            <Form.Item
              label="Адрес регистрации"
              name="registration_address"
              rules={[{ required: true, message: 'Введите адрес!' }]}
            >
              <Input.TextArea
                placeholder="г. Москва, ул. Пушкина, д. 1"
                className="rounded-xl border-gray-200 hover:border-pink-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all py-2"
              />
            </Form.Item>
          </Form>
        </div>
        <div className="flex-none p-5 bg-white border-t border-gray-100 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)]">
          <Button
            size="large"
            onClick={onClose}
            className="flex-1 rounded-xl border-gray-200 text-gray-600 hover:text-gray-800 hover:border-gray-300 font-medium h-12"
          >
            Отмена
          </Button>

          <Button
            type="primary"
            size="large"
            loading={isLoading}
            onClick={() => form.submit()}
            className="flex-1 rounded-xl font-medium h-12 border-none bg-linear-to-r from-pink-500 to-rose-400 hover:from-pink-600 hover:to-rose-500 shadow-lg shadow-pink-500/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            Сохранить
          </Button>
        </div>
      </div>
    </Drawer>
  );
}
