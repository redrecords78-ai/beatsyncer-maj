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
function lumPose(_wy) {
var _wz = null;
try {
var _x0 = app.project.activeSequence, _x1, _x2, _x3; if (!_x0 || _x0.sequenceID !== _wy.id) return "ERR:La séquence a changé."; var _x4 = coPlan(_wy.p, _wy.s); if (!_x4) return "ERR:Le plan a bougé, recommence.";
var _x5 = _wy.suite ? poItem(_wy.f, true, RT_TICKS / Number(_x0.timebase)) : lumItem(_wy.f); if (!_x5) return "ERR:Image de lumière introuvable.";
var _x6 = Number(_x0.timebase), _x7 = Number(_x4.start.ticks), _x8 = Number(_x4.end.ticks), _x9 = lumTrouve(_x0, _wy.ancien), _xa = _x9 ? _wy.ancien.piste : -1; if (_x9) _x9.remove(false, false);
_x5.setInPoint(0, 4); _x5.setOutPoint((_x8 - _x7 - _x6 / 4) / RT_TICKS, 4); var _xb = _x8;
function _xc(_xl) { var _xm = _x0.videoTracks[_xl]; if (_xm.isLocked() || _xm.isMuted()) return false; for (var _xn = 0; _xn < _xm.clips.numItems; _xn++) if (Number(_xm.clips[_xn].start.ticks) < Math.max(_x8, _xb) - _x6 / 2 && Number(_xm.clips[_xn].end.ticks) > _x7 + _x6 / 2) return false; return true; }
var _xd = _xa > _wy.p && _xc(_xa) ? _xa : -1; for (_x2 = _wy.p + 1; _x2 < _x0.videoTracks.numTracks && _xd < 0; _x2++) if (_xc(_x2)) _xd = _x2;
if (_xd < 0) { app.enableQE(); var _xe = _x0.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _xe, 0); if (_x0.videoTracks.numTracks <= _xe) return "ERR:Ajoute une piste vidéo libre au-dessus."; _xd = _xe; }
var _xf = _x0.videoTracks[_xd]; _xf.overwriteClip(_x5, rtT(_x7)); for (_x3 = 0; _x3 < _xf.clips.numItems; _x3++) if (Math.abs(Number(_xf.clips[_x3].start.ticks) - _x7) < _x6 / 2) _wz = _xf.clips[_x3]; if (!_wz) return "ERR:Lumière non posée.";
_wz.end = rtT(_x8); if (Math.abs(Number(_wz.end.ticks) - _x8) > _x6) { _wz.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_wz.name = LUM_NOM + _wy.nom; var _xg = _wz.components[0], _xh = _wz.components[1], _xi = Number(_wz.inPoint.ticks);
_xg.properties[1].setValue(22, false); _xh.properties[1].setValue(_wy.ech, false); _xh.properties[4].setValue(_wy.rot, false);
function _xj(_xo, _xp, _xq) { if (_xp.length === 1) { _xo.setValue(_xq(_xp[0]), false); return; } _xo.setTimeVarying(true); for (var _xr = 0; _xr < _xp.length; _xr++) { var _xs = new Time(); _xs.ticks = String(Math.round(_xi + _xp[_xr][0] * _x6)); _xo.addKey(_xs); _xo.setValueAtKey(_xs, _xq(_xp[_xr]), _xr === _xp.length - 1); } }
_xj(_xg.properties[0], _wy.V, function (_xt) { return _xt[1]; }); _xj(_xh.properties[0], _wy.P, function (_xu) { return [_xu[1], _xu[2]]; });
try { var _xk = _x0.getSelection(); for (_x1 = 0; _xk && _x1 < _xk.length; _x1++) _xk[_x1].setSelected(false, false); _wz.setSelected(false, true); } catch (_xv) {}
return "OK:" + _xd + "/" + _wz.start.ticks;
} catch (_xw) { try { if (_wz) _wz.remove(false, false); } catch (_xx) {} return "ERR:" + _xw.toString() + " (ligne " + _xw.line + ")"; }
}
function lumEnleve() {
try {
var _xy = app.project.activeSequence, _xz = 0, _y0, _y1, _y2; if (!_xy) return "ERR:Ouvre une séquence d'abord."; var _y3 = Number(_xy.getPlayerPosition().ticks);
for (_y0 = _xy.videoTracks.numTracks - 1; _y0 >= 0; _y0--) for (_y1 = _xy.videoTracks[_y0].clips.numItems - 1; _y1 >= 0; _y1--) { _y2 = _xy.videoTracks[_y0].clips[_y1]; if (lumEst(_y2) && _y2.isSelected()) { _y2.remove(false, false); _xz++; } }
for (_y0 = _xy.videoTracks.numTracks - 1; _y0 >= 0 && !_xz; _y0--) for (_y1 = 0; _y1 < _xy.videoTracks[_y0].clips.numItems; _y1++) { _y2 = _xy.videoTracks[_y0].clips[_y1]; if (lumEst(_y2) && Number(_y2.start.ticks) <= _y3 && Number(_y2.end.ticks) > _y3) { _y2.remove(false, false); _xz++; break; } }
return "OK:" + _xz;
} catch (_y4) { return "ERR:" + _y4.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_y5) { return _y5.name.indexOf(D3_NOM) === 0 || _y5.name.indexOf(D3_FOND) === 0; }
function d3Sous(_y6) {
var _y7 = Number(_y6.getPlayerPosition().ticks), _y8, _y9, _ya, _yb, _yc = null, _yd = null;
for (_yb = 0; _yb < 2 && !_yc; _yb++) for (_y8 = _y6.videoTracks.numTracks - 1; _y8 >= 0 && !_yc; _y8--) for (_y9 = 0; _y9 < _y6.videoTracks[_y8].clips.numItems; _y9++) { _ya = _y6.videoTracks[_y8].clips[_y9]; if (_ya.name.indexOf(D3_NOM) === 0 && (_yb ? Number(_ya.start.ticks) <= _y7 && Number(_ya.end.ticks) > _y7 : _ya.isSelected())) { _yc = { c: _ya, p: _y8 }; break; } }
for (_y8 = _y6.videoTracks.numTracks - 1, _yb = null; _y8 >= 0 && !_yb; _y8--) for (_y9 = 0; _y9 < _y6.videoTracks[_y8].clips.numItems; _y9++) { _ya = _y6.videoTracks[_y8].clips[_y9]; if (_ya.name.indexOf(D3_FOND) === 0 && _ya.isSelected()) { _yb = _ya; break; } }
if (_yb && !(_yc && _yc.c.isSelected())) for (_y8 = 0; _y8 < _y6.videoTracks.numTracks; _y8++) for (_y9 = 0; _y9 < _y6.videoTracks[_y8].clips.numItems; _y9++) { _ya = _y6.videoTracks[_y8].clips[_y9]; if (_ya.name.indexOf(D3_NOM) === 0 && String(_ya.start.ticks) === String(_yb.start.ticks)) _yc = { c: _ya, p: _y8 }; }
if (!_yc) return null;
var _ye = [_yc.c], _yf = /\((\d+)\/(\d+)\)$/.exec(_yc.c.name), _yg = true, _yh = _y6.videoTracks[_yc.p].clips, _yi;
while (_yf && _yg) { _yg = false; for (_y9 = 0; _y9 < _yh.numItems; _y9++) { _ya = _yh[_y9]; _yi = /\((\d+)\/(\d+)\)$/.exec(_ya.name); if (!_yi || _yi[2] !== _yf[2] || _ya.name.indexOf(D3_NOM) !== 0) continue; if (String(_ya.end.ticks) === String(_ye[0].start.ticks) && Number(_yi[1]) === Number(/\((\d+)\//.exec(_ye[0].name)[1]) - 1) { _ye.unshift(_ya); _yg = true; } else if (String(_ya.start.ticks) === String(_ye[_ye.length - 1].end.ticks) && Number(_yi[1]) === Number(/\((\d+)\//.exec(_ye[_ye.length - 1].name)[1]) + 1) { _ye.push(_ya); _yg = true; } } }
for (_y8 = _yc.p - 1; _y8 >= 0 && !_yd; _y8--) for (_y9 = 0; _y9 < _y6.videoTracks[_y8].clips.numItems; _y9++) { _ya = _y6.videoTracks[_y8].clips[_y9]; if (_ya.name.indexOf(D3_FOND) === 0 && String(_ya.start.ticks) === String(_ye[0].start.ticks)) { _yd = { c: _ya, p: _y8 }; break; } }
return { o: { c: _ye[0], p: _yc.p }, f: _yd, S: _ye };
}
function d3Info() {
try {
var _yj = app.project.activeSequence; if (!_yj) return rtJson({ err: "Ouvre une séquence d'abord." }); var _yk = "", _yl = d3Sous(_yj); try { _yk = new File(app.project.path).parent.fsName; } catch (_ym) {}
return rtJson({ id: _yj.sequenceID, w: Number(_yj.frameSizeHorizontal), h: Number(_yj.frameSizeVertical), fps: RT_TICKS / Number(_yj.timebase), dossier: _yk, sur: _yl ? _yl.o.c.name : "", modele: !!rtModele(_yj) });
} catch (_yn) { return rtJson({ err: _yn.toString() + " (ligne " + _yn.line + ")" }); }
}
function d3Suit(_yo) {
try {
var _yp = app.project.activeSequence, _yq, _yr = null, _ys, _yt; if (!_yp) return "NON"; try { _yq = _yp.getSelection(); if (_yq && _yq.length) _yr = _yq[0]; } catch (_yu) {}
_ys = _yp.sequenceID + "|" + _yp.getPlayerPosition().ticks + "|" + (_yr ? _yr.nodeId + "|" + _yr.start.ticks + "|" + _yq.length : ""); if (_ys === _yo) return "=";
_yt = d3Sous(_yp); return rtJson({ cle: _ys, seq: _yp.sequenceID, pos: _yp.getPlayerPosition().seconds, im: Number(_yp.timebase) / RT_TICKS, sur: _yt ? { id: String(_yt.S[0].nodeId), nom: _yt.S[0].name, t0: _yt.S[0].start.seconds, choisi: !!(_yr && d3Est(_yr)) } : null });
} catch (_yv) { return "NON"; }
}
function d3Audio(_yw, _yx) {
try {
var _yy = app.project.activeSequence, _yz = [], _z0 = {}, _z1, _z2, _z3, _z4, _z5, _z6; for (_z1 = 0; _z1 < _yy.audioTracks.numTracks; _z1++) { if (_yy.audioTracks[_z1].isMuted()) continue;
for (_z2 = 0; _z2 < _yy.audioTracks[_z1].clips.numItems; _z2++) { _z3 = _yy.audioTracks[_z1].clips[_z2]; if (_z3.start.seconds >= _yx || _z3.end.seconds <= _yw || rtOff(_z3)) continue; _z4 = ""; try { _z4 = String(_z3.projectItem.getMediaPath()); } catch (_z7) {} if (!_z4) continue; _z5 = _z4 + "|" + _z3.start.ticks; if (_z0[_z5]) continue; _z0[_z5] = 1; _z6 = 1; try { _z6 = Number(_z3.getSpeed()) || 1; } catch (_z8) {} _yz.push({ f: _z4, a: _z3.start.seconds, b: _z3.end.seconds, e: _z3.inPoint.seconds, v: _z6 }); } }
return rtJson({ L: _yz });
} catch (_z9) { return "ERR:" + _z9.toString(); }
}
function d3Retire(_za) { for (var _zb = _za.S.length - 1; _zb >= 0; _zb--) _za.S[_zb].remove(false, false); if (_za.f) _za.f.c.remove(false, false); }
function d3Item(_zc) {
var _zd = app.project.rootItem, _ze = null, _zf, _zg = new File(_zc).fsName; for (_zf = 0; _zf < _zd.children.numItems; _zf++) if (_zd.children[_zf].name === "RED 3D" && _zd.children[_zf].type === 2) _ze = _zd.children[_zf];
if (!_ze) _ze = _zd.createBin("RED 3D");
function _zh() { for (var _zj = _ze.children.numItems - 1; _zj >= 0; _zj--) try { if (new File(_ze.children[_zj].getMediaPath()).fsName === _zg) return _ze.children[_zj]; } catch (_zk) {} return null; }
var _zi = _zh(); if (_zi) return _zi; if (!new File(_zc).exists) return null; app.project.importFiles([_zg], true, _ze, false); return _zh();
}
function d3Vue(_zl) {
var _zm = app.project.activeSequence, _zn = null, _zo = "OK"; if (!_zm) return "ERR:Ouvre une séquence d'abord.";
try {
var _zp = Number(_zm.timebase), _zq = Number(_zm.getPlayerPosition().ticks), _zr, _zs, _zt, _zu = [], _zv, _zw, _zx, _zy;
for (_zr = 0; _zr < _zm.videoTracks.numTracks; _zr++) for (_zs = 0; _zs < _zm.videoTracks[_zr].clips.numItems; _zs++) { _zt = _zm.videoTracks[_zr].clips[_zs]; if (d3Est(_zt) && !rtOff(_zt)) _zu.push([Number(_zt.start.ticks), Number(_zt.end.ticks)]); }
function _zz(_100) { for (var _101 = 0; _101 < _zu.length; _101++) if (_zu[_101][0] <= _100 && _zu[_101][1] > _100) return _zu[_101]; return null; }
for (_zw = 0; _zw < 2; _zw++) { _zv = _zq; _zx = 0; while ((_zy = _zz(_zv)) && _zx++ < 200) _zv = _zw ? _zy[1] : _zy[0] - _zp; if (_zv >= 0 && _zv < Number(_zm.end) && !_zz(_zv)) break; _zv = _zq; }
app.enableQE(); if (_zv !== _zq) { _zn = _zm.getPlayerPosition().ticks; _zm.setPlayerPosition(String(_zv)); }
lumPhoto(_zl);
} catch (_102) { _zo = "ERR:" + _102.toString(); }
if (_zn !== null) _zm.setPlayerPosition(_zn);
return _zo;
}
function d3Pistes(_103, _104, _105, _106) {
var _107 = Number(_103.timebase), _108 = -1, _109 = [], _10a, _10b, _10c;
for (_10a = 0; _10a < _103.videoTracks.numTracks; _10a++) for (_10b = 0; _10b < _103.videoTracks[_10a].clips.numItems; _10b++) { _10c = _103.videoTracks[_10a].clips[_10b]; if (Number(_10c.start.ticks) < _105 - _107 / 2 && Number(_10c.end.ticks) > _104 + _107 / 2) _108 = _10a; }
for (_10a = _108 + 1; _10a < _103.videoTracks.numTracks && _109.length < _106; _10a++) if (!_103.videoTracks[_10a].isLocked() && !_103.videoTracks[_10a].isMuted()) _109.push(_10a);
while (_109.length < _106) { app.enableQE(); var _10d = _103.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _10d, 0); if (_103.videoTracks.numTracks <= _10d) return null; _109.push(_10d); }
return _109;
}
function d3Scene(_10e) {
var _10f = null, _10g;
try {
var _10h = app.project.activeSequence, _10i, _10j; if (!_10h || _10h.sequenceID !== _10e.id) return "ERR:La séquence a changé."; var _10k = d3Item(_10e.fo); if (!_10k) return "ERR:Fichier de la scène introuvable.";
var _10l = Number(_10h.timebase), _10m = Math.round(Number(_10h.getPlayerPosition().ticks) / _10l) - _10e.avance, _10n = _10m * _10l, _10o, _10p, _10q, _10r, _10s;
if (_10e.remplace) { _10j = d3Sous(_10h); if (!_10j) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _10n = Number(_10j.o.c.start.ticks); }
else if (_10m < 0) return "ERR:Il manque " + (-_10m) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_10j) d3Retire(_10j);
_10o = _10n + _10e.n * _10l; _10p = d3Pistes(_10h, _10n, _10o, 1); if (!_10p) return "ERR:Ajoute une piste vidéo libre au-dessus."; _10q = _10h.videoTracks[_10p[0]];
_10k.setInPoint(0, 4); _10k.setOutPoint((_10e.n * _10l - _10l / 4) / RT_TICKS, 4); _10q.overwriteClip(_10k, rtT(_10n)); for (_10g = 0; _10g < _10q.clips.numItems; _10g++) if (Math.abs(Number(_10q.clips[_10g].start.ticks) - _10n) < _10l / 2) _10f = _10q.clips[_10g];
if (!_10f) return "ERR:Scène non posée."; _10f.end = rtT(_10o); if (Math.abs(Number(_10f.end.ticks) - _10o) > _10l) throw new Error("Longueur refusée par Premiere."); _10f.name = D3_NOM + _10e.nom;
if (_10e.fondu > 0) { _10r = _10f.components[0].properties[0]; _10r.setTimeVarying(true); for (_10g = 0; _10g < 2; _10g++) { _10s = new Time(); _10s.ticks = String(Math.round(Number(_10f.inPoint.ticks) + (_10g ? _10e.n - 1 : Math.max(0, _10e.n - 1 - _10e.fondu)) * _10l)); _10r.addKey(_10s); _10r.setValueAtKey(_10s, _10g ? 0 : 100, false); } }
try { var _10t = _10h.getSelection(); for (_10i = 0; _10t && _10i < _10t.length; _10i++) _10t[_10i].setSelected(false, false); } catch (_10u) {} _10f.components[1].properties[1].setValue(_10e.ech, true);
return "OK:" + _10p[0];
} catch (_10v) { if (_10f) try { _10f.remove(false, false); } catch (_10w) {} return "ERR:" + _10v.toString() + " (ligne " + _10v.line + ")"; }
}
function d3Pose(_10x) {
var _10y = [];
try {
var _10z = app.project.activeSequence, _110, _111, _112; if (!_10z || _10z.sequenceID !== _10x.id) return "ERR:La séquence a changé.";
var _113, _114, _115 = _10x.ff ? d3Item(_10x.ff) : (_10x.deco ? rtModele(_10z) : null); for (_110 = 0; _110 < _10x.L.length; _110++) if (!(_10x.L[_110].it = d3Item(_10x.L[_110].fo))) return "ERR:Fichier de l'objet introuvable : " + _10x.L[_110].nom; if (_10x.ff && !_115) return "ERR:Fichier du fond introuvable."; if (_10x.deco && !_115) return "ERR:Calque modèle absent."; if (_10x.deco) rtRepere(_115);
var _116 = Number(_10z.timebase), _117 = RT_TICKS, _118 = Math.round(Number(_10z.getPlayerPosition().ticks) / _116) * _116, _119 = _10x.n, _11a = null, _11b = [], _11c = [];
if (_10x.remplace) { var _11d = d3Sous(_10z); if (!_11d) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _118 = Number(_11d.o.c.start.ticks); try { _11a = _11d.o.c.components[1].properties[0].isTimeVarying() ? null : _11d.o.c.components[1].properties[0].getValue(); } catch (_11y) {} d3Retire(_11d); }
var _11e = _118 + _119 * _116;
var _11f = _115 ? 2 : 1; _11b = d3Pistes(_10z, _118, _11e, _11f); if (!_11b) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _11g(_11z, _120, _121, _122, _123, _124) {
var _125 = _118 + _123 * _116, _126; _126 = _125 + _124 * _116;
_11z.setInPoint(_122, 4); _11z.setOutPoint(_122 + (_124 * _116 - _116 / 4) / _117, 4); var _127 = _10z.videoTracks[_120], _128 = null, _129; _127.overwriteClip(_11z, rtT(_125)); for (_129 = 0; _129 < _127.clips.numItems; _129++) if (Math.abs(Number(_127.clips[_129].start.ticks) - _125) < _116 / 2) _128 = _127.clips[_129];
if (!_128) throw new Error("Objet non posé."); _10y.push(_128); _128.end = rtT(_126); if (Math.abs(Number(_128.end.ticks) - _126) > _116) throw new Error("Longueur refusée par Premiere."); _128.name = _121; return _128;
}
function _11h(_12a, _12b, _12c) { var _12d = coEffet(RT_FX[_12c][1]), _12e = _12d ? coPoseFx(_12a, _12b, _12d) : null; if (!_12e || _12e.matchName !== RT_FX[_12c][0]) { _11c.push(RT_FX[_12c][1][0]); return null; } return _12e; }
function _11i(_12f) { for (var _12g = 1; _12g < _114.length; _12g++) if (Math.abs(_114[_12g][_12f] - _114[0][_12f]) > 1e-3) return true; return false; }
function _11j(_12h, _12i, _12j, _12k) {
var _12l = Number(_12i.inPoint.ticks), _12m, _12n, _12o = false; for (_12m = 0; _12m < _12j.length; _12m++) if (_11i(_12j[_12m])) _12o = true; if (!_12o) { _12h.setValue(_12k(_114[0]), false); return; }
_12h.setTimeVarying(true); for (_12m = 0; _12m < _114.length; _12m++) { _12n = new Time(); _12n.ticks = String(Math.round(_12l + _114[_12m][0] * _116)); _12h.addKey(_12n); _12h.setValueAtKey(_12n, _12k(_114[_12m]), false); }
}
function _11k(_12p, _12q) { if (!_11i(6) && !(_114[0][6] > 0)) return; var _12r = _11h(_12p, _12q, "teinte"); if (!_12r) return; _12r.properties[0].setColorValue(255, 255, 255, 255, false); _12r.properties[1].setColorValue(255, 255, 255, 255, false); _11j(_12r.properties[2], _12p, [6], function (_12s) { return _12s[6]; }); }
if (_10x.deco) {
var _11l = _11g(_115, _11b[0], D3_FOND, RT_REPERE, 0, _119), _11m;
function _11n(_12t, _12u) { var _12v = Number(_11l.inPoint.ticks), _12w = _10x.deco.K, _12x, _12y; if (_119 < 3) { _12t.setValue(_12u(1), false); return; } _12t.setTimeVarying(true); for (_12x = 0; _12x < _12w.length; _12x++) { if (_12x && _12x < _12w.length - 1 && _12w[_12x - 1] === _12w[_12x] && _12w[_12x + 1] === _12w[_12x]) continue; _12y = new Time(); _12y.ticks = String(Math.round(_12v + _12x * _116)); _12t.addKey(_12y); _12t.setValueAtKey(_12y, _12u(_12w[_12x]), false); } }
if (_10x.deco.sombre > 0 && (_11m = _11h(_11l, _11b[0], "niveaux"))) { _11n(_11m.properties[2], function (_12z) { return 16 * _12z * _10x.deco.sombre; }); _11n(_11m.properties[3], function (_130) { return 255 - 239 * _130 * _10x.deco.sombre; }); }
if (_10x.deco.flou > 0 && (_11m = _11h(_11l, _11b[0], "flou"))) { _11m.properties[2].setValue(true, false); _11n(_11m.properties[0], function (_131) { return _131 * _10x.deco.flou; }); }
} else if (_115) { _114 = _10x.K; var _11o = _11g(_115, _11b[0], D3_FOND, 0, 0, _119), _11p = _11o.components[1].properties[1], _11q = Number(_11o.inPoint.ticks), _11r, _11s; _11k(_11o, _11b[0]); if (_119 < 3) _11p.setValue(_10x.echF * 1.04, false); else { _11p.setTimeVarying(true); for (_11r = 0; _11r < 2; _11r++) { _11s = new Time(); _11s.ticks = String(Math.round(_11q + _11r * (_119 - 1) * _116)); _11p.addKey(_11s); _11p.setValueAtKey(_11s, _10x.echF * (1.04 + _11r * 0.04 * _119 * _116 / _117), false); } } }
var _11t = _11b[_11f - 1], _11u, _11v;
for (_113 = 0; _113 < _10x.L.length; _113++) {
_114 = _10x.L[_113].K; _11u = _11g(_10x.L[_113].it, _11t, D3_NOM + _10x.L[_113].nom, _10x.deb || 0, _10x.L[_113].d, _10x.L[_113].n); _11u.components[1].properties[1].setValue(_10x.ech, false); if (_11a) try { _11u.components[1].properties[0].setValue(_11a, false); } catch (_132) {}
if (_10x.plein) { if (_11v = _11h(_11u, _11t, "teinte")) { _11v.properties[0].setColorValue(255, _10x.plein[0], _10x.plein[1], _10x.plein[2], false); _11v.properties[1].setColorValue(255, _10x.plein[0], _10x.plein[1], _10x.plein[2], false); _11v.properties[2].setValue(100, false); } }
else if (_10x.reflet > 0 && (_11v = _11h(_11u, _11t, "teinte"))) { _11v.properties[0].setColorValue(255, 0, 0, 0, false); _11v.properties[1].setColorValue(255, _10x.coul[0], _10x.coul[1], _10x.coul[2], false); _11v.properties[2].setValue(_10x.reflet, false); }
_11k(_11u, _11t);
if (_11i(7) && (_11v = _11h(_11u, _11t, "flou"))) _11j(_11v.properties[0], _11u, [7], function (_133) { return _133[7]; });
if (_10x.ombre > 0 && (_11v = _11h(_11u, _11t, "ombre"))) { _11v.properties[0].setColorValue(255, 0, 0, 0, false); _11v.properties[1].setValue(_10x.ombre * 2.55, false); _11v.properties[2].setValue(180 - (_10x.miroir ? -1 : 1) * (_10x.angle || 0), false); _11v.properties[3].setValue(28, false); _11v.properties[4].setValue(60, false); }
if ((_11i(1) || _11i(2) || _11i(3) || _11i(4) || _11i(8) || Math.abs(_114[0][8] - 1) > 0.001 || Math.abs(_114[0][3] - 100) > 0.01 || Math.abs(_114[0][4]) > 0.01 || _114[0][1] || _114[0][2] || _10x.miroir) && (_11v = _11h(_11u, _11t, "transfo"))) {
_11v.properties[0].setValue([0.5, 0.5], false); _11v.properties[2].setValue(false, false); _11v.properties[9].setValue(false, false); _11v.properties[10].setValue(200, false);
_11j(_11v.properties[1], _11u, [1, 2], function (_134) { return [0.5 + _134[1], 0.5 + _134[2]]; }); _11j(_11v.properties[3], _11u, [3], function (_135) { return Math.max(0.01, _135[3]); }); _11j(_11v.properties[4], _11u, [3, 8], function (_136) { var _137 = _136[3] * _136[8] * (_10x.miroir ? -1 : 1); return Math.abs(_137) < 0.01 ? 0.01 : _137; }); _11j(_11v.properties[7], _11u, [4], function (_138) { return _138[4]; });
}
if (_11i(5)) _11j(_11u.components[0].properties[0], _11u, [5], function (_139) { return _139[5]; });
}
try { var _11w = _10z.getSelection(); for (_110 = 0; _11w && _110 < _11w.length; _110++) _11w[_110].setSelected(false, false); } catch (_13a) {} _11u.components[1].properties[1].setValue(_10x.ech, true);
for (_110 = _11c.length - 1; _110 > 0; _110--) for (_111 = 0; _111 < _110; _111++) if (_11c[_111] === _11c[_110]) { _11c.splice(_110, 1); break; } return "OK:" + _11t + "/" + _11c.join(", ");
} catch (_13b) { for (var _11x = 0; _11x < _10y.length; _11x++) try { _10y[_11x].remove(false, false); } catch (_13c) {} return "ERR:" + _13b.toString() + " (ligne " + _13b.line + ")"; }
}
function d3Enleve() {
try { var _13d = app.project.activeSequence; if (!_13d) return "ERR:Ouvre une séquence d'abord."; var _13e = d3Sous(_13d); if (!_13e) return "OK:0"; d3Retire(_13e); return "OK:" + _13e.S.length; } catch (_13f) { return "ERR:" + _13f.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_13g) { return _13g.name.indexOf(PO_NOM) === 0 || _13g.name.indexOf(PO_OVE) === 0; }
function poSous(_13h) {
var _13i = Number(_13h.getPlayerPosition().ticks), _13j = null, _13k, _13l, _13m, _13n, _13o, _13p, _13q = true;
for (_13k = 0; _13k < 2 && !_13j; _13k++) for (_13l = _13h.videoTracks.numTracks - 1; _13l >= 0 && !_13j; _13l--) for (_13m = 0; _13m < _13h.videoTracks[_13l].clips.numItems; _13m++) { _13n = _13h.videoTracks[_13l].clips[_13m]; if (poEst(_13n) && (_13k ? Number(_13n.start.ticks) <= _13i && Number(_13n.end.ticks) > _13i : _13n.isSelected())) { _13j = { c: _13n, p: _13l }; break; } }
if (!_13j) return null; _13p = [_13j.c]; _13o = _13h.videoTracks[_13j.p].clips;
while (_13q) { _13q = false; for (_13m = 0; _13m < _13o.numItems; _13m++) { _13n = _13o[_13m]; if (_13n.name !== _13j.c.name || _13n.projectItem.nodeId !== _13j.c.projectItem.nodeId) continue; if (String(_13n.end.ticks) === String(_13p[0].start.ticks)) { _13p.unshift(_13n); _13q = true; } else if (String(_13n.start.ticks) === String(_13p[_13p.length - 1].end.ticks)) { _13p.push(_13n); _13q = true; } } }
return { S: _13p, p: _13j.p };
}
function poIci() {
try { var _13r = app.project.activeSequence, _13s = Number(_13r.getPlayerPosition().ticks), _13t = "OK:", _13u, _13v, _13w; for (_13u = 0; _13u < _13r.videoTracks.numTracks; _13u++) for (_13v = 0; _13v < _13r.videoTracks[_13u].clips.numItems; _13v++) { _13w = _13r.videoTracks[_13u].clips[_13v]; if (Number(_13w.start.ticks) <= _13s && Number(_13w.end.ticks) > _13s && !rtOff(_13w)) { if (lumEst(_13w)) _13t += "L"; else if (poEst(_13w)) _13t += "P"; } } return _13t; } catch (_13x) { return "OK:"; }
}
function poInfo() {
try {
var _13y = app.project.activeSequence, _13z, _140 = ""; if (!_13y) return "NON"; _13z = poSous(_13y); if (!_13z) return "RIEN"; try { _140 = new File(_13z.S[0].projectItem.getMediaPath()).name; } catch (_141) {}
return rtJson({ nom: _13z.S[0].name, f: decodeURIComponent(_140), s: String(_13z.S[0].start.ticks), e: String(_13z.S[_13z.S.length - 1].end.ticks), op: Number(_13z.S[0].components[0].properties[0].getValue()) });
} catch (_142) { return "NON"; }
}
function poItem(_143, _144, _145) {
var _146 = app.project.rootItem, _147 = null, _148, _149 = new File(_143).fsName, _14a, _14b, _14c = _144 ? "RED PARTICULES" : "RED OVERLAYS"; for (_148 = 0; _148 < _146.children.numItems; _148++) if (_146.children[_148].name === _14c && _146.children[_148].type === 2) _147 = _146.children[_148];
if (!_147) _147 = _146.createBin(_14c);
function _14d() { for (var _14e = _147.children.numItems - 1; _14e >= 0; _14e--) try { if (new File(_147.children[_14e].getMediaPath()).fsName === _149) return _147.children[_14e]; } catch (_14f) {} return null; }
_14a = _14d(); if (_14a) return _14a; if (!new File(_143).exists) return null; app.project.importFiles([_149], true, _147, !!_144); _14a = _14d(); if (!_14a) return null;
if (_144) { _14b = _14a.getFootageInterpretation(); if (Math.abs(_14b.frameRate - _145) > 0.0005) { _14b.frameRate = _145; _14a.setFootageInterpretation(_14b); } }
try { _14a.setScaleToFrameSize(); } catch (_14g) {}
return _14a;
}
function poPose(_14h) {
var _14i = [], _14j;
try {
var _14k = app.project.activeSequence, _14l, _14m, _14n, _14o, _14p, _14q, _14r, _14s, _14t, _14u, _14v, _14w; if (!_14k || _14k.sequenceID !== _14h.id) return "ERR:La séquence a changé."; _14m = Number(_14k.timebase);
_14u = poItem(_14h.f, _14h.suite, RT_TICKS / _14m); if (!_14u) return "ERR:Fichier introuvable."; _14n = Number(_14h.s); _14o = Number(_14h.e);
if (_14h.suite) _14q = _14h.n; else { try { _14u.clearInPoint(); _14u.clearOutPoint(); } catch (_14y) {} _14q = Math.floor((_14u.getOutPoint().seconds - _14u.getInPoint().seconds) * RT_TICKS / _14m + 0.01); } if (!(_14q > 0)) return "ERR:Durée du fichier illisible.";
if ((_14o - _14n) / _14m / _14q > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_14h.remplace) { _14l = poSous(_14k); if (!_14l) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _14r = _14l.p; for (_14t = _14l.S.length - 1; _14t >= 0; _14t--) _14l.S[_14t].remove(false, false); }
else { _14r = d3Pistes(_14k, _14n, _14o, 1); if (!_14r) return "ERR:Ajoute une piste vidéo libre au-dessus."; _14r = _14r[0]; }
_14s = _14k.videoTracks[_14r]; try { var _14x = _14k.getSelection(); for (_14t = 0; _14x && _14t < _14x.length; _14t++) _14x[_14t].setSelected(false, false); } catch (_14z) {}
for (_14p = _14n; _14p < _14o - _14m / 2; _14p += _14q * _14m) {
_14v = Math.min(_14o, _14p + _14q * _14m); _14u.setInPoint(0, 4); _14u.setOutPoint((_14v - _14p - _14m / 4) / RT_TICKS, 4); _14s.overwriteClip(_14u, rtT(_14p)); _14j = null; for (_14t = 0; _14t < _14s.clips.numItems; _14t++) if (Math.abs(Number(_14s.clips[_14t].start.ticks) - _14p) < _14m / 2) _14j = _14s.clips[_14t];
if (!_14j) throw new Error("Calque non posé."); _14i.push(_14j); _14j.end = rtT(_14v); if (Math.abs(Number(_14j.end.ticks) - _14v) > _14m) throw new Error("Longueur refusée par Premiere.");
_14j.name = (_14h.suite ? PO_NOM : PO_OVE) + _14h.nom; _14j.components[0].properties[1].setValue(_14h.fus, false); _14j.components[0].properties[0].setValue(_14h.op, false); _14j.components[1].properties[1].setValue(_14h.ech, _14v >= _14o - _14m / 2);
}
return "OK:" + _14r + "/" + _14i.length;
} catch (_150) { for (_14w = 0; _14w < _14i.length; _14w++) try { _14i[_14w].remove(false, false); } catch (_151) {} return "ERR:" + _150.toString() + " (ligne " + _150.line + ")"; }
}
function poEnleve() { try { var _152 = app.project.activeSequence, _153, _154; if (!_152) return "ERR:Ouvre une séquence d'abord."; _153 = poSous(_152); if (!_153) return "OK:0"; for (_154 = _153.S.length - 1; _154 >= 0; _154--) _153.S[_154].remove(false, false); return "OK:1"; } catch (_155) { return "ERR:" + _155.toString(); } }
function mirInfo() {
try {
var _156 = [], _157 = ""; try { _157 = new File(app.project.path).parent.fsName; } catch (_159) {}
function _158(_15a) { for (var _15b = 0; _15b < _15a.children.numItems; _15b++) { var _15c = _15a.children[_15b]; if (_15c.type === 2) _158(_15c); else if (_15c.type === 1) try { var _15d = _15c.getMediaPath(); if (_15d && _156.length < 5000) _156.push(String(_15d)); } catch (_15e) {} } }
_158(app.project.rootItem); return rtJson({ dossier: _157, medias: _156 });
} catch (_15f) { return rtJson({ err: _15f.toString() }); }
}
function mirImporte(_15g) {
try {
var _15h = app.project.rootItem, _15i = null, _15j, _15k = {}, _15l = null, _15m = app.project.sequences, _15n = 0; for (_15j = 0; _15j < _15m.numSequences; _15j++) _15k[_15m[_15j].sequenceID] = 1;
for (_15j = 0; _15j < _15h.children.numItems; _15j++) if (_15h.children[_15j].name === "MIROIR" && _15h.children[_15j].type === 2) _15i = _15h.children[_15j]; if (!_15i) _15i = _15h.createBin("MIROIR");
app.project.importFiles([new File(_15g).fsName], true, _15i, false); _15m = app.project.sequences; for (_15j = 0; _15j < _15m.numSequences; _15j++) if (!_15k[_15m[_15j].sequenceID]) _15l = _15m[_15j];
if (!_15l) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_15l.sequenceID); var _15o = 0, _15p, _15q;
for (_15p = 0; _15p < _15l.videoTracks.numTracks; _15p++) for (_15q = 0; _15q < _15l.videoTracks[_15p].clips.numItems; _15q++) { _15o++; try { if (_15l.videoTracks[_15p].clips[_15q].projectItem.isOffline()) _15n++; } catch (_15r) {} }
return "OK:" + _15o + "/" + _15n + "/" + _15l.name;
} catch (_15s) { return "ERR:" + _15s.toString() + " (ligne " + _15s.line + ")"; }
}
function macInfos() {
try {
var _15t = app.project.activeSequence, _15u = [], _15v = [], _15w, _15x, _15y, _15z, _160, _161, _162; if (!_15t) return "ERR:Ouvre d'abord une séquence.";
for (_160 = 0; _160 < 2; _160++) { _15z = _160 ? _15t.audioTracks : _15t.videoTracks; for (_15w = 0; _15w < _15z.numTracks; _15w++) for (_15x = 0; _15x < _15z[_15w].clips.numItems; _15x++) { if (_15u.length >= 1500) break; _15y = _15z[_15w].clips[_15x]; _15u.push([(_160 ? "A" : "V") + (_15w + 1), _15y.name, Math.round(_15y.start.seconds * 1000) / 1000, Math.round(_15y.end.seconds * 1000) / 1000, Math.round(_15y.inPoint.seconds * 1000) / 1000]); } }
try { _161 = _15t.markers.getFirstMarker(); _162 = 0; while (_161 && _162++ < 300) { _15v.push([Math.round(_161.start.seconds * 1000) / 1000, _161.name, _161.comments]); _161 = _15t.markers.getNextMarker(_161); } } catch (_163) {}
return rtJson({ projet: app.project.name, sequence: _15t.name, id: _15t.sequenceID, l: Number(_15t.frameSizeHorizontal), h: Number(_15t.frameSizeVertical), fps: RT_TICKS / Number(_15t.timebase), tete: _15t.getPlayerPosition().seconds, fin: Number(_15t.end) / RT_TICKS, entree: Number(_15t.getInPoint()), sortie: Number(_15t.getOutPoint()), plans: _15u, marqueurs: _15v });
} catch (_164) { return "ERR:" + _164.toString() + " (ligne " + _164.line + ")"; }
}
function macImage(_165, _166) {
var _167 = app.project.activeSequence, _168, _169 = "OK"; if (!_167) return "ERR:Ouvre d'abord une séquence."; _168 = _167.getPlayerPosition().ticks;
try { app.enableQE(); if (_165 >= 0) _167.setPlayerPosition(String(Math.round(_165 * RT_TICKS / Number(_167.timebase)) * Number(_167.timebase))); lumPhoto(_166, true); } catch (_16a) { _169 = "ERR:" + _16a.toString(); }
if (_165 >= 0) _167.setPlayerPosition(_168);
return _169;
}
function macVideo(_16b, _16c, _16d) {
var _16e = app.project.activeSequence, _16f = "ERR:Export impossible.", _16g = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _16h, _16i, _16j, _16k = null, _16l, _16m, _16n, _16o; if (!_16e) return "ERR:Ouvre d'abord une séquence.";
_16o = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _16h = [_16o + "/MediaIO", _16o + "/Contents/MediaIO", _16o.replace(/\/[^\/]*$/, "") + "/MediaIO", _16o.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_16i = 0; _16i < _16h.length && !_16k; _16i++) for (_16j = 0; _16j < _16g.length && !_16k; _16j++) { _16l = new File(_16h[_16i] + "/systempresets/4E49434B_48323634/" + _16g[_16j]); if (_16l.exists) _16k = _16l.fsName; }
if (!_16k) return "ERR:Préréglage d'export introuvable (" + _16o + ")";
_16m = Number(_16e.getInPoint()); _16n = Number(_16e.getOutPoint());
try { _16e.setInPoint(rtPile(_16b)); _16e.setOutPoint(rtPile(_16c)); _16l = new File(_16d); _16f = _16e.exportAsMediaDirect(_16l.fsName, _16k, 1); _16f = _16l.exists && _16l.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _16f; } catch (_16p) { _16f = "ERR:" + _16p.toString(); }
try { _16e.setInPoint(rtPile(_16m)); _16e.setOutPoint(rtPile(_16n)); } catch (_16q) {}
return _16f;
}
