export function initializePlatformTabs() {
  document.querySelectorAll("[data-platform-tabs]").forEach((tabList) => {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

    const activateTab = (activeTab) => {
      tabs.forEach((tab) => {
        const selected = tab === activeTab;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.setAttribute("tabindex", selected ? "0" : "-1");

        const panelId = tab.getAttribute("aria-controls");
        if (panelId) {
          const panel = document.getElementById(panelId);
          if (panel) {
            panel.hidden = !selected;
            panel.removeAttribute("data-initially-hidden");
          }
        }
      });
    };

    // Panels are only hidden once the tabs work, so every gallery stays
    // reachable when scripts do not run.
    activateTab(tabs.find((tab) => tab.getAttribute("aria-selected") === "true") ?? tabs[0]);

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex;
        // In a right-to-left page the next tab is on the left.
        const rtl = document.documentElement.dir === "rtl";
        switch (rtl ? { ArrowRight: "ArrowLeft", ArrowLeft: "ArrowRight" }[event.key] ?? event.key : event.key) {
          case "ArrowRight":
            nextIndex = (index + 1) % tabs.length;
            break;
          case "ArrowLeft":
            nextIndex = (index - 1 + tabs.length) % tabs.length;
            break;
          case "Home":
            nextIndex = 0;
            break;
          case "End":
            nextIndex = tabs.length - 1;
            break;
          default:
            return;
        }

        event.preventDefault();
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      });
    });
  });
}
