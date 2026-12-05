import { loginController, logoutController, sessionController } from "./auth.controller";

export const authLoginRoutes = {
  POST: loginController,
};

export const authSessionRoutes = {
  GET: sessionController,
  DELETE: logoutController,
};
