import "dotenv/config"; 
import express from 'express';
import bodyParser from 'body-parser';
import donorRoutes from './routes/donors.route';
import donationRoutes from './routes/donations.route';
// import requestRoutes from './routes/requests.route';


const app = express();
app.use(bodyParser.json());


app.use('/donors', donorRoutes);
app.use('/donations', donationRoutes);
// app.use('/requests', requestRoutes);


app.get('/', (req, res) => res.json({ ok: true }));


export default app;