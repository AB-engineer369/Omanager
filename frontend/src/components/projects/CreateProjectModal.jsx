import {

    useState

} from "react";

import {

    createProject

} from "../../services/projectsService";

export default function CreateProjectModal({

    onClose,
    onCreated

}) {

    const [form, setForm] = useState({

        name: "",
        description: "",
        budget: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createProject(form);

            onCreated();

            onClose();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="fixed inset-0 bg-black/70 flex justify-center items-center">

            <div className="bg-slate-900 p-8 rounded-2xl w-[500px]">

                <h2 className="text-3xl font-bold mb-6">

                    Create Project

                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Project name"
                        className="bg-slate-800 p-4 rounded-xl"
                        onChange={handleChange}
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        className="bg-slate-800 p-4 rounded-xl"
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="budget"
                        placeholder="Budget"
                        className="bg-slate-800 p-4 rounded-xl"
                        onChange={handleChange}
                    />

                    <div className="flex justify-end gap-3 mt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-slate-700 px-5 py-2 rounded-xl"
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 px-5 py-2 rounded-xl"
                        >

                            Create

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}