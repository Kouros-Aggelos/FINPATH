import {
  Layout,
  Menu,
  Typography,
  Button,
  Space,
  Card,
  Table,
  Tag,
  Input,
  message,
} from "antd";
import {
  LineChartOutlined,
  PieChartOutlined,
  SettingOutlined,
  LogoutOutlined,
  SearchOutlined,
  DownloadOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { useMemo, useState } from "react";

const { Header, Sider, Content } = Layout;

type Props = {
  onLogout: () => void;
};

type WatchRow = {
  key: string;
  ticker: string;
  name: string;
  sector: string;
  beta: number;
  vol: number;
  ytd: number;
};

export default function Dashboard({ onLogout }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [q, setQ] = useState("");

  const data: WatchRow[] = [
    { key: "1", ticker: "AAPL", name: "Apple Inc.", sector: "Technology", beta: 1.12, vol: 0.24, ytd: 0.18 },
    { key: "2", ticker: "MSFT", name: "Microsoft", sector: "Technology", beta: 0.98, vol: 0.21, ytd: 0.22 },
    { key: "3", ticker: "JPM", name: "JPMorgan", sector: "Financials", beta: 1.05, vol: 0.23, ytd: 0.09 },
    { key: "4", ticker: "KO", name: "Coca-Cola", sector: "Consumer Staples", beta: 0.60, vol: 0.14, ytd: 0.06 },
  ];

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return data;
    return data.filter(
      (r) =>
        r.ticker.toLowerCase().includes(s) ||
        r.name.toLowerCase().includes(s) ||
        r.sector.toLowerCase().includes(s)
    );
  }, [q]);

  const columns = [
    { title: "Ticker", dataIndex: "ticker", key: "ticker", width: 90, render: (t: string) => <b>{t}</b> },
    { title: "Company", dataIndex: "name", key: "name" },
    {
      title: "Sector",
      dataIndex: "sector",
      key: "sector",
      render: (s: string) => <Tag>{s}</Tag>,
    },
    {
      title: "Beta",
      dataIndex: "beta",
      key: "beta",
      width: 110,
      render: (x: number) => x.toFixed(2),
      sorter: (a: WatchRow, b: WatchRow) => a.beta - b.beta,
    },
    {
      title: "Vol (1Y)",
      dataIndex: "vol",
      key: "vol",
      width: 120,
      render: (x: number) => `${(x * 100).toFixed(1)}%`,
      sorter: (a: WatchRow, b: WatchRow) => a.vol - b.vol,
    },
    {
      title: "YTD",
      dataIndex: "ytd",
      key: "ytd",
      width: 110,
      render: (x: number) => (
        <span style={{ fontWeight: 600 }}>
          {(x * 100).toFixed(1)}%
        </span>
      ),
      sorter: (a: WatchRow, b: WatchRow) => a.ytd - b.ytd,
    },
  ];

  const runMetrics = async () => {
    // TODO: εδώ αργότερα θα κάνουμε call στο backend (compute beta/vol)
    message.loading({ content: "Computing metrics…", key: "m" });
    await new Promise((r) => setTimeout(r, 800));
    message.success({ content: "Metrics updated!", key: "m" });
  };

  const exportExcel = async () => {
    // TODO: call backend -> /export/excel (download)
    message.info("Export will be connected to backend next.");
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240}>
        <div style={{ padding: 16 }}>
          <Typography.Title level={4} style={{ color: "white", margin: 0 }}>
            FinPath
          </Typography.Title>
          <Typography.Text style={{ color: "rgba(255,255,255,0.7)" }}>
            Equities Dashboard
          </Typography.Text>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["dashboard"]}
          items={[
            { key: "dashboard", icon: <PieChartOutlined />, label: "Dashboard" },
            { key: "markets", icon: <LineChartOutlined />, label: "Markets" },
            { key: "settings", icon: <SettingOutlined />, label: "Settings" },
          ]}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingInline: 16,
          }}
        >
          <Space>
            <Typography.Title level={4} style={{ margin: 0 }}>
              Dashboard
            </Typography.Title>
            <Tag color="blue">Local</Tag>
          </Space>

          <Space>
            <Button icon={<ReloadOutlined />} onClick={runMetrics}>
              Run Beta/Vol
            </Button>
            <Button icon={<DownloadOutlined />} type="primary" onClick={exportExcel}>
              Export Excel
            </Button>
            <Button icon={<LogoutOutlined />} onClick={onLogout} />
          </Space>
        </Header>

        <Content style={{ padding: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 16 }}>
            <Card style={{ gridColumn: "span 4", borderRadius: 16 }}>
              <Typography.Text type="secondary">S&P 500</Typography.Text>
              <Typography.Title level={2} style={{ margin: "6px 0 0" }}>
                5,000
              </Typography.Title>
              <Typography.Text type="secondary">placeholder</Typography.Text>
            </Card>

            <Card style={{ gridColumn: "span 4", borderRadius: 16 }}>
              <Typography.Text type="secondary">VIX</Typography.Text>
              <Typography.Title level={2} style={{ margin: "6px 0 0" }}>
                15.2
              </Typography.Title>
              <Typography.Text type="secondary">placeholder</Typography.Text>
            </Card>

            <Card style={{ gridColumn: "span 4", borderRadius: 16 }}>
              <Typography.Text type="secondary">US 10Y</Typography.Text>
              <Typography.Title level={2} style={{ margin: "6px 0 0" }}>
                4.10%
              </Typography.Title>
              <Typography.Text type="secondary">placeholder</Typography.Text>
            </Card>

            <Card style={{ gridColumn: "span 12", borderRadius: 16 }}>
              <Space style={{ width: "100%", justifyContent: "space-between" }}>
                <Space>
                  <Typography.Title level={5} style={{ margin: 0 }}>
                    Watchlist
                  </Typography.Title>
                  <Tag>SPY proxy</Tag>
                </Space>

                <Input
                  placeholder="Search ticker / company / sector"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  prefix={<SearchOutlined />}
                  style={{ maxWidth: 360 }}
                  allowClear
                />
              </Space>

              <div style={{ height: 12 }} />

              <Table
                columns={columns as any}
                dataSource={filtered}
                pagination={{ pageSize: 8 }}
                size="middle"
              />
            </Card>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
