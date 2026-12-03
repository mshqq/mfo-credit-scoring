import { Alert, Card, Flex, Table, Tag, Typography, type TableColumnsType } from 'antd';
import { useClients } from '../../hooks/useClients';
import type { IClientRead } from '../../types/client';
import { formatPhone } from '../../utils/formatPhone';
import { formatBirthDate, formatCreatedAt } from '../../utils/formatDate';
import { useNavigate } from 'react-router-dom';

const columns: TableColumnsType<IClientRead> = [
  {
    title: '№',
    dataIndex: 'id',
    key: 'id',
    width: 20,
    align: 'center',
    sorter: (a, b) => a.id - b.id,
  },
  {
    title: 'Фамилия',
    dataIndex: 'last_name',
    key: 'last_name',
    align: 'center',
    sorter: (a, b) => a.last_name.localeCompare(b.last_name),
  },
  {
    title: 'Имя',
    dataIndex: 'first_name',
    key: 'first_name',
    align: 'center',
    sorter: (a, b) => a.first_name.localeCompare(b.first_name),
  },
  {
    title: 'Пол',
    dataIndex: 'gender',
    key: 'gender',
    render: gender => (
      <Tag color={gender === 'male' ? 'blue' : 'pink'}>
        {gender === 'male' ? 'Мужской' : 'Женский'}
      </Tag>
    ),
    align: 'center',
  },
  {
    title: 'Телефон',
    dataIndex: 'phone',
    key: 'phone',
    render: phone => formatPhone(phone),
    align: 'center',
  },
  {
    title: 'Дата рождения',
    dataIndex: 'birth_date',
    key: 'birth_date',
    render: birth_date => formatBirthDate(birth_date),
    align: 'center',
  },
  {
    title: 'Дата добавления',
    dataIndex: 'created_at',
    key: 'created_at',
    render: created_at => formatCreatedAt(created_at),
    align: 'center',
  },
];

export default function ClientsPage() {
  const { clients, isLoading, isError } = useClients();
  const navigate = useNavigate();

  if (isError) {
    return <Alert title="Ошибка загрузки клиентов." />;
  }

  return (
    <section id="tables">
      <Flex vertical align="baseline" style={{ marginBottom: '16px' }}>
        <Typography.Title level={2}>Клиенты</Typography.Title>
      </Flex>
      <Card
        style={{ boxShadow: '0px 0px 50px 0px rgba(34, 60, 80, 0.15)' }}
        className="[&_.ant-table-pagination]:flex! [&_.ant-table-pagination]:w-full! [&_.ant-pagination-total-text]:mr-auto! [&_.ant-table-pagination]:justify-start!"
      >
        <Table
          columns={columns}
          dataSource={clients}
          loading={isLoading}
          size="large"
          pagination={{
            defaultPageSize: 20,
            showSizeChanger: false,
            showTotal: total => `Всего клиентов: ${total}`,
          }}
          onRow={record => ({
            onClick: () => navigate(`/arm/clients/${record.id}`),
            style: { cursor: 'pointer' },
          })}
        />
      </Card>
    </section>
  );
}
