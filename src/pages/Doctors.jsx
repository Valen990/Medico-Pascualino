import Footer from "../components/Footer";
import Menu from "../components/Menu";

const medicos = [
  {
    id: 1,
    nombre: "Dra. Laura Gomez",
    email: "laura.gomez@clinicavida.com",
    movil: "+57 310 245 8890",
    foto: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    nombre: "Dr. Carlos Ramirez",
    email: "carlos.ramirez@clinicavida.com",
    movil: "+57 311 564 1203",
    foto: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    nombre: "Dra. Andrea Torres",
    email: "andrea.torres@clinicavida.com",
    movil: "+57 315 902 4411",
    foto: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    nombre: "Dr. Miguel Herrera",
    email: "miguel.herrera@clinicavida.com",
    movil: "+57 320 788 3345",
    foto: "https://randomuser.me/api/portraits/men/75.jpg"
  }
];

function Doctors() {
  return (
    <>
      <Menu />
      <section className="py-4">
        <h1 className="mb-4">Directorio de medicos</h1>
        <div className="row g-4">
          {medicos.map((medico) => (
            <div key={medico.id} className="col-12 col-md-6 col-lg-4">
              <article className="card h-100 shadow-sm doctor-card">
                <img
                  src={medico.foto}
                  className="card-img-top"
                  alt={`Foto de ${medico.nombre}`}
                />
                <div className="card-body">
                  <h5 className="card-title">{medico.nombre}</h5>
                  <p className="card-text mb-1">
                    <strong>Email:</strong> {medico.email}
                  </p>
                  <p className="card-text">
                    <strong>Movil:</strong> {medico.movil}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Doctors;
