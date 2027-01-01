# Food Comma Backend API
 - A Node.js & Express.js REST API for ecommerce/food-comma featuring JWT Refresh Token Rotation,RazorPay Payment Integration(using Payment Links APIs) & Webhook Verification,Cloudinary Media uploads,
 Transactional Email through HTTPS via Brevo

 - **LIVE URL BASE API** : [`https://food-comma-backend.onrender.com`](https://food-comma-backend.onrender.com)
 *(Note:Live API is hosted on render free instance so it will take 30 -50 sec to spin up for first request after inactivity )*
- **API Documentation** : [docs/API.md](./docs/API.md)
## Tech Stack
- **RunTime & FrameWork**:Node.js,Express.js
- **DataBase & ODM**:MongoDB,Mongoose 
- **Payment**:Razorpay Payment Integration(using Payment Links APIs) & Webhook Verification
- **Media Uploads**:Cloudinary+Multer
- **Email & Delivery**:transactional Email through HTTPS via Brevo
- **Auth & Validation**:JWT(Access+Refresh Token),custom validation through isloggedin and isAdmin Middlewares

## Architecture
This Node js API follows layered Architecture to separately handle Request/Response, business logic ,database operations

The Typical flow of this Node js API is 

`Routes->Controller->Service->Repository->Database`
 
 ### The Reason Behind Choosing Layered Architecture:
- Instead of writing everything in controller. I write business logic in Service layer and Database operations in Repository layer so controller remains light and it only  handles HTTP Request & Response. 

- The Layered Architecture makes it easy to find bug or error and fix it and it makes it easy to manage and update code

### Folder Structure
- `src/routes/`:Defines API Endpoints
- `src/controller/`:Handles Request Response
- `src/service/`: Handles Business Logic Of This API
- `src/repository/`:Handles Database Level operation
- `src/schema/`:Define Mongodb Schema
- `src/utils/`: Defines All Custom error classes (like AppError bad Request,resourceNotFound etc ), Defines Centralized Response ,Defines Email sending functionality through Https via Brevo  
- `src/config/`: Configures Object like Cloudinary, RazorPay,Multer etc 
- `src/validator/`:Implement auth validators like isloggedin middleware, isAdmin  middleware  
## Key Engineering Highlights
- **Reusable Error Classes & Consistent API Responses**:Used custom error Classes like(App Error,badRequest Error) for throwing error instead of throwing random Errors And sending Consistent API Responses By Defining Success response ,Error Response in responses.js in utils folder and reusing that responses across all the file
- **Transactional Email Delivery Over HTTPS**:Switched from Nodemailer SMTP to Brevo`s Https using Node's built in fetch() to work reliably with render's free tier network constraints
- **Auth Flow**:Instead having one JWT Token for login we are sending two separate token An Access Token(short-lived-token) & Refresh Token so user does not require to login again and again
- **Auth Validations** :Implemented isloggedin middleware to make user session secure and added isAdmin middleware for authorization
- **Mongoose Schema Design**: Designed mongoose schemas for core ecommerce entities like(User,Product,Cart,Order)etc with order's and cart's documents referring user's document and cart's and order's documents are also referring product`s documents so we can maintain the integrity of data and applied constraints like unique ,required,trim,lowercase,default etc
- **Payment & Order Integration** Before verifying Actual Payment in our server we are verifying razorpay's cryptographic webhook signature so any one can not fake a payment for now we are just cancelling the order by marking it's order status to **CANCELLED** without updating razorpay fields in our database to maintain consistency with actual Razorpay Data because we are not firing razorpay Refund APIS on order cancellation (Note:Razorpay payments are done by using Payment Links APIs)
- **Image Upload** : Uploaded image to Cloudinary using Cloudinary+Multer
while creating or updating Product with images in database we have call the cloudinary uploader function asynchronously so js did not have to wait for images files to uploaded successfully on cloudinay and js create product in database and give response to the user while the image file is still processing by run time(Node.js) in background and if promise get rejected then we have proper error handling using .catch method
 (Note:we are uploading or updating image of product only. productImage field in mongoose Product schema is string and it can store only one image url in database 
) 
## Getting Started 
**Prerequisites**
- [Node.js](https://nodejs.org/) (v18 or higher required for using built in fetch())
- MongoDB (Local Instance or MongoDB Atlas)
- create free account on Razorpay,Cloudinary,Brevo (to test payments,image uploading,emails) 

1. **Clone git repository**
```bash
git clone https://github.com/Mayur1822/Food_comma_backend.git
```
2. **Install dependencies**
```bash
npm install
```
3. **Create .env file in root folder**(create it just after package.json)
```env
# Server
PORT=3000

# Database
MONGO_URI=your_mongodb_connection_string

# JWT Authentication
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
ACCESS_TOKEN_EXPIRE=15m
REFRESH_TOKEN_EXPIRE=7d

# Brevo (Transactional Email over HTTPS)
BREVO_URL=https://api.brevo.com/v3/smtp/email
BREVO_API_KEY=your_brevo_api_key
BREVO_USER=your_verified_sender_email

# Cloudinary (Media Uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Razorpay (Payments & Webhook Verification)
RAZOR_API_KEY=your_razorpay_key_id
RAZOR_API_SECRET=your_razorpay_key_secret
RAZOR_WEBHOOK_SECRET=your_razorpay_webhook_secret
   ```
4. **Run Server**
```bash
npm start
```



