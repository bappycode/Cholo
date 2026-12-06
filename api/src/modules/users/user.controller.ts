import type { Request, Response } from "express";
import { ObjectId } from "mongodb";
import { isUserRole } from "./user.model.ts";
import { usersService } from "./user.service.ts";

const getAllUsers = async (req: Request, res: Response) => {
  const { role, q } = req.query;

  const [users, counts] = await Promise.all([
    usersService.getAllUsers({
      role: isUserRole(role) ? role : undefined,
      search: typeof q === "string" ? q.trim() : undefined,
    }),
    usersService.getRoleCounts(),
  ]);

  res.send({ users, counts });
};

const changeUserRole = async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  const { role } = req.body ?? {};

  if (!ObjectId.isValid(id)) {
    res.status(400).send({ error: "That user id is not valid." });
    return;
  }
  if (!isUserRole(role)) {
    res.status(400).send({ error: "That role does not exist." });
    return;
  }
  if (id === res.locals.adminId) {
    res.status(403).send({ error: "You cannot change your own role." });
    return;
  }

  const user = await usersService.changeUserRole(id, role);
  if (!user) {
    res.status(404).send({ error: "User not found." });
    return;
  }

  res.send({ user });
};

export const usersController = {
  getAllUsers,
  changeUserRole,
};
