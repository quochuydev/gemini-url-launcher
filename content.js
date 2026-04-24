(() => {
  const params = new URLSearchParams(window.location.search);
  const prompt = params.get("q");
  if (!prompt) return;

  const INPUT_SELECTOR = 'div.ql-editor[contenteditable="true"], rich-textarea div[contenteditable="true"], div[contenteditable="true"][role="textbox"]';
  const TIMEOUT_MS = 15000;

  let submitted = false;

  const waitForInput = () =>
    new Promise((resolve, reject) => {
      const existing = document.querySelector(INPUT_SELECTOR);
      if (existing && isVisible(existing)) {
        resolve(existing);
        return;
      }

      const observer = new MutationObserver(() => {
        const el = document.querySelector(INPUT_SELECTOR);
        if (el && isVisible(el)) {
          observer.disconnect();
          clearTimeout(timer);
          resolve(el);
        }
      });

      observer.observe(document.body, { childList: true, subtree: true });

      const timer = setTimeout(() => {
        observer.disconnect();
        reject(new Error("Gemini input field not found in time."));
      }, TIMEOUT_MS);
    });

  const isVisible = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  const setPromptText = (el, text) => {
    el.focus();

    // Quill editors (Gemini uses Quill) expect a <p> wrapping the text.
    el.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = text;
    el.appendChild(p);

    el.dispatchEvent(new InputEvent("input", { bubbles: true, cancelable: true, inputType: "insertText", data: text }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const pressEnter = (el) => {
    const opts = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
    el.dispatchEvent(new KeyboardEvent("keydown", opts));
    el.dispatchEvent(new KeyboardEvent("keypress", opts));
    el.dispatchEvent(new KeyboardEvent("keyup", opts));
  };

  const clickSendButton = () => {
    const btn = document.querySelector('button[aria-label*="Send" i]:not([disabled]), button.send-button:not([disabled])');
    if (btn) {
      btn.click();
      return true;
    }
    return false;
  };

  const submit = (el) => {
    if (submitted) return;

    // Give Gemini's input bindings a tick to register the text before we fire Enter.
    setTimeout(() => {
      if (submitted) return;
      pressEnter(el);

      // Fallback: if Enter didn't dispatch, click the Send button once it's enabled.
      setTimeout(() => {
        if (submitted) return;
        if (clickSendButton()) submitted = true;
      }, 300);

      submitted = true;
    }, 150);
  };

  waitForInput()
    .then((el) => {
      setPromptText(el, prompt);
      submit(el);
    })
    .catch((err) => console.warn("[gemini-url-launcher]", err.message));
})();
