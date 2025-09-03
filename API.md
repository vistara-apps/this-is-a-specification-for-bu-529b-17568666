# Base Tipper API Documentation

This document outlines the API endpoints and data structures used in the Base Tipper application.

## Authentication

All API endpoints require authentication using Privy for wallet-based authentication.

## Base URL

```
https://api.basetipper.com/v1
```

## Endpoints

### Users

#### Get User

```
GET /users/:id
```

Retrieves a user by ID.

**Response**

```json
{
  "id": "string",
  "farcasterId": "string",
  "baseWalletAddress": "string",
  "createdAt": "string"
}
```

#### Create User

```
POST /users
```

Creates a new user.

**Request Body**

```json
{
  "farcasterId": "string",
  "baseWalletAddress": "string"
}
```

**Response**

```json
{
  "id": "string",
  "farcasterId": "string",
  "baseWalletAddress": "string",
  "createdAt": "string"
}
```

### Creator Profiles

#### Get Creator Profile

```
GET /creators/:id
```

Retrieves a creator profile by ID.

**Response**

```json
{
  "id": "string",
  "userId": "string",
  "bio": "string",
  "tippingGoal": "string",
  "tippingGoalAmount": "number",
  "tippingGoalProgress": "number",
  "createdAt": "string",
  "user": {
    "id": "string",
    "farcasterId": "string",
    "baseWalletAddress": "string",
    "createdAt": "string"
  }
}
```

#### List Creator Profiles

```
GET /creators
```

Lists all creator profiles.

**Query Parameters**

- `limit` (optional): Number of results to return (default: 10)
- `offset` (optional): Offset for pagination (default: 0)

**Response**

```json
{
  "creators": [
    {
      "id": "string",
      "userId": "string",
      "bio": "string",
      "tippingGoal": "string",
      "tippingGoalAmount": "number",
      "tippingGoalProgress": "number",
      "createdAt": "string",
      "user": {
        "id": "string",
        "farcasterId": "string",
        "baseWalletAddress": "string",
        "createdAt": "string"
      }
    }
  ],
  "total": "number",
  "limit": "number",
  "offset": "number"
}
```

#### Create Creator Profile

```
POST /creators
```

Creates a new creator profile.

**Request Body**

```json
{
  "userId": "string",
  "bio": "string",
  "tippingGoal": "string",
  "tippingGoalAmount": "number"
}
```

**Response**

```json
{
  "id": "string",
  "userId": "string",
  "bio": "string",
  "tippingGoal": "string",
  "tippingGoalAmount": "number",
  "tippingGoalProgress": 0,
  "createdAt": "string"
}
```

#### Update Creator Profile

```
PUT /creators/:id
```

Updates an existing creator profile.

**Request Body**

```json
{
  "bio": "string",
  "tippingGoal": "string",
  "tippingGoalAmount": "number"
}
```

**Response**

```json
{
  "id": "string",
  "userId": "string",
  "bio": "string",
  "tippingGoal": "string",
  "tippingGoalAmount": "number",
  "tippingGoalProgress": "number",
  "createdAt": "string",
  "updatedAt": "string"
}
```

### Tips

#### Get Tip

```
GET /tips/:id
```

Retrieves a tip by ID.

**Response**

```json
{
  "id": "string",
  "senderId": "string",
  "receiverId": "string",
  "amount": "number",
  "currency": "string",
  "transactionHash": "string",
  "timestamp": "string",
  "sender": {
    "id": "string",
    "farcasterId": "string",
    "baseWalletAddress": "string",
    "createdAt": "string"
  },
  "receiver": {
    "id": "string",
    "farcasterId": "string",
    "baseWalletAddress": "string",
    "createdAt": "string"
  }
}
```

#### List Tips for Creator

```
GET /creators/:id/tips
```

Lists all tips received by a creator.

**Query Parameters**

- `limit` (optional): Number of results to return (default: 10)
- `offset` (optional): Offset for pagination (default: 0)

**Response**

```json
{
  "tips": [
    {
      "id": "string",
      "senderId": "string",
      "receiverId": "string",
      "amount": "number",
      "currency": "string",
      "transactionHash": "string",
      "timestamp": "string",
      "sender": {
        "id": "string",
        "farcasterId": "string",
        "baseWalletAddress": "string",
        "createdAt": "string"
      }
    }
  ],
  "total": "number",
  "limit": "number",
  "offset": "number"
}
```

#### Create Tip

```
POST /tips
```

Records a new tip.

**Request Body**

```json
{
  "senderId": "string",
  "receiverId": "string",
  "amount": "number",
  "currency": "string",
  "transactionHash": "string"
}
```

**Response**

```json
{
  "id": "string",
  "senderId": "string",
  "receiverId": "string",
  "amount": "number",
  "currency": "string",
  "transactionHash": "string",
  "timestamp": "string"
}
```

## Error Responses

All endpoints return standard HTTP status codes:

- `200 OK`: Request succeeded
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request parameters
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

Error response body:

```json
{
  "error": {
    "code": "string",
    "message": "string"
  }
}
```

## Rate Limiting

API requests are limited to 100 requests per minute per IP address. Rate limit information is included in the response headers:

- `X-RateLimit-Limit`: Maximum number of requests allowed per minute
- `X-RateLimit-Remaining`: Number of requests remaining in the current minute
- `X-RateLimit-Reset`: Time in seconds until the rate limit resets

## Webhook Events

The API can send webhook notifications for the following events:

- `tip.created`: When a new tip is created
- `creator.updated`: When a creator profile is updated
- `goal.reached`: When a tipping goal is reached

Webhook payload example:

```json
{
  "event": "tip.created",
  "data": {
    "tip": {
      "id": "string",
      "senderId": "string",
      "receiverId": "string",
      "amount": "number",
      "currency": "string",
      "transactionHash": "string",
      "timestamp": "string"
    }
  }
}
```

