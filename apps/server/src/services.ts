import { createAuth } from "@factory-testbed/auth";
import { createDb } from "@factory-testbed/db";

import { ENV } from "./env.server";

export const db = createDb(ENV);
export const auth = createAuth(ENV, db);
