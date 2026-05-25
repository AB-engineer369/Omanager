import {

    useState

} from "react";

import {

    useNavigate

} from "react-router-dom";

import {

    useAuth

} from "../../context/AuthContext";

export default function Login() {

    const navigate = useNavigate();

    const {

        login

    } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setError("");

            await login(
                email,
                password
            );

            navigate("/");

        } catch (err) {
            // Log the error for debugging and set a user-friendly message
            // eslint-disable-next-line no-console
            console.error(err);
            setError(
                "Credenciales incorrectas"
            );
        }

    };

    return (

        <div className="h-screen flex items-center justify-center bg-slate-950">

            <div className="bg-slate-900 p-10 rounded-2xl w-[400px] border border-slate-800">

                <h1 className="text-4xl font-bold mb-8 text-white">
                    Omanager
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                >

                    <input
                        type="email"
                        placeholder="Correo"
                        value={email}
                        onChange={(e) =>
                            setEmail(
                                e.target.value
                            )
                        }
                        className="p-4 rounded-xl bg-slate-800 text-white"
                    />

                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }
                        className="p-4 rounded-xl bg-slate-800 text-white"
                    />

                    {

                        error && (

                            <p className="text-red-500">
                                {error}
                            </p>

                        )

                    }

                    <button
                        className="bg-blue-600 hover:bg-blue-700 transition p-4 rounded-xl"
                    >
                        Ingresar
                    </button>

                </form>

            </div>

        </div>

    );

}