import type { APIRoute } from 'astro';

// TEMPORARY: demo endpoint that serves public/recent-search.js after a network
// delay. A network delay leaves the main thread free, so a non-render-blocking
// page can paint before the script arrives. (A busy-wait in the script itself
// blocks painting on every page.)
export const prerender = false;

const DEFAULT_DELAY_MS = 1500;
const MAX_DELAY_MS = 10_000;

// Usage: /api/recent-search.js?delay=2000
export const GET: APIRoute = async ({ url }) => {
	const delayParam = url.searchParams.get('delay');
	const requestedDelay =
		delayParam === null ? DEFAULT_DELAY_MS : Number(delayParam);
	const delay = Number.isFinite(requestedDelay)
		? Math.min(Math.max(requestedDelay, 0), MAX_DELAY_MS)
		: DEFAULT_DELAY_MS;

	// Fixed path on our own origin, so this can't be used to proxy other URLs
	const scriptResponse = await fetch(new URL('/recent-search.js', url.origin));
	if (!scriptResponse.ok) {
		return new Response('// recent-search.js not found', {
			status: 502,
			headers: { 'Content-Type': 'text/javascript' },
		});
	}
	const source = await scriptResponse.text();

	await new Promise((resolve) => setTimeout(resolve, delay));

	return new Response(source, {
		headers: {
			'Content-Type': 'text/javascript; charset=utf-8',
			'Cache-Control': 'no-store',
		},
	});
};
