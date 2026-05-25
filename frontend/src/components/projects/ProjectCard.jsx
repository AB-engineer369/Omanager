export default function ProjectCard({

    project

}) {

    return (

        <div className="bg-slate-800 rounded-2xl p-5">

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-2xl font-bold">
                        {project.name}
                    </h2>

                    <p className="text-slate-400 mt-2">
                        {project.description}
                    </p>

                </div>

                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-xl text-sm">

                    {project.status}

                </span>

            </div>

            <div className="mt-6 flex justify-between items-center">

                <div>

                    <p className="text-slate-400 text-sm">
                        Budget
                    </p>

                    <p className="text-xl font-bold">
                        ${project.budget}
                    </p>

                </div>

                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl">

                    Open

                </button>

            </div>

        </div>

    );

}