// Only allow http(s) and relative URLs (blocks javascript: etc.)
const isSafeUrl = (value) => {
	if (typeof value !== 'string') return false;
	try {
		const url = new URL(value, window.location.origin);
		return url.protocol === 'http:' || url.protocol === 'https:';
	} catch {
		return false;
	}
};

const parseItems = (raw) => {
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter(
			(item) => typeof item?.title === 'string' && isSafeUrl(item?.url)
		);
	} catch {
		return [];
	}
};

class RecentSearchComponent extends HTMLElement {
	connectedCallback() {
		this.render();
		window.addEventListener('recent-search-change', this.onChange);
		window.addEventListener('storage', this.onChange);
	}

	disconnectedCallback() {
		window.removeEventListener('recent-search-change', this.onChange);
		window.removeEventListener('storage', this.onChange);
	}

	onChange = (event) => {
		const changedKey =
			event instanceof CustomEvent ? event.detail?.key : event.key;
		if (changedKey == null || changedKey === this.getAttribute('key')) {
			this.render();
		}
	};

	async render() {
		const key = this.getAttribute('key');
		const items = key ? parseItems(localStorage.getItem(key)) : [];

		if (items.length) {
			// Title is only added when there are items, so an empty state shows nothing
			const title = document.createElement('h2');
			title.setAttribute('data-recent-search-heading', '');
			title.textContent = 'Your recent searches';
			this.replaceChildren(title, this.buildSlider(items));
		} else {
			this.replaceChildren();
		}

		this.dataset.hasItems = String(items.length > 0);
	}

	buildSlider(items) {
		const slider = document.createElement('div');
		slider.setAttribute('data-recent-search-slider', '');

		items.forEach((item) => {
			const link = document.createElement('div');
			link.setAttribute('data-recent-search-item', '');
			// link.href = item.url;

			if (item.image && isSafeUrl(item.image)) {
				const img = document.createElement('img');
				img.src = item.image;
				img.alt = '';
				img.loading = 'lazy';
				link.append(img);
			} else {
				// Skeleton placeholder when there is no image
				const placeholder = document.createElement('div');
				placeholder.setAttribute('data-recent-search-image-placeholder', '');
				placeholder.setAttribute('aria-hidden', 'true');
				link.append(placeholder);
			}

			const details = document.createElement('div');
			details.setAttribute('data-recent-search-details', '');

			const addText = (attr, text) => {
				const el = document.createElement('span');
				el.setAttribute(attr, '');
				el.textContent = text;
				details.append(el);
			};

			addText('data-recent-search-title', item.title);
			if (typeof item.location === 'string' && item.location) {
				addText('data-recent-search-location', item.location);
			}
			if (typeof item.description === 'string' && item.description) {
				addText('data-recent-search-description', item.description);
			}
			if (typeof item.price === 'string' && item.price) {
				addText('data-recent-search-price', item.price);
			}

			// Styled as a button, but a <span>: the whole card is already a link,
			// and a <button> can't be nested inside an <a>
			const cta = document.createElement('span');
			cta.setAttribute('data-recent-search-cta', '');
			cta.textContent = 'See more';
			details.append(cta);

			link.append(details);

			slider.append(link);
		});

		return slider;
	}
}

if (!customElements.get('recent-search-component')) {
	customElements.define('recent-search-component', RecentSearchComponent);
}
