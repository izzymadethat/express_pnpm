import type { NextFunction, Request, Response } from "express";
import { RouteError } from "../util/route-errors";

export function notFound(req: Request, _res: Response, next: NextFunction) {
	const error = new RouteError(404, `Route ${req.originalUrl} not found`);
	next(error);
}

export function errorHandler(
	err: RouteError,
	_req: Request,
	res: Response,
	_next: NextFunction,
) {
	const status = err.status || 500;
	const message = err.message || "Internal Server Error";
	res.status(status).json({ status, message });
}
