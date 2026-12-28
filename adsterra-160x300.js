/* Adsterra 160x300 banner loader. Loaded locally to comply with the site's CSP. */
(function () {
  'use strict';
  window.atOptions = {
    key: '89b44028339bf007b46322c536da0eff',
    format: 'iframe',
    height: 300,
    width: 160,
    params: {}
  };

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://bauval.org/22/89b44028339bf007b46322c536da0eff';
  document.currentScript.parentNode.appendChild(script);
}());
