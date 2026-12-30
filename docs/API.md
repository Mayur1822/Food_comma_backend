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
|`address`|String|Yes|must be provided and at least have 10 character|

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
(**Security Note** : The fields like `password`,`resetPasswordToken`,`refreshToken`,`resetPasswordTokenExpiry` are also included **User** schema but stripped away from API response to prevent leaks of hashes and token)
#### Error Response
|StatusCode|ErrorType|Description|
|:---|:---|:---|
|`409`|`AppError`|Thrown when user try to register with duplicate email|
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
"email":"demo@food_comma.com",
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
            "email": "demo@food_comma.com"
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
 - **Endpoint** `POST /carts/:operation:/productId`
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