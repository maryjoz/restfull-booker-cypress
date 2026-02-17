# Cypress Test Automation for Restful Booker API

This project contains automated API tests for the [Restful Booker API](https://restful-booker.herokuapp.com/apidoc/index.html) using Cypress.

**Note:** This project is provided as a demonstration and is not intended as a comprehensive or exhaustive suite of tests.

## Project Structure

```
restful-booker/
├── cypress/
│   ├── e2e/
│   │   └── api/
│   │       ├── auth.cy.js          # Authentication tests
│   │       ├── booking.cy.js       # Booking CRUD tests
│   │       └── ping.cy.js          # Health check tests
│   ├── fixtures/
│   │   └── bookingData.json        # Test data
│   └── support/
│       ├── commands.js             # Custom Cypress commands
│       └── e2e.js                  # Support file
├── cypress.config.js               # Cypress configuration
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

## Running Tests

### Interactive Mode

Open Cypress Test Runner in interactive mode:

```bash
npm run cypress:open
```

### Headless Mode

Run all tests in headless mode:

```bash
npm test
# or
npm run cypress:run
```

### Run Specific Test Suites

```bash
# Run only API tests
npm run test:api

# Run only authentication tests
npm run test:auth

# Run only booking tests
npm run test:booking

# Run only ping tests
npm run test:ping
```

### Run Tests in Different Browsers

```bash
npm run cypress:run:chrome
npm run cypress:run:firefox
npm run cypress:run:edge
```

## Test Coverage

### Authentication Tests (`auth.cy.js`)

- ✅ Successful authentication with valid credentials
- ✅ Failed authentication with invalid credentials
- ✅ Authentication with missing username/password
- ✅ Custom authentication command

### Booking Tests (`booking.cy.js`)

- ✅ Get all booking IDs
- ✅ Filter bookings by various parameters
- ✅ Create new bookings
- ✅ Retrieve booking by ID
- ✅ Update booking (PUT)
- ✅ Partial update booking (PATCH)
- ✅ Delete booking
- ✅ End-to-end booking workflow
- ✅ Error handling for unauthorized operations

### Health Check Tests (`ping.cy.js`)

- ✅ API health check endpoint
- ✅ Response headers validation

## Custom Commands

The project includes several custom Cypress commands to simplify test writing:

- `cy.getAuthToken()` - Get authentication token
- `cy.createBooking(data)` - Create a new booking
- `cy.deleteBooking(id, token)` - Delete a booking
- `cy.getAllBookingIds()` - Get all booking IDs
- `cy.getBookingById(id)` - Get booking by ID
- `cy.updateBooking(id, data, token)` - Update booking
- `cy.partialUpdateBooking(id, data, token)` - Partially update booking

## Configuration

The test configuration is defined in `cypress.config.js`:

- **Base URL**: `https://restful-booker.herokuapp.com`
- **Timeouts**: 10 seconds for commands and requests
- **Viewport**: 1280x720
- **Videos**: Enabled for test runs
- **Screenshots**: Enabled on test failures

### Environment Variables

- `apiUrl`: API base URL
- `username`: Default admin username
- `password`: Default admin password

## Test Data

Test data is stored in `cypress/fixtures/bookingData.json` and includes:

- Valid booking data
- Update booking data
- Partial update data
- Invalid booking data
- Authentication credentials
- Multiple test users

## Code Quality

### ESLint

Run linting checks:

```bash
npm run lint

# Fix auto-fixable issues
npm run lint:fix
```

## CI/CD Integration

The project is ready for CI/CD integration. Tests can be run in any CI environment that supports Node.js.

Example GitHub Actions workflow would run:

```bash
npm install
npm run cypress:run
```

## API Documentation

The Restful Booker API provides the following endpoints:

- `GET /ping` - Health check
- `POST /auth` - Authentication
- `GET /booking` - Get all booking IDs
- `GET /booking/{id}` - Get booking details
- `POST /booking` - Create booking
- `PUT /booking/{id}` - Update booking
- `PATCH /booking/{id}` - Partial update booking
- `DELETE /booking/{id}` - Delete booking

For detailed API documentation, visit: https://restful-booker.herokuapp.com/apidoc/index.html

## Troubleshooting

### Common Issues

1. **Tests failing due to network issues**: The API is hosted on Heroku free tier and may have cold starts
2. **Authentication failures**: Ensure using correct credentials (admin/password123)
3. **Rate limiting**: Add delays between requests if encountering rate limits

### Debug Mode

Run Cypress with debug logging:

```bash
DEBUG=cypress:* npm run cypress:run
```

## Contributing

1. Follow the existing code style
2. Add tests for new features
3. Run linting before committing
4. Ensure all tests pass

## License

MIT License
