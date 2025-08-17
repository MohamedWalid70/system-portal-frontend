# Admin Dashboard

## Overview
The Admin Dashboard is a comprehensive management interface that allows administrators to view and manage OTPs, Users, and Companies through an intuitive table-based interface.

## Features

### 🎯 Table Switching
- **Selective Buttons**: Three main buttons to switch between different data tables:
  - 🔐 **OTPs**: View OTP codes and their expiration times
  - 👥 **Users**: Manage user accounts, roles, and status
  - 🏢 **Companies**: View company information and details

### 📊 Data Tables

#### OTPs Table
- **OTP Value**: The actual OTP code
- **Transmission Time**: When the OTP was sent
- **Verified**: Verification status with visual indicators
- **Verification Time**: When the OTP was verified (if applicable)
- **Time to Expire**: Remaining time in seconds before expiration

#### Users Table
- **Name**: User's full name
- **Email**: User's email address
- **Phone Number**: User's contact phone number

#### Companies Table
- **Arabic Name**: Company name in Arabic
- **English Name**: Company name in English
- **Email**: Company contact email
- **Phone**: Company phone number
- **Email Verified**: Email verification status with visual indicators
- **OTP Value**: Current OTP code for the company
- **Website**: Clickable website links

### 🎨 UI Features
- **Modern Design**: Clean, responsive interface with gradient backgrounds
- **Status Badges**: Visual indicators for email verification status
- **Hover Effects**: Interactive elements with smooth transitions
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Custom Scrollbars**: Styled scrollbars for better UX

### 🔧 Actions
- **Refresh**: Reload current table data
- **Export**: Export table data (placeholder for future implementation)
- **Pagination**: Navigate through large datasets (placeholder)

## Navigation

### Accessing the Dashboard
1. **Admin Login**: Navigate to `/admin-login` to access the admin login page
2. **Authentication**: Use admin credentials to log in
3. **Auto-redirect**: After successful login, you'll be automatically redirected to the dashboard

### Alternative Access
- Direct URL: Navigate to `/dashboard` (requires authentication)

## Technical Implementation

### Components
- **DashboardComponent**: Main dashboard component with table switching logic
- **UserService**: Service for managing user data operations
- **CompanyService**: Service for company data management
- **OtpService**: Service for OTP operations

### Data Flow
1. **Service Layer**: Data is fetched from services (currently using mock data)
2. **Component State**: Active table selection is managed in component
3. **Template Rendering**: Tables are conditionally rendered based on selection
4. **Real-time Updates**: Data can be refreshed dynamically

### Styling
- **CSS Grid/Flexbox**: Modern layout techniques
- **CSS Variables**: Consistent color scheme
- **Media Queries**: Responsive design breakpoints
- **Custom Fonts**: Poppins font family integration

## Future Enhancements

### Planned Features
- [ ] **Real API Integration**: Connect to actual backend services
- [ ] **Data Filtering**: Search and filter capabilities
- [ ] **Sorting**: Column-based sorting
- [ ] **Pagination**: Handle large datasets
- [ ] **Export Functionality**: CSV/Excel export
- [ ] **Bulk Actions**: Select multiple items for operations
- [ ] **Real-time Updates**: WebSocket integration for live data
- [ ] **User Management**: Add, edit, delete users by email
- [ ] **Company Management**: Add, edit, delete companies
- [ ] **OTP Management**: Generate, revoke OTPs

### Security Features
- [ ] **Role-based Access**: Different permissions for different roles
- [ ] **Audit Logs**: Track all admin actions
- [ ] **Session Management**: Secure session handling
- [ ] **Data Encryption**: Sensitive data protection

## Usage Instructions

### Switching Tables
1. Click on any of the three selector buttons (OTPs, Users, Companies)
2. The active table will be highlighted
3. Table content will update automatically

### Viewing Data
- **Scroll**: Use horizontal/vertical scroll for large datasets
- **Hover**: Hover over table rows for visual feedback
- **Links**: Click on website links to open in new tabs

### Responsive Design
- **Desktop**: Full feature set with all columns visible
- **Tablet**: Optimized layout with adjusted spacing
- **Mobile**: Stacked layout with essential information

## Development Notes

### File Structure
```
src/app/pages/dashboard/
├── dashboard.component.ts      # Main component logic
├── dashboard.component.html    # Template
├── dashboard.component.css     # Styles
└── README.md                   # This file

src/app/services/user-services/
└── user.service.ts            # User data service

src/app/interfaces/
├── user.ts                    # User interface
├── company.ts                 # Company interface
└── otp.ts                     # OTP interface
```

### Dependencies
- Angular 17+ (Standalone components)
- RxJS for reactive programming
- HTTP Client for API calls
- CSS3 for styling

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Common Issues
1. **Table not loading**: Check network connectivity and API endpoints
2. **Styling issues**: Ensure CSS is properly loaded
3. **Navigation problems**: Verify route configuration
4. **Data not updating**: Check service implementations

### Debug Mode
Enable Angular debug mode to see detailed error messages and component state.

---

**Note**: This dashboard is currently using mock data for demonstration purposes. In production, replace the mock services with actual API calls to your backend services.
