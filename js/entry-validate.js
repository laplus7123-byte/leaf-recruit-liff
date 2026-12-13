(function () {
  var form = document.getElementById("entryForm");
  if (!form) return;
  var err = document.getElementById("formError");

  form.addEventListener("submit", function (e) {
    var email = document.getElementById("email");
    var email2 = document.getElementById("email2");
    var agree = document.getElementById("agree");

    if (email && email2 && email.value.trim() !== email2.value.trim()) {
      e.preventDefault();
      if (err) {
        err.hidden = false;
        err.textContent = "メールアドレスが一致しません。";
      }
      email2.focus();
      return;
    }
    if (agree && !agree.checked) {
      e.preventDefault();
      if (err) {
        err.hidden = false;
        err.textContent = "個人情報の取り扱いへの同意が必要です。";
      }
      return;
    }
    if (err) err.hidden = true;
  });
})();
