import { Link } from "react-router-dom";

import {

    useAuth

} from "../context/AuthContext";

export default function Sidebar() {

    const {

        user,
        logout

    } = useAuth();

    return (

        <div className="w-[260px] bg-slate-950 border-r border-slate-800 h-screen p-6">

            <h1 className="text-3xl font-bold text-blue-500 mb-12">
                Omanager
            </h1>

            <div className="mb-10">

                <p className="text-white font-bold">
                    {user?.name}
                </p>

                <p className="text-slate-400 text-sm">
                    {user?.role}
                </p>

            </div>

            <div className="flex flex-col gap-3">

                <Link
                    to="/"
                    className="bg-slate-900 hover:bg-slate-800 transition p-4 rounded-xl"
                >
                    Dashboard
                </Link>

                <Link
                    to="/projects"
                    className="bg-slate-900 hover:bg-slate-800 transition p-4 rounded-xl"
                >
                    Projects
                </Link>

                <Link
                    to="/tasks"
                    className="bg-slate-900 hover:bg-slate-800 transition p-4 rounded-xl"
                >
                    Tasks
                </Link>

                <button
                    onClick={logout}
                    className="bg-red-600 hover:bg-red-700 transition p-4 rounded-xl mt-5"
                >
                    Logout
                </button>

            </div>

        </div>

    );

}