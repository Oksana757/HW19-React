import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Space } from 'antd';
import './App.css';

const { Title, Text } = Typography;

function App() {
  // Состояние для хранения данных,  в карточке после отправки
  const [submittedData, setSubmittedData] = useState(null);

  // Функция, которая сработает при успешном заполнении и отправке формы
  const onFinish = (values) => {
    console.log('Success:', values);
    setSubmittedData(values); // Сохраняем введенные данные в стейт
  };

  return (
    <div style={{ padding: '50px', maxWidth: '800px', margin: '0 auto' }}>
      <Typography>
        <Title level={2}>Форма для заполнения</Title>
      </Typography>

      <Form
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
        initialValues={{ name: '', description: '' }}
      >
        {/* Поле Имя */}
        <Form.Item
          label="Имя"
          name="name"
          rules={[{ required: true, message: 'Пожалуйста, введите имя!' }]}
        >
          <Input placeholder="Name" />
        </Form.Item>

        {/* Поле Описание */}
        <Form.Item
          label="Описание"
          name="description"
          rules={[{ required: true, message: 'Пожалуйста, введите описание!' }]}
        >
          <Input placeholder="Description" />
        </Form.Item>

        {/* Кнопка отправки */}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Отправить
          </Button>
        </Form.Item>
      </Form>

      {/* Карточка с данными, которая появляется только после отправки */}
      {submittedData && (
        <Card style={{ marginTop: '20px', borderRadius: '8px' }}>
          <Title level={4}>Отправленные данные:</Title>
          <Space vertical="vertical">
            <Text>
              <strong>Имя:</strong> {submittedData.name}
            </Text>
            <Text>
              <strong>Описание:</strong> {submittedData.description}
            </Text>
          </Space>
        </Card>
      )}
    </div>
  );
}

export default App;