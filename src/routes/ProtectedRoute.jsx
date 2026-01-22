/* eslint-disable react/prop-types */
import { jwtDecode } from 'jwt-decode';
import { TailSpin } from "react-loader-spinner";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { useAppDispatch } from "../redux/hooks";
import { logOut } from "../redux/features/authantication/authanticationSlice";
import { useEffect } from "react";

const ProtectedRoute = ({ children }) => {
    const location = useLocation();
    const { UserDetails, isLoading } = useSelector((state) => state);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (UserDetails?.token) {
            try {
                const decodedToken = jwtDecode(UserDetails.token);
                const currentTime = Date.now() / 1000;

                if (decodedToken.exp < currentTime) {
                    dispatch(logOut());
                }
            } catch (error) {
                console.error("Invalid token:", error);
                dispatch(logOut());
            }
        }
    }, [UserDetails?.token, dispatch]);

    if (isLoading) {
        return (
            <div className="h-screen w-full flex flex-col justify-center items-center">
                <TailSpin
                    visible={true}
                    height="70"
                    width="70"
                    color="#4fa94d"
                    ariaLabel="tail-spin-loading"
                    radius="1"
                    wrapperStyle={{}}
                    wrapperClass=""
                />
                <p className="mt-5 font-mono text-gray-500 text-center">
                    Please Wait <br /> ....
                </p>
            </div>
        );
    }

    if (UserDetails?.user?.role === "admin") {
        return children;
    }

    return <Navigate state={location.pathname} to="/auth" />;
};

export default ProtectedRoute;