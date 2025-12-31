
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const columns = parseInt(btn.dataset.cols);
        chrome.storage.sync.set({ columns: columns }, () => {
            console.log("Columns set to", columns);
        });

       
        chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
            chrome.scripting.executeScript({
                target: {tabId: tabs[0].id},
                func: (cols) => {
                    const style = document.getElementById("yt-grid-style") || document.createElement("style");
                    style.id = "yt-grid-style";
                    style.innerHTML = `
                        ytd-rich-grid-renderer {
                            --ytd-rich-grid-items-per-row: ${cols} !important;
                        }
                    `;
                    document.head.appendChild(style);
                },
                args: [columns]
            });
        });
    });
});
