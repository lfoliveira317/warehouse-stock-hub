import { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, InputGroup } from 'react-bootstrap';
import stockData from '../data/stock.json';

function StockList({ onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'glassware', label: 'Glassware' },
    { value: 'pos', label: 'POS Materials' },
    { value: 'promo', label: 'Promo Items' }
  ];

  const filteredStock = stockData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryBadge = (category) => {
    const badges = {
      glassware: 'primary',
      pos: 'success',
      promo: 'warning'
    };
    return badges[category] || 'secondary';
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Browse Stock</h2>
      
      {/* Search and Filter */}
      <Row className="mb-4">
        <Col md={6} className="mb-3 mb-md-0">
          <InputGroup>
            <InputGroup.Text>🔍</InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search by name, description, or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Results Count */}
      <p className="text-muted mb-3">
        Showing {filteredStock.length} item{filteredStock.length !== 1 ? 's' : ''}
      </p>

      {/* Stock Grid */}
      <Row>
        {filteredStock.map(item => (
          <Col key={item.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img 
                variant="top" 
                src={item.image} 
                style={{ height: '200px', objectFit: 'cover' }}
                alt={item.name}
              />
              <Card.Body className="d-flex flex-column">
                <div className="mb-2">
                  <Badge bg={getCategoryBadge(item.category)} className="text-capitalize">
                    {item.category}
                  </Badge>
                </div>
                <Card.Title className="h6">{item.name}</Card.Title>
                <Card.Text className="text-muted small flex-grow-1">
                  {item.description}
                </Card.Text>
                <div className="mb-2">
                  <small className="text-muted">SKU: {item.sku}</small>
                  <br />
                  <small className={item.quantity > 100 ? 'text-success' : 'text-warning'}>
                    Stock: {item.quantity} units
                  </small>
                </div>
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="w-100"
                  onClick={() => onAddToCart(item)}
                  disabled={item.quantity === 0}
                >
                  {item.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredStock.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted">No items found matching your criteria.</p>
        </div>
      )}
    </Container>
  );
}

export default StockList;
