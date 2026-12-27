/* © 2026 Red Record's — tous droits réservés — copie, modification et revente interdites */
function bsAddBeatMarkers(_0, _1) {
try {
var _2 = app.project.activeSequence;
if (!_2) return "ERR:no_sequence";
if (!_0) return "ERR:no_times";
var _3 = _1 ? _1 : "Beat";
var _4 = _0.split(",");
var _5 = _2.markers;
var _6 = 0;
for (var _7 = 0; _7 < _4.length; _7++) {
var _8 = parseFloat(_4[_7]);
if (isNaN(_8) || _8 < 0) continue;
var _9 = _5.createMarker(_8);
_9.name = _3 + " " + (_7 + 1);
_6++;
}
return "OK:" + _6;
} catch (_a) {
return "ERR:" + _a.toString();
}
}
function bsAddGridMarkers(_b, _c) {
try {
var _d = app.project.activeSequence;
if (!_d) return "ERR:no_sequence";
if (!_b) return "ERR:no_times";
var _e = parseInt(_c, 10);
if (isNaN(_e) || _e < 1) _e = 4;
var _f = _b.split(",");
var _g = _d.markers;
var _h = 0;
var _i = 1;
for (var _j = 0; _j < _f.length; _j++) {
var _k = parseFloat(_f[_j]);
if (isNaN(_k) || _k < 0) continue;
var _l = _g.createMarker(_k);
if ((_j % _e) === 0) {
_l.name = "Mesure " + _i;
try { _l.setColorByIndex(1); } catch (_m) {}
_i++;
} else {
_l.name = ".";
try { _l.setColorByIndex(7); } catch (_n) {}
}
_h++;
}
return "OK:" + _h;
} catch (_o) {
return "ERR:" + _o.toString();
}
}
function bsEstNotre(_p) { return /^(\.|(Mesure|Beat) \d+)$/.test(String(_p.name)); }
function bsClearMarkers() {
try {
var _q = app.project.activeSequence;
if (!_q) return "ERR:no_sequence";
var _r = _q.markers;
var _s = 0;
var _t = _r.getFirstMarker();
var _u = [], _v = 0;
while (_t) {
if (bsEstNotre(_t)) _u.push(_t); else _v++;
_t = _r.getNextMarker(_t);
}
for (var _w = 0; _w < _u.length; _w++) {
_r.deleteMarker(_u[_w]);
_s++;
}
return "OK:" + _s + "/" + _v;
} catch (_x) {
return "ERR:" + _x.toString();
}
}
function bsRetireGrille(_y, _z) {
try {
var _10 = app.project.activeSequence;
if (!_10) return "ERR:no_sequence";
var _11 = [], _12, _13;
for (_12 = _10.markers.getFirstMarker(); _12; _12 = _10.markers.getNextMarker(_12)) if (bsEstNotre(_12) && _12.start.seconds >= _y && _12.start.seconds <= _z) _11.push(_12);
for (_13 = 0; _13 < _11.length; _13++) _10.markers.deleteMarker(_11[_13]);
return "OK:" + _11.length;
} catch (_14) {
return "ERR:" + _14.toString();
}
}
function bsAddMarkersColored(_15, _16, _17) {
try {
var _18 = app.project.activeSequence;
if (!_18) return "ERR:no_sequence";
if (!_15) return "OK:0";
var _19 = parseInt(_16, 10);
if (isNaN(_19)) _19 = 1;
var _1a = _15.split(",");
var _1b = _18.markers;
var _1c = 0, _1d = Number(_18.timebase) / 254016000000, _1e = {};
for (var _1f = _1b.getFirstMarker(); _1f; _1f = _1b.getNextMarker(_1f)) if (bsEstNotre(_1f)) _1e[Math.round(_1f.start.seconds / _1d)] = 1;
for (var _1g = 0; _1g < _1a.length; _1g++) {
var _1h = parseFloat(_1a[_1g]);
if (isNaN(_1h) || _1h < 0 || _1e[Math.round(_1h / _1d)]) continue;
var _1i = _1b.createMarker(_1h);
if (_17 === ".") { _1i.name = "."; }
else { _1i.name = _17 + " " + (_1g + 1); }
try { _1i.setColorByIndex(_19); } catch (_1j) {}
_1c++;
}
return "OK:" + _1c;
} catch (_1k) {
return "ERR:" + _1k.toString();
}
}
function bsDiagTimeline() {
try {
var _1l = app.project.activeSequence;
if (!_1l) return "ERR:no_sequence";
var _1m = [];
_1m.push("Pistes: V=" + _1l.videoTracks.numTracks + " A=" + _1l.audioTracks.numTracks);
for (var _1n = 0; _1n < _1l.videoTracks.numTracks; _1n++) {
var _1o = _1l.videoTracks[_1n];
for (var _1p = 0; _1p < _1o.clips.numItems; _1p++) {
var _1q = _1o.clips[_1p];
var _1r = "?";
try { _1r = _1q.projectItem.getMarkers().numMarkers; } catch (_1t) { _1r = "non"; }
_1m.push("V" + (_1n + 1) + " [" + _1q.name + "] start="
+ (Math.round(_1q.start.seconds * 100) / 100) + "s in="
+ (Math.round(_1q.inPoint.seconds * 100) / 100) + "s marqueurs(master)=" + _1r);
}
}
var _1s = 0;
try { _1s = _1l.markers.numMarkers; } catch (_1u) {}
_1m.push("Marqueurs de sequence=" + _1s);
return "OK:" + _1m.join("  ||  ");
} catch (_1v) {
return "ERR:" + _1v.toString();
}
}
function bsGetPlayhead() {
try {
var _1w = app.project.activeSequence;
if (!_1w) return "ERR:no_sequence";
var _1x = _1w.getPlayerPosition();
return "OK:" + _1x.seconds;
} catch (_1y) {
return "ERR:" + _1y.toString();
}
}
function bsCollectMarkedClips() {
var _1z = [];
function _20(_21) {
if (!_21 || !_21.children) return;
for (var _22 = 0; _22 < _21.children.numItems; _22++) {
var _23 = _21.children[_22];
if (_23.type === 2) { _20(_23); continue; }
try {
if (_23.isSequence && _23.isSequence()) continue;
var _24 = _23.getMarkers();
if (_24 && _24.numMarkers > 0) {
var _25 = _24.getFirstMarker();
_1z.push({ item: _23, offset: _25.start.seconds, name: _23.name });
}
} catch (_26) {}
}
}
_20(app.project.rootItem);
return _1z;
}
function bsPreviewRushes(_27) {
try {
var _28 = parseFloat(_27);
if (isNaN(_28)) return "ERR:bad_anchor";
var _29 = bsCollectMarkedClips();
if (!_29.length) return "ERR:no_marked_clips";
var _2a = [];
for (var _2b = 0; _2b < _29.length; _2b++) {
var _2c = _28 - _29[_2b].offset;
if (_2c < 0) {
_2a.push(_29[_2b].name + " -> 0s (tete coupee de " + (Math.round(-_2c * 100) / 100) + "s)");
} else {
_2a.push(_29[_2b].name + " -> " + (Math.round(_2c * 100) / 100) + "s");
}
}
return "OK:" + _29.length + "::" + _2a.join("  |  ");
} catch (_2d) {
return "ERR:" + _2d.toString();
}
}
function bsSetClipIn(_2e, _2f) {
try { _2e.setInPoint(_2f, 4); return true; } catch (_2g) {}
try { _2e.setInPoint(_2f, 1); return true; } catch (_2h) {}
try { _2e.setInPoint(_2f); return true; } catch (_2i) {}
return false;
}
function bsPlaceRushesOnAnchor(_2j) {
try {
var _2k = parseFloat(_2j);
if (isNaN(_2k)) return "ERR:bad_anchor";
var _2l = app.project.activeSequence;
if (!_2l) return "ERR:no_sequence";
var _2m = bsCollectMarkedClips();
if (!_2m.length) return "ERR:no_marked_clips";
if (_2l.videoTracks.numTracks < _2m.length) {
app.enableQE();
var _2n = _2m.length - _2l.videoTracks.numTracks;
qe.project.getActiveSequence().addTracks(_2n, _2l.videoTracks.numTracks, 0, 0);
}
var _2o = 0;
for (var _2p = 0; _2p < _2m.length; _2p++) {
var _2q = _2k - _2m[_2p].offset;
var _2r = 0;
if (_2q < 0) { _2r = -_2q; _2q = 0; }
bsSetClipIn(_2m[_2p].item, _2r);
var _2s = _2l.videoTracks[_2p];
_2s.overwriteClip(_2m[_2p].item, _2q);
_2o++;
}
return "OK:" + _2o;
} catch (_2t) {
return "ERR:" + _2t.toString();
}
}
function bsPlanCalage(_2u, _2v) {
var _2w = _2u.getSelection(), _2x = Number(_2u.timebase) / 254016000000, _2y = bsCarteSons(_2u), _2z = [], _30 = {}, _31, _32, _33, _34;
if (!_2w || !_2w.length) return null;
function _35(_3h, _3i) {
var _3j = { nom: _3h.name, item: _3h, membres: [_3h].concat(_3i), etat: "sans", dep: 0 }, _3k = 1, _3l = null, _3m, _3n, _3o = null;
for (var _3p = 0; _3p < _3j.membres.length; _3p++) _30[_3j.membres[_3p].nodeId] = 1;
try { _3k = Math.abs(_3h.getSpeed()) || 1; } catch (_3r) {}
try { _3l = _3h.projectItem.getMarkers(); } catch (_3s) {}
_2z.push(_3j);
if (!_3l || !_3l.numMarkers) return;
_3j.marque = true;
try { if (_3h.isSpeedReversed()) { _3j.etat = "inverse"; return; } } catch (_3t) {}
var _3q = _3h.end.seconds - _3h.start.seconds;
for (_3m = _3l.getFirstMarker(); _3m; _3m = _3l.getNextMarker(_3m)) {
_3n = _3m.start.seconds / _3k - _3h.inPoint.seconds;
if (_3n >= -_2x / 2 && _3n < _3q && (_3o === null || _3n < _3o)) _3o = _3n;
}
if (_3o === null) return;
_3j.dep = Math.round((_2v - _3h.start.seconds - _3o) / _2x) * _2x;
_3j.debut = _3h.start.seconds + _3j.dep; _3j.etat = Math.abs(_3j.dep) < _2x / 2 ? "cale" : (_3j.debut < -_2x / 2 ? "rogne" : "ok");
}
for (_32 = 0; _32 < 2; _32++) for (_31 = 0; _31 < _2w.length; _31++) {
_33 = _2w[_31]; if (!_33 || _30[_33.nodeId] || (_32 === 0) !== (_33.mediaType === "Video")) continue;
try { if (rtEstRed(_33)) continue; } catch (_3u) {}
_34 = _32 ? [] : bsLies(_33, _2y); _35(_33, _34);
}
var _36 = [], _37 = {}, _38, _39, _3a = true, _3b, _3c, _3d;
for (_31 = 0; _31 < _2z.length; _31++) for (_32 = 0; _32 < _2z[_31].membres.length; _32++) _37[_2z[_31].membres[_32].nodeId] = _2z[_31];
for (_32 = 0; _32 < 2; _32++) { _3b = _32 ? _2u.audioTracks : _2u.videoTracks; for (_38 = 0; _38 < _3b.numTracks; _38++) { _34 = []; for (_31 = 0; _31 < _3b[_38].clips.numItems; _31++) { _39 = _3b[_38].clips[_31]; _34.push({ d: _39.start.seconds, f: _39.end.seconds, g: _37[_39.nodeId] || null }); } _36.push(_34); } }
function _3e(_3v) { return _3v && (_3v.etat === "ok" || _3v.etat === "rogne"); }
while (_3a) {
_3a = false;
for (_38 = 0; _38 < _36.length && !_3a; _38++) for (_31 = 0; _31 < _36[_38].length && !_3a; _31++) for (_3d = _31 + 1; _3d < _36[_38].length && !_3a; _3d++) {
_3b = _36[_38][_31]; _3c = _36[_38][_3d]; if (_3b.g && _3b.g === _3c.g) continue;
var _3f = _3e(_3b.g) ? _3b.g.dep : 0, _3g = _3e(_3c.g) ? _3c.g.dep : 0; if (!_3f && !_3g) continue;
if (Math.max(0, _3b.d + _3f) < _3c.f + _3g - _2x / 2 && Math.max(0, _3c.d + _3g) < _3b.f + _3f - _2x / 2) { (_3e(_3c.g) ? _3c.g : _3b.g).etat = "pris"; _3a = true; }
}
}
return { G: _2z, im: _2x };
}
var BS_RETOUR = null;
function bsPhoto(_3w) {
var _3x = [], _3y = [_3w.videoTracks, _3w.audioTracks], _3z, _40, _41, _42;
for (_3z = 0; _3z < 2; _3z++) for (_40 = 0; _40 < _3y[_3z].numTracks; _40++) for (_41 = 0; _41 < _3y[_3z][_40].clips.numItems; _41++) {
_42 = _3y[_3z][_40].clips[_41]; _3x.push({ c: _42, id: _3z + "/" + _40 + "/" + _42.nodeId, d: _42.start.seconds, f: _42.end.seconds, i: _42.inPoint.seconds });
}
return _3x;
}
function bsMemePhoto(_43, _44, _45) {
if (_43.length !== _44.length) return false;
var _46 = {}, _47, _48; for (_47 = 0; _47 < _44.length; _47++) _46[_44[_47].id] = _44[_47];
for (_47 = 0; _47 < _43.length; _47++) { _48 = _46[_43[_47].id]; if (!_48 || Math.abs(_48.d - _43[_47].d) > _45 || Math.abs(_48.f - _43[_47].f) > _45) return false; }
return true;
}
function bsGardeRetour(_49, _4a) { var _4b = bsPhoto(_49); if (!bsMemePhoto(_4a, _4b, 0.001)) BS_RETOUR = { seq: _49.sequenceID, avant: _4a, apres: _4b }; }
function bsRevenir() {
try {
var _4c = app.project.activeSequence, _4d = BS_RETOUR, _4e, _4f, _4g, _4h, _4i, _4j = 0, _4k = {}, _4l = [], _4m;
if (!_4d) return "ERR:retour_rien";
if (!_4c || _4c.sequenceID !== _4d.seq) return "ERR:retour_sequence";
_4i = Number(_4c.timebase) / 254016000000 / 2;
var _4n = bsPhoto(_4c); if (!bsMemePhoto(_4d.apres, _4n, _4i)) return "ERR:retour_change";
for (_4e = 0; _4e < _4d.avant.length; _4e++) _4k[_4d.avant[_4e].id] = _4d.avant[_4e];
for (_4e = 0; _4e < _4n.length; _4e++) { _4h = _4k[_4n[_4e].id]; if (!_4h) return "ERR:retour_change"; if (Math.abs(_4h.d - _4n[_4e].d) > _4i || Math.abs(_4h.f - _4n[_4e].f) > _4i) _4l.push({ c: _4n[_4e].c, y: _4h, dep: _4h.d - _4n[_4e].d, d: _4n[_4e].d }); }
_4l.sort(function (_4o, _4p) { if ((_4o.dep > 0) !== (_4p.dep > 0)) return _4o.dep > 0 ? -1 : 1; return _4o.dep > 0 ? _4p.d - _4o.d : _4o.d - _4p.d; });
for (_4e = 0; _4e < _4l.length; _4e++) {
_4h = _4l[_4e].y; _4f = _4l[_4e].c;
if (Math.abs(_4f.start.seconds - _4h.d) > _4i) _4f.move(_4h.d - _4f.start.seconds);
if (Math.abs(_4f.inPoint.seconds - _4h.i) > _4i) { _4g = new Time(); _4g.seconds = _4h.i; _4f.inPoint = _4g; }
if (Math.abs(_4f.end.seconds - _4h.f) > _4i) { _4g = new Time(); _4g.seconds = _4h.f; _4f.end = _4g; }
_4j++;
}
BS_RETOUR = null;
return bsMemePhoto(_4d.avant, bsPhoto(_4c), _4i) ? "OK:" + _4j : "ERR:retour_partiel";
} catch (_4q) { return "ERR:" + _4q.toString(); }
}
function bsCaleSelection(_4r, _4s) {
try {
var _4t = parseFloat(_4r), _4u = app.project.activeSequence, _4v, _4w, _4x, _4y, _4z, _50, _51, _52 = [], _53 = false;
if (isNaN(_4t)) return "ERR:bad_anchor";
if (!_4u) return "ERR:no_sequence";
var _54 = bsPlanCalage(_4u, _4t);
if (!_54) return "ERR:no_selection";
for (_4v = 0; _4v < _54.G.length; _4v++) if (_54.G[_4v].marque) _53 = true;
if (!_53) return "ERR:no_marked_selection";
var _55 = _4s ? bsPhoto(_4u) : null;
for (_4v = 0; _4v < _54.G.length; _4v++) {
_4x = _54.G[_4v];
if (_4s && (_4x.etat === "ok" || _4x.etat === "rogne")) {
var _56 = []; for (_4w = 0; _4w < _4x.membres.length; _4w++) _56.push([_4x.membres[_4w].start.seconds, _4x.membres[_4w].end.seconds]);
for (_4w = 0; _4w < _4x.membres.length; _4w++) {
_4y = _4x.membres[_4w]; _4z = _56[_4w][0]; _50 = _56[_4w][1];
if (_4z + _4x.dep >= -_54.im / 2) { if (Math.abs(_4y.start.seconds - _4z) < _54.im / 2) _4y.move(_4x.dep); continue; }
_51 = new Time(); _51.seconds = _4y.inPoint.seconds - (_4z + _4x.dep); _4y.inPoint = _51;
if (Math.abs(_4y.start.seconds) > _54.im / 2) _4y.move(-_4y.start.seconds);
_51 = new Time(); _51.seconds = _50 + _4x.dep; if (_4y.end.seconds > _51.seconds + _54.im / 2) _4y.end = _51;
}
}
_52.push(_4x.etat + "\t" + (Math.round(_4x.dep * 100) / 100) + "\t" + _4x.nom);
}
if (_4s) bsGardeRetour(_4u, _55);
return "OK:" + _52.join("\n");
} catch (_57) { return "ERR:" + _57.toString(); }
}
function bsSecToTC(_58, _59, _5a) {
var _5b = Math.round(_58 * _59);
if (_5a) {
var _5c = Math.round(_59) / 15, _5d = Math.round(_59) * 60 - _5c, _5e = _5d * 10 + _5c, _5f = Math.floor(_5b / _5e), _5g = _5b % _5e;
_5b += 9 * _5c * _5f + (_5g > _5c ? _5c * Math.floor((_5g - _5c) / _5d) : 0);
}
var _5h = _5b % Math.round(_59);
var _5i = Math.floor(_5b / Math.round(_59));
var _5j = _5i % 60;
var _5k = Math.floor(_5i / 60) % 60;
var _5l = Math.floor(_5i / 3600);
function _5m(_5n) { return (_5n < 10 ? "0" : "") + _5n; }
return _5m(_5l) + ":" + _5m(_5k) + ":" + _5m(_5j) + ":" + _5m(_5h);
}
function bsCutMeasures(_5o, _5p) {
try {
var _5q = app.project.activeSequence;
if (!_5q) return "ERR:no_sequence";
if (!_5o) return "ERR:no_times";
app.enableQE();
var _5r = qe.project.getActiveSequence();
if (!_5r) return "ERR:qe_no_sequence";
var _5s = _5q.getSettings();
var _5t = 254016000000 / _5s.videoFrameRate.ticks;
var _5u = _5o.split(",");
var _5v = _5r.numVideoTracks;
var _5w = _5r.numAudioTracks;
var _5x = 0, _5y = [];
for (var _5z = 0; _5z < _5q.videoTracks.numTracks; _5z++) {
_5y[_5z] = [];
for (var _60 = 0; _60 < _5q.videoTracks[_5z].clips.numItems; _60++) {
var _61 = _5q.videoTracks[_5z].clips[_60];
if (rtEstRed(_61)) _5y[_5z].push([_61.start.seconds, _61.end.seconds]);
}
}
function _62(_6a, _6b) {
var _6c = _5y[_6a] || [];
for (var _6d = 0; _6d < _6c.length; _6d++) if (_6b > _6c[_6d][0] && _6b < _6c[_6d][1]) return true;
return false;
}
for (var _63 = 0; _63 < _5u.length; _63++) {
var _64 = parseFloat(_5u[_63]);
if (isNaN(_64) || _64 < 0) continue;
var _65 = bsSecToTC(_64, _5t, _5q.videoDisplayFormat === 102 || _5q.videoDisplayFormat === 106);
for (var _66 = 0; _66 < _5v; _66++) {
var _67 = _5r.getVideoTrackAt(_66);
if (_67 && !_62(_66, _64)) _67.razor(_65);
}
if (_5p === "1" || _5p === true) {
for (var _68 = 0; _68 < _5w; _68++) {
var _69 = _5r.getAudioTrackAt(_68);
if (_69) _69.razor(_65);
}
}
_5x++;
}
if (_5p === "1" || _5p === true) try { bsRattache(_5q); } catch (_6e) {}
return "OK:" + _5x;
} catch (_6f) {
return "ERR:" + _6f.toString();
}
}
function bsDuplicateSequence() {
try {
var _6g = app.project.activeSequence;
if (!_6g) return "ERR:no_sequence";
var _6h = app.project.sequences, _6i = {}, _6j;
for (_6j = 0; _6j < _6h.numSequences; _6j++) _6i[_6h[_6j].sequenceID] = 1;
_6g.clone();
_6h = app.project.sequences;
var _6k = null;
for (_6j = 0; _6j < _6h.numSequences; _6j++) if (!_6i[_6h[_6j].sequenceID]) _6k = _6h[_6j];
if (_6k) {
app.project.openSequence(_6k.sequenceID);
return "OK:" + _6k.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_6l) {
return "ERR:" + _6l.toString();
}
}
function bsCutAtPlayhead(_6m) {
try {
var _6n = app.project.activeSequence;
if (!_6n) return "ERR:no_sequence";
var _6o = _6n.getPlayerPosition();
return bsCutMeasures("" + _6o.seconds, _6m);
} catch (_6p) {
return "ERR:" + _6p.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_6q) {
return "ERR:" + _6q.toString();
}
}
function bsPing() {
try {
var _6r = app.project.activeSequence;
if (!_6r) return "ERR:no_sequence";
return "OK:" + _6r.name;
} catch (_6s) {
return "ERR:" + _6s.toString();
}
}
function bsGapTargetTracks(_6t) {
var _6u = _6t.getSelection();
var _6v = {}, _6w = false;
if (_6u && _6u.length) {
for (var _6x = 0; _6x < _6u.length; _6x++) {
if (_6u[_6x] && _6u[_6x].nodeId != null) { _6v[_6u[_6x].nodeId] = true; _6w = true; }
}
}
var _6y = [];
function _6z(_70, _71) {
for (var _72 = 0; _72 < _70.numTracks; _72++) {
var _73 = _70[_72];
if (!_6w) { _6y.push({ track: _73, label: _71 + (_72 + 1) }); continue; }
for (var _74 = 0; _74 < _73.clips.numItems; _74++) {
if (_73.clips[_74] && _6v[_73.clips[_74].nodeId]) { _6y.push({ track: _73, label: _71 + (_72 + 1) }); break; }
}
}
}
_6z(_6t.videoTracks, "V");
_6z(_6t.audioTracks, "A");
return { tracks: _6y, hasSel: _6w };
}
function bsGapPlanForTrack(_75) {
var _76 = [];
for (var _77 = 0; _77 < _75.clips.numItems; _77++) {
var _78 = false; try { _78 = _75.clips[_77].isAdjustmentLayer(); } catch (_7h) {}
if (_75.clips[_77].name.indexOf("RED ") === 0) _78 = true;
if (!_78) _76.push(_75.clips[_77]);
}
_76.sort(function (_7i, _7j) { return _7i.start.seconds - _7j.start.seconds; });
var _79 = [], _7a = 0, _7b = 0, _7c = 0.0005;
if (_76.length < 2) return { gaps: 0, recovered: 0, plan: _79 };
var _7d = _76[0].end.seconds;
for (var _7e = 1; _7e < _76.length; _7e++) {
var _7f = _76[_7e];
var _7g = _7f.start.seconds - _7d;
if (_7g > _7c) { _7b += _7g; _7a++; }
if (_7b > _7c) _79.push({ item: _7f, shift: -_7b, d: _7f.start.seconds, f: _7f.end.seconds });
_7d = _7f.end.seconds;
}
return { gaps: _7a, recovered: _7b, plan: _79 };
}
function bsCle(_7k, _7l) { var _7m = ""; try { _7m = _7k.projectItem.nodeId; } catch (_7n) {} return _7m ? _7m + "|" + Math.round(_7k.start.seconds / _7l) + "|" + Math.round(_7k.end.seconds / _7l) : ""; }
function bsCarteSons(_7o) {
var _7p = {}, _7q = Number(_7o.timebase) / 254016000000;
for (var _7r = 0; _7r < _7o.audioTracks.numTracks; _7r++) for (var _7s = 0; _7s < _7o.audioTracks[_7r].clips.numItems; _7s++) {
var _7t = _7o.audioTracks[_7r].clips[_7s], _7u = bsCle(_7t, _7q); if (_7u) (_7p[_7u] = _7p[_7u] || []).push(_7t);
}
return { M: _7p, im: _7q };
}
function bsLies(_7v, _7w) {
var _7x = [], _7y = {}, _7z;
_7y[_7v.nodeId] = 1;
function _80(_83) { if (_83 && !_7y[_83.nodeId]) { _7y[_83.nodeId] = 1; _7x.push(_83); } }
try { var _81 = _7v.getLinkedItems(); for (_7z = 0; _81 && _7z < _81.numItems; _7z++) _80(_81[_7z]); } catch (_84) {}
var _82 = _7w.M[bsCle(_7v, _7w.im)] || []; for (_7z = 0; _7z < _82.length; _7z++) _80(_82[_7z]);
return _7x;
}
function bsRattache(_85) {
if (typeof _85.linkSelection !== "function") return 0;
var _86 = bsCarteSons(_85), _87 = 0, _88 = [], _89, _8a, _8b, _8c, _8d;
var _8e = []; for (_89 = 0; _89 < _85.videoTracks.numTracks; _89++) _8e.push(_85.videoTracks[_89]); for (_89 = 0; _89 < _85.audioTracks.numTracks; _89++) _8e.push(_85.audioTracks[_89]);
for (_89 = 0; _89 < _8e.length; _89++) { _8c = _8e[_89].clips; for (_8a = 0; _8a < _8c.numItems; _8a++) if (_8c[_8a].isSelected()) { _88.push(_8c[_8a]); _8c[_8a].setSelected(false, false); } }
for (_89 = 0; _89 < _85.videoTracks.numTracks; _89++) {
_8c = _85.videoTracks[_89].clips;
for (_8a = 0; _8a < _8c.numItems; _8a++) {
_8d = _8c[_8a]; var _8f = null; try { _8f = _8d.getLinkedItems(); } catch (_8h) {}
if (_8f && _8f.numItems > 1) continue;
var _8g = _86.M[bsCle(_8d, _86.im)]; if (!_8g) continue;
_8d.setSelected(true, false); for (_8b = 0; _8b < _8g.length; _8b++) _8g[_8b].setSelected(true, false);
_85.linkSelection(); _87++;
_8d.setSelected(false, false); for (_8b = 0; _8b < _8g.length; _8b++) _8g[_8b].setSelected(false, false);
}
}
for (_8a = 0; _8a < _88.length; _8a++) _88[_8a].setSelected(true, false);
return _87;
}
function bsGapPlans(_8i, _8j) {
var _8k = {}, _8l = [], _8m, _8n, _8o, _8p;
for (_8m = 0; _8m < _8i.tracks.length; _8m++) if (_8i.tracks[_8m].label.charAt(0) === "V") {
var _8q = _8i.tracks[_8m].track.clips;
for (_8n = 0; _8n < _8q.numItems; _8n++) { _8p = bsLies(_8q[_8n], _8j); for (_8o = 0; _8o < _8p.length; _8o++) _8k[_8p[_8o].nodeId] = 1; }
}
for (_8m = 0; _8m < _8i.tracks.length; _8m++) {
var _8r = _8i.tracks[_8m], _8s = false;
if (_8r.label.charAt(0) === "A") for (_8n = 0; _8n < _8r.track.clips.numItems && !_8s; _8n++) if (_8k[_8r.track.clips[_8n].nodeId]) _8s = true;
if (!_8s) _8l.push({ label: _8r.label, p: bsGapPlanForTrack(_8r.track) });
}
return _8l;
}
function bsPlanCommun(_8t) {
var _8u = Number(_8t.timebase) / 254016000000, _8v = bsCarteSons(_8t), _8w = [], _8x = [], _8y = {}, _8z = [], _90, _91, _92, _93, _94, _95, _96;
for (_90 = 0; _90 < _8t.videoTracks.numTracks; _90++) {
_94 = [];
for (_91 = 0; _91 < _8t.videoTracks[_90].clips.numItems; _91++) {
_93 = _8t.videoTracks[_90].clips[_91];
_95 = { item: _93, d: _93.start.seconds, f: _93.end.seconds, red: rtEstRed(_93), calque: _93.name.indexOf("RED ") === 0 };
try { if (_93.isAdjustmentLayer()) _95.calque = true; } catch (_9e) {}
_95.ref = _95.d; _94.push(_95);
if (!_95.calque && !_95.red) { _8w.push(_95); _96 = bsLies(_93, _8v); for (_92 = 0; _92 < _96.length; _92++) _8y[_96[_92].nodeId] = _95.d; }
}
_8x.push(_94);
}
_8w.sort(function (_9f, _9g) { return _9f.d - _9g.d; });
for (_90 = 0; _90 < _8x.length; _90++) for (_91 = 0; _91 < _8x[_90].length; _91++) if (_8x[_90][_91].red) {
_95 = _8x[_90][_91];
for (_92 = 0; _92 < _8w.length; _92++) if (_8w[_92].d >= _95.d - _8u / 2 && _8w[_92].d < Math.min(_95.f, _95.d + 12.5 * _8u)) { _95.ref = _8w[_92].d; break; }
}
for (_90 = 0; _90 < _8t.audioTracks.numTracks; _90++) {
_94 = [];
for (_91 = 0; _91 < _8t.audioTracks[_90].clips.numItems; _91++) {
_93 = _8t.audioTracks[_90].clips[_91]; _95 = { item: _93, d: _93.start.seconds, f: _93.end.seconds };
_95.ref = _8y[_93.nodeId] !== undefined ? _8y[_93.nodeId] : _95.d; _94.push(_95);
}
_8x.push(_94);
}
for (_90 = 0; _90 < _8x.length; _90++) _8x[_90].sort(function (_9h, _9i) { return _9h.d - _9i.d; });
var _97 = _8w.length ? _8w[0].f : 0;
for (_91 = 1; _91 < _8w.length; _91++) { if (_8w[_91].d - _97 > _8u / 2) _8z.push({ b: _8w[_91].d, a: _8w[_91].d - _97 }); _97 = Math.max(_97, _8w[_91].f); }
function _98(_9j) { var _9k = 0; for (var _9l = 0; _9l < _8z.length; _9l++) if (!_8z[_9l].non && _8z[_9l].b <= _9j + _8u / 2) _9k += _8z[_9l].a; return _9k; }
var _99 = 0, _9a, _9b;
for (_9a = 0; _9a < _8z.length; _9a++) _8z[_9a].non = true;
for (_9a = 0; _9a < _8z.length; _9a++) {
_8z[_9a].non = false; _9b = false;
for (_90 = 0; _90 < _8x.length && !_9b; _90++) for (_91 = 1; _91 < _8x[_90].length; _91++) if (_8x[_90][_91].d - _98(_8x[_90][_91].ref) < _8x[_90][_91 - 1].f - _98(_8x[_90][_91 - 1].ref) - _8u / 2) { _9b = true; break; }
if (_9b) { _8z[_9a].non = true; _99++; }
}
var _9c = 0, _9d = 0;
for (_9a = 0; _9a < _8z.length; _9a++) if (!_8z[_9a].non) { _9c++; _9d += _8z[_9a].a; }
return { P: _8x, n: _9c, s: _9d, laisses: _99, recul: _98, im: _8u };
}
function bsLaisses(_9m) { return _9m ? "  |  " + _9m + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _9n = app.project.activeSequence;
if (!_9n) return "ERR:no_sequence";
var _9o = bsGapTargetTracks(_9n);
if (!_9o.hasSel) {
var _9p = bsPlanCommun(_9n);
if (!_9p.n && !_9p.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _9p.n + " vide(s) sans image, " + (Math.round(_9p.s * 100) / 100) + "s a recuperer" + bsLaisses(_9p.laisses);
}
var _9q = [], _9r = 0;
var _9s = bsGapPlans(_9o, bsCarteSons(_9n));
for (var _9t = 0; _9t < _9s.length; _9t++) {
var _9u = _9s[_9t].p;
if (_9u.gaps > 0) {
_9r += _9u.gaps;
_9q.push(_9s[_9t].label + " : " + _9u.gaps + " vide(s), " + (Math.round(_9u.recovered * 100) / 100) + "s a recuperer");
}
}
if (_9r === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _9q.join("  |  ");
} catch (_9v) {
return "ERR:" + _9v.toString();
}
}
function bsCloseGaps() {
try {
var _9w = app.project.activeSequence;
if (!_9w) return "ERR:no_sequence";
var _9x = bsGapTargetTracks(_9w), _9y = bsPhoto(_9w);
if (!_9x.hasSel) {
var _9z = bsPlanCommun(_9w), _a0, _a1, _a2, _a3;
if (!_9z.n) return _9z.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_a0 = 0; _a0 < _9z.P.length; _a0++) for (_a1 = 0; _a1 < _9z.P[_a0].length; _a1++) {
_a2 = _9z.P[_a0][_a1]; _a3 = _9z.recul(_a2.ref);
if (_a3 && Math.abs(_a2.item.start.seconds - _a2.d) < _9z.im / 2) _a2.item.move(-_a3);
}
bsGardeRetour(_9w, _9y);
return "OK:" + _9z.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_9z.s * 100) / 100) + "s recuperes" + bsLaisses(_9z.laisses);
}
var _a4 = 0, _a5 = 0, _a6 = 0;
var _a7 = bsCarteSons(_9w), _a8 = bsGapPlans(_9x, _a7), _a9 = Number(_9w.timebase) / 254016000000, _aa, _ab, _ac, _ad = [], _ae = [];
for (_aa = 0; _aa < _a8.length; _aa++) if (_a8[_aa].label.charAt(0) === "V") _ae = _ae.concat(_a8[_aa].p.plan);
for (_aa = 0; _aa < _9w.videoTracks.numTracks; _aa++) for (_ab = 0; _ab < _9w.videoTracks[_aa].clips.numItems; _ab++) {
var _af = _9w.videoTracks[_aa].clips[_ab]; if (!rtEstRed(_af)) continue;
var _ag = _af.start.seconds, _a1 = _af.end.seconds, _ah = null, _ai = null;
for (_ac = 0; _ac < _ae.length; _ac++) {
if (_ae[_ac].d >= _ag - _a9 / 2 && _ae[_ac].d < Math.min(_a1, _ag + 12.5 * _a9) && (!_ah || _ae[_ac].d < _ah.d)) _ah = _ae[_ac];
if (_ae[_ac].d <= _ag && _ae[_ac].f > _ag) _ai = _ae[_ac];
}
_ah = _ah || _ai; if (_ah) _ad.push({ item: _af, y: _ag, shift: _ah.shift });
}
_ad.sort(function (_am, _an) { return _am.y - _an.y; });
for (_aa = 0; _aa < _a8.length; _aa++) if (_a8[_aa].label.charAt(0) === "V") for (_ab = 0; _ab < _a8[_aa].p.plan.length; _ab++) _a8[_aa].p.plan[_ab].sons = bsLies(_a8[_aa].p.plan[_ab].item, _a7);
for (_aa = 0; _aa < _a8.length; _aa++) {
var _aj = _a8[_aa].p;
if (_aj.gaps === 0) continue;
for (_ab = 0; _ab < _aj.plan.length; _ab++) {
var _ak = _aj.plan[_ab], _al = _ak.sons || [];
_ak.item.move(_ak.shift);
for (_ac = 0; _ac < _al.length; _ac++) if (Math.abs(_al[_ac].start.seconds - _ak.d) < _a9 / 2) _al[_ac].move(_ak.shift);
}
_a4 += _aj.gaps;
_a5 += _aj.recovered;
_a6++;
}
for (_aa = 0; _aa < _ad.length; _aa++) _ad[_aa].item.move(_ad[_aa].shift);
if (_a4 === 0) return "ERR:no_gaps";
bsGardeRetour(_9w, _9y);
return "OK:" + _a4 + " vide(s) ferme(s) sur " + _a6 + " piste(s), " + (Math.round(_a5 * 100) / 100) + "s recuperes";
} catch (_ao) {
return "ERR:" + _ao.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_ap) { return ""; }
})();
function bsTrouveCadences() {
var _aq = [];
if (BS_DIR) _aq.push(BS_DIR + "/cadences.txt");
try {
_aq.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_at) {}
_aq.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _ar = 0; _ar < _aq.length; _ar++) {
var _as = new File(_aq[_ar]);
if (_as.exists) return { file: _as, tries: _aq.join(" | ") };
}
return { file: null, tries: _aq.join(" | ") };
}
function bsLisCadences() {
var _au = bsTrouveCadences();
if (!_au.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _au.tries };
_au.file.encoding = "UTF-8";
_au.file.open("r");
var _av = _au.file.read();
_au.file.close();
var _aw = {}, _ax = 0, _ay = _av.split(/[\r\n]+/);
for (var _az = 0; _az < _ay.length; _az++) {
var _b0 = _ay[_az];
if (!_b0 || _b0.charAt(0) === "#") continue;
var _b1 = _b0.lastIndexOf("=");
if (_b1 < 1) continue;
_aw[_b0.substring(0, _b1).toUpperCase()] = _b0.substring(_b1 + 1);
_ax++;
}
if (_ax === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _aw, n: _ax, err: null };
}
function bsCadencesDiag() {
try {
var _b2 = bsTrouveCadences();
if (!_b2.file) return "OK:INTROUVABLE. Cherche dans : " + _b2.tries;
var _b3 = bsLisCadences();
return "OK:Trouve -> " + _b2.file.fsName + " (" + _b3.n + " rushs)";
} catch (_b4) {
return "ERR:" + _b4.toString();
}
}
function bsListeMedias() {
try {
var _b5 = app.project.activeSequence;
if (!_b5) return "ERR:no_sequence";
var _b6 = {}, _b7 = [];
for (var _b8 = 0; _b8 < _b5.videoTracks.numTracks; _b8++) {
var _b9 = _b5.videoTracks[_b8];
for (var _ba = 0; _ba < _b9.clips.numItems; _ba++) {
var _bb = "";
try { var _bc = _b9.clips[_ba].projectItem; if (_bc) _bb = String(_bc.getMediaPath()); } catch (_bd) {}
if (_bb && !_b6[_bb]) { _b6[_bb] = true; _b7.push(_bb); }
}
}
return "OK:" + _b7.join("\n");
} catch (_be) {
return "ERR:" + _be.toString();
}
}
function bsColorByCadence(_bf, _bg) {
try {
var _bh = bsLisCadences();
if (_bh.err) return _bh.err;
var _bi = _bh.table;
var _bj = parseInt(_bf, 10), _bk = parseInt(_bg, 10);
if (isNaN(_bj) || isNaN(_bk)) return "ERR:bad_color";
var _bl = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_bl = ProjectItemType.BIN;
}
var _bm = 0, _bn = 0, _bo = 0, _bp = 0;
function _bq(_bs) {
if (!_bs) return "";
var _bt = String(_bs).replace(/\\/g, "/");
_bt = _bt.substring(_bt.lastIndexOf("/") + 1);
var _bu = _bt.lastIndexOf(".");
if (_bu > 0) _bt = _bt.substring(0, _bu);
return _bt.toUpperCase();
}
function _br(_bv) {
var _bw = _bv.children;
for (var _bx = 0; _bx < _bw.numItems; _bx++) {
var _by = _bw[_bx];
if (_by.type === _bl) { _br(_by); continue; }
var _bz = _bi[_bq(_by.name)];
if (_bz === undefined) {
try { _bz = _bi[_bq(_by.getMediaPath())]; } catch (_c0) {}
}
if (_bz === undefined) { _bo++; continue; }
if (typeof _by.setColorLabel !== "function") { _bp++; continue; }
if (_bz === "50")      { _by.setColorLabel(_bj); _bm++; }
else if (_bz === "25") { _by.setColorLabel(_bk); _bn++; }
else                   { _bo++; }
}
}
_br(app.project.rootItem);
if (_bp > 0 && _bm + _bn === 0) return "ERR:no_setcolorlabel";
return "OK:" + _bm + "/" + _bn + "/" + _bo;
} catch (_c1) {
return "ERR:" + _c1.toString();
}
}
function bsMembres(_c2, _c3) {
var _c4 = [];
try {
var _c5 = _c2.reflect;
var _c6 = [_c5.properties, _c5.methods];
for (var _c7 = 0; _c7 < _c6.length; _c7++) {
var _c8 = _c6[_c7];
if (!_c8) continue;
for (var _c9 = 0; _c9 < _c8.length; _c9++) {
var _ca = String(_c8[_c9].name);
if (!_c3 || _c3.test(_ca)) _c4.push(_ca);
}
}
} catch (_cb) {}
return _c4;
}
function bsDiagLabelApi() {
try {
var _cc = app.project.activeSequence;
if (!_cc) return "ERR:no_sequence";
var _cd = null;
for (var _ce = 0; _ce < _cc.videoTracks.numTracks && !_cd; _ce++) {
var _cf = _cc.videoTracks[_ce];
if (_cf.clips.numItems > 0) _cd = _cf.clips[0];
}
if (!_cd) return "ERR:no_clip";
var _cg = [];
_cg.push("TrackItem « " + _cd.name + " » :");
_cg.push("  setColorLabel = " + (typeof _cd.setColorLabel)
+ " | getColorLabel = " + (typeof _cd.getColorLabel)
+ " | setSelected = " + (typeof _cd.setSelected));
var _ch = bsMembres(_cd, /color|label|etiquette/i);
_cg.push("  membres couleur/label : " + (_ch.length ? _ch.join(", ") : "aucun"));
var _ci = bsMembres(_cd, null);
_cg.push("  TOUS les membres (" + _ci.length + ") : " + (_ci.length ? _ci.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _cj = qe.project.getActiveSequence();
if (_cj) {
var _ck = null;
for (var _cl = 0; _cl < _cj.numVideoTracks && !_ck; _cl++) {
var _cm = _cj.getVideoTrackAt(_cl);
if (_cm && _cm.numItems > 0) {
for (var _cn = 0; _cn < _cm.numItems && !_ck; _cn++) {
var _co = _cm.getItemAt(_cn);
if (_co && String(_co.type) !== "Empty") _ck = _co;
}
}
}
if (_ck) {
_cg.push("QE item « " + _ck.name + " » (type " + _ck.type + ") :");
_cg.push("  setColorLabel = " + (typeof _ck.setColorLabel));
var _cp = bsMembres(_ck, /color|label|etiquette/i);
_cg.push("  membres couleur/label : " + (_cp.length ? _cp.join(", ") : "aucun"));
var _cq = bsMembres(_ck, null);
_cg.push("  TOUS les membres QE (" + _cq.length + ") : " + (_cq.length ? _cq.join(", ") : "reflexion indisponible"));
} else {
_cg.push("QE : aucun item trouve.");
}
} else {
_cg.push("QE : sequence inaccessible.");
}
} catch (_cr) {
_cg.push("QE : indisponible (" + _cr.toString() + ")");
}
return "OK:" + _cg.join("\n");
} catch (_cs) {
return "ERR:" + _cs.toString();
}
}
function bsColorTimeline(_ct, _cu) {
try {
var _cv = app.project.activeSequence;
if (!_cv) return "ERR:no_sequence";
var _cw = bsLisCadences();
if (_cw.err) return _cw.err;
var _cx = _cw.table;
var _cy = parseInt(_ct, 10), _cz = parseInt(_cu, 10);
if (isNaN(_cy) || isNaN(_cz)) return "ERR:bad_color";
function _d0(_dp) {
if (!_dp) return "";
var _dq = String(_dp).replace(/\\/g, "/");
_dq = _dq.substring(_dq.lastIndexOf("/") + 1);
var _dr = _dq.lastIndexOf(".");
if (_dr > 0) _dq = _dq.substring(0, _dr);
return _dq.toUpperCase();
}
function _d1(_ds) {
var _dt;
try {
var _du = _ds.projectItem;
if (_du) {
_dt = _cx[_d0(_du.name)];
if (_dt === undefined) {
try { _dt = _cx[_d0(_du.getMediaPath())]; } catch (_dv) {}
}
}
} catch (_dw) {}
if (_dt === undefined) _dt = _cx[_d0(_ds.name)];
return _dt;
}
var _d2 = 0, _d3 = 0, _d4 = 0, _d5 = "aucune";
var _d6 = false;
for (var _d7 = 0; _d7 < _cv.videoTracks.numTracks && !_d6; _d7++) {
var _d8 = _cv.videoTracks[_d7];
if (_d8.clips.numItems > 0 && typeof _d8.clips[0].setColorLabel === "function") _d6 = true;
}
if (_d6) {
_d5 = "TrackItem";
for (var _d9 = 0; _d9 < _cv.videoTracks.numTracks; _d9++) {
var _da = _cv.videoTracks[_d9];
for (var _db = 0; _db < _da.clips.numItems; _db++) {
var _dc = _da.clips[_db];
var _dd = _d1(_dc);
if (_dd === "50")      { _dc.setColorLabel(_cy); _d2++; }
else if (_dd === "25") { _dc.setColorLabel(_cz); _d3++; }
else                   { _d4++; }
}
}
return "OK:" + _d2 + "/" + _d3 + "/" + _d4 + "/" + _d5;
}
app.enableQE();
var _de = qe.project.getActiveSequence();
if (!_de) return "ERR:qe_no_sequence";
var _df = false;
for (var _dg = 0; _dg < _de.numVideoTracks && !_df; _dg++) {
var _dh = _de.getVideoTrackAt(_dg);
if (!_dh) continue;
for (var _di = 0; _di < _dh.numItems && !_df; _di++) {
var _dj = _dh.getItemAt(_di);
if (_dj && typeof _dj.setColorLabel === "function") _df = true;
}
}
if (!_df) return "ERR:no_timeline_label_api";
_d5 = "QE";
for (var _dk = 0; _dk < _de.numVideoTracks; _dk++) {
var _dl = _de.getVideoTrackAt(_dk);
if (!_dl) continue;
for (var _dm = 0; _dm < _dl.numItems; _dm++) {
var _dn = _dl.getItemAt(_dm);
if (!_dn || String(_dn.type) === "Empty") continue;
var _do = _cx[_d0(_dn.name)];
if (_do === "50")      { _dn.setColorLabel(_cy); _d2++; }
else if (_do === "25") { _dn.setColorLabel(_cz); _d3++; }
else                    { _d4++; }
}
}
return "OK:" + _d2 + "/" + _d3 + "/" + _d4 + "/" + _d5;
} catch (_dx) {
return "ERR:" + _dx.toString();
}
}
function bsSelectByCadence(_dy) {
try {
var _dz = app.project.activeSequence, _e0 = String(_dy) === "120", _e1 = 0, _e2 = 0, _e3 = 0, _e4, _e5, _e6, _e7, _e8 = [];
if (!_dz) return "ERR:no_sequence";
for (_e4 = 0; _e4 < _dz.videoTracks.numTracks; _e4++) for (_e5 = 0; _e5 < _dz.videoTracks[_e4].clips.numItems; _e5++) _e8.push(_dz.videoTracks[_e4].clips[_e5]);
if (!_e8.length) return "ERR:no_clip";
if (typeof _e8[0].setSelected !== "function") return "ERR:no_setselected";
for (_e5 = 0; _e5 < _e8.length; _e5++) _e8[_e5].setSelected(false, false);
for (_e5 = 0; _e5 < _e8.length; _e5++) {
_e6 = _e8[_e5]; _e7 = bsCadence(_e6); if (!_e7) continue;
if (!_e7.ips && !_e7.ralenti) { _e3++; continue; }
if (_e0 ? _e7.ralenti : (!_e7.ralenti && Math.abs(_e7.ips - _dy) < 0.02)) { _e6.setSelected(true, true); _e1++; }
else if (!_e0 && _e7.ralenti && Math.abs(_e7.ips - _dy) < 0.02) _e2++;
}
if (_e1 === 0 && !_e2) return _e0 ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _e1 + "/" + _e2 + "/" + _e3;
} catch (_e9) {
return "ERR:" + _e9.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_ea) {
if (BS_ENTETES[_ea] !== undefined) return BS_ENTETES[_ea];
var _eb = new File(_ea), _ec = null, _ed = null;
if (!/\.(mp4|mov|m4v)$/i.test(_ea) || !_eb.exists) return null;
function _ee(_eg, _eh) { return _eg.charCodeAt(_eh) * 16777216 + _eg.charCodeAt(_eh + 1) * 65536 + _eg.charCodeAt(_eh + 2) * 256 + _eg.charCodeAt(_eh + 3); }
function _ef(_ei, _ej, _ek) {
var _el = _ei, _em = 0, _en, _eo, _ep, _eq, _er, _es, _et, _eu, _ev;
while (_el + 8 <= _ej && _em++ < 400 && !_ec) {
_eb.seek(_el, 0); _en = _eb.read(16); if (_en.length < 8) return;
_eo = _ee(_en, 0); _ep = _en.substr(4, 4); _eq = 8;
if (_eo === 1) { _eo = _ee(_en, 8) * 4294967296 + _ee(_en, 12); _eq = 16; }
if (_eo === 0) _eo = _ej - _el;
if (_eo < _eq) return;
if (_ep === "trak") _ed = {};
if (_ep === "moov" || _ep === "trak" || _ep === "mdia" || _ep === "minf" || _ep === "stbl") {
_ef(_el + _eq, _el + _eo, _ek + 1);
if (_ep === "trak" && _ed.video && _ed.ips) { _ec = { ips: _ed.ips, l: _ed.l, h: _ed.h }; return; }
if (_ep === "moov") return;
} else if (_ed && (_ep === "tkhd" || _ep === "mdhd" || _ep === "hdlr" || _ep === "stts")) {
_eb.seek(_el + _eq, 0); _er = _eb.read(Math.min(_eo - _eq, _ep === "stts" ? 80008 : 120));
if (_ep === "tkhd") { _es = _er.charCodeAt(0) === 1 ? 88 : 76; _ed.l = _ee(_er, _es) / 65536; _ed.h = _ee(_er, _es + 4) / 65536; }
if (_ep === "mdhd") _ed.base = _ee(_er, _er.charCodeAt(0) === 1 ? 20 : 12);
if (_ep === "hdlr" && _er.substr(8, 4) === "vide") _ed.video = true;
if (_ep === "stts") { _eu = 0; _ev = 0; _et = Math.min(_ee(_er, 4), 10000); for (_es = 0; _es < _et && 16 + _es * 8 <= _er.length; _es++) { _eu += _ee(_er, 8 + _es * 8); _ev += _ee(_er, 8 + _es * 8) * _ee(_er, 12 + _es * 8); } if (_ev) _ed.ips = Math.round(_eu * _ed.base / _ev * 100) / 100; }
}
_el += _eo;
}
}
try { _eb.encoding = "BINARY"; if (_eb.open("r")) { _ef(0, 1e15, 0); _eb.close(); } } catch (_ew) { try { _eb.close(); } catch (_ex) {} }
if (_ec) BS_ENTETES[_ea] = _ec;
return _ec;
}
function bsCadence(_ey) {
var _ez = null, _f0 = "", _f1 = null, _f2 = 0, _f3, _f4, _f5;
try { _ez = _ey.projectItem; _f0 = String(_ez.getMediaPath()); } catch (_f6) {}
if (!_ez || !_f0 || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_f0) || /^(RED |3D \u00b7)/.test(_ey.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_f0)) return null;
_f1 = bsEntete(_f0);
if (_f1) return { ips: _f1.ips, ralenti: /\.mp4$/i.test(_f0) && Math.min(_f1.l, _f1.h) === 1080 };
_f4 = _f0.replace(/\\/g, "/"); _f4 = _f4.substring(_f4.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _f5 = bsLisCadences(); if (_f5.table && _f5.table[_f4]) _f2 = parseFloat(_f5.table[_f4]); } catch (_f7) {}
if (!_f2) try { _f3 = _ez.getFootageInterpretation(); _f2 = Math.round(_f3.frameRate * 100) / 100; } catch (_f8) {}
return { ips: _f2, ralenti: false };
}
function bsCompteCadences() {
try {
var _f9 = app.project.activeSequence, _fa = {}, _fb = [], _fc, _fd, _fe, _ff; if (!_f9) return "ERR:no_sequence";
for (_fc = 0; _fc < _f9.videoTracks.numTracks; _fc++) for (_fd = 0; _fd < _f9.videoTracks[_fc].clips.numItems; _fd++) { _fe = bsCadence(_f9.videoTracks[_fc].clips[_fd]); if (!_fe) continue; _ff = _fe.ralenti ? "R" : String(_fe.ips); _fa[_ff] = (_fa[_ff] || 0) + 1; }
for (_ff in _fa) if (_fa.hasOwnProperty(_ff)) _fb.push(_ff + "=" + _fa[_ff]);
return _fb.length ? "OK:" + _fb.join("|") : "ERR:no_clip";
} catch (_fg) { return "ERR:" + _fg.toString(); }
}
function bsColorPreview() {
try {
var _fh = bsLisCadences();
if (_fh.err) return _fh.err;
var _fi = _fh.table, _fj = _fh.n;
var _fk = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_fk = ProjectItemType.BIN;
}
var _fl = 0, _fm = 0, _fn = 0;
function _fo(_fq) {
if (!_fq) return "";
var _fr = String(_fq).replace(/\\/g, "/");
_fr = _fr.substring(_fr.lastIndexOf("/") + 1);
var _fs = _fr.lastIndexOf(".");
if (_fs > 0) _fr = _fr.substring(0, _fs);
return _fr.toUpperCase();
}
function _fp(_ft) {
var _fu = _ft.children;
for (var _fv = 0; _fv < _fu.numItems; _fv++) {
var _fw = _fu[_fv];
if (_fw.type === _fk) { _fp(_fw); continue; }
var _fx = _fi[_fo(_fw.name)];
if (_fx === undefined) {
try { _fx = _fi[_fo(_fw.getMediaPath())]; } catch (_fy) {}
}
if (_fx === "50")      _fl++;
else if (_fx === "25") _fm++;
else                   _fn++;
}
}
_fp(app.project.rootItem);
return "OK:" + _fl + "/" + _fm + "/" + _fn + "/" + _fj;
} catch (_fz) {
return "ERR:" + _fz.toString();
}
}
var RT_FX = {
extension: ["AE.Impact_Grow_FX", ["Extension", "Grow"]], onde: ["AE.ADBE Wave Warp", ["Onde progressive", "Wave Warp"]],
sphere: ["AE.ADBE Spherize", ["Sphérisation", "Spherize"]], transfo: ["AE.ADBE Geometry", ["Transformation", "Transform"]],
dir: ["AE.ADBE Motion Blur", ["Flou directionnel (hérité)", "Directional Blur (Legacy)"]], flou: ["AE.ADBE Fast Blur", ["Flou accéléré", "Fast Blur"]],
niveaux: ["PR.ADBE Levels", ["Niveaux", "Levels"]], teinte: ["AE.ADBE Tint", ["Teinte", "Tint"]], inversion: ["AE.ADBE Invert", ["Inversion", "Invert"]],
ombre: ["AE.ADBE Drop Shadow", ["Ombre portée", "Drop Shadow"]],
tourbillon: ["AE.ADBE Twirl", ["Tourbillon (hérité)", "Twirl (Legacy)", "Tourbillon", "Twirl"]], rvb: ["AE.Impact_RGB_Split_FX", ["Fractionnement\u00a0RVB", "Fractionnement RVB", "RGB Split"]]
};
var RT_TICKS = 254016000000, RT_DOSSIER = "RED Transitions";
function rtJson(_g0) {
if (_g0 === null || _g0 === undefined) return "null";
if (typeof _g0 === "number") return isFinite(_g0) ? String(_g0) : "null";
if (typeof _g0 === "boolean") return _g0 ? "true" : "false";
if (_g0 instanceof Array) { var _g1 = []; for (var _g2 = 0; _g2 < _g0.length; _g2++) _g1.push(rtJson(_g0[_g2])); return "[" + _g1.join(",") + "]"; }
if (typeof _g0 === "object") { var _g3 = []; for (var _g4 in _g0) if (_g0.hasOwnProperty(_g4)) _g3.push('"' + _g4 + '":' + rtJson(_g0[_g4])); return "{" + _g3.join(",") + "}"; }
return '"' + String(_g0).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_g5) { return _g5.name.indexOf("RED ") === 0 && _g5.isAdjustmentLayer(); }
function rtFins() {
var _g6 = app.project.activeSequence, _g7 = [], _g8, _g9, _ga, _gb; if (!_g6) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_g8 = 0; _g8 < _g6.videoTracks.numTracks; _g8++) for (_g9 = 0; _g9 < _g6.videoTracks[_g8].clips.numItems; _g9++) { _ga = _g6.videoTracks[_g8].clips[_g9]; if (!rtEstRed(_ga)) continue; _gb = _ga.components[0].properties[0]; _g7.push({ p: _g8, s: String(_ga.start.ticks), nom: _ga.name, deja: _gb.isTimeVarying() ? 1 : 0, v: _g6.videoTracks[_g8].isLocked() ? 1 : 0 }); }
return rtJson({ id: _g6.sequenceID, fps: RT_TICKS / Number(_g6.timebase), L: _g7 });
}
function rtAdoucit(_gc, _gd, _ge) {
var _gf = app.project.activeSequence, _gg = 0, _gh, _gi, _gj, _gk, _gl, _gm, _gn, _go, _gp, _gq; if (!_gf || _gf.sequenceID !== _gc) return "ERR:La séquence a changé, recommence."; _gm = Number(_gf.timebase);
for (_gh = 0; _gh < _gd.length; _gh++) try {
_gk = null; for (_gi = 0; _gi < _gf.videoTracks[_gd[_gh].p].clips.numItems; _gi++) if (String(_gf.videoTracks[_gd[_gh].p].clips[_gi].start.ticks) === _gd[_gh].s) _gk = _gf.videoTracks[_gd[_gh].p].clips[_gi];
if (!_gk || !rtEstRed(_gk)) continue; _gl = _gk.components[0].properties[0];
if (_ge) { _gl.setTimeVarying(false); _gl.setValue(100, true); _gg++; continue; }
if (_gl.isTimeVarying() || Number(_gl.getValue()) < 99.9) continue; _gn = Math.round((Number(_gk.end.ticks) - Number(_gk.start.ticks)) / _gm); _go = Math.min(_gd[_gh].n, _gn - 2); if (_go < 2) continue;
_gl.setTimeVarying(true);
for (_gj = 0; _gj <= _go; _gj++) { _gp = new Time(); _gp.seconds = _gk.inPoint.seconds + (_gn - _go + _gj) * _gm / RT_TICKS; _gq = 1 - _gj / _go; _gl.addKey(_gp); _gl.setValueAtKey(_gp, 100 * _gq * _gq * (3 - 2 * _gq), _gj === _go); }
_gg++;
} catch (_gr) { return "ERR:" + _gr.toString() + " (" + _gg + " corrigées)"; }
return "OK:" + _gg;
}
function rtT(_gs) { var _gt = new Time(); _gt.ticks = String(Math.round(_gs)); return _gt; }
function rtDossier(_gu) {
var _gv = app.project.rootItem;
for (var _gw = 0; _gw < _gv.children.numItems; _gw++) if (_gv.children[_gw].name === RT_DOSSIER && _gv.children[_gw].type === 2) return _gv.children[_gw];
return _gu ? _gv.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_gx) { return "RED calque " + _gx.frameSizeHorizontal + "x" + _gx.frameSizeVertical; }
function rtModele(_gy) {
var _gz = rtDossier(false); if (!_gz) return null;
for (var _h0 = 0; _h0 < _gz.children.numItems; _h0++) if (_gz.children[_h0].name === rtNomModele(_gy) && _gz.children[_h0].isAdjustmentLayer()) return _gz.children[_h0];
return null;
}
function rtEtat() {
try {
var _h1 = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _h1 ? _h1.name : null, w: _h1 ? Number(_h1.frameSizeHorizontal) : 0, h: _h1 ? Number(_h1.frameSizeVertical) : 0, fps: _h1 ? RT_TICKS / Number(_h1.timebase) : 0 });
} catch (_h2) { return rtJson({ err: _h2.toString() }); }
}
function rtAdj(_h3) { try { return _h3.isAdjustmentLayer(); } catch (_h4) { return false; } }
function rtOff(_h5) { try { return _h5.disabled === true; } catch (_h6) { return false; } }
function rtInfo(_h7, _h8) {
try {
var _h9 = app.project.activeSequence;
if (!_h9) return rtJson({ err: "Ouvre une séquence d'abord." });
var _ha = Number(_h9.timebase), _hb = RT_TICKS / _ha, _hc = _h7 ? Number(_h7) : Number(_h9.getPlayerPosition().ticks), _hd = _ha * Math.round(_hb * (_h8 ? 0.5 : 0.12));
var _he = null, _hf = [], _hg = -1, _hh = 0, _hi = 0, _hj, _hk, _hl, _hm, _hn, _ho;
for (_hj = _h9.videoTracks.numTracks - 1; _hj >= 0; _hj--) {
var _hp = _h9.videoTracks[_hj]; if (_hp.isMuted()) continue;
for (_hk = 0; _hk < _hp.clips.numItems; _hk++) {
_hl = _hp.clips[_hk]; _hm = Number(_hl.start.ticks); _hn = Number(_hl.end.ticks); _ho = Math.abs(_hm - _hc);
var _hq = _hc >= _hm && _hc < _hn, _hr = Math.abs(_hn - _hc) <= _hd;
if (_hn > _hi && !rtEstRed(_hl)) _hi = _hn;
if (!_hq && !_hr && _ho > _hd) continue;
if (rtEstRed(_hl) || rtOff(_hl)) continue;
var _hs = rtAdj(_hl);
if (_hq) { if (_hg < 0) _hg = _hj; if (!_hs && !_hh) _hh = _hn; }
if (_hs) continue;
if (_ho <= _hd && (!_he || _ho < _he.e - _ha / 2)) _he = { e: _ho, piste: _hj, d: _hm, f: _hn };
if (_hr) _hf.push({ e: Math.abs(_hn - _hc), piste: _hj, f: _hn });
}
}
if (!_hh) _hg = -1;
_hf.sort(function (_i2, _i3) { return _i2.e - _i3.e; });
for (var _ht = 0; _ht < _hf.length; _ht++) {
var _hu = _hf[_ht]; if (_he && !(_hu.e < _ha * 1.01 && _he.e > _ha * 1.01)) break;
var _hv = null;
for (_hj = _hu.piste - 1; _hj >= 0 && !_hv; _hj--) {
if (_h9.videoTracks[_hj].isMuted()) continue;
for (_hk = 0; _hk < _h9.videoTracks[_hj].clips.numItems; _hk++) {
_hl = _h9.videoTracks[_hj].clips[_hk]; _hm = Number(_hl.start.ticks); _hn = Number(_hl.end.ticks);
if (_hm < _hu.f - _ha / 2 && _hn > _hu.f + _ha / 2 && !rtOff(_hl) && !rtAdj(_hl)) { _hv = { e: _hu.e, piste: _hu.piste, d: _hu.f, f: _hn }; break; }
}
}
if (_hv) { _he = _hv; break; }
}
var _hw = { fps: _hb, im: _ha, w: Number(_h9.frameSizeHorizontal), h: Number(_h9.frameSizeVertical), pos: String(_hc), sousPiste: _hg, apresIci: Math.round((_hh - _hc) / _ha), avant: 0, apres: 0, fin: String(_hi), modele: rtModele(_h9) ? true : false, sequence: _h9.name, id: _h9.sequenceID };
if (_he) {
_hw.coupe = String(_he.d); _hw.piste = _he.piste; _hw.apres = Math.round((_he.f - _he.d) / _ha);
for (var _hx = _h9.videoTracks.numTracks - 1; _hx >= 0; _hx--) {
if (_h9.videoTracks[_hx].isMuted()) continue;
for (var _hy = 0; _hy < _h9.videoTracks[_hx].clips.numItems; _hy++) {
var _hz = _h9.videoTracks[_hx].clips[_hy], _i0 = Number(_hz.start.ticks), _i1 = Number(_hz.end.ticks);
if (_i0 < _he.d - _ha / 2 && _i1 >= _he.d - _ha / 2 && !rtEstRed(_hz) && !rtOff(_hz) && !rtAdj(_hz)) _hw.avant = Math.max(_hw.avant, Math.round((_he.d - _i0) / _ha));
}
}
}
return rtJson(_hw);
} catch (_i4) { return rtJson({ err: _i4.toString() + " (ligne " + _i4.line + ")" }); }
}
function rtModeleExport(_i5) {
var _i6 = app.project.activeSequence, _i7 = _i6.sequenceID;
try {
app.enableQE();
var _i8 = app.project.rootItem, _i9 = {}, _ia;
for (_ia = 0; _ia < _i8.children.numItems; _ia++) _i9[_i8.children[_ia].nodeId] = 1;
qe.project.newTransparentVideo(Number(_i6.frameSizeHorizontal), Number(_i6.frameSizeVertical), Number(_i6.timebase), 1, 1);
var _ib = null; for (_ia = 0; _ia < _i8.children.numItems; _ia++) if (!_i9[_i8.children[_ia].nodeId]) _ib = _i8.children[_ia];
if (!_ib) return "ERR:Vidéo transparente non créée.";
_ib.name = rtNomModele(_i6);
app.project.createNewSequenceFromClips("RED_TMP", [_ib], app.project.rootItem);
var _ic = app.project.activeSequence; if (_ic.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_ic.exportAsProject(_i5);
app.project.deleteSequence(_ic);
var _id = _i8.createBin("RED_TMP_BIN"); _ib.moveBin(_id); _id.deleteBin();
rtRetour(_i7);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_ie) { rtRetour(_i7); return "ERR:" + _ie.toString() + " (ligne " + _ie.line + ")"; }
}
function rtRetour(_if) { for (var _ig = 0; _ig < app.project.sequences.numSequences; _ig++) if (app.project.sequences[_ig].sequenceID === _if) { app.project.activeSequence = app.project.sequences[_ig]; return; } }
function rtModeleImport(_ih) {
var _ii = app.project.activeSequence, _ij = _ii.sequenceID, _ik = rtNomModele(_ii);
try {
var _il = rtDossier(true);
app.project.importFiles([_ih], true, _il, false);
function _im(_ip) { for (var _iq = _ip.children.numItems - 1; _iq >= 0; _iq--) { var _ir = _ip.children[_iq]; if (_ir.type === 2) _im(_ir); else if (_ir.isSequence() && _ir.name === "RED_TMP") { for (var _is = app.project.sequences.numSequences - 1; _is >= 0; _is--) if (app.project.sequences[_is].projectItem.nodeId === _ir.nodeId) { app.project.deleteSequence(app.project.sequences[_is]); break; } } else if (_ir.name === _ik && _ip !== _il) _ir.moveBin(_il); } }
_im(_il);
var _in = app.project.rootItem; for (var _io = _in.children.numItems - 1; _io >= 0; _io--) if (_in.children[_io].name === _ik) _in.children[_io].moveBin(_il);
rtRetour(_ij);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_it) { rtRetour(_ij); return "ERR:" + _it.toString() + " (ligne " + _it.line + ")"; }
}
function rtAutreCoupe(_iu, _iv, _iw, _ix) {
for (var _iy = 0; _iy < _iu.videoTracks.numTracks; _iy++) for (var _iz = 0; _iz < _iu.videoTracks[_iy].clips.numItems; _iz++) {
var _j0 = _iu.videoTracks[_iy].clips[_iz], _j1 = Number(_j0.start.ticks);
if (_j1 >= _iv - _ix / 2 && _j1 < _iw - _ix / 2 && _j0.name.indexOf("RED ") !== 0 && !rtAdj(_j0)) return true;
}
return false;
}
function rtEnleve(_j2, _j3) {
try {
var _j4 = app.project.activeSequence, _j5 = Number(_j4.timebase), _j6 = Number(_j2), _j7 = 0, _j8 = null;
for (var _j9 = 0; _j9 < _j4.videoTracks.numTracks; _j9++) for (var _ja = _j4.videoTracks[_j9].clips.numItems - 1; _ja >= 0; _ja--) {
var _jb = _j4.videoTracks[_j9].clips[_ja]; if (!rtEstRed(_jb)) continue;
if (Number(_jb.start.ticks) <= _j6 + _j5 / 2 && Number(_jb.end.ticks) > _j6 + _j5 / 2) { if (_j3) { if (_j6 - Number(_jb.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_j4, Number(_jb.start.ticks), _j6, _j5)) { _jb.remove(false, false); _j7++; } } else _j8 = _jb; }
}
var _jc = null, _jd = 0, _je = _j4.getSelection ? _j4.getSelection() : null; for (_ja = 0; !_j3 && _je && _ja < _je.length; _ja++) if (_je[_ja] && rtEstRed(_je[_ja])) { _jc = _je[_ja]; _jd++; } if (_jd === 1) _j8 = _jc;
if (_j8) { _j8.remove(false, false); _j7 = 1; }
return "OK:" + _j7;
} catch (_jf) { return "ERR:" + _jf.toString(); }
}
function rtSelection() {
try {
var _jg = app.project.activeSequence, _jh = _jg ? _jg.getSelection() : null, _ji = null, _jj = 0, _jk, _jl, _jm;
for (_jk = 0; _jh && _jk < _jh.length; _jk++) if (_jh[_jk] && rtEstRed(_jh[_jk])) { _ji = _jh[_jk]; _jj++; }
if (_jj !== 1) return rtJson({ n: _jj, tout: _jh ? _jh.length : 0 });
for (_jl = 0; _jl < _jg.videoTracks.numTracks; _jl++) for (_jm = 0; _jm < _jg.videoTracks[_jl].clips.numItems; _jm++) {
var _jn = _jg.videoTracks[_jl].clips[_jm];
if (_jn.nodeId === _ji.nodeId) return rtJson({ n: 1, id: _jg.sequenceID, nom: _jn.name, start: String(_jn.start.ticks), piste: _jl, im: Number(_jg.timebase), ici: Number(_jn.start.ticks) <= Number(_jg.getPlayerPosition().ticks) && Number(_jn.end.ticks) >= Number(_jg.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_jo) { return rtJson({ n: 0, err: _jo.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_jp) {
try {
var _jq = _jp.getMarkers(), _jr = _jq.getFirstMarker(); while (_jr) { if (Math.abs(_jr.start.seconds - RT_REPERE) < 0.001) return; _jr = _jq.getNextMarker(_jr); }
_jr = _jq.createMarker(RT_REPERE); _jr.name = "COUPE"; _jr.setColorByIndex(4);
} catch (_js) {}
}
function rtDebuts() {
try {
var _jt = app.project.activeSequence, _ju = [], _jv = {}, _jw, _jx, _jy, _jz; if (!_jt) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_jw = 0; _jw < _jt.videoTracks.numTracks; _jw++) { if (_jt.videoTracks[_jw].isMuted()) continue; for (_jx = 0; _jx < _jt.videoTracks[_jw].clips.numItems; _jx++) { _jy = _jt.videoTracks[_jw].clips[_jx]; if (!_jy.isSelected() || !coFilme(_jy)) continue; _jz = String(_jy.start.ticks); if (!_jv[_jz]) { _jv[_jz] = 1; _ju.push(_jz); } } }
_ju.sort(function (_k0, _k1) { return Number(_k0) - Number(_k1); });
return rtJson({ id: _jt.sequenceID, pos: String(_jt.getPlayerPosition().ticks), debuts: _ju });
} catch (_k2) { return rtJson({ err: _k2.toString() }); }
}
function rtEnleveSerie(_k3, _k4) {
try {
var _k5 = app.project.activeSequence, _k6 = 0, _k7, _k8, _k9; if (!_k5 || _k5.sequenceID !== _k3) return "ERR:Reviens sur la séquence de la série.";
for (_k7 = 0; _k7 < _k4.length; _k7++) { if (_k4[_k7][0] >= _k5.videoTracks.numTracks) continue; _k9 = _k5.videoTracks[_k4[_k7][0]].clips; for (_k8 = _k9.numItems - 1; _k8 >= 0; _k8--) if (rtEstRed(_k9[_k8]) && String(_k9[_k8].start.ticks) === String(_k4[_k7][1])) { _k9[_k8].remove(false, false); _k6++; break; } }
return "OK:" + _k6;
} catch (_ka) { return "ERR:" + _ka.toString(); }
}
function rtPose(_kb) {
var _kc = null;
try {
var _kd = app.project.activeSequence, _ke = Number(_kd.timebase), _kf = Number(_kb.cible), _kg, _kh, _ki;
if (_kb.seq && _kb.seq !== _kd.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _kj = rtModele(_kd); if (!_kj) return "ERR:Calque modèle absent.";
app.enableQE();
var _kk = qe.project.getVideoEffectList(), _kl = {}, _km = [];
for (_kg = 0; _kg < _kk.length; _kg++) _kl[(typeof _kk[_kg] === "string") ? _kk[_kg] : _kk[_kg].name] = 1;
for (_kg = 0; _kg < _kb.effets.length; _kg++) {
var _kn = RT_FX[_kb.effets[_kg].n][1], _ko = null; for (_kh = 0; _kh < _kn.length && !_ko; _kh++) if (_kl[_kn[_kh]]) _ko = _kn[_kh];
if (!_ko) return "ERR:Effet absent de ce Premiere : " + _kn[0]; _km.push(_ko);
}
var _kp = null;
if (_kb.ancien && _kd.videoTracks.numTracks > _kb.ancien.piste) { var _kq = _kd.videoTracks[_kb.ancien.piste].clips; for (_kg = 0; _kg < _kq.numItems; _kg++) if (String(_kq[_kg].start.ticks) === String(_kb.ancien.start) && rtEstRed(_kq[_kg])) _kp = _kq[_kg]; }
if (_kp) _kp.remove(false, false);
var _kr = _kf + _kb.de * _ke, _ks = _kf + _kb.a * _ke, _kt = -1;
function _ku(_lh) { var _li = _kd.videoTracks[_lh].clips; for (var _lj = 0; _lj < _li.numItems; _lj++) if (Number(_li[_lj].start.ticks) < _ks - _ke / 2 && Number(_li[_lj].end.ticks) > _kr + _ke / 2) return true; return false; }
function _kv(_lk) { var _ll = _kd.videoTracks[_lk]; return !_ll.isLocked() && !_ll.isMuted(); }
if (_kp && _kb.ancien.piste > _kb.piste && _kb.ancien.piste < _kd.videoTracks.numTracks && _kv(_kb.ancien.piste) && !_ku(_kb.ancien.piste)) _kt = _kb.ancien.piste;
var _kw = _kb.piste, _kx = 0; for (_kg = _kb.piste + 1; _kg < _kd.videoTracks.numTracks; _kg++) for (_kh = 0; _kh < _kd.videoTracks[_kg].clips.numItems; _kh++) { var _ky = _kd.videoTracks[_kg].clips[_kh]; if (Number(_ky.start.ticks) < _ks - _ke / 2 && Number(_ky.end.ticks) > _kr + _ke / 2 && rtEstRed(_ky)) { _kw = _kg; _kx++; } }
for (var _kz = _kw + 1; _kz < _kd.videoTracks.numTracks && _kt < 0; _kz++) if (_kv(_kz) && !_ku(_kz)) _kt = _kz;
if (_kt < 0) {
var _l0 = _kd.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _l0, 0);
if (_kd.videoTracks.numTracks <= _l0) return "ERR:Ajoute une piste vidéo libre au-dessus."; _kt = _l0;
}
rtRepere(_kj); _kj.setInPoint(RT_REPERE + (_kr - _kf) / RT_TICKS, 4); _kj.setOutPoint(RT_REPERE + (_ks - _kf) / RT_TICKS, 4);
var _l1 = _kd.videoTracks[_kt]; _l1.overwriteClip(_kj, rtT(_kr));
for (_ki = 0; _ki < _l1.clips.numItems; _ki++) if (Math.abs(Number(_l1.clips[_ki].start.ticks) - _kr) < _ke / 2) _kc = _l1.clips[_ki];
if (!_kc) return "ERR:Calque non posé.";
if (Math.abs(Number(_kc.end.ticks) - _ks) > _ke / 2) _kc.end = rtT(_ks);
_kc.name = _kb.nom;
var _l2 = qe.project.getActiveSequence().getVideoTrackAt(_kt), _l3 = null;
for (_ki = 0; _ki < _l2.numItems; _ki++) { var _l4 = _l2.getItemAt(_ki); if (_l4 && _l4.type === "Clip" && String(_l4.start.ticks) === String(_kc.start.ticks)) { _l3 = _l4; break; } }
if (!_l3) { _kc.remove(false, false); return "ERR:Calque introuvable."; }
for (_kg = 0; _kg < _km.length; _kg++) _l3.addVideoEffect(qe.project.getVideoEffectByName(_km[_kg]));
var _l5 = _km.length, _l6 = _kc.inPoint.seconds, _l7 = 0;
for (_kg = 0; _kg < _l5; _kg++) {
var _l8 = _kb.effets[_kg], _l9 = _kc.components[2 + _l5 - 1 - _kg];
if (!_l9 || _l9.matchName !== RT_FX[_l8.n][0]) { _kc.remove(false, false); return "ERR:Ordre des effets inattendu (" + _l8.n + ")."; }
for (_kh = 0; _kh < _l8.fixe.length; _kh++) { var _la = _l8.fixe[_kh][1]; _l9.properties[_l8.fixe[_kh][0]].setValue(_la === "oui" ? true : (_la === "non" ? false : _la), false); }
for (_kh = 0; _kh < _l8.anim.length; _kh++) {
var _lb = _l9.properties[_l8.anim[_kh][0]], _lc = _l8.anim[_kh][1];
if (_lc.length === 1) { _lb.setValue(_lc[0][1], false); continue; }
_lb.setTimeVarying(true);
for (_ki = 0; _ki < _lc.length; _ki++) { var _ld = new Time(); _ld.seconds = _l6 + (_lc[_ki][0] - _kb.de) / _kb.fps; _lb.addKey(_ld); _lb.setValueAtKey(_ld, _lc[_ki][1], false); _l7++; }
}
}
if (_kb.fondu) { var _le = _kc.components[0].properties[0]; _le.setTimeVarying(true); for (_ki = 0; _ki < _kb.fondu.length; _ki++) { var _lf = new Time(); _lf.seconds = _l6 + (_kb.fondu[_ki][0] - _kb.de) / _kb.fps; _le.addKey(_lf); _le.setValueAtKey(_lf, _kb.fondu[_ki][1], false); } }
try { var _lg = _kd.getSelection(); for (_kg = 0; _lg && _kg < _lg.length; _kg++) _lg[_kg].setSelected(false, false); _kc.setSelected(false, true); } catch (_lm) {}
return "OK:" + _l7 + "/" + _kt + "/" + _kc.start.ticks + "/" + (_kp ? 0 : _kx);
} catch (_ln) { try { if (_kc) _kc.remove(false, false); } catch (_lo) {} return "ERR:" + _ln.toString() + " (ligne " + _ln.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_lp) {
var _lq = Number(_lp.frameSizeHorizontal), _lr = Number(_lp.frameSizeVertical), _ls = 960 / Math.max(_lq, _lr), _lt = Math.round(_lq * _ls / 2) * 2, _lu = Math.round(_lr * _ls / 2) * 2, _lv = "p" + _lt + "x" + _lu, _lw = rtPreset("jpg"), _lx, _ly, _lz; if (_ls >= 1 || !_lw) return _lw;
if (RT_SUITE[_lv] === null) return _lw; if (RT_SUITE[_lv] && new File(RT_SUITE[_lv]).exists) return RT_SUITE[_lv];
function _m0(_m1, _m2) { var _m3 = _ly.indexOf(">" + _m1 + "<"), _m4 = _ly.lastIndexOf("<ParamValue>", _m3), _m5 = _ly.lastIndexOf("<ExporterParam ", _m3); if (_m3 < 0 || _m4 < _m5) throw new Error(_m1); _ly = _ly.substring(0, _m4 + 12) + _m2 + _ly.substring(_ly.indexOf("</ParamValue>", _m4)); }
try {
_lx = new File(_lw); _lx.encoding = "UTF-8"; _lx.open("r"); _ly = _lx.read(); _lx.close(); if (_ly.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _ly = _ly.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _m0("ADBEVideoWidth", _lt); _m0("ADBEVideoHeight", _lu);
_lz = new File(Folder.temp.fsName + "/red-suite-" + _lt + "x" + _lu + ".epr"); _lz.encoding = "UTF-8"; _lz.open("w"); _lz.write(_ly); _lz.close(); return RT_SUITE[_lv] = _lz.exists && _lz.length > 1000 ? _lz.fsName : null;
} catch (_m6) { RT_SUITE[_lv] = null; return _lw; }
}
function rtPreset(_m7) {
if (RT_SUITE[_m7] !== undefined) return RT_SUITE[_m7];
var _m8 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _m9 = [_m8 + "/MediaIO", _m8 + "/Contents/MediaIO", _m8.replace(/\/[^\/]*$/, "") + "/MediaIO", _m8.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _ma = _m7 === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _mb, _mc;
for (_mb = 0; _mb < _m9.length; _mb++) { _mc = new File(_m9[_mb] + "/systempresets/" + _ma + " Sequence (Match Source).epr"); if (_mc.exists) return RT_SUITE[_m7] = _mc.fsName; }
return RT_SUITE[_m7] = rtCherche(_m9, _m7);
}
function rtCherche(_md, _me) {
var _mf, _mg, _mh, _mi, _mj = _me === "png" ? "PNG" : "JPEG";
for (_mf = 0; _mf < _md.length; _mf++) try { _mh = new Folder(_md[_mf] + "/systempresets"); if (!_mh.exists) continue; _mh = _mh.getFiles(); for (_mg = 0; _mg < _mh.length; _mg++) { if (!(_mh[_mg] instanceof Folder)) continue; _mi = _mh[_mg].getFiles(_mj + " Sequence (Match Source)*.epr"); if (_mi.length) return _mi[0].fsName; } } catch (_mk) {}
return null;
}
function rtBilan() {
var _ml = app.project.activeSequence, _mm = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_ml) { _mm.push("petite suite " + rtPetit(_ml)); _mm.push("sequence " + _ml.frameSizeHorizontal + "x" + _ml.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_ml.timebase) * 100) / 100 + " ips, " + _ml.videoTracks.numTracks + " pistes"); }
return _mm.join("\n");
}
function rtPile(_mn) { return _mn > 0 ? (Math.round(_mn * RT_TICKS) + .5) / RT_TICKS : _mn; }
function rtSuite(_mo, _mp, _mq, _mr, _ms, _mt) {
var _mu = _mt ? rtPetit(_mo) : rtPreset(_ms), _mv = Number(_mo.timebase), _mw, _mx, _my, _mz, _n0, _n1 = true, _n2, _n3; if (!_mu) return false;
for (_my = 0; _my < _mr.length && !_mw; _my++) if (_mr[_my]) _mw = new Folder(_mr[_my] + "_s");
try {
if (!_mw.exists && !_mw.create()) return false; _n2 = Number(_mo.getInPoint()); _n3 = Number(_mo.getOutPoint());
try { _mo.setInPoint((_mp + _mv / 4) / RT_TICKS); _mo.setOutPoint((_mp + (_mq + .25) * _mv) / RT_TICKS);  _mo.exportAsMediaDirect(new File(_mw.fsName + "/im." + _ms).fsName, _mu, 1); } catch (_n4) { _n1 = false; }
try { _mo.setInPoint(rtPile(_n2)); _mo.setOutPoint(rtPile(_n3)); } catch (_n5) {}
_mx = _mw.getFiles("*." + _ms); _mx.sort(function (_n6, _n7) { return parseInt(_n6.name.replace(/\D/g, ""), 10) - parseInt(_n7.name.replace(/\D/g, ""), 10); });
if (_mt && !_mx.length && _mu !== rtPreset(_ms)) { for (_my in RT_SUITE) if (RT_SUITE[_my] === _mu) RT_SUITE[_my] = null; return rtSuite(_mo, _mp, _mq, _mr, _ms); }
if (_mx.length !== _mq) _n1 = false;
for (_mz = 0; _mz < _mx.length; _mz++) {
if (!_n1 || !_mr[_mz]) { _mx[_mz].remove(); continue; }
_n0 = new File(_mr[_mz] + "." + _ms); if (_n0.exists) _n0.remove(); if (!_mx[_mz].copy(_n0.fsName)) _n1 = false; _mx[_mz].remove();
}
_mw.remove(); return _n1;
} catch (_n8) { return false; }
}
function rtPhotoPng(_n9) {
var _na = app.project.activeSequence; if (rtSuite(_na, Number(_na.getPlayerPosition().ticks), 1, [_n9], "png")) return;
var _nb = new File(_n9).fsName, _nc = new File(_nb + ".png"), _nd = [_nb, _nb + ".png", _n9], _ne, _nf, _ng, _nh, _ni; if (_nc.exists) _nc.remove(); app.enableQE();
for (_ne = 0; _ne < _nd.length; _ne++) {
try { var _nj = qe.project.getActiveSequence(); _nj.exportFramePNG(_nj.CTI.timecode, _nd[_ne]); } catch (_nk) { if (_ne === _nd.length - 1) throw _nk; }
for (_nf = 0; _nf < 8; _nf++) {
if (_nc.exists && _nc.length > 0) return;
_nh = [_nb, _nb + ".png.png"]; for (_ng = 0; _ng < 2; _ng++) { _ni = new File(_nh[_ng]); if (_ni.exists && _ni.length > 0 && _ni.rename(_nc.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _nc.parent.fsName);
}
function rtImages(_nl, _nm) {
var _nn = app.project.activeSequence, _no = null, _np = [];
function _nq() { for (var _nz = 0; _nz < _np.length; _nz++) _np[_nz].disabled = false; if (_no !== null) _nn.setPlayerPosition(String(_no)); }
try {
var _nr = eval("(" + rtInfo("", _nm) + ")"); if (_nr.err) return "ERR:" + _nr.err; if (!_nr.coupe) { if (_nr.sousPiste < 0) return "ERR:pas de plan"; _nr.coupe = _nr.pos; }
for (var _ns = 0; _ns < _nn.videoTracks.numTracks; _ns++) for (var _nt = 0; _nt < _nn.videoTracks[_ns].clips.numItems; _nt++) { var _nu = _nn.videoTracks[_ns].clips[_nt]; if (rtEstRed(_nu) && !_nu.disabled && Math.abs(Number(_nu.start.ticks) - Number(_nr.coupe)) < RT_TICKS * 20) { _nu.disabled = true; _np.push(_nu); } }
app.enableQE(); _no = _nn.getPlayerPosition().ticks;
var _nv = Number(_nn.timebase), _nw = Number(_nr.coupe);
var _nx = [_nw - _nv * Math.max(1, Math.min(Math.round(_nr.fps * .28), _nr.avant - 1)), _nw + _nv * Math.max(0, Math.min(Math.round(_nr.fps * .8), _nr.apres - 2))];
if (_nr.avant < 1) _nx[0] = _nx[1];
for (var _ny = 0; _ny < 2; _ny++) { _nn.setPlayerPosition(String(Math.round(_nx[_ny]))); rtPhotoPng(_nl + "/red-apercu-" + (_ny ? "b" : "a")); }
_nq();
return "OK";
} catch (_o0) { _nq(); return "ERR:" + _o0.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_o1) { return _o1.name.indexOf(CO_BASE) === 0 && rtAdj(_o1); }
function coEstStyle(_o2) { return _o2.name.indexOf(CO_NOM) === 0 && rtAdj(_o2); }
function coNotre(_o3) {
for (var _o4 = 0; _o4 < _o3.components.numItems; _o4++) { var _o5 = _o3.components[_o4]; if (_o5.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_o5.properties[113].getValue()) - CO_MARQUE) < 0.01) return _o5; } catch (_o6) {} }
return null;
}
function coPlan(_o7, _o8) { var _o9 = app.project.activeSequence.videoTracks[_o7]; if (!_o9) return null; for (var _oa = 0; _oa < _o9.clips.numItems; _oa++) if (String(_o9.clips[_oa].start.ticks) === String(_o8)) return _o9.clips[_oa]; return null; }
function coQe(_ob, _oc) { app.enableQE(); var _od = qe.project.getActiveSequence().getVideoTrackAt(_ob); for (var _oe = 0; _oe < _od.numItems; _oe++) { var _of = _od.getItemAt(_oe); if (_of && _of.type === "Clip" && String(_of.start.ticks) === String(_oc)) return _of; } return null; }
function coEffet(_og) { app.enableQE(); var _oh = qe.project.getVideoEffectList(), _oi, _oj; for (_oj = 0; _oj < _og.length; _oj++) for (_oi = 0; _oi < _oh.length; _oi++) if ((typeof _oh[_oi] === "string" ? _oh[_oi] : _oh[_oi].name) === _og[_oj]) return _og[_oj]; return null; }
function coFilme(_ok) {
if (rtAdj(_ok) || rtOff(_ok) || rtEstRed(_ok) || lumEst(_ok) || poEst(_ok)) return false;
try { var _ol = _ok.projectItem; if (!_ol) return false; return _ol.isSequence() || _ol.getMediaPath() !== ""; } catch (_om) { return false; }
}
function coListe(_on) {
try {
var _oo = app.project.activeSequence; if (!_oo) return rtJson({ err: "Ouvre une séquence d'abord." });
var _op = [], _oq, _or, _os = 0, _ot = null, _ou = null;
for (_oq = 0; _oq < _oo.videoTracks.numTracks; _oq++) {
var _ov = _oo.videoTracks[_oq];
for (_or = 0; _or < _ov.clips.numItems; _or++) {
var _ow = _ov.clips[_or]; if (coEstStyle(_ow)) { _ot = _ow.name; continue; } if (coEstBase(_ow)) { _ou = Math.round(_ow.components[0].properties[0].getValue()); continue; }
if (!coFilme(_ow)) continue; if (Number(_ow.end.ticks) > _os) _os = Number(_ow.end.ticks);
if (_ov.isMuted() || _ov.isLocked() || (_on && !_ow.isSelected())) continue;
_op.push({ p: _oq, s: String(_ow.start.ticks), e: String(_ow.end.ticks), nom: _ow.name, m: _ow.projectItem.nodeId, fait: coNotre(_ow) ? true : false });
}
}
_op.sort(function (_ox, _oy) { return Number(_ox.s) - Number(_oy.s) || _ox.p - _oy.p; });
return rtJson({ id: _oo.sequenceID, nom: _oo.name, w: Number(_oo.frameSizeHorizontal), h: Number(_oo.frameSizeVertical), pos: String(_oo.getPlayerPosition().ticks), fin: String(_os), style: _ot, base: _ou, modele: rtModele(_oo) ? true : false, plans: _op });
} catch (_oz) { return rtJson({ err: _oz.toString() + " (ligne " + _oz.line + ")" }); }
}
function coEcrit(_p0, _p1, _p2, _p3) {
var _p4 = coNotre(_p0), _p5;
if (!_p4) {
var _p6 = _p0.components.numItems, _p7 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _p8 = coQe(_p1, _p2);
if (!_p7 || !_p8) return "ERR:Effet Couleur Lumetri introuvable.";
_p8.addVideoEffect(qe.project.getVideoEffectByName(_p7));
if (_p0.components.numItems !== _p6 + 1 || _p0.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_p4 = _p0.components[2]; _p4.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_p0)) return "ERR:Effet non reconnu.";
}
for (_p5 = 0; _p5 < _p3.length; _p5++) _p4.properties[_p3[_p5][0]].setValue(_p3[_p5][1], false);
return "OK";
}
function coRegle(_p9, _pa, _pb, _pc) {
try { var _pd = app.project.activeSequence; if (!_pd || _pd.sequenceID !== _p9) return "ERR:La séquence a changé."; var _pe = coPlan(_pa, _pb); if (!_pe) return "ERR:Plan introuvable."; return coEcrit(_pe, _pa, _pb, _pc); } catch (_pf) { return "ERR:" + _pf.toString(); }
}
function coRendu(_pg, _ph, _pi, _pj, _pk) {
var _pl = app.project.activeSequence, _pm = [], _pn = "OK";
try {
if (!_pl || _pl.sequenceID !== _pg) return "ERR:La séquence a changé."; var _po = coPlan(_ph, _pi); if (!_po) return "ERR:Plan introuvable.";
if (_pj) { _pn = coEcrit(_po, _ph, _pi, _pj); if (_pn !== "OK") return _pn; }
var _pp = Number(_pl.timebase), _pq = Number(_po.start.ticks) + Math.floor((Number(_po.end.ticks) - Number(_po.start.ticks)) / _pp / 2) * _pp;
for (var _pr = _ph + 1; _pr < _pl.videoTracks.numTracks; _pr++) for (var _ps = 0; _ps < _pl.videoTracks[_pr].clips.numItems; _ps++) { var _pt = _pl.videoTracks[_pr].clips[_ps]; if (Number(_pt.start.ticks) <= _pq && Number(_pt.end.ticks) > _pq && !rtOff(_pt) && !coEstBase(_pt)) { _pt.disabled = true; _pm.push(_pt); } }
app.enableQE(); _pl.setPlayerPosition(String(_pq)); rtPhotoPng(_pk);
} catch (_pv) { _pn = "ERR:" + _pv.toString(); }
for (var _pu = 0; _pu < _pm.length; _pu++) try { _pm[_pu].disabled = false; } catch (_pw) {}
return _pn;
}
function coImage(_px) {
var _py = app.project.activeSequence, _pz = [], _q0 = "OK", _q1, _q2; if (!_py) return "ERR:Ouvre une séquence d'abord.";
try {
for (_q1 = 0; _q1 < _py.videoTracks.numTracks; _q1++) for (_q2 = 0; _q2 < _py.videoTracks[_q1].clips.numItems; _q2++) { var _q3 = _py.videoTracks[_q1].clips[_q2]; if (coEstStyle(_q3) && !rtOff(_q3)) { _q3.disabled = true; _pz.push(_q3); } }
rtPhotoPng(_px);
} catch (_q4) { _q0 = "ERR:" + _q4.toString(); }
for (_q2 = 0; _q2 < _pz.length; _q2++) try { _pz[_q2].disabled = false; } catch (_q5) {}
return _q0;
}
function coPos() { try { var _q6 = app.project.activeSequence; return _q6 ? "OK:" + _q6.sequenceID + "|" + _q6.getPlayerPosition().ticks : "NON"; } catch (_q7) { return "NON"; } }
function coVue(_q8) { try { var _q9 = app.project.activeSequence; if (!_q9) return "NON"; app.enableQE(); lumPhoto(_q8); var _qa = coTrouveStyle(_q9); return "OK:" + (_qa && !rtOff(_qa.c) ? 1 : 0); } catch (_qb) { return "ERR:" + _qb.toString(); } }
function coVa(_qc) { try { app.project.activeSequence.setPlayerPosition(String(_qc)); return "OK"; } catch (_qd) { return "ERR:" + _qd.toString(); } }
function coEnleve(_qe) {
try {
var _qf = app.project.activeSequence, _qg = 0, _qh = 0, _qi, _qj, _qk; if (!_qf) return "ERR:Ouvre une séquence d'abord.";
for (_qi = 0; _qi < _qf.videoTracks.numTracks; _qi++) for (_qj = 0; _qj < _qf.videoTracks[_qi].clips.numItems; _qj++) {
var _ql = _qf.videoTracks[_qi].clips[_qj], _qm; if (rtAdj(_ql) || (_qe && !_ql.isSelected())) continue; _qm = coNotre(_ql); if (!_qm) continue;
var _qn = -1; for (_qk = 0; _qk < _ql.components.numItems; _qk++) if (_ql.components[_qk].matchName === CO_LUM) { _qn++; var _qo = _ql.components[_qk]; if (Math.abs(Number(_qo.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _qp = coQe(_qi, _ql.start.ticks), _qq = -1, _qr = _ql.components.numItems;
for (_qk = 0; _qp && _qk < _qp.numComponents; _qk++) { var _qs = _qp.getComponentAt(_qk); if (_qs && /Lumetri/.test(String(_qs.name))) { _qq++; if (_qq === _qn) { try { _qs.remove(); } catch (_qu) {} break; } } }
if (_ql.components.numItems < _qr && !coNotre(_ql)) { _qg++; continue; }
_qm = coNotre(_ql); if (_qm) { var _qt = [14, 15, 19, 20, 21, 22, 24]; for (_qk = 0; _qk < _qt.length; _qk++) _qm.properties[_qt[_qk]].setValue(0, false); _qh++; }
}
return "OK:" + _qg + "/" + _qh;
} catch (_qv) { return "ERR:" + _qv.toString() + " (ligne " + _qv.line + ")"; }
}
function coVoir(_qw) {
try { var _qx = app.project.activeSequence, _qy = 0; for (var _qz = 0; _qz < _qx.videoTracks.numTracks; _qz++) for (var _r0 = 0; _r0 < _qx.videoTracks[_qz].clips.numItems; _r0++) { var _r1 = _qx.videoTracks[_qz].clips[_r0]; if (coEstStyle(_r1)) { _r1.disabled = !_qw; _qy++; } } return "OK:" + _qy; } catch (_r2) { return "ERR:" + _r2.toString(); }
}
function coLutCherche() { try { var _r3 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _r4, _r5; for (_r4 = 0; _r4 < _r3.length; _r4++) { var _r6 = new Folder(_r3[_r4]).getFiles("*.cube"), _r7 = null; for (_r5 = 0; _r6 && _r5 < _r6.length; _r5++) if (!/^\._/.test(_r6[_r5].name) && /v-?709/i.test(decodeURI(_r6[_r5].name)) && !_r7) _r7 = _r6[_r5]; if (_r7) return "OK:" + _r7.fsName; } return "OK:"; } catch (_r8) { return "OK:"; } }
function coBaseModele(_r9) { var _ra = rtDossier(false); if (!_ra) return null; for (var _rb = 0; _rb < _ra.children.numItems; _rb++) if (_ra.children[_rb].name === _r9) return _ra.children[_rb]; return null; }
function coBasePret(_rc) { return coBaseModele(_rc) ? "OK:1" : "OK:0"; }
function coBaseImport(_rd, _re) {
var _rf = app.project.activeSequence.sequenceID;
try {
var _rg = rtDossier(true); app.project.importFiles([_rd], true, _rg, false);
function _rh(_rk) { for (var _rl = _rk.children.numItems - 1; _rl >= 0; _rl--) { var _rm = _rk.children[_rl]; if (_rm.type === 2) _rh(_rm); else if (_rm.isSequence() && _rm.name === "RED_TMP") { for (var _rn = app.project.sequences.numSequences - 1; _rn >= 0; _rn--) if (app.project.sequences[_rn].projectItem.nodeId === _rm.nodeId) { app.project.deleteSequence(app.project.sequences[_rn]); break; } } else if (_rm.name === _re && _rk !== _rg) _rm.moveBin(_rg); } }
_rh(_rg); var _ri = app.project.rootItem; for (var _rj = _ri.children.numItems - 1; _rj >= 0; _rj--) if (_ri.children[_rj].name === _re) _ri.children[_rj].moveBin(_rg);
rtRetour(_rf); return coBaseModele(_re) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_ro) { rtRetour(_rf); return "ERR:" + _ro.toString() + " (ligne " + _ro.line + ")"; }
}
function coTrouveBase(_rp) { for (var _rq = 0; _rq < _rp.videoTracks.numTracks; _rq++) for (var _rr = 0; _rr < _rp.videoTracks[_rq].clips.numItems; _rr++) if (coEstBase(_rp.videoTracks[_rq].clips[_rr])) return { c: _rp.videoTracks[_rq].clips[_rr], p: _rq }; return null; }
function coBase(_rs) {
var _rt = null;
try {
var _ru = app.project.activeSequence, _rv, _rw, _rx; if (!_ru || _ru.sequenceID !== _rs.id) return "ERR:La séquence a changé."; var _ry = coTrouveBase(_ru), _rz = _ry ? _ry.c : null, _s0 = Number(_ru.timebase), _s1 = Number(_rs.fin), _s2 = _ry ? _ry.p : -1;
if (_rs.nom && (!_rz || _rz.projectItem.name !== _rs.nom)) {
var _s3 = coBaseModele(_rs.nom), _s4 = -1; if (!_s3) return "ERR:Calque 709 absent."; if (!(_s1 > 0)) return "ERR:La séquence est vide.";
if (_rz) { _rz.remove(false, false); _rz = null; }
else {
for (_rw = 0; _rw < _ru.videoTracks.numTracks; _rw++) for (_rv = 0; _rv < _ru.videoTracks[_rw].clips.numItems; _rv++) { _rx = _ru.videoTracks[_rw].clips[_rv]; if (coFilme(_rx) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_rx.projectItem.getMediaPath())) _s4 = _rw; }
if (_s4 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _s2 = _s4 + 1;
if (_s2 >= _ru.videoTracks.numTracks || _ru.videoTracks[_s2].clips.numItems || _ru.videoTracks[_s2].isLocked() || _ru.videoTracks[_s2].isMuted()) { var _s5 = _ru.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _s2, 0); if (_ru.videoTracks.numTracks <= _s5 || _ru.videoTracks[_s2].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_s3.setInPoint(0, 4); _s3.setOutPoint(_s1 / RT_TICKS, 4); _ru.videoTracks[_s2].overwriteClip(_s3, rtT(0)); for (_rv = 0; _rv < _ru.videoTracks[_s2].clips.numItems; _rv++) if (_ru.videoTracks[_s2].clips[_rv].projectItem.name === _rs.nom) _rz = _ru.videoTracks[_s2].clips[_rv]; if (!_rz) return "ERR:Calque non posé."; _rt = _rz; _rz.name = CO_BASE + " " + _rs.lut;
}
if (!_rz) return "ERR:Pose d'abord la base 709."; if (_s1 > 0 && Math.abs(Number(_rz.end.ticks) - _s1) > _s0 / 2) _rz.end = rtT(_s1);
_rz.components[0].properties[0].setValue(_rs.dose, true); if (rtOff(_rz)) _rz.disabled = false; return "OK:" + (_rt ? 1 : 0);
} catch (_s6) { try { if (_rt) _rt.remove(false, false); } catch (_s7) {} return "ERR:" + _s6.toString() + " (ligne " + _s6.line + ")"; }
}
function coBaseEnleve() { try { var _s8 = app.project.activeSequence, _s9 = 0, _sa; while (_s9 < 20 && (_sa = coTrouveBase(_s8))) { _sa.c.remove(false, false); _s9++; } return "OK:" + _s9; } catch (_sb) { return "ERR:" + _sb.toString(); } }
function coTrouveStyle(_sc) { for (var _sd = _sc.videoTracks.numTracks - 1; _sd >= 0; _sd--) for (var _se = 0; _se < _sc.videoTracks[_sd].clips.numItems; _se++) if (coEstStyle(_sc.videoTracks[_sd].clips[_se])) return { c: _sc.videoTracks[_sd].clips[_se], p: _sd }; return null; }
function coStyleEnleve() { try { var _sf = app.project.activeSequence, _sg = 0, _sh; while (_sg < 20 && (_sh = coTrouveStyle(_sf))) { _sh.c.remove(false, false); _sg++; } return "OK:" + _sg; } catch (_si) { return "ERR:" + _si.toString(); } }
function coTrouveFx(_sj, _sk) {
for (var _sl = 0; _sl < _sj.components.numItems; _sl++) { var _sm = _sj.components[_sl]; if (_sm.matchName !== _sk.m) continue; if (!_sk.sel || Math.abs(Number(_sm.properties[_sk.sel[0]].getValue()) - _sk.sel[1]) < 1) return { k: _sm, i: _sl }; }
return null;
}
function coPoseFx(_sn, _so, _sp) {
var _sq = _sn.components.numItems, _sr = coQe(_so, _sn.start.ticks); if (!_sr) return null; _sr.addVideoEffect(qe.project.getVideoEffectByName(_sp)); return _sn.components.numItems === _sq + 1 ? _sn.components[2] : null;
}
function coRegleFx(_ss, _st) { var _su; if (_st.coul) _ss.properties[_st.coul[0]].setColorValue(255, _st.coul[1], _st.coul[2], _st.coul[3], false); for (_su = 0; _su < _st.v.length; _su++) _ss.properties[_st.v[_su][0]].setValue(_st.v[_su][1], false); }
function coStyle(_sv) {
var _sw = null, _sx = null;
try {
var _sy = app.project.activeSequence, _sz, _t0, _t1, _t2; if (!_sy || _sy.sequenceID !== _sv.id) return "ERR:La séquence a changé.";
_sz = Number(_sy.timebase); var _t3 = coTrouveStyle(_sy), _t4 = _t3 ? _t3.c : null, _t5 = _sv.fx || [], _t6 = _t3 ? _t3.p : -1, _t7 = 0, _t8 = Number(_sv.fin), _t9 = [], _ta, _tb;
if (_t4) {
var _tc = 1e9, _td = false;
for (_t0 = 0; _t0 < _t5.length; _t0++) { _tb = coTrouveFx(_t4, _t5[_t0]); if (_tb) { if (_tb.i > _tc) _td = true; _tc = _tb.i; } }
for (_t0 = 0; _t0 < _t5.length; _t0++) if (_t5[_t0].on && !coTrouveFx(_t4, _t5[_t0])) { if (_t5[_t0].avant) _td = true; for (_t1 = _t0 + 1; _t1 < _t5.length; _t1++) if (coTrouveFx(_t4, _t5[_t1])) _td = true; }
if (_td) { _sx = { d: Number(_t4.start.ticks), f: Number(_t4.end.ticks) }; if (_sy.videoTracks[_t6].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_t4 || _sx) {
var _te = rtModele(_sy), _tf = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _tg = -1;
if (!_te) return "ERR:Calque modèle absent."; if (!_tf[0] || !_tf[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_t8 > 0)) return "ERR:La séquence est vide.";
if (_sx) { _t7 = _sx.d; _t8 = _sx.f; _t4.remove(false, false); }
else {
for (_t2 = 0; _t2 < _sy.videoTracks.numTracks; _t2++) if (_sy.videoTracks[_t2].clips.numItems) _tg = _t2;
for (_t2 = _tg + 1; _t2 < _sy.videoTracks.numTracks && _t6 < 0; _t2++) if (!_sy.videoTracks[_t2].isLocked() && !_sy.videoTracks[_t2].isMuted()) _t6 = _t2;
if (_t6 < 0) { var _th = _sy.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _th, 0); if (_sy.videoTracks.numTracks <= _th) return "ERR:Ajoute une piste vidéo en haut."; _t6 = _th; }
}
_te.setInPoint(0, 4); _te.setOutPoint((_t8 - _t7) / RT_TICKS, 4); _sy.videoTracks[_t6].overwriteClip(_te, rtT(_t7)); _t4 = null;
for (_t0 = 0; _t0 < _sy.videoTracks[_t6].clips.numItems; _t0++) if (Math.abs(Number(_sy.videoTracks[_t6].clips[_t0].start.ticks) - _t7) < _sz / 2) _t4 = _sy.videoTracks[_t6].clips[_t0];
if (!_t4) return "ERR:Calque non posé."; _sw = _t4;
if (Math.abs(Number(_t4.end.ticks) - _t8) > _sz / 2) _t4.end = rtT(_t8);
_t4.name = CO_NOM;
for (_t0 = 0; _t0 < _t5.length; _t0++) if (_t5[_t0].avant && _t5[_t0].on) { _ta = coEffet(_t5[_t0].noms); if (_ta) coPoseFx(_t4, _t6, _ta); }
if (!coPoseFx(_t4, _t6, _tf[0]) || !coPoseFx(_t4, _t6, _tf[1])) { _t4.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _ti = null, _tj = null; for (_t1 = 0; _t1 < _t4.components.numItems; _t1++) { if (_t4.components[_t1].matchName === CO_CDL) _ti = _t4.components[_t1]; if (_t4.components[_t1].matchName === CO_LUM) _tj = _t4.components[_t1]; }
if (!_ti || !_tj) { if (_sw) _sw.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_t0 = 0; _t0 < _sv.cdl.length; _t0++) _ti.properties[_t0].setValue(_sv.cdl[_t0], false);
for (_t0 = 0; _t0 < _sv.lum.length; _t0++) _tj.properties[_sv.lum[_t0][0]].setValue(_sv.lum[_t0][1], false);
for (_t0 = 0; _t0 < _t5.length; _t0++) {
_tb = coTrouveFx(_t4, _t5[_t0]); if (!_tb && !_t5[_t0].on) continue;
if (!_tb) { _ta = coEffet(_t5[_t0].noms); _t1 = _ta ? coPoseFx(_t4, _t6, _ta) : null; if (!_t1) { _t9.push(_t5[_t0].k); continue; } } else _t1 = _tb.k;
coRegleFx(_t1, _t5[_t0]);
}
_t4.components[0].properties[0].setValue(_sv.force, true); _t4.name = _sv.nom; if (rtOff(_t4)) _t4.disabled = false;
return "OK:" + Math.round(Number(_t4.end.ticks) / _sz) + "/" + Math.round(Number(_sv.fin) / _sz) + "/" + _t9.join(",");
} catch (_tk) { try { if (_sw) _sw.remove(false, false); } catch (_tl) {} return "ERR:" + _tk.toString() + " (ligne " + _tk.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_tm) {
var _tn = app.project.rootItem, _to = null, _tp, _tq = new File(_tm).fsName; for (_tp = 0; _tp < _tn.children.numItems; _tp++) if (_tn.children[_tp].name === "RED SFX" && _tn.children[_tp].type === 2) _to = _tn.children[_tp];
if (!_to) _to = _tn.createBin("RED SFX");
function _tr() { for (var _tt = _to.children.numItems - 1; _tt >= 0; _tt--) try { if (new File(_to.children[_tt].getMediaPath()).fsName === _tq) return _to.children[_tt]; } catch (_tu) {} return null; }
var _ts = _tr(); if (_ts) return _ts; if (!new File(_tm).exists) return null; app.project.importFiles([_tq], true, _to, false); return _tr();
}
function sfxTrouve(_tv, _tw, _tx) { if (_tw >= _tv.audioTracks.numTracks) return null; var _ty = _tv.audioTracks[_tw].clips; for (var _tz = 0; _tz < _ty.numItems; _tz++) if (String(_ty[_tz].start.ticks) === String(_tx) && _ty[_tz].name.indexOf(SFX_NOM) === 0) return _ty[_tz]; return null; }
function sfxPose(_u0) {
var _u1 = null;
try {
var _u2 = app.project.activeSequence, _u3, _u4; if (!_u2) return "ERR:Ouvre une séquence d'abord."; if (_u0.seq && _u0.seq !== _u2.sequenceID) return "ERR:La séquence a changé.";
var _u5 = sfxItem(_u0.f); if (!_u5) return "ERR:Son introuvable : " + _u0.nom;
var _u6 = Number(_u2.timebase), _u7 = RT_TICKS, _u8 = Number(_u0.cible), _u9 = _u8 - _u0.pic / _u0.v * _u7, _ua = 0; if (_u9 < 0) { _ua = -_u9 / _u7 * _u0.v; _u9 = 0; }
_u9 = Math.round(_u9 / _u6) * _u6; var _ub = _u9 + (_u0.fin - _ua) / _u0.v * _u7, _uc = _u6 * 4, _ud = _u9 + (_u0.duree - _ua) * _u7; if (_ub - _u9 < _u6 * 2) return "ERR:Son trop court à cet endroit.";
var _ue = _u0.ancien ? sfxTrouve(_u2, _u0.ancien.piste, _u0.ancien.start) : null, _uf = _ue ? _u0.ancien.piste : -1; if (_ue) _ue.remove(false, false);
function _ug(_uq) { var _ur = _u2.audioTracks[_uq]; try { if (_ur.isLocked() || _ur.isMuted()) return false; } catch (_ut) {} for (var _us = 0; _us < _ur.clips.numItems; _us++) if (Number(_ur.clips[_us].start.ticks) < Math.max(_ub, _ud) + _uc && Number(_ur.clips[_us].end.ticks) > _u9 - _uc) return false; return true; }
var _uh = _uf >= 0 && _ug(_uf) ? _uf : -1; for (_u4 = 1; _u4 < _u2.audioTracks.numTracks && _uh < 0; _u4++) if (_ug(_u4)) _uh = _u4;
app.enableQE(); if (_uh < 0) { var _ui = _u2.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _ui); if (_u2.audioTracks.numTracks <= _ui) return "ERR:Ajoute une piste audio libre."; _uh = _ui; }
_u5.setInPoint(_ua, 4); _u5.setOutPoint(_u0.duree, 4); var _uj = _u2.audioTracks[_uh]; _uj.overwriteClip(_u5, rtT(_u9));
for (_u3 = 0; _u3 < _uj.clips.numItems; _u3++) if (Math.abs(Number(_uj.clips[_u3].start.ticks) - _u9) < _u6 / 2) _u1 = _uj.clips[_u3]; if (!_u1) return "ERR:Son non posé.";
_u1.name = SFX_NOM + _u0.nom; var _uk = 1;
if (Math.abs(_u0.v - 1) > 0.004) {
var _ul = qe.project.getActiveSequence().getAudioTrackAt(_uh), _um = null; for (_u3 = 0; _u3 < _ul.numItems; _u3++) { var _un = _ul.getItemAt(_u3); if (_un && _un.type === "Clip" && String(_un.start.ticks) === String(_u1.start.ticks)) _um = _un; }
if (_um) _um.setSpeed(_u0.v, "", false, _u0.ton === true, false);
for (_u3 = 0; _u3 < _uj.clips.numItems; _u3++) if (Math.abs(Number(_uj.clips[_u3].start.ticks) - _u9) < _u6 / 2) _u1 = _uj.clips[_u3];
_uk = Number(_u1.getSpeed()) || 1; if (Math.abs(_uk - 1) < 0.004 && _um) _uk = _u0.v;
}
_u1.end = rtT(Number(_u1.start.ticks) + Math.max(_u6, Math.round((_u0.fin - _ua) / _uk * _u7 / _u6) * _u6));
var _uo = _u8 - (Number(_u1.start.ticks) + (_u0.pic - _ua) / _uk * _u7); if (!_ua && Math.abs(_uo) > _u6 / 2 && Math.abs(_uo) < _uc) { var _up = new Time(); _up.ticks = String(Math.round(_uo / _u6) * _u6); _u1.move(_up); }
_u1.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _u0.db) - 15) / 20), true);
return "OK:" + _uh + "/" + _u1.start.ticks + "/" + Math.round((Number(_u1.start.ticks) + (_u0.pic - _ua) / _uk * _u7 - _u8) / _u7 * 1000) + "/" + Math.round(_uk * 100);
} catch (_uu) { try { if (_u1) _u1.remove(false, false); } catch (_uv) {} return "ERR:" + _uu.toString() + " (ligne " + _uu.line + ")"; }
}
function sfxEnleve(_uw) {
try {
var _ux = app.project.activeSequence, _uy = 0, _uz, _v0, _v1; if (!_ux) return "ERR:Ouvre une séquence d'abord.";
if (_uw) { for (_uz = 0; _uz < _uw.length; _uz++) { _v1 = sfxTrouve(_ux, _uw[_uz][0], _uw[_uz][1]); if (_v1) { _v1.remove(false, false); _uy++; } } return "OK:" + _uy; }
var _v2 = Number(_ux.getPlayerPosition().ticks); for (_v0 = _ux.audioTracks.numTracks - 1; _v0 >= 0 && !_uy; _v0--) for (_uz = 0; _uz < _ux.audioTracks[_v0].clips.numItems; _uz++) { _v1 = _ux.audioTracks[_v0].clips[_uz]; if (_v1.name.indexOf(SFX_NOM) === 0 && Number(_v1.start.ticks) <= _v2 && Number(_v1.end.ticks) > _v2) { _v1.remove(false, false); _uy++; break; } }
return "OK:" + _uy;
} catch (_v3) { return "ERR:" + _v3.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_v4) { return _v4.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_v5, _v6) {
for (var _v7 = _v5.videoTracks.numTracks - 1; _v7 >= 0; _v7--) { var _v8 = _v5.videoTracks[_v7]; if (_v8.isMuted()) continue; for (var _v9 = 0; _v9 < _v8.clips.numItems; _v9++) { var _va = _v8.clips[_v9]; if (Number(_va.start.ticks) <= _v6 && Number(_va.end.ticks) > _v6 && !lumEst(_va) && coFilme(_va)) return { c: _va, p: _v7 }; } }
return null;
}
function lumFiche(_vb, _vc, _vd) { return { p: _vd, s: String(_vc.start.ticks), e: String(_vc.end.ticks), nom: _vc.name }; }
function lumPlan(_ve) {
try {
var _vf = app.project.activeSequence; if (!_vf) return rtJson({ err: "Ouvre une séquence d'abord." });
var _vg = Number(_vf.getPlayerPosition().ticks), _vh = [], _vi, _vj, _vk, _vl = null, _vm = 0, _vn;
for (_vi = 0; _vi < _vf.videoTracks.numTracks; _vi++) for (_vj = 0; _vj < _vf.videoTracks[_vi].clips.numItems; _vj++) { _vk = _vf.videoTracks[_vi].clips[_vj]; if (!_vk.isSelected()) continue; if (lumEst(_vk)) { _vm++; _vl = { piste: _vi, start: String(_vk.start.ticks), nom: _vk.name }; } else if (_ve && coFilme(_vk)) _vh.push(lumFiche(_vf, _vk, _vi)); }
if (!_ve) { _vn = lumDansPlan(_vf, _vg); if (_vn) _vh.push(lumFiche(_vf, _vn.c, _vn.p)); }
var _vo = ""; try { _vo = new File(app.project.path).parent.fsName; } catch (_vp) {}
return rtJson({ id: _vf.sequenceID, w: Number(_vf.frameSizeHorizontal), h: Number(_vf.frameSizeVertical), im: Number(_vf.timebase), fps: RT_TICKS / Number(_vf.timebase), pos: String(_vg), dossier: _vo, lum: _vm === 1 ? _vl : null, plans: _vh });
} catch (_vq) { return rtJson({ err: _vq.toString() + " (ligne " + _vq.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_vr, _vs) {
var _vt = app.project.activeSequence; if (rtSuite(_vt, Number(_vt.getPlayerPosition().ticks), 1, [_vr], "jpg", !_vs)) return;
if (lumJpg) { try {
var _vu = new File(_vr).fsName, _vv = new File(_vu + ".jpg"), _vw, _vx = new File(_vu), _vy = qe.project.getActiveSequence(); if (_vv.exists) _vv.remove(); _vy.exportFrameJPEG(_vy.CTI.timecode, _vu);
for (_vw = 0; _vw < 8; _vw++) { if (_vv.exists && _vv.length > 0) return; if (_vx.exists && _vx.length > 0 && _vx.rename(_vv.name)) return; $.sleep(40); }
} catch (_vz) {} lumJpg = false; }
rtPhotoPng(_vr);
}
function lumPhotos(_w0, _w1, _w2, _w3, _w4) {
var _w5 = app.project.activeSequence, _w6 = [], _w7 = "OK", _w8, _w9 = null, _wa, _wb, _wc;
try {
if (!_w5 || _w5.sequenceID !== _w0) return "ERR:La séquence a changé."; var _wd = coPlan(_w1, _w2); if (!_wd) return "ERR:Le plan a bougé, recommence.";
var _we = Number(_w5.timebase), _wf = Number(_wd.start.ticks), _wg = _wf + _w3[0] * _we, _wh = _wf + (_w3[_w3.length - 1] + 1) * _we; _w9 = _w5.getPlayerPosition().ticks;
for (_wa = _w1 + 1; _wa < _w5.videoTracks.numTracks; _wa++) for (_wb = 0; _wb < _w5.videoTracks[_wa].clips.numItems; _wb++) { _w8 = _w5.videoTracks[_wa].clips[_wb]; if (Number(_w8.start.ticks) < _wh && Number(_w8.end.ticks) > _wg && !rtOff(_w8) && !coEstBase(_w8)) { _w8.disabled = true; _w6.push(_w8); } }
app.enableQE(); var _wi = _w3[_w3.length - 1] - _w3[0] + 1, _wj = []; for (_wb = 0; _wb < _wi; _wb++) _wj.push(null); for (_wb = 0; _wb < _w3.length; _wb++) _wj[_w3[_wb] - _w3[0]] = _w4 + _w3[_wb];
if (_wi > 3 * _w3.length || !rtSuite(_w5, _wg, _wi, _wj, "jpg", true)) for (_wb = 0; _wb < _w3.length; _wb++) { _w5.setPlayerPosition(String(_wf + _w3[_wb] * _we)); lumPhoto(_w4 + _w3[_wb]); }
} catch (_wk) { _w7 = "ERR:" + _wk.toString(); }
for (_wc = 0; _wc < _w6.length; _wc++) try { _w6[_wc].disabled = false; } catch (_wl) {}
if (_w9 !== null) try { _w5.setPlayerPosition(String(_w9)); } catch (_wm) {}
return _w7;
}
function lumItem(_wn) {
var _wo = app.project.rootItem, _wp = null, _wq, _wr = new File(_wn).fsName; for (_wq = 0; _wq < _wo.children.numItems; _wq++) if (_wo.children[_wq].name === "RED LUMIÈRES" && _wo.children[_wq].type === 2) _wp = _wo.children[_wq];
if (!_wp) _wp = _wo.createBin("RED LUMIÈRES");
function _ws() { for (var _wu = _wp.children.numItems - 1; _wu >= 0; _wu--) try { if (new File(_wp.children[_wu].getMediaPath()).fsName === _wr) return _wp.children[_wu]; } catch (_wv) {} return null; }
var _wt = _ws(); if (_wt) return _wt; if (!new File(_wn).exists) return null; app.project.importFiles([_wr], true, _wp, false); return _ws();
}
function lumTrouve(_ww, _wx) { if (!_wx || _wx.piste >= _ww.videoTracks.numTracks) return null; var _wy = _ww.videoTracks[_wx.piste].clips; for (var _wz = 0; _wz < _wy.numItems; _wz++) if (String(_wy[_wz].start.ticks) === String(_wx.start) && lumEst(_wy[_wz])) return _wy[_wz]; return null; }
function lumGlow(_x0, _x1, _x2) {
var _x3 = app.project.activeSequence, _x4, _x5, _x6, _x7 = Number(_x1), _x8 = Number(_x2), _x9, _xa; for (_x4 = _x0 + 1; _x4 < _x3.videoTracks.numTracks; _x4++) { _x6 = _x3.videoTracks[_x4].clips; var _xb = false; for (_x5 = 0; _x5 < _x6.numItems; _x5++) { _x9 = _x6[_x5]; _xa = Math.min(_x8, Number(_x9.end.ticks)) - Math.max(_x7, Number(_x9.start.ticks)); if (_xa <= 0) continue; if (_x9.name === LUM_NOM + "Glow" && _xa > (_x8 - _x7) / 2 && _xa > (Number(_x9.end.ticks) - Number(_x9.start.ticks)) / 2) return "OK:" + rtJson({ piste: _x4, start: String(_x9.start.ticks) }); if (!lumEst(_x9) && coFilme(_x9) && Math.abs(Number(_x9.start.ticks) - _x7) < Number(_x3.timebase)) _xb = true; } if (_xb) break; } return "OK:null";
}
function lumLa(_xc) { return lumTrouve(app.project.activeSequence, _xc) ? "OK:1" : "OK:0"; }
function lumPose(_xd) {
var _xe = null;
try {
var _xf = app.project.activeSequence, _xg, _xh, _xi; if (!_xf || _xf.sequenceID !== _xd.id) return "ERR:La séquence a changé."; var _xj = coPlan(_xd.p, _xd.s); if (!_xj) return "ERR:Le plan a bougé, recommence.";
var _xk = _xd.suite ? poItem(_xd.f, true, RT_TICKS / Number(_xf.timebase)) : lumItem(_xd.f); if (!_xk) return "ERR:Image de lumière introuvable.";
var _xl = Number(_xf.timebase), _xm = Number(_xj.start.ticks), _xn = Number(_xj.end.ticks), _xo = lumTrouve(_xf, _xd.ancien), _xp = _xo ? _xd.ancien.piste : -1; if (_xo) _xo.remove(false, false);
_xk.setInPoint(0, 4); _xk.setOutPoint((_xn - _xm - _xl / 4) / RT_TICKS, 4); var _xq = _xn;
function _xr(_y0) { var _y1 = _xf.videoTracks[_y0]; if (_y1.isLocked() || _y1.isMuted()) return false; for (var _y2 = 0; _y2 < _y1.clips.numItems; _y2++) if (Number(_y1.clips[_y2].start.ticks) < Math.max(_xn, _xq) - _xl / 2 && Number(_y1.clips[_y2].end.ticks) > _xm + _xl / 2) return false; return true; }
var _xs = _xp > _xd.p && _xr(_xp) ? _xp : -1; for (_xh = _xd.p + 1; _xh < _xf.videoTracks.numTracks && _xs < 0; _xh++) if (_xr(_xh)) _xs = _xh;
if (_xs < 0) { app.enableQE(); var _xt = _xf.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _xt, 0); if (_xf.videoTracks.numTracks <= _xt) return "ERR:Ajoute une piste vidéo libre au-dessus."; _xs = _xt; }
var _xu = _xf.videoTracks[_xs]; _xu.overwriteClip(_xk, rtT(_xm)); for (_xi = 0; _xi < _xu.clips.numItems; _xi++) if (Math.abs(Number(_xu.clips[_xi].start.ticks) - _xm) < _xl / 2) _xe = _xu.clips[_xi]; if (!_xe) return "ERR:Lumière non posée.";
_xe.end = rtT(_xn); if (Math.abs(Number(_xe.end.ticks) - _xn) > _xl) { _xe.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_xe.name = LUM_NOM + _xd.nom; var _xv = _xe.components[0], _xw = _xe.components[1], _xx = Number(_xe.inPoint.ticks);
_xv.properties[1].setValue(22, false); _xw.properties[1].setValue(_xd.ech, false); _xw.properties[4].setValue(_xd.rot, false);
function _xy(_y3, _y4, _y5) { if (_y4.length === 1) { _y3.setValue(_y5(_y4[0]), false); return; } _y3.setTimeVarying(true); for (var _y6 = 0; _y6 < _y4.length; _y6++) { var _y7 = new Time(); _y7.ticks = String(Math.round(_xx + _y4[_y6][0] * _xl)); _y3.addKey(_y7); _y3.setValueAtKey(_y7, _y5(_y4[_y6]), _y6 === _y4.length - 1); } }
_xy(_xv.properties[0], _xd.V, function (_y8) { return _y8[1]; }); _xy(_xw.properties[0], _xd.P, function (_y9) { return [_y9[1], _y9[2]]; });
try { var _xz = _xf.getSelection(); for (_xg = 0; _xz && _xg < _xz.length; _xg++) _xz[_xg].setSelected(false, false); _xe.setSelected(false, true); } catch (_ya) {}
return "OK:" + _xs + "/" + _xe.start.ticks;
} catch (_yb) { try { if (_xe) _xe.remove(false, false); } catch (_yc) {} return "ERR:" + _yb.toString() + " (ligne " + _yb.line + ")"; }
}
function lumEnleve() {
try {
var _yd = app.project.activeSequence, _ye = 0, _yf, _yg, _yh; if (!_yd) return "ERR:Ouvre une séquence d'abord."; var _yi = Number(_yd.getPlayerPosition().ticks);
for (_yf = _yd.videoTracks.numTracks - 1; _yf >= 0; _yf--) for (_yg = _yd.videoTracks[_yf].clips.numItems - 1; _yg >= 0; _yg--) { _yh = _yd.videoTracks[_yf].clips[_yg]; if (lumEst(_yh) && _yh.isSelected()) { _yh.remove(false, false); _ye++; } }
for (_yf = _yd.videoTracks.numTracks - 1; _yf >= 0 && !_ye; _yf--) for (_yg = 0; _yg < _yd.videoTracks[_yf].clips.numItems; _yg++) { _yh = _yd.videoTracks[_yf].clips[_yg]; if (lumEst(_yh) && Number(_yh.start.ticks) <= _yi && Number(_yh.end.ticks) > _yi) { _yh.remove(false, false); _ye++; break; } }
return "OK:" + _ye;
} catch (_yj) { return "ERR:" + _yj.toString(); }
}
function cbCouleur(_yk) { try { var _yl = _yk.getColorValue(); return !!_yl && _yl.length === 4; } catch (_ym) { return false; } }
function cbPlan(_yn, _yo, _yp) {
var _yq = { p: _yo, s: String(_yn.start.ticks), nom: _yn.name, P: [] }, _yr, _ys, _yt, _yu, _yv, _yw, _yx, _yy = 1, _yz = false; try { _yy = Math.abs(_yn.getSpeed()) || 1; _yz = !!_yn.isSpeedReversed(); } catch (_z0) {}
_yq.v = _yy; _yq.tete = String(Math.round(Number(_yn.inPoint.ticks) + _yy * (_yz ? Number(_yn.end.ticks) - _yp : _yp - Number(_yn.start.ticks))));
for (_yr = 0; _yr < _yn.components.numItems; _yr++) for (_ys = 0; _ys < _yn.components[_yr].properties.numItems; _ys++) {
_yv = _yn.components[_yr].properties[_ys]; try { if (!_yv.isTimeVarying()) continue; _yu = _yv.getKeys(); if (!_yu || _yu.length < 2) continue; if (cbCouleur(_yv)) continue; _yx = []; for (_yt = 0; _yt < _yu.length && _yx; _yt++) { _yw = _yv.getValueAtKey(_yu[_yt]); if (typeof _yw === "number") _yx.push([String(_yu[_yt].ticks), _yw]); else if (_yw && _yw.length === 2 && typeof _yw[0] === "number") _yx.push([String(_yu[_yt].ticks), [_yw[0], _yw[1]]]); else _yx = null; } if (_yx) _yq.P.push({ c: _yr, i: _ys, m: _yn.components[_yr].matchName, n: _yv.displayName, K: _yx }); } catch (_z1) {}
}
return _yq;
}
function cbNous(_z2) { return rtEstRed(_z2) || lumEst(_z2) || poEst(_z2) || /^3D( ·| FOND)/.test(_z2.name); }
function cbLit() {
try {
var _z3 = app.project.activeSequence, _z4 = [], _z5, _z6, _z7, _z8, _z9 = 0; if (!_z3) return rtJson({ err: "Ouvre une séquence d'abord." }); var _za = Number(_z3.getPlayerPosition().ticks);
for (_z5 = 0; _z5 < _z3.videoTracks.numTracks; _z5++) for (_z6 = 0; _z6 < _z3.videoTracks[_z5].clips.numItems && _z4.length < 40; _z6++) { _z7 = _z3.videoTracks[_z5].clips[_z6]; if (_z7.isSelected() && !cbNous(_z7)) { _z9++; _z8 = cbPlan(_z7, _z5, _za); if (_z8.P.length) _z4.push(_z8); } }
for (_z5 = _z3.videoTracks.numTracks - 1; _z5 >= 0 && !_z9 && !_z4.length; _z5--) if (!_z3.videoTracks[_z5].isMuted()) for (_z6 = 0; _z6 < _z3.videoTracks[_z5].clips.numItems; _z6++) { _z7 = _z3.videoTracks[_z5].clips[_z6]; if (Number(_z7.start.ticks) <= _za && Number(_z7.end.ticks) > _za && !cbNous(_z7) && !rtOff(_z7)) { _z8 = cbPlan(_z7, _z5, _za); if (_z8.P.length) { _z4.push(_z8); break; } } }
return rtJson({ id: _z3.sequenceID, im: Number(_z3.timebase), choix: _z9, L: _z4 });
} catch (_zb) { return rtJson({ err: _zb.toString() + " (ligne " + _zb.line + ")" }); }
}
function cbPose(_zc) {
try {
var _zd = app.project.activeSequence; if (!_zd || _zd.sequenceID !== _zc.id) return "ERR:La séquence a changé."; var _ze = _zd.videoTracks[_zc.p].clips, _zf = null, _zg, _zh, _zi = 0; for (_zg = 0; _zg < _ze.numItems; _zg++) if (String(_ze[_zg].start.ticks) === String(_zc.s)) _zf = _ze[_zg];
var _zj = _zf && _zf.components[_zc.c]; if (!_zj || _zj.matchName !== _zc.m) return "ERR:Le plan a changé, recommence."; var _zk = _zj.properties[_zc.i], _zl = Number(_zd.timebase) / 4;
function _zm(_zw) { var _zx = new Time(); _zx.ticks = String(Math.round(_zw)); return _zx; }
var _zn = _zk.getKeys(), _zo = []; for (_zh = 0; _zh < _zn.length; _zh++) _zo.push(Number(_zn[_zh].ticks));
try {
for (_zg = 0; _zg < _zc.S.length; _zg++) { var _zp = _zc.S[_zg], _zq = Number(_zp[0]), _zr = Number(_zp[1]), _zs = false; for (_zh = 0; _zh < _zo.length; _zh++) if (_zo[_zh] > _zq + _zl && _zo[_zh] < _zr - _zl) { _zs = true; break; } if (_zs) _zk.removeKeyRange(_zm(_zq + _zl), _zm(_zr - _zl), false); for (_zh = 0; _zh < _zp[2].length; _zh++) { var _zt = _zm(_zp[2][_zh][0]); _zk.addKey(_zt); _zk.setValueAtKey(_zt, _zp[2][_zh][1], false); _zi++; } }
} catch (_zy) {
for (_zh = 0; _zh <= _zg && _zh < _zc.S.length; _zh++) try { _zk.removeKeyRange(_zm(Number(_zc.S[_zh][0]) + _zl), _zm(Number(_zc.S[_zh][1]) - _zl), false); } catch (_zz) {} throw _zy;
}
_zn = _zk.getKeys(); _zk.setValueAtKey(_zn[0], _zk.getValueAtKey(_zn[0]), true); var _zu = []; for (_zh = 0; _zh < _zn.length; _zh++) { var _zv = _zk.getValueAtKey(_zn[_zh]); _zu.push([String(_zn[_zh].ticks), typeof _zv === "number" ? _zv : [_zv[0], _zv[1]]]); } return "OK:" + rtJson(_zu);
} catch (_100) { return "ERR:" + _100.toString() + " (ligne " + _100.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_101) { return _101.name.indexOf(D3_NOM) === 0 || _101.name.indexOf(D3_FOND) === 0; }
function d3Sous(_102) {
var _103 = Number(_102.getPlayerPosition().ticks), _104, _105, _106, _107, _108 = null, _109 = null;
for (_107 = 0; _107 < 2 && !_108; _107++) for (_104 = _102.videoTracks.numTracks - 1; _104 >= 0 && !_108; _104--) for (_105 = 0; _105 < _102.videoTracks[_104].clips.numItems; _105++) { _106 = _102.videoTracks[_104].clips[_105]; if (_106.name.indexOf(D3_NOM) === 0 && (_107 ? Number(_106.start.ticks) <= _103 && Number(_106.end.ticks) > _103 : _106.isSelected())) { _108 = { c: _106, p: _104 }; break; } }
for (_104 = _102.videoTracks.numTracks - 1, _107 = null; _104 >= 0 && !_107; _104--) for (_105 = 0; _105 < _102.videoTracks[_104].clips.numItems; _105++) { _106 = _102.videoTracks[_104].clips[_105]; if (_106.name.indexOf(D3_FOND) === 0 && _106.isSelected()) { _107 = _106; break; } }
if (_107 && !(_108 && _108.c.isSelected())) for (_104 = 0; _104 < _102.videoTracks.numTracks; _104++) for (_105 = 0; _105 < _102.videoTracks[_104].clips.numItems; _105++) { _106 = _102.videoTracks[_104].clips[_105]; if (_106.name.indexOf(D3_NOM) === 0 && String(_106.start.ticks) === String(_107.start.ticks)) _108 = { c: _106, p: _104 }; }
if (!_108) return null;
var _10a = [_108.c], _10b = /\((\d+)\/(\d+)\)$/.exec(_108.c.name), _10c = true, _10d = _102.videoTracks[_108.p].clips, _10e;
while (_10b && _10c) { _10c = false; for (_105 = 0; _105 < _10d.numItems; _105++) { _106 = _10d[_105]; _10e = /\((\d+)\/(\d+)\)$/.exec(_106.name); if (!_10e || _10e[2] !== _10b[2] || _106.name.indexOf(D3_NOM) !== 0) continue; if (String(_106.end.ticks) === String(_10a[0].start.ticks) && Number(_10e[1]) === Number(/\((\d+)\//.exec(_10a[0].name)[1]) - 1) { _10a.unshift(_106); _10c = true; } else if (String(_106.start.ticks) === String(_10a[_10a.length - 1].end.ticks) && Number(_10e[1]) === Number(/\((\d+)\//.exec(_10a[_10a.length - 1].name)[1]) + 1) { _10a.push(_106); _10c = true; } } }
for (_104 = _108.p - 1; _104 >= 0 && !_109; _104--) for (_105 = 0; _105 < _102.videoTracks[_104].clips.numItems; _105++) { _106 = _102.videoTracks[_104].clips[_105]; if (_106.name.indexOf(D3_FOND) === 0 && String(_106.start.ticks) === String(_10a[0].start.ticks)) { _109 = { c: _106, p: _104 }; break; } }
return { o: { c: _10a[0], p: _108.p }, f: _109, S: _10a };
}
function d3Info() {
try {
var _10f = app.project.activeSequence; if (!_10f) return rtJson({ err: "Ouvre une séquence d'abord." }); var _10g = "", _10h = d3Sous(_10f); try { _10g = new File(app.project.path).parent.fsName; } catch (_10i) {}
return rtJson({ id: _10f.sequenceID, w: Number(_10f.frameSizeHorizontal), h: Number(_10f.frameSizeVertical), fps: RT_TICKS / Number(_10f.timebase), dossier: _10g, sur: _10h ? _10h.o.c.name : "", modele: !!rtModele(_10f) });
} catch (_10j) { return rtJson({ err: _10j.toString() + " (ligne " + _10j.line + ")" }); }
}
function d3Suit(_10k) {
try {
var _10l = app.project.activeSequence, _10m, _10n = null, _10o, _10p; if (!_10l) return "NON"; try { _10m = _10l.getSelection(); if (_10m && _10m.length) _10n = _10m[0]; } catch (_10q) {}
_10o = _10l.sequenceID + "|" + _10l.getPlayerPosition().ticks + "|" + (_10n ? _10n.nodeId + "|" + _10n.start.ticks + "|" + _10m.length : ""); if (_10o === _10k) return "=";
_10p = d3Sous(_10l); return rtJson({ cle: _10o, seq: _10l.sequenceID, pos: _10l.getPlayerPosition().seconds, im: Number(_10l.timebase) / RT_TICKS, sur: _10p ? { id: String(_10p.S[0].nodeId), nom: _10p.S[0].name, t0: _10p.S[0].start.seconds, choisi: !!(_10n && d3Est(_10n)) } : null });
} catch (_10r) { return "NON"; }
}
function d3Audio(_10s, _10t) {
try {
var _10u = app.project.activeSequence, _10v = [], _10w = {}, _10x, _10y, _10z, _110, _111, _112; for (_10x = 0; _10x < _10u.audioTracks.numTracks; _10x++) { if (_10u.audioTracks[_10x].isMuted()) continue;
for (_10y = 0; _10y < _10u.audioTracks[_10x].clips.numItems; _10y++) { _10z = _10u.audioTracks[_10x].clips[_10y]; if (_10z.start.seconds >= _10t || _10z.end.seconds <= _10s || rtOff(_10z)) continue; _110 = ""; try { _110 = String(_10z.projectItem.getMediaPath()); } catch (_113) {} if (!_110) continue; _111 = _110 + "|" + _10z.start.ticks; if (_10w[_111]) continue; _10w[_111] = 1; _112 = 1; try { _112 = Number(_10z.getSpeed()) || 1; } catch (_114) {} _10v.push({ f: _110, a: _10z.start.seconds, b: _10z.end.seconds, e: _10z.inPoint.seconds, v: _112 }); } }
return rtJson({ L: _10v });
} catch (_115) { return "ERR:" + _115.toString(); }
}
function d3Retire(_116) { for (var _117 = _116.S.length - 1; _117 >= 0; _117--) _116.S[_117].remove(false, false); if (_116.f) _116.f.c.remove(false, false); }
function d3Item(_118) {
var _119 = app.project.rootItem, _11a = null, _11b, _11c = new File(_118).fsName; for (_11b = 0; _11b < _119.children.numItems; _11b++) if (_119.children[_11b].name === "RED 3D" && _119.children[_11b].type === 2) _11a = _119.children[_11b];
if (!_11a) _11a = _119.createBin("RED 3D");
function _11d() { for (var _11f = _11a.children.numItems - 1; _11f >= 0; _11f--) try { if (new File(_11a.children[_11f].getMediaPath()).fsName === _11c) return _11a.children[_11f]; } catch (_11g) {} return null; }
var _11e = _11d(); if (_11e) return _11e; if (!new File(_118).exists) return null; app.project.importFiles([_11c], true, _11a, false); return _11d();
}
function d3Vue(_11h) {
var _11i = app.project.activeSequence, _11j = null, _11k = "OK"; if (!_11i) return "ERR:Ouvre une séquence d'abord.";
try {
var _11l = Number(_11i.timebase), _11m = Number(_11i.getPlayerPosition().ticks), _11n, _11o, _11p, _11q = [], _11r, _11s, _11t, _11u;
for (_11n = 0; _11n < _11i.videoTracks.numTracks; _11n++) for (_11o = 0; _11o < _11i.videoTracks[_11n].clips.numItems; _11o++) { _11p = _11i.videoTracks[_11n].clips[_11o]; if (d3Est(_11p) && !rtOff(_11p)) _11q.push([Number(_11p.start.ticks), Number(_11p.end.ticks)]); }
function _11v(_11w) { for (var _11x = 0; _11x < _11q.length; _11x++) if (_11q[_11x][0] <= _11w && _11q[_11x][1] > _11w) return _11q[_11x]; return null; }
for (_11s = 0; _11s < 2; _11s++) { _11r = _11m; _11t = 0; while ((_11u = _11v(_11r)) && _11t++ < 200) _11r = _11s ? _11u[1] : _11u[0] - _11l; if (_11r >= 0 && _11r < Number(_11i.end) && !_11v(_11r)) break; _11r = _11m; }
app.enableQE(); if (_11r !== _11m) { _11j = _11i.getPlayerPosition().ticks; _11i.setPlayerPosition(String(_11r)); }
lumPhoto(_11h);
} catch (_11y) { _11k = "ERR:" + _11y.toString(); }
if (_11j !== null) _11i.setPlayerPosition(_11j);
return _11k;
}
function d3Pistes(_11z, _120, _121, _122) {
var _123 = Number(_11z.timebase), _124 = -1, _125 = [], _126, _127, _128;
for (_126 = 0; _126 < _11z.videoTracks.numTracks; _126++) for (_127 = 0; _127 < _11z.videoTracks[_126].clips.numItems; _127++) { _128 = _11z.videoTracks[_126].clips[_127]; if (Number(_128.start.ticks) < _121 - _123 / 2 && Number(_128.end.ticks) > _120 + _123 / 2) _124 = _126; }
for (_126 = _124 + 1; _126 < _11z.videoTracks.numTracks && _125.length < _122; _126++) if (!_11z.videoTracks[_126].isLocked() && !_11z.videoTracks[_126].isMuted()) _125.push(_126);
while (_125.length < _122) { app.enableQE(); var _129 = _11z.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _129, 0); if (_11z.videoTracks.numTracks <= _129) return null; _125.push(_129); }
return _125;
}
function d3Scene(_12a) {
var _12b = null, _12c;
try {
var _12d = app.project.activeSequence, _12e, _12f; if (!_12d || _12d.sequenceID !== _12a.id) return "ERR:La séquence a changé."; var _12g = d3Item(_12a.fo); if (!_12g) return "ERR:Fichier de la scène introuvable.";
var _12h = Number(_12d.timebase), _12i = Math.round(Number(_12d.getPlayerPosition().ticks) / _12h) - _12a.avance, _12j = _12i * _12h, _12k, _12l, _12m, _12n, _12o;
if (_12a.remplace) { _12f = d3Sous(_12d); if (!_12f) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _12j = Number(_12f.o.c.start.ticks); }
else if (_12i < 0) return "ERR:Il manque " + (-_12i) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_12f) d3Retire(_12f);
_12k = _12j + _12a.n * _12h; _12l = d3Pistes(_12d, _12j, _12k, 1); if (!_12l) return "ERR:Ajoute une piste vidéo libre au-dessus."; _12m = _12d.videoTracks[_12l[0]];
_12g.setInPoint(0, 4); _12g.setOutPoint((_12a.n * _12h - _12h / 4) / RT_TICKS, 4); _12m.overwriteClip(_12g, rtT(_12j)); for (_12c = 0; _12c < _12m.clips.numItems; _12c++) if (Math.abs(Number(_12m.clips[_12c].start.ticks) - _12j) < _12h / 2) _12b = _12m.clips[_12c];
if (!_12b) return "ERR:Scène non posée."; _12b.end = rtT(_12k); if (Math.abs(Number(_12b.end.ticks) - _12k) > _12h) throw new Error("Longueur refusée par Premiere."); _12b.name = D3_NOM + _12a.nom;
if (_12a.fondu > 0) { _12n = _12b.components[0].properties[0]; _12n.setTimeVarying(true); for (_12c = 0; _12c < 2; _12c++) { _12o = new Time(); _12o.ticks = String(Math.round(Number(_12b.inPoint.ticks) + (_12c ? _12a.n - 1 : Math.max(0, _12a.n - 1 - _12a.fondu)) * _12h)); _12n.addKey(_12o); _12n.setValueAtKey(_12o, _12c ? 0 : 100, false); } }
try { var _12p = _12d.getSelection(); for (_12e = 0; _12p && _12e < _12p.length; _12e++) _12p[_12e].setSelected(false, false); } catch (_12q) {} _12b.components[1].properties[1].setValue(_12a.ech, true);
return "OK:" + _12l[0];
} catch (_12r) { if (_12b) try { _12b.remove(false, false); } catch (_12s) {} return "ERR:" + _12r.toString() + " (ligne " + _12r.line + ")"; }
}
function d3Pose(_12t) {
var _12u = [];
try {
var _12v = app.project.activeSequence, _12w, _12x, _12y; if (!_12v || _12v.sequenceID !== _12t.id) return "ERR:La séquence a changé.";
var _12z, _130, _131 = _12t.ff ? d3Item(_12t.ff) : (_12t.deco ? rtModele(_12v) : null); for (_12w = 0; _12w < _12t.L.length; _12w++) if (!(_12t.L[_12w].it = d3Item(_12t.L[_12w].fo))) return "ERR:Fichier de l'objet introuvable : " + _12t.L[_12w].nom; if (_12t.ff && !_131) return "ERR:Fichier du fond introuvable."; if (_12t.deco && !_131) return "ERR:Calque modèle absent."; if (_12t.deco) rtRepere(_131);
var _132 = Number(_12v.timebase), _133 = RT_TICKS, _134 = Math.round(Number(_12v.getPlayerPosition().ticks) / _132) * _132, _135 = _12t.n, _136 = null, _137 = [], _138 = [];
if (_12t.remplace) { var _139 = d3Sous(_12v); if (!_139) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _134 = Number(_139.o.c.start.ticks); try { _136 = _139.o.c.components[1].properties[0].isTimeVarying() ? null : _139.o.c.components[1].properties[0].getValue(); } catch (_13u) {} d3Retire(_139); }
var _13a = _134 + _135 * _132;
var _13b = _131 ? 2 : 1; _137 = d3Pistes(_12v, _134, _13a, _13b); if (!_137) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _13c(_13v, _13w, _13x, _13y, _13z, _140) {
var _141 = _134 + _13z * _132, _142; _142 = _141 + _140 * _132;
_13v.setInPoint(_13y, 4); _13v.setOutPoint(_13y + (_140 * _132 - _132 / 4) / _133, 4); var _143 = _12v.videoTracks[_13w], _144 = null, _145; _143.overwriteClip(_13v, rtT(_141)); for (_145 = 0; _145 < _143.clips.numItems; _145++) if (Math.abs(Number(_143.clips[_145].start.ticks) - _141) < _132 / 2) _144 = _143.clips[_145];
if (!_144) throw new Error("Objet non posé."); _12u.push(_144); _144.end = rtT(_142); if (Math.abs(Number(_144.end.ticks) - _142) > _132) throw new Error("Longueur refusée par Premiere."); _144.name = _13x; return _144;
}
function _13d(_146, _147, _148) { var _149 = coEffet(RT_FX[_148][1]), _14a = _149 ? coPoseFx(_146, _147, _149) : null; if (!_14a || _14a.matchName !== RT_FX[_148][0]) { _138.push(RT_FX[_148][1][0]); return null; } return _14a; }
function _13e(_14b) { for (var _14c = 1; _14c < _130.length; _14c++) if (Math.abs(_130[_14c][_14b] - _130[0][_14b]) > 1e-3) return true; return false; }
function _13f(_14d, _14e, _14f, _14g) {
var _14h = Number(_14e.inPoint.ticks), _14i, _14j, _14k = false; for (_14i = 0; _14i < _14f.length; _14i++) if (_13e(_14f[_14i])) _14k = true; if (!_14k) { _14d.setValue(_14g(_130[0]), false); return; }
_14d.setTimeVarying(true); for (_14i = 0; _14i < _130.length; _14i++) { _14j = new Time(); _14j.ticks = String(Math.round(_14h + _130[_14i][0] * _132)); _14d.addKey(_14j); _14d.setValueAtKey(_14j, _14g(_130[_14i]), false); }
}
function _13g(_14l, _14m) { if (!_13e(6) && !(_130[0][6] > 0)) return; var _14n = _13d(_14l, _14m, "teinte"); if (!_14n) return; _14n.properties[0].setColorValue(255, 255, 255, 255, false); _14n.properties[1].setColorValue(255, 255, 255, 255, false); _13f(_14n.properties[2], _14l, [6], function (_14o) { return _14o[6]; }); }
if (_12t.deco) {
var _13h = _13c(_131, _137[0], D3_FOND, RT_REPERE, 0, _135), _13i;
function _13j(_14p, _14q) { var _14r = Number(_13h.inPoint.ticks), _14s = _12t.deco.K, _14t, _14u; if (_135 < 3) { _14p.setValue(_14q(1), false); return; } _14p.setTimeVarying(true); for (_14t = 0; _14t < _14s.length; _14t++) { if (_14t && _14t < _14s.length - 1 && _14s[_14t - 1] === _14s[_14t] && _14s[_14t + 1] === _14s[_14t]) continue; _14u = new Time(); _14u.ticks = String(Math.round(_14r + _14t * _132)); _14p.addKey(_14u); _14p.setValueAtKey(_14u, _14q(_14s[_14t]), false); } }
if (_12t.deco.sombre > 0 && (_13i = _13d(_13h, _137[0], "niveaux"))) { _13j(_13i.properties[2], function (_14v) { return 16 * _14v * _12t.deco.sombre; }); _13j(_13i.properties[3], function (_14w) { return 255 - 239 * _14w * _12t.deco.sombre; }); }
if (_12t.deco.flou > 0 && (_13i = _13d(_13h, _137[0], "flou"))) { _13i.properties[2].setValue(true, false); _13j(_13i.properties[0], function (_14x) { return _14x * _12t.deco.flou; }); }
} else if (_131) { _130 = _12t.K; var _13k = _13c(_131, _137[0], D3_FOND, 0, 0, _135), _13l = _13k.components[1].properties[1], _13m = Number(_13k.inPoint.ticks), _13n, _13o; _13g(_13k, _137[0]); if (_135 < 3) _13l.setValue(_12t.echF * 1.04, false); else { _13l.setTimeVarying(true); for (_13n = 0; _13n < 2; _13n++) { _13o = new Time(); _13o.ticks = String(Math.round(_13m + _13n * (_135 - 1) * _132)); _13l.addKey(_13o); _13l.setValueAtKey(_13o, _12t.echF * (1.04 + _13n * 0.04 * _135 * _132 / _133), false); } } }
var _13p = _137[_13b - 1], _13q, _13r;
for (_12z = 0; _12z < _12t.L.length; _12z++) {
_130 = _12t.L[_12z].K; _13q = _13c(_12t.L[_12z].it, _13p, D3_NOM + _12t.L[_12z].nom, _12t.deb || 0, _12t.L[_12z].d, _12t.L[_12z].n); _13q.components[1].properties[1].setValue(_12t.ech, false); if (_136) try { _13q.components[1].properties[0].setValue(_136, false); } catch (_14y) {}
if (_12t.plein) { if (_13r = _13d(_13q, _13p, "teinte")) { _13r.properties[0].setColorValue(255, _12t.plein[0], _12t.plein[1], _12t.plein[2], false); _13r.properties[1].setColorValue(255, _12t.plein[0], _12t.plein[1], _12t.plein[2], false); _13r.properties[2].setValue(100, false); } }
else if (_12t.reflet > 0 && (_13r = _13d(_13q, _13p, "teinte"))) { _13r.properties[0].setColorValue(255, 0, 0, 0, false); _13r.properties[1].setColorValue(255, _12t.coul[0], _12t.coul[1], _12t.coul[2], false); _13r.properties[2].setValue(_12t.reflet, false); }
_13g(_13q, _13p);
if (_13e(7) && (_13r = _13d(_13q, _13p, "flou"))) _13f(_13r.properties[0], _13q, [7], function (_14z) { return _14z[7]; });
if (_12t.ombre > 0 && (_13r = _13d(_13q, _13p, "ombre"))) { _13r.properties[0].setColorValue(255, 0, 0, 0, false); _13r.properties[1].setValue(_12t.ombre * 2.55, false); _13r.properties[2].setValue(180 - (_12t.miroir ? -1 : 1) * (_12t.angle || 0), false); _13r.properties[3].setValue(28, false); _13r.properties[4].setValue(60, false); }
if ((_13e(1) || _13e(2) || _13e(3) || _13e(4) || _13e(8) || Math.abs(_130[0][8] - 1) > 0.001 || Math.abs(_130[0][3] - 100) > 0.01 || Math.abs(_130[0][4]) > 0.01 || _130[0][1] || _130[0][2] || _12t.miroir) && (_13r = _13d(_13q, _13p, "transfo"))) {
_13r.properties[0].setValue([0.5, 0.5], false); _13r.properties[2].setValue(false, false); _13r.properties[9].setValue(false, false); _13r.properties[10].setValue(200, false);
_13f(_13r.properties[1], _13q, [1, 2], function (_150) { return [0.5 + _150[1], 0.5 + _150[2]]; }); _13f(_13r.properties[3], _13q, [3], function (_151) { return Math.max(0.01, _151[3]); }); _13f(_13r.properties[4], _13q, [3, 8], function (_152) { var _153 = _152[3] * _152[8] * (_12t.miroir ? -1 : 1); return Math.abs(_153) < 0.01 ? 0.01 : _153; }); _13f(_13r.properties[7], _13q, [4], function (_154) { return _154[4]; });
}
if (_13e(5)) _13f(_13q.components[0].properties[0], _13q, [5], function (_155) { return _155[5]; });
}
try { var _13s = _12v.getSelection(); for (_12w = 0; _13s && _12w < _13s.length; _12w++) _13s[_12w].setSelected(false, false); } catch (_156) {} _13q.components[1].properties[1].setValue(_12t.ech, true);
for (_12w = _138.length - 1; _12w > 0; _12w--) for (_12x = 0; _12x < _12w; _12x++) if (_138[_12x] === _138[_12w]) { _138.splice(_12w, 1); break; } return "OK:" + _13p + "/" + _138.join(", ");
} catch (_157) { for (var _13t = 0; _13t < _12u.length; _13t++) try { _12u[_13t].remove(false, false); } catch (_158) {} return "ERR:" + _157.toString() + " (ligne " + _157.line + ")"; }
}
function d3Enleve() {
try { var _159 = app.project.activeSequence; if (!_159) return "ERR:Ouvre une séquence d'abord."; var _15a = d3Sous(_159); if (!_15a) return "OK:0"; d3Retire(_15a); return "OK:" + _15a.S.length; } catch (_15b) { return "ERR:" + _15b.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_15c) { return _15c.name.indexOf(PO_NOM) === 0 || _15c.name.indexOf(PO_OVE) === 0; }
function poSous(_15d) {
var _15e = Number(_15d.getPlayerPosition().ticks), _15f = null, _15g, _15h, _15i, _15j, _15k, _15l, _15m = true;
for (_15g = 0; _15g < 2 && !_15f; _15g++) for (_15h = _15d.videoTracks.numTracks - 1; _15h >= 0 && !_15f; _15h--) for (_15i = 0; _15i < _15d.videoTracks[_15h].clips.numItems; _15i++) { _15j = _15d.videoTracks[_15h].clips[_15i]; if (poEst(_15j) && (_15g ? Number(_15j.start.ticks) <= _15e && Number(_15j.end.ticks) > _15e : _15j.isSelected())) { _15f = { c: _15j, p: _15h }; break; } }
if (!_15f) return null; _15l = [_15f.c]; _15k = _15d.videoTracks[_15f.p].clips;
while (_15m) { _15m = false; for (_15i = 0; _15i < _15k.numItems; _15i++) { _15j = _15k[_15i]; if (_15j.name !== _15f.c.name || _15j.projectItem.nodeId !== _15f.c.projectItem.nodeId) continue; if (String(_15j.end.ticks) === String(_15l[0].start.ticks)) { _15l.unshift(_15j); _15m = true; } else if (String(_15j.start.ticks) === String(_15l[_15l.length - 1].end.ticks)) { _15l.push(_15j); _15m = true; } } }
return { S: _15l, p: _15f.p };
}
function poIci() {
try { var _15n = app.project.activeSequence, _15o = Number(_15n.getPlayerPosition().ticks), _15p = "OK:", _15q, _15r, _15s; for (_15q = 0; _15q < _15n.videoTracks.numTracks; _15q++) for (_15r = 0; _15r < _15n.videoTracks[_15q].clips.numItems; _15r++) { _15s = _15n.videoTracks[_15q].clips[_15r]; if (Number(_15s.start.ticks) <= _15o && Number(_15s.end.ticks) > _15o && !rtOff(_15s)) { if (lumEst(_15s)) _15p += "L"; else if (poEst(_15s)) _15p += "P"; } } return _15p; } catch (_15t) { return "OK:"; }
}
function poInfo() {
try {
var _15u = app.project.activeSequence, _15v, _15w = ""; if (!_15u) return "NON"; _15v = poSous(_15u); if (!_15v) return "RIEN"; try { _15w = new File(_15v.S[0].projectItem.getMediaPath()).name; } catch (_15x) {}
return rtJson({ nom: _15v.S[0].name, f: decodeURIComponent(_15w), s: String(_15v.S[0].start.ticks), e: String(_15v.S[_15v.S.length - 1].end.ticks), op: Number(_15v.S[0].components[0].properties[0].getValue()) });
} catch (_15y) { return "NON"; }
}
function poItem(_15z, _160, _161) {
var _162 = app.project.rootItem, _163 = null, _164, _165 = new File(_15z).fsName, _166, _167, _168 = _160 ? "RED PARTICULES" : "RED OVERLAYS"; for (_164 = 0; _164 < _162.children.numItems; _164++) if (_162.children[_164].name === _168 && _162.children[_164].type === 2) _163 = _162.children[_164];
if (!_163) _163 = _162.createBin(_168);
function _169() { for (var _16a = _163.children.numItems - 1; _16a >= 0; _16a--) try { if (new File(_163.children[_16a].getMediaPath()).fsName === _165) return _163.children[_16a]; } catch (_16b) {} return null; }
_166 = _169(); if (_166) return _166; if (!new File(_15z).exists) return null; app.project.importFiles([_165], true, _163, !!_160); _166 = _169(); if (!_166) return null;
if (_160) { _167 = _166.getFootageInterpretation(); if (Math.abs(_167.frameRate - _161) > 0.0005) { _167.frameRate = _161; _166.setFootageInterpretation(_167); } }
try { _166.setScaleToFrameSize(); } catch (_16c) {}
return _166;
}
function poPose(_16d) {
var _16e = [], _16f;
try {
var _16g = app.project.activeSequence, _16h, _16i, _16j, _16k, _16l, _16m, _16n, _16o, _16p, _16q, _16r, _16s; if (!_16g || _16g.sequenceID !== _16d.id) return "ERR:La séquence a changé."; _16i = Number(_16g.timebase);
_16q = poItem(_16d.f, _16d.suite, RT_TICKS / _16i); if (!_16q) return "ERR:Fichier introuvable."; _16j = Number(_16d.s); _16k = Number(_16d.e);
if (_16d.suite) _16m = _16d.n; else { try { _16q.clearInPoint(); _16q.clearOutPoint(); } catch (_16u) {} _16m = Math.floor((_16q.getOutPoint().seconds - _16q.getInPoint().seconds) * RT_TICKS / _16i + 0.01); } if (!(_16m > 0)) return "ERR:Durée du fichier illisible.";
if ((_16k - _16j) / _16i / _16m > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_16d.remplace) { _16h = poSous(_16g); if (!_16h) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _16n = _16h.p; for (_16p = _16h.S.length - 1; _16p >= 0; _16p--) _16h.S[_16p].remove(false, false); }
else { _16n = d3Pistes(_16g, _16j, _16k, 1); if (!_16n) return "ERR:Ajoute une piste vidéo libre au-dessus."; _16n = _16n[0]; }
_16o = _16g.videoTracks[_16n]; try { var _16t = _16g.getSelection(); for (_16p = 0; _16t && _16p < _16t.length; _16p++) _16t[_16p].setSelected(false, false); } catch (_16v) {}
for (_16l = _16j; _16l < _16k - _16i / 2; _16l += _16m * _16i) {
_16r = Math.min(_16k, _16l + _16m * _16i); _16q.setInPoint(0, 4); _16q.setOutPoint((_16r - _16l - _16i / 4) / RT_TICKS, 4); _16o.overwriteClip(_16q, rtT(_16l)); _16f = null; for (_16p = 0; _16p < _16o.clips.numItems; _16p++) if (Math.abs(Number(_16o.clips[_16p].start.ticks) - _16l) < _16i / 2) _16f = _16o.clips[_16p];
if (!_16f) throw new Error("Calque non posé."); _16e.push(_16f); _16f.end = rtT(_16r); if (Math.abs(Number(_16f.end.ticks) - _16r) > _16i) throw new Error("Longueur refusée par Premiere.");
_16f.name = (_16d.suite ? PO_NOM : PO_OVE) + _16d.nom; _16f.components[0].properties[1].setValue(_16d.fus, false); _16f.components[0].properties[0].setValue(_16d.op, false); _16f.components[1].properties[1].setValue(_16d.ech, _16r >= _16k - _16i / 2);
}
return "OK:" + _16n + "/" + _16e.length;
} catch (_16w) { for (_16s = 0; _16s < _16e.length; _16s++) try { _16e[_16s].remove(false, false); } catch (_16x) {} return "ERR:" + _16w.toString() + " (ligne " + _16w.line + ")"; }
}
function poEnleve() { try { var _16y = app.project.activeSequence, _16z, _170; if (!_16y) return "ERR:Ouvre une séquence d'abord."; _16z = poSous(_16y); if (!_16z) return "OK:0"; for (_170 = _16z.S.length - 1; _170 >= 0; _170--) _16z.S[_170].remove(false, false); return "OK:1"; } catch (_171) { return "ERR:" + _171.toString(); } }
function mirInfo() {
try {
var _172 = [], _173 = ""; try { _173 = new File(app.project.path).parent.fsName; } catch (_175) {}
function _174(_176) { for (var _177 = 0; _177 < _176.children.numItems; _177++) { var _178 = _176.children[_177]; if (_178.type === 2) _174(_178); else if (_178.type === 1) try { var _179 = _178.getMediaPath(); if (_179 && _172.length < 5000) _172.push(String(_179)); } catch (_17a) {} } }
_174(app.project.rootItem); return rtJson({ dossier: _173, medias: _172 });
} catch (_17b) { return rtJson({ err: _17b.toString() }); }
}
function mirImporte(_17c) {
try {
var _17d = app.project.rootItem, _17e = null, _17f, _17g = {}, _17h = null, _17i = app.project.sequences, _17j = 0; for (_17f = 0; _17f < _17i.numSequences; _17f++) _17g[_17i[_17f].sequenceID] = 1;
for (_17f = 0; _17f < _17d.children.numItems; _17f++) if (_17d.children[_17f].name === "MIROIR" && _17d.children[_17f].type === 2) _17e = _17d.children[_17f]; if (!_17e) _17e = _17d.createBin("MIROIR");
app.project.importFiles([new File(_17c).fsName], true, _17e, false); _17i = app.project.sequences; for (_17f = 0; _17f < _17i.numSequences; _17f++) if (!_17g[_17i[_17f].sequenceID]) _17h = _17i[_17f];
if (!_17h) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_17h.sequenceID); var _17k = 0, _17l, _17m;
for (_17l = 0; _17l < _17h.videoTracks.numTracks; _17l++) for (_17m = 0; _17m < _17h.videoTracks[_17l].clips.numItems; _17m++) { _17k++; try { if (_17h.videoTracks[_17l].clips[_17m].projectItem.isOffline()) _17j++; } catch (_17n) {} }
return "OK:" + _17k + "/" + _17j + "/" + _17h.name;
} catch (_17o) { return "ERR:" + _17o.toString() + " (ligne " + _17o.line + ")"; }
}
function macInfos() {
try {
var _17p = app.project.activeSequence, _17q = [], _17r = [], _17s, _17t, _17u, _17v, _17w, _17x, _17y; if (!_17p) return "ERR:Ouvre d'abord une séquence.";
for (_17w = 0; _17w < 2; _17w++) { _17v = _17w ? _17p.audioTracks : _17p.videoTracks; for (_17s = 0; _17s < _17v.numTracks; _17s++) for (_17t = 0; _17t < _17v[_17s].clips.numItems; _17t++) { if (_17q.length >= 1500) break; _17u = _17v[_17s].clips[_17t]; _17q.push([(_17w ? "A" : "V") + (_17s + 1), _17u.name, Math.round(_17u.start.seconds * 1000) / 1000, Math.round(_17u.end.seconds * 1000) / 1000, Math.round(_17u.inPoint.seconds * 1000) / 1000]); } }
try { _17x = _17p.markers.getFirstMarker(); _17y = 0; while (_17x && _17y++ < 300) { _17r.push([Math.round(_17x.start.seconds * 1000) / 1000, _17x.name, _17x.comments]); _17x = _17p.markers.getNextMarker(_17x); } } catch (_17z) {}
return rtJson({ projet: app.project.name, sequence: _17p.name, id: _17p.sequenceID, l: Number(_17p.frameSizeHorizontal), h: Number(_17p.frameSizeVertical), fps: RT_TICKS / Number(_17p.timebase), tete: _17p.getPlayerPosition().seconds, fin: Number(_17p.end) / RT_TICKS, entree: Number(_17p.getInPoint()), sortie: Number(_17p.getOutPoint()), plans: _17q, marqueurs: _17r });
} catch (_180) { return "ERR:" + _180.toString() + " (ligne " + _180.line + ")"; }
}
function macImage(_181, _182) {
var _183 = app.project.activeSequence, _184, _185 = "OK"; if (!_183) return "ERR:Ouvre d'abord une séquence."; _184 = _183.getPlayerPosition().ticks;
try { app.enableQE(); if (_181 >= 0) _183.setPlayerPosition(String(Math.round(_181 * RT_TICKS / Number(_183.timebase)) * Number(_183.timebase))); lumPhoto(_182, true); } catch (_186) { _185 = "ERR:" + _186.toString(); }
if (_181 >= 0) _183.setPlayerPosition(_184);
return _185;
}
function macVideo(_187, _188, _189) {
var _18a = app.project.activeSequence, _18b = "ERR:Export impossible.", _18c = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _18d, _18e, _18f, _18g = null, _18h, _18i, _18j, _18k; if (!_18a) return "ERR:Ouvre d'abord une séquence.";
_18k = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _18d = [_18k + "/MediaIO", _18k + "/Contents/MediaIO", _18k.replace(/\/[^\/]*$/, "") + "/MediaIO", _18k.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_18e = 0; _18e < _18d.length && !_18g; _18e++) for (_18f = 0; _18f < _18c.length && !_18g; _18f++) { _18h = new File(_18d[_18e] + "/systempresets/4E49434B_48323634/" + _18c[_18f]); if (_18h.exists) _18g = _18h.fsName; }
if (!_18g) return "ERR:Préréglage d'export introuvable (" + _18k + ")";
_18i = Number(_18a.getInPoint()); _18j = Number(_18a.getOutPoint());
try { _18a.setInPoint(rtPile(_187)); _18a.setOutPoint(rtPile(_188)); _18h = new File(_189); _18b = _18a.exportAsMediaDirect(_18h.fsName, _18g, 1); _18b = _18h.exists && _18h.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _18b; } catch (_18l) { _18b = "ERR:" + _18l.toString(); }
try { _18a.setInPoint(rtPile(_18i)); _18a.setOutPoint(rtPile(_18j)); } catch (_18m) {}
return _18b;
}
