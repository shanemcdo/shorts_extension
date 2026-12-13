async function featureIsEnabled(featureName) {
	return await chrome.runtime.sendMessage({
		type: 'isEnabled',
		featureName,
	});
}

async function featureSetEnabled(featureName, isEnabled) {
	return await chrome.runtime.sendMessage({
		type: 'setEnabled',
		featureName,
		isEnabled,
	});
}

async function resetMindlessScrollingBookmark() {
	await chrome.runtime.sendMessage({ type: 'resetMindlessScrolling'});
}

async function hasMindlessScrollingBookmark() {
	return await chrome.runtime.sendMessage({ type: 'hasMindlessScrolling'});
}

async function closeCurrentTab() {
	chrome.runtime.sendMessage({
		type: 'closeCurrentTab',
	});
}




