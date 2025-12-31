function applyGrid(columns) {
    const style = document.getElementById("yt-grid-style") || document.createElement("style");
    style.id = "yt-grid-style";
    style.innerHTML = `
        ytd-rich-grid-renderer {
            --ytd-rich-grid-items-per-row: ${columns} !important;
}

`;
document.head.appendChild(style);
}
chrome.storage.sync.get(["columns"], (data) => {
    const cols = data.columns || 3;
    applyGrid(cols)
});

const observer = new MutationObserver(() => {
    chrome.storage.sync.get(["columns"], (data) => {
        const cols = data.columns || 3;
        applyGrid(cols);
    });
});
observer.observer(document.body, { childList: true, subtree: true});
