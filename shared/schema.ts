import { z } from "zod";

// This is a pure frontend app, so we don't need any backend database schemas.
// Exporting a dummy schema to satisfy any potential imports.
export const dummySchema = z.object({});
