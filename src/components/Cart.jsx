import { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, ListGroup, Alert, Modal } from 'react-bootstrap';
import pubsData from '../data/pubs.json';

function Cart({ cart, onUpdateQuantity, onRemoveItem, onSubmitOrder, onClearCart }) {
  const [selectedPub, setSelectedPub] = useState('');
  const [notes, setNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedPub) {
      alert('Please select a pub');
      return;
    }

    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    const pub = pubsData.find(p => p.id === parseInt(selectedPub));
    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      pub: pub,
      items: cart,
      notes: notes,
      status: 'pending',
      totalItems: cart.reduce((sum, item) => sum + item.quantity, 0)
    };

    onSubmitOrder(order);
    setSelectedPub('');
    setNotes('');
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Container className="py-4">
      <h2 className="mb-4">Shopping Cart</h2>

      {showSuccess && (
        <Alert variant="success" dismissible onClose={() => setShowSuccess(false)}>
          Order submitted successfully!
        </Alert>
      )}

      <Row>
        <Col lg={8} className="mb-4">
          {cart.length === 0 ? (
            <Card className="shadow-sm">
              <Card.Body className="text-center py-5">
                <h5 className="text-muted">Your cart is empty</h5>
                <p className="text-muted">Add items from the stock page to get started.</p>
              </Card.Body>
            </Card>
          ) : (
            <Card className="shadow-sm">
              <Card.Header className="bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Cart Items ({totalItems})</h5>
                  <Button variant="outline-danger" size="sm" onClick={onClearCart}>
                    Clear Cart
                  </Button>
                </div>
              </Card.Header>
              <ListGroup variant="flush">
                {cart.map(item => (
                  <ListGroup.Item key={item.id}>
                    <Row className="align-items-center">
                      <Col xs={3} sm={2}>
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="img-fluid rounded"
                          style={{ maxHeight: '60px', objectFit: 'cover' }}
                        />
                      </Col>
                      <Col xs={9} sm={4}>
                        <h6 className="mb-1">{item.name}</h6>
                        <small className="text-muted">SKU: {item.sku}</small>
                      </Col>
                      <Col xs={6} sm={3} className="mt-2 mt-sm-0">
                        <Form.Group>
                          <Form.Label className="small mb-1">Quantity</Form.Label>
                          <Form.Control
                            type="number"
                            min="1"
                            max={item.availableStock}
                            value={item.quantity}
                            onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                            size="sm"
                          />
                          <Form.Text className="text-muted">
                            Max: {item.availableStock}
                          </Form.Text>
                        </Form.Group>
                      </Col>
                      <Col xs={6} sm={3} className="text-end mt-2 mt-sm-0">
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => onRemoveItem(item.id)}
                        >
                          Remove
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card>
          )}
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm sticky-top" style={{ top: '80px' }}>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Submit Order</h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Select Pub *</Form.Label>
                  <Form.Select
                    value={selectedPub}
                    onChange={(e) => setSelectedPub(e.target.value)}
                    required
                  >
                    <option value="">Choose a pub...</option>
                    {pubsData.map(pub => (
                      <option key={pub.id} value={pub.id}>
                        {pub.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                {selectedPub && (
                  <Card className="mb-3 bg-light border-0">
                    <Card.Body className="p-2">
                      <small>
                        <strong>{pubsData.find(p => p.id === parseInt(selectedPub))?.name}</strong>
                        <br />
                        {pubsData.find(p => p.id === parseInt(selectedPub))?.address}
                        <br />
                        Contact: {pubsData.find(p => p.id === parseInt(selectedPub))?.contact}
                      </small>
                    </Card.Body>
                  </Card>
                )}

                <Form.Group className="mb-3">
                  <Form.Label>Order Notes (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Add any special instructions or notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button 
                    variant="success" 
                    type="submit"
                    size="lg"
                    disabled={cart.length === 0}
                  >
                    Submit Order ({totalItems} items)
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Cart;
