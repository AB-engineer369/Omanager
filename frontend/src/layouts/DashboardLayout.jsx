import Sidebar from "../components/Sidebar";

export default function DashboardLayout({

    children

}) {

    return (

        <div className="flex bg-slate-900 text-white min-h-screen">

            <Sidebar />

            <div className="flex-1">

                <div className="border-b border-slate-800 p-5 bg-slate-950">

                    <h1 className="text-2xl font-bold">
                        Project Management System
                    </h1>

                </div>

                <div className="p-8">

                    {children}

                </div>

            </div>

        </div>

    );

}