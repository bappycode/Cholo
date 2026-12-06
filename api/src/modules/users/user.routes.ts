import { Router } from "express";
import verifyAdmin from "../../../middleware/verifyAdmin.ts";
import { usersController } from "./user.controller.ts";

const usersRouter = Router();

// Only admins can see or change users.
usersRouter.use(verifyAdmin);

usersRouter.get("/", usersController.getAllUsers);
usersRouter.patch("/:id/role", usersController.changeUserRole);

export default usersRouter;
