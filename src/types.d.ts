declare module 'react' {
	interface ButtonHTMLAttributes<T> extends React.HTMLAttributes<T> {
		popovertarget?: string;
		popovertargetaction?: string;
	}

	interface HTMLAttributes<T> extends HTMLAttributes<T> {
		popover?: 'manual' | 'auto' | 'none';
	}

	interface DialogHTMLAttributes<T> extends HTMLAttributes<T> {
		closedby?: string;
		commandfor?: string;
		command?: string;
	}
}

declare global {
	interface PerformanceLongAnimationFrameScriptTiming {
		invoker?: string;
		sourceURL?: string;
		sourceFunctionName?: string;
		sourceCharPosition?: number;
		sourceLine?: number;
		sourceColumn?: number;
		duration: number;
		startTime: number;
		executionStart: number;
		forcedStyleAndLayoutDuration: number;
		pauseDuration: number;
		windowAttribution: string;
	}

	interface PerformanceLongAnimationFrameTiming extends PerformanceEntry {
		readonly blockingDuration: number;
		readonly firstUIEventTimestamp: number;
		readonly renderStart: number;
		readonly scripts: PerformanceLongAnimationFrameScriptTiming[];
		readonly styleAndLayoutStart: number;
	}

	interface PerformanceEntryMap {
		'long-animation-frame': PerformanceLongAnimationFrameTiming;
	}

	namespace astroHTML.JSX {
		interface ScriptHTMLAttributes {
			blocking?: 'render' | (string & {});
		}
	}

	namespace JSX {
		interface IntrinsicElements {
			'custom-lightbox': any;
			'scroll-stuck': any;
		}
	}
}

export {};
