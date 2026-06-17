import config from '../config/index';
import userRoutes from './user';
import { Application } from 'express';

import {Router} from 'express';

const routes = (app: Application) => {

  const apiBasePath = config.api.prefix + '/' + config.api.version;

  const landing = Router().get('/', (req, res) => {
    res.json({ message: 'Hello You have reached us!' });
  });

  app.use(apiBasePath, landing);
  app.use(apiBasePath, userRoutes);
};

export default routes;