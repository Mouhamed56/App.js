import React from 'react';
import { Navbar, Nav, Container, Card, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <div className="App">

        {/* ===== BARRE DE NAVIGATION ===== */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">MonSite</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#">Accueil</Nav.Link>
                <Nav.Link href="#">À propos</Nav.Link>
                <Nav.Link href="#">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* ===== EN-TÊTE ===== */}
        <Container className="my-5 text-center">
          <h1>Bienvenue sur Mon Application React</h1>
          <p className="lead text-muted">
            Une application créée avec React et React-Bootstrap
          </p>
        </Container>

        {/* ===== 3 CARTES ===== */}
        <Container className="my-4">
          <Row>

            {/* Carte 1 */}
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/300x180"
                  alt="Image carte 1"
                />
                <Card.Body>
                  <Card.Title>Carte 1 - HTML</Card.Title>
                  <Card.Text>
                    HTML est le langage de balisage standard utilisé pour
                    créer des pages web. Il structure le contenu du site.
                  </Card.Text>
                  <a href="#" className="btn btn-primary">En savoir plus</a>
                </Card.Body>
              </Card>
            </Col>

            {/* Carte 2 */}
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/300x180"
                  alt="Image carte 2"
                />
                <Card.Body>
                  <Card.Title>Carte 2 - CSS</Card.Title>
                  <Card.Text>
                    CSS est le langage de style qui décrit la présentation
                    d'un document HTML. Il contrôle la mise en page et les couleurs.
                  </Card.Text>
                  <a href="#" className="btn btn-success">En savoir plus</a>
                </Card.Body>
              </Card>
            </Col>

            {/* Carte 3 */}
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/300x180"
                  alt="Image carte 3"
                />
                <Card.Body>
                  <Card.Title>Carte 3 - JavaScript</Card.Title>
                  <Card.Text>
                    JavaScript est un langage de programmation qui permet
                    d'ajouter de l'interactivité aux pages web.
                  </Card.Text>
                  <a href="#" className="btn btn-warning">En savoir plus</a>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>

      </div>
    </>
  );
}

export default App;
