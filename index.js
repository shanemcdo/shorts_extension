const els = {
	suggestion_checkbox: document.getElementById('suggestion-checkbox'),
	scrolling_checkbox: document.getElementById('scrolling-checkbox'),
	reset_mindless_scrolling: document.getElementById('reset-mindless-scrolling'),
};

(async () => {
	els.suggestion_checkbox.checked = await featureIsEnabled('suggestions');
	els.scrolling_checkbox.checked = await featureIsEnabled('scrolling');

	els.suggestion_checkbox.onchange = async (event) => {
		await featureSetEnabled('suggestions', event.target.checked);
	}

	els.scrolling_checkbox.onchange = async (event) => {
		await featureSetEnabled('scrolling', event.target.checked);
	}

	if(await hasMindlessScrollingBookmark()) {
		els.reset_mindless_scrolling.onclick = resetMindlessScrollingBookmark;
	} else {
		els.reset_mindless_scrolling.style.display = 'none';
	}
})();
