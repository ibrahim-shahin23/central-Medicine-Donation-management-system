import { Request, Response, NextFunction } from "express";
import { ZodTypeAny } from "zod";
import ApiResponse from "../utils/ApiResponse";

export const validateRequest = (schema: ZodTypeAny) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      return res.status(422).json(ApiResponse.fail("Validation failed", errors));
    }

    req.body = result.data;
    next();
  };
};
