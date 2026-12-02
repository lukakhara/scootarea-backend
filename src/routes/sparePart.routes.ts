import { Router } from "express";
import {
  createSparePartSchema,
  idParamSchema,
  localeQuerySchema,
  querySchema,
  updateSparePartSchema,
} from "../schemas/sparePart.schema";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "../middleware/validate.middleware";
import {
  addSparePartController,
  deleteSparePartController,
  getAllSpareParts,
  getSparePartByIdController,
  updateSparePartController,
} from "../controller/sparePart.controller";
import { requireAdmin } from "@/middleware/auth.middleware";

const router = Router();

router.get("/", validateQuery(querySchema), getAllSpareParts);
router.get(
  "/:id",
  validateParams(idParamSchema),
  validateQuery(localeQuerySchema),
  getSparePartByIdController,
);
router.post("/",requireAdmin, validateBody(createSparePartSchema), addSparePartController);
router.patch(
  "/:id",
  requireAdmin,
  validateParams(idParamSchema),
  validateBody(updateSparePartSchema),
  updateSparePartController,
);
router.delete("/:id",requireAdmin, validateParams(idParamSchema), deleteSparePartController);

export default router;