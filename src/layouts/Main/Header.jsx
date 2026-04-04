/* eslint-disable no-unused-vars */

const Header = () => {
  return (

    <div className="w-full h-[88px] flex justify-between items-center rounded-2xl py-[16px] px-[32px]  bg-playground shadow-sm">
      <div className="text-start space-y-0.5">
        <p className="text-[24px] font-semibold text-white">
          Wlc to your Dashboard
        </p>
        <p className="text-primary">{"Have a nice day!"}</p>
      </div>
    </div>
  );
};

export default Header;
