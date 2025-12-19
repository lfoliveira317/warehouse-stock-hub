import { Container, Card, ListGroup, Badge, Button, Row, Col, Accordion } from 'react-bootstrap';

function Orders({ orders, onExportCSV, onExportJSON }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'warning',
      approved: 'success',
      shipped: 'info',
      delivered: 'primary'
    };
    return badges[status] || 'secondary';
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Orders</h2>
        {orders.length > 0 && (
          <div>
            <Button 
              variant="outline-success" 
              size="sm" 
              className="me-2"
              onClick={onExportCSV}
            >
              Export CSV
            </Button>
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={onExportJSON}
            >
              Export JSON
            </Button>
          </div>
        )}
      </div>

      {orders.length === 0 ? (
        <Card className="shadow-sm">
          <Card.Body className="text-center py-5">
            <h5 className="text-muted">No orders yet</h5>
            <p className="text-muted">Orders you submit will appear here.</p>
          </Card.Body>
        </Card>
      ) : (
        <Accordion defaultActiveKey="0">
          {orders.map((order, index) => (
            <Accordion.Item eventKey={index.toString()} key={order.id}>
              <Accordion.Header>
                <div className="d-flex justify-content-between align-items-center w-100 pe-3">
                  <div>
                    <strong>Order #{order.id}</strong>
                    <br />
                    <small className="text-muted">{order.pub.name}</small>
                  </div>
                  <div className="text-end">
                    <Badge bg={getStatusBadge(order.status)} className="text-capitalize">
                      {order.status}
                    </Badge>
                    <br />
                    <small className="text-muted">{formatDate(order.date)}</small>
                  </div>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <Row>
                  <Col md={6} className="mb-3">
                    <h6>Pub Details</h6>
                    <p className="mb-1"><strong>{order.pub.name}</strong></p>
                    <p className="mb-1 text-muted small">{order.pub.address}</p>
                    <p className="mb-1 text-muted small">Contact: {order.pub.contact}</p>
                    <p className="mb-1 text-muted small">Phone: {order.pub.phone}</p>
                    <p className="mb-0 text-muted small">Email: {order.pub.email}</p>
                  </Col>
                  <Col md={6} className="mb-3">
                    <h6>Order Summary</h6>
                    <p className="mb-1">Total Items: <strong>{order.totalItems}</strong></p>
                    <p className="mb-1">Status: <Badge bg={getStatusBadge(order.status)} className="text-capitalize">{order.status}</Badge></p>
                    <p className="mb-1">Date: {formatDate(order.date)}</p>
                    {order.notes && (
                      <div className="mt-2">
                        <small className="text-muted">Notes:</small>
                        <p className="small mb-0">{order.notes}</p>
                      </div>
                    )}
                  </Col>
                </Row>

                <h6 className="mt-3">Items Ordered</h6>
                <ListGroup variant="flush">
                  {order.items.map(item => (
                    <ListGroup.Item key={item.id} className="px-0">
                      <Row className="align-items-center">
                        <Col xs={2} sm={1}>
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="img-fluid rounded"
                            style={{ maxHeight: '40px', objectFit: 'cover' }}
                          />
                        </Col>
                        <Col xs={6} sm={7}>
                          <strong>{item.name}</strong>
                          <br />
                          <small className="text-muted">SKU: {item.sku}</small>
                        </Col>
                        <Col xs={4} sm={4} className="text-end">
                          <Badge bg="secondary">Qty: {item.quantity}</Badge>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      )}
    </Container>
  );
}

export default Orders;
