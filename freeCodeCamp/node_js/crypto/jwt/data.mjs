import jwt from 'jsonwebtoken';

const user = {
  userId: 123,
  username: 'john_doe',
  role: 'admin'
}; 
const secretKey = process.env.JWT_SECRET || 'your_secret_key';
const token = jwt.sign(user, secretKey, { expiresIn: '1h' });
console.log('Generated JWT:', token);
const decoded = jwt.verify(token, secretKey);
console.log('Decoded JWT:', decoded);
export { token, decoded, user };