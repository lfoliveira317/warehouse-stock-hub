// Export orders to CSV format
export const exportToCSV = (orders) => {
  if (orders.length === 0) {
    alert('No orders to export');
    return;
  }

  // CSV Headers
  const headers = [
    'Order ID',
    'Date',
    'Pub Name',
    'Pub Address',
    'Contact Person',
    'Contact Phone',
    'Contact Email',
    'Item SKU',
    'Item Name',
    'Item Category',
    'Quantity',
    'Order Notes',
    'Status'
  ];

  // Build CSV rows
  const rows = [];
  orders.forEach(order => {
    order.items.forEach(item => {
      rows.push([
        order.id,
        new Date(order.date).toLocaleString('en-GB'),
        order.pub.name,
        order.pub.address,
        order.pub.contact,
        order.pub.phone,
        order.pub.email,
        item.sku,
        item.name,
        item.category,
        item.quantity,
        order.notes || '',
        order.status
      ]);
    });
  });

  // Convert to CSV string
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  // Download file
  downloadFile(csvContent, 'orders-export.csv', 'text/csv');
};

// Export orders to JSON format
export const exportToJSON = (orders) => {
  if (orders.length === 0) {
    alert('No orders to export');
    return;
  }

  const jsonContent = JSON.stringify(orders, null, 2);
  downloadFile(jsonContent, 'orders-export.json', 'application/json');
};

// Helper function to trigger file download
const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Load orders from localStorage
export const loadOrders = () => {
  try {
    const stored = localStorage.getItem('orders');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading orders:', error);
    return [];
  }
};

// Save orders to localStorage
export const saveOrders = (orders) => {
  try {
    localStorage.setItem('orders', JSON.stringify(orders));
  } catch (error) {
    console.error('Error saving orders:', error);
  }
};
