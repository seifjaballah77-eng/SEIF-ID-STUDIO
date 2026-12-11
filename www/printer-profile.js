(()=>{'use strict';
const profile=Object.freeze({
  product:'SEIF ID STUDIO',
  printer:{manufacturer:'HiTi',model:'S420',supportedModels:['S420']},
  media:{id:'P-100',physicalWidthMm:101,physicalHeightMm:178,printableWidthMm:101,printableHeightMm:153},
  productionReady:false,
  productionLockReason:'Production output remains locked until the P-100 sheet position, non-printable/perforation zones, Windows S420 driver path and 1:1 calibration are verified.',
  acceptsPrinter(name){return /\\bhiti\\s*s[- ]?420\\b/i.test(String(name||''))||/^s420$/i.test(String(name||'').trim())}
});
Object.defineProperty(window,'SEIF_PRINTER_PROFILE',{value:profile,writable:false,configurable:false});
})();