import { Button, message } from "antd";
import Form from "antd/es/form/Form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import image from "../../assets/images/verify.png";
import PageHeading from "../../Components/PageHeading";
import OTPInput from "react-otp-input";
import { useVerifyotpMutation } from "../../redux/features/admin/changePassApi";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [verify] = useVerifyotpMutation();

  const onFinish = async () => {
    if (isNaN(otp) || otp.length !== 6) {
      message.error("Please enter a valid 6-digit OTP code!");
      return;
    }
    try {
      const response = await verify({ otp: otp })
      const data = response?.data;
      if (data.success && data?.data?.token) {
        localStorage.setItem("forgotToken", data?.data?.token)
        message.success(data.message);
        navigate(`/auth/reset-password`);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        message.error(error.response.data.message);
      } else {
        message.error("An unexpected error occurred. Please try again.");
      }
    }
  }

  return (
    <div className="min-h-[92vh] w-full grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-1 lg:gap-8">
      <div className="lg:border-r-2 border-primary mx-auto w-[90%] lg:p-[8%]">
        <img src={image} alt="Verification Illustration" />
      </div>
      <div className="lg:p-[5%] order-first lg:order-last">
        <div className="w-full py-[64px] lg:px-[44px] space-y-5">
          <div className="flex flex-col items-center lg:items-start">
            <PageHeading
              backPath={"/auth/forgot-password"}
              title={"Verify Email"}
              disbaledBackBtn={true}
            />
            <p className="drop-shadow text-hash mt-5 text-center lg:text-left">
              Please check your email. We have sent a 6-digit code to your email address.
            </p>
          </div>
          <Form
            name="verify_email"
            layout="vertical"
            initialValues={{
              remember: true,
            }}
            onFinish={onFinish}
          >
            <div className="py-3 text-2xl font-semibold flex justify-center">
              <OTPInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                inputStyle={{
                  height: "70px",
                  width: "70px",
                  margin: "20px",
                  border: "1px solid #61D0FF",
                  outline: "none",
                  borderRadius: "16px",
                  color: "black",
                }}
                renderSeparator={<span> </span>}
                renderInput={(props) => <input {...props} />}
              />
            </div>
            <div className="w-full flex justify-center pt-5">
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                className="w-full px-2"
              >
                Verify Email
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
