import { Link } from "react-router-dom";

export default function Navbar({ dark,setDark,grain,setGrain }){
    return(
       <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
           <div className="container">
               <Link classname="navbar-brand fw-bold" to="/">
                    🎬 CineShelf
               </Link>

               <button
                   className="navbar-toggler"
                   type="button"
                   data-bs-toggle="collapse"
                   data-bs-target="#navbarContent"
               >
                   <span className="navbar-toggler-icon"></span>
               </button>

           </div>
       </nav>
    )
}