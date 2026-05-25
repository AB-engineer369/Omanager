import {

    useEffect,
    useState

} from "react";

import {

    getProjects

} from "../../services/projectsService";

import ProjectCard from "../../components/projects/ProjectCard";

import CreateProjectModal from "../../components/projects/CreateProjectModal";

export default function Projects() {

    const [projects, setProjects] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [loading, setLoading] = useState(true);

    const loadProjects = async () => {

        try {

            const data = await getProjects();

            setProjects(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
    

        }

    };

    useEffect(() => {

      
        (async () => { await loadProjects(); })();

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

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold">

                        Projects

                    </h1>

                    <p className="text-slate-400 mt-2">

                        Manage all your projects

                    </p>

                </div>

                <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-2xl"
                >

                    New Project

                </button>

            </div>

            {

                projects.length === 0 ? (

                    <div className="bg-slate-800 p-10 rounded-2xl text-center">

                        <h2 className="text-2xl font-bold mb-2">

                            No projects found

                        </h2>

                        <p className="text-slate-400">

                            Create your first project

                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-2 gap-6">

                        {

                            projects.map((project) => (

                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />

                            ))

                        }

                    </div>

                )

            }

            {

                showModal && (

                    <CreateProjectModal

                        onClose={() =>
                            setShowModal(false)
                        }

                        onCreated={loadProjects}

                    />

                )

            }

        </div>

    );

}