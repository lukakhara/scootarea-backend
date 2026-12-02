import { Router } from "express";
import {
  accessoryQuerySchema,
  createAccessorySchema,
  idParamSchema,
  updateAccessorySchema,
} from "../schemas/accessory.schema";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "../middleware/validate.middleware";
import {
  getAllAccessories,
  getAccessoryById,
  addAccessoryController,
  deleteAccessoryController,
  updateAccessoryController,
} from "../controller/accessories.controller";
import { requireAdmin } from "@/middleware/auth.middleware";

const router = Router();

router.get("/", validateQuery(accessoryQuerySchema), getAllAccessories);
router.get("/:id", validateParams(idParamSchema), getAccessoryById);
router.post(
  "/",
  requireAdmin,
  validateBody(createAccessorySchema),
  addAccessoryController,
);
router.patch(
  "/:id",
  requireAdmin,
  validateParams(idParamSchema),
  validateBody(updateAccessorySchema),
  updateAccessoryController,
);
router.delete(
  "/:id",
  requireAdmin,
  validateParams(idParamSchema),
  deleteAccessoryController,
);

export default router;
