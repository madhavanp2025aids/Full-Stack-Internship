import jwt from 'jsonwebtoken';
import {configDotenv} from 'dotenv';

configDotenv();

const user={
    id:"12345",
    name:"Madhavan",
    email:"madhavan@gmail.com"
};

async function generateToken(user){
    const secretKey = process.env.JWT_SECRET_KEY || 'default_secret_key';
    const token = jwt.sign(user, secretKey, { expiresIn: '1h' });
    console.log('Generated JWT Token:', token);
    try{
        const decoded = jwt.verify(token, secretKey);
        console.log('Decoded Token:', decoded);
    }
    catch (error) {
        console.error('Error verifying token:', error);
    }
};

generateToken(user).catch((error) => {
    console.error('Error generating JWT token:', error);
});
