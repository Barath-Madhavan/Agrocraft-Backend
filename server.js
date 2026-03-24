import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './config/db.js';
import colors from 'colors';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import supplierRoutes from './routes/supplierRoutes.js';
import consumerProductRoutes from './routes/consumerProductRoutes.js';
import getLendMachnines from './routes/productRoutes.js';
import getLendMachnineById from './routes/productRoutes.js';
import deleteLendMachnine from './routes/productRoutes.js';
import createLendMachine from './routes/productRoutes.js';
import updateLendMachine from './routes/productRoutes.js';
import productLendMachineRoutes from './routes/productLendMachineRoutes.js';
import path from 'path';
import User from './models/userModel.js';


// Construct the path to the uploads directory relative to the current working directory



import { fileURLToPath } from 'url';
import { dirname } from 'path';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

connectDB();

const app = express();

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

console.log(process.env.NODE_ENV);

app.use(express.json());

app.use('/api', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/supplier', supplierRoutes);
app.use('/api/consumer', consumerProductRoutes);
app.get('/lendMachines', getLendMachnines);
app.get('/lendMachines/:id', getLendMachnineById);
app.delete('/lendMachines/:id', deleteLendMachnine);
app.post('/lendMachines', createLendMachine);
app.put('/lendMachines/:id', updateLendMachine);



//id 
app.get('/:id', async (req, res) => {
  try {
    console.log('Received request with ID:', req.params.id);
    const user = await User.findById(req.params.id);
    if (!user) {
      console.log('User not found');
      res.status(404).send({ message: 'User not found' });
    } else {
      console.log('User found:', user);
      res.send(user);
    }
  } catch (err) {
    console.log('Error:', err);
    res.status(500).send({ message: 'Internal Server Error' });
  }
});






// PAYPAL
app.get('/api/config/paypal', (req, res) => res.send(process.env.PAYPAL_CLIENT_ID));

//const __dirname = dirname(fileURLToPath(import.meta.url));
//app.use('/uploads', express.static(`${__dirname}/uploads`));
// Construct the path to the uploads directory relative to the current working directory

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(`${__dirname}/frontend/build`));

 
  

  app.get('*', (req, res) =>
    res.sendFile(path.resolve(__dirname, 'frontend', 'build', 'index.html'))
  );
} else {
  app.get('/', (req, res) => {
    res.send('API is running');
  });
}
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})


const uploadsDir = path.join(process.cwd(), 'uploads');

// Serve the files in the uploads directory using express.static
app.use('/uploads', express.static('uploads'));


//app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(`Server running ${process.env.NODE_ENV} on port ${PORT}`.yellow.bold)
);
