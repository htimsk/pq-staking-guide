// "Will I finish in time?" calculator on the plan page.
// Minutes per key. Keep these the same as the table in docs/post-quantum/plan.md.
(function () {
  const HARDWARE = [
    ["Graphics card or built-in graphics (GPU)", [
      ["NVIDIA RTX 4090", 5],
      ["NVIDIA RTX 5090", 6.5],
      ["NVIDIA DGX Spark", 17],
      ["NUC 14, Intel Arc graphics", 86],
      ["NUC 8, Intel Iris Plus 655 graphics", 1379],
      ["Laptop, Intel Iris Xe graphics", 273],
    ]],
    ["Processor only (CPU, all cores)", [
      ["2x AMD EPYC 7742 server, 128 cores", 32],
      ["AMD Ryzen 7 7700X", 102],
      ["Laptop, Intel Core i7-13700H", 384],
      ["NUC 14, Core Ultra 7 155H", 462],
      ["NUC 8, Core i5-8259U", 600],
    ]],
    ["Rough guesses, not measured (CPU)", [
      ["NUC 10, Core i7 with 6 cores", 480],
      ["NUC 7, Core i5 with 2 cores", 1200],
      ["Intel N100 mini PC", 1200],
      ["Raspberry Pi 5", 6336],
      ["Raspberry Pi 4", 14400],
    ]],
  ];
  const TARGET = new Date(2027, 0, 24, 23, 59); // January 24, 2027, local time
  const DAY = 86400000;

  const root = document.getElementById("pq-calculator");
  if (!root) return;

  const groups = HARDWARE.map(([label, items]) =>
    `<optgroup label="${label}">` + items.map(([n, m]) => `<option value="${m}">${n}</option>`).join("") + "</optgroup>").join("");
  root.innerHTML = `
    <label>My hardware<select id="pqc-hw">${groups}<option value="own">Not listed: I know my time per key</option></select></label>
    <label id="pqc-own" hidden>Hours per key<input id="pqc-hours" type="number" min="0.01" step="any" value="10"></label>
    <label>Number of keys<input id="pqc-keys" type="number" min="1" step="1" value="1"></label>
    <label>Start<input id="pqc-start" type="datetime-local"></label>
    <label class="pqc-check"><input id="pqc-twice" type="checkbox"> Build each key twice (<code>--build-twice</code>)</label>
    <div id="pqc-result" role="status"></div>`;

  const $ = (id) => document.getElementById(id);
  const now = new Date();
  $("pqc-start").value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

  function duration(min) {
    if (min < 60) return `${Math.ceil(min)} minutes`;
    if (min < 2880) return `${(min / 60).toFixed(1)} hours`;
    return `${(min / 1440).toFixed(1)} days`;
  }

  function update() {
    const own = $("pqc-hw").value === "own";
    $("pqc-own").hidden = !own;
    const perKey = own ? Number($("pqc-hours").value) * 60 : Number($("pqc-hw").value);
    const keys = Number($("pqc-keys").value);
    const start = new Date($("pqc-start").value);
    const out = $("pqc-result");
    const end = new Date(start.getTime() + perKey * keys * ($("pqc-twice").checked ? 2 : 1) * 60000);
    if (!(perKey > 0) || !Number.isInteger(keys) || keys < 1 || isNaN(end)) {
      out.className = "";
      out.textContent = "Enter a whole number of keys, 1 or more, and a start date.";
      return;
    }
    const spare = (TARGET - end) / DAY;
    const when = end.toLocaleString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
    let verdict;
    if (spare < 0) {
      out.className = "pqc-late";
      verdict = "This is after our January 24 target. Use faster hardware, share the keys between computers, or merge validators.";
    } else if (spare < 3) {
      out.className = "pqc-tight";
      verdict = "This is very close to our January 24 target. Start earlier or use faster hardware.";
    } else {
      out.className = "pqc-ok";
      verdict = `This is about ${Math.floor(spare)} days before our January 24 target.`;
    }
    out.innerHTML = `Time needed: <strong>about ${duration((end - start) / 60000)}</strong><br>Estimated finish: <strong>${when}</strong><br>${verdict}`;
  }
  root.addEventListener("input", update);
  update();
})();
