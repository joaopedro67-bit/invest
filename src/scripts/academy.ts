import { calculate } from "../lib/academy";
const root = document.querySelector<HTMLElement>(
  "main [data-lesson][data-total]",
)!;
const locale = document.documentElement.lang;
const t = (pt: string, en: string) => (locale.startsWith("en") ? en : pt);
const key = "sep:academy:v1:" + locale;
const total = Number(root.dataset.total);
const progress = root.querySelector("progress")!;
const id = root.dataset.lesson!;
const items = Array.from(
  root.querySelectorAll<HTMLAnchorElement>("[data-item]"),
);
const find = (s: string) => root.querySelector<HTMLElement>(s)!;
const unavailable = () => {
  find("[data-save]").textContent = t(
    "Não foi possível salvar neste navegador.",
    "Progress cannot be saved in this browser.",
  );
};
const read = (): Set<string> => {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(data))
      return new Set(data.filter((v) => typeof v === "string"));
  } catch {
    unavailable();
  }
  return new Set();
};
function refresh() {
  const done = read();
  const count = items.length
    ? items.filter((a) => done.has(a.dataset.item!)).length
    : Math.min(total, done.size);
  progress.value = count;
  find("[data-score]").textContent = count + " / " + total;
  if (id) {
    if (done.has(id))
      find("[data-score]").textContent +=
        " · " + t("Aula concluída", "Lesson complete");
    return;
  }
  const resume = root.querySelector<HTMLAnchorElement>("[data-resume]")!;
  const pending = items.find((a) => !done.has(a.dataset.item!));
  resume.hidden = !pending;
  if (pending) {
    resume.href = pending.href;
    resume.textContent =
      (count ? t("Continuar", "Continue") : t("Começar", "Start")) + " →";
  }
  items.forEach((a) => {
    a.querySelector("b")!.textContent = done.has(a.dataset.item!) ? "✓" : "→";
  });
  find(".diploma").hidden = count !== total;
}
refresh();
window.addEventListener("pageshow", refresh);
window.addEventListener("storage", refresh);
if (id) {
  const lab = find(".lab").dataset;
  const slider = root.querySelector("input")!;
  const bars = root.querySelectorAll<HTMLElement>(".bar i");
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const run = (y: number) => calculate(lab.operation!, Number(lab.fixed), y);
  const before = run(Number(lab.start));
  function update() {
    const now = run(slider.valueAsNumber);
    find("output").textContent = fmt.format(slider.valueAsNumber);
    find(".bar:last-of-type b").textContent = fmt.format(now);
    const max = Math.max(Math.abs(before), Math.abs(now), 1e-9);
    bars.forEach(
      (bar, i) =>
        (bar.style.width = (100 * Math.abs(i ? now : before)) / max + "%"),
    );
  }
  slider.addEventListener("input", update);
  find("[data-reset]").onclick = () => {
    slider.value = lab.start!;
    update();
  };
  update();
  const buttons = root.querySelectorAll<HTMLButtonElement>("[data-answer]");
  buttons.forEach(
    (btn) =>
      (btn.onclick = () => {
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", String(btn === b)),
        );
        const feedback = find("[data-feedback]");
        const ok = btn.dataset.answer === "yes";
        feedback.textContent =
          (ok
            ? t("Correto! ", "Correct! ")
            : t("Tente novamente. ", "Try again. ")) + feedback.dataset.why;
        if (ok) {
          try {
            localStorage.setItem(key, JSON.stringify([...read().add(id)]));
            refresh();
          } catch {
            unavailable();
          }
        }
      }),
  );
} else {
  const input = root.querySelector<HTMLInputElement>(".filters input")!;
  const select = root.querySelector("select")!;
  const normalize = (s: string) =>
    s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  function filter() {
    const terms = normalize(input.value).trim().split(/\s+/);
    items.forEach((a) => {
      const text = normalize(
        [
          a.textContent,
          a.dataset.terms,
          a.parentElement?.querySelector("h3")?.textContent,
        ].join(" "),
      );
      a.hidden = !terms.every((w) => text.includes(w));
    });
    root
      .querySelectorAll<HTMLElement>(".unit")
      .forEach(
        (unit) => (unit.hidden = !unit.querySelector("a:not([hidden])")),
      );
    root
      .querySelectorAll<HTMLElement>("[data-track]")
      .forEach(
        (track) =>
          (track.hidden =
            (!!select.value && select.value !== track.dataset.track) ||
            !track.querySelector(".unit:not([hidden])")),
      );
    find("[data-empty]").hidden = !!root.querySelector(
      "[data-track]:not([hidden])",
    );
  }
  input.oninput = select.onchange = filter;
  filter();
  const person = root.querySelector<HTMLInputElement>(".diploma input")!;
  person.oninput = () => (find("[data-person]").textContent = person.value);
  find("[data-print]").onclick = () => window.print();
}
