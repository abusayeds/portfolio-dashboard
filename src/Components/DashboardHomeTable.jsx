import { Table } from "antd";
import { Link } from "react-router-dom";
import { useTotalUserQuery } from "../redux/features/admin/adminApi";

const DashboardHomeTable = () => {
  const { data } = useTotalUserQuery(undefined);
  console.log(data);

  const columns = [
    {
      title: "#SI No.",
      dataIndex: "index",
      key: "index",
      render: (text) => <a>{text}</a>,
    },
    {
      title: "User Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Report",
      key: "report",
      dataIndex: "report",
    },
    {
      title: "See Review",
      key: "review",
      align: "center",
      render: (_, record) => (
        <div className="items-center justify-around">
          <Link
            to={`/reviews/${record?._id}`}
            className="btn bg-[#052255] text-white px-3 py-1 text-sm rounded-full"
          >
            View
          </Link>
        </div>
      ),
    },
  ];

  const formattedData = data?.data?.user?.slice(0, 6).map((user, index) => ({
    index: index + 1,
    name: user.name,
    email: user.email,
    report: user.report, // Use "N/A" if no report value
    _id: user._id,
  }));

  return (
    <div className="rounded-lg border py-4 px-6 bg-white shadow-lg mt-8">
      <h3 className="text-2xl font-semibold mb-4">Recent Users</h3>
      <Table
        columns={columns}
        dataSource={formattedData}
        pagination={{ position: ["bottomCenter"], pageSize: 6 }}
        rowKey={(record) => record._id}
        className="rounded-lg"
      />
    </div>
  );
};

export default DashboardHomeTable;
