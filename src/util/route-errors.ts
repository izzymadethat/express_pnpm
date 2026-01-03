import type { HTTPStatusCode } from "../constants/HTTP_STATUS_CODES";
import HTTP_STATUS_CODES from "../constants/HTTP_STATUS_CODES";

/**
 * Error with status code and message.
 */
export class RouteError extends Error {
	public status: HTTPStatusCode;
	public constructor(status: HTTPStatusCode, message: string) {
		super(message);
		this.status = status;
	}
}

/**
 * Handle validation errors.
 */
export class ValidationError extends RouteError {
	public static MESSAGE =
		"The parseObj() function discovered one or " + "more errors.";
	public constructor(errors: unknown[]) {
		const msg = JSON.stringify({
			message: ValidationError.MESSAGE,
			errors,
		});
		super(HTTP_STATUS_CODES.BadRequest, msg);
	}
}
