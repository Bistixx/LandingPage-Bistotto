import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const ItemListContainer = ({ greeting }) => {
  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary mb-3">
              {greeting}
            </h1>
            <p className="lead text-muted">
              Descubre nuestra amplia selección de productos de alta calidad
            </p>
          </div>
        </Col>
      </Row>
      
      <Row className="g-4">
        <Col md={6} lg={4}>
          <Card className="h-100 shadow-sm">
            <Card.Img 
              variant="top" 
              src="https://via.placeholder.com/300x200/007bff/ffffff?text=Producto+1" 
              alt="Producto 1"
            />
            <Card.Body className="d-flex flex-column">
              <Card.Title>Producto Destacado 1</Card.Title>
              <Card.Text className="flex-grow-1">
                Descripción del producto que será mostrado en el catálogo.
              </Card.Text>
              <div className="d-flex justify-content-between align-items-center">
                <span className="h5 text-success mb-0">$99.99</span>
                <Button variant="primary" size="sm">
                  Ver Detalles
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6} lg={4}>
          <Card className="h-100 shadow-sm">
            <Card.Img 
              variant="top" 
              src="https://via.placeholder.com/300x200/28a745/ffffff?text=Producto+2" 
              alt="Producto 2"
            />
            <Card.Body className="d-flex flex-column">
              <Card.Title>Producto Destacado 2</Card.Title>
              <Card.Text className="flex-grow-1">
                Otro producto increíble que forma parte de nuestro catálogo.
              </Card.Text>
              <div className="d-flex justify-content-between align-items-center">
                <span className="h5 text-success mb-0">$149.99</span>
                <Button variant="primary" size="sm">
                  Ver Detalles
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6} lg={4}>
          <Card className="h-100 shadow-sm">
            <Card.Img 
              variant="top" 
              src="https://via.placeholder.com/300x200/dc3545/ffffff?text=Producto+3" 
              alt="Producto 3"
            />
            <Card.Body className="d-flex flex-column">
              <Card.Title>Producto Destacado 3</Card.Title>
              <Card.Text className="flex-grow-1">
                Un tercer producto que demuestra la calidad de nuestra tienda.
              </Card.Text>
              <div className="d-flex justify-content-between align-items-center">
                <span className="h5 text-success mb-0">$79.99</span>
                <Button variant="primary" size="sm">
                  Ver Detalles
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <Row className="mt-5">
        <Col>
          <div className="text-center">
            <h3 className="mb-3">¿Por qué elegirnos?</h3>
            <Row>
              <Col md={4} className="mb-3">
                <div className="p-3">
                  <div className="text-primary mb-2">
                    <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 1A5 5 0 1 1 8 3a5 5 0 0 1 0 10z"/>
                      <path d="M8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
                    </svg>
                  </div>
                  <h5>Calidad Garantizada</h5>
                  <p className="text-muted">Productos de la más alta calidad</p>
                </div>
              </Col>
              <Col md={4} className="mb-3">
                <div className="p-3">
                  <div className="text-primary mb-2">
                    <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                    </svg>
                  </div>
                  <h5>Envío Seguro</h5>
                  <p className="text-muted">Protección total en tus compras</p>
                </div>
              </Col>
              <Col md={4} className="mb-3">
                <div className="p-3">
                  <div className="text-primary mb-2">
                    <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                      <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286zm1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94z"/>
                    </svg>
                  </div>
                  <h5>Soporte 24/7</h5>
                  <p className="text-muted">Atención al cliente siempre disponible</p>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ItemListContainer;
