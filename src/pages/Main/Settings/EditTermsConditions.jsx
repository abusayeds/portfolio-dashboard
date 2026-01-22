import { Button, message } from "antd";
import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useNavigate } from "react-router-dom";
import { useGetManagementQuery, useManagementUpdateMutation } from "../../../redux/features/admin/managementApi";
import PageHeading from "../../../Components/PageHeading";

const EditTermsConditions = () => {
  const { data: privacyData } = useGetManagementQuery("terms")
  const [tramsUpdate] = useManagementUpdateMutation();
  const navigate = useNavigate();
  const [content, setContent] = useState("");
  useEffect(() => {
    if (privacyData?.data?.description) {
      setContent(privacyData?.data?.description);
    }
  }, [privacyData]);

  const handleSaveChanges = async () => {
    try {
      const data = {
        type: "terms",
        description: content,
      };
      await tramsUpdate(data).unwrap();
      message.success("Privacy policy updated successfully!");
      navigate(-1);
    } catch (error) {
      message.error("Failed to update privacy policy. Please try again.");
    }
  };

  return (
    <div className="min-h-[75vh] flex flex-col justify-between gap-6">
      <div className="space-y-6">
        <PageHeading title={"Edit Terms & Conditions"} backPath={-1} />

        <div className="h-full">
          <ReactQuill
            placeholder="Enter your update terms & conditions..."
            theme="snow"
            value={content}
            onChange={(value) => setContent(value)}
            className="h-[50vh]"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <Button
          size="large"
          type="primary"
          htmlType="submit"
          className="px-8 w-[250px]"
          onClick={handleSaveChanges}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default EditTermsConditions;
