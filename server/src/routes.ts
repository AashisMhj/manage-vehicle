import { Router } from "express";
import {
  getVehicles,
  createVehicle,
  deleteVehicle,
  updateVehicle,
  getVehicle,
  getVehicleTelemetry,
} from "./controller/vehicle";

const router = Router();

router.post("/vehicle", createVehicle);
router.get("/vehicles", getVehicles);
router.get("/vehicle/:id", getVehicle);
router.get("/vehicle/:id/telemetry", getVehicleTelemetry);
router.put("/vehicle/:id", updateVehicle);
router.delete("/vehicle/:id", deleteVehicle);

export default router;
