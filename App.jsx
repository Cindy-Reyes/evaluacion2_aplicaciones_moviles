import axios from "axios";
import { useState, useEffect } from "react";
import {
  Container,
  Table,
  Row,
  Col,
  Form,
  Button,
  Alert,
} from "react-bootstrap";

const initialState = {
  id: "",
  nombre: "",
  direccion: "",
  telefono: "",
};

const initialStateAlert = {
  show: false,
  titulo: "",
  contenido: "",
  tipo: "",
};

function App() {
  const [alumnos, setAlumnos] = useState([]);
  const [alumno, setAlumno] = useState(initialState);
  const [alerta, setAlerta] = useState(initialStateAlert);
  const [editando, setEditando] = useState(false);

  useEffect(() => {
    getAlumnos();
  }, []);

  const getAlumnos = async () => {
    const response = await axios.get("http://localhost:5000/alumnos");
    setAlumnos(response.data);
  };

  const handleChange = (e) => {
    setAlumno({ ...alumno, [e.target.name]: e.target.value });
  };

  const handleCancelar = () => {
    setAlumno(initialState);
    setEditando(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editando) {
      await axios.post("http://localhost:5000/alumnos/editar", alumno);

      setAlerta({
        show: true,
        titulo: "Alumno editado",
        contenido: "El alumno fue editado correctamente",
        tipo: "warning",
      });

      setEditando(false);
    } else {
      await axios.post("http://localhost:5000/alumnos/agregar", alumno);

      setAlerta({
        show: true,
        titulo: "Alumno agregado",
        contenido: "El alumno fue agregado correctamente",
        tipo: "success",
      });
    }

    setAlumno(initialState);
    getAlumnos();
  };

  const handleEliminar = async (id) => {
    await axios.post("http://localhost:5000/alumnos/eliminar", { id });

    setAlerta({
      show: true,
      titulo: "Alumno eliminado",
      contenido: "El alumno fue eliminado correctamente",
      tipo: "danger",
    });

    getAlumnos();
  };

  const handleEditar = (alumnoSeleccionado) => {
    setAlumno(alumnoSeleccionado);
    setEditando(true);
  };

  return (
    <Container>
      <Row>
        <Col>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>id</th>
                <th>Nombre</th>
                <th>Direccion</th>
                <th>Telefono</th>
                <th>Funciones</th>
              </tr>
            </thead>
            <tbody>
              {alumnos.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.nombre}</td>
                  <td>{item.direccion}</td>
                  <td>{item.telefono}</td>
                  <td>
                    <Button
                      variant="danger"
                      onClick={() => handleEliminar(item.id)}
                    >
                      Eliminar
                    </Button>{" "}
                    <Button variant="light" onClick={() => handleEditar(item)}>
                      Editar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>

      <Row>
        <Col>
          <Alert
            show={alerta.show}
            variant={alerta.tipo}
            dismissible
            onClose={() => setAlerta(initialStateAlert)}
          >
            <Alert.Heading>{alerta.titulo}</Alert.Heading>
            <p>{alerta.contenido}</p>
          </Alert>
        </Col>
      </Row>

      <Row>
        <Col>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                name="nombre"
                value={alumno.nombre}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Direccion</Form.Label>
              <Form.Control
                name="direccion"
                value={alumno.direccion}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Telefono</Form.Label>
              <Form.Control
                name="telefono"
                value={alumno.telefono}
                onChange={handleChange}
              />
            </Form.Group>
            <Button type="submit" variant="primary">
              {editando ? "Actualizar" : "Guardar"}
            </Button>{" "}
            <Button variant="secondary" onClick={handleCancelar}>
              Cancelar
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
