/* tt-html-bundle src-sha256=f4d4eb90d7d44c50cf646d0375c28f8cb45767b679c81655911db19a3f0b11b7 */
(() => {
  // themes/foundry/html/src/js/_tt/accordion-disclosure.js
  function mountAccordionDisclosure(root, options = {}) {
    if (!root)
      throw new Error("mountAccordionDisclosure: a root element is required");
    const { onToggle } = options;
    const trigger = root.querySelector('[data-part="accordion-disclosure-trigger"]');
    const region = root.querySelector('[data-part="accordion-disclosure-region"]');
    if (!trigger)
      throw new Error("mountAccordionDisclosure: no [data-part=…-trigger] inside the root");
    const native = root.tagName === "DETAILS";
    const read = () => native ? root.open : trigger.getAttribute("aria-expanded") === "true";
    function state(open) {
      root.setAttribute("data-state", open ? "open" : "closed");
    }
    function write(open) {
      if (native) {
        root.open = open;
        state(open);
        return;
      }
      trigger.setAttribute("aria-expanded", String(open));
      if (region)
        region.hidden = !open;
      state(open);
      onToggle?.(open);
    }
    const onNativeToggle = () => {
      state(root.open);
      onToggle?.(root.open);
    };
    const onClick = () => write(!read());
    const onKeyDown = (event) => {
      if (event.key !== "Escape" || !read())
        return;
      event.stopPropagation();
      write(false);
      if (trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
    if (native)
      root.addEventListener("toggle", onNativeToggle);
    else
      trigger.addEventListener("click", onClick);
    root.addEventListener("keydown", onKeyDown);
    state(read());
    return {
      setOpen(open) {
        if (open === read())
          return;
        write(open);
      },
      isOpen: read,
      destroy() {
        root.removeEventListener("keydown", onKeyDown);
        root.removeEventListener("toggle", onNativeToggle);
        trigger.removeEventListener("click", onClick);
      }
    };
  }

  // themes/foundry/html/src/js/_tt/focusables.js
  var FOCUSABLE_SELECTOR = [
    "a[href]:not([tabindex='-1'])",
    "button:not([disabled]):not([tabindex='-1'])",
    "input:not([disabled]):not([type='hidden']):not([tabindex='-1'])",
    "select:not([disabled]):not([tabindex='-1'])",
    "textarea:not([disabled]):not([tabindex='-1'])",
    "summary:not([tabindex='-1'])",
    "[tabindex]:not([tabindex='-1'])"
  ].join(",");
  function isFocusable(element) {
    return element.getClientRects().length > 0 || element === element.ownerDocument.activeElement;
  }
  function focusablesWithin(container) {
    if (!container)
      return [];
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isFocusable);
  }
  function focusInto(container, preferred) {
    if (preferred && container && !container.contains(preferred))
      return;
    const target = preferred ?? focusablesWithin(container)[0] ?? container;
    target?.focus({ preventScroll: true });
  }

  // themes/foundry/html/src/js/_tt/layer.js
  var stack = [];
  function top() {
    return stack[stack.length - 1];
  }
  function onDocumentKeyDown(event) {
    const entry = top();
    if (!entry)
      return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      entry.onEscape();
      return;
    }
    if (event.key !== "Tab" || !entry.trapFocus)
      return;
    const surface = entry.surface();
    if (!surface)
      return;
    const items = focusablesWithin(surface);
    if (items.length === 0) {
      event.preventDefault();
      surface.focus({ preventScroll: true });
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = surface.ownerDocument.activeElement;
    if (event.shiftKey && (active === first || active === surface)) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }
  function pushEntry(entry) {
    if (stack.length === 0) {
      document.addEventListener("keydown", onDocumentKeyDown, true);
    }
    let index = stack.length;
    while (index > 0 && stack[index - 1].rank > entry.rank)
      index -= 1;
    stack.splice(index, 0, entry);
    return () => {
      const at = stack.indexOf(entry);
      if (at >= 0)
        stack.splice(at, 1);
      if (stack.length === 0) {
        document.removeEventListener("keydown", onDocumentKeyDown, true);
      }
    };
  }
  function pressedWithin(entry, target) {
    if (!entry)
      return false;
    const at = stack.indexOf(entry);
    if (at < 0)
      return entry.surface()?.contains(target) === true;
    for (let index = at;index < stack.length; index += 1) {
      if (stack[index].surface()?.contains(target) === true)
        return true;
    }
    return false;
  }
  var lockDepth = 0;
  var restoreOverflow = "";
  var restorePadding = "";
  function lockScroll() {
    lockDepth += 1;
    if (lockDepth === 1) {
      const { body, documentElement } = document;
      restoreOverflow = body.style.overflow;
      restorePadding = body.style.paddingRight;
      const gutter = window.innerWidth - documentElement.clientWidth;
      body.style.overflow = "hidden";
      if (gutter > 0)
        body.style.paddingRight = `${gutter}px`;
    }
    return () => {
      lockDepth -= 1;
      if (lockDepth === 0) {
        document.body.style.overflow = restoreOverflow;
        document.body.style.paddingRight = restorePadding;
      }
    };
  }
  function resolve(value) {
    return typeof value === "function" ? value() : value ?? null;
  }
  function triggerList(value) {
    const resolved = resolve(value);
    if (!resolved)
      return [];
    return Array.isArray(resolved) ? resolved.filter(Boolean) : [resolved];
  }
  function mountLayer(surface, options = {}) {
    if (!surface)
      throw new Error("mountLayer: a surface element is required");
    const {
      onClose,
      modal = false,
      trapFocus = modal,
      closeOnOutside = !modal,
      closeOnTabOut = !trapFocus,
      initialFocus,
      trigger
    } = options;
    let open = false;
    let restore = null;
    let opener = null;
    let focusLeft = false;
    let entry = null;
    let pop = null;
    let unlock = null;
    let frame = 0;
    let tabbing = false;
    let settle = 0;
    function expanded(state) {
      for (const control of triggerList(trigger)) {
        if (control.hasAttribute("aria-expanded")) {
          control.setAttribute("aria-expanded", String(state));
        }
      }
    }
    function dismiss(reason) {
      if (!open)
        return;
      setOpen(false);
      onClose?.(reason);
    }
    const onKeyDown = (event) => {
      if (event.key !== "Tab" || event.ctrlKey || event.altKey || event.metaKey)
        return;
      tabbing = true;
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        tabbing = false;
      }, 0);
    };
    const onFocusOut = (event) => {
      const next = event.relatedTarget;
      if (next === null) {
        if (!tabbing)
          return;
      } else {
        if (pressedWithin(entry, next))
          return;
        if (triggerList(trigger).some((control) => control.contains(next)))
          return;
      }
      focusLeft = true;
      dismiss("tab-out");
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Node))
        return;
      if (pressedWithin(entry, target))
        return;
      if (triggerList(trigger).some((control) => control.contains(target)))
        return;
      dismiss("outside");
    };
    function setOpen(next, from) {
      if (next === open) {
        if (next && from)
          opener = from;
        return;
      }
      open = next;
      if (open) {
        opener = from ?? triggerList(trigger)[0] ?? null;
        restore = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        focusLeft = false;
        tabbing = false;
        entry = {
          rank: 1,
          trapFocus,
          surface: () => surface,
          onEscape: () => dismiss("escape")
        };
        pop = pushEntry(entry);
        expanded(true);
        if (modal)
          unlock = lockScroll();
        if (closeOnTabOut) {
          surface.addEventListener("keydown", onKeyDown);
          surface.addEventListener("focusout", onFocusOut);
        }
        if (closeOnOutside)
          document.addEventListener("pointerdown", onPointerDown, true);
        focusInto(surface, resolve(initialFocus));
        frame = requestAnimationFrame(() => {
          if (surface.contains(surface.ownerDocument.activeElement))
            return;
          focusInto(surface, resolve(initialFocus));
        });
        return;
      }
      cancelAnimationFrame(frame);
      tabbing = false;
      window.clearTimeout(settle);
      pop?.();
      pop = null;
      entry = null;
      unlock?.();
      unlock = null;
      surface.removeEventListener("keydown", onKeyDown);
      surface.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointerdown", onPointerDown, true);
      expanded(false);
      if (focusLeft)
        return;
      const back = opener ?? restore;
      if (back?.isConnected)
        back.focus({ preventScroll: true });
    }
    if (options.open)
      setOpen(true);
    return {
      setOpen,
      isOpen: () => open,
      destroy() {
        setOpen(false);
        window.clearTimeout(settle);
      }
    };
  }

  // themes/foundry/html/src/js/_tt/reduced-motion.js
  function prefersReducedMotion() {
    return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // themes/foundry/html/src/js/_tt/presence.js
  function mountPresence(element, options = {}) {
    if (!element)
      throw new Error("mountPresence: an element is required");
    const declared = element.getAttribute("data-close-ms");
    const parsed = declared === null ? 0 : Number(declared);
    const closeMs = options.closeMs ?? (Number.isFinite(parsed) ? parsed : 0);
    const { parts, mirror, onChange } = options;
    let timer = 0;
    let present = !element.hidden;
    let closing = false;
    const marks = () => [
      element,
      ...parts ? element.querySelectorAll(parts) : [],
      ...mirror ? [mirror] : []
    ];
    function state(value) {
      for (const node of marks()) {
        if (value === null)
          node.removeAttribute("data-state");
        else
          node.setAttribute("data-state", value);
      }
    }
    function finish() {
      element.hidden = true;
      element.inert = false;
      closing = false;
      present = false;
      state("closed");
      onChange?.(false);
    }
    state(present ? "open" : "closed");
    return {
      enter() {
        window.clearTimeout(timer);
        closing = false;
        state(null);
        element.inert = false;
        element.hidden = false;
        present = true;
        state("open");
        onChange?.(true);
      },
      exit() {
        if (!present || closing)
          return;
        if (closeMs <= 0 || prefersReducedMotion()) {
          finish();
          return;
        }
        closing = true;
        state("closing");
        element.inert = true;
        timer = window.setTimeout(finish, closeMs);
      },
      isPresent: () => present,
      isClosing: () => closing,
      destroy() {
        window.clearTimeout(timer);
      }
    };
  }

  // themes/foundry/html/src/js/_tt/dialog.js
  function dialogTriggers(surface) {
    const id = surface.id;
    if (!id)
      return [];
    const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(id) : id;
    return Array.from(surface.ownerDocument.querySelectorAll(`[aria-controls="${escaped}"]`));
  }
  function mountDialogLayer(root, options = {}) {
    if (!root)
      throw new Error("mountDialogLayer: a root element is required");
    const { part = "dialog", closeMs, modal = true, closeOnOutside, initialFocus, onOpen, onClose } = options;
    const surface = root.querySelector(`[data-part="${part}-surface"]`);
    if (!surface) {
      throw new Error(`mountDialogLayer: no [data-part="${part}-surface"] inside the root`);
    }
    const scrim = root.querySelector(`[data-part="${part}-scrim"]`);
    const triggers = options.trigger ?? dialogTriggers(surface);
    const presence = mountPresence(root, {
      closeMs,
      parts: `[data-part="${part}-scrim"],[data-part="${part}-surface"]`
    });
    const layer = mountLayer(surface, {
      modal,
      closeOnOutside,
      initialFocus,
      trigger: triggers,
      onClose: (reason) => {
        presence.exit();
        onClose?.(reason);
      }
    });
    function setOpen(next, from) {
      const opener = from instanceof Element ? from : undefined;
      if (next) {
        if (layer.isOpen()) {
          layer.setOpen(true, opener);
          return;
        }
        presence.enter();
        layer.setOpen(true, opener);
        onOpen?.();
        return;
      }
      if (!layer.isOpen())
        return;
      layer.setOpen(false);
      presence.exit();
      onClose?.(typeof from === "string" ? from : "api");
    }
    const openFromTrigger = (event) => setOpen(true, event.currentTarget);
    const bound = options.openOnTrigger === false ? [] : triggerElements(triggers);
    for (const trigger of bound)
      trigger.addEventListener("click", openFromTrigger);
    const dismissFromScrim = () => setOpen(false, "scrim");
    scrim?.addEventListener("click", dismissFromScrim);
    if (options.open)
      setOpen(true);
    return {
      setOpen,
      isOpen: layer.isOpen,
      surface,
      destroy() {
        for (const trigger of bound)
          trigger.removeEventListener("click", openFromTrigger);
        scrim?.removeEventListener("click", dismissFromScrim);
        layer.destroy();
        presence.destroy();
      }
    };
  }
  function mountDialog(root, options = {}) {
    return mountDialogLayer(root, { ...options, part: options.part ?? "dialog" });
  }
  function triggerElements(value) {
    const resolved = typeof value === "function" ? value() : value;
    if (!resolved)
      return [];
    return (Array.isArray(resolved) ? resolved : [resolved]).filter(Boolean);
  }

  // themes/foundry/html/src/js/main.js
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var toggleLabel = toggle?.querySelector("[data-theme-label]");
  function syncThemeControl() {
    if (!toggle)
      return;
    const dark = root.classList.contains("dark");
    toggle.setAttribute("aria-pressed", String(dark));
    if (toggleLabel)
      toggleLabel.textContent = dark ? "Light mode" : "Dark mode";
  }
  toggle?.addEventListener("click", () => {
    root.classList.toggle("dark");
    localStorage.setItem("foundry-theme", root.classList.contains("dark") ? "dark" : "light");
    syncThemeControl();
  });
  syncThemeControl();
  var form = document.querySelector("[data-enquiry-form]");
  var discardTrigger = document.querySelector("[data-enquiry-discard]");
  function syncDiscard() {
    if (!form || !discardTrigger)
      return;
    const filled = Array.from(form.elements).some((field) => typeof field.value === "string" && field.value.trim() !== "");
    discardTrigger.hidden = !filled;
  }
  form?.addEventListener("input", syncDiscard);
  syncDiscard();
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const required = [...form.querySelectorAll("[required]")];
    const invalid = required.find((field) => !field.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      invalid.focus();
      return;
    }
    const receipt = form.querySelector("[data-enquiry-receipt]");
    receipt.hidden = false;
    receipt.focus();
  });
  function discardEnquiry() {
    if (!form)
      return;
    form.reset();
    const receipt = form.querySelector("[data-enquiry-receipt]");
    if (receipt)
      receipt.hidden = true;
    syncDiscard();
    form.querySelector("input, textarea")?.focus();
  }
  for (const disclosure of document.querySelectorAll('[data-part="accordion-disclosure"]')) {
    mountAccordionDisclosure(disclosure);
  }
  for (const plate of document.querySelectorAll('[data-part="dialog"]')) {
    const layer = mountDialog(plate, {
      initialFocus: () => plate.querySelector("[data-dialog-keep]")
    });
    plate.querySelector("[data-dialog-close]")?.addEventListener("click", () => layer.setOpen(false));
    plate.querySelector("[data-dialog-keep]")?.addEventListener("click", () => layer.setOpen(false));
    plate.querySelector("[data-dialog-discard]")?.addEventListener("click", () => {
      layer.setOpen(false);
      discardEnquiry();
    });
  }
})();
