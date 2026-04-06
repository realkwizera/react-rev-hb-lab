import { Link } from "react-router-dom"
export default function Home(){
    return(
        <div className="text-4xl ">
            <h1 className="text-center mt-80">Welcome to our project this is Frontend (React js) projects!</h1>
            <button className="border p-3 w-50 rounded-lg shadow-lg bg-green-600 text-white ml-230 mt-20"><Link to="/login">Login</Link></button>
        </div>
    )
}