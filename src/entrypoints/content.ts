export default defineContentScript({
  matches: ["*://*/*"],
  main(ctx) {
    browser.runtime.onMessage.addListener((message) => {
      if (message.type === "SCROLL_TO_FIELD") {
        let element = document.getElementById(message.id);
        element?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        element?.focus({ preventScroll: true });
      }
    });

    ctx.addEventListener(document, "input", (event: Event) => {
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      ) {
        browser.runtime.sendMessage({
          type: "FIELD_CHANGED",
          field: {
            id: target.id,
            value: target.value,
            url: window.location.href,
          },
        });
      }
    });

    ctx.addEventListener(document, "change", (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLSelectElement) {
        browser.runtime.sendMessage({
          type: "FIELD_CHANGED",
          field: {
            id: target.id,
            value: target.value,
            url: window.location.href,
          },
        });
      }

      // else if (
      //   target instanceof HTMLInputElement &&
      //   (target.type === 'checkbox' || target.type === 'radio')
      // ) {
      //   sendFieldUpdate(target.name || target.id || 'unnamed', target.checked);
      // }
    });
  },
});
