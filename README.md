# Food Comma Backend API
 A Node js & Express js REST API for ecommerce/food-comma featuring JWT REFRESH Token Rotation,RazorPay Payment Integration & webhook verification,Cloudinary Media uploads,
 transactional Email through Https via Brevo

 **LIVE URL BASE API** [`https://food-comma-backend.onrender.com`](https://food-comma-backend.onrender.com)
 *(Note:Live API is hosted on render free instance so it will take 30 -50 sec to spin up for first request after inactivity )*
## Tech Stack
- **RunTime & FrameWork**:Node js,Express js
- **DataBase & ODM**:Mongodb,Mongoose 
- **Payment**:Razorpay Payment Integration & webhook verification
- **Media Uploads**:Cloudinary+Multer
- **Email & Delivery**:transactional Email through Https via Brevo
- **Auth & Validation**:JWT(Access+Refresh Token),custom validation

## Architecture
This Node js API follows layered Architecture to seperetly handle Request/Response, bussiness logic ,database operation

The Typical flow of this Node js API is

`Routes->Controller->Service->Repository->Database`
- `src/routes/`:Defines API Endpoints
- `src/controller/`:Handles Request Response
- `src/service/`: Handles Bussiness Logic Of This API
- `src/repository/`:Handles Database Level operation
- `src/schema/`:Define Mongodb Schema
- `src/utils/`: Defines All Custom error classes (like AppError bad Request,resourceNotFound etc ), Defines Centralized Response ,Defines Email sending functionality through Https via Brevo  
- `src/config/`: Configures Object like Cloudinary, RazorPay,Multer etc 
- `src/validators/`:Implement auth validators like isloggedin middleware, isAdmin  middleware  
## Key Engineering Highlights
- **Reusable Error Classess & Consistent API Responses**:Used custom error classes like(App Error,badRequest Error) for throwing error instead of throwing random Errors And sending Consistent API Responses By Defining Success response ,Error Response in responses.js in utils folder and reusing that responses acrosss all the file
- **Transactional Email Delivery Over Https**:Switched from Nodemailer SMTP to Brevo`s Https using Node's built in fetch() to work reliably with render's free tier network constrains
- **Auth flow**:Instead having one JWT Token for login we are sending two seperate token An Access Token(short-lived-token) & Refresh Token so user does not require to login again and again
- **Payment & Order Integration** Before verifying Actual Payment in our API we are verifying razorpay's cryptographic webhook signature so any one can not fake a payment for now we are just cancelling the order by marking its order status to **CANCELLED** without updating razorpay field`s in our database to maintain consitency with actual Razorpay Data because we are not firing razorpay APIS on
order cancellation

## Getting Started 
**Prerequisites**
- [Nodejs](https://nodejs.org/) (v18 or higher required for uysing built in fetch())
- Mongodb (Local Instance or Mongodb Atlas)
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



