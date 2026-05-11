import { Router } from "express";
import { MatrixServices } from "../services/matrix.services.js";

const mathRoutes = Router();
const matrixServices = new MatrixServices();

mathRoutes.post("/stats", matrixServices.getStats);

export default mathRoutes;
