import { Link, useParams } from 'react-router-dom';
import { useClient } from '../../hooks/useClient';
import { Alert, Button, Card, Descriptions, Flex, Spin, Typography } from 'antd';
import { MoveLeft } from 'lucide-react';
import { formatPhone } from '../../utils/formatPhone';
import { formatBirthDate } from '../../utils/formatDate';

export default function ClientPage() {
  const { id } = useParams();
  const { client, isLoading, isError } = useClient(Number(id));
  if (isLoading) return <Spin />;
  if (isError || !client) return <Alert type="error" title="Ошибка загрузки клиента" />;
  return (
    <Flex vertical gap={16}>
      <Link to="/arm/clients">
        <Button type="primary">
          <MoveLeft />
          Назад
        </Button>
      </Link>
      <Card>
        <Descriptions
          title={
            <Typography.Title>{`${client.last_name} ${client.first_name} ${client.middle_name}`}</Typography.Title>
          }
          bordered
          column={2}
        >
          <Descriptions.Item label="ID">{client.id}</Descriptions.Item>
          <Descriptions.Item label="Телефон">{formatPhone(client.phone)}</Descriptions.Item>
          <Descriptions.Item label="Дата рождения">
            {formatBirthDate(client.birth_date)}
          </Descriptions.Item>
          <Descriptions.Item label="Пол">
            {client.gender === 'male' ? 'Мужской' : 'Женский'}
          </Descriptions.Item>
          <Descriptions.Item label="Паспорт">{client.passport}</Descriptions.Item>
          <Descriptions.Item label="Снилс">{client.snils}</Descriptions.Item>
          <Descriptions.Item label="ИНН">{client.inn}</Descriptions.Item>
          <Descriptions.Item label="Адрес регистрации">
            {client.registration_address}
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </Flex>
  );
}
