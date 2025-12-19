import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import stockData from '../data/stock.json';

function Admin({ orders, onExportAllOrders }) {
  const totalOrders = orders.length;
  const totalItems = orders.reduce((sum, order) => sum + order.totalItems, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'warning',
      approved: 'success',
      shipped: 'info',
      delivered: 'primary'
    };
    return badges[status] || 'secondary';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Statistics */}
      <Row className="mb-4">
        <Col md={4} className="mb-3">
          <Card className="shadow-sm border-primary">
            <Card.Body>
              <h6 className="text-muted">Total Orders</h6>
              <h2 className="mb-0">{totalOrders}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="shadow-sm border-warning">
            <Card.Body>
              <h6 className="text-muted">Pending Orders</h6>
              <h2 className="mb-0">{pendingOrders}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="shadow-sm border-success">
            <Card.Body>
              <h6 className="text-muted">Total Items Ordered</h6>
              <h2 className="mb-0">{totalItems}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* All Orders */}
      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">All Orders</h5>
          {orders.length > 0 && (
            <div>
              <Button 
                variant="outline-success" 
                size="sm" 
                className="me-2"
                onClick={() => onExportAllOrders('csv')}
              >
                Export CSV
              </Button>
              <Button 
                variant="outline-primary" 
                size="sm"
                onClick={() => onExportAllOrders('json')}
              >
                Export JSON
              </Button>
            </div>
          )}
        </Card.Header>
        <Card.Body className="p-0">
          {orders.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No orders submitted yet</p>
            </div>
          ) : (
            <div className="table-responsive">
              <Table hover className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Pub</th>
                    <th>Items</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td><strong>#{order.id}</strong></td>
                      <td className="small">{formatDate(order.date)}</td>
                      <td>
                        <strong>{order.pub.name}</strong>
                        <br />
                        <small className="text-muted">{order.pub.contact}</small>
                      </td>
                      <td>
                        <Badge bg="secondary">{order.totalItems} items</Badge>
                      </td>
                      <td>
                        <Badge bg={getStatusBadge(order.status)} className="text-capitalize">
                          {order.status}
                        </Badge>
                      </td>
                      <td className="small">{order.notes || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Stock Overview */}
      <Card className="shadow-sm">
        <Card.Header className="bg-white">
          <h5 className="mb-0">Stock Overview</h5>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>SKU</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stockData.map(item => (
                  <tr key={item.id}>
                    <td><code>{item.sku}</code></td>
                    <td><strong>{item.name}</strong></td>
                    <td className="text-capitalize">
                      <Badge bg={
                        item.category === 'glassware' ? 'primary' :
                        item.category === 'pos' ? 'success' : 'warning'
                      }>
                        {item.category}
                      </Badge>
                    </td>
                    <td>{item.quantity}</td>
                    <td>
                      {item.quantity > 100 ? (
                        <Badge bg="success">In Stock</Badge>
                      ) : item.quantity > 0 ? (
                        <Badge bg="warning">Low Stock</Badge>
                      ) : (
                        <Badge bg="danger">Out of Stock</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Admin;
