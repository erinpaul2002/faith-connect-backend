import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const PORT = process.env.PORT || 8000;

export const app: express.Application = express();

app.get('/',(req: express.Request, res: express.Response)=>{
    res.send('Hello World!');
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});