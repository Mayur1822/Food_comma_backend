# Food Comma Backend API Reference
- **Base URL** : `https://food-comma-backend.onrender.com`
- **Authentication** : Cookie-Based-JWT (`isloggedin` middleware reads auth cookie send automatically by Postman/Browser after login) 
> **Test Account** (use this if you want to skip registration  and jump directly to Login)
 > **Email**: `demo@food_comma.com`
 > **password**: `Demo@1234`
## Authentication
### 1. Register User (Create User)
Create user's account if not already registered hash the password create user's Cart sent AccessToken and Refresh Token to client after storing user details in database 

- **Endpoint** `POST /users`
- **Access** Public
#### Headers
|Header|Value|Required|
|:---|:---|:---|
|`Content-Type`|`application/json`|Yes|
#### Request Body 
|Field|Type|Required|Description|
|:---|:---|:---|:---|
|`firstName`|String|Yes|accept character between 5 to 20 character|
|`lastName`|String|Yes|accept character between 5 to 20 character|
|`email`|String|Yes|must be unique and must follow valid email pattern|
|`password`|String|Yes|must be at least 8 character long|
|`mobileNumber`|String|Yes|must have 10 character all character must be number|
|`address`|String|Yes|must be provided and at least have 10 character

#### cURL
```bash
curl.exe -i -X POST https://food-comma-backend.onrender.com/users -H "Content-Type:application/json" -c auth.txt -d '{
"firstName":"Rohit",
"lastName":"Kumar",
"email":"rohit@food_comma.com",
"password":"rohit@123",
"mobileNumber":"2233344669",
"address":"Delhi india"
}' 
```
#### Success Response
```json
{
    "success": true,
    "message": "user registered successfully",
    "data": {
        "firstName": "rohit",
        "lastName": "kumar",
        "mobileNumber": "2233344669",
        "email": "rohit@food_comma.com",
        "role": "USER",
        "address": "Delhi india",
        "_id": "6b325a2af135c861b28e48bb",
        "createdAt": "2026-12-28T12:46:34.878Z",
        "updatedAt": "2026-12-28T12:46:34.878Z",
        "__v": 0
    },
    "error": {}
} 
```
(**Security Note** : The fields like `password`,`resetPasswordToken`,`refreshToken`,`resetPasswordTokenExpiry` are also included **User** schema but stripped away from API response to prevent leakes of hashes and token)
#### Error Response
|StatusCode|ErrorType|Description|
|:---|:---|:---|
|`409`|`AppError`|Thrown when user try to register with duplicate email|
|`400`|`badRequestError`|Thrown when required field is missing or request body data voilates schema Constraint or entire request body is missing|
|`500`|`internalServerError`|Thrown when something went wrong in Server|
#### App Error(Conflict Error)
```bash
{
    "success": false,
    "message": "user already registered try with different email",
    "data": {},
    "error": {
        "statusCode": 409
    }
}
```
#### badRequestError
```bash
{
    "success": false,
    "message": "address must be provided ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### internalServerError
```bash
{
    "success": false,
    "message": "something went wrong try again later",
    "data": {}
}
```
(Note in internalServerError we did not include **Error object** to prevent leaking server errors to the user)