import { Navbar, Container, Nav, Badge, Button } from 'react-bootstrap';

function Navigation({ cartCount, onLogout, isAdmin, currentView, onViewChange }) {
  return (
    <Navbar bg="primary" variant="dark" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand href="#" onClick={() => onViewChange('stock')}>
          <strong>Warehouse Stock Hub</strong>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              active={currentView === 'stock'}
              onClick={() => onViewChange('stock')}
            >
              Stock
            </Nav.Link>
            <Nav.Link 
              active={currentView === 'cart'}
              onClick={() => onViewChange('cart')}
            >
              Cart {cartCount > 0 && <Badge bg="danger">{cartCount}</Badge>}
            </Nav.Link>
            <Nav.Link 
              active={currentView === 'orders'}
              onClick={() => onViewChange('orders')}
            >
              My Orders
            </Nav.Link>
            {isAdmin && (
              <Nav.Link 
                active={currentView === 'admin'}
                onClick={() => onViewChange('admin')}
              >
                Admin
              </Nav.Link>
            )}
          </Nav>
          <Button variant="outline-light" size="sm" onClick={onLogout}>
            Logout
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
