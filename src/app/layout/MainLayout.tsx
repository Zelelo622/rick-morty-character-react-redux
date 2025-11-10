import { ReactElement } from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header";

const MainLayout = (): ReactElement => {
  return (
    <div className="min-h-screen w-full bg-black text-white px-6 py-5">
      <Header />
      <main className="flex gap-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
