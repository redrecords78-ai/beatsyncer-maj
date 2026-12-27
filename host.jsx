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
function rtInfo(_h7) {
try {
var _h8 = app.project.activeSequence;
if (!_h8) return rtJson({ err: "Ouvre une séquence d'abord." });
var _h9 = Number(_h8.timebase), _ha = RT_TICKS / _h9, _hb = _h7 ? Number(_h7) : Number(_h8.getPlayerPosition().ticks), _hc = _h9 * Math.round(_ha * 0.5);
var _hd = null, _he = [], _hf = -1, _hg = 0, _hh = 0, _hi, _hj, _hk, _hl, _hm, _hn;
for (_hi = _h8.videoTracks.numTracks - 1; _hi >= 0; _hi--) {
var _ho = _h8.videoTracks[_hi]; if (_ho.isMuted()) continue;
for (_hj = 0; _hj < _ho.clips.numItems; _hj++) {
_hk = _ho.clips[_hj]; _hl = Number(_hk.start.ticks); _hm = Number(_hk.end.ticks); _hn = Math.abs(_hl - _hb);
var _hp = _hb >= _hl && _hb < _hm, _hq = Math.abs(_hm - _hb) <= _hc;
if (_hm > _hh && !rtEstRed(_hk)) _hh = _hm;
if (!_hp && !_hq && _hn > _hc) continue;
if (rtEstRed(_hk) || rtOff(_hk)) continue;
var _hr = rtAdj(_hk);
if (_hp) { if (_hf < 0) _hf = _hi; if (!_hr && !_hg) _hg = _hm; }
if (_hr) continue;
if (_hn <= _hc && (!_hd || _hn < _hd.e - _h9 / 2)) _hd = { e: _hn, piste: _hi, d: _hl, f: _hm };
if (_hq) _he.push({ e: Math.abs(_hm - _hb), piste: _hi, f: _hm });
}
}
if (!_hg) _hf = -1;
_he.sort(function (_i1, _i2) { return _i1.e - _i2.e; });
for (var _hs = 0; _hs < _he.length; _hs++) {
var _ht = _he[_hs]; if (_hd && !(_ht.e < _h9 * 1.01 && _hd.e > _h9 * 1.01)) break;
var _hu = null;
for (_hi = _ht.piste - 1; _hi >= 0 && !_hu; _hi--) {
if (_h8.videoTracks[_hi].isMuted()) continue;
for (_hj = 0; _hj < _h8.videoTracks[_hi].clips.numItems; _hj++) {
_hk = _h8.videoTracks[_hi].clips[_hj]; _hl = Number(_hk.start.ticks); _hm = Number(_hk.end.ticks);
if (_hl < _ht.f - _h9 / 2 && _hm > _ht.f + _h9 / 2 && !rtOff(_hk) && !rtAdj(_hk)) { _hu = { e: _ht.e, piste: _ht.piste, d: _ht.f, f: _hm }; break; }
}
}
if (_hu) { _hd = _hu; break; }
}
var _hv = { fps: _ha, im: _h9, w: Number(_h8.frameSizeHorizontal), h: Number(_h8.frameSizeVertical), pos: String(_hb), sousPiste: _hf, apresIci: Math.round((_hg - _hb) / _h9), avant: 0, apres: 0, fin: String(_hh), modele: rtModele(_h8) ? true : false, sequence: _h8.name, id: _h8.sequenceID };
if (_hd) {
_hv.coupe = String(_hd.d); _hv.piste = _hd.piste; _hv.apres = Math.round((_hd.f - _hd.d) / _h9);
for (var _hw = _h8.videoTracks.numTracks - 1; _hw >= 0; _hw--) {
if (_h8.videoTracks[_hw].isMuted()) continue;
for (var _hx = 0; _hx < _h8.videoTracks[_hw].clips.numItems; _hx++) {
var _hy = _h8.videoTracks[_hw].clips[_hx], _hz = Number(_hy.start.ticks), _i0 = Number(_hy.end.ticks);
if (_hz < _hd.d - _h9 / 2 && _i0 >= _hd.d - _h9 / 2 && !rtEstRed(_hy) && !rtOff(_hy) && !rtAdj(_hy)) _hv.avant = Math.max(_hv.avant, Math.round((_hd.d - _hz) / _h9));
}
}
}
return rtJson(_hv);
} catch (_i3) { return rtJson({ err: _i3.toString() + " (ligne " + _i3.line + ")" }); }
}
function rtModeleExport(_i4) {
var _i5 = app.project.activeSequence, _i6 = _i5.sequenceID;
try {
app.enableQE();
var _i7 = app.project.rootItem, _i8 = {}, _i9;
for (_i9 = 0; _i9 < _i7.children.numItems; _i9++) _i8[_i7.children[_i9].nodeId] = 1;
qe.project.newTransparentVideo(Number(_i5.frameSizeHorizontal), Number(_i5.frameSizeVertical), Number(_i5.timebase), 1, 1);
var _ia = null; for (_i9 = 0; _i9 < _i7.children.numItems; _i9++) if (!_i8[_i7.children[_i9].nodeId]) _ia = _i7.children[_i9];
if (!_ia) return "ERR:Vidéo transparente non créée.";
_ia.name = rtNomModele(_i5);
app.project.createNewSequenceFromClips("RED_TMP", [_ia], app.project.rootItem);
var _ib = app.project.activeSequence; if (_ib.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_ib.exportAsProject(_i4);
app.project.deleteSequence(_ib);
var _ic = _i7.createBin("RED_TMP_BIN"); _ia.moveBin(_ic); _ic.deleteBin();
rtRetour(_i6);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_id) { rtRetour(_i6); return "ERR:" + _id.toString() + " (ligne " + _id.line + ")"; }
}
function rtRetour(_ie) { for (var _if = 0; _if < app.project.sequences.numSequences; _if++) if (app.project.sequences[_if].sequenceID === _ie) { app.project.activeSequence = app.project.sequences[_if]; return; } }
function rtModeleImport(_ig) {
var _ih = app.project.activeSequence, _ii = _ih.sequenceID, _ij = rtNomModele(_ih);
try {
var _ik = rtDossier(true);
app.project.importFiles([_ig], true, _ik, false);
function _il(_io) { for (var _ip = _io.children.numItems - 1; _ip >= 0; _ip--) { var _iq = _io.children[_ip]; if (_iq.type === 2) _il(_iq); else if (_iq.isSequence() && _iq.name === "RED_TMP") { for (var _ir = app.project.sequences.numSequences - 1; _ir >= 0; _ir--) if (app.project.sequences[_ir].projectItem.nodeId === _iq.nodeId) { app.project.deleteSequence(app.project.sequences[_ir]); break; } } else if (_iq.name === _ij && _io !== _ik) _iq.moveBin(_ik); } }
_il(_ik);
var _im = app.project.rootItem; for (var _in = _im.children.numItems - 1; _in >= 0; _in--) if (_im.children[_in].name === _ij) _im.children[_in].moveBin(_ik);
rtRetour(_ii);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_is) { rtRetour(_ii); return "ERR:" + _is.toString() + " (ligne " + _is.line + ")"; }
}
function rtAutreCoupe(_it, _iu, _iv, _iw) {
for (var _ix = 0; _ix < _it.videoTracks.numTracks; _ix++) for (var _iy = 0; _iy < _it.videoTracks[_ix].clips.numItems; _iy++) {
var _iz = _it.videoTracks[_ix].clips[_iy], _j0 = Number(_iz.start.ticks);
if (_j0 >= _iu - _iw / 2 && _j0 < _iv - _iw / 2 && _iz.name.indexOf("RED ") !== 0 && !rtAdj(_iz)) return true;
}
return false;
}
function rtEnleve(_j1, _j2) {
try {
var _j3 = app.project.activeSequence, _j4 = Number(_j3.timebase), _j5 = Number(_j1), _j6 = 0, _j7 = null;
for (var _j8 = 0; _j8 < _j3.videoTracks.numTracks; _j8++) for (var _j9 = _j3.videoTracks[_j8].clips.numItems - 1; _j9 >= 0; _j9--) {
var _ja = _j3.videoTracks[_j8].clips[_j9]; if (!rtEstRed(_ja)) continue;
if (Number(_ja.start.ticks) <= _j5 + _j4 / 2 && Number(_ja.end.ticks) > _j5 + _j4 / 2) { if (_j2) { if (_j5 - Number(_ja.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_j3, Number(_ja.start.ticks), _j5, _j4)) { _ja.remove(false, false); _j6++; } } else _j7 = _ja; }
}
var _jb = null, _jc = 0, _jd = _j3.getSelection ? _j3.getSelection() : null; for (_j9 = 0; !_j2 && _jd && _j9 < _jd.length; _j9++) if (_jd[_j9] && rtEstRed(_jd[_j9])) { _jb = _jd[_j9]; _jc++; } if (_jc === 1) _j7 = _jb;
if (_j7) { _j7.remove(false, false); _j6 = 1; }
return "OK:" + _j6;
} catch (_je) { return "ERR:" + _je.toString(); }
}
function rtSelection() {
try {
var _jf = app.project.activeSequence, _jg = _jf ? _jf.getSelection() : null, _jh = null, _ji = 0, _jj, _jk, _jl;
for (_jj = 0; _jg && _jj < _jg.length; _jj++) if (_jg[_jj] && rtEstRed(_jg[_jj])) { _jh = _jg[_jj]; _ji++; }
if (_ji !== 1) return rtJson({ n: _ji, tout: _jg ? _jg.length : 0 });
for (_jk = 0; _jk < _jf.videoTracks.numTracks; _jk++) for (_jl = 0; _jl < _jf.videoTracks[_jk].clips.numItems; _jl++) {
var _jm = _jf.videoTracks[_jk].clips[_jl];
if (_jm.nodeId === _jh.nodeId) return rtJson({ n: 1, id: _jf.sequenceID, nom: _jm.name, start: String(_jm.start.ticks), piste: _jk, im: Number(_jf.timebase) });
}
return rtJson({ n: 0 });
} catch (_jn) { return rtJson({ n: 0, err: _jn.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_jo) {
try {
var _jp = _jo.getMarkers(), _jq = _jp.getFirstMarker(); while (_jq) { if (Math.abs(_jq.start.seconds - RT_REPERE) < 0.001) return; _jq = _jp.getNextMarker(_jq); }
_jq = _jp.createMarker(RT_REPERE); _jq.name = "COUPE"; _jq.setColorByIndex(4);
} catch (_jr) {}
}
function rtDebuts() {
try {
var _js = app.project.activeSequence, _jt = [], _ju = {}, _jv, _jw, _jx, _jy; if (!_js) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_jv = 0; _jv < _js.videoTracks.numTracks; _jv++) { if (_js.videoTracks[_jv].isMuted()) continue; for (_jw = 0; _jw < _js.videoTracks[_jv].clips.numItems; _jw++) { _jx = _js.videoTracks[_jv].clips[_jw]; if (!_jx.isSelected() || !coFilme(_jx)) continue; _jy = String(_jx.start.ticks); if (!_ju[_jy]) { _ju[_jy] = 1; _jt.push(_jy); } } }
_jt.sort(function (_jz, _k0) { return Number(_jz) - Number(_k0); });
return rtJson({ id: _js.sequenceID, pos: String(_js.getPlayerPosition().ticks), debuts: _jt });
} catch (_k1) { return rtJson({ err: _k1.toString() }); }
}
function rtEnleveSerie(_k2, _k3) {
try {
var _k4 = app.project.activeSequence, _k5 = 0, _k6, _k7, _k8; if (!_k4 || _k4.sequenceID !== _k2) return "ERR:Reviens sur la séquence de la série.";
for (_k6 = 0; _k6 < _k3.length; _k6++) { if (_k3[_k6][0] >= _k4.videoTracks.numTracks) continue; _k8 = _k4.videoTracks[_k3[_k6][0]].clips; for (_k7 = _k8.numItems - 1; _k7 >= 0; _k7--) if (rtEstRed(_k8[_k7]) && String(_k8[_k7].start.ticks) === String(_k3[_k6][1])) { _k8[_k7].remove(false, false); _k5++; break; } }
return "OK:" + _k5;
} catch (_k9) { return "ERR:" + _k9.toString(); }
}
function rtPose(_ka) {
var _kb = null;
try {
var _kc = app.project.activeSequence, _kd = Number(_kc.timebase), _ke = Number(_ka.cible), _kf, _kg, _kh;
if (_ka.seq && _ka.seq !== _kc.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _ki = rtModele(_kc); if (!_ki) return "ERR:Calque modèle absent.";
app.enableQE();
var _kj = qe.project.getVideoEffectList(), _kk = {}, _kl = [];
for (_kf = 0; _kf < _kj.length; _kf++) _kk[(typeof _kj[_kf] === "string") ? _kj[_kf] : _kj[_kf].name] = 1;
for (_kf = 0; _kf < _ka.effets.length; _kf++) {
var _km = RT_FX[_ka.effets[_kf].n][1], _kn = null; for (_kg = 0; _kg < _km.length && !_kn; _kg++) if (_kk[_km[_kg]]) _kn = _km[_kg];
if (!_kn) return "ERR:Effet absent de ce Premiere : " + _km[0]; _kl.push(_kn);
}
var _ko = null;
if (_ka.ancien && _kc.videoTracks.numTracks > _ka.ancien.piste) { var _kp = _kc.videoTracks[_ka.ancien.piste].clips; for (_kf = 0; _kf < _kp.numItems; _kf++) if (String(_kp[_kf].start.ticks) === String(_ka.ancien.start) && rtEstRed(_kp[_kf])) _ko = _kp[_kf]; }
if (_ko) _ko.remove(false, false);
var _kq = _ke + _ka.de * _kd, _kr = _ke + _ka.a * _kd, _ks = -1;
function _kt(_lg) { var _lh = _kc.videoTracks[_lg].clips; for (var _li = 0; _li < _lh.numItems; _li++) if (Number(_lh[_li].start.ticks) < _kr - _kd / 2 && Number(_lh[_li].end.ticks) > _kq + _kd / 2) return true; return false; }
function _ku(_lj) { var _lk = _kc.videoTracks[_lj]; return !_lk.isLocked() && !_lk.isMuted(); }
if (_ko && _ka.ancien.piste > _ka.piste && _ka.ancien.piste < _kc.videoTracks.numTracks && _ku(_ka.ancien.piste) && !_kt(_ka.ancien.piste)) _ks = _ka.ancien.piste;
var _kv = _ka.piste, _kw = 0; for (_kf = _ka.piste + 1; _kf < _kc.videoTracks.numTracks; _kf++) for (_kg = 0; _kg < _kc.videoTracks[_kf].clips.numItems; _kg++) { var _kx = _kc.videoTracks[_kf].clips[_kg]; if (Number(_kx.start.ticks) < _kr - _kd / 2 && Number(_kx.end.ticks) > _kq + _kd / 2 && rtEstRed(_kx)) { _kv = _kf; _kw++; } }
for (var _ky = _kv + 1; _ky < _kc.videoTracks.numTracks && _ks < 0; _ky++) if (_ku(_ky) && !_kt(_ky)) _ks = _ky;
if (_ks < 0) {
var _kz = _kc.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _kz, 0);
if (_kc.videoTracks.numTracks <= _kz) return "ERR:Ajoute une piste vidéo libre au-dessus."; _ks = _kz;
}
rtRepere(_ki); _ki.setInPoint(RT_REPERE + (_kq - _ke) / RT_TICKS, 4); _ki.setOutPoint(RT_REPERE + (_kr - _ke) / RT_TICKS, 4);
var _l0 = _kc.videoTracks[_ks]; _l0.overwriteClip(_ki, rtT(_kq));
for (_kh = 0; _kh < _l0.clips.numItems; _kh++) if (Math.abs(Number(_l0.clips[_kh].start.ticks) - _kq) < _kd / 2) _kb = _l0.clips[_kh];
if (!_kb) return "ERR:Calque non posé.";
if (Math.abs(Number(_kb.end.ticks) - _kr) > _kd / 2) _kb.end = rtT(_kr);
_kb.name = _ka.nom;
var _l1 = qe.project.getActiveSequence().getVideoTrackAt(_ks), _l2 = null;
for (_kh = 0; _kh < _l1.numItems; _kh++) { var _l3 = _l1.getItemAt(_kh); if (_l3 && _l3.type === "Clip" && String(_l3.start.ticks) === String(_kb.start.ticks)) { _l2 = _l3; break; } }
if (!_l2) { _kb.remove(false, false); return "ERR:Calque introuvable."; }
for (_kf = 0; _kf < _kl.length; _kf++) _l2.addVideoEffect(qe.project.getVideoEffectByName(_kl[_kf]));
var _l4 = _kl.length, _l5 = _kb.inPoint.seconds, _l6 = 0;
for (_kf = 0; _kf < _l4; _kf++) {
var _l7 = _ka.effets[_kf], _l8 = _kb.components[2 + _l4 - 1 - _kf];
if (!_l8 || _l8.matchName !== RT_FX[_l7.n][0]) { _kb.remove(false, false); return "ERR:Ordre des effets inattendu (" + _l7.n + ")."; }
for (_kg = 0; _kg < _l7.fixe.length; _kg++) { var _l9 = _l7.fixe[_kg][1]; _l8.properties[_l7.fixe[_kg][0]].setValue(_l9 === "oui" ? true : (_l9 === "non" ? false : _l9), false); }
for (_kg = 0; _kg < _l7.anim.length; _kg++) {
var _la = _l8.properties[_l7.anim[_kg][0]], _lb = _l7.anim[_kg][1];
if (_lb.length === 1) { _la.setValue(_lb[0][1], false); continue; }
_la.setTimeVarying(true);
for (_kh = 0; _kh < _lb.length; _kh++) { var _lc = new Time(); _lc.seconds = _l5 + (_lb[_kh][0] - _ka.de) / _ka.fps; _la.addKey(_lc); _la.setValueAtKey(_lc, _lb[_kh][1], false); _l6++; }
}
}
if (_ka.fondu) { var _ld = _kb.components[0].properties[0]; _ld.setTimeVarying(true); for (_kh = 0; _kh < _ka.fondu.length; _kh++) { var _le = new Time(); _le.seconds = _l5 + (_ka.fondu[_kh][0] - _ka.de) / _ka.fps; _ld.addKey(_le); _ld.setValueAtKey(_le, _ka.fondu[_kh][1], false); } }
try { var _lf = _kc.getSelection(); for (_kf = 0; _lf && _kf < _lf.length; _kf++) _lf[_kf].setSelected(false, false); _kb.setSelected(false, true); } catch (_ll) {}
return "OK:" + _l6 + "/" + _ks + "/" + _kb.start.ticks + "/" + (_ko ? 0 : _kw);
} catch (_lm) { try { if (_kb) _kb.remove(false, false); } catch (_ln) {} return "ERR:" + _lm.toString() + " (ligne " + _lm.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_lo) {
var _lp = Number(_lo.frameSizeHorizontal), _lq = Number(_lo.frameSizeVertical), _lr = 960 / Math.max(_lp, _lq), _ls = Math.round(_lp * _lr / 2) * 2, _lt = Math.round(_lq * _lr / 2) * 2, _lu = "p" + _ls + "x" + _lt, _lv = rtPreset("jpg"), _lw, _lx, _ly; if (_lr >= 1 || !_lv) return _lv;
if (RT_SUITE[_lu] === null) return _lv; if (RT_SUITE[_lu] && new File(RT_SUITE[_lu]).exists) return RT_SUITE[_lu];
function _lz(_m0, _m1) { var _m2 = _lx.indexOf(">" + _m0 + "<"), _m3 = _lx.lastIndexOf("<ParamValue>", _m2), _m4 = _lx.lastIndexOf("<ExporterParam ", _m2); if (_m2 < 0 || _m3 < _m4) throw new Error(_m0); _lx = _lx.substring(0, _m3 + 12) + _m1 + _lx.substring(_lx.indexOf("</ParamValue>", _m3)); }
try {
_lw = new File(_lv); _lw.encoding = "UTF-8"; _lw.open("r"); _lx = _lw.read(); _lw.close(); if (_lx.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _lx = _lx.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _lz("ADBEVideoWidth", _ls); _lz("ADBEVideoHeight", _lt);
_ly = new File(Folder.temp.fsName + "/red-suite-" + _ls + "x" + _lt + ".epr"); _ly.encoding = "UTF-8"; _ly.open("w"); _ly.write(_lx); _ly.close(); return RT_SUITE[_lu] = _ly.exists && _ly.length > 1000 ? _ly.fsName : null;
} catch (_m5) { RT_SUITE[_lu] = null; return _lv; }
}
function rtPreset(_m6) {
if (RT_SUITE[_m6] !== undefined) return RT_SUITE[_m6];
var _m7 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _m8 = [_m7 + "/MediaIO", _m7 + "/Contents/MediaIO", _m7.replace(/\/[^\/]*$/, "") + "/MediaIO", _m7.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _m9 = _m6 === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _ma, _mb;
for (_ma = 0; _ma < _m8.length; _ma++) { _mb = new File(_m8[_ma] + "/systempresets/" + _m9 + " Sequence (Match Source).epr"); if (_mb.exists) return RT_SUITE[_m6] = _mb.fsName; }
return RT_SUITE[_m6] = rtCherche(_m8, _m6);
}
function rtCherche(_mc, _md) {
var _me, _mf, _mg, _mh, _mi = _md === "png" ? "PNG" : "JPEG";
for (_me = 0; _me < _mc.length; _me++) try { _mg = new Folder(_mc[_me] + "/systempresets"); if (!_mg.exists) continue; _mg = _mg.getFiles(); for (_mf = 0; _mf < _mg.length; _mf++) { if (!(_mg[_mf] instanceof Folder)) continue; _mh = _mg[_mf].getFiles(_mi + " Sequence (Match Source)*.epr"); if (_mh.length) return _mh[0].fsName; } } catch (_mj) {}
return null;
}
function rtBilan() {
var _mk = app.project.activeSequence, _ml = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_mk) { _ml.push("petite suite " + rtPetit(_mk)); _ml.push("sequence " + _mk.frameSizeHorizontal + "x" + _mk.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_mk.timebase) * 100) / 100 + " ips, " + _mk.videoTracks.numTracks + " pistes"); }
return _ml.join("\n");
}
function rtPile(_mm) { return _mm > 0 ? (Math.round(_mm * RT_TICKS) + .5) / RT_TICKS : _mm; }
function rtSuite(_mn, _mo, _mp, _mq, _mr, _ms) {
var _mt = _ms ? rtPetit(_mn) : rtPreset(_mr), _mu = Number(_mn.timebase), _mv, _mw, _mx, _my, _mz, _n0 = true, _n1, _n2; if (!_mt) return false;
for (_mx = 0; _mx < _mq.length && !_mv; _mx++) if (_mq[_mx]) _mv = new Folder(_mq[_mx] + "_s");
try {
if (!_mv.exists && !_mv.create()) return false; _n1 = Number(_mn.getInPoint()); _n2 = Number(_mn.getOutPoint());
try { _mn.setInPoint((_mo + _mu / 4) / RT_TICKS); _mn.setOutPoint((_mo + (_mp + .25) * _mu) / RT_TICKS);  _mn.exportAsMediaDirect(new File(_mv.fsName + "/im." + _mr).fsName, _mt, 1); } catch (_n3) { _n0 = false; }
try { _mn.setInPoint(rtPile(_n1)); _mn.setOutPoint(rtPile(_n2)); } catch (_n4) {}
_mw = _mv.getFiles("*." + _mr); _mw.sort(function (_n5, _n6) { return parseInt(_n5.name.replace(/\D/g, ""), 10) - parseInt(_n6.name.replace(/\D/g, ""), 10); });
if (_ms && !_mw.length && _mt !== rtPreset(_mr)) { for (_mx in RT_SUITE) if (RT_SUITE[_mx] === _mt) RT_SUITE[_mx] = null; return rtSuite(_mn, _mo, _mp, _mq, _mr); }
if (_mw.length !== _mp) _n0 = false;
for (_my = 0; _my < _mw.length; _my++) {
if (!_n0 || !_mq[_my]) { _mw[_my].remove(); continue; }
_mz = new File(_mq[_my] + "." + _mr); if (_mz.exists) _mz.remove(); if (!_mw[_my].copy(_mz.fsName)) _n0 = false; _mw[_my].remove();
}
_mv.remove(); return _n0;
} catch (_n7) { return false; }
}
function rtPhotoPng(_n8) {
var _n9 = app.project.activeSequence; if (rtSuite(_n9, Number(_n9.getPlayerPosition().ticks), 1, [_n8], "png")) return;
var _na = new File(_n8).fsName, _nb = new File(_na + ".png"), _nc = [_na, _na + ".png", _n8], _nd, _ne, _nf, _ng, _nh; if (_nb.exists) _nb.remove(); app.enableQE();
for (_nd = 0; _nd < _nc.length; _nd++) {
try { var _ni = qe.project.getActiveSequence(); _ni.exportFramePNG(_ni.CTI.timecode, _nc[_nd]); } catch (_nj) { if (_nd === _nc.length - 1) throw _nj; }
for (_ne = 0; _ne < 8; _ne++) {
if (_nb.exists && _nb.length > 0) return;
_ng = [_na, _na + ".png.png"]; for (_nf = 0; _nf < 2; _nf++) { _nh = new File(_ng[_nf]); if (_nh.exists && _nh.length > 0 && _nh.rename(_nb.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _nb.parent.fsName);
}
function rtImages(_nk) {
var _nl = app.project.activeSequence, _nm = null, _nn = [];
function _no() { for (var _nx = 0; _nx < _nn.length; _nx++) _nn[_nx].disabled = false; if (_nm !== null) _nl.setPlayerPosition(String(_nm)); }
try {
var _np = eval("(" + rtInfo() + ")"); if (_np.err) return "ERR:" + _np.err; if (!_np.coupe) { if (_np.sousPiste < 0) return "ERR:pas de plan"; _np.coupe = _np.pos; }
for (var _nq = 0; _nq < _nl.videoTracks.numTracks; _nq++) for (var _nr = 0; _nr < _nl.videoTracks[_nq].clips.numItems; _nr++) { var _ns = _nl.videoTracks[_nq].clips[_nr]; if (rtEstRed(_ns) && !_ns.disabled && Math.abs(Number(_ns.start.ticks) - Number(_np.coupe)) < RT_TICKS * 20) { _ns.disabled = true; _nn.push(_ns); } }
app.enableQE(); _nm = _nl.getPlayerPosition().ticks;
var _nt = Number(_nl.timebase), _nu = Number(_np.coupe);
var _nv = [_nu - _nt * Math.max(1, Math.min(Math.round(_np.fps * .28), _np.avant - 1)), _nu + _nt * Math.max(0, Math.min(Math.round(_np.fps * .8), _np.apres - 2))];
if (_np.avant < 1) _nv[0] = _nv[1];
for (var _nw = 0; _nw < 2; _nw++) { _nl.setPlayerPosition(String(Math.round(_nv[_nw]))); rtPhotoPng(_nk + "/red-apercu-" + (_nw ? "b" : "a")); }
_no();
return "OK";
} catch (_ny) { _no(); return "ERR:" + _ny.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_nz) { return _nz.name.indexOf(CO_BASE) === 0 && rtAdj(_nz); }
function coEstStyle(_o0) { return _o0.name.indexOf(CO_NOM) === 0 && rtAdj(_o0); }
function coNotre(_o1) {
for (var _o2 = 0; _o2 < _o1.components.numItems; _o2++) { var _o3 = _o1.components[_o2]; if (_o3.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_o3.properties[113].getValue()) - CO_MARQUE) < 0.01) return _o3; } catch (_o4) {} }
return null;
}
function coPlan(_o5, _o6) { var _o7 = app.project.activeSequence.videoTracks[_o5]; if (!_o7) return null; for (var _o8 = 0; _o8 < _o7.clips.numItems; _o8++) if (String(_o7.clips[_o8].start.ticks) === String(_o6)) return _o7.clips[_o8]; return null; }
function coQe(_o9, _oa) { app.enableQE(); var _ob = qe.project.getActiveSequence().getVideoTrackAt(_o9); for (var _oc = 0; _oc < _ob.numItems; _oc++) { var _od = _ob.getItemAt(_oc); if (_od && _od.type === "Clip" && String(_od.start.ticks) === String(_oa)) return _od; } return null; }
function coEffet(_oe) { app.enableQE(); var _of = qe.project.getVideoEffectList(), _og, _oh; for (_oh = 0; _oh < _oe.length; _oh++) for (_og = 0; _og < _of.length; _og++) if ((typeof _of[_og] === "string" ? _of[_og] : _of[_og].name) === _oe[_oh]) return _oe[_oh]; return null; }
function coFilme(_oi) {
if (rtAdj(_oi) || rtOff(_oi) || rtEstRed(_oi) || lumEst(_oi) || poEst(_oi)) return false;
try { var _oj = _oi.projectItem; if (!_oj) return false; return _oj.isSequence() || _oj.getMediaPath() !== ""; } catch (_ok) { return false; }
}
function coListe(_ol) {
try {
var _om = app.project.activeSequence; if (!_om) return rtJson({ err: "Ouvre une séquence d'abord." });
var _on = [], _oo, _op, _oq = 0, _or = null, _os = null;
for (_oo = 0; _oo < _om.videoTracks.numTracks; _oo++) {
var _ot = _om.videoTracks[_oo];
for (_op = 0; _op < _ot.clips.numItems; _op++) {
var _ou = _ot.clips[_op]; if (coEstStyle(_ou)) { _or = _ou.name; continue; } if (coEstBase(_ou)) { _os = Math.round(_ou.components[0].properties[0].getValue()); continue; }
if (!coFilme(_ou)) continue; if (Number(_ou.end.ticks) > _oq) _oq = Number(_ou.end.ticks);
if (_ot.isMuted() || _ot.isLocked() || (_ol && !_ou.isSelected())) continue;
_on.push({ p: _oo, s: String(_ou.start.ticks), e: String(_ou.end.ticks), nom: _ou.name, m: _ou.projectItem.nodeId, fait: coNotre(_ou) ? true : false });
}
}
_on.sort(function (_ov, _ow) { return Number(_ov.s) - Number(_ow.s) || _ov.p - _ow.p; });
return rtJson({ id: _om.sequenceID, nom: _om.name, w: Number(_om.frameSizeHorizontal), h: Number(_om.frameSizeVertical), pos: String(_om.getPlayerPosition().ticks), fin: String(_oq), style: _or, base: _os, modele: rtModele(_om) ? true : false, plans: _on });
} catch (_ox) { return rtJson({ err: _ox.toString() + " (ligne " + _ox.line + ")" }); }
}
function coEcrit(_oy, _oz, _p0, _p1) {
var _p2 = coNotre(_oy), _p3;
if (!_p2) {
var _p4 = _oy.components.numItems, _p5 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _p6 = coQe(_oz, _p0);
if (!_p5 || !_p6) return "ERR:Effet Couleur Lumetri introuvable.";
_p6.addVideoEffect(qe.project.getVideoEffectByName(_p5));
if (_oy.components.numItems !== _p4 + 1 || _oy.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_p2 = _oy.components[2]; _p2.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_oy)) return "ERR:Effet non reconnu.";
}
for (_p3 = 0; _p3 < _p1.length; _p3++) _p2.properties[_p1[_p3][0]].setValue(_p1[_p3][1], false);
return "OK";
}
function coRegle(_p7, _p8, _p9, _pa) {
try { var _pb = app.project.activeSequence; if (!_pb || _pb.sequenceID !== _p7) return "ERR:La séquence a changé."; var _pc = coPlan(_p8, _p9); if (!_pc) return "ERR:Plan introuvable."; return coEcrit(_pc, _p8, _p9, _pa); } catch (_pd) { return "ERR:" + _pd.toString(); }
}
function coRendu(_pe, _pf, _pg, _ph, _pi) {
var _pj = app.project.activeSequence, _pk = [], _pl = "OK";
try {
if (!_pj || _pj.sequenceID !== _pe) return "ERR:La séquence a changé."; var _pm = coPlan(_pf, _pg); if (!_pm) return "ERR:Plan introuvable.";
if (_ph) { _pl = coEcrit(_pm, _pf, _pg, _ph); if (_pl !== "OK") return _pl; }
var _pn = Number(_pj.timebase), _po = Number(_pm.start.ticks) + Math.floor((Number(_pm.end.ticks) - Number(_pm.start.ticks)) / _pn / 2) * _pn;
for (var _pp = _pf + 1; _pp < _pj.videoTracks.numTracks; _pp++) for (var _pq = 0; _pq < _pj.videoTracks[_pp].clips.numItems; _pq++) { var _pr = _pj.videoTracks[_pp].clips[_pq]; if (Number(_pr.start.ticks) <= _po && Number(_pr.end.ticks) > _po && !rtOff(_pr) && !coEstBase(_pr)) { _pr.disabled = true; _pk.push(_pr); } }
app.enableQE(); _pj.setPlayerPosition(String(_po)); rtPhotoPng(_pi);
} catch (_pt) { _pl = "ERR:" + _pt.toString(); }
for (var _ps = 0; _ps < _pk.length; _ps++) try { _pk[_ps].disabled = false; } catch (_pu) {}
return _pl;
}
function coImage(_pv) {
var _pw = app.project.activeSequence, _px = [], _py = "OK", _pz, _q0; if (!_pw) return "ERR:Ouvre une séquence d'abord.";
try {
for (_pz = 0; _pz < _pw.videoTracks.numTracks; _pz++) for (_q0 = 0; _q0 < _pw.videoTracks[_pz].clips.numItems; _q0++) { var _q1 = _pw.videoTracks[_pz].clips[_q0]; if (coEstStyle(_q1) && !rtOff(_q1)) { _q1.disabled = true; _px.push(_q1); } }
rtPhotoPng(_pv);
} catch (_q2) { _py = "ERR:" + _q2.toString(); }
for (_q0 = 0; _q0 < _px.length; _q0++) try { _px[_q0].disabled = false; } catch (_q3) {}
return _py;
}
function coPos() { try { var _q4 = app.project.activeSequence; return _q4 ? "OK:" + _q4.sequenceID + "|" + _q4.getPlayerPosition().ticks : "NON"; } catch (_q5) { return "NON"; } }
function coVue(_q6) { try { var _q7 = app.project.activeSequence; if (!_q7) return "NON"; app.enableQE(); lumPhoto(_q6); var _q8 = coTrouveStyle(_q7); return "OK:" + (_q8 && !rtOff(_q8.c) ? 1 : 0); } catch (_q9) { return "ERR:" + _q9.toString(); } }
function coVa(_qa) { try { app.project.activeSequence.setPlayerPosition(String(_qa)); return "OK"; } catch (_qb) { return "ERR:" + _qb.toString(); } }
function coEnleve(_qc) {
try {
var _qd = app.project.activeSequence, _qe = 0, _qf = 0, _qg, _qh, _qi; if (!_qd) return "ERR:Ouvre une séquence d'abord.";
for (_qg = 0; _qg < _qd.videoTracks.numTracks; _qg++) for (_qh = 0; _qh < _qd.videoTracks[_qg].clips.numItems; _qh++) {
var _qj = _qd.videoTracks[_qg].clips[_qh], _qk; if (rtAdj(_qj) || (_qc && !_qj.isSelected())) continue; _qk = coNotre(_qj); if (!_qk) continue;
var _ql = -1; for (_qi = 0; _qi < _qj.components.numItems; _qi++) if (_qj.components[_qi].matchName === CO_LUM) { _ql++; var _qm = _qj.components[_qi]; if (Math.abs(Number(_qm.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _qn = coQe(_qg, _qj.start.ticks), _qo = -1, _qp = _qj.components.numItems;
for (_qi = 0; _qn && _qi < _qn.numComponents; _qi++) { var _qq = _qn.getComponentAt(_qi); if (_qq && /Lumetri/.test(String(_qq.name))) { _qo++; if (_qo === _ql) { try { _qq.remove(); } catch (_qs) {} break; } } }
if (_qj.components.numItems < _qp && !coNotre(_qj)) { _qe++; continue; }
_qk = coNotre(_qj); if (_qk) { var _qr = [14, 15, 19, 20, 21, 22, 24]; for (_qi = 0; _qi < _qr.length; _qi++) _qk.properties[_qr[_qi]].setValue(0, false); _qf++; }
}
return "OK:" + _qe + "/" + _qf;
} catch (_qt) { return "ERR:" + _qt.toString() + " (ligne " + _qt.line + ")"; }
}
function coVoir(_qu) {
try { var _qv = app.project.activeSequence, _qw = 0; for (var _qx = 0; _qx < _qv.videoTracks.numTracks; _qx++) for (var _qy = 0; _qy < _qv.videoTracks[_qx].clips.numItems; _qy++) { var _qz = _qv.videoTracks[_qx].clips[_qy]; if (coEstStyle(_qz)) { _qz.disabled = !_qu; _qw++; } } return "OK:" + _qw; } catch (_r0) { return "ERR:" + _r0.toString(); }
}
function coLutCherche() { try { var _r1 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _r2, _r3; for (_r2 = 0; _r2 < _r1.length; _r2++) { var _r4 = new Folder(_r1[_r2]).getFiles("*.cube"), _r5 = null; for (_r3 = 0; _r4 && _r3 < _r4.length; _r3++) if (!/^\._/.test(_r4[_r3].name) && /v-?709/i.test(decodeURI(_r4[_r3].name)) && !_r5) _r5 = _r4[_r3]; if (_r5) return "OK:" + _r5.fsName; } return "OK:"; } catch (_r6) { return "OK:"; } }
function coBaseModele(_r7) { var _r8 = rtDossier(false); if (!_r8) return null; for (var _r9 = 0; _r9 < _r8.children.numItems; _r9++) if (_r8.children[_r9].name === _r7) return _r8.children[_r9]; return null; }
function coBasePret(_ra) { return coBaseModele(_ra) ? "OK:1" : "OK:0"; }
function coBaseImport(_rb, _rc) {
var _rd = app.project.activeSequence.sequenceID;
try {
var _re = rtDossier(true); app.project.importFiles([_rb], true, _re, false);
function _rf(_ri) { for (var _rj = _ri.children.numItems - 1; _rj >= 0; _rj--) { var _rk = _ri.children[_rj]; if (_rk.type === 2) _rf(_rk); else if (_rk.isSequence() && _rk.name === "RED_TMP") { for (var _rl = app.project.sequences.numSequences - 1; _rl >= 0; _rl--) if (app.project.sequences[_rl].projectItem.nodeId === _rk.nodeId) { app.project.deleteSequence(app.project.sequences[_rl]); break; } } else if (_rk.name === _rc && _ri !== _re) _rk.moveBin(_re); } }
_rf(_re); var _rg = app.project.rootItem; for (var _rh = _rg.children.numItems - 1; _rh >= 0; _rh--) if (_rg.children[_rh].name === _rc) _rg.children[_rh].moveBin(_re);
rtRetour(_rd); return coBaseModele(_rc) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_rm) { rtRetour(_rd); return "ERR:" + _rm.toString() + " (ligne " + _rm.line + ")"; }
}
function coTrouveBase(_rn) { for (var _ro = 0; _ro < _rn.videoTracks.numTracks; _ro++) for (var _rp = 0; _rp < _rn.videoTracks[_ro].clips.numItems; _rp++) if (coEstBase(_rn.videoTracks[_ro].clips[_rp])) return { c: _rn.videoTracks[_ro].clips[_rp], p: _ro }; return null; }
function coBase(_rq) {
var _rr = null;
try {
var _rs = app.project.activeSequence, _rt, _ru, _rv; if (!_rs || _rs.sequenceID !== _rq.id) return "ERR:La séquence a changé."; var _rw = coTrouveBase(_rs), _rx = _rw ? _rw.c : null, _ry = Number(_rs.timebase), _rz = Number(_rq.fin), _s0 = _rw ? _rw.p : -1;
if (_rq.nom && (!_rx || _rx.projectItem.name !== _rq.nom)) {
var _s1 = coBaseModele(_rq.nom), _s2 = -1; if (!_s1) return "ERR:Calque 709 absent."; if (!(_rz > 0)) return "ERR:La séquence est vide.";
if (_rx) { _rx.remove(false, false); _rx = null; }
else {
for (_ru = 0; _ru < _rs.videoTracks.numTracks; _ru++) for (_rt = 0; _rt < _rs.videoTracks[_ru].clips.numItems; _rt++) { _rv = _rs.videoTracks[_ru].clips[_rt]; if (coFilme(_rv) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_rv.projectItem.getMediaPath())) _s2 = _ru; }
if (_s2 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _s0 = _s2 + 1;
if (_s0 >= _rs.videoTracks.numTracks || _rs.videoTracks[_s0].clips.numItems || _rs.videoTracks[_s0].isLocked() || _rs.videoTracks[_s0].isMuted()) { var _s3 = _rs.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _s0, 0); if (_rs.videoTracks.numTracks <= _s3 || _rs.videoTracks[_s0].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_s1.setInPoint(0, 4); _s1.setOutPoint(_rz / RT_TICKS, 4); _rs.videoTracks[_s0].overwriteClip(_s1, rtT(0)); for (_rt = 0; _rt < _rs.videoTracks[_s0].clips.numItems; _rt++) if (_rs.videoTracks[_s0].clips[_rt].projectItem.name === _rq.nom) _rx = _rs.videoTracks[_s0].clips[_rt]; if (!_rx) return "ERR:Calque non posé."; _rr = _rx; _rx.name = CO_BASE + " " + _rq.lut;
}
if (!_rx) return "ERR:Pose d'abord la base 709."; if (_rz > 0 && Math.abs(Number(_rx.end.ticks) - _rz) > _ry / 2) _rx.end = rtT(_rz);
_rx.components[0].properties[0].setValue(_rq.dose, true); if (rtOff(_rx)) _rx.disabled = false; return "OK:" + (_rr ? 1 : 0);
} catch (_s4) { try { if (_rr) _rr.remove(false, false); } catch (_s5) {} return "ERR:" + _s4.toString() + " (ligne " + _s4.line + ")"; }
}
function coBaseEnleve() { try { var _s6 = app.project.activeSequence, _s7 = 0, _s8; while (_s7 < 20 && (_s8 = coTrouveBase(_s6))) { _s8.c.remove(false, false); _s7++; } return "OK:" + _s7; } catch (_s9) { return "ERR:" + _s9.toString(); } }
function coTrouveStyle(_sa) { for (var _sb = _sa.videoTracks.numTracks - 1; _sb >= 0; _sb--) for (var _sc = 0; _sc < _sa.videoTracks[_sb].clips.numItems; _sc++) if (coEstStyle(_sa.videoTracks[_sb].clips[_sc])) return { c: _sa.videoTracks[_sb].clips[_sc], p: _sb }; return null; }
function coStyleEnleve() { try { var _sd = app.project.activeSequence, _se = 0, _sf; while (_se < 20 && (_sf = coTrouveStyle(_sd))) { _sf.c.remove(false, false); _se++; } return "OK:" + _se; } catch (_sg) { return "ERR:" + _sg.toString(); } }
function coTrouveFx(_sh, _si) {
for (var _sj = 0; _sj < _sh.components.numItems; _sj++) { var _sk = _sh.components[_sj]; if (_sk.matchName !== _si.m) continue; if (!_si.sel || Math.abs(Number(_sk.properties[_si.sel[0]].getValue()) - _si.sel[1]) < 1) return { k: _sk, i: _sj }; }
return null;
}
function coPoseFx(_sl, _sm, _sn) {
var _so = _sl.components.numItems, _sp = coQe(_sm, _sl.start.ticks); if (!_sp) return null; _sp.addVideoEffect(qe.project.getVideoEffectByName(_sn)); return _sl.components.numItems === _so + 1 ? _sl.components[2] : null;
}
function coRegleFx(_sq, _sr) { var _ss; if (_sr.coul) _sq.properties[_sr.coul[0]].setColorValue(255, _sr.coul[1], _sr.coul[2], _sr.coul[3], false); for (_ss = 0; _ss < _sr.v.length; _ss++) _sq.properties[_sr.v[_ss][0]].setValue(_sr.v[_ss][1], false); }
function coStyle(_st) {
var _su = null, _sv = null;
try {
var _sw = app.project.activeSequence, _sx, _sy, _sz, _t0; if (!_sw || _sw.sequenceID !== _st.id) return "ERR:La séquence a changé.";
_sx = Number(_sw.timebase); var _t1 = coTrouveStyle(_sw), _t2 = _t1 ? _t1.c : null, _t3 = _st.fx || [], _t4 = _t1 ? _t1.p : -1, _t5 = 0, _t6 = Number(_st.fin), _t7 = [], _t8, _t9;
if (_t2) {
var _ta = 1e9, _tb = false;
for (_sy = 0; _sy < _t3.length; _sy++) { _t9 = coTrouveFx(_t2, _t3[_sy]); if (_t9) { if (_t9.i > _ta) _tb = true; _ta = _t9.i; } }
for (_sy = 0; _sy < _t3.length; _sy++) if (_t3[_sy].on && !coTrouveFx(_t2, _t3[_sy])) { if (_t3[_sy].avant) _tb = true; for (_sz = _sy + 1; _sz < _t3.length; _sz++) if (coTrouveFx(_t2, _t3[_sz])) _tb = true; }
if (_tb) { _sv = { d: Number(_t2.start.ticks), f: Number(_t2.end.ticks) }; if (_sw.videoTracks[_t4].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_t2 || _sv) {
var _tc = rtModele(_sw), _td = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _te = -1;
if (!_tc) return "ERR:Calque modèle absent."; if (!_td[0] || !_td[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_t6 > 0)) return "ERR:La séquence est vide.";
if (_sv) { _t5 = _sv.d; _t6 = _sv.f; _t2.remove(false, false); }
else {
for (_t0 = 0; _t0 < _sw.videoTracks.numTracks; _t0++) if (_sw.videoTracks[_t0].clips.numItems) _te = _t0;
for (_t0 = _te + 1; _t0 < _sw.videoTracks.numTracks && _t4 < 0; _t0++) if (!_sw.videoTracks[_t0].isLocked() && !_sw.videoTracks[_t0].isMuted()) _t4 = _t0;
if (_t4 < 0) { var _tf = _sw.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _tf, 0); if (_sw.videoTracks.numTracks <= _tf) return "ERR:Ajoute une piste vidéo en haut."; _t4 = _tf; }
}
_tc.setInPoint(0, 4); _tc.setOutPoint((_t6 - _t5) / RT_TICKS, 4); _sw.videoTracks[_t4].overwriteClip(_tc, rtT(_t5)); _t2 = null;
for (_sy = 0; _sy < _sw.videoTracks[_t4].clips.numItems; _sy++) if (Math.abs(Number(_sw.videoTracks[_t4].clips[_sy].start.ticks) - _t5) < _sx / 2) _t2 = _sw.videoTracks[_t4].clips[_sy];
if (!_t2) return "ERR:Calque non posé."; _su = _t2;
if (Math.abs(Number(_t2.end.ticks) - _t6) > _sx / 2) _t2.end = rtT(_t6);
_t2.name = CO_NOM;
for (_sy = 0; _sy < _t3.length; _sy++) if (_t3[_sy].avant && _t3[_sy].on) { _t8 = coEffet(_t3[_sy].noms); if (_t8) coPoseFx(_t2, _t4, _t8); }
if (!coPoseFx(_t2, _t4, _td[0]) || !coPoseFx(_t2, _t4, _td[1])) { _t2.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _tg = null, _th = null; for (_sz = 0; _sz < _t2.components.numItems; _sz++) { if (_t2.components[_sz].matchName === CO_CDL) _tg = _t2.components[_sz]; if (_t2.components[_sz].matchName === CO_LUM) _th = _t2.components[_sz]; }
if (!_tg || !_th) { if (_su) _su.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_sy = 0; _sy < _st.cdl.length; _sy++) _tg.properties[_sy].setValue(_st.cdl[_sy], false);
for (_sy = 0; _sy < _st.lum.length; _sy++) _th.properties[_st.lum[_sy][0]].setValue(_st.lum[_sy][1], false);
for (_sy = 0; _sy < _t3.length; _sy++) {
_t9 = coTrouveFx(_t2, _t3[_sy]); if (!_t9 && !_t3[_sy].on) continue;
if (!_t9) { _t8 = coEffet(_t3[_sy].noms); _sz = _t8 ? coPoseFx(_t2, _t4, _t8) : null; if (!_sz) { _t7.push(_t3[_sy].k); continue; } } else _sz = _t9.k;
coRegleFx(_sz, _t3[_sy]);
}
_t2.components[0].properties[0].setValue(_st.force, true); _t2.name = _st.nom; if (rtOff(_t2)) _t2.disabled = false;
return "OK:" + Math.round(Number(_t2.end.ticks) / _sx) + "/" + Math.round(Number(_st.fin) / _sx) + "/" + _t7.join(",");
} catch (_ti) { try { if (_su) _su.remove(false, false); } catch (_tj) {} return "ERR:" + _ti.toString() + " (ligne " + _ti.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_tk) {
var _tl = app.project.rootItem, _tm = null, _tn, _to = new File(_tk).fsName; for (_tn = 0; _tn < _tl.children.numItems; _tn++) if (_tl.children[_tn].name === "RED SFX" && _tl.children[_tn].type === 2) _tm = _tl.children[_tn];
if (!_tm) _tm = _tl.createBin("RED SFX");
function _tp() { for (var _tr = _tm.children.numItems - 1; _tr >= 0; _tr--) try { if (new File(_tm.children[_tr].getMediaPath()).fsName === _to) return _tm.children[_tr]; } catch (_ts) {} return null; }
var _tq = _tp(); if (_tq) return _tq; if (!new File(_tk).exists) return null; app.project.importFiles([_to], true, _tm, false); return _tp();
}
function sfxTrouve(_tt, _tu, _tv) { if (_tu >= _tt.audioTracks.numTracks) return null; var _tw = _tt.audioTracks[_tu].clips; for (var _tx = 0; _tx < _tw.numItems; _tx++) if (String(_tw[_tx].start.ticks) === String(_tv) && _tw[_tx].name.indexOf(SFX_NOM) === 0) return _tw[_tx]; return null; }
function sfxPose(_ty) {
var _tz = null;
try {
var _u0 = app.project.activeSequence, _u1, _u2; if (!_u0) return "ERR:Ouvre une séquence d'abord."; if (_ty.seq && _ty.seq !== _u0.sequenceID) return "ERR:La séquence a changé.";
var _u3 = sfxItem(_ty.f); if (!_u3) return "ERR:Son introuvable : " + _ty.nom;
var _u4 = Number(_u0.timebase), _u5 = RT_TICKS, _u6 = Number(_ty.cible), _u7 = _u6 - _ty.pic / _ty.v * _u5, _u8 = 0; if (_u7 < 0) { _u8 = -_u7 / _u5 * _ty.v; _u7 = 0; }
_u7 = Math.round(_u7 / _u4) * _u4; var _u9 = _u7 + (_ty.fin - _u8) / _ty.v * _u5, _ua = _u4 * 4, _ub = _u7 + (_ty.duree - _u8) * _u5; if (_u9 - _u7 < _u4 * 2) return "ERR:Son trop court à cet endroit.";
var _uc = _ty.ancien ? sfxTrouve(_u0, _ty.ancien.piste, _ty.ancien.start) : null, _ud = _uc ? _ty.ancien.piste : -1; if (_uc) _uc.remove(false, false);
function _ue(_uo) { var _up = _u0.audioTracks[_uo]; try { if (_up.isLocked() || _up.isMuted()) return false; } catch (_ur) {} for (var _uq = 0; _uq < _up.clips.numItems; _uq++) if (Number(_up.clips[_uq].start.ticks) < Math.max(_u9, _ub) + _ua && Number(_up.clips[_uq].end.ticks) > _u7 - _ua) return false; return true; }
var _uf = _ud >= 0 && _ue(_ud) ? _ud : -1; for (_u2 = 1; _u2 < _u0.audioTracks.numTracks && _uf < 0; _u2++) if (_ue(_u2)) _uf = _u2;
app.enableQE(); if (_uf < 0) { var _ug = _u0.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _ug); if (_u0.audioTracks.numTracks <= _ug) return "ERR:Ajoute une piste audio libre."; _uf = _ug; }
_u3.setInPoint(_u8, 4); _u3.setOutPoint(_ty.duree, 4); var _uh = _u0.audioTracks[_uf]; _uh.overwriteClip(_u3, rtT(_u7));
for (_u1 = 0; _u1 < _uh.clips.numItems; _u1++) if (Math.abs(Number(_uh.clips[_u1].start.ticks) - _u7) < _u4 / 2) _tz = _uh.clips[_u1]; if (!_tz) return "ERR:Son non posé.";
_tz.name = SFX_NOM + _ty.nom; var _ui = 1;
if (Math.abs(_ty.v - 1) > 0.004) {
var _uj = qe.project.getActiveSequence().getAudioTrackAt(_uf), _uk = null; for (_u1 = 0; _u1 < _uj.numItems; _u1++) { var _ul = _uj.getItemAt(_u1); if (_ul && _ul.type === "Clip" && String(_ul.start.ticks) === String(_tz.start.ticks)) _uk = _ul; }
if (_uk) _uk.setSpeed(_ty.v, "", false, _ty.ton === true, false);
for (_u1 = 0; _u1 < _uh.clips.numItems; _u1++) if (Math.abs(Number(_uh.clips[_u1].start.ticks) - _u7) < _u4 / 2) _tz = _uh.clips[_u1];
_ui = Number(_tz.getSpeed()) || 1; if (Math.abs(_ui - 1) < 0.004 && _uk) _ui = _ty.v;
}
_tz.end = rtT(Number(_tz.start.ticks) + Math.max(_u4, Math.round((_ty.fin - _u8) / _ui * _u5 / _u4) * _u4));
var _um = _u6 - (Number(_tz.start.ticks) + (_ty.pic - _u8) / _ui * _u5); if (!_u8 && Math.abs(_um) > _u4 / 2 && Math.abs(_um) < _ua) { var _un = new Time(); _un.ticks = String(Math.round(_um / _u4) * _u4); _tz.move(_un); }
_tz.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _ty.db) - 15) / 20), true);
return "OK:" + _uf + "/" + _tz.start.ticks + "/" + Math.round((Number(_tz.start.ticks) + (_ty.pic - _u8) / _ui * _u5 - _u6) / _u5 * 1000) + "/" + Math.round(_ui * 100);
} catch (_us) { try { if (_tz) _tz.remove(false, false); } catch (_ut) {} return "ERR:" + _us.toString() + " (ligne " + _us.line + ")"; }
}
function sfxEnleve(_uu) {
try {
var _uv = app.project.activeSequence, _uw = 0, _ux, _uy, _uz; if (!_uv) return "ERR:Ouvre une séquence d'abord.";
if (_uu) { for (_ux = 0; _ux < _uu.length; _ux++) { _uz = sfxTrouve(_uv, _uu[_ux][0], _uu[_ux][1]); if (_uz) { _uz.remove(false, false); _uw++; } } return "OK:" + _uw; }
var _v0 = Number(_uv.getPlayerPosition().ticks); for (_uy = _uv.audioTracks.numTracks - 1; _uy >= 0 && !_uw; _uy--) for (_ux = 0; _ux < _uv.audioTracks[_uy].clips.numItems; _ux++) { _uz = _uv.audioTracks[_uy].clips[_ux]; if (_uz.name.indexOf(SFX_NOM) === 0 && Number(_uz.start.ticks) <= _v0 && Number(_uz.end.ticks) > _v0) { _uz.remove(false, false); _uw++; break; } }
return "OK:" + _uw;
} catch (_v1) { return "ERR:" + _v1.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_v2) { return _v2.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_v3, _v4) {
for (var _v5 = _v3.videoTracks.numTracks - 1; _v5 >= 0; _v5--) { var _v6 = _v3.videoTracks[_v5]; if (_v6.isMuted()) continue; for (var _v7 = 0; _v7 < _v6.clips.numItems; _v7++) { var _v8 = _v6.clips[_v7]; if (Number(_v8.start.ticks) <= _v4 && Number(_v8.end.ticks) > _v4 && !lumEst(_v8) && coFilme(_v8)) return { c: _v8, p: _v5 }; } }
return null;
}
function lumFiche(_v9, _va, _vb) { return { p: _vb, s: String(_va.start.ticks), e: String(_va.end.ticks), nom: _va.name }; }
function lumPlan(_vc) {
try {
var _vd = app.project.activeSequence; if (!_vd) return rtJson({ err: "Ouvre une séquence d'abord." });
var _ve = Number(_vd.getPlayerPosition().ticks), _vf = [], _vg, _vh, _vi, _vj = null, _vk = 0, _vl;
for (_vg = 0; _vg < _vd.videoTracks.numTracks; _vg++) for (_vh = 0; _vh < _vd.videoTracks[_vg].clips.numItems; _vh++) { _vi = _vd.videoTracks[_vg].clips[_vh]; if (!_vi.isSelected()) continue; if (lumEst(_vi)) { _vk++; _vj = { piste: _vg, start: String(_vi.start.ticks), nom: _vi.name }; } else if (_vc && coFilme(_vi)) _vf.push(lumFiche(_vd, _vi, _vg)); }
if (!_vc) { _vl = lumDansPlan(_vd, _ve); if (_vl) _vf.push(lumFiche(_vd, _vl.c, _vl.p)); }
var _vm = ""; try { _vm = new File(app.project.path).parent.fsName; } catch (_vn) {}
return rtJson({ id: _vd.sequenceID, w: Number(_vd.frameSizeHorizontal), h: Number(_vd.frameSizeVertical), im: Number(_vd.timebase), fps: RT_TICKS / Number(_vd.timebase), pos: String(_ve), dossier: _vm, lum: _vk === 1 ? _vj : null, plans: _vf });
} catch (_vo) { return rtJson({ err: _vo.toString() + " (ligne " + _vo.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_vp, _vq) {
var _vr = app.project.activeSequence; if (rtSuite(_vr, Number(_vr.getPlayerPosition().ticks), 1, [_vp], "jpg", !_vq)) return;
if (lumJpg) { try {
var _vs = new File(_vp).fsName, _vt = new File(_vs + ".jpg"), _vu, _vv = new File(_vs), _vw = qe.project.getActiveSequence(); if (_vt.exists) _vt.remove(); _vw.exportFrameJPEG(_vw.CTI.timecode, _vs);
for (_vu = 0; _vu < 8; _vu++) { if (_vt.exists && _vt.length > 0) return; if (_vv.exists && _vv.length > 0 && _vv.rename(_vt.name)) return; $.sleep(40); }
} catch (_vx) {} lumJpg = false; }
rtPhotoPng(_vp);
}
function lumPhotos(_vy, _vz, _w0, _w1, _w2) {
var _w3 = app.project.activeSequence, _w4 = [], _w5 = "OK", _w6, _w7 = null, _w8, _w9, _wa;
try {
if (!_w3 || _w3.sequenceID !== _vy) return "ERR:La séquence a changé."; var _wb = coPlan(_vz, _w0); if (!_wb) return "ERR:Le plan a bougé, recommence.";
var _wc = Number(_w3.timebase), _wd = Number(_wb.start.ticks), _we = _wd + _w1[0] * _wc, _wf = _wd + (_w1[_w1.length - 1] + 1) * _wc; _w7 = _w3.getPlayerPosition().ticks;
for (_w8 = _vz + 1; _w8 < _w3.videoTracks.numTracks; _w8++) for (_w9 = 0; _w9 < _w3.videoTracks[_w8].clips.numItems; _w9++) { _w6 = _w3.videoTracks[_w8].clips[_w9]; if (Number(_w6.start.ticks) < _wf && Number(_w6.end.ticks) > _we && !rtOff(_w6) && !coEstBase(_w6)) { _w6.disabled = true; _w4.push(_w6); } }
app.enableQE(); var _wg = _w1[_w1.length - 1] - _w1[0] + 1, _wh = []; for (_w9 = 0; _w9 < _wg; _w9++) _wh.push(null); for (_w9 = 0; _w9 < _w1.length; _w9++) _wh[_w1[_w9] - _w1[0]] = _w2 + _w1[_w9];
if (_wg > 3 * _w1.length || !rtSuite(_w3, _we, _wg, _wh, "jpg", true)) for (_w9 = 0; _w9 < _w1.length; _w9++) { _w3.setPlayerPosition(String(_wd + _w1[_w9] * _wc)); lumPhoto(_w2 + _w1[_w9]); }
} catch (_wi) { _w5 = "ERR:" + _wi.toString(); }
for (_wa = 0; _wa < _w4.length; _wa++) try { _w4[_wa].disabled = false; } catch (_wj) {}
if (_w7 !== null) try { _w3.setPlayerPosition(String(_w7)); } catch (_wk) {}
return _w5;
}
function lumItem(_wl) {
var _wm = app.project.rootItem, _wn = null, _wo, _wp = new File(_wl).fsName; for (_wo = 0; _wo < _wm.children.numItems; _wo++) if (_wm.children[_wo].name === "RED LUMIÈRES" && _wm.children[_wo].type === 2) _wn = _wm.children[_wo];
if (!_wn) _wn = _wm.createBin("RED LUMIÈRES");
function _wq() { for (var _ws = _wn.children.numItems - 1; _ws >= 0; _ws--) try { if (new File(_wn.children[_ws].getMediaPath()).fsName === _wp) return _wn.children[_ws]; } catch (_wt) {} return null; }
var _wr = _wq(); if (_wr) return _wr; if (!new File(_wl).exists) return null; app.project.importFiles([_wp], true, _wn, false); return _wq();
}
function lumTrouve(_wu, _wv) { if (!_wv || _wv.piste >= _wu.videoTracks.numTracks) return null; var _ww = _wu.videoTracks[_wv.piste].clips; for (var _wx = 0; _wx < _ww.numItems; _wx++) if (String(_ww[_wx].start.ticks) === String(_wv.start) && lumEst(_ww[_wx])) return _ww[_wx]; return null; }
function lumGlow(_wy) { var _wz = app.project.activeSequence, _x0, _x1, _x2; for (_x0 = _wz.videoTracks.numTracks - 1; _x0 >= 0; _x0--) { _x2 = _wz.videoTracks[_x0].clips; for (_x1 = 0; _x1 < _x2.numItems; _x1++) if (_x2[_x1].name === LUM_NOM + "Glow" && Math.abs(Number(_x2[_x1].start.ticks) - Number(_wy)) < Number(_wz.timebase) / 2) return "OK:" + rtJson({ piste: _x0, start: String(_x2[_x1].start.ticks) }); } return "OK:null"; }
function lumPose(_x3) {
var _x4 = null;
try {
var _x5 = app.project.activeSequence, _x6, _x7, _x8; if (!_x5 || _x5.sequenceID !== _x3.id) return "ERR:La séquence a changé."; var _x9 = coPlan(_x3.p, _x3.s); if (!_x9) return "ERR:Le plan a bougé, recommence.";
var _xa = _x3.suite ? poItem(_x3.f, true, RT_TICKS / Number(_x5.timebase)) : lumItem(_x3.f); if (!_xa) return "ERR:Image de lumière introuvable.";
var _xb = Number(_x5.timebase), _xc = Number(_x9.start.ticks), _xd = Number(_x9.end.ticks), _xe = lumTrouve(_x5, _x3.ancien), _xf = _xe ? _x3.ancien.piste : -1; if (_xe) _xe.remove(false, false);
_xa.setInPoint(0, 4); _xa.setOutPoint((_xd - _xc - _xb / 4) / RT_TICKS, 4); var _xg = _xd;
function _xh(_xq) { var _xr = _x5.videoTracks[_xq]; if (_xr.isLocked() || _xr.isMuted()) return false; for (var _xs = 0; _xs < _xr.clips.numItems; _xs++) if (Number(_xr.clips[_xs].start.ticks) < Math.max(_xd, _xg) - _xb / 2 && Number(_xr.clips[_xs].end.ticks) > _xc + _xb / 2) return false; return true; }
var _xi = _xf > _x3.p && _xh(_xf) ? _xf : -1; for (_x7 = _x3.p + 1; _x7 < _x5.videoTracks.numTracks && _xi < 0; _x7++) if (_xh(_x7)) _xi = _x7;
if (_xi < 0) { app.enableQE(); var _xj = _x5.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _xj, 0); if (_x5.videoTracks.numTracks <= _xj) return "ERR:Ajoute une piste vidéo libre au-dessus."; _xi = _xj; }
var _xk = _x5.videoTracks[_xi]; _xk.overwriteClip(_xa, rtT(_xc)); for (_x8 = 0; _x8 < _xk.clips.numItems; _x8++) if (Math.abs(Number(_xk.clips[_x8].start.ticks) - _xc) < _xb / 2) _x4 = _xk.clips[_x8]; if (!_x4) return "ERR:Lumière non posée.";
_x4.end = rtT(_xd); if (Math.abs(Number(_x4.end.ticks) - _xd) > _xb) { _x4.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_x4.name = LUM_NOM + _x3.nom; var _xl = _x4.components[0], _xm = _x4.components[1], _xn = Number(_x4.inPoint.ticks);
_xl.properties[1].setValue(22, false); _xm.properties[1].setValue(_x3.ech, false); _xm.properties[4].setValue(_x3.rot, false);
function _xo(_xt, _xu, _xv) { if (_xu.length === 1) { _xt.setValue(_xv(_xu[0]), false); return; } _xt.setTimeVarying(true); for (var _xw = 0; _xw < _xu.length; _xw++) { var _xx = new Time(); _xx.ticks = String(Math.round(_xn + _xu[_xw][0] * _xb)); _xt.addKey(_xx); _xt.setValueAtKey(_xx, _xv(_xu[_xw]), _xw === _xu.length - 1); } }
_xo(_xl.properties[0], _x3.V, function (_xy) { return _xy[1]; }); _xo(_xm.properties[0], _x3.P, function (_xz) { return [_xz[1], _xz[2]]; });
try { var _xp = _x5.getSelection(); for (_x6 = 0; _xp && _x6 < _xp.length; _x6++) _xp[_x6].setSelected(false, false); _x4.setSelected(false, true); } catch (_y0) {}
return "OK:" + _xi + "/" + _x4.start.ticks;
} catch (_y1) { try { if (_x4) _x4.remove(false, false); } catch (_y2) {} return "ERR:" + _y1.toString() + " (ligne " + _y1.line + ")"; }
}
function lumEnleve() {
try {
var _y3 = app.project.activeSequence, _y4 = 0, _y5, _y6, _y7; if (!_y3) return "ERR:Ouvre une séquence d'abord."; var _y8 = Number(_y3.getPlayerPosition().ticks);
for (_y5 = _y3.videoTracks.numTracks - 1; _y5 >= 0; _y5--) for (_y6 = _y3.videoTracks[_y5].clips.numItems - 1; _y6 >= 0; _y6--) { _y7 = _y3.videoTracks[_y5].clips[_y6]; if (lumEst(_y7) && _y7.isSelected()) { _y7.remove(false, false); _y4++; } }
for (_y5 = _y3.videoTracks.numTracks - 1; _y5 >= 0 && !_y4; _y5--) for (_y6 = 0; _y6 < _y3.videoTracks[_y5].clips.numItems; _y6++) { _y7 = _y3.videoTracks[_y5].clips[_y6]; if (lumEst(_y7) && Number(_y7.start.ticks) <= _y8 && Number(_y7.end.ticks) > _y8) { _y7.remove(false, false); _y4++; break; } }
return "OK:" + _y4;
} catch (_y9) { return "ERR:" + _y9.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_ya) { return _ya.name.indexOf(D3_NOM) === 0 || _ya.name.indexOf(D3_FOND) === 0; }
function d3Sous(_yb) {
var _yc = Number(_yb.getPlayerPosition().ticks), _yd, _ye, _yf, _yg, _yh = null, _yi = null;
for (_yg = 0; _yg < 2 && !_yh; _yg++) for (_yd = _yb.videoTracks.numTracks - 1; _yd >= 0 && !_yh; _yd--) for (_ye = 0; _ye < _yb.videoTracks[_yd].clips.numItems; _ye++) { _yf = _yb.videoTracks[_yd].clips[_ye]; if (_yf.name.indexOf(D3_NOM) === 0 && (_yg ? Number(_yf.start.ticks) <= _yc && Number(_yf.end.ticks) > _yc : _yf.isSelected())) { _yh = { c: _yf, p: _yd }; break; } }
for (_yd = _yb.videoTracks.numTracks - 1, _yg = null; _yd >= 0 && !_yg; _yd--) for (_ye = 0; _ye < _yb.videoTracks[_yd].clips.numItems; _ye++) { _yf = _yb.videoTracks[_yd].clips[_ye]; if (_yf.name.indexOf(D3_FOND) === 0 && _yf.isSelected()) { _yg = _yf; break; } }
if (_yg && !(_yh && _yh.c.isSelected())) for (_yd = 0; _yd < _yb.videoTracks.numTracks; _yd++) for (_ye = 0; _ye < _yb.videoTracks[_yd].clips.numItems; _ye++) { _yf = _yb.videoTracks[_yd].clips[_ye]; if (_yf.name.indexOf(D3_NOM) === 0 && String(_yf.start.ticks) === String(_yg.start.ticks)) _yh = { c: _yf, p: _yd }; }
if (!_yh) return null;
var _yj = [_yh.c], _yk = /\((\d+)\/(\d+)\)$/.exec(_yh.c.name), _yl = true, _ym = _yb.videoTracks[_yh.p].clips, _yn;
while (_yk && _yl) { _yl = false; for (_ye = 0; _ye < _ym.numItems; _ye++) { _yf = _ym[_ye]; _yn = /\((\d+)\/(\d+)\)$/.exec(_yf.name); if (!_yn || _yn[2] !== _yk[2] || _yf.name.indexOf(D3_NOM) !== 0) continue; if (String(_yf.end.ticks) === String(_yj[0].start.ticks) && Number(_yn[1]) === Number(/\((\d+)\//.exec(_yj[0].name)[1]) - 1) { _yj.unshift(_yf); _yl = true; } else if (String(_yf.start.ticks) === String(_yj[_yj.length - 1].end.ticks) && Number(_yn[1]) === Number(/\((\d+)\//.exec(_yj[_yj.length - 1].name)[1]) + 1) { _yj.push(_yf); _yl = true; } } }
for (_yd = _yh.p - 1; _yd >= 0 && !_yi; _yd--) for (_ye = 0; _ye < _yb.videoTracks[_yd].clips.numItems; _ye++) { _yf = _yb.videoTracks[_yd].clips[_ye]; if (_yf.name.indexOf(D3_FOND) === 0 && String(_yf.start.ticks) === String(_yj[0].start.ticks)) { _yi = { c: _yf, p: _yd }; break; } }
return { o: { c: _yj[0], p: _yh.p }, f: _yi, S: _yj };
}
function d3Info() {
try {
var _yo = app.project.activeSequence; if (!_yo) return rtJson({ err: "Ouvre une séquence d'abord." }); var _yp = "", _yq = d3Sous(_yo); try { _yp = new File(app.project.path).parent.fsName; } catch (_yr) {}
return rtJson({ id: _yo.sequenceID, w: Number(_yo.frameSizeHorizontal), h: Number(_yo.frameSizeVertical), fps: RT_TICKS / Number(_yo.timebase), dossier: _yp, sur: _yq ? _yq.o.c.name : "", modele: !!rtModele(_yo) });
} catch (_ys) { return rtJson({ err: _ys.toString() + " (ligne " + _ys.line + ")" }); }
}
function d3Suit(_yt) {
try {
var _yu = app.project.activeSequence, _yv, _yw = null, _yx, _yy; if (!_yu) return "NON"; try { _yv = _yu.getSelection(); if (_yv && _yv.length) _yw = _yv[0]; } catch (_yz) {}
_yx = _yu.sequenceID + "|" + _yu.getPlayerPosition().ticks + "|" + (_yw ? _yw.nodeId + "|" + _yw.start.ticks + "|" + _yv.length : ""); if (_yx === _yt) return "=";
_yy = d3Sous(_yu); return rtJson({ cle: _yx, seq: _yu.sequenceID, pos: _yu.getPlayerPosition().seconds, im: Number(_yu.timebase) / RT_TICKS, sur: _yy ? { id: String(_yy.S[0].nodeId), nom: _yy.S[0].name, t0: _yy.S[0].start.seconds, choisi: !!(_yw && d3Est(_yw)) } : null });
} catch (_z0) { return "NON"; }
}
function d3Audio(_z1, _z2) {
try {
var _z3 = app.project.activeSequence, _z4 = [], _z5 = {}, _z6, _z7, _z8, _z9, _za, _zb; for (_z6 = 0; _z6 < _z3.audioTracks.numTracks; _z6++) { if (_z3.audioTracks[_z6].isMuted()) continue;
for (_z7 = 0; _z7 < _z3.audioTracks[_z6].clips.numItems; _z7++) { _z8 = _z3.audioTracks[_z6].clips[_z7]; if (_z8.start.seconds >= _z2 || _z8.end.seconds <= _z1 || rtOff(_z8)) continue; _z9 = ""; try { _z9 = String(_z8.projectItem.getMediaPath()); } catch (_zc) {} if (!_z9) continue; _za = _z9 + "|" + _z8.start.ticks; if (_z5[_za]) continue; _z5[_za] = 1; _zb = 1; try { _zb = Number(_z8.getSpeed()) || 1; } catch (_zd) {} _z4.push({ f: _z9, a: _z8.start.seconds, b: _z8.end.seconds, e: _z8.inPoint.seconds, v: _zb }); } }
return rtJson({ L: _z4 });
} catch (_ze) { return "ERR:" + _ze.toString(); }
}
function d3Retire(_zf) { for (var _zg = _zf.S.length - 1; _zg >= 0; _zg--) _zf.S[_zg].remove(false, false); if (_zf.f) _zf.f.c.remove(false, false); }
function d3Item(_zh) {
var _zi = app.project.rootItem, _zj = null, _zk, _zl = new File(_zh).fsName; for (_zk = 0; _zk < _zi.children.numItems; _zk++) if (_zi.children[_zk].name === "RED 3D" && _zi.children[_zk].type === 2) _zj = _zi.children[_zk];
if (!_zj) _zj = _zi.createBin("RED 3D");
function _zm() { for (var _zo = _zj.children.numItems - 1; _zo >= 0; _zo--) try { if (new File(_zj.children[_zo].getMediaPath()).fsName === _zl) return _zj.children[_zo]; } catch (_zp) {} return null; }
var _zn = _zm(); if (_zn) return _zn; if (!new File(_zh).exists) return null; app.project.importFiles([_zl], true, _zj, false); return _zm();
}
function d3Vue(_zq) {
var _zr = app.project.activeSequence, _zs = null, _zt = "OK"; if (!_zr) return "ERR:Ouvre une séquence d'abord.";
try {
var _zu = Number(_zr.timebase), _zv = Number(_zr.getPlayerPosition().ticks), _zw, _zx, _zy, _zz = [], _100, _101, _102, _103;
for (_zw = 0; _zw < _zr.videoTracks.numTracks; _zw++) for (_zx = 0; _zx < _zr.videoTracks[_zw].clips.numItems; _zx++) { _zy = _zr.videoTracks[_zw].clips[_zx]; if (d3Est(_zy) && !rtOff(_zy)) _zz.push([Number(_zy.start.ticks), Number(_zy.end.ticks)]); }
function _104(_105) { for (var _106 = 0; _106 < _zz.length; _106++) if (_zz[_106][0] <= _105 && _zz[_106][1] > _105) return _zz[_106]; return null; }
for (_101 = 0; _101 < 2; _101++) { _100 = _zv; _102 = 0; while ((_103 = _104(_100)) && _102++ < 200) _100 = _101 ? _103[1] : _103[0] - _zu; if (_100 >= 0 && _100 < Number(_zr.end) && !_104(_100)) break; _100 = _zv; }
app.enableQE(); if (_100 !== _zv) { _zs = _zr.getPlayerPosition().ticks; _zr.setPlayerPosition(String(_100)); }
lumPhoto(_zq);
} catch (_107) { _zt = "ERR:" + _107.toString(); }
if (_zs !== null) _zr.setPlayerPosition(_zs);
return _zt;
}
function d3Pistes(_108, _109, _10a, _10b) {
var _10c = Number(_108.timebase), _10d = -1, _10e = [], _10f, _10g, _10h;
for (_10f = 0; _10f < _108.videoTracks.numTracks; _10f++) for (_10g = 0; _10g < _108.videoTracks[_10f].clips.numItems; _10g++) { _10h = _108.videoTracks[_10f].clips[_10g]; if (Number(_10h.start.ticks) < _10a - _10c / 2 && Number(_10h.end.ticks) > _109 + _10c / 2) _10d = _10f; }
for (_10f = _10d + 1; _10f < _108.videoTracks.numTracks && _10e.length < _10b; _10f++) if (!_108.videoTracks[_10f].isLocked() && !_108.videoTracks[_10f].isMuted()) _10e.push(_10f);
while (_10e.length < _10b) { app.enableQE(); var _10i = _108.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _10i, 0); if (_108.videoTracks.numTracks <= _10i) return null; _10e.push(_10i); }
return _10e;
}
function d3Scene(_10j) {
var _10k = null, _10l;
try {
var _10m = app.project.activeSequence, _10n, _10o; if (!_10m || _10m.sequenceID !== _10j.id) return "ERR:La séquence a changé."; var _10p = d3Item(_10j.fo); if (!_10p) return "ERR:Fichier de la scène introuvable.";
var _10q = Number(_10m.timebase), _10r = Math.round(Number(_10m.getPlayerPosition().ticks) / _10q) - _10j.avance, _10s = _10r * _10q, _10t, _10u, _10v, _10w, _10x;
if (_10j.remplace) { _10o = d3Sous(_10m); if (!_10o) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _10s = Number(_10o.o.c.start.ticks); }
else if (_10r < 0) return "ERR:Il manque " + (-_10r) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_10o) d3Retire(_10o);
_10t = _10s + _10j.n * _10q; _10u = d3Pistes(_10m, _10s, _10t, 1); if (!_10u) return "ERR:Ajoute une piste vidéo libre au-dessus."; _10v = _10m.videoTracks[_10u[0]];
_10p.setInPoint(0, 4); _10p.setOutPoint((_10j.n * _10q - _10q / 4) / RT_TICKS, 4); _10v.overwriteClip(_10p, rtT(_10s)); for (_10l = 0; _10l < _10v.clips.numItems; _10l++) if (Math.abs(Number(_10v.clips[_10l].start.ticks) - _10s) < _10q / 2) _10k = _10v.clips[_10l];
if (!_10k) return "ERR:Scène non posée."; _10k.end = rtT(_10t); if (Math.abs(Number(_10k.end.ticks) - _10t) > _10q) throw new Error("Longueur refusée par Premiere."); _10k.name = D3_NOM + _10j.nom;
if (_10j.fondu > 0) { _10w = _10k.components[0].properties[0]; _10w.setTimeVarying(true); for (_10l = 0; _10l < 2; _10l++) { _10x = new Time(); _10x.ticks = String(Math.round(Number(_10k.inPoint.ticks) + (_10l ? _10j.n - 1 : Math.max(0, _10j.n - 1 - _10j.fondu)) * _10q)); _10w.addKey(_10x); _10w.setValueAtKey(_10x, _10l ? 0 : 100, false); } }
try { var _10y = _10m.getSelection(); for (_10n = 0; _10y && _10n < _10y.length; _10n++) _10y[_10n].setSelected(false, false); } catch (_10z) {} _10k.components[1].properties[1].setValue(_10j.ech, true);
return "OK:" + _10u[0];
} catch (_110) { if (_10k) try { _10k.remove(false, false); } catch (_111) {} return "ERR:" + _110.toString() + " (ligne " + _110.line + ")"; }
}
function d3Pose(_112) {
var _113 = [];
try {
var _114 = app.project.activeSequence, _115, _116, _117; if (!_114 || _114.sequenceID !== _112.id) return "ERR:La séquence a changé.";
var _118, _119, _11a = _112.ff ? d3Item(_112.ff) : (_112.deco ? rtModele(_114) : null); for (_115 = 0; _115 < _112.L.length; _115++) if (!(_112.L[_115].it = d3Item(_112.L[_115].fo))) return "ERR:Fichier de l'objet introuvable : " + _112.L[_115].nom; if (_112.ff && !_11a) return "ERR:Fichier du fond introuvable."; if (_112.deco && !_11a) return "ERR:Calque modèle absent."; if (_112.deco) rtRepere(_11a);
var _11b = Number(_114.timebase), _11c = RT_TICKS, _11d = Math.round(Number(_114.getPlayerPosition().ticks) / _11b) * _11b, _11e = _112.n, _11f = null, _11g = [], _11h = [];
if (_112.remplace) { var _11i = d3Sous(_114); if (!_11i) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _11d = Number(_11i.o.c.start.ticks); try { _11f = _11i.o.c.components[1].properties[0].isTimeVarying() ? null : _11i.o.c.components[1].properties[0].getValue(); } catch (_123) {} d3Retire(_11i); }
var _11j = _11d + _11e * _11b;
var _11k = _11a ? 2 : 1; _11g = d3Pistes(_114, _11d, _11j, _11k); if (!_11g) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _11l(_124, _125, _126, _127, _128, _129) {
var _12a = _11d + _128 * _11b, _12b; _12b = _12a + _129 * _11b;
_124.setInPoint(_127, 4); _124.setOutPoint(_127 + (_129 * _11b - _11b / 4) / _11c, 4); var _12c = _114.videoTracks[_125], _12d = null, _12e; _12c.overwriteClip(_124, rtT(_12a)); for (_12e = 0; _12e < _12c.clips.numItems; _12e++) if (Math.abs(Number(_12c.clips[_12e].start.ticks) - _12a) < _11b / 2) _12d = _12c.clips[_12e];
if (!_12d) throw new Error("Objet non posé."); _113.push(_12d); _12d.end = rtT(_12b); if (Math.abs(Number(_12d.end.ticks) - _12b) > _11b) throw new Error("Longueur refusée par Premiere."); _12d.name = _126; return _12d;
}
function _11m(_12f, _12g, _12h) { var _12i = coEffet(RT_FX[_12h][1]), _12j = _12i ? coPoseFx(_12f, _12g, _12i) : null; if (!_12j || _12j.matchName !== RT_FX[_12h][0]) { _11h.push(RT_FX[_12h][1][0]); return null; } return _12j; }
function _11n(_12k) { for (var _12l = 1; _12l < _119.length; _12l++) if (Math.abs(_119[_12l][_12k] - _119[0][_12k]) > 1e-3) return true; return false; }
function _11o(_12m, _12n, _12o, _12p) {
var _12q = Number(_12n.inPoint.ticks), _12r, _12s, _12t = false; for (_12r = 0; _12r < _12o.length; _12r++) if (_11n(_12o[_12r])) _12t = true; if (!_12t) { _12m.setValue(_12p(_119[0]), false); return; }
_12m.setTimeVarying(true); for (_12r = 0; _12r < _119.length; _12r++) { _12s = new Time(); _12s.ticks = String(Math.round(_12q + _119[_12r][0] * _11b)); _12m.addKey(_12s); _12m.setValueAtKey(_12s, _12p(_119[_12r]), false); }
}
function _11p(_12u, _12v) { if (!_11n(6) && !(_119[0][6] > 0)) return; var _12w = _11m(_12u, _12v, "teinte"); if (!_12w) return; _12w.properties[0].setColorValue(255, 255, 255, 255, false); _12w.properties[1].setColorValue(255, 255, 255, 255, false); _11o(_12w.properties[2], _12u, [6], function (_12x) { return _12x[6]; }); }
if (_112.deco) {
var _11q = _11l(_11a, _11g[0], D3_FOND, RT_REPERE, 0, _11e), _11r;
function _11s(_12y, _12z) { var _130 = Number(_11q.inPoint.ticks), _131 = _112.deco.K, _132, _133; if (_11e < 3) { _12y.setValue(_12z(1), false); return; } _12y.setTimeVarying(true); for (_132 = 0; _132 < _131.length; _132++) { if (_132 && _132 < _131.length - 1 && _131[_132 - 1] === _131[_132] && _131[_132 + 1] === _131[_132]) continue; _133 = new Time(); _133.ticks = String(Math.round(_130 + _132 * _11b)); _12y.addKey(_133); _12y.setValueAtKey(_133, _12z(_131[_132]), false); } }
if (_112.deco.sombre > 0 && (_11r = _11m(_11q, _11g[0], "niveaux"))) { _11s(_11r.properties[2], function (_134) { return 16 * _134 * _112.deco.sombre; }); _11s(_11r.properties[3], function (_135) { return 255 - 239 * _135 * _112.deco.sombre; }); }
if (_112.deco.flou > 0 && (_11r = _11m(_11q, _11g[0], "flou"))) { _11r.properties[2].setValue(true, false); _11s(_11r.properties[0], function (_136) { return _136 * _112.deco.flou; }); }
} else if (_11a) { _119 = _112.K; var _11t = _11l(_11a, _11g[0], D3_FOND, 0, 0, _11e), _11u = _11t.components[1].properties[1], _11v = Number(_11t.inPoint.ticks), _11w, _11x; _11p(_11t, _11g[0]); if (_11e < 3) _11u.setValue(_112.echF * 1.04, false); else { _11u.setTimeVarying(true); for (_11w = 0; _11w < 2; _11w++) { _11x = new Time(); _11x.ticks = String(Math.round(_11v + _11w * (_11e - 1) * _11b)); _11u.addKey(_11x); _11u.setValueAtKey(_11x, _112.echF * (1.04 + _11w * 0.04 * _11e * _11b / _11c), false); } } }
var _11y = _11g[_11k - 1], _11z, _120;
for (_118 = 0; _118 < _112.L.length; _118++) {
_119 = _112.L[_118].K; _11z = _11l(_112.L[_118].it, _11y, D3_NOM + _112.L[_118].nom, _112.deb || 0, _112.L[_118].d, _112.L[_118].n); _11z.components[1].properties[1].setValue(_112.ech, false); if (_11f) try { _11z.components[1].properties[0].setValue(_11f, false); } catch (_137) {}
if (_112.plein) { if (_120 = _11m(_11z, _11y, "teinte")) { _120.properties[0].setColorValue(255, _112.plein[0], _112.plein[1], _112.plein[2], false); _120.properties[1].setColorValue(255, _112.plein[0], _112.plein[1], _112.plein[2], false); _120.properties[2].setValue(100, false); } }
else if (_112.reflet > 0 && (_120 = _11m(_11z, _11y, "teinte"))) { _120.properties[0].setColorValue(255, 0, 0, 0, false); _120.properties[1].setColorValue(255, _112.coul[0], _112.coul[1], _112.coul[2], false); _120.properties[2].setValue(_112.reflet, false); }
_11p(_11z, _11y);
if (_11n(7) && (_120 = _11m(_11z, _11y, "flou"))) _11o(_120.properties[0], _11z, [7], function (_138) { return _138[7]; });
if (_112.ombre > 0 && (_120 = _11m(_11z, _11y, "ombre"))) { _120.properties[0].setColorValue(255, 0, 0, 0, false); _120.properties[1].setValue(_112.ombre * 2.55, false); _120.properties[2].setValue(180 - (_112.miroir ? -1 : 1) * (_112.angle || 0), false); _120.properties[3].setValue(28, false); _120.properties[4].setValue(60, false); }
if ((_11n(1) || _11n(2) || _11n(3) || _11n(4) || _11n(8) || Math.abs(_119[0][8] - 1) > 0.001 || Math.abs(_119[0][3] - 100) > 0.01 || Math.abs(_119[0][4]) > 0.01 || _119[0][1] || _119[0][2] || _112.miroir) && (_120 = _11m(_11z, _11y, "transfo"))) {
_120.properties[0].setValue([0.5, 0.5], false); _120.properties[2].setValue(false, false); _120.properties[9].setValue(false, false); _120.properties[10].setValue(200, false);
_11o(_120.properties[1], _11z, [1, 2], function (_139) { return [0.5 + _139[1], 0.5 + _139[2]]; }); _11o(_120.properties[3], _11z, [3], function (_13a) { return Math.max(0.01, _13a[3]); }); _11o(_120.properties[4], _11z, [3, 8], function (_13b) { var _13c = _13b[3] * _13b[8] * (_112.miroir ? -1 : 1); return Math.abs(_13c) < 0.01 ? 0.01 : _13c; }); _11o(_120.properties[7], _11z, [4], function (_13d) { return _13d[4]; });
}
if (_11n(5)) _11o(_11z.components[0].properties[0], _11z, [5], function (_13e) { return _13e[5]; });
}
try { var _121 = _114.getSelection(); for (_115 = 0; _121 && _115 < _121.length; _115++) _121[_115].setSelected(false, false); } catch (_13f) {} _11z.components[1].properties[1].setValue(_112.ech, true);
for (_115 = _11h.length - 1; _115 > 0; _115--) for (_116 = 0; _116 < _115; _116++) if (_11h[_116] === _11h[_115]) { _11h.splice(_115, 1); break; } return "OK:" + _11y + "/" + _11h.join(", ");
} catch (_13g) { for (var _122 = 0; _122 < _113.length; _122++) try { _113[_122].remove(false, false); } catch (_13h) {} return "ERR:" + _13g.toString() + " (ligne " + _13g.line + ")"; }
}
function d3Enleve() {
try { var _13i = app.project.activeSequence; if (!_13i) return "ERR:Ouvre une séquence d'abord."; var _13j = d3Sous(_13i); if (!_13j) return "OK:0"; d3Retire(_13j); return "OK:" + _13j.S.length; } catch (_13k) { return "ERR:" + _13k.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_13l) { return _13l.name.indexOf(PO_NOM) === 0 || _13l.name.indexOf(PO_OVE) === 0; }
function poSous(_13m) {
var _13n = Number(_13m.getPlayerPosition().ticks), _13o = null, _13p, _13q, _13r, _13s, _13t, _13u, _13v = true;
for (_13p = 0; _13p < 2 && !_13o; _13p++) for (_13q = _13m.videoTracks.numTracks - 1; _13q >= 0 && !_13o; _13q--) for (_13r = 0; _13r < _13m.videoTracks[_13q].clips.numItems; _13r++) { _13s = _13m.videoTracks[_13q].clips[_13r]; if (poEst(_13s) && (_13p ? Number(_13s.start.ticks) <= _13n && Number(_13s.end.ticks) > _13n : _13s.isSelected())) { _13o = { c: _13s, p: _13q }; break; } }
if (!_13o) return null; _13u = [_13o.c]; _13t = _13m.videoTracks[_13o.p].clips;
while (_13v) { _13v = false; for (_13r = 0; _13r < _13t.numItems; _13r++) { _13s = _13t[_13r]; if (_13s.name !== _13o.c.name || _13s.projectItem.nodeId !== _13o.c.projectItem.nodeId) continue; if (String(_13s.end.ticks) === String(_13u[0].start.ticks)) { _13u.unshift(_13s); _13v = true; } else if (String(_13s.start.ticks) === String(_13u[_13u.length - 1].end.ticks)) { _13u.push(_13s); _13v = true; } } }
return { S: _13u, p: _13o.p };
}
function poIci() {
try { var _13w = app.project.activeSequence, _13x = Number(_13w.getPlayerPosition().ticks), _13y = "OK:", _13z, _140, _141; for (_13z = 0; _13z < _13w.videoTracks.numTracks; _13z++) for (_140 = 0; _140 < _13w.videoTracks[_13z].clips.numItems; _140++) { _141 = _13w.videoTracks[_13z].clips[_140]; if (Number(_141.start.ticks) <= _13x && Number(_141.end.ticks) > _13x && !rtOff(_141)) { if (lumEst(_141)) _13y += "L"; else if (poEst(_141)) _13y += "P"; } } return _13y; } catch (_142) { return "OK:"; }
}
function poInfo() {
try {
var _143 = app.project.activeSequence, _144, _145 = ""; if (!_143) return "NON"; _144 = poSous(_143); if (!_144) return "RIEN"; try { _145 = new File(_144.S[0].projectItem.getMediaPath()).name; } catch (_146) {}
return rtJson({ nom: _144.S[0].name, f: decodeURIComponent(_145), s: String(_144.S[0].start.ticks), e: String(_144.S[_144.S.length - 1].end.ticks), op: Number(_144.S[0].components[0].properties[0].getValue()) });
} catch (_147) { return "NON"; }
}
function poItem(_148, _149, _14a) {
var _14b = app.project.rootItem, _14c = null, _14d, _14e = new File(_148).fsName, _14f, _14g, _14h = _149 ? "RED PARTICULES" : "RED OVERLAYS"; for (_14d = 0; _14d < _14b.children.numItems; _14d++) if (_14b.children[_14d].name === _14h && _14b.children[_14d].type === 2) _14c = _14b.children[_14d];
if (!_14c) _14c = _14b.createBin(_14h);
function _14i() { for (var _14j = _14c.children.numItems - 1; _14j >= 0; _14j--) try { if (new File(_14c.children[_14j].getMediaPath()).fsName === _14e) return _14c.children[_14j]; } catch (_14k) {} return null; }
_14f = _14i(); if (_14f) return _14f; if (!new File(_148).exists) return null; app.project.importFiles([_14e], true, _14c, !!_149); _14f = _14i(); if (!_14f) return null;
if (_149) { _14g = _14f.getFootageInterpretation(); if (Math.abs(_14g.frameRate - _14a) > 0.0005) { _14g.frameRate = _14a; _14f.setFootageInterpretation(_14g); } }
try { _14f.setScaleToFrameSize(); } catch (_14l) {}
return _14f;
}
function poPose(_14m) {
var _14n = [], _14o;
try {
var _14p = app.project.activeSequence, _14q, _14r, _14s, _14t, _14u, _14v, _14w, _14x, _14y, _14z, _150, _151; if (!_14p || _14p.sequenceID !== _14m.id) return "ERR:La séquence a changé."; _14r = Number(_14p.timebase);
_14z = poItem(_14m.f, _14m.suite, RT_TICKS / _14r); if (!_14z) return "ERR:Fichier introuvable."; _14s = Number(_14m.s); _14t = Number(_14m.e);
if (_14m.suite) _14v = _14m.n; else { try { _14z.clearInPoint(); _14z.clearOutPoint(); } catch (_153) {} _14v = Math.floor((_14z.getOutPoint().seconds - _14z.getInPoint().seconds) * RT_TICKS / _14r + 0.01); } if (!(_14v > 0)) return "ERR:Durée du fichier illisible.";
if ((_14t - _14s) / _14r / _14v > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_14m.remplace) { _14q = poSous(_14p); if (!_14q) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _14w = _14q.p; for (_14y = _14q.S.length - 1; _14y >= 0; _14y--) _14q.S[_14y].remove(false, false); }
else { _14w = d3Pistes(_14p, _14s, _14t, 1); if (!_14w) return "ERR:Ajoute une piste vidéo libre au-dessus."; _14w = _14w[0]; }
_14x = _14p.videoTracks[_14w]; try { var _152 = _14p.getSelection(); for (_14y = 0; _152 && _14y < _152.length; _14y++) _152[_14y].setSelected(false, false); } catch (_154) {}
for (_14u = _14s; _14u < _14t - _14r / 2; _14u += _14v * _14r) {
_150 = Math.min(_14t, _14u + _14v * _14r); _14z.setInPoint(0, 4); _14z.setOutPoint((_150 - _14u - _14r / 4) / RT_TICKS, 4); _14x.overwriteClip(_14z, rtT(_14u)); _14o = null; for (_14y = 0; _14y < _14x.clips.numItems; _14y++) if (Math.abs(Number(_14x.clips[_14y].start.ticks) - _14u) < _14r / 2) _14o = _14x.clips[_14y];
if (!_14o) throw new Error("Calque non posé."); _14n.push(_14o); _14o.end = rtT(_150); if (Math.abs(Number(_14o.end.ticks) - _150) > _14r) throw new Error("Longueur refusée par Premiere.");
_14o.name = (_14m.suite ? PO_NOM : PO_OVE) + _14m.nom; _14o.components[0].properties[1].setValue(_14m.fus, false); _14o.components[0].properties[0].setValue(_14m.op, false); _14o.components[1].properties[1].setValue(_14m.ech, _150 >= _14t - _14r / 2);
}
return "OK:" + _14w + "/" + _14n.length;
} catch (_155) { for (_151 = 0; _151 < _14n.length; _151++) try { _14n[_151].remove(false, false); } catch (_156) {} return "ERR:" + _155.toString() + " (ligne " + _155.line + ")"; }
}
function poEnleve() { try { var _157 = app.project.activeSequence, _158, _159; if (!_157) return "ERR:Ouvre une séquence d'abord."; _158 = poSous(_157); if (!_158) return "OK:0"; for (_159 = _158.S.length - 1; _159 >= 0; _159--) _158.S[_159].remove(false, false); return "OK:1"; } catch (_15a) { return "ERR:" + _15a.toString(); } }
function mirInfo() {
try {
var _15b = [], _15c = ""; try { _15c = new File(app.project.path).parent.fsName; } catch (_15e) {}
function _15d(_15f) { for (var _15g = 0; _15g < _15f.children.numItems; _15g++) { var _15h = _15f.children[_15g]; if (_15h.type === 2) _15d(_15h); else if (_15h.type === 1) try { var _15i = _15h.getMediaPath(); if (_15i && _15b.length < 5000) _15b.push(String(_15i)); } catch (_15j) {} } }
_15d(app.project.rootItem); return rtJson({ dossier: _15c, medias: _15b });
} catch (_15k) { return rtJson({ err: _15k.toString() }); }
}
function mirImporte(_15l) {
try {
var _15m = app.project.rootItem, _15n = null, _15o, _15p = {}, _15q = null, _15r = app.project.sequences, _15s = 0; for (_15o = 0; _15o < _15r.numSequences; _15o++) _15p[_15r[_15o].sequenceID] = 1;
for (_15o = 0; _15o < _15m.children.numItems; _15o++) if (_15m.children[_15o].name === "MIROIR" && _15m.children[_15o].type === 2) _15n = _15m.children[_15o]; if (!_15n) _15n = _15m.createBin("MIROIR");
app.project.importFiles([new File(_15l).fsName], true, _15n, false); _15r = app.project.sequences; for (_15o = 0; _15o < _15r.numSequences; _15o++) if (!_15p[_15r[_15o].sequenceID]) _15q = _15r[_15o];
if (!_15q) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_15q.sequenceID); var _15t = 0, _15u, _15v;
for (_15u = 0; _15u < _15q.videoTracks.numTracks; _15u++) for (_15v = 0; _15v < _15q.videoTracks[_15u].clips.numItems; _15v++) { _15t++; try { if (_15q.videoTracks[_15u].clips[_15v].projectItem.isOffline()) _15s++; } catch (_15w) {} }
return "OK:" + _15t + "/" + _15s + "/" + _15q.name;
} catch (_15x) { return "ERR:" + _15x.toString() + " (ligne " + _15x.line + ")"; }
}
function macInfos() {
try {
var _15y = app.project.activeSequence, _15z = [], _160 = [], _161, _162, _163, _164, _165, _166, _167; if (!_15y) return "ERR:Ouvre d'abord une séquence.";
for (_165 = 0; _165 < 2; _165++) { _164 = _165 ? _15y.audioTracks : _15y.videoTracks; for (_161 = 0; _161 < _164.numTracks; _161++) for (_162 = 0; _162 < _164[_161].clips.numItems; _162++) { if (_15z.length >= 1500) break; _163 = _164[_161].clips[_162]; _15z.push([(_165 ? "A" : "V") + (_161 + 1), _163.name, Math.round(_163.start.seconds * 1000) / 1000, Math.round(_163.end.seconds * 1000) / 1000, Math.round(_163.inPoint.seconds * 1000) / 1000]); } }
try { _166 = _15y.markers.getFirstMarker(); _167 = 0; while (_166 && _167++ < 300) { _160.push([Math.round(_166.start.seconds * 1000) / 1000, _166.name, _166.comments]); _166 = _15y.markers.getNextMarker(_166); } } catch (_168) {}
return rtJson({ projet: app.project.name, sequence: _15y.name, id: _15y.sequenceID, l: Number(_15y.frameSizeHorizontal), h: Number(_15y.frameSizeVertical), fps: RT_TICKS / Number(_15y.timebase), tete: _15y.getPlayerPosition().seconds, fin: Number(_15y.end) / RT_TICKS, entree: Number(_15y.getInPoint()), sortie: Number(_15y.getOutPoint()), plans: _15z, marqueurs: _160 });
} catch (_169) { return "ERR:" + _169.toString() + " (ligne " + _169.line + ")"; }
}
function macImage(_16a, _16b) {
var _16c = app.project.activeSequence, _16d, _16e = "OK"; if (!_16c) return "ERR:Ouvre d'abord une séquence."; _16d = _16c.getPlayerPosition().ticks;
try { app.enableQE(); if (_16a >= 0) _16c.setPlayerPosition(String(Math.round(_16a * RT_TICKS / Number(_16c.timebase)) * Number(_16c.timebase))); lumPhoto(_16b, true); } catch (_16f) { _16e = "ERR:" + _16f.toString(); }
if (_16a >= 0) _16c.setPlayerPosition(_16d);
return _16e;
}
function macVideo(_16g, _16h, _16i) {
var _16j = app.project.activeSequence, _16k = "ERR:Export impossible.", _16l = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _16m, _16n, _16o, _16p = null, _16q, _16r, _16s, _16t; if (!_16j) return "ERR:Ouvre d'abord une séquence.";
_16t = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _16m = [_16t + "/MediaIO", _16t + "/Contents/MediaIO", _16t.replace(/\/[^\/]*$/, "") + "/MediaIO", _16t.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_16n = 0; _16n < _16m.length && !_16p; _16n++) for (_16o = 0; _16o < _16l.length && !_16p; _16o++) { _16q = new File(_16m[_16n] + "/systempresets/4E49434B_48323634/" + _16l[_16o]); if (_16q.exists) _16p = _16q.fsName; }
if (!_16p) return "ERR:Préréglage d'export introuvable (" + _16t + ")";
_16r = Number(_16j.getInPoint()); _16s = Number(_16j.getOutPoint());
try { _16j.setInPoint(rtPile(_16g)); _16j.setOutPoint(rtPile(_16h)); _16q = new File(_16i); _16k = _16j.exportAsMediaDirect(_16q.fsName, _16p, 1); _16k = _16q.exists && _16q.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _16k; } catch (_16u) { _16k = "ERR:" + _16u.toString(); }
try { _16j.setInPoint(rtPile(_16r)); _16j.setOutPoint(rtPile(_16s)); } catch (_16v) {}
return _16k;
}
