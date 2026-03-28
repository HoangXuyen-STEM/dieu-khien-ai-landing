// v1 scaffold: interaction hooks for tracking and accessible UX.
(function initLandingScaffold() {
	applyCtaDestinations();
	initSmoothScroll();
	initCtaTracking();
	initFaqAccordion();
})();

function applyCtaDestinations() {
	var CTA_DESTINATIONS = {
		primary: 'https://zalo.me/0938930631',
		secondary: 'https://m.me/'
	};

	var roleBasedLinks = document.querySelectorAll('[data-cta-role]');

	roleBasedLinks.forEach(function (link) {
		var role = link.getAttribute('data-cta-role');
		var destination = role ? CTA_DESTINATIONS[role] : null;

		if (destination) {
			link.setAttribute('href', destination);
		}
	});
}

function initSmoothScroll() {
	var anchorLinks = document.querySelectorAll('a[href^="#"]');

	anchorLinks.forEach(function (link) {
		link.addEventListener('click', function (event) {
			var targetId = link.getAttribute('href');

			if (!targetId || targetId === '#') {
				return;
			}

			var targetNode = document.querySelector(targetId);

			if (!targetNode) {
				return;
			}

			event.preventDefault();
			targetNode.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	});
}

function initCtaTracking() {
	var ctaLinks = document.querySelectorAll('[data-track]');

	ctaLinks.forEach(function (link) {
		link.addEventListener('click', function () {
			var trackingKey = link.getAttribute('data-track');
			// Placeholder event hook for future analytics integration.
			console.info('[tracking]', trackingKey || 'unknown-cta');
		});
	});
}

function initFaqAccordion() {
	var faqTriggers = document.querySelectorAll('[data-faq-trigger]');

	faqTriggers.forEach(function (trigger) {
		trigger.addEventListener('click', function () {
			var panelId = trigger.getAttribute('aria-controls');
			var panel = panelId ? document.getElementById(panelId) : null;

			if (!panel) {
				return;
			}

			var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
			trigger.setAttribute('aria-expanded', String(!isExpanded));
			panel.hidden = isExpanded;
		});
	});
}
