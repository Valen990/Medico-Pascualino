import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import Consultation from "../pages/Consultation"
import Doctors from "../pages/Doctors"


function RoutesPublic() {

    return (
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/consulta" element={<Consultation />}/>
            <Route path="/medicos" element={<Doctors />}/>
        </Routes>
    )
}

export default RoutesPublic