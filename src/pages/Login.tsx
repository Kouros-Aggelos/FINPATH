import { useState } from "react";
import { Button, Card, Form, Input, Typography, message } from "antd";

type Props = {
  onLoginSuccess: () => void;
};

export default function Login({ onLoginSuccess }: Props) {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      // TODO: εδώ αργότερα θα κάνουμε call στο Spring Boot API (/auth/login)
      await new Promise((r) => setTimeout(r, 600));

      // Demo validation (μόνο για αρχή)
      if (!values.email.includes("@") || values.password.length < 4) {
        throw new Error("Invalid credentials");
      }

      message.success("Welcome back!");
      onLoginSuccess();
    } catch {
      message.error("Wrong email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 24,
      }}
    >
      <Card style={{ width: 420, borderRadius: 16 }}>
        <Typography.Title level={3} style={{ marginBottom: 4 }}>
          FinPath
        </Typography.Title>
        <Typography.Text type="secondary">
          Sign in to your dashboard
        </Typography.Text>

        <div style={{ height: 16 }} />

        <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="you@company.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password placeholder="••••••••" autoComplete="current-password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={loading}>
            Sign in
          </Button>

          <div style={{ height: 12 }} />
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            Demo mode: any valid email + password length ≥ 4
          </Typography.Text>
        </Form>
      </Card>
    </div>
  );
}
