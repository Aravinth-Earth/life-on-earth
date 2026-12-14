/**
 * One guarded telemetry helper for the art piece.
 *
 * The collector (/e.js) is optional: it is absent in local development and in
 * offline shells. Every call below goes through this single guard so a missing
 * collector is a silent no-op, never a thrown error. No try/catch, no awaiting,
 * no storage: a failed emit must never change what the visitor sees or hears.
 */
(function () {
    'use strict';

    window.track = function track(name, value) {
        if (typeof window.insights !== 'function') return;
        if (value === undefined || value === null || value === '') {
            window.insights(name);
        } else {
            window.insights(name, value);
        }
    };
})();
