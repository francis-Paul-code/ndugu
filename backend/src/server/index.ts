import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import routes from '../routes';
import rateLimit from 'express-rate-limit';
import config from '../config/index';
const http = require('http');
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";

export default async () => {
const server = express();
const app = http.createServer(server);

try{
    app.use(cors());
    app.use(bodyParser.json());
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    const limiter = rateLimit({
      windowMs: config.ratelimiter.window,
      max: 50,
    });

    app.use(limiter);

    routes(app);

    const port = process.env.PORT || 4000;
    app.listen(port, () => {
      console.log('now listening for requests on port ' + port);
    });
}

  catch(error:any) {
   console.error('[Server Error] ' + error)
  }
}