/* Early-access email signup -> Supabase table public.early_access (insert-only for anon). */
(function () {
  var URL = "https://yxpmrwmngikqukqylbyg.supabase.co/rest/v1/early_access";
  var KEY = "sb_publishable_RUJJEVw33FZc_pUkC4PgmA_k-XJKx32";
  var ML = "https://assets.mailerlite.com/jsonp/2876640/forms/207213144218535156/subscribe";
  function toMailerLite(email) {
    try {
      var fd = new FormData();
      fd.append("fields[email]", email); fd.append("ml-submit", "1"); fd.append("anticsrf", "true");
      fetch(ML, { method: "POST", mode: "no-cors", body: fd }).catch(function () {});
    } catch (e) {}
  }
  function wire(formId, msgId) {
    var f = document.getElementById(formId), m = document.getElementById(msgId);
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = f.querySelector("input[type=email]"), btn = f.querySelector("button");
      var email = (input.value || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { m.className = "h-msg err"; m.textContent = "That email doesn't look right."; return; }
      btn.disabled = true; m.className = "h-msg"; m.textContent = "Adding you...";
      fetch(URL, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ email: email, source: location.pathname + "#" + formId }) })
        .then(function (r) {
          if (r.ok || r.status === 409) { toMailerLite(email); m.className = "h-msg ok"; m.textContent = "Almost done: check your inbox and confirm your email."; input.value = "";
            if (window.gtag) gtag("event", "sign_up", { method: "early_access" }); }
          else return r.text().then(function (t) { throw new Error(r.status + " " + t.slice(0, 120)); });
        })
        .catch(function (err) { m.className = "h-msg err"; m.textContent = "Something went wrong. Try again, or email contact@zindigon.com."; console.warn("early access signup failed:", err && err.message); m.setAttribute("data-error", err && err.message || ""); m.title = err && err.message || ""; })
        .finally(function () { btn.disabled = false; });
    });
  }
  wire("earlyAccess", "earlyAccessMsg");
  wire("earlyAccess2", "earlyAccessMsg2");
})();
