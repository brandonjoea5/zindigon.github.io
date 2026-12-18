/* Early-access email signup -> Supabase table public.early_access (insert-only for anon). */
(function () {
  var URL = "https://kryfuceztfzccsidkzog.supabase.co/rest/v1/early_access";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtyeWZ1Y2V6dGZ6Y2NzaWRrem9nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwODY1MjIsImV4cCI6MjA5MzY2MjUyMn0.c_pmdXWHLQYh1dwkCwhqpW7lpgIzK13UUq2ZW53XhAs";
  function wire(formId, msgId) {
    var f = document.getElementById(formId), m = document.getElementById(msgId);
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = f.querySelector("input[type=email]"), btn = f.querySelector("button");
      var email = (input.value || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { m.className = "h-msg err"; m.textContent = "That email doesn't look right."; return; }
      btn.disabled = true; m.className = "h-msg"; m.textContent = "Adding you...";
      fetch(URL, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ email: email, source: location.pathname + "#" + formId }) })
        .then(function (r) {
          if (r.ok || r.status === 409) { m.className = "h-msg ok"; m.textContent = "You're on the list. You'll hear first."; input.value = "";
            if (window.gtag) gtag("event", "sign_up", { method: "early_access" }); }
          else throw new Error(r.status);
        })
        .catch(function () { m.className = "h-msg err"; m.textContent = "Something went wrong. Try again, or email contact@zindigon.com."; })
        .finally(function () { btn.disabled = false; });
    });
  }
  wire("earlyAccess", "earlyAccessMsg");
  wire("earlyAccess2", "earlyAccessMsg2");
})();
