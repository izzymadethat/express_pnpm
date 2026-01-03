import type { ValueOf } from "jet-validators/*";

const API_VERSION = "/api/v1";

const API_PATHS = {
	_: "/",
	HEALTHCHECK: "/healthcheck",
} as const;

const WEBHOOK_PATHS = {
	PAYMENT: "/webhooks/stripe",
} as const;

export type API_PATHS = ValueOf<typeof API_PATHS>;
export type WEBHOOK_PATHS = ValueOf<typeof WEBHOOK_PATHS>;

export { API_PATHS, WEBHOOK_PATHS, API_VERSION };
