# EventHive — Event Management & Booking API

EventHive is a backend API for managing events and ticket bookings. It allows users to register, log in, create and manage events, and book tickets. The API includes authentication, role-based authorization, and booking cancellation.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT (JSON Web Token)
- bcrypt
- pg

## Features

- User signup and login
- JWT-based authentication
- Role-based authorization (Attendee & Organizer)
- Create, update, delete, and view events
- Search events
- Book event tickets
- View personal bookings
- Cancel bookings
- Seat availability management
- Error handling

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/signup` | Register a user |
| POST | `/api/v1/auth/login` | Login |

### Events

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/events` | Create an event (Organizer) |
| GET | `/api/v1/events` | Get all events |
| GET | `/api/v1/events/:id` | Get event details |
| PATCH | `/api/v1/events/:id` | Update an event |
| DELETE | `/api/v1/events/:id` | Delete an event |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/bookings` | Create a booking |
| GET | `/api/v1/bookings` | Get my bookings |
| PATCH | `/api/v1/bookings/:id/cancel` | Cancel a booking |

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=8000
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=your_expiry
```

## Technical Interview Video

I have completed the technical interview covering the following topics:

1. JWT Authentication Flow
2. Role-Based Authorization (RBAC)

### Interview Video Links

- [Interview Video 1](https://drive.google.com/file/d/1cRDucuXOPyGwStzrSeKgHTl1pRSuSuPe/view?usp=drive_link)
- [Interview Video 2](https://drive.google.com/file/d/1LjwdxnwL44thOsumF0EO11ikoKRRkJYX/view?usp=sharing)

## Author

Karima Yeasmin
