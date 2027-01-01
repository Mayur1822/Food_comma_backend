# Food Comma Backend API Reference
## Table Of Contents
- [Base URL & Auth](#base-url--auth)
- [Authentication](#authentication)
  - [1 .Register User (Create User)](#1-register-user-create-user)
  - [2. Login User](#2-login-user)
- [Products](#products)
  - [3. Get All Products](#3-get-all-products)
- [Cart](#cart)
  - [4. Modify Cart](#4-modify-cartadd-or-remove-productitems-from-cart)  
- [Order](#order)
  - [5.Create Order](#5-create-order)
- [Error Handled](#error-handled)
## Base URL & Auth
- **Base URL** : `https://food-comma-backend.onrender.com`
- **Authentication** : Cookie-Based-JWT (`isloggedin` middleware reads auth cookie send automatically by Postman/Browser after login) 
> **Test Account** (use this if you want to skip registration  and jump directly to Login)
 > **Email**: `demofoodcomma@gmail.com`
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
|`address`|String|Yes|must be provided and at least have 10 character|

#### cURL
```bash
curl.exe -i -X POST https://food-comma-backend.onrender.com/users -H "Content-Type:application/json" -c auth.txt -d '{
"firstName":"Rohit",
"lastName":"Kumar",
"email":"<YOUR_REAL_EMAIL>",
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
        "email": "<YOUR_REAL_EMAIL>",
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
(**Security Note** : The fields like `password`,`resetPasswordToken`,`refreshToken`,`resetPasswordTokenExpiry` are also included **User** schema but stripped away from API response to prevent leaks of hashes and token)
#### Error Response
|StatusCode|ErrorType|Description|
|:---|:---|:---|
|`409`|`AppError(Conflict Error)`|Thrown when user try to register with duplicate email|
|`400`|`badRequestError`|Thrown when required field is missing or request body data violates schema Constraint or entire request body is missing|
|`500`|`internalServerError`|Thrown when something went wrong in Server|
#### App Error(Conflict Error)
```json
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
```json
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
```json
{
    "success": false,
    "message": "something went wrong try again later",
    "data": {}
}
```
(Note in internalServerError we did not include **Error object** to prevent leaking server errors to the user)

### 2. Login user
Verify password of authenticated user and sent (Access+Refresh)Token after verifying password
- **Endpoints** `POST /auth/login`
- **Access** public
#### Headers
|Header|Value|Required|
|:---|:---|:---|
|`Content-Type`|`application/json`|Yes|
#### Request Body
|Field|Type|Required|Description|
|:---|:---|:---|:----|
|`email`|String|Yes|must enter the same **email** which you have enter at the time of **Registration**|
|`password`|String|Yes|must enter the same **password** which you have enter at the time of **Registration**|
#### cURL
```bash
curl.exe -i -X POST https://food-comma-backend.onrender.com/auth/login -H "Content-Type: application/json" -c auth.txt -d '{
"email":"demofoodcomma@gmail.com",
"password":"Demo@1234"
}'  
```
#### Success Response
```json
{
    "success": true,
    "message": "user logged in successfully",
    "data": {
        "userRole": "USER",
        "userData": {
            "userId": "6b2d2c0f2b77698841df4184",
            "email": "demofoodcomma@gmail.com"
        }
    },
    "error": {}
}
```
#### Error Response
|statusCode|ErrorType|Description|
|:---|:---|:---|
|`400`|`badRequestError`|Thrown when email or password or both of them are missing|
|`404`|`resourceNotFoundError`|Thrown when user give email other than registration email|
|`401`|`unauthenticatedError`|Thrown when user give wrong password|
|`500`|`internalServerError`| Thrown when something went wrong in Server|

#### badRequestError
```json
{
    "success": false,
    "message": "email and password must be provided ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### resourceNotFoundError
```json
{
    "success": false,
    "message": "The User Not Found ",
    "data": {},
    "error": {
        "statusCode": 404
    }
}
```
#### unauthenticated Error
```json
{
    "success": false,
    "message": "wrong password given please try again with right password",
    "data": {},
    "error": {
        "statusCode": 401
    }
}
```
#### internalServerError
```json
{
    "success": false,
    "message": "something went wrong try again later",
    "data": {}
}
```
## Products
### 3. Get All Products
fetch all product from database
- **Endpoints** `GET /products`
- **Access** public
#### Headers
No Header Required 
#### Request Body
No Request Body Required
#### cURL
```bash
curl.exe -i -X GET https://food-comma-backend.onrender.com/products
```
#### Success Response
```json
{
    "success": true,
    "message": " all product found successfully",
    "data": [
        {
            "_id": "6b3377e97c1ea5e99c5b9cec",
            "productName": "Margherita Pizza",
            "description": "A classic Italian pizza topped with fresh mozzarella cheese, tomato sauce, and aromatic basil leaves.",
            "productImage": "https://res.cloudinary.com/kzyadrds/image/upload/v1798535146/pizz_app/ouvb4uuonv2azh9x7sxl.png",
            "imageStatus": "SUCCESSFULL",
            "price": 199,
            "category": "veg",
            "inStock": true,
            "quantity": 10,
            "createdAt": "2026-12-29T09:05:45.980Z",
            "updatedAt": "2026-12-29T09:05:46.924Z",
            "__v": 0
        },
        {
            "_id": "6b3378f37c1ea5e99c5b9ced",
            "productName": "Peppy Paneer Pizza",
            "description": "Loaded with spicy paneer cubes, crunchy capsicum, onions, and delicious cheese for an Indian-style pizza experience.",
            "productImage": "https://res.cloudinary.com/kzyadrds/image/upload/v1798535411/pizz_app/vqevmen9f9ycamk6e5ki.png",
            "imageStatus": "SUCCESSFULL",
            "price": 279,
            "category": "veg",
            "inStock": true,
            "quantity": 10,
            "createdAt": "2026-12-29T09:10:11.247Z",
            "updatedAt": "2026-12-29T09:10:11.978Z",
            "__v": 0
        },
        {
            "_id": "6b3379bb7c1ea5e99c5b9cee",
            "productName": "Cheese Burst Pizza",
            "description": "A cheese lover's delight featuring a soft crust filled with creamy cheese and topped with extra mozzarella.",
            "productImage": "https://res.cloudinary.com/kzyadrds/image/upload/v1798535611/pizz_app/c1dfeekcrgc6vy1uo58c.png",
            "imageStatus": "SUCCESSFULL",
            "price": 329,
            "category": "veg",
            "inStock": true,
            "quantity": 10,
            "createdAt": "2026-12-29T09:13:31.579Z",
            "updatedAt": "2026-12-29T09:13:32.859Z",
            "__v": 0
        }
    ],
    "error": {}
}
```
#### Error Response
|statusCode|ErrorType|Description|
|:---|:---|:---|
|`500`|`internalServerError`| Thrown when something went wrong in Server|
#### internalServerError
```json
{
    "success": false,
    "message": "something went wrong try again later",
    "data": {}
}

```
## Cart
### 4. Modify Cart(Add or Remove Product(Items) from Cart)
Authenticated user **Add** or **Remove** Product from Cart
 - **Endpoint** `POST /carts/:operation/:productId`
 - **Access** Protected  (**JWT Cookie** based auth sent automatically by PostMan or Browser or via `-b auth.txt` after successfull **Login** or **Registration** );
  #### Headers
|Header|Value|Required|
|:---|:---|:---|
|`Cookie`|`accessToken`=`<token>`,`refreshToken`=`<token>`|Yes|


(**Note**: both(**access+refresh**)Tokens(**JWT Cookies**) send automatically by PostMan or Browser or via `-b auth.txt` after successful ****Login** or **Registration**  )
#### Path Parameters
|Parameter|Type|Required|Description|
|:---|:---|:---|:----|
|`operation`|String|Yes|Accept only **add** or **remove** as value|
|`productId`|String|Yes|A valid MongoDB ObjectId|
#### Request Body
No Request Body Required
#### cURL
```bash
curl.exe -i -X POST https://food-comma-backend.onrender.com/carts/add/6b3379bb7c1ea5e99c5b9cee -b auth.txt

```
#### Success Response 
#### 1. when user add Product(operation===add) 
```json
{
    "success": true,
    "message": "cart modified successfully",
    "data": {
        "_id": "6b1b8919bd4345a7f39b5934",
        "user": "6b1b8919bd4345a7f39b5933",
        "items": [
            {
                "product": {
                    "_id": "6b3379bb7c1ea5e99c5b9cee",
                    "productName": "Cheese Burst Pizza",
                    "description": "A cheese lover's delight featuring a soft crust filled with creamy cheese and topped with extra mozzarella.",
                    "productImage": "https://res.cloudinary.com/kzyadrds/image/upload/v1798535611/pizz_app/c1dfeekcrgc6vy1uo58c.png",
                    "imageStatus": "SUCCESSFULL",
                    "price": 329,
                    "category": "veg",
                    "inStock": true,
                    "quantity": 10,
                    "createdAt": "2026-12-29T09:13:31.579Z",
                    "updatedAt": "2026-12-29T09:13:32.859Z",
                    "__v": 0
                },
                "quantity":2,
                "_id": "6b33b0416c739232777a605b"
            }
        ],
        "createdAt": "2026-12-11T05:24:41.764Z",
        "updatedAt": "2026-12-29T13:06:09.557Z",
        "__v": 49
    },
    "error": {}
}
```
#### 2. when user remove Product(operation===remove)and quantity greater than 1
```json
{
    "success": true,
    "message": "cart modified successfully",
    "data": {
        "_id": "6b1b8919bd4345a7f39b5934",
        "user": "6b1b8919bd4345a7f39b5933",
        "items": [
            {
                "product": {...},
                "quantity": 1, //quantity Decreased By 1
                "_id": "6b33b1466c739232777a605d"
            }
        ],
        "createdAt": "2026-12-11T05:24:41.764Z",
        "updatedAt": "2026-12-29T13:18:44.209Z",
        "__v": 51
    },
    "error": {}
}
```
#### 3. when user remove Product(operation===remove)and quantity equal to 1
```json
{
    "success": true,
    "message": "cart modified successfully",
    "data": {
        "_id": "6b1b8919bd4345a7f39b5934",
        "user": "6b1b8919bd4345a7f39b5933",
        "items": [],
        "createdAt": "2026-12-11T05:24:41.764Z",
        "updatedAt": "2026-12-29T13:20:40.029Z",
        "__v": 52
    },
    "error": {}
}
```
#### Error Response
|statusCode|ErrorType|Description|
|:---|:---|:---|
|`400`|`badRequestError`|Thrown when user send invalid **operation** or **productId** or both and also Thrown If the product is out of stock or product is not found for removal|
|`404`|`resourceNotFoundError`|Thrown when  Product or Cart is not found|
|`401`|`unauthenticatedError`|Thrown when auth token is not provided or invalid|
|`500`|`internalServerError`| Thrown when something went wrong in Server|
#### badRequestError
#### 1.When operation or productId is mailformed
```json
{
    "success": false,
    "message": "send valid productId and operation ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### 2.When product is out of Stock
```json
{
    "success": false,
    "message": "Product is out of stock ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### 3. When Product is not found for removal
```json
{
    "success": false,
    "message": "Product is not found for removal ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### resourceNotfoundError
```json
{
    "success": false,
    "message": "The Product Not Found ",
    "data": {},
    "error": {
        "statusCode": 404
    }
}
```
#### unauthenticatedError
#### 1 . AuthToken is not provide
```json
{
    "success": false,
    "message": "token not provided",
    "data": {},
    "error": {
        "statusCode": 401
    }
}
```
#### 2 .AuthToken is invalid
```json
{
    "success": false,
    "message": "Invalid auth token",
    "data": {}
}
```
#### internalServer Error
```json
{
    "success": false,
    "message": "something went wrong try again later",
    "data": {}
}
```
## Order
### 5. Create Order
Create Order from authenticated users's active cart and create **Razorpay PatymentLink** and send it to customer through **Razorpay's** eamil and sms if **PaymentMethod** is **ONLINE**
 - **Endpoint** `POST /orders`
 - **Access** Protected  (**JWT Cookie** based auth sent automatically by PostMan or Browser or via `-b auth.txt` after successful **Login** or **Registration** );
  #### Headers
|Header|Value|Required|
|:---|:---|:---|
|`Content-Type`|`application/json`|Yes|
|`Cookie`|`accessToken`=`<token>`,`refreshToken`=`<token>`|Yes|


(**Note**: both(**access+refresh**)Tokens(**JWT Cookies**) send automatically by PostMan or Browser or via `-b auth.txt` after successful ****Login** or **Registration**  )
#### Request Body
|Field|Type|Required|Description|
|:---|:---|:---|:---|
|`paymentMethod`|String|Yes|accept only **ONLINE** OR **CASH** as value|
#### cURL
```bash
curl.exe -i -X POST https://food-comma-backend.onrender.com/orders -H "Content-Type: application/json" -b auth.txt -d '{
"paymentMethod":"ONLINE"
}'
```
#### Success Response
#### 1.When Payment Method is ONLINE
```json
{
    "success": true,
    "message": "order placed successfully",
    "data": {
        "user": "6b2d2c0f2b77698841df4184",
        "items": [
            {
                "product": "6b3379bb7c1ea5e99c5b9cee",
                "quantity": 1,
                "_id": "6b34c780d56910688ae6f1eb"
            }
        ],
        "totalPrice": 329,
        "status": "ORDERED",
        "address": "india delhi lajpatnagar",
        "paymentMethod": "ONLINE",
        "referenceId": "1798621055511",
        "razorpayPaymentId": null,
        "razorpayPaymentLinkId": "plink_UICTXjrB7TIVtl",
        "razorpayPaymentStatus": "CREATED",
        "razorpayRefundId": null,
        "razorpayRefundStatus": null,
        "razorpayEventId": null,
        "razorpayEventType": null,
        "razorPayEventStatus": "PENDING",
        "_id": "6b34c780d56910688ae6f1ea",
        "createdAt": "2026-12-30T08:57:36.259Z",
        "updatedAt": "2026-12-30T08:57:36.305Z",
        "__v": 0
    },
    "error": {}
}
```
#### 2.When Payment Method is CASH
```json
{
    "success": true,
    "message": "order placed successfully",
    "data": {
        "user": "6b2d2c0f2b77698841df4184",
        "items": [
            {
                "product": "6b3379bb7c1ea5e99c5b9cee",
                "quantity": 1,
                "_id": "6b34cc328d5120c97c348921"
            }
        ],
        "totalPrice": 329,
        "status": "ORDERED",
        "address": "india delhi lajpatnagar",
        "paymentMethod": "CASH",
        "referenceId": null,
        "razorpayPaymentId": null,
        "razorpayPaymentLinkId": null,
        "razorpayPaymentStatus": null,
        "razorpayRefundId": null,
        "razorpayRefundStatus": null,
        "razorpayEventId": null,
        "razorpayEventType": null,
        "razorPayEventStatus": null,
        "_id": "6b34cc328d5120c97c348920",
        "createdAt": "2026-12-30T09:17:38.846Z",
        "updatedAt": "2026-12-30T09:17:38.846Z",
        "__v": 0
    },
    "error": {}
}
```
(**Note** **paymentMethod** is CASH **referenceId** and **razorpayPaymentLinkId** are null )
#### Error Response
|statusCode|ErrorType|Description|
|:---|:---|:---|
|`400`|`badRequestError`|Thrown when paymentMethod is not provided or invalid value provided. No product added to the cart Or product is out of stock at the time of order placing|
|`401`|`unauthenticatedError`|Thrown when auth token is not provided or invalid|
|`429`|`Error(Too Many Requests Error)`|Thrown when PaymentLink generation reached to its limit| 
|`500`|`internalServerError`|Thrown when something went wrong in server|
#### badRequestError
#### 1. When paymentMethod is not provided or it is provided value other than CASH or ONLINE
```json
{
    "success": false,
    "message": "paymentMethod must be provided and it must have value either 'CASH'or 'ONLINE' ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### 2. When No Product is Added to Cart
```json
{
    "success": false,
    "message": "add product to cart to place order ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### 3 When product is out of stock at the time of order
```json
{
    "success": false,
    "message": "product is out of stock ",
    "data": {},
    "error": {
        "statusCode": 400
    }
}
```
#### unauthenticatedError
#### 1 . AuthToken is not provide
```json
{
    "success": false,
    "message": "token not provided",
    "data": {},
    "error": {
        "statusCode": 401
    }
}
```
#### 2 .AuthToken is invalid
```json
{
    "success": false,
    "message": "Invalid auth token",
    "data": {}
}
```
#### Error(Too Many Request Error)
```json
{
    "success": false,
    "message": "payment_link limit has been reached you can place order using 'CASH' method",
    "data": {},
    "error": {
        "statusCode": 429
    }
}
```
#### internalServer Error
```json
{
    "success": false,
    "message": "something went wrong try again later",
    "data": {}
}
```
### Error Handled
|statusCode|ErrorType|Description|
|:---|:---|:---|
|`400`|`badRequestError`|Thrown when **Request Body's Validation failed** or **Required field is not provided** in Request Body. Or when user try to add **Out of Stock** Product in Cart .Or when user try to Order **Out of Stock** Product from Cart . Or When user try to **Remove Product** which is not in cart|
|`401`|`unauthenticatedError`|Thrown when **Auth Token** is not provided or invalid| 
|`409`|`AppError(Conflict Error)`|Thrown when user try to **Register with duplicate Email**|
|`404`|`resourceNotFoundError`|Thrown when requested **Resource** like(User,Product,Cart,Order) or **API Endpoint** Not found on the server|
|`429`|`Error(Too Many Requests Error)`|Thrown when **PaymentLink** generation reached to its limit|
|`500`|`internalServerError`|Thrown when something went wrong in server|
