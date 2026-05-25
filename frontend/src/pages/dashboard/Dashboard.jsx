import {

    useEffect,
    useState

} from "react";

import {

    getProjects

} from "../../services/projectsService";

import {

    getTasks

} from "../../services/tasksService";

import {

    getUsers

} from "../../services/usersService";

export default function Dashboard() {

    const [projects, setProjects] = useState([]);

    const [tasks, setTasks] = useState([]);

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const loadData = async () => {

        try {

            const projectsData =
    await getProjects();

const tasksData =
    await getTasks();

const usersData =
    await getUsers();

console.log(projectsData);
console.log(tasksData);
console.log(usersData);

setProjects(projectsData);

setTasks(tasksData);

setUsers(usersData);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };
    

    useEffect(() => {

    const fetchData = async () => {

        await loadData();

    };

    fetchData();

}, []);

    if (loading) {

        return (

            <div className="text-2xl">
                Loading...
            </div>

        );

    }

    return (

        <div>

            <div className="mb-10">

                <h1 className="text-4xl font-bold mb-2">
                    Dashboard
                </h1>

                <p className="text-slate-400">
                    Bienvenido al sistema Omanager
                </p>

            </div>

            <div className="grid grid-cols-4 gap-6">

                <div className="bg-slate-800 p-6 rounded-2xl">

                    <h2 className="text-slate-400 mb-3">
                        Projects
                    </h2>

                    <p className="text-4xl font-bold">
                        {projects.length}
                    </p>

                </div>

                <div className="bg-slate-800 p-6 rounded-2xl">

                    <h2 className="text-slate-400 mb-3">
                        Tasks
                    </h2>

                    <p className="text-4xl font-bold">
                        {tasks.length}
                    </p>

                </div>

                <div className="bg-slate-800 p-6 rounded-2xl">

                    <h2 className="text-slate-400 mb-3">
                        Users
                    </h2>

                    <p className="text-4xl font-bold">
                        {users.length}
                    </p>

                </div>

                <div className="bg-slate-800 p-6 rounded-2xl">

                    <h2 className="text-slate-400 mb-3">
                        Completed
                    </h2>

                    <p className="text-4xl font-bold">

                        {

                            tasks.filter(

                                task =>

                                    task.status ===
                                    "DONE"

                            ).length

                        }

                    </p>

                </div>

            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">

                <div className="bg-slate-800 p-6 rounded-2xl">

                    <h2 className="text-2xl font-bold mb-5">
                        Recent Projects
                    </h2>

                    <div className="flex flex-col gap-4">

                        {

                            projects.map(

                                (project) => (

                                    <div
                                        key={project.id}
                                        className="bg-slate-900 p-4 rounded-xl"
                                    >

                                        <h3 className="font-bold">
                                            {project.name}
                                        </h3>

                                        <p className="text-slate-400 text-sm mt-1">
                                            {project.description}
                                        </p>

                                    </div>

                                )

                            )

                        }

                    </div>

                </div>

                <div className="bg-slate-800 p-6 rounded-2xl">

                    <h2 className="text-2xl font-bold mb-5">
                        Recent Tasks
                    </h2>

                    <div className="flex flex-col gap-4">

                        {

                            tasks.map(

                                (task) => (

                                    <div
                                        key={task.id}
                                        className="bg-slate-900 p-4 rounded-xl"
                                    >

                                        <div className="flex justify-between">

                                            <h3 className="font-bold">
                                                {task.title}
                                            </h3>

                                            <span className="text-sm text-blue-400">
                                                {task.status}
                                            </span>

                                        </div>

                                        <p className="text-slate-400 text-sm mt-1">
                                            {task.description}
                                        </p>

                                    </div>

                                )

                            )

                        }

                    </div>

                </div>

            </div>

        </div>

    );

}