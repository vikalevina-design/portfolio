/* Email Me — opens a pre-filled email template.
   Set RECIPIENT to Vika's address; left blank it opens a blank-to draft. */
(function () {
  'use strict';
  var RECIPIENT = 'levina.million@gmail.com';

  var subject = "Let's work together";
  var body = [
    "Hi Vika,",
    "",
    "I came across your portfolio and would love to talk about a project.",
    "",
    "A little about us:",
    "• Company / product —",
    "• What we're building —",
    "• Timeline & scope —",
    "",
    "Looking forward to connecting!",
    ""
  ].join("\n");

  var href = "mailto:" + encodeURIComponent(RECIPIENT) +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  document.querySelectorAll('#emailBtn, [data-email]').forEach(function (a) {
    a.setAttribute('href', href);
  });
})();
