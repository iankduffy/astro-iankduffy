import type { APIRoute } from 'astro';

// TEMPORARY: demo endpoint that simulates a slow experimentation platform.
// Rendered on demand (a static build can't delay a response).
export const prerender = false;

// Change this to set the default artificial delay (ms).
const DEFAULT_DELAY_MS = 1000;
const MAX_DELAY_MS = 10_000;

const VARIANTS = ['control', 'variant-b'];

// Usage: /api/experiment?id=homepage-cta&delay=2000&variant=variant-b
export const GET: APIRoute = async ({ url }) => {
	const delayParam = url.searchParams.get('delay');
	const requestedDelay =
		delayParam === null ? DEFAULT_DELAY_MS : Number(delayParam);
	const delay = Number.isFinite(requestedDelay)
		? Math.min(Math.max(requestedDelay, 0), MAX_DELAY_MS)
		: DEFAULT_DELAY_MS;

	const requestedVariant = url.searchParams.get('variant');
	const variant =
		requestedVariant && VARIANTS.includes(requestedVariant)
			? requestedVariant
			: 'variant-b';

	await new Promise((resolve) => setTimeout(resolve, delay));

	return new Response(
		JSON.stringify({
			id: url.searchParams.get('id') ?? null,
			variant,
			delay,
		}),
		{
			headers: {
				'Content-Type': 'application/json',
				'Cache-Control': 'no-store',
			},
		},
	);
};
