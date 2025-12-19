# Warehouse Stock Hub

A mobile-first web application built with React and Bootstrap for warehouse stock management. This application allows sales representatives to browse approved stock, create orders for pubs, and export order data for integration with existing systems.

## Features

### ✅ Core Functionality
- **Secure Login**: Simple authentication system with role-based access (Sales Rep / Admin)
- **Stock Browsing**: View approved stock items with images, descriptions, and availability
- **Search & Filter**: Search by name, description, or SKU; filter by category
- **Shopping Cart**: Add items to cart with quantity controls
- **Order Management**: Assign orders to specific pubs with contact details
- **Order History**: View all submitted orders with full details
- **CSV/JSON Export**: Export orders for integration with Experience This system
- **Admin Panel**: View and manage all orders (admin access only)

### 📱 Mobile-First Design
- Responsive layout that works on phones, tablets, and desktops
- Touch-friendly interface with large buttons and easy navigation
- Optimized for on-the-go sales representatives

### 💾 Data Storage
- **JSON Database**: All data stored in JSON files for easy management
- **Local Storage**: Orders persist in browser localStorage
- **No Backend Required**: Fully frontend application

## Demo Credentials

### Sales Representative
- Username: `rep`
- Password: `demo123`

### Administrator
- Username: `admin`
- Password: `admin123`

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- pnpm (or npm/yarn)

### Quick Start

1. **Install Dependencies**
   ```bash
   pnpm install
   ```

2. **Start Development Server**
   ```bash
   pnpm run dev
   ```

3. **Access Application**
   - Open browser to `http://localhost:5173`
   - Login with demo credentials

### Production Build

```bash
# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

The production files will be in the `dist/` directory.

## Project Structure

```
warehouse_stock_hub/
├── src/
│   ├── components/         # React components
│   │   ├── Login.jsx       # Login page
│   │   ├── Navigation.jsx  # Top navigation bar
│   │   ├── StockList.jsx   # Stock browsing & search
│   │   ├── Cart.jsx        # Shopping cart & checkout
│   │   ├── Orders.jsx      # Order history
│   │   └── Admin.jsx       # Admin panel
│   ├── data/              # JSON database files
│   │   ├── stock.json     # Stock items data
│   │   └── pubs.json      # Pub/customer data
│   ├── utils/
│   │   └── exportUtils.js # CSV/JSON export functions
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── package.json           # Dependencies
└── README.md             # This file
```

## Usage Guide

### For Sales Representatives

1. **Login**: Use your credentials to access the system
2. **Browse Stock**: View available items with images and details
3. **Search**: Use the search bar to find specific items
4. **Filter**: Select a category to filter items
5. **Add to Cart**: Click "Add to Cart" on desired items
6. **Adjust Quantities**: Change quantities in the cart
7. **Select Pub**: Choose the destination pub from the dropdown
8. **Submit Order**: Click "Submit Order" to complete
9. **View Orders**: Check "My Orders" to see order history
10. **Export**: Use CSV or JSON export buttons to download order data

### For Administrators

- Access the **Admin** panel from the navigation
- View all orders from all sales representatives
- Export all orders for import into Experience This system
- Monitor order status and details

## Data Management

### Stock Items (`src/data/stock.json`)

Each stock item contains:
- `id`: Unique identifier
- `sku`: Stock keeping unit code
- `name`: Product name
- `description`: Product description
- `category`: Product category (glassware, pos, promo)
- `stock`: Available quantity
- `image`: Product image URL

### Pubs (`src/data/pubs.json`)

Each pub record contains:
- `id`: Unique identifier
- `name`: Pub name
- `address`: Full address
- `contact`: Contact person name
- `phone`: Contact phone number
- `email`: Contact email address

### Adding New Items

1. Edit `src/data/stock.json` to add new stock items
2. Edit `src/data/pubs.json` to add new pub locations
3. Rebuild the application

## Export Integration

### CSV Export Format

The CSV export includes the following columns:
- Order ID
- Date
- Pub Name
- Pub Address
- Contact Person
- Contact Phone
- Contact Email
- Item SKU
- Item Name
- Item Category
- Quantity
- Order Notes
- Status

### JSON Export Format

The JSON export provides the complete order object structure for programmatic integration.

### Importing to Experience This

1. Export orders using the "Export CSV" button
2. Download the `orders-export.csv` file
3. Import the CSV file into your Experience This system using your existing import process

## Customization

### Branding
- Update the title in `index.html`
- Modify colors in `src/index.css`
- Replace logo/branding elements

### Stock Categories
- Edit categories in `src/data/stock.json`
- Update category filter in `src/components/StockList.jsx`

### User Accounts
- Modify credentials in `src/components/Login.jsx`
- Add/remove users as needed

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Stack

- **React 18**: UI framework
- **Bootstrap 5**: CSS framework
- **Vite**: Build tool and dev server
- **LocalStorage API**: Client-side data persistence

## Troubleshooting

### Orders not saving
- Check browser localStorage is enabled
- Clear browser cache and try again

### Images not loading
- Verify image URLs in `stock.json` are accessible
- Check internet connection

### Export not working
- Ensure browser allows file downloads
- Try a different browser

## Future Enhancements

Potential features for future versions:
- Backend API integration
- Real-time stock updates
- Order status tracking
- Push notifications
- Barcode scanning
- Offline mode with sync
- Advanced reporting

## Support

For questions or issues:
1. Check this README
2. Review the code comments
3. Contact your system administrator

## License

Proprietary - Internal Use Only

---

**Version**: 1.0.0  
**Last Updated**: December 2025
