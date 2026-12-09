import type { Session } from "@factory-testbed/auth";
import type { Database } from "@factory-testbed/db";

export type Context = {
  session: Session | null;
  db: Database;
};
