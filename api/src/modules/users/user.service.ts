import { ObjectId, type Filter } from "mongodb";
import { DEFAULT_ROLE, USER_ROLES, isUserRole, usersCollection, type User, type UserRole } from "./user.model.ts";

interface UserQuery {
  role?: UserRole;
  search?: string;
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// A user with no role, or an old one, counts as a passenger.
const roleFilter = (role: UserRole): Filter<User> =>
  role === DEFAULT_ROLE
    ? { role: { $nin: USER_ROLES.filter((userRole) => userRole !== DEFAULT_ROLE) } }
    : { role };

const toUserResponse = (user: User) => ({
  id: user._id.toHexString(),
  name: user.name,
  email: user.email,
  role: isUserRole(user.role) ? user.role : DEFAULT_ROLE,
  createdAt: user.createdAt,
});

const getAllUsers = async ({ role, search }: UserQuery) => {
  const filters: Filter<User>[] = [];

  if (role) filters.push(roleFilter(role));
  if (search) {
    const pattern = new RegExp(escapeRegExp(search), "i");
    filters.push({ $or: [{ name: pattern }, { email: pattern }] });
  }

  const users = await usersCollection
    .find(filters.length ? { $and: filters } : {})
    .sort({ createdAt: -1 })
    .toArray();

  return users.map(toUserResponse);
};

const getRoleCounts = async () => {
  const [all, passengers, operators, admins] = await Promise.all([
    usersCollection.countDocuments(),
    usersCollection.countDocuments(roleFilter("PASSENGER")),
    usersCollection.countDocuments(roleFilter("OPERATOR")),
    usersCollection.countDocuments(roleFilter("ADMIN")),
  ]);

  return { ALL: all, PASSENGER: passengers, OPERATOR: operators, ADMIN: admins };
};

// Returns the updated user, or null when no user has this id.
const changeUserRole = async (id: string, role: UserRole) => {
  const user = await usersCollection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { role, updatedAt: new Date() } },
    { returnDocument: "after" },
  );

  return user ? toUserResponse(user) : null;
};

export const usersService = {
  getAllUsers,
  getRoleCounts,
  changeUserRole,
};
