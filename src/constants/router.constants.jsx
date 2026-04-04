import { RiDashboardHorizontalFill } from "react-icons/ri";
import MyProfile from "../pages/Main/MyProfile/MyProfile";
import ProjectManager from "../pages/Main/projects/ProjectManager";


export const dashboardItems = [
  {
    name: "my-profile",
    path: "/",
    icon: RiDashboardHorizontalFill,
    element: <MyProfile />,
  },
  {
    name: "my-Project",
    path: "/my-project",
    icon: RiDashboardHorizontalFill,
    element: <ProjectManager />,
  },


  // {
  //   name: "Settings",
  //   rootPath: "settings",
  //   icon: CiSettings,
  //   children: [
  //     {
  //       name: "Profile",
  //       path: "settings/profile",
  //       icon: CiUser,
  //       element: <MyProfile />,
  //     },
  //     {
  //       path: "settings/profile/edit",
  //       element: <EditMyProfile />,
  //     },
  //     {
  //       name: "Terms & Services",
  //       icon: FaServicestack,
  //       path: "settings/terms-conditions",
  //       element: <TermsConditions />,
  //     },
  //     {
  //       path: "settings/terms-conditions/edit",
  //       element: <EditTermsConditions />,
  //     },
  //     {
  //       name: "Privacy Policy",
  //       icon: MdOutlineSecurityUpdateWarning,
  //       path: "settings/privacy-policy",
  //       element: <PrivacyPolicy />,
  //     },
  //     {
  //       path: "settings/privacy-policy/edit",
  //       element: <EditPrivacyPolicy />,
  //     },
  //     {
  //       name: "About Us",
  //       icon: BiMessageSquareDetail,
  //       path: "settings/about-us",
  //       element: <AboutUs />,
  //     },
  //     {
  //       path: "settings/about-us/edit",
  //       element: <EditAboutUs />,
  //     },
  //   ],
  // },
];
