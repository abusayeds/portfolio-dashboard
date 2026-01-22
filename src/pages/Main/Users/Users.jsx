import { Table } from "antd";
import { Link } from "react-router-dom";
import { useTotalUserQuery } from "../../../redux/features/admin/adminApi";
import { useState } from "react";
const Users = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const { data: subData } = useTotalUserQuery([
    {
      name: "limit",
      value: pageSize,
    },
    {
      name: "page",
      value: currentPage,
    },
  ]);
  const columns = [
    {
      title: "#SI No.",
      dataIndex: "transIs",
      key: "transIs",
      render: (_text, _data, index) => <a>{((currentPage - 1) * pageSize + index) + 1}</a>,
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
      title: "Review",
      key: "Review",
      align: "center",
      render: (_, data) => (
        <div>
          <Link to={`/reviews/${data?._id}`} className="btn bg-[#052255] text-white px-3 py-1 text-sm rounded-full">
            View
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="rounded-lg border py-4 px-6 bg-white shadow-lg mt-8">
      <h3 className="text-2xl text-playground font-semibold mb-4">All User</h3>
      <Table
        columns={columns}
        dataSource={[]}
        className="rounded-lg"
        pagination={{
          position: ["bottomCenter"],
          showQuickJumper: true,
          showSizeChanger: false,
          total: subData?.pagination?.totalItem || 0,
          defaultCurrent: 1,
          current: currentPage,
          onChange: (page) => setCurrentPage(page),
          pageSize: pageSize,
        }}
      />
    </div>
  );
};

export default Users;