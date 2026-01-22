import { Button, Form, Input, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import PageHeading from "../../Components/PageHeading";
import { PiCameraPlus } from "react-icons/pi";
import { BASE_URL } from "../../../baseUrl";
import {
  useAdminProfileQuery,
  useAdminProfileUpdateMutation,
} from "../../redux/features/admin/adminApi";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useFileUpload from "../../utils/fileUpload";

const EditMyProfile = () => {
  const { data: profileData } = useAdminProfileQuery();
  const [updateAdminProfile, { isLoading }] =
    useAdminProfileUpdateMutation();

  const navigate = useNavigate();
  const [form] = Form.useForm();

  const {
    uploadFile,
    fileUrl,
    previewImage,
    setPreviewImage,
    uploading,
  } = useFileUpload();

  useEffect(() => {
    if (profileData?.data?.user) {
      form.setFieldsValue({
        name: profileData.data.user.name,
        email: profileData.data.user.email,
        phone: profileData.data.user.phone,
        address: profileData.data.user.address,
      });

      if (profileData.data.user.image) {
        setPreviewImage(`${BASE_URL}${profileData.data.user.image}`);
      }
    }
  }, [profileData, form, setPreviewImage]);

  const onFileChange = async ({ file }) => {
    const selectedFile = file.originFileObj || file;
    if (!selectedFile) return;

    await uploadFile(selectedFile);
  };

  const onFinish = async (values) => {
    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      address: values.address,
      image: fileUrl || profileData?.data?.user?.image,
    };

    await updateAdminProfile(payload).unwrap();
    navigate("/settings/profile");
  };

  return (
    <div className="space-y-6 min-h-[83vh] bg-light-gray rounded-2xl">
      <PageHeading
        title="Edit Personal Information"
        backPath={-1}
        disbaledBackBtn
        className="px-10 border-b py-6"
      />

      <Form
        form={form}
        layout="vertical"
        className="grid grid-cols-12 gap-x-10 px-14 py-8"
        onFinish={onFinish}
      >
        {/* Image Section */}
        <div className="col-span-3 flex flex-col items-center">
          <div className="relative my-4">
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center text-white">
              <PiCameraPlus size={30} />
            </div>
            <img
              src={previewImage || "/default-avatar.png"}
              className="h-[144px] w-[144px] rounded-full object-cover"
              alt="profile"
            />
          </div>

          <Upload
            beforeUpload={() => false}
            showUploadList={false}
            accept="image/*"
            onChange={onFileChange}
            disabled={uploading}
          >
            <Button icon={<UploadOutlined />} loading={uploading}>
              {uploading ? "Uploading..." : "Upload Image"}
            </Button>
          </Upload>
        </div>

        {/* Form Section */}
        <div className="col-span-9 w-1/2 space-y-6">
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Name is required" }]}
          >
            <Input size="large" />
          </Form.Item>

          <Form.Item label="Email" name="email">
            <Input size="large" readOnly />
          </Form.Item>

          <Form.Item
            label="Phone"
            name="phone"
            rules={[{ required: true, message: "Phone number is required" }]}
          >
            <Input size="large" />
          </Form.Item>

          <Form.Item label="Address" name="address">
            <Input.TextArea rows={3} size="large" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={isLoading}
            disabled={uploading}
            className="rounded-full w-[250px]"
          >
            Save Changes
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default EditMyProfile;
