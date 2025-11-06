import { Link } from "react-router-dom"

function MainIndex(){


 return (
         <>
         <div className=" min-vh-100 d-flex justify-content-center align-items-center">
         <Link className="btn btn-primary " to="/mainpage1">Create Your Invoice</Link>
          </div>
          </>
 )
}

export default MainIndex
