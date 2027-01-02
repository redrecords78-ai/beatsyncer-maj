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
try { if (Math.abs(_3h.outPoint.seconds - _3h.inPoint.seconds - _3q) > 0.1) { _3j.etat = "inverse"; return; } } catch (_3u) {}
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
try { if (rtEstRed(_33)) continue; } catch (_3v) {}
_34 = _32 ? [] : bsLies(_33, _2y); _35(_33, _34);
}
var _36 = [], _37 = {}, _38, _39, _3a = true, _3b, _3c, _3d;
for (_31 = 0; _31 < _2z.length; _31++) for (_32 = 0; _32 < _2z[_31].membres.length; _32++) _37[_2z[_31].membres[_32].nodeId] = _2z[_31];
for (_32 = 0; _32 < 2; _32++) { _3b = _32 ? _2u.audioTracks : _2u.videoTracks; for (_38 = 0; _38 < _3b.numTracks; _38++) { _34 = []; for (_31 = 0; _31 < _3b[_38].clips.numItems; _31++) { _39 = _3b[_38].clips[_31]; _34.push({ d: _39.start.seconds, f: _39.end.seconds, g: _37[_39.nodeId] || null }); } _36.push(_34); } }
function _3e(_3w) { return _3w && (_3w.etat === "ok" || _3w.etat === "rogne"); }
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
function bsPhoto(_3x) {
var _3y = [], _3z = [_3x.videoTracks, _3x.audioTracks], _40, _41, _42, _43;
for (_40 = 0; _40 < 2; _40++) for (_41 = 0; _41 < _3z[_40].numTracks; _41++) for (_42 = 0; _42 < _3z[_40][_41].clips.numItems; _42++) {
_43 = _3z[_40][_41].clips[_42]; _3y.push({ c: _43, id: _40 + "/" + _41 + "/" + _43.nodeId, d: _43.start.seconds, f: _43.end.seconds, i: _43.inPoint.seconds });
}
return _3y;
}
function bsMemePhoto(_44, _45, _46) {
if (_44.length !== _45.length) return false;
var _47 = {}, _48, _49; for (_48 = 0; _48 < _45.length; _48++) _47[_45[_48].id] = _45[_48];
for (_48 = 0; _48 < _44.length; _48++) { _49 = _47[_44[_48].id]; if (!_49 || Math.abs(_49.d - _44[_48].d) > _46 || Math.abs(_49.f - _44[_48].f) > _46) return false; }
return true;
}
function bsGardeRetour(_4a, _4b) { var _4c = bsPhoto(_4a); if (!bsMemePhoto(_4b, _4c, 0.001)) BS_RETOUR = { seq: _4a.sequenceID, avant: _4b, apres: _4c }; }
function bsRevenir() {
try {
var _4d = app.project.activeSequence, _4e = BS_RETOUR, _4f, _4g, _4h, _4i, _4j, _4k = 0, _4l = {}, _4m = [], _4n;
if (!_4e) return "ERR:retour_rien";
if (!_4d || _4d.sequenceID !== _4e.seq) return "ERR:retour_sequence";
_4j = Number(_4d.timebase) / 254016000000 / 2;
var _4o = bsPhoto(_4d); if (!bsMemePhoto(_4e.apres, _4o, _4j)) return "ERR:retour_change";
for (_4f = 0; _4f < _4e.avant.length; _4f++) _4l[_4e.avant[_4f].id] = _4e.avant[_4f];
for (_4f = 0; _4f < _4o.length; _4f++) { _4i = _4l[_4o[_4f].id]; if (!_4i) return "ERR:retour_change"; if (Math.abs(_4i.d - _4o[_4f].d) > _4j || Math.abs(_4i.f - _4o[_4f].f) > _4j) _4m.push({ c: _4o[_4f].c, y: _4i, dep: _4i.d - _4o[_4f].d, d: _4o[_4f].d }); }
_4m.sort(function (_4p, _4q) { if ((_4p.dep > 0) !== (_4q.dep > 0)) return _4p.dep > 0 ? -1 : 1; return _4p.dep > 0 ? _4q.d - _4p.d : _4p.d - _4q.d; });
for (_4f = 0; _4f < _4m.length; _4f++) {
_4i = _4m[_4f].y; _4g = _4m[_4f].c;
if (Math.abs(_4g.start.seconds - _4i.d) > _4j) _4g.move(_4i.d - _4g.start.seconds);
if (Math.abs(_4g.inPoint.seconds - _4i.i) > _4j) { _4h = new Time(); _4h.seconds = _4i.i; _4g.inPoint = _4h; }
if (Math.abs(_4g.end.seconds - _4i.f) > _4j) { _4h = new Time(); _4h.seconds = _4i.f; _4g.end = _4h; }
_4k++;
}
BS_RETOUR = null;
return bsMemePhoto(_4e.avant, bsPhoto(_4d), _4j) ? "OK:" + _4k : "ERR:retour_partiel";
} catch (_4r) { return "ERR:" + _4r.toString(); }
}
function bsCaleSelection(_4s, _4t) {
try {
var _4u = parseFloat(_4s), _4v = app.project.activeSequence, _4w, _4x, _4y, _4z, _50, _51, _52, _53 = [], _54 = false;
if (isNaN(_4u)) return "ERR:bad_anchor";
if (!_4v) return "ERR:no_sequence";
var _55 = bsPlanCalage(_4v, _4u);
if (!_55) return "ERR:no_selection";
for (_4w = 0; _4w < _55.G.length; _4w++) if (_55.G[_4w].marque) _54 = true;
if (!_54) return "ERR:no_marked_selection";
var _56 = _4t ? bsPhoto(_4v) : null;
for (_4w = 0; _4w < _55.G.length; _4w++) {
_4y = _55.G[_4w];
if (_4t && (_4y.etat === "ok" || _4y.etat === "rogne")) {
var _57 = []; for (_4x = 0; _4x < _4y.membres.length; _4x++) _57.push([_4y.membres[_4x].start.seconds, _4y.membres[_4x].end.seconds]);
for (_4x = 0; _4x < _4y.membres.length; _4x++) {
_4z = _4y.membres[_4x]; _50 = _57[_4x][0]; _51 = _57[_4x][1];
if (_50 + _4y.dep >= -_55.im / 2) { if (Math.abs(_4z.start.seconds - _50) < _55.im / 2) _4z.move(_4y.dep); continue; }
_52 = new Time(); _52.seconds = _4z.inPoint.seconds - (_50 + _4y.dep); _4z.inPoint = _52;
if (Math.abs(_4z.start.seconds) > _55.im / 2) _4z.move(-_4z.start.seconds);
_52 = new Time(); _52.seconds = _51 + _4y.dep; if (_4z.end.seconds > _52.seconds + _55.im / 2) _4z.end = _52;
}
}
_53.push(_4y.etat + "\t" + (Math.round(_4y.dep * 100) / 100) + "\t" + _4y.nom);
}
if (_4t) bsGardeRetour(_4v, _56);
return "OK:" + _53.join("\n");
} catch (_58) { return "ERR:" + _58.toString(); }
}
function bsSecToTC(_59, _5a, _5b) {
var _5c = Math.round(_59 * _5a);
if (_5b) {
var _5d = Math.round(_5a) / 15, _5e = Math.round(_5a) * 60 - _5d, _5f = _5e * 10 + _5d, _5g = Math.floor(_5c / _5f), _5h = _5c % _5f;
_5c += 9 * _5d * _5g + (_5h > _5d ? _5d * Math.floor((_5h - _5d) / _5e) : 0);
}
var _5i = _5c % Math.round(_5a);
var _5j = Math.floor(_5c / Math.round(_5a));
var _5k = _5j % 60;
var _5l = Math.floor(_5j / 60) % 60;
var _5m = Math.floor(_5j / 3600);
function _5n(_5o) { return (_5o < 10 ? "0" : "") + _5o; }
return _5n(_5m) + ":" + _5n(_5l) + ":" + _5n(_5k) + ":" + _5n(_5i);
}
function bsCutMeasures(_5p, _5q) {
try {
var _5r = app.project.activeSequence;
if (!_5r) return "ERR:no_sequence";
if (!_5p) return "ERR:no_times";
app.enableQE();
var _5s = qe.project.getActiveSequence();
if (!_5s) return "ERR:qe_no_sequence";
var _5t = _5r.getSettings();
var _5u = 254016000000 / _5t.videoFrameRate.ticks;
var _5v = _5r.videoDisplayFormat === 102 || _5r.videoDisplayFormat === 106, _5w = Number(_5r.zeroPoint) / 254016000000 || 0, _5x = false;
if (_5w && String(_5s.CTI.timecode).replace(/[;.,]/g, ":") === bsSecToTC(_5r.getPlayerPosition().seconds, _5u, _5v)) _5w = 0;
var _5y = _5p.split(",");
var _5z = _5s.numVideoTracks;
var _60 = _5s.numAudioTracks;
var _61 = 0, _62 = [];
for (var _63 = 0; _63 < _5r.videoTracks.numTracks; _63++) {
_62[_63] = [];
for (var _64 = 0; _64 < _5r.videoTracks[_63].clips.numItems; _64++) {
var _65 = _5r.videoTracks[_63].clips[_64];
if (cbNous(_65) || coEstStyle(_65) || coEstBase(_65)) _62[_63].push([_65.start.seconds, _65.end.seconds]);
}
}
function _66(_6l, _6m) {
var _6n = _62[_6l] || [];
for (var _6o = 0; _6o < _6n.length; _6o++) if (_6m > _6n[_6o][0] && _6m < _6n[_6o][1]) return true;
return false;
}
var _67 = []; for (var _68 = 0; _68 < _5r.videoTracks.numTracks; _68++) for (var _69 = 0; _69 < _5r.videoTracks[_68].clips.numItems; _69++) _67.push([_5r.videoTracks[_68].clips[_69].start.seconds, _5r.videoTracks[_68].clips[_69].end.seconds]);
function _6a(_6p) { for (var _6q = 0; _6q < _67.length; _6q++) if (_6p > _67[_6q][0] - 0.02 && _6p < _67[_6q][1] + 0.02) return true; return false; }
for (var _6b = 0; _6b < _5y.length; _6b++) {
var _6c = parseFloat(_5y[_6b]);
if (isNaN(_6c) || _6c < 0) continue;
var _6d = bsSecToTC(_6c + _5w, _5u, _5v), _6e = -1, _6f, _6g;
for (var _6h = 0; _6h < _5z; _6h++) {
var _6i = _5s.getVideoTrackAt(_6h);
if (!_6i || _66(_6h, _6c)) continue;
if (!_5x && _6e < 0 && _6h < _5r.videoTracks.numTracks && !_5r.videoTracks[_6h].isLocked()) { _6f = _5r.videoTracks[_6h].clips; for (_6g = 0; _6g < _6f.numItems; _6g++) if (_6f[_6g].start.seconds < _6c - 1.5 / _5u && _6f[_6g].end.seconds > _6c + 1.5 / _5u) _6e = _6h; }
_6i.razor(_6d);
}
if (_6e >= 0) {
_6f = _5r.videoTracks[_6e].clips; for (_6g = 0; _6g < _6f.numItems; _6g++) if (Math.abs(_6f[_6g].start.seconds - _6c) < 0.75 / _5u) _5x = true;
if (!_5x) return "ERR:coupe_ratee";
}
if (_5q === "1" || _5q === true) {
for (var _6j = 0; _6j < _60; _6j++) {
var _6k = _5s.getAudioTrackAt(_6j);
if (_6k) _6k.razor(_6d);
}
}
if (_6a(_6c)) _61++;
}
if (!_61) return "ERR:no_clip";
if (_5q === "1" || _5q === true) try { bsRattache(_5r); } catch (_6r) {}
return "OK:" + _61;
} catch (_6s) {
return "ERR:" + _6s.toString();
}
}
function bsDuplicateSequence() {
try {
var _6t = app.project.activeSequence;
if (!_6t) return "ERR:no_sequence";
var _6u = app.project.sequences, _6v = {}, _6w;
for (_6w = 0; _6w < _6u.numSequences; _6w++) _6v[_6u[_6w].sequenceID] = 1;
_6t.clone();
_6u = app.project.sequences;
var _6x = null;
for (_6w = 0; _6w < _6u.numSequences; _6w++) if (!_6v[_6u[_6w].sequenceID]) _6x = _6u[_6w];
if (_6x) {
app.project.openSequence(_6x.sequenceID);
return "OK:" + _6x.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_6y) {
return "ERR:" + _6y.toString();
}
}
function bsCutAtPlayhead(_6z) {
try {
var _70 = app.project.activeSequence;
if (!_70) return "ERR:no_sequence";
var _71 = _70.getPlayerPosition();
return bsCutMeasures("" + _71.seconds, _6z);
} catch (_72) {
return "ERR:" + _72.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_73) {
return "ERR:" + _73.toString();
}
}
function bsPing() {
try {
var _74 = app.project.activeSequence;
if (!_74) return "ERR:no_sequence";
return "OK:" + _74.name;
} catch (_75) {
return "ERR:" + _75.toString();
}
}
function bsGapTargetTracks(_76) {
var _77 = _76.getSelection();
var _78 = {}, _79 = false;
if (_77 && _77.length) {
for (var _7a = 0; _7a < _77.length; _7a++) {
if (_77[_7a] && _77[_7a].nodeId != null) { _78[_77[_7a].nodeId] = true; _79 = true; }
}
}
var _7b = [];
function _7c(_7d, _7e) {
for (var _7f = 0; _7f < _7d.numTracks; _7f++) {
var _7g = _7d[_7f];
if (!_79) { _7b.push({ track: _7g, label: _7e + (_7f + 1) }); continue; }
for (var _7h = 0; _7h < _7g.clips.numItems; _7h++) {
if (_7g.clips[_7h] && _78[_7g.clips[_7h].nodeId]) { _7b.push({ track: _7g, label: _7e + (_7f + 1) }); break; }
}
}
}
_7c(_76.videoTracks, "V");
_7c(_76.audioTracks, "A");
return { tracks: _7b, hasSel: _79 };
}
function bsGapPlanForTrack(_7i) {
var _7j = [];
for (var _7k = 0; _7k < _7i.clips.numItems; _7k++) {
var _7l = false; try { _7l = _7i.clips[_7k].isAdjustmentLayer(); } catch (_7u) {}
if (_7i.clips[_7k].name.indexOf("RED ") === 0) _7l = true;
if (!_7l) _7j.push(_7i.clips[_7k]);
}
_7j.sort(function (_7v, _7w) { return _7v.start.seconds - _7w.start.seconds; });
var _7m = [], _7n = 0, _7o = 0, _7p = 0.0005;
if (_7j.length < 2) return { gaps: 0, recovered: 0, plan: _7m };
var _7q = _7j[0].end.seconds;
for (var _7r = 1; _7r < _7j.length; _7r++) {
var _7s = _7j[_7r];
var _7t = _7s.start.seconds - _7q;
if (_7t > _7p) { _7o += _7t; _7n++; }
if (_7o > _7p) _7m.push({ item: _7s, shift: -_7o, d: _7s.start.seconds, f: _7s.end.seconds });
_7q = _7s.end.seconds;
}
return { gaps: _7n, recovered: _7o, plan: _7m };
}
function bsCle(_7x, _7y) { var _7z = ""; try { _7z = _7x.projectItem.nodeId; } catch (_80) {} return _7z ? _7z + "|" + Math.round(_7x.start.seconds / _7y) + "|" + Math.round(_7x.end.seconds / _7y) : ""; }
function bsCarteSons(_81) {
var _82 = {}, _83 = Number(_81.timebase) / 254016000000;
for (var _84 = 0; _84 < _81.audioTracks.numTracks; _84++) for (var _85 = 0; _85 < _81.audioTracks[_84].clips.numItems; _85++) {
var _86 = _81.audioTracks[_84].clips[_85], _87 = bsCle(_86, _83); if (_87) (_82[_87] = _82[_87] || []).push(_86);
}
return { M: _82, im: _83 };
}
function bsLies(_88, _89) {
var _8a = [], _8b = {}, _8c;
_8b[_88.nodeId] = 1;
function _8d(_8g) { if (_8g && !_8b[_8g.nodeId]) { _8b[_8g.nodeId] = 1; _8a.push(_8g); } }
try { var _8e = _88.getLinkedItems(); for (_8c = 0; _8e && _8c < _8e.numItems; _8c++) _8d(_8e[_8c]); } catch (_8h) {}
var _8f = _89.M[bsCle(_88, _89.im)] || []; for (_8c = 0; _8c < _8f.length; _8c++) _8d(_8f[_8c]);
return _8a;
}
function bsRattache(_8i) {
if (typeof _8i.linkSelection !== "function") return 0;
var _8j = bsCarteSons(_8i), _8k = 0, _8l = [], _8m, _8n, _8o, _8p, _8q;
var _8r = []; for (_8m = 0; _8m < _8i.videoTracks.numTracks; _8m++) _8r.push(_8i.videoTracks[_8m]); for (_8m = 0; _8m < _8i.audioTracks.numTracks; _8m++) _8r.push(_8i.audioTracks[_8m]);
for (_8m = 0; _8m < _8r.length; _8m++) { _8p = _8r[_8m].clips; for (_8n = 0; _8n < _8p.numItems; _8n++) if (_8p[_8n].isSelected()) { _8l.push(_8p[_8n]); _8p[_8n].setSelected(false, false); } }
for (_8m = 0; _8m < _8i.videoTracks.numTracks; _8m++) {
_8p = _8i.videoTracks[_8m].clips;
for (_8n = 0; _8n < _8p.numItems; _8n++) {
_8q = _8p[_8n]; var _8s = null; try { _8s = _8q.getLinkedItems(); } catch (_8u) {}
if (_8s && _8s.numItems > 1) continue;
var _8t = _8j.M[bsCle(_8q, _8j.im)]; if (!_8t) continue;
_8q.setSelected(true, false); for (_8o = 0; _8o < _8t.length; _8o++) _8t[_8o].setSelected(true, false);
_8i.linkSelection(); _8k++;
_8q.setSelected(false, false); for (_8o = 0; _8o < _8t.length; _8o++) _8t[_8o].setSelected(false, false);
}
}
for (_8n = 0; _8n < _8l.length; _8n++) _8l[_8n].setSelected(true, false);
return _8k;
}
function bsGapPlans(_8v, _8w) {
var _8x = {}, _8y = [], _8z, _90, _91, _92;
for (_8z = 0; _8z < _8v.tracks.length; _8z++) if (_8v.tracks[_8z].label.charAt(0) === "V") {
var _93 = _8v.tracks[_8z].track.clips;
for (_90 = 0; _90 < _93.numItems; _90++) { _92 = bsLies(_93[_90], _8w); for (_91 = 0; _91 < _92.length; _91++) _8x[_92[_91].nodeId] = 1; }
}
for (_8z = 0; _8z < _8v.tracks.length; _8z++) {
var _94 = _8v.tracks[_8z], _95 = false;
if (_94.label.charAt(0) === "A") for (_90 = 0; _90 < _94.track.clips.numItems && !_95; _90++) if (_8x[_94.track.clips[_90].nodeId]) _95 = true;
if (!_95) _8y.push({ label: _94.label, p: bsGapPlanForTrack(_94.track) });
}
return _8y;
}
function bsPlanCommun(_96) {
var _97 = Number(_96.timebase) / 254016000000, _98 = bsCarteSons(_96), _99 = [], _9a = [], _9b = {}, _9c = [], _9d, _9e, _9f, _9g, _9h, _9i, _9j;
for (_9d = 0; _9d < _96.videoTracks.numTracks; _9d++) {
_9h = [];
for (_9e = 0; _9e < _96.videoTracks[_9d].clips.numItems; _9e++) {
_9g = _96.videoTracks[_9d].clips[_9e];
_9i = { item: _9g, d: _9g.start.seconds, f: _9g.end.seconds, red: rtEstRed(_9g), calque: _9g.name.indexOf("RED ") === 0 };
try { if (_9g.isAdjustmentLayer()) _9i.calque = true; } catch (_9t) {}
_9i.ref = _9i.d; _9h.push(_9i);
if (!_9i.calque && !_9i.red) { _99.push(_9i); _9j = bsLies(_9g, _98); for (_9f = 0; _9f < _9j.length; _9f++) _9b[_9j[_9f].nodeId] = _9i.d; }
}
_9a.push(_9h);
}
_99.sort(function (_9u, _9v) { return _9u.d - _9v.d; });
for (_9d = 0; _9d < _9a.length; _9d++) for (_9e = 0; _9e < _9a[_9d].length; _9e++) if (_9a[_9d][_9e].red) {
_9i = _9a[_9d][_9e];
for (_9f = 0; _9f < _99.length; _9f++) if (_99[_9f].d >= _9i.d - _97 / 2 && _99[_9f].d < Math.min(_9i.f, _9i.d + 12.5 * _97)) { _9i.ref = _99[_9f].d; break; }
}
for (_9d = 0; _9d < _96.audioTracks.numTracks; _9d++) {
_9h = [];
for (_9e = 0; _9e < _96.audioTracks[_9d].clips.numItems; _9e++) {
_9g = _96.audioTracks[_9d].clips[_9e]; _9i = { item: _9g, d: _9g.start.seconds, f: _9g.end.seconds };
_9i.ref = _9b[_9g.nodeId] !== undefined ? _9b[_9g.nodeId] : _9i.d;
if (_9g.name.indexOf(SFX_NOM) === 0) { var _9k = true, _9l = null; for (_9f = 0; _9f < _99.length; _9f++) { if (_99[_9f].d <= _9i.d + _97 / 2 && _99[_9f].f > _9i.d + _97 / 2) _9k = false; if (_99[_9f].d > _9i.d && _99[_9f].d < _9i.f && (_9l === null || _99[_9f].d < _9l)) _9l = _99[_9f].d; } if (_9k && _9l !== null) _9i.ref = _9l; }
_9h.push(_9i);
}
_9a.push(_9h);
}
for (_9d = 0; _9d < _9a.length; _9d++) _9a[_9d].sort(function (_9w, _9x) { return _9w.d - _9x.d; });
var _9m = _99.length ? _99[0].f : 0;
for (_9e = 1; _9e < _99.length; _9e++) { if (_99[_9e].d - _9m > _97 / 2) _9c.push({ b: _99[_9e].d, a: _99[_9e].d - _9m }); _9m = Math.max(_9m, _99[_9e].f); }
function _9n(_9y) { var _9z = 0; for (var _a0 = 0; _a0 < _9c.length; _a0++) if (!_9c[_a0].non && _9c[_a0].b <= _9y + _97 / 2) _9z += _9c[_a0].a; return _9z; }
var _9o = 0, _9p, _9q;
for (_9p = 0; _9p < _9c.length; _9p++) _9c[_9p].non = true;
for (_9p = 0; _9p < _9c.length; _9p++) {
_9c[_9p].non = false; _9q = false;
for (_9d = 0; _9d < _9a.length && !_9q; _9d++) for (_9e = 1; _9e < _9a[_9d].length; _9e++) if (_9a[_9d][_9e].d - _9n(_9a[_9d][_9e].ref) < _9a[_9d][_9e - 1].f - _9n(_9a[_9d][_9e - 1].ref) - _97 / 2) { _9q = true; break; }
if (_9q) { _9c[_9p].non = true; _9o++; }
}
var _9r = 0, _9s = 0;
for (_9p = 0; _9p < _9c.length; _9p++) if (!_9c[_9p].non) { _9r++; _9s += _9c[_9p].a; }
return { P: _9a, n: _9r, s: _9s, laisses: _9o, recul: _9n, im: _97 };
}
function bsLaisses(_a1) { return _a1 ? "  |  " + _a1 + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _a2 = app.project.activeSequence;
if (!_a2) return "ERR:no_sequence";
var _a3 = bsGapTargetTracks(_a2);
if (!_a3.hasSel) {
var _a4 = bsPlanCommun(_a2);
if (!_a4.n && !_a4.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _a4.n + " vide(s) sans image, " + (Math.round(_a4.s * 100) / 100) + "s a recuperer" + bsLaisses(_a4.laisses);
}
var _a5 = [], _a6 = 0;
var _a7 = bsGapPlans(_a3, bsCarteSons(_a2));
for (var _a8 = 0; _a8 < _a7.length; _a8++) {
var _a9 = _a7[_a8].p;
if (_a9.gaps > 0) {
_a6 += _a9.gaps;
_a5.push(_a7[_a8].label + " : " + _a9.gaps + " vide(s), " + (Math.round(_a9.recovered * 100) / 100) + "s a recuperer");
}
}
if (_a6 === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _a5.join("  |  ");
} catch (_aa) {
return "ERR:" + _aa.toString();
}
}
function bsCloseGaps() {
try {
var _ab = app.project.activeSequence;
if (!_ab) return "ERR:no_sequence";
var _ac = bsGapTargetTracks(_ab), _ad = bsPhoto(_ab);
if (!_ac.hasSel) {
var _ae = bsPlanCommun(_ab), _af, _ag, _ah, _ai;
if (!_ae.n) return _ae.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_af = 0; _af < _ae.P.length; _af++) for (_ag = 0; _ag < _ae.P[_af].length; _ag++) {
_ah = _ae.P[_af][_ag]; _ai = _ae.recul(_ah.ref);
if (_ai && Math.abs(_ah.item.start.seconds - _ah.d) < _ae.im / 2) _ah.item.move(-_ai);
}
bsGardeRetour(_ab, _ad);
return "OK:" + _ae.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_ae.s * 100) / 100) + "s recuperes" + bsLaisses(_ae.laisses);
}
var _aj = 0, _ak = 0, _al = 0;
var _am = bsCarteSons(_ab), _an = bsGapPlans(_ac, _am), _ao = Number(_ab.timebase) / 254016000000, _ap, _aq, _ar, _as = [], _at = [];
for (_ap = 0; _ap < _an.length; _ap++) if (_an[_ap].label.charAt(0) === "V") _at = _at.concat(_an[_ap].p.plan);
for (_ap = 0; _ap < _ab.videoTracks.numTracks; _ap++) for (_aq = 0; _aq < _ab.videoTracks[_ap].clips.numItems; _aq++) {
var _au = _ab.videoTracks[_ap].clips[_aq]; if (!rtEstRed(_au)) continue;
var _av = _au.start.seconds, _ag = _au.end.seconds, _aw = null, _ax = null;
for (_ar = 0; _ar < _at.length; _ar++) {
if (_at[_ar].d >= _av - _ao / 2 && _at[_ar].d < Math.min(_ag, _av + 12.5 * _ao) && (!_aw || _at[_ar].d < _aw.d)) _aw = _at[_ar];
if (_at[_ar].d <= _av && _at[_ar].f > _av) _ax = _at[_ar];
}
_aw = _aw || _ax; if (_aw) _as.push({ item: _au, y: _av, shift: _aw.shift });
}
_as.sort(function (_b9, _ba) { return _b9.y - _ba.y; });
for (_ap = 0; _ap < _an.length; _ap++) if (_an[_ap].label.charAt(0) === "V") for (_aq = 0; _aq < _an[_ap].p.plan.length; _aq++) _an[_ap].p.plan[_aq].sons = bsLies(_an[_ap].p.plan[_aq].item, _am);
var _ay = {}, _az = false, _b0, _b1, _b2, _b3, _b4, _b5; for (_ap = 0; _ap < _an.length; _ap++) if (_an[_ap].p.gaps) for (_aq = 0; _aq < _an[_ap].p.plan.length; _aq++) { _b2 = _an[_ap].p.plan[_aq]; for (_ar = 0; _b2.sons && _ar < _b2.sons.length; _ar++) if (Math.abs(_b2.sons[_ar].start.seconds - _b2.d) < _ao / 2 && _ay[_b2.sons[_ar].nodeId] === undefined) _ay[_b2.sons[_ar].nodeId] = _b2.shift; _ay[_b2.item.nodeId] = _b2.shift; }
for (_ap = 0; _ap < _as.length; _ap++) _ay[_as[_ap].item.nodeId] = _as[_ap].shift;
for (_ar = 0; _ar < 2; _ar++) { _b0 = _ar ? _ab.audioTracks : _ab.videoTracks; for (_ap = 0; _ap < _b0.numTracks && !_az; _ap++) { _b1 = []; for (_aq = 0; _aq < _b0[_ap].clips.numItems; _aq++) { _b2 = _b0[_ap].clips[_aq]; _b1.push({ d: _b2.start.seconds, f: _b2.end.seconds, s: _ay[_b2.nodeId] || 0 }); } _b1.sort(function (_bb, _bc) { return _bb.d - _bc.d; }); for (_aq = 0; _aq < _b1.length && !_az; _aq++) if (_b1[_aq].s) for (_b3 = 0; _b3 < _b1.length; _b3++) { if (_b3 === _aq || _b1[_b3].s === _b1[_aq].s) continue; _b4 = _b1[_aq].d + _b1[_aq].s; _b5 = _b1[_aq].f + _b1[_aq].s; if (_b4 < _b1[_b3].f + _b1[_b3].s - _ao / 2 && _b1[_b3].d + _b1[_b3].s < _b5 - _ao / 2) { _az = true; break; } } } }
if (_az) return "ERR:gaps_blocked";
for (_ap = 0; _ap < _an.length; _ap++) {
var _b6 = _an[_ap].p;
if (_b6.gaps === 0) continue;
for (_aq = 0; _aq < _b6.plan.length; _aq++) {
var _b7 = _b6.plan[_aq], _b8 = _b7.sons || [];
_b7.item.move(_b7.shift);
for (_ar = 0; _ar < _b8.length; _ar++) if (Math.abs(_b8[_ar].start.seconds - _b7.d) < _ao / 2) _b8[_ar].move(_b7.shift);
}
_aj += _b6.gaps;
_ak += _b6.recovered;
_al++;
}
for (_ap = 0; _ap < _as.length; _ap++) _as[_ap].item.move(_as[_ap].shift);
if (_aj === 0) return "ERR:no_gaps";
bsGardeRetour(_ab, _ad);
return "OK:" + _aj + " vide(s) ferme(s) sur " + _al + " piste(s), " + (Math.round(_ak * 100) / 100) + "s recuperes";
} catch (_bd) {
return "ERR:" + _bd.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_be) { return ""; }
})();
function bsTrouveCadences() {
var _bf = [];
if (BS_DIR) _bf.push(BS_DIR + "/cadences.txt");
try {
_bf.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_bi) {}
_bf.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _bg = 0; _bg < _bf.length; _bg++) {
var _bh = new File(_bf[_bg]);
if (_bh.exists) return { file: _bh, tries: _bf.join(" | ") };
}
return { file: null, tries: _bf.join(" | ") };
}
function bsLisCadences() {
var _bj = bsTrouveCadences();
if (!_bj.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _bj.tries };
_bj.file.encoding = "UTF-8";
_bj.file.open("r");
var _bk = _bj.file.read();
_bj.file.close();
var _bl = {}, _bm = 0, _bn = _bk.split(/[\r\n]+/);
for (var _bo = 0; _bo < _bn.length; _bo++) {
var _bp = _bn[_bo];
if (!_bp || _bp.charAt(0) === "#") continue;
var _bq = _bp.lastIndexOf("=");
if (_bq < 1) continue;
_bl[_bp.substring(0, _bq).toUpperCase()] = _bp.substring(_bq + 1);
_bm++;
}
if (_bm === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _bl, n: _bm, err: null };
}
function bsCadencesDiag() {
try {
var _br = bsTrouveCadences();
if (!_br.file) return "OK:INTROUVABLE. Cherche dans : " + _br.tries;
var _bs = bsLisCadences();
return "OK:Trouve -> " + _br.file.fsName + " (" + _bs.n + " rushs)";
} catch (_bt) {
return "ERR:" + _bt.toString();
}
}
function bsListeMedias() {
try {
var _bu = app.project.activeSequence;
if (!_bu) return "ERR:no_sequence";
var _bv = {}, _bw = [];
for (var _bx = 0; _bx < _bu.videoTracks.numTracks; _bx++) {
var _by = _bu.videoTracks[_bx];
for (var _bz = 0; _bz < _by.clips.numItems; _bz++) {
var _c0 = "";
try { var _c1 = _by.clips[_bz].projectItem; if (_c1) _c0 = rtChemin(_c1.getMediaPath()); } catch (_c2) {}
if (_c0 && !_bv[_c0]) { _bv[_c0] = true; _bw.push(_c0); }
}
}
return "OK:" + _bw.join("\n");
} catch (_c3) {
return "ERR:" + _c3.toString();
}
}
function bsColorByCadence(_c4, _c5) {
try {
var _c6 = bsLisCadences();
if (_c6.err) return _c6.err;
var _c7 = _c6.table;
var _c8 = parseInt(_c4, 10), _c9 = parseInt(_c5, 10);
if (isNaN(_c8) || isNaN(_c9)) return "ERR:bad_color";
var _ca = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_ca = ProjectItemType.BIN;
}
var _cb = 0, _cc = 0, _cd = 0, _ce = 0;
function _cf(_ch) {
if (!_ch) return "";
var _ci = String(_ch).replace(/\\/g, "/");
_ci = _ci.substring(_ci.lastIndexOf("/") + 1);
var _cj = _ci.lastIndexOf(".");
if (_cj > 0) _ci = _ci.substring(0, _cj);
return _ci.toUpperCase();
}
function _cg(_ck) {
var _cl = _ck.children;
for (var _cm = 0; _cm < _cl.numItems; _cm++) {
var _cn = _cl[_cm];
if (_cn.type === _ca) { _cg(_cn); continue; }
var _co = _c7[_cf(_cn.name)];
if (_co === undefined) {
try { _co = _c7[_cf(_cn.getMediaPath())]; } catch (_cp) {}
}
if (_co === undefined) { _cd++; continue; }
if (typeof _cn.setColorLabel !== "function") { _ce++; continue; }
if (_co === "50")      { _cn.setColorLabel(_c8); _cb++; }
else if (_co === "25") { _cn.setColorLabel(_c9); _cc++; }
else                   { _cd++; }
}
}
_cg(app.project.rootItem);
if (_ce > 0 && _cb + _cc === 0) return "ERR:no_setcolorlabel";
return "OK:" + _cb + "/" + _cc + "/" + _cd;
} catch (_cq) {
return "ERR:" + _cq.toString();
}
}
function bsMembres(_cr, _cs) {
var _ct = [];
try {
var _cu = _cr.reflect;
var _cv = [_cu.properties, _cu.methods];
for (var _cw = 0; _cw < _cv.length; _cw++) {
var _cx = _cv[_cw];
if (!_cx) continue;
for (var _cy = 0; _cy < _cx.length; _cy++) {
var _cz = String(_cx[_cy].name);
if (!_cs || _cs.test(_cz)) _ct.push(_cz);
}
}
} catch (_d0) {}
return _ct;
}
function bsDiagLabelApi() {
try {
var _d1 = app.project.activeSequence;
if (!_d1) return "ERR:no_sequence";
var _d2 = null;
for (var _d3 = 0; _d3 < _d1.videoTracks.numTracks && !_d2; _d3++) {
var _d4 = _d1.videoTracks[_d3];
if (_d4.clips.numItems > 0) _d2 = _d4.clips[0];
}
if (!_d2) return "ERR:no_clip";
var _d5 = [];
_d5.push("TrackItem « " + _d2.name + " » :");
_d5.push("  setColorLabel = " + (typeof _d2.setColorLabel)
+ " | getColorLabel = " + (typeof _d2.getColorLabel)
+ " | setSelected = " + (typeof _d2.setSelected));
var _d6 = bsMembres(_d2, /color|label|etiquette/i);
_d5.push("  membres couleur/label : " + (_d6.length ? _d6.join(", ") : "aucun"));
var _d7 = bsMembres(_d2, null);
_d5.push("  TOUS les membres (" + _d7.length + ") : " + (_d7.length ? _d7.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _d8 = qe.project.getActiveSequence();
if (_d8) {
var _d9 = null;
for (var _da = 0; _da < _d8.numVideoTracks && !_d9; _da++) {
var _db = _d8.getVideoTrackAt(_da);
if (_db && _db.numItems > 0) {
for (var _dc = 0; _dc < _db.numItems && !_d9; _dc++) {
var _dd = _db.getItemAt(_dc);
if (_dd && String(_dd.type) !== "Empty") _d9 = _dd;
}
}
}
if (_d9) {
_d5.push("QE item « " + _d9.name + " » (type " + _d9.type + ") :");
_d5.push("  setColorLabel = " + (typeof _d9.setColorLabel));
var _de = bsMembres(_d9, /color|label|etiquette/i);
_d5.push("  membres couleur/label : " + (_de.length ? _de.join(", ") : "aucun"));
var _df = bsMembres(_d9, null);
_d5.push("  TOUS les membres QE (" + _df.length + ") : " + (_df.length ? _df.join(", ") : "reflexion indisponible"));
} else {
_d5.push("QE : aucun item trouve.");
}
} else {
_d5.push("QE : sequence inaccessible.");
}
} catch (_dg) {
_d5.push("QE : indisponible (" + _dg.toString() + ")");
}
return "OK:" + _d5.join("\n");
} catch (_dh) {
return "ERR:" + _dh.toString();
}
}
function bsColorTimeline(_di, _dj) {
try {
var _dk = app.project.activeSequence;
if (!_dk) return "ERR:no_sequence";
var _dl = bsLisCadences();
if (_dl.err) return _dl.err;
var _dm = _dl.table;
var _dn = parseInt(_di, 10), _do = parseInt(_dj, 10);
if (isNaN(_dn) || isNaN(_do)) return "ERR:bad_color";
function _dp(_ee) {
if (!_ee) return "";
var _ef = String(_ee).replace(/\\/g, "/");
_ef = _ef.substring(_ef.lastIndexOf("/") + 1);
var _eg = _ef.lastIndexOf(".");
if (_eg > 0) _ef = _ef.substring(0, _eg);
return _ef.toUpperCase();
}
function _dq(_eh) {
var _ei;
try {
var _ej = _eh.projectItem;
if (_ej) {
_ei = _dm[_dp(_ej.name)];
if (_ei === undefined) {
try { _ei = _dm[_dp(_ej.getMediaPath())]; } catch (_ek) {}
}
}
} catch (_el) {}
if (_ei === undefined) _ei = _dm[_dp(_eh.name)];
return _ei;
}
var _dr = 0, _ds = 0, _dt = 0, _du = "aucune";
var _dv = false;
for (var _dw = 0; _dw < _dk.videoTracks.numTracks && !_dv; _dw++) {
var _dx = _dk.videoTracks[_dw];
if (_dx.clips.numItems > 0 && typeof _dx.clips[0].setColorLabel === "function") _dv = true;
}
if (_dv) {
_du = "TrackItem";
for (var _dy = 0; _dy < _dk.videoTracks.numTracks; _dy++) {
var _dz = _dk.videoTracks[_dy];
for (var _e0 = 0; _e0 < _dz.clips.numItems; _e0++) {
var _e1 = _dz.clips[_e0];
var _e2 = _dq(_e1);
if (_e2 === "50")      { _e1.setColorLabel(_dn); _dr++; }
else if (_e2 === "25") { _e1.setColorLabel(_do); _ds++; }
else                   { _dt++; }
}
}
return "OK:" + _dr + "/" + _ds + "/" + _dt + "/" + _du;
}
app.enableQE();
var _e3 = qe.project.getActiveSequence();
if (!_e3) return "ERR:qe_no_sequence";
var _e4 = false;
for (var _e5 = 0; _e5 < _e3.numVideoTracks && !_e4; _e5++) {
var _e6 = _e3.getVideoTrackAt(_e5);
if (!_e6) continue;
for (var _e7 = 0; _e7 < _e6.numItems && !_e4; _e7++) {
var _e8 = _e6.getItemAt(_e7);
if (_e8 && typeof _e8.setColorLabel === "function") _e4 = true;
}
}
if (!_e4) return "ERR:no_timeline_label_api";
_du = "QE";
for (var _e9 = 0; _e9 < _e3.numVideoTracks; _e9++) {
var _ea = _e3.getVideoTrackAt(_e9);
if (!_ea) continue;
for (var _eb = 0; _eb < _ea.numItems; _eb++) {
var _ec = _ea.getItemAt(_eb);
if (!_ec || String(_ec.type) === "Empty") continue;
var _ed = _dm[_dp(_ec.name)];
if (_ed === "50")      { _ec.setColorLabel(_dn); _dr++; }
else if (_ed === "25") { _ec.setColorLabel(_do); _ds++; }
else                    { _dt++; }
}
}
return "OK:" + _dr + "/" + _ds + "/" + _dt + "/" + _du;
} catch (_em) {
return "ERR:" + _em.toString();
}
}
function bsFamille(_en) { if (!(_en > 0)) return ""; if (_en < 36) return "25"; if (_en < 75) return "50"; return "120"; }
function bsSelectByCadence(_eo) {
try {
var _ep = app.project.activeSequence, _eq = String(_eo) === "120", _er = 0, _es = 0, _et = 0, _eu, _ev, _ew, _ex, _ey, _ez = [];
if (!_ep) return "ERR:no_sequence";
for (_eu = 0; _eu < _ep.videoTracks.numTracks; _eu++) for (_ev = 0; _ev < _ep.videoTracks[_eu].clips.numItems; _ev++) _ez.push(_ep.videoTracks[_eu].clips[_ev]);
if (!_ez.length) return "ERR:no_clip";
if (typeof _ez[0].setSelected !== "function") return "ERR:no_setselected";
for (_ev = 0; _ev < _ez.length; _ev++) _ez[_ev].setSelected(false, false);
for (_ev = 0; _ev < _ez.length; _ev++) {
_ew = _ez[_ev]; _ex = bsCadence(_ew); if (!_ex) continue;
if (!_ex.ips && !_ex.ralenti) { _et++; continue; }
_ey = bsFamille(_ex.ips); if (_eq ? _ex.ralenti || _ey === "120" : !_ex.ralenti && _ey === String(_eo)) { _ew.setSelected(true, true); _er++; }
else if (!_eq && _ex.ralenti && _ey === String(_eo)) _es++;
}
if (_er === 0 && !_es) return _eq ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _er + "/" + _es + "/" + _et;
} catch (_f0) {
return "ERR:" + _f0.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_f1) {
if (BS_ENTETES[_f1] !== undefined) return BS_ENTETES[_f1];
var _f2 = new File(_f1), _f3 = null, _f4 = null;
if (!/\.(mp4|mov|m4v)$/i.test(_f1) || !_f2.exists) return null;
function _f5(_f7, _f8) { return _f7.charCodeAt(_f8) * 16777216 + _f7.charCodeAt(_f8 + 1) * 65536 + _f7.charCodeAt(_f8 + 2) * 256 + _f7.charCodeAt(_f8 + 3); }
function _f6(_f9, _fa, _fb) {
var _fc = _f9, _fd = 0, _fe, _ff, _fg, _fh, _fi, _fj, _fk, _fl, _fm;
while (_fc + 8 <= _fa && _fd++ < 400 && !_f3) {
_f2.seek(_fc, 0); _fe = _f2.read(16); if (_fe.length < 8) return;
_ff = _f5(_fe, 0); _fg = _fe.substr(4, 4); _fh = 8;
if (_ff === 1) { _ff = _f5(_fe, 8) * 4294967296 + _f5(_fe, 12); _fh = 16; }
if (_ff === 0) _ff = _fa - _fc;
if (_ff < _fh) return;
if (_fg === "trak") _f4 = {};
if (_fg === "moov" || _fg === "trak" || _fg === "mdia" || _fg === "minf" || _fg === "stbl") {
_f6(_fc + _fh, _fc + _ff, _fb + 1);
if (_fg === "trak" && _f4.video && _f4.ips) { _f3 = { ips: _f4.ips, l: _f4.l, h: _f4.h }; return; }
if (_fg === "moov") return;
} else if (_f4 && (_fg === "tkhd" || _fg === "mdhd" || _fg === "hdlr" || _fg === "stts")) {
_f2.seek(_fc + _fh, 0); _fi = _f2.read(Math.min(_ff - _fh, _fg === "stts" ? 80008 : 120));
if (_fg === "tkhd") { _fj = _fi.charCodeAt(0) === 1 ? 88 : 76; _f4.l = _f5(_fi, _fj) / 65536; _f4.h = _f5(_fi, _fj + 4) / 65536; }
if (_fg === "mdhd") _f4.base = _f5(_fi, _fi.charCodeAt(0) === 1 ? 20 : 12);
if (_fg === "hdlr" && _fi.substr(8, 4) === "vide") _f4.video = true;
if (_fg === "stts") { _fl = 0; _fm = 0; _fk = Math.min(_f5(_fi, 4), 10000); for (_fj = 0; _fj < _fk && 16 + _fj * 8 <= _fi.length; _fj++) { _fl += _f5(_fi, 8 + _fj * 8); _fm += _f5(_fi, 8 + _fj * 8) * _f5(_fi, 12 + _fj * 8); } if (_fm) _f4.ips = Math.round(_fl * _f4.base / _fm * 100) / 100; }
}
_fc += _ff;
}
}
try { _f2.encoding = "BINARY"; if (_f2.open("r")) { _f6(0, 1e15, 0); _f2.close(); } } catch (_fn) { try { _f2.close(); } catch (_fo) {} }
if (_f3) BS_ENTETES[_f1] = _f3;
return _f3;
}
function bsCadence(_fp) {
var _fq = null, _fr = "", _fs = null, _ft = 0, _fu, _fv, _fw;
try { _fq = _fp.projectItem; _fr = rtChemin(_fq.getMediaPath()); } catch (_fx) {}
if (!_fq || !_fr || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_fr) || /^(RED |3D \u00b7)/.test(_fp.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_fr)) return null;
_fs = bsEntete(_fr);
if (_fs) return { ips: _fs.ips, ralenti: /\.mp4$/i.test(_fr) && Math.min(_fs.l, _fs.h) === 1080 };
_fv = _fr.replace(/\\/g, "/"); _fv = _fv.substring(_fv.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _fw = bsLisCadences(); if (_fw.table && _fw.table[_fv]) _ft = parseFloat(_fw.table[_fv]); } catch (_fy) {}
if (!_ft) try { _fu = _fq.getFootageInterpretation(); _ft = Math.round(_fu.frameRate * 100) / 100; } catch (_fz) {}
return { ips: _ft, ralenti: false };
}
function bsCompteCadences() {
try {
var _g0 = app.project.activeSequence, _g1 = {}, _g2 = [], _g3, _g4, _g5, _g6; if (!_g0) return "ERR:no_sequence";
for (_g3 = 0; _g3 < _g0.videoTracks.numTracks; _g3++) for (_g4 = 0; _g4 < _g0.videoTracks[_g3].clips.numItems; _g4++) { _g5 = bsCadence(_g0.videoTracks[_g3].clips[_g4]); if (!_g5) continue; _g6 = _g5.ralenti ? "R" : String(_g5.ips); _g1[_g6] = (_g1[_g6] || 0) + 1; }
for (_g6 in _g1) if (_g1.hasOwnProperty(_g6)) _g2.push(_g6 + "=" + _g1[_g6]);
return _g2.length ? "OK:" + _g2.join("|") : "ERR:no_clip";
} catch (_g7) { return "ERR:" + _g7.toString(); }
}
function bsColorPreview() {
try {
var _g8 = bsLisCadences();
if (_g8.err) return _g8.err;
var _g9 = _g8.table, _ga = _g8.n;
var _gb = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_gb = ProjectItemType.BIN;
}
var _gc = 0, _gd = 0, _ge = 0;
function _gf(_gh) {
if (!_gh) return "";
var _gi = String(_gh).replace(/\\/g, "/");
_gi = _gi.substring(_gi.lastIndexOf("/") + 1);
var _gj = _gi.lastIndexOf(".");
if (_gj > 0) _gi = _gi.substring(0, _gj);
return _gi.toUpperCase();
}
function _gg(_gk) {
var _gl = _gk.children;
for (var _gm = 0; _gm < _gl.numItems; _gm++) {
var _gn = _gl[_gm];
if (_gn.type === _gb) { _gg(_gn); continue; }
var _go = _g9[_gf(_gn.name)];
if (_go === undefined) {
try { _go = _g9[_gf(_gn.getMediaPath())]; } catch (_gp) {}
}
if (_go === "50")      _gc++;
else if (_go === "25") _gd++;
else                   _ge++;
}
}
_gg(app.project.rootItem);
return "OK:" + _gc + "/" + _gd + "/" + _ge + "/" + _ga;
} catch (_gq) {
return "ERR:" + _gq.toString();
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
function rtJson(_gr) {
if (_gr === null || _gr === undefined) return "null";
if (typeof _gr === "number") return isFinite(_gr) ? String(_gr) : "null";
if (typeof _gr === "boolean") return _gr ? "true" : "false";
if (_gr instanceof Array) { var _gs = []; for (var _gt = 0; _gt < _gr.length; _gt++) _gs.push(rtJson(_gr[_gt])); return "[" + _gs.join(",") + "]"; }
if (typeof _gr === "object") { var _gu = []; for (var _gv in _gr) if (_gr.hasOwnProperty(_gv)) _gu.push('"' + _gv + '":' + rtJson(_gr[_gv])); return "{" + _gu.join(",") + "}"; }
return '"' + String(_gr).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\x00-\x1f]+/g, " ") + '"';
}
function rtChemin(_gw) { return String(_gw).replace(/^\\\\\?\\UNC\\/i, "\\\\").replace(/^\\\\\?\\/, ""); }
function rtMeme(_gx, _gy) { return new File(rtChemin(_gx)).fsName.toLowerCase() === _gy.toLowerCase(); }
function rtEstRed(_gz) { return _gz.name.indexOf("RED ") === 0 && _gz.isAdjustmentLayer(); }
function rtFins() {
var _h0 = app.project.activeSequence, _h1 = [], _h2, _h3, _h4, _h5; if (!_h0) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_h2 = 0; _h2 < _h0.videoTracks.numTracks; _h2++) for (_h3 = 0; _h3 < _h0.videoTracks[_h2].clips.numItems; _h3++) { _h4 = _h0.videoTracks[_h2].clips[_h3]; if (!rtEstRed(_h4)) continue; _h5 = _h4.components[0].properties[0]; _h1.push({ p: _h2, s: String(_h4.start.ticks), nom: _h4.name, deja: _h5.isTimeVarying() ? 1 : 0, v: _h0.videoTracks[_h2].isLocked() ? 1 : 0 }); }
return rtJson({ id: _h0.sequenceID, fps: RT_TICKS / Number(_h0.timebase), L: _h1 });
}
function rtAdoucit(_h6, _h7, _h8) {
var _h9 = app.project.activeSequence, _ha = 0, _hb, _hc, _hd, _he, _hf, _hg, _hh, _hi, _hj, _hk; if (!_h9 || _h9.sequenceID !== _h6) return "ERR:La séquence a changé, recommence."; _hg = Number(_h9.timebase);
for (_hb = 0; _hb < _h7.length; _hb++) try {
_he = null; for (_hc = 0; _hc < _h9.videoTracks[_h7[_hb].p].clips.numItems; _hc++) if (String(_h9.videoTracks[_h7[_hb].p].clips[_hc].start.ticks) === _h7[_hb].s) _he = _h9.videoTracks[_h7[_hb].p].clips[_hc];
if (!_he || !rtEstRed(_he)) continue; _hf = _he.components[0].properties[0];
if (_h8) { _hf.setTimeVarying(false); _hf.setValue(100, true); _ha++; continue; }
if (_hf.isTimeVarying() || Number(_hf.getValue()) < 99.9) continue; _hh = Math.round((Number(_he.end.ticks) - Number(_he.start.ticks)) / _hg); _hi = Math.min(_h7[_hb].n, _hh - 2); if (_hi < 2) continue;
_hf.setTimeVarying(true);
for (_hd = 0; _hd <= _hi; _hd++) { _hj = new Time(); _hj.seconds = _he.inPoint.seconds + (_hh - _hi + _hd) * _hg / RT_TICKS; _hk = 1 - _hd / _hi; _hf.addKey(_hj); _hf.setValueAtKey(_hj, 100 * _hk * _hk * (3 - 2 * _hk), _hd === _hi); }
_ha++;
} catch (_hl) { return "ERR:" + _hl.toString() + " (" + _ha + " corrigées)"; }
return "OK:" + _ha;
}
function rtT(_hm) { var _hn = new Time(); _hn.ticks = String(Math.round(_hm)); return _hn; }
function rtDossier(_ho) {
var _hp = app.project.rootItem;
for (var _hq = 0; _hq < _hp.children.numItems; _hq++) if (_hp.children[_hq].name === RT_DOSSIER && _hp.children[_hq].type === 2) return _hp.children[_hq];
return _ho ? _hp.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_hr) { return "RED calque " + _hr.frameSizeHorizontal + "x" + _hr.frameSizeVertical; }
function rtModele(_hs) {
var _ht = rtDossier(false); if (!_ht) return null;
for (var _hu = 0; _hu < _ht.children.numItems; _hu++) if (_ht.children[_hu].name === rtNomModele(_hs) && _ht.children[_hu].isAdjustmentLayer()) return _ht.children[_hu];
return null;
}
function rtEtat() {
try {
var _hv = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _hv ? _hv.name : null, w: _hv ? Number(_hv.frameSizeHorizontal) : 0, h: _hv ? Number(_hv.frameSizeVertical) : 0, fps: _hv ? RT_TICKS / Number(_hv.timebase) : 0 });
} catch (_hw) { return rtJson({ err: _hw.toString() }); }
}
function rtParNom(_hx, _hy) {
var _hz = _hx.videoTracks, _i0 = [], _i1, _i2, _i3, _i4, _i5, _i6, _i7;
for (_i1 = _hz.numTracks - 1; _i1 >= 0; _i1--) { _i4 = _hz[_i1].clips; _i5 = _i4.numItems; for (_i2 = 0; _i2 < _i5; _i2++) { _i6 = _i4[_i2]; _i7 = _i6.name; for (_i3 = 0; _i3 < _hy.length; _i3++) if (_i7.indexOf(_hy[_i3]) === 0) { _i0.push({ c: _i6, p: _i1, nom: _i7 }); break; } } }
return _i0;
}
function rtAdj(_i8) { try { return _i8.isAdjustmentLayer(); } catch (_i9) { return false; } }
function rtOff(_ia) { try { return _ia.disabled === true; } catch (_ib) { return false; } }
function rtInfo(_ic, _id) {
try {
var _ie = app.project.activeSequence;
if (!_ie) return rtJson({ err: "Ouvre une séquence d'abord." });
var _if = Number(_ie.timebase), _ig = RT_TICKS / _if, _ih = _ic ? Number(_ic) : Number(_ie.getPlayerPosition().ticks), _ii = _if * Math.round(_ig * (_id ? 0.5 : 0.12));
var _ij = null, _ik = [], _il = -1, _im = 0, _in = 0, _io, _ip, _iq, _ir, _is, _it;
for (_io = _ie.videoTracks.numTracks - 1; _io >= 0; _io--) {
var _iu = _ie.videoTracks[_io], _iv = _iu.clips, _iw = _iv.numItems; if (!_iw || _iu.isMuted()) continue;
for (_ip = 0; _ip < _iw; _ip++) {
_iq = _iv[_ip]; _ir = Number(_iq.start.ticks); _is = Number(_iq.end.ticks); _it = Math.abs(_ir - _ih);
var _ix = _ih >= _ir && _ih < _is, _iy = Math.abs(_is - _ih) <= _ii;
if (_is > _in && !rtEstRed(_iq)) _in = _is;
if (!_ix && !_iy && _it > _ii) continue;
if (rtEstRed(_iq) || rtOff(_iq)) continue;
var _iz = rtAdj(_iq);
if (_ix) { if (_il < 0) _il = _io; if (!_iz && !_im) _im = _is; }
if (_iz) continue;
if (_it <= _ii && (!_ij || _it < _ij.e - _if / 2)) _ij = { e: _it, piste: _io, d: _ir, f: _is };
if (_iy) _ik.push({ e: Math.abs(_is - _ih), piste: _io, f: _is });
}
}
if (!_im) _il = -1;
_ik.sort(function (_jb, _jc) { return _jb.e - _jc.e; });
for (var _j0 = 0; _j0 < _ik.length; _j0++) {
var _j1 = _ik[_j0]; if (_ij && !(_j1.e < _if * 1.01 && _ij.e > _if * 1.01)) break;
var _j2 = null;
for (_io = _j1.piste - 1; _io >= 0 && !_j2; _io--) {
if (_ie.videoTracks[_io].isMuted()) continue;
for (_ip = 0; _ip < _ie.videoTracks[_io].clips.numItems; _ip++) {
_iq = _ie.videoTracks[_io].clips[_ip]; _ir = Number(_iq.start.ticks); _is = Number(_iq.end.ticks);
if (_ir < _j1.f - _if / 2 && _is > _j1.f + _if / 2 && !rtOff(_iq) && !rtAdj(_iq)) { _j2 = { e: _j1.e, piste: _j1.piste, d: _j1.f, f: _is }; break; }
}
}
if (_j2) { _ij = _j2; break; }
}
var _j3 = { fps: _ig, im: _if, w: Number(_ie.frameSizeHorizontal), h: Number(_ie.frameSizeVertical), pos: String(_ih), sousPiste: _il, apresIci: Math.round((_im - _ih) / _if), avant: 0, apres: 0, fin: String(_in), modele: rtModele(_ie) ? true : false, sequence: _ie.name, id: _ie.sequenceID };
if (_ij) {
_j3.coupe = String(_ij.d); _j3.piste = _ij.piste; _j3.apres = Math.round((_ij.f - _ij.d) / _if);
for (var _j4 = _ie.videoTracks.numTracks - 1; _j4 >= 0; _j4--) {
var _j5 = _ie.videoTracks[_j4].clips, _j6 = _j5.numItems; if (!_j6 || _ie.videoTracks[_j4].isMuted()) continue;
for (var _j7 = 0; _j7 < _j6; _j7++) {
var _j8 = _j5[_j7], _j9 = Number(_j8.start.ticks); if (_j9 >= _ij.d - _if / 2) continue; var _ja = Number(_j8.end.ticks);
if (_ja >= _ij.d - _if / 2 && !rtEstRed(_j8) && !rtOff(_j8) && !rtAdj(_j8)) _j3.avant = Math.max(_j3.avant, Math.round((_ij.d - _j9) / _if));
}
}
}
return rtJson(_j3);
} catch (_jd) { return rtJson({ err: _jd.toString() + " (ligne " + _jd.line + ")" }); }
}
function rtModeleExport(_je) {
var _jf = app.project.activeSequence, _jg = _jf.sequenceID;
try {
app.enableQE();
var _jh = app.project.rootItem, _ji = {}, _jj;
for (_jj = 0; _jj < _jh.children.numItems; _jj++) _ji[_jh.children[_jj].nodeId] = 1;
qe.project.newTransparentVideo(Number(_jf.frameSizeHorizontal), Number(_jf.frameSizeVertical), Number(_jf.timebase), 1, 1);
var _jk = null; for (_jj = 0; _jj < _jh.children.numItems; _jj++) if (!_ji[_jh.children[_jj].nodeId]) _jk = _jh.children[_jj];
if (!_jk) return "ERR:Vidéo transparente non créée.";
_jk.name = rtNomModele(_jf);
app.project.createNewSequenceFromClips("RED_TMP", [_jk], app.project.rootItem);
var _jl = app.project.activeSequence; if (_jl.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_jl.exportAsProject(_je);
app.project.deleteSequence(_jl);
var _jm = _jh.createBin("RED_TMP_BIN"); _jk.moveBin(_jm); _jm.deleteBin();
rtRetour(_jg);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_jn) { rtRetour(_jg); return "ERR:" + _jn.toString() + " (ligne " + _jn.line + ")"; }
}
function rtRetour(_jo) { for (var _jp = 0; _jp < app.project.sequences.numSequences; _jp++) if (app.project.sequences[_jp].sequenceID === _jo) { app.project.activeSequence = app.project.sequences[_jp]; return; } }
function rtModeleImport(_jq) {
var _jr = app.project.activeSequence, _js = _jr.sequenceID, _jt = rtNomModele(_jr);
try {
var _ju = rtDossier(true);
app.project.importFiles([_jq], true, _ju, false);
function _jv(_jy) { for (var _jz = _jy.children.numItems - 1; _jz >= 0; _jz--) { var _k0 = _jy.children[_jz]; if (_k0.type === 2) _jv(_k0); else if (_k0.isSequence() && _k0.name === "RED_TMP") { for (var _k1 = app.project.sequences.numSequences - 1; _k1 >= 0; _k1--) if (app.project.sequences[_k1].projectItem.nodeId === _k0.nodeId) { app.project.deleteSequence(app.project.sequences[_k1]); break; } } else if (_k0.name === _jt && _jy !== _ju) _k0.moveBin(_ju); } }
_jv(_ju);
var _jw = app.project.rootItem; for (var _jx = _jw.children.numItems - 1; _jx >= 0; _jx--) if (_jw.children[_jx].name === _jt) _jw.children[_jx].moveBin(_ju);
rtRetour(_js);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_k2) { rtRetour(_js); return "ERR:" + _k2.toString() + " (ligne " + _k2.line + ")"; }
}
function rtAutreCoupe(_k3, _k4, _k5, _k6) {
for (var _k7 = 0; _k7 < _k3.videoTracks.numTracks; _k7++) for (var _k8 = 0; _k8 < _k3.videoTracks[_k7].clips.numItems; _k8++) {
var _k9 = _k3.videoTracks[_k7].clips[_k8], _ka = Number(_k9.start.ticks);
if (_ka >= _k4 - _k6 / 2 && _ka < _k5 - _k6 / 2 && _k9.name.indexOf("RED ") !== 0 && !rtAdj(_k9)) return true;
}
return false;
}
function rtNeg(_kb) { return _kb.name.indexOf("RED + ") === 0; }
function rtOteNeg(_kc, _kd) { for (var _ke = 0; _ke < _kc.videoTracks.numTracks; _ke++) for (var _kf = _kc.videoTracks[_ke].clips, _kg = _kf.numItems - 1; _kg >= 0; _kg--) if (rtNeg(_kf[_kg]) && String(_kf[_kg].start.ticks) === String(_kd)) { _kf[_kg].remove(false, false); return 1; } return 0; }
function rtOte(_kh, _ki) { var _kj = String(_ki.start.ticks), _kk = _ki.name.indexOf("tirement") > 0; _ki.remove(false, false); if (_kk) rtOteNeg(_kh, _kj); }
function rtEnleve(_kl, _km) {
try {
var _kn = app.project.activeSequence, _ko = Number(_kn.timebase), _kp = Number(_kl), _kq = 0, _kr = null;
for (var _ks = 0; _ks < _kn.videoTracks.numTracks; _ks++) for (var _kt = _kn.videoTracks[_ks].clips.numItems - 1; _kt >= 0; _kt--) {
var _ku = _kn.videoTracks[_ks].clips[_kt]; if (!_ku || !rtEstRed(_ku) || rtNeg(_ku)) continue;
if (Number(_ku.start.ticks) <= _kp + _ko / 2 && Number(_ku.end.ticks) > _kp + _ko / 2) { if (_km) { if (_kp - Number(_ku.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_kn, Number(_ku.start.ticks), _kp, _ko)) { rtOte(_kn, _ku); _kq++; } } else _kr = _ku; }
}
var _kv = null, _kw = 0, _kx = _kn.getSelection ? _kn.getSelection() : null; for (_kt = 0; !_km && _kx && _kt < _kx.length; _kt++) if (_kx[_kt] && rtEstRed(_kx[_kt]) && !rtNeg(_kx[_kt])) { _kv = _kx[_kt]; _kw++; } if (_kw === 1) _kr = _kv;
if (_kr) { rtOte(_kn, _kr); _kq = 1; }
return "OK:" + _kq;
} catch (_ky) { return "ERR:" + _ky.toString(); }
}
function rtSelection() {
try {
var _kz = app.project.activeSequence, _l0 = _kz ? _kz.getSelection() : null, _l1 = null, _l2 = 0, _l3, _l4, _l5;
for (_l3 = 0; _l0 && _l3 < _l0.length; _l3++) if (_l0[_l3] && rtEstRed(_l0[_l3]) && !rtNeg(_l0[_l3])) { _l1 = _l0[_l3]; _l2++; }
if (_l2 !== 1) return rtJson({ n: _l2, tout: _l0 ? _l0.length : 0 });
var _l6 = _kz.videoTracks, _l7, _l8, _l9 = _l1.nodeId;
for (_l4 = _l6.numTracks - 1; _l4 >= 0; _l4--) for (_l5 = 0, _l7 = _l6[_l4].clips, _l8 = _l7.numItems; _l5 < _l8; _l5++) {
var _la = _l7[_l5];
if (_la.nodeId === _l9) return rtJson({ n: 1, id: _kz.sequenceID, nom: _la.name, start: String(_la.start.ticks), piste: _l4, im: Number(_kz.timebase), ici: Number(_la.start.ticks) <= Number(_kz.getPlayerPosition().ticks) && Number(_la.end.ticks) >= Number(_kz.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_lb) { return rtJson({ n: 0, err: _lb.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_lc) {
try {
var _ld = _lc.getMarkers(), _le = _ld.getFirstMarker(); while (_le) { if (Math.abs(_le.start.seconds - RT_REPERE) < 0.001) return; _le = _ld.getNextMarker(_le); }
_le = _ld.createMarker(RT_REPERE); _le.name = "COUPE"; _le.setColorByIndex(4);
} catch (_lf) {}
}
function rtDebuts() {
try {
var _lg = app.project.activeSequence, _lh = [], _li = {}, _lj, _lk, _ll, _lm; if (!_lg) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_lj = 0; _lj < _lg.videoTracks.numTracks; _lj++) { if (_lg.videoTracks[_lj].isMuted()) continue; for (_lk = 0; _lk < _lg.videoTracks[_lj].clips.numItems; _lk++) { _ll = _lg.videoTracks[_lj].clips[_lk]; if (!_ll.isSelected() || !coFilme(_ll)) continue; _lm = String(_ll.start.ticks); if (!_li[_lm]) { _li[_lm] = 1; _lh.push(_lm); } } }
_lh.sort(function (_ln, _lo) { return Number(_ln) - Number(_lo); });
return rtJson({ id: _lg.sequenceID, pos: String(_lg.getPlayerPosition().ticks), debuts: _lh });
} catch (_lp) { return rtJson({ err: _lp.toString() }); }
}
function rtEnleveSerie(_lq, _lr) {
try {
var _ls = app.project.activeSequence, _lt = 0, _lu, _lv, _lw; if (!_ls || _ls.sequenceID !== _lq) return "ERR:Reviens sur la séquence de la série.";
for (_lu = 0; _lu < _lr.length; _lu++) { if (_lr[_lu][0] >= _ls.videoTracks.numTracks) continue; _lw = _ls.videoTracks[_lr[_lu][0]].clips; for (_lv = _lw.numItems - 1; _lv >= 0; _lv--) if (rtEstRed(_lw[_lv]) && String(_lw[_lv].start.ticks) === String(_lr[_lu][1])) { rtOte(_ls, _lw[_lv]); _lt++; break; } }
return "OK:" + _lt;
} catch (_lx) { return "ERR:" + _lx.toString(); }
}
function rtPose(_ly) {
var _lz = null;
try {
var _m0 = app.project.activeSequence, _m1 = Number(_m0.timebase), _m2 = Number(_ly.cible), _m3, _m4, _m5;
if (_ly.seq && _ly.seq !== _m0.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _m6 = rtModele(_m0); if (!_m6) return "ERR:Calque modèle absent.";
app.enableQE();
var _m7 = qe.project.getVideoEffectList(), _m8 = {}, _m9 = [];
var _ma = _ly.effets[_ly.effets.length - 1].n === "calque" ? _ly.effets.pop() : null;
for (_m3 = 0; _m3 < _m7.length; _m3++) _m8[(typeof _m7[_m3] === "string") ? _m7[_m3] : _m7[_m3].name] = 1;
for (_m3 = 0; _m3 < _ly.effets.length; _m3++) {
var _mb = RT_FX[_ly.effets[_m3].n][1], _mc = null; for (_m4 = 0; _m4 < _mb.length && !_mc; _m4++) if (_m8[_mb[_m4]]) _mc = _mb[_m4];
if (!_mc) return "ERR:Effet absent de ce Premiere : " + _mb[0]; _m9.push(_mc);
}
var _md = null;
if (_ly.ancien && _m0.videoTracks.numTracks > _ly.ancien.piste) { var _me = _m0.videoTracks[_ly.ancien.piste].clips; for (_m3 = 0; _m3 < _me.numItems; _m3++) if (String(_me[_m3].start.ticks) === String(_ly.ancien.start) && rtEstRed(_me[_m3])) _md = _me[_m3]; }
if (_md) rtOte(_m0, _md);
var _mf = _m2 + _ly.de * _m1, _mg = _m2 + _ly.a * _m1, _mh = -1;
function _mi(_n9) { var _na = _m0.videoTracks[_n9].clips; for (var _nb = 0; _nb < _na.numItems; _nb++) if (Number(_na[_nb].start.ticks) < _mg - _m1 / 2 && Number(_na[_nb].end.ticks) > _mf + _m1 / 2) return true; return false; }
function _mj(_nc) { var _nd = _m0.videoTracks[_nc]; return !_nd.isLocked() && !_nd.isMuted(); }
if (_md && !_ly.ancien.bas && _ly.ancien.piste > _ly.piste && _ly.ancien.piste < _m0.videoTracks.numTracks && _mj(_ly.ancien.piste) && !_mi(_ly.ancien.piste)) _mh = _ly.ancien.piste;
var _mk = _ly.piste, _ml = 0; for (_m3 = _ly.piste + 1; _m3 < _m0.videoTracks.numTracks; _m3++) for (_m4 = 0; _m4 < _m0.videoTracks[_m3].clips.numItems; _m4++) { var _mm = _m0.videoTracks[_m3].clips[_m4]; if (Number(_mm.start.ticks) < _mg - _m1 / 2 && Number(_mm.end.ticks) > _mf + _m1 / 2 && rtEstRed(_mm)) { _mk = _m3; if (!rtNeg(_mm)) _ml++; } }
for (var _mn = _mk + 1; _mn < _m0.videoTracks.numTracks && _mh < 0; _mn++) if (_mj(_mn) && !_mi(_mn)) _mh = _mn;
if (_mh < 0) {
var _mo = _m0.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _mo, 0);
if (_m0.videoTracks.numTracks <= _mo) return "ERR:Ajoute une piste vidéo libre au-dessus."; _mh = _mo;
}
rtRepere(_m6); _m6.setInPoint(RT_REPERE + (_mf - _m2) / RT_TICKS, 4); _m6.setOutPoint(RT_REPERE + (_mg - _m2) / RT_TICKS, 4);
var _mp = _m0.videoTracks[_mh]; _mp.overwriteClip(_m6, rtT(_mf));
for (_m5 = 0; _m5 < _mp.clips.numItems; _m5++) if (Math.abs(Number(_mp.clips[_m5].start.ticks) - _mf) < _m1 / 2) _lz = _mp.clips[_m5];
if (!_lz) return "ERR:Calque non posé.";
if (Math.abs(Number(_lz.end.ticks) - _mg) > _m1 / 2) _lz.end = rtT(_mg);
_lz.name = _ly.nom;
var _mq = qe.project.getActiveSequence().getVideoTrackAt(_mh), _mr = null;
for (_m5 = 0; _m5 < _mq.numItems; _m5++) { var _ms = _mq.getItemAt(_m5); if (_ms && _ms.type === "Clip" && String(_ms.start.ticks) === String(_lz.start.ticks)) { _mr = _ms; break; } }
if (!_mr) { _lz.remove(false, false); return "ERR:Calque introuvable."; }
for (_m3 = 0; _m3 < _m9.length; _m3++) _mr.addVideoEffect(qe.project.getVideoEffectByName(_m9[_m3]));
var _mt = _m9.length, _mu = _lz.inPoint.seconds, _mv = 0;
for (_m3 = 0; _m3 < _mt; _m3++) {
var _mw = _ly.effets[_m3], _mx = _lz.components[2 + _mt - 1 - _m3];
if (!_mx || _mx.matchName !== RT_FX[_mw.n][0]) { _lz.remove(false, false); return "ERR:Ordre des effets inattendu (" + _mw.n + ")."; }
for (_m4 = 0; _m4 < _mw.fixe.length; _m4++) { var _my = _mw.fixe[_m4][1]; _mx.properties[_mw.fixe[_m4][0]].setValue(_my === "oui" ? true : (_my === "non" ? false : _my), false); }
for (_m4 = 0; _m4 < _mw.anim.length; _m4++) {
var _mz = _mx.properties[_mw.anim[_m4][0]], _n0 = _mw.anim[_m4][1];
if (_n0.length === 1) { _mz.setValue(_n0[0][1], false); continue; }
_mz.setTimeVarying(true);
for (_m5 = 0; _m5 < _n0.length; _m5++) { var _n1 = new Time(); _n1.seconds = _mu + (_n0[_m5][0] - _ly.de) / _ly.fps; _mz.addKey(_n1); _mz.setValueAtKey(_n1, _n0[_m5][1], false); _mv++; }
}
}
if (_ma) {
var _n2 = _lz.components[1]; if (!_n2 || _n2.matchName !== "AE.ADBE Motion") { _lz.remove(false, false); return "ERR:Réglages du calque introuvables."; }
for (_m4 = 0; _m4 < _ma.fixe.length; _m4++) _n2.properties[_ma.fixe[_m4][0]].setValue(_ma.fixe[_m4][1], true);
for (_m4 = 0; _m4 < _ma.anim.length; _m4++) { var _n3 = _n2.properties[_ma.anim[_m4][0]], _n4 = _ma.anim[_m4][1]; if (_n4.length === 1) { _n3.setValue(_n4[0][1], false); continue; } _n3.setTimeVarying(true); for (_m5 = 0; _m5 < _n4.length; _m5++) { var _n5 = new Time(); _n5.seconds = _mu + (_n4[_m5][0] - _ly.de) / _ly.fps; _n3.addKey(_n5); _n3.setValueAtKey(_n5, _n4[_m5][1], false); _mv++; } }
}
if (_ly.fondu) { var _n6 = _lz.components[0].properties[0]; _n6.setTimeVarying(true); for (_m5 = 0; _m5 < _ly.fondu.length; _m5++) { var _n7 = new Time(); _n7.seconds = _mu + (_ly.fondu[_m5][0] - _ly.de) / _ly.fps; _n6.addKey(_n7); _n6.setValueAtKey(_n7, _ly.fondu[_m5][1], false); } }
try { var _n8 = _m0.getSelection(); for (_m3 = 0; _n8 && _m3 < _n8.length; _m3++) _n8[_m3].setSelected(false, false); _lz.setSelected(false, true); } catch (_ne) {}
return "OK:" + _mv + "/" + _mh + "/" + _lz.start.ticks + "/" + (_md ? 0 : _ml);
} catch (_nf) { try { if (_lz) _lz.remove(false, false); } catch (_ng) {} return "ERR:" + _nf.toString() + " (ligne " + _nf.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_nh) {
var _ni = Number(_nh.frameSizeHorizontal), _nj = Number(_nh.frameSizeVertical), _nk = 960 / Math.max(_ni, _nj), _nl = Math.round(_ni * _nk / 2) * 2, _nm = Math.round(_nj * _nk / 2) * 2, _nn = "p" + _nl + "x" + _nm, _no = rtPreset("jpg"), _np, _nq, _nr; if (_nk >= 1 || !_no) return _no;
if (RT_SUITE[_nn] === null) return _no; if (RT_SUITE[_nn] && new File(RT_SUITE[_nn]).exists) return RT_SUITE[_nn];
function _ns(_nt, _nu) { var _nv = _nq.indexOf(">" + _nt + "<"), _nw = _nq.lastIndexOf("<ParamValue>", _nv), _nx = _nq.lastIndexOf("<ExporterParam ", _nv); if (_nv < 0 || _nw < _nx) throw new Error(_nt); _nq = _nq.substring(0, _nw + 12) + _nu + _nq.substring(_nq.indexOf("</ParamValue>", _nw)); }
try {
_np = new File(_no); _np.encoding = "UTF-8"; _np.open("r"); _nq = _np.read(); _np.close(); if (_nq.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _nq = _nq.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _ns("ADBEVideoWidth", _nl); _ns("ADBEVideoHeight", _nm);
_nr = new File(Folder.temp.fsName + "/red-suite-" + _nl + "x" + _nm + ".epr"); _nr.encoding = "UTF-8"; _nr.open("w"); _nr.write(_nq); _nr.close(); return RT_SUITE[_nn] = _nr.exists && _nr.length > 1000 ? _nr.fsName : null;
} catch (_ny) { RT_SUITE[_nn] = null; return _no; }
}
function rtPreset(_nz) {
if (RT_SUITE[_nz] !== undefined) return RT_SUITE[_nz];
var _o0 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _o1 = [_o0 + "/MediaIO", _o0 + "/Contents/MediaIO", _o0.replace(/\/[^\/]*$/, "") + "/MediaIO", _o0.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _o2 = _nz === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _o3, _o4;
for (_o3 = 0; _o3 < _o1.length; _o3++) { _o4 = new File(_o1[_o3] + "/systempresets/" + _o2 + " Sequence (Match Source).epr"); if (_o4.exists) return RT_SUITE[_nz] = _o4.fsName; }
return RT_SUITE[_nz] = rtCherche(_o1, _nz);
}
function rtCherche(_o5, _o6) {
var _o7, _o8, _o9, _oa, _ob = _o6 === "png" ? "PNG" : "JPEG";
for (_o7 = 0; _o7 < _o5.length; _o7++) try { _o9 = new Folder(_o5[_o7] + "/systempresets"); if (!_o9.exists) continue; _o9 = _o9.getFiles(); for (_o8 = 0; _o8 < _o9.length; _o8++) { if (!(_o9[_o8] instanceof Folder)) continue; _oa = _o9[_o8].getFiles(_ob + " Sequence (Match Source)*.epr"); if (_oa.length) return _oa[0].fsName; } } catch (_oc) {}
return null;
}
function rtBilan() {
var _od = app.project.activeSequence, _oe = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_od) { _oe.push("petite suite " + rtPetit(_od)); _oe.push("sequence " + _od.frameSizeHorizontal + "x" + _od.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_od.timebase) * 100) / 100 + " ips, " + _od.videoTracks.numTracks + " pistes"); }
return _oe.join("\n");
}
function rtPile(_of) { return _of > 0 ? (Math.round(_of * RT_TICKS) + .5) / RT_TICKS : _of; }
function rtSuite(_og, _oh, _oi, _oj, _ok, _ol, _om, _on) {
var _oo = _om || (_ol ? rtPetit(_og) : rtPreset(_ok)), _op = Number(_og.timebase), _oq, _or, _os, _ot, _ou, _ov, _ow = true, _ox, _oy; if (!_oo) return false;
for (_os = 0; _os < _oj.length && !_oq; _os++) if (_oj[_os]) _oq = new Folder(_ov = _oj[_os] + "_s");
for (_os = 1; _oq.exists && _os < 99; _os++) _oq = new Folder(_ov + _os);
try {
if (!_oq.exists && !_oq.create()) return false; _ox = Number(_og.getInPoint()); _oy = Number(_og.getOutPoint());
try { _og.setInPoint((_oh + _op / 4) / RT_TICKS); _og.setOutPoint((_oh + (_oi + (_on || .25)) * _op) / RT_TICKS);  _og.exportAsMediaDirect(new File(_oq.fsName + "/im." + _ok).fsName, _oo, 1); } catch (_oz) { _ow = false; }
try { _og.setInPoint(rtPile(_ox)); _og.setOutPoint(rtPile(_oy)); } catch (_p0) {}
_or = _oq.getFiles("*." + _ok); _or.sort(function (_p1, _p2) { return parseInt(_p1.name.replace(/\D/g, ""), 10) - parseInt(_p2.name.replace(/\D/g, ""), 10); });
if (_ol && !_or.length && _oo !== rtPreset(_ok)) { for (_os in RT_SUITE) if (RT_SUITE[_os] === _oo) RT_SUITE[_os] = null; _oq.remove(); return rtSuite(_og, _oh, _oi, _oj, _ok); }
if (_ow && !_on && _or.length === _oi - 1) { for (_ot = 0; _ot < _or.length; _ot++) _or[_ot].remove(); _oq.remove(); return rtSuite(_og, _oh, _oi, _oj, _ok, _ol, _om, .45); }
if (_or.length !== _oi) _ow = false;
for (_ot = 0; _ot < _or.length; _ot++) {
if (!_ow || !_oj[_ot]) { _or[_ot].remove(); continue; }
_ou = new File(_oj[_ot] + "." + _ok); if (_ou.exists) _ou.remove(); if (!_or[_ot].copy(_ou.fsName)) _ow = false; _or[_ot].remove();
}
_oq.remove(); return _ow;
} catch (_p3) { return false; }
}
function rtPhotoPng(_p4) {
var _p5 = app.project.activeSequence; if (rtSuite(_p5, Number(_p5.getPlayerPosition().ticks), 1, [_p4], "png")) return;
var _p6 = new File(_p4).fsName, _p7 = new File(_p6 + ".png"), _p8 = [_p6, _p6 + ".png", _p4], _p9, _pa, _pb, _pc, _pd; if (_p7.exists) _p7.remove(); app.enableQE();
for (_p9 = 0; _p9 < _p8.length; _p9++) {
try { var _pe = qe.project.getActiveSequence(); _pe.exportFramePNG(_pe.CTI.timecode, _p8[_p9]); } catch (_pf) { if (_p9 === _p8.length - 1) throw _pf; }
for (_pa = 0; _pa < 8; _pa++) {
if (_p7.exists && _p7.length > 0) return;
_pc = [_p6, _p6 + ".png.png"]; for (_pb = 0; _pb < 2; _pb++) { _pd = new File(_pc[_pb]); if (_pd.exists && _pd.length > 0 && _pd.rename(decodeURI(_p7.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p7.parent.fsName);
}
function rtImages(_pg, _ph) {
var _pi = app.project.activeSequence, _pj = null, _pk = [];
function _pl() { for (var _pu = 0; _pu < _pk.length; _pu++) _pk[_pu].disabled = false; if (_pj !== null) _pi.setPlayerPosition(String(_pj)); }
try {
var _pm = eval("(" + rtInfo("", _ph) + ")"); if (_pm.err) return "ERR:" + _pm.err; if (!_pm.coupe) { if (_pm.sousPiste < 0) return "ERR:pas de plan"; _pm.coupe = _pm.pos; }
for (var _pn = rtParNom(_pi, ["RED "]), _po = _pn.length - 1; _po >= 0; _po--) { var _pp = _pn[_po].c; if (rtEstRed(_pp) && !_pp.disabled && Math.abs(Number(_pp.start.ticks) - Number(_pm.coupe)) < RT_TICKS * 20) { _pp.disabled = true; _pk.push(_pp); } }
app.enableQE(); _pj = _pi.getPlayerPosition().ticks;
var _pq = Number(_pi.timebase), _pr = Number(_pm.coupe);
var _ps = [_pr - _pq * Math.max(1, Math.min(Math.round(_pm.fps * .28), _pm.avant - 1)), _pr + _pq * Math.max(0, Math.min(Math.round(_pm.fps * .8), _pm.apres - 2))];
if (_pm.avant < 1) _ps[0] = _ps[1];
for (var _pt = 0; _pt < 2; _pt++) { _pi.setPlayerPosition(String(Math.round(_ps[_pt]))); lumPhoto(_pg + "/red-apercu-" + (_pt ? "b" : "a"), true); }
_pl();
return "OK";
} catch (_pv) { _pl(); return "ERR:" + _pv.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_pw) { return _pw.name.indexOf(CO_BASE) === 0 && rtAdj(_pw); }
function coEstStyle(_px) { return _px.name.indexOf(CO_NOM) === 0 && rtAdj(_px); }
function coNotre(_py) {
for (var _pz = 0; _pz < _py.components.numItems; _pz++) { var _q0 = _py.components[_pz]; if (_q0.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_q0.properties[113].getValue()) - CO_MARQUE) < 0.01) return _q0; } catch (_q1) {} }
return null;
}
function coPlan(_q2, _q3) { var _q4 = app.project.activeSequence.videoTracks[_q2]; if (!_q4) return null; for (var _q5 = 0; _q5 < _q4.clips.numItems; _q5++) if (String(_q4.clips[_q5].start.ticks) === String(_q3)) return _q4.clips[_q5]; return null; }
function coQe(_q6, _q7) { app.enableQE(); var _q8 = qe.project.getActiveSequence().getVideoTrackAt(_q6); for (var _q9 = 0; _q9 < _q8.numItems; _q9++) { var _qa = _q8.getItemAt(_q9); if (_qa && _qa.type === "Clip" && String(_qa.start.ticks) === String(_q7)) return _qa; } return null; }
function coEffet(_qb) { app.enableQE(); var _qc = qe.project.getVideoEffectList(), _qd, _qe; for (_qe = 0; _qe < _qb.length; _qe++) for (_qd = 0; _qd < _qc.length; _qd++) if ((typeof _qc[_qd] === "string" ? _qc[_qd] : _qc[_qd].name) === _qb[_qe]) return _qb[_qe]; return null; }
function coFilme(_qf) {
if (rtAdj(_qf) || rtOff(_qf) || rtEstRed(_qf) || lumEst(_qf) || poEst(_qf)) return false;
try { var _qg = _qf.projectItem; if (!_qg) return false; return _qg.isSequence() || _qg.getMediaPath() !== ""; } catch (_qh) { return false; }
}
function coLutDose(_qi, _qj, _qk) { var _ql = coLutPerso(_qi, _qj, coMilieu(_qi, _qk)); return _ql ? Math.round(_ql.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qm, _qn) { var _qo = Number(_qm.timebase), _qp = Number(_qn.start.ticks); return _qp + Math.floor((Number(_qn.end.ticks) - _qp) / _qo / 2) * _qo; }
function coLutPerso(_qq, _qr, _qs) {
var _qt = null, _qu, _qv, _qw, _qx, _qy; for (_qu = _qr + 1; _qu < _qq.videoTracks.numTracks; _qu++) {
if (_qq.videoTracks[_qu].isMuted()) continue; _qx = _qq.videoTracks[_qu].clips;
for (_qv = 0; _qv < _qx.numItems; _qv++) {
_qy = _qx[_qv]; if (Number(_qy.start.ticks) > _qs || Number(_qy.end.ticks) <= _qs || rtOff(_qy)) continue; if (coEstBase(_qy)) return null;
if (_qt || !rtAdj(_qy) || coEstStyle(_qy) || rtEstRed(_qy) || lumEst(_qy) || poEst(_qy)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qy.name + " " + (_qy.projectItem ? _qy.projectItem.name : ""))) { _qt = _qy; continue; }
for (_qw = 0; _qw < _qy.components.numItems; _qw++) if (_qy.components[_qw].matchName === CO_LUM || /LUT/.test(_qy.components[_qw].matchName)) { _qt = _qy; break; }
}
} return _qt;
}
function coListe(_qz) {
try {
var _r0 = app.project.activeSequence; if (!_r0) return rtJson({ err: "Ouvre une séquence d'abord." });
var _r1 = [], _r2, _r3, _r4 = 0, _r5 = null, _r6 = null;
for (_r2 = 0; _r2 < _r0.videoTracks.numTracks; _r2++) {
var _r7 = _r0.videoTracks[_r2];
for (_r3 = 0; _r3 < _r7.clips.numItems; _r3++) {
var _r8 = _r7.clips[_r3]; if (coEstStyle(_r8)) { _r5 = _r8.name; continue; } if (coEstBase(_r8)) { _r6 = Math.round(_r8.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r8)) continue; if (Number(_r8.end.ticks) > _r4) _r4 = Number(_r8.end.ticks);
if (_r7.isMuted() || _r7.isLocked() || (_qz && !_r8.isSelected())) continue;
_r1.push({ p: _r2, s: String(_r8.start.ticks), e: String(_r8.end.ticks), nom: _r8.name, m: _r8.projectItem.nodeId, perso: coLutDose(_r0, _r2, _r8), fait: coNotre(_r8) ? true : false });
}
}
_r1.sort(function (_r9, _ra) { return Number(_r9.s) - Number(_ra.s) || _r9.p - _ra.p; });
var _r7 = 0; try { _r7 = Number(_r0.getSettings().workingColorSpace.transferCharacteristic); } catch (_rb) {}
return rtJson({ id: _r0.sequenceID, nom: _r0.name, w: Number(_r0.frameSizeHorizontal), h: Number(_r0.frameSizeVertical), hdr: _r7 === 16 || _r7 === 18, pos: String(_r0.getPlayerPosition().ticks), fin: String(_r4), style: _r5, base: _r6, modele: rtModele(_r0) ? true : false, plans: _r1 });
} catch (_rc) { return rtJson({ err: _rc.toString() + " (ligne " + _rc.line + ")" }); }
}
var CO_LU = {};
function coEgal(_rd, _re) { return typeof _rd === "number" && typeof _re === "number" ? Math.abs(_rd - _re) <= 0.00002 * Math.max(1, Math.abs(_re)) : _rd === _re; }
function coNote(_rf, _rg, _rh) {
for (var _ri = 0; _ri < _rg.length; _ri++) {
var _rj = _rf.properties[_rg[_ri][0]], _rk = _rf.matchName + "|" + _rg[_ri][0] + "|" + _rg[_ri][1], _rl; try { _rl = _rj.getValue(); } catch (_rm) { _rl = undefined; }
if (coEgal(_rl, _rg[_ri][1]) || (CO_LU[_rk] !== undefined && coEgal(_rl, CO_LU[_rk]))) continue; _rh.push([_rj, _rg[_ri][1], _rk, _rl]);
}
}
function coEcrisTout(_rn, _ro) {
for (var _rp = 0; _rp < _rn.length; _rp++) {
_rn[_rp][0].setValue(_rn[_rp][1], _ro && _rp === _rn.length - 1 ? true : false);
try { var _rq = _rn[_rp][0].getValue(); if (typeof _rq === "number" && !coEgal(_rq, _rn[_rp][1]) && !coEgal(_rq, _rn[_rp][3]) && Math.abs(_rq - _rn[_rp][1]) <= 0.51) CO_LU[_rn[_rp][2]] = _rq; } catch (_rr) {}
}
return _rn.length;
}
function coEcrit(_rs, _rt, _ru, _rv, _rw) {
var _rx = coNotre(_rs);
if (!_rx) {
var _ry = _rs.components.numItems, _rz = coEffet(["Couleur Lumetri", "Lumetri Color"]), _s0 = coQe(_rt, _ru);
if (!_rz || !_s0) return "ERR:Effet Couleur Lumetri introuvable.";
_s0.addVideoEffect(qe.project.getVideoEffectByName(_rz));
if (_rs.components.numItems !== _ry + 1 || _rs.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rx = _rs.components[2]; _rx.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rs)) return "ERR:Effet non reconnu.";
}
var _s1 = _rw || []; coNote(_rx, _rv, _s1); if (!_rw) coEcrisTout(_s1, false);
return "OK";
}
function coRegles(_s2, _s3) {
try {
var _s4 = app.project.activeSequence, _s5 = [], _s6 = 0, _s7 = "", _s8, _s9, _sa; if (!_s4 || _s4.sequenceID !== _s2) return "ERR:La séquence a changé.";
for (_s8 = 0; _s8 < _s3.length; _s8++) { _s9 = coPlan(_s3[_s8][0], _s3[_s8][1]); _sa = _s9 ? coEcrit(_s9, _s3[_s8][0], _s3[_s8][1], _s3[_s8][2], _s5) : "ERR:Plan introuvable."; if (_sa === "OK") _s6++; else _s7 = _sa; }
coEcrisTout(_s5, true); return _s6 || !_s7 ? "OK:" + _s6 : _s7;
} catch (_sb) { return "ERR:" + _sb.toString(); }
}
function coRegle(_sc, _sd, _se, _sf) {
try { var _sg = app.project.activeSequence; if (!_sg || _sg.sequenceID !== _sc) return "ERR:La séquence a changé."; var _sh = coPlan(_sd, _se); if (!_sh) return "ERR:Plan introuvable."; return coEcrit(_sh, _sd, _se, _sf); } catch (_si) { return "ERR:" + _si.toString(); }
}
function coRendu(_sj, _sk, _sl, _sm, _sn) {
var _so = app.project.activeSequence, _sp = [], _sq = "OK";
try {
if (!_so || _so.sequenceID !== _sj) return "ERR:La séquence a changé."; var _sr = coPlan(_sk, _sl); if (!_sr) return "ERR:Plan introuvable.";
if (_sm) { _sq = coEcrit(_sr, _sk, _sl, _sm); if (_sq !== "OK") return _sq; }
var _ss = coMilieu(_so, _sr), _st = coLutPerso(_so, _sk, _ss), _su = _st ? _st.nodeId : null;
for (var _sv = _sk + 1; _sv < _so.videoTracks.numTracks; _sv++) for (var _sw = 0; _sw < _so.videoTracks[_sv].clips.numItems; _sw++) { var _sx = _so.videoTracks[_sv].clips[_sw]; if (Number(_sx.start.ticks) <= _ss && Number(_sx.end.ticks) > _ss && !rtOff(_sx) && !coEstBase(_sx) && !(_st && _sx.nodeId === _su)) { _sx.disabled = true; _sp.push(_sx); } }
app.enableQE(); _so.setPlayerPosition(String(_ss)); rtPhotoPng(_sn);
} catch (_sz) { _sq = "ERR:" + _sz.toString(); }
for (var _sy = 0; _sy < _sp.length; _sy++) try { _sp[_sy].disabled = false; } catch (_t0) {}
return _sq;
}
function coImage(_t1) {
var _t2 = app.project.activeSequence, _t3 = [], _t4 = "OK", _t5, _t6; if (!_t2) return "ERR:Ouvre une séquence d'abord.";
try {
for (_t5 = 0; _t5 < _t2.videoTracks.numTracks; _t5++) for (_t6 = 0; _t6 < _t2.videoTracks[_t5].clips.numItems; _t6++) { var _t7 = _t2.videoTracks[_t5].clips[_t6]; if (coEstStyle(_t7) && !rtOff(_t7)) { _t7.disabled = true; _t3.push(_t7); } }
lumPhoto(_t1);
} catch (_t8) { _t4 = "ERR:" + _t8.toString(); }
for (_t6 = 0; _t6 < _t3.length; _t6++) try { _t3[_t6].disabled = false; } catch (_t9) {}
return _t4;
}
function coPos() { try { var _ta = app.project.activeSequence; return _ta ? "OK:" + _ta.sequenceID + "|" + _ta.getPlayerPosition().ticks : "NON"; } catch (_tb) { return "NON"; } }
function coVue(_tc) { try { var _td = app.project.activeSequence; if (!_td) return "NON"; app.enableQE(); lumPhoto(_tc); var _te = coTrouveStyle(_td), _tf = Number(_td.getPlayerPosition().ticks); return "OK:" + (_te && !rtOff(_te.c) && !_td.videoTracks[_te.p].isMuted() && Number(_te.c.start.ticks) <= _tf && Number(_te.c.end.ticks) > _tf ? 1 : 0); } catch (_tg) { return "ERR:" + _tg.toString(); } }
function coVa(_th) { try { app.project.activeSequence.setPlayerPosition(String(_th)); return "OK"; } catch (_ti) { return "ERR:" + _ti.toString(); } }
function coEnleve(_tj, _tk, _tl) {
try {
var _tm = app.project.activeSequence, _tn = 0, _to = 0, _tp, _tq, _tr; if (!_tm) return "ERR:Ouvre une séquence d'abord.";
for (_tp = 0; _tp < _tm.videoTracks.numTracks; _tp++) for (_tq = 0; _tq < _tm.videoTracks[_tp].clips.numItems; _tq++) {
var _ts = _tm.videoTracks[_tp].clips[_tq], _tt; if (rtAdj(_ts) || (_tl ? _tp !== _tk || String(_ts.start.ticks) !== String(_tl) : _tj && !_ts.isSelected())) continue; _tt = coNotre(_ts); if (!_tt) continue;
var _tu = -1; for (_tr = 0; _tr < _ts.components.numItems; _tr++) if (_ts.components[_tr].matchName === CO_LUM) { _tu++; var _tv = _ts.components[_tr]; if (Math.abs(Number(_tv.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _tw = coQe(_tp, _ts.start.ticks), _tx = -1, _ty = _ts.components.numItems;
for (_tr = 0; _tw && _tr < _tw.numComponents; _tr++) { var _tz = _tw.getComponentAt(_tr); if (_tz && /Lumetri/.test(String(_tz.name))) { _tx++; if (_tx === _tu) { try { _tz.remove(); } catch (_u1) {} break; } } }
if (_ts.components.numItems < _ty && !coNotre(_ts)) { _tn++; continue; }
_tt = coNotre(_ts); if (_tt) { var _u0 = [14, 15, 19, 20, 21, 22, 24]; for (_tr = 0; _tr < _u0.length; _tr++) _tt.properties[_u0[_tr]].setValue(0, false); _to++; }
}
return "OK:" + _tn + "/" + _to;
} catch (_u2) { return "ERR:" + _u2.toString() + " (ligne " + _u2.line + ")"; }
}
function coVoir(_u3) {
try { var _u4 = app.project.activeSequence, _u5 = 0; for (var _u6 = 0; _u6 < _u4.videoTracks.numTracks; _u6++) for (var _u7 = 0; _u7 < _u4.videoTracks[_u6].clips.numItems; _u7++) { var _u8 = _u4.videoTracks[_u6].clips[_u7]; if (coEstStyle(_u8)) { _u8.disabled = !_u3; _u5++; } } return "OK:" + _u5; } catch (_u9) { return "ERR:" + _u9.toString(); }
}
function coLutCherche() { try { var _ua = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _ub, _uc; for (_ub = 0; _ub < _ua.length; _ub++) { var _ud = new Folder(_ua[_ub]).getFiles("*.cube"), _ue = null; for (_uc = 0; _ud && _uc < _ud.length; _uc++) if (!/^\._/.test(_ud[_uc].name) && /v-?709/i.test(decodeURI(_ud[_uc].name)) && !_ue) _ue = _ud[_uc]; if (_ue) return "OK:" + _ue.fsName; } return "OK:"; } catch (_uf) { return "OK:"; } }
function coBaseModele(_ug) { var _uh = rtDossier(false); if (!_uh) return null; for (var _ui = 0; _ui < _uh.children.numItems; _ui++) if (_uh.children[_ui].name === _ug) return _uh.children[_ui]; return null; }
function coBasePret(_uj) { return coBaseModele(_uj) ? "OK:1" : "OK:0"; }
function coBaseImport(_uk, _ul) {
var _um = app.project.activeSequence.sequenceID;
try {
var _un = rtDossier(true); app.project.importFiles([_uk], true, _un, false);
function _uo(_ur) { for (var _us = _ur.children.numItems - 1; _us >= 0; _us--) { var _ut = _ur.children[_us]; if (_ut.type === 2) _uo(_ut); else if (_ut.isSequence() && _ut.name === "RED_TMP") { for (var _uu = app.project.sequences.numSequences - 1; _uu >= 0; _uu--) if (app.project.sequences[_uu].projectItem.nodeId === _ut.nodeId) { app.project.deleteSequence(app.project.sequences[_uu]); break; } } else if (_ut.name === _ul && _ur !== _un) _ut.moveBin(_un); } }
_uo(_un); var _up = app.project.rootItem; for (var _uq = _up.children.numItems - 1; _uq >= 0; _uq--) if (_up.children[_uq].name === _ul) _up.children[_uq].moveBin(_un);
rtRetour(_um); return coBaseModele(_ul) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_uv) { rtRetour(_um); return "ERR:" + _uv.toString() + " (ligne " + _uv.line + ")"; }
}
function coTrouveBase(_uw) { for (var _ux = 0; _ux < _uw.videoTracks.numTracks; _ux++) for (var _uy = 0; _uy < _uw.videoTracks[_ux].clips.numItems; _uy++) if (coEstBase(_uw.videoTracks[_ux].clips[_uy])) return { c: _uw.videoTracks[_ux].clips[_uy], p: _ux }; return null; }
function coBase(_uz) {
var _v0 = null;
try {
var _v1 = app.project.activeSequence, _v2, _v3, _v4; if (!_v1 || _v1.sequenceID !== _uz.id) return "ERR:La séquence a changé."; var _v5 = coTrouveBase(_v1), _v6 = _v5 ? _v5.c : null, _v7 = Number(_v1.timebase), _v8 = Number(_uz.fin), _v9 = _v5 ? _v5.p : -1;
if (_uz.nom && (!_v6 || _v6.projectItem.name !== _uz.nom)) {
var _va = coBaseModele(_uz.nom), _vb = -1; if (!_va) return "ERR:Calque 709 absent."; if (!(_v8 > 0)) return "ERR:La séquence est vide.";
if (_v6) { _v6.remove(false, false); _v6 = null; }
else {
for (_v3 = 0; _v3 < _v1.videoTracks.numTracks; _v3++) for (_v2 = 0; _v2 < _v1.videoTracks[_v3].clips.numItems; _v2++) { _v4 = _v1.videoTracks[_v3].clips[_v2]; if (coFilme(_v4) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_v4.projectItem.getMediaPath())) _vb = _v3; }
if (_vb < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v9 = _vb + 1;
if (_v9 >= _v1.videoTracks.numTracks || _v1.videoTracks[_v9].clips.numItems || _v1.videoTracks[_v9].isLocked() || _v1.videoTracks[_v9].isMuted()) { var _vc = _v1.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v9, 0); if (_v1.videoTracks.numTracks <= _vc || _v1.videoTracks[_v9].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_va.setInPoint(0, 4); _va.setOutPoint(_v8 / RT_TICKS, 4); _v1.videoTracks[_v9].overwriteClip(_va, rtT(0)); for (_v2 = 0; _v2 < _v1.videoTracks[_v9].clips.numItems; _v2++) if (_v1.videoTracks[_v9].clips[_v2].projectItem.name === _uz.nom) _v6 = _v1.videoTracks[_v9].clips[_v2]; if (!_v6) return "ERR:Calque non posé."; _v0 = _v6; _v6.name = CO_BASE + " " + _uz.lut;
}
if (!_v6) return "ERR:Pose d'abord la base 709."; if (_v8 > 0 && Math.abs(Number(_v6.end.ticks) - _v8) > _v7 / 2) _v6.end = rtT(_v8);
var _vd = []; coNote(_v6.components[0], [[0, _uz.dose]], _vd); coEcrisTout(_vd, true); if (rtOff(_v6)) _v6.disabled = false; return "OK:" + (_v0 ? 1 : 0);
} catch (_ve) { try { if (_v0) _v0.remove(false, false); } catch (_vf) {} return "ERR:" + _ve.toString() + " (ligne " + _ve.line + ")"; }
}
function coBaseEnleve() { try { var _vg = app.project.activeSequence, _vh = 0, _vi; while (_vh < 5000 && (_vi = coTrouveBase(_vg))) { _vi.c.remove(false, false); _vh++; } return "OK:" + _vh; } catch (_vj) { return "ERR:" + _vj.toString(); } }
function coTrouveStyle(_vk) { for (var _vl = _vk.videoTracks.numTracks - 1; _vl >= 0; _vl--) for (var _vm = 0; _vm < _vk.videoTracks[_vl].clips.numItems; _vm++) if (coEstStyle(_vk.videoTracks[_vl].clips[_vm])) return { c: _vk.videoTracks[_vl].clips[_vm], p: _vl }; return null; }
function coStyleEnleve() { try { var _vn = app.project.activeSequence, _vo = 0, _vp; while (_vo < 5000 && (_vp = coTrouveStyle(_vn))) { _vp.c.remove(false, false); _vo++; } return "OK:" + _vo; } catch (_vq) { return "ERR:" + _vq.toString(); } }
function coTrouveFx(_vr, _vs) {
for (var _vt = 0; _vt < _vr.components.numItems; _vt++) { var _vu = _vr.components[_vt]; if (_vu.matchName !== _vs.m) continue; if (!_vs.sel) return { k: _vu, i: _vt }; var _vv = Number(_vu.properties[_vs.sel[0]].getValue()); if (_vs.sel.length > 2 ? _vv >= _vs.sel[2] && _vv < _vs.sel[3] : Math.abs(_vv - _vs.sel[1]) < 1) return { k: _vu, i: _vt }; }
return null;
}
function coPoseFx(_vw, _vx, _vy) {
var _vz = _vw.components.numItems, _w0 = coQe(_vx, _vw.start.ticks); if (!_w0) return null; _w0.addVideoEffect(qe.project.getVideoEffectByName(_vy)); return _vw.components.numItems === _vz + 1 ? _vw.components[2] : null;
}
function coNoteFx(_w1, _w2, _w3) {
var _w4, _w5 = []; for (_w4 = 0; _w4 < _w2.v.length; _w4++) if (_w2.on || _w2.v[_w4][1] === 0) _w5.push(_w2.v[_w4]); coNote(_w1, _w5, _w3); if (!_w2.coul || !_w2.on) return;
var _w6 = _w1.properties[_w2.coul[0]], _w7 = _w1.matchName + "|coul|" + _w2.coul.join(), _w8 = null; try { _w8 = String(_w6.getColorValue()); } catch (_w9) {}
if (_w8 !== null && (_w8 === "255," + _w2.coul.slice(1).join() || _w8 === CO_LU[_w7])) return; _w6.setColorValue(255, _w2.coul[1], _w2.coul[2], _w2.coul[3], false); try { CO_LU[_w7] = String(_w6.getColorValue()); } catch (_wa) {}
}
function coStyle(_wb) {
var _wc = null, _wd = null;
try {
var _we = app.project.activeSequence, _wf, _wg, _wh, _wi; if (!_we || _we.sequenceID !== _wb.id) return "ERR:La séquence a changé.";
_wf = Number(_we.timebase); var _wj = coTrouveStyle(_we), _wk = _wj ? _wj.c : null, _wl = _wb.fx || [], _wm = _wj ? _wj.p : -1, _wn = 0, _wo = Number(_wb.fin), _wp = [], _wq, _wr;
if (_wk) {
var _ws = 1e9, _wt = false;
for (_wg = 0; _wg < _wl.length; _wg++) { _wr = coTrouveFx(_wk, _wl[_wg]); if (_wr) { if (_wr.i > _ws) _wt = true; _ws = _wr.i; } }
for (_wg = 0; _wg < _wl.length; _wg++) if (_wl[_wg].on && !coTrouveFx(_wk, _wl[_wg])) { if (_wl[_wg].avant) _wt = true; for (_wh = _wg + 1; _wh < _wl.length; _wh++) if (coTrouveFx(_wk, _wl[_wh])) _wt = true; }
if (_wt) { _wd = { d: Number(_wk.start.ticks), f: Number(_wk.end.ticks) }; if (_we.videoTracks[_wm].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _wu = _wk && _wk.projectItem ? String(_wk.projectItem.name) : ""; if (_wk && !_wd && (_wb.modele ? _wu !== _wb.modele : _wu.indexOf(CO_TABLE) === 0)) { _wd = { d: Number(_wk.start.ticks), f: Number(_wk.end.ticks) }; if (_we.videoTracks[_wm].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_wb.vite && (!_wk || _wd)) return "ERR:relire";
if (!_wk || _wd) {
var _wv = _wb.modele ? coBaseModele(_wb.modele) : rtModele(_we), _ww = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _wx = -1;
if (!_wv) return "ERR:Calque modèle absent."; if (!_ww[0] || !_ww[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wo > 0)) return "ERR:La séquence est vide.";
if (_wd) { _wn = _wd.d; _wo = _wd.f; _wk.remove(false, false); }
else {
for (_wi = 0; _wi < _we.videoTracks.numTracks; _wi++) if (_we.videoTracks[_wi].clips.numItems) _wx = _wi;
for (_wi = _wx + 1; _wi < _we.videoTracks.numTracks && _wm < 0; _wi++) if (!_we.videoTracks[_wi].isLocked() && !_we.videoTracks[_wi].isMuted()) _wm = _wi;
if (_wm < 0) { var _wy = _we.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _wy, 0); if (_we.videoTracks.numTracks <= _wy) return "ERR:Ajoute une piste vidéo en haut."; _wm = _wy; }
}
_wv.setInPoint(0, 4); _wv.setOutPoint((_wo - _wn) / RT_TICKS, 4); _we.videoTracks[_wm].overwriteClip(_wv, rtT(_wn)); _wk = null;
for (_wg = 0; _wg < _we.videoTracks[_wm].clips.numItems; _wg++) if (Math.abs(Number(_we.videoTracks[_wm].clips[_wg].start.ticks) - _wn) < _wf / 2) _wk = _we.videoTracks[_wm].clips[_wg];
if (!_wk) return "ERR:Calque non posé."; _wc = _wk;
if (Math.abs(Number(_wk.end.ticks) - _wo) > _wf / 2) _wk.end = rtT(_wo);
_wk.name = CO_NOM;
for (_wg = 0; _wg < _wl.length; _wg++) if (_wl[_wg].avant && _wl[_wg].on) { _wq = coEffet(_wl[_wg].noms); if (_wq) coPoseFx(_wk, _wm, _wq); }
if (!coPoseFx(_wk, _wm, _ww[0]) || !coPoseFx(_wk, _wm, _ww[1])) { _wk.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wg = 0; _wg < _wl.length; _wg++) if (_wl[_wg].on && !coTrouveFx(_wk, _wl[_wg])) {
_wq = coEffet(_wl[_wg].noms); _wh = _wq ? coPoseFx(_wk, _wm, _wq) : null; if (!_wh) { _wp.push(_wl[_wg].k); continue; } if (_wl[_wg].sel) _wh.properties[_wl[_wg].sel[0]].setValue(_wl[_wg].sel[1], false);
}
var _wz = null, _x0 = null, _x1 = []; for (_wh = 0; _wh < _wk.components.numItems; _wh++) { if (_wk.components[_wh].matchName === CO_CDL) _wz = _wk.components[_wh]; if (_wk.components[_wh].matchName === CO_LUM) _x0 = _wk.components[_wh]; }
if (!_wz || !_x0) { if (_wc) _wc.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wg = 0; _wg < _wb.cdl.length; _wg++) coNote(_wz, [[_wg, _wb.cdl[_wg]]], _x1);
coNote(_x0, _wb.lum, _x1);
for (_wg = 0; _wg < _wl.length; _wg++) if (_wr = coTrouveFx(_wk, _wl[_wg])) coNoteFx(_wr.k, _wl[_wg], _x1);
coNote(_wk.components[0], [[0, _wb.force]], _x1); coEcrisTout(_x1, true); if (_wb.vite !== 2 && _wk.name !== _wb.nom) _wk.name = _wb.nom;  if (rtOff(_wk)) _wk.disabled = false;
return "OK:" + Math.round(Number(_wk.end.ticks) / _wf) + "/" + Math.round(Number(_wb.fin) / _wf) + "/" + _wp.join(",");
} catch (_x2) { try { if (_wc) _wc.remove(false, false); } catch (_x3) {} return "ERR:" + _x2.toString() + " (ligne " + _x2.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_x4) {
var _x5 = app.project.rootItem, _x6 = null, _x7, _x8 = new File(_x4).fsName; for (_x7 = 0; _x7 < _x5.children.numItems; _x7++) if (_x5.children[_x7].name === "RED SFX" && _x5.children[_x7].type === 2) _x6 = _x5.children[_x7];
if (!_x6) _x6 = _x5.createBin("RED SFX");
function _x9() { for (var _xb = _x6.children.numItems - 1; _xb >= 0; _xb--) try { if (rtMeme(_x6.children[_xb].getMediaPath(), _x8)) return _x6.children[_xb]; } catch (_xc) {} return null; }
var _xa = _x9(); if (_xa) return _xa; if (!new File(_x4).exists) return null; app.project.importFiles([_x8], true, _x6, false); return _x9();
}
function sfxTrouve(_xd, _xe, _xf) { if (_xe >= _xd.audioTracks.numTracks) return null; var _xg = _xd.audioTracks[_xe].clips; for (var _xh = 0; _xh < _xg.numItems; _xh++) if (String(_xg[_xh].start.ticks) === String(_xf) && _xg[_xh].name.indexOf(SFX_NOM) === 0) return _xg[_xh]; return null; }
function sfxPose(_xi) {
var _xj = null;
try {
var _xk = app.project.activeSequence, _xl, _xm; if (!_xk) return "ERR:Ouvre une séquence d'abord."; if (_xi.seq && _xi.seq !== _xk.sequenceID) return "ERR:La séquence a changé.";
var _xn = sfxItem(_xi.f); if (!_xn) return "ERR:Son introuvable : " + _xi.nom;
var _xo = Number(_xk.timebase), _xp = RT_TICKS, _xq = Number(_xi.cible), _xr = _xq - _xi.pic / _xi.v * _xp, _xs = 0; if (_xr < 0) { _xs = -_xr / _xp * _xi.v; _xr = 0; }
_xr = Math.round(_xr / _xo) * _xo; var _xt = _xr + (_xi.fin - _xs) / _xi.v * _xp, _xu = _xo * 4, _xv = _xr + (_xi.duree - _xs) * _xp; if (_xt - _xr < _xo * 2) return "ERR:Son trop court à cet endroit.";
var _xw = _xi.ancien ? sfxTrouve(_xk, _xi.ancien.piste, _xi.ancien.start) : null, _xx = _xw ? _xi.ancien.piste : -1; if (_xi.ancien && !_xw) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xw) _xw.remove(false, false);
function _xy(_y8) { var _y9 = _xk.audioTracks[_y8]; try { if (_y9.isLocked() || _y9.isMuted()) return false; } catch (_yb) {} for (var _ya = 0; _ya < _y9.clips.numItems; _ya++) if (Number(_y9.clips[_ya].start.ticks) < Math.max(_xt, _xv) + _xu && Number(_y9.clips[_ya].end.ticks) > _xr - _xu) return false; return true; }
var _xz = _xx >= 0 && _xy(_xx) ? _xx : -1; for (_xm = 1; _xm < _xk.audioTracks.numTracks && _xz < 0; _xm++) if (_xy(_xm)) _xz = _xm;
app.enableQE(); if (_xz < 0) { var _y0 = _xk.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _y0); if (_xk.audioTracks.numTracks <= _y0) return "ERR:Ajoute une piste audio libre."; _xz = _y0; }
_xn.setInPoint(_xs, 4); _xn.setOutPoint(_xi.duree, 4); var _y1 = _xk.audioTracks[_xz]; _y1.overwriteClip(_xn, rtT(_xr));
for (_xl = 0; _xl < _y1.clips.numItems; _xl++) if (Math.abs(Number(_y1.clips[_xl].start.ticks) - _xr) < _xo / 2) _xj = _y1.clips[_xl]; if (!_xj) return "ERR:Son non posé.";
_xj.name = SFX_NOM + _xi.nom; var _y2 = 1;
if (Math.abs(_xi.v - 1) > 0.004) {
var _y3 = qe.project.getActiveSequence().getAudioTrackAt(_xz), _y4 = null; for (_xl = 0; _xl < _y3.numItems; _xl++) { var _y5 = _y3.getItemAt(_xl); if (_y5 && _y5.type === "Clip" && String(_y5.start.ticks) === String(_xj.start.ticks)) _y4 = _y5; }
if (_y4) _y4.setSpeed(_xi.v, "", false, _xi.ton === true, false);
for (_xl = 0; _xl < _y1.clips.numItems; _xl++) if (Math.abs(Number(_y1.clips[_xl].start.ticks) - _xr) < _xo / 2) _xj = _y1.clips[_xl];
_y2 = Number(_xj.getSpeed()) || 1; if (Math.abs(_y2 - 1) < 0.004 && _y4) _y2 = _xi.v;
}
_xj.end = rtT(Number(_xj.start.ticks) + Math.max(_xo, Math.round((_xi.fin - _xs) / _y2 * _xp / _xo) * _xo));
var _y6 = _xq - (Number(_xj.start.ticks) + (_xi.pic - _xs) / _y2 * _xp); if (!_xs && Math.abs(_y6) > _xo / 2 && Math.abs(_y6) < _xu) { var _y7 = new Time(); _y7.ticks = String(Math.round(_y6 / _xo) * _xo); _xj.move(_y7); }
_xj.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xi.db) - 15) / 20), true);
return "OK:" + _xz + "/" + _xj.start.ticks + "/" + Math.round((Number(_xj.start.ticks) + (_xi.pic - _xs) / _y2 * _xp - _xq) / _xp * 1000) + "/" + Math.round(_y2 * 100);
} catch (_yc) { try { if (_xj) _xj.remove(false, false); } catch (_yd) {} return "ERR:" + _yc.toString() + " (ligne " + _yc.line + ")"; }
}
function sfxEnleve(_ye) {
try {
var _yf = app.project.activeSequence, _yg = 0, _yh, _yi, _yj; if (!_yf) return "ERR:Ouvre une séquence d'abord.";
if (_ye) { for (_yh = 0; _yh < _ye.length; _yh++) { _yj = sfxTrouve(_yf, _ye[_yh][0], _ye[_yh][1]); if (_yj) { _yj.remove(false, false); _yg++; } } return "OK:" + _yg; }
var _yk = Number(_yf.getPlayerPosition().ticks); for (_yi = _yf.audioTracks.numTracks - 1; _yi >= 0 && !_yg; _yi--) for (_yh = 0; _yh < _yf.audioTracks[_yi].clips.numItems; _yh++) { _yj = _yf.audioTracks[_yi].clips[_yh]; if (_yj.name.indexOf(SFX_NOM) === 0 && Number(_yj.start.ticks) <= _yk && Number(_yj.end.ticks) > _yk) { _yj.remove(false, false); _yg++; break; } }
return "OK:" + _yg;
} catch (_yl) { return "ERR:" + _yl.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_ym) { return _ym.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yn, _yo) {
for (var _yp = _yn.videoTracks.numTracks - 1; _yp >= 0; _yp--) { var _yq = _yn.videoTracks[_yp]; if (_yq.isMuted()) continue; for (var _yr = 0; _yr < _yq.clips.numItems; _yr++) { var _ys = _yq.clips[_yr]; if (Number(_ys.start.ticks) <= _yo && Number(_ys.end.ticks) > _yo && !lumEst(_ys) && coFilme(_ys)) return { c: _ys, p: _yp }; } }
return null;
}
function lumFiche(_yt, _yu, _yv) { return { p: _yv, s: String(_yu.start.ticks), e: String(_yu.end.ticks), nom: _yu.name }; }
function rtChoisi(_yw, _yx) { try { var _yy = _yw.getSelection(), _yz; if (!_yy) return true; for (_yz = 0; _yz < _yy.length; _yz++) if (_yy[_yz] && _yx(_yy[_yz])) return true; return false; } catch (_z0) { return true; } }
function lumPlan(_z1) {
try {
var _z2 = app.project.activeSequence; if (!_z2) return rtJson({ err: "Ouvre une séquence d'abord." });
var _z3 = Number(_z2.getPlayerPosition().ticks), _z4 = [], _z5, _z6, _z7, _z8 = null, _z9 = 0, _za = null, _zb = "", _zc = _z2.videoTracks, _zd = _zc.numTracks, _ze, _zf, _zg, _zh = _z1 || rtChoisi(_z2, lumEst);
for (_z5 = 0; _z5 < _zd; _z5++) {
_ze = _zc[_z5].clips; _zf = _ze.numItems; if (!_zf) continue; _zg = _zc[_z5].isMuted();
for (_z6 = 0; _z6 < _zf; _z6++) {
_z7 = _ze[_z6];
if (_zh && _z7.isSelected()) { if (lumEst(_z7)) { _z9++; _z8 = { piste: _z5, start: String(_z7.start.ticks), nom: _z7.name }; } else if (_z1 && coFilme(_z7)) _z4.push(lumFiche(_z2, _z7, _z5)); }
if (_z1 || Number(_z7.start.ticks) > _z3 || Number(_z7.end.ticks) <= _z3) continue;
if (lumEst(_z7)) { if (!rtOff(_z7)) _zb += "L"; continue; } if (poEst(_z7)) { if (!rtOff(_z7)) _zb += "P"; continue; }
if (!_zg && !(_za && _za.p === _z5) && coFilme(_z7)) _za = { c: _z7, p: _z5 };
}
}
if (_za) _z4.push(lumFiche(_z2, _za.c, _za.p));
var _zi = ""; try { _zi = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zk) {}
var _zj = 0; try { _zj = Number(_z2.getSettings().workingColorSpace.transferCharacteristic); } catch (_zl) {}
return rtJson({ id: _z2.sequenceID, w: Number(_z2.frameSizeHorizontal), h: Number(_z2.frameSizeVertical), im: Number(_z2.timebase), fps: RT_TICKS / Number(_z2.timebase), pos: String(_z3), dossier: _zi, hdr: _zj === 16 || _zj === 18, lum: _z9 === 1 ? _z8 : null, ici: _z1 ? null : _zb, plans: _z4 });
} catch (_zm) { return rtJson({ err: _zm.toString() + " (ligne " + _zm.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zn, _zo) {
var _zp = app.project.activeSequence; if (rtSuite(_zp, Number(_zp.getPlayerPosition().ticks), 1, [_zn], "jpg", !_zo)) return;
if (lumJpg) { try {
var _zq = new File(_zn).fsName, _zr = new File(_zq + ".jpg"), _zs, _zt = new File(_zq), _zu = qe.project.getActiveSequence(); if (_zr.exists) _zr.remove(); _zu.exportFrameJPEG(_zu.CTI.timecode, _zq);
for (_zs = 0; _zs < 8; _zs++) { if (_zr.exists && _zr.length > 0) return; if (_zt.exists && _zt.length > 0 && _zt.rename(decodeURI(_zr.name))) return; $.sleep(40); }
} catch (_zv) {} lumJpg = false; }
rtPhotoPng(_zn);
}
function lumVue(_zw) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zw); return "OK"; } catch (_zx) { return "ERR:" + _zx.toString(); } }
function lumPhotos(_zy, _zz, _100, _101, _102) {
var _103 = app.project.activeSequence, _104 = [], _105 = "OK", _106, _107 = null, _108, _109, _10a;
try {
if (!_103 || _103.sequenceID !== _zy) return "ERR:La séquence a changé."; var _10b = coPlan(_zz, _100); if (!_10b) return "ERR:Le plan a bougé, recommence.";
var _10c = Number(_103.timebase), _10d = Number(_10b.start.ticks), _10e = _10d + _101[0] * _10c, _10f = _10d + (_101[_101.length - 1] + 1) * _10c; _107 = _103.getPlayerPosition().ticks;
for (_108 = _zz + 1; _108 < _103.videoTracks.numTracks; _108++) for (_109 = 0; _109 < _103.videoTracks[_108].clips.numItems; _109++) { _106 = _103.videoTracks[_108].clips[_109]; if (Number(_106.start.ticks) < _10f && Number(_106.end.ticks) > _10e && !rtOff(_106) && !coEstBase(_106)) { _106.disabled = true; _104.push(_106); } }
app.enableQE(); var _10g = _101[_101.length - 1] - _101[0] + 1, _10h = []; for (_109 = 0; _109 < _10g; _109++) _10h.push(null); for (_109 = 0; _109 < _101.length; _109++) _10h[_101[_109] - _101[0]] = _102 + _101[_109];
if (_10g > 3 * _101.length || !rtSuite(_103, _10e, _10g, _10h, "jpg", true)) for (_109 = 0; _109 < _101.length; _109++) { _103.setPlayerPosition(String(_10d + _101[_109] * _10c)); lumPhoto(_102 + _101[_109]); }
} catch (_10i) { _105 = "ERR:" + _10i.toString(); }
for (_10a = 0; _10a < _104.length; _10a++) try { _104[_10a].disabled = false; } catch (_10j) {}
if (_107 !== null) try { _103.setPlayerPosition(String(_107)); } catch (_10k) {}
return _105;
}
function lumItem(_10l) {
var _10m = app.project.rootItem, _10n = null, _10o, _10p = new File(_10l).fsName; for (_10o = 0; _10o < _10m.children.numItems; _10o++) if (_10m.children[_10o].name === "RED LUMIÈRES" && _10m.children[_10o].type === 2) _10n = _10m.children[_10o];
if (!_10n) _10n = _10m.createBin("RED LUMIÈRES");
function _10q() { for (var _10s = _10n.children.numItems - 1; _10s >= 0; _10s--) try { if (rtMeme(_10n.children[_10s].getMediaPath(), _10p)) return _10n.children[_10s]; } catch (_10t) {} return null; }
var _10r = _10q(); if (_10r) return _10r; if (!new File(_10l).exists) return null; app.project.importFiles([_10p], true, _10n, false); return _10q();
}
function lumTrouve(_10u, _10v) { if (!_10v || _10v.piste >= _10u.videoTracks.numTracks) return null; var _10w = _10u.videoTracks[_10v.piste].clips; for (var _10x = 0; _10x < _10w.numItems; _10x++) if (String(_10w[_10x].start.ticks) === String(_10v.start) && lumEst(_10w[_10x])) return _10w[_10x]; return null; }
function lumGlow(_10y, _10z, _110, _111) {
var _112 = app.project.activeSequence, _113, _114, _115, _116 = Number(_10z), _117 = Number(_110), _118, _119; for (_113 = _10y + 1; _113 < _112.videoTracks.numTracks; _113++) { _115 = _112.videoTracks[_113].clips; var _11a = false; for (_114 = 0; _114 < _115.numItems; _114++) { _118 = _115[_114]; _119 = Math.min(_117, Number(_118.end.ticks)) - Math.max(_116, Number(_118.start.ticks)); if (_119 <= 0) continue; if (_118.name === LUM_NOM + _111 && _119 > (_117 - _116) / 2 && _119 > (Number(_118.end.ticks) - Number(_118.start.ticks)) / 2) return "OK:" + rtJson({ piste: _113, start: String(_118.start.ticks) }); if (!lumEst(_118) && coFilme(_118) && Math.abs(Number(_118.start.ticks) - _116) < Number(_112.timebase)) _11a = true; } if (_11a) break; } return "OK:null";
}
function lumLa(_11b) { return lumTrouve(app.project.activeSequence, _11b) ? "OK:1" : "OK:0"; }
function lumPose(_11c) {
var _11d = null;
try {
var _11e = app.project.activeSequence, _11f, _11g, _11h; if (!_11e || _11e.sequenceID !== _11c.id) return "ERR:La séquence a changé."; var _11i = coPlan(_11c.p, _11c.s); if (!_11i) return "ERR:Le plan a bougé, recommence.";
var _11j = _11c.suite ? poItem(_11c.f, true, RT_TICKS / Number(_11e.timebase)) : lumItem(_11c.f); if (!_11j) return "ERR:Image de lumière introuvable.";
var _11k = Number(_11e.timebase), _11l = Number(_11i.start.ticks), _11m = Number(_11i.end.ticks), _11n = lumTrouve(_11e, _11c.ancien), _11o = _11n ? _11c.ancien.piste : -1; if (_11n) _11n.remove(false, false);
_11j.setInPoint(0, 4); _11j.setOutPoint((_11m - _11l - _11k / 4) / RT_TICKS, 4); var _11p = _11m;
function _11q(_11z) { var _120 = _11e.videoTracks[_11z]; if (_120.isLocked() || _120.isMuted()) return false; for (var _121 = 0; _121 < _120.clips.numItems; _121++) if (Number(_120.clips[_121].start.ticks) < Math.max(_11m, _11p) - _11k / 2 && Number(_120.clips[_121].end.ticks) > _11l + _11k / 2) return false; return true; }
var _11r = _11o > _11c.p && _11q(_11o) ? _11o : -1; for (_11g = _11c.p + 1; _11g < _11e.videoTracks.numTracks && _11r < 0; _11g++) if (_11q(_11g)) _11r = _11g;
if (_11r < 0) { app.enableQE(); var _11s = _11e.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11s, 0); if (_11e.videoTracks.numTracks <= _11s) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11r = _11s; }
var _11t = _11e.videoTracks[_11r]; _11t.overwriteClip(_11j, rtT(_11l)); for (_11h = 0; _11h < _11t.clips.numItems; _11h++) if (Math.abs(Number(_11t.clips[_11h].start.ticks) - _11l) < _11k / 2) _11d = _11t.clips[_11h]; if (!_11d) return "ERR:Lumière non posée.";
_11d.end = rtT(_11m); if (Math.abs(Number(_11d.end.ticks) - _11m) > _11k) { _11d.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_11d.name = LUM_NOM + _11c.nom; var _11u = _11d.components[0], _11v = _11d.components[1], _11w = Number(_11d.inPoint.ticks);
_11u.properties[1].setValue(22, false); _11v.properties[1].setValue(_11c.ech, false); _11v.properties[4].setValue(_11c.rot, false);
function _11x(_122, _123, _124) { if (_123.length === 1) { _122.setValue(_124(_123[0]), false); return; } _122.setTimeVarying(true); for (var _125 = 0; _125 < _123.length; _125++) { var _126 = new Time(); _126.ticks = String(Math.round(_11w + _123[_125][0] * _11k)); _122.addKey(_126); _122.setValueAtKey(_126, _124(_123[_125]), _125 === _123.length - 1); } }
_11x(_11u.properties[0], _11c.V, function (_127) { return _127[1]; }); _11x(_11v.properties[0], _11c.P, function (_128) { return [_128[1], _128[2]]; });
try { var _11y = _11e.getSelection(); for (_11f = 0; _11y && _11f < _11y.length; _11f++) _11y[_11f].setSelected(false, false); _11d.setSelected(false, true); } catch (_129) {}
return "OK:" + _11r + "/" + _11d.start.ticks;
} catch (_12a) { try { if (_11d) _11d.remove(false, false); } catch (_12b) {} return "ERR:" + _12a.toString() + " (ligne " + _12a.line + ")"; }
}
function lumEnleve() {
try {
var _12c = app.project.activeSequence, _12d = 0, _12e, _12f, _12g; if (!_12c) return "ERR:Ouvre une séquence d'abord."; var _12h = Number(_12c.getPlayerPosition().ticks);
for (_12e = _12c.videoTracks.numTracks - 1; _12e >= 0; _12e--) for (_12f = _12c.videoTracks[_12e].clips.numItems - 1; _12f >= 0; _12f--) { _12g = _12c.videoTracks[_12e].clips[_12f]; if (lumEst(_12g) && _12g.isSelected()) { _12g.remove(false, false); _12d++; } }
for (_12e = _12c.videoTracks.numTracks - 1; _12e >= 0 && !_12d; _12e--) for (_12f = 0; _12f < _12c.videoTracks[_12e].clips.numItems; _12f++) { _12g = _12c.videoTracks[_12e].clips[_12f]; if (lumEst(_12g) && Number(_12g.start.ticks) <= _12h && Number(_12g.end.ticks) > _12h) { _12g.remove(false, false); _12d++; break; } }
return "OK:" + _12d;
} catch (_12i) { return "ERR:" + _12i.toString(); }
}
function cbCouleur(_12j) { try { var _12k = _12j.getColorValue(); return !!_12k && _12k.length === 4; } catch (_12l) { return false; } }
function cbPlan(_12m, _12n, _12o) {
var _12p = { p: _12n, s: String(_12m.start.ticks), nom: _12m.name, P: [] }, _12q, _12r, _12s, _12t, _12u, _12v, _12w, _12x = 1, _12y = false; try { _12x = Math.abs(_12m.getSpeed()) || 1; _12y = !!_12m.isSpeedReversed(); } catch (_12z) {}
try { _12p.inv = _12y || Math.abs(Number(_12m.outPoint.ticks) - Number(_12m.inPoint.ticks) - Number(_12m.end.ticks) + Number(_12m.start.ticks)) > RT_TICKS / 10; } catch (_130) {}
_12p.a = Math.round(_12x * Number(_12m.inPoint.ticks)); _12p.z = _12p.a + Math.round(_12x * (Number(_12m.end.ticks) - Number(_12m.start.ticks)));
_12p.v = _12x; _12p.tete = String(Math.round(_12x * (Number(_12m.inPoint.ticks) + (_12y ? Number(_12m.end.ticks) - _12o : _12o - Number(_12m.start.ticks)))));
for (_12q = 0; _12q < _12m.components.numItems; _12q++) for (_12r = 0; _12r < _12m.components[_12q].properties.numItems; _12r++) {
_12u = _12m.components[_12q].properties[_12r]; try { if (!_12u.isTimeVarying()) continue; _12t = _12u.getKeys(); if (!_12t || _12t.length < 2) continue; if (cbCouleur(_12u)) continue; _12w = []; for (_12s = 0; _12s < _12t.length && _12w; _12s++) { _12v = _12u.getValueAtKey(_12t[_12s]); if (typeof _12v === "number") _12w.push([String(_12t[_12s].ticks), _12v]); else if (_12v && _12v.length === 2 && typeof _12v[0] === "number") _12w.push([String(_12t[_12s].ticks), [_12v[0], _12v[1]]]); else _12w = null; } if (_12w) _12p.P.push({ c: _12q, i: _12r, m: _12m.components[_12q].matchName, n: _12u.displayName, K: _12w }); } catch (_131) {}
}
return _12p;
}
function cbNous(_132) { return rtEstRed(_132) || shuEst(_132) || lumEst(_132) || poEst(_132) || /^3D( ·| FOND)/.test(_132.name); }
function cbLit() {
try {
var _133 = app.project.activeSequence, _134 = [], _135, _136, _137, _138, _139 = 0; if (!_133) return rtJson({ err: "Ouvre une séquence d'abord." }); var _13a = Number(_133.getPlayerPosition().ticks);
for (_135 = 0; _135 < _133.videoTracks.numTracks; _135++) for (_136 = 0; _136 < _133.videoTracks[_135].clips.numItems && _134.length < 40; _136++) { _137 = _133.videoTracks[_135].clips[_136]; if (_137.isSelected() && !cbNous(_137)) { _139++; _138 = cbPlan(_137, _135, _13a); if (_138.P.length) _134.push(_138); } }
for (_135 = _133.videoTracks.numTracks - 1; _135 >= 0 && !_139 && !_134.length; _135--) if (!_133.videoTracks[_135].isMuted()) for (_136 = 0; _136 < _133.videoTracks[_135].clips.numItems; _136++) { _137 = _133.videoTracks[_135].clips[_136]; if (Number(_137.start.ticks) <= _13a && Number(_137.end.ticks) > _13a && !cbNous(_137) && !rtOff(_137)) { _138 = cbPlan(_137, _135, _13a); if (_138.P.length) { _134.push(_138); break; } } }
return rtJson({ id: _133.sequenceID, im: Number(_133.timebase), choix: _139, L: _134 });
} catch (_13b) { return rtJson({ err: _13b.toString() + " (ligne " + _13b.line + ")" }); }
}
function cbPose(_13c) {
try {
var _13d = app.project.activeSequence; if (!_13d || _13d.sequenceID !== _13c.id) return "ERR:La séquence a changé."; var _13e = _13d.videoTracks[_13c.p].clips, _13f = null, _13g, _13h, _13i = 0; for (_13g = 0; _13g < _13e.numItems; _13g++) if (String(_13e[_13g].start.ticks) === String(_13c.s)) _13f = _13e[_13g];
var _13j = _13f && _13f.components[_13c.c]; if (!_13j || _13j.matchName !== _13c.m) return "ERR:Le plan a changé, recommence."; var _13k = _13j.properties[_13c.i], _13l = Number(_13d.timebase) / 4;
function _13m(_13z) { var _140 = new Time(); _140.ticks = String(Math.round(_13z)); return _140; }
var _13n = _13k.getKeys(), _13o = []; for (_13h = 0; _13h < _13n.length; _13h++) _13o.push(Number(_13n[_13h].ticks));
if (_13c.B) {
var _13p = _13m(Number(_13c.B.a)), _13q = _13m(Number(_13c.B.z)), _13r = _13m(_13c.B.n);
try { _13k.removeKeyRange(_13p, _13q, false); _13k.addKey(_13r); _13k.setValueAtKey(_13r, _13c.B.v, false); } catch (_141) { try { _13k.removeKeyRange(_13p, _13q, false); } catch (_142) {} _13r = _13m(_13c.B.t); _13k.addKey(_13r); _13k.setValueAtKey(_13r, _13c.B.v, true); throw _141; }
_13n = _13k.getKeys(); _13o = []; for (_13h = 0; _13h < _13n.length; _13h++) _13o.push(Number(_13n[_13h].ticks));
}
try {
for (_13g = 0; _13g < _13c.S.length; _13g++) { var _13s = _13c.S[_13g], _13t = Number(_13s[0]), _13u = Number(_13s[1]), _13v = false; for (_13h = 0; _13h < _13o.length; _13h++) if (_13o[_13h] > _13t + _13l && _13o[_13h] < _13u - _13l) { _13v = true; break; } if (_13v) _13k.removeKeyRange(_13m(_13t + _13l), _13m(_13u - _13l), false); for (_13h = 0; _13h < _13s[2].length; _13h++) { var _13w = _13m(_13s[2][_13h][0]); _13k.addKey(_13w); _13k.setValueAtKey(_13w, _13s[2][_13h][1], false); _13i++; } }
} catch (_143) {
for (_13h = 0; _13h <= _13g && _13h < _13c.S.length; _13h++) try { _13k.removeKeyRange(_13m(Number(_13c.S[_13h][0]) + _13l), _13m(Number(_13c.S[_13h][1]) - _13l), false); } catch (_144) {} throw _143;
}
_13n = _13k.getKeys(); _13k.setValueAtKey(_13n[0], _13k.getValueAtKey(_13n[0]), true); var _13x = []; for (_13h = 0; _13h < _13n.length; _13h++) { var _13y = _13k.getValueAtKey(_13n[_13h]); _13x.push([String(_13n[_13h].ticks), typeof _13y === "number" ? _13y : [_13y[0], _13y[1]]]); } return "OK:" + rtJson(_13x);
} catch (_145) { return "ERR:" + _145.toString() + " (ligne " + _145.line + ")"; }
}
function cbmLit() {
try {
var _146 = app.project.activeSequence, _147 = [], _148, _149, _14a, _14b = 0; if (!_146) return rtJson({ err: "Ouvre une séquence d'abord." }); var _14c = Number(_146.getPlayerPosition().ticks);
function _14d(_14e, _14f) {
var _14g = cbPlan(_14e, _14f, _14c), _14h, _14i, _14j, _14k, _14l = -1; for (_14h = 0; _14h < _14e.components.numItems; _14h++) if (_14e.components[_14h].matchName === "AE.ADBE Motion") { _14l = _14h; break; } if (_14l < 0) return; _14j = _14e.components[_14l]; _14g.c = _14l; _14g.V = {}; _14g.K = {}; _14g.uni = true; try { _14g.uni = !!_14j.properties[3].getValue(); } catch (_14r) {}
for (_14h = 0; _14h < 3; _14h++) { _14i = [0, 1, 4][_14h]; _14k = _14j.properties[_14i]; if (_14k.isTimeVarying()) { var _14m = _14k.getKeys(), _14n = []; for (var _14o = 0; _14m && _14o < _14m.length; _14o++) { var _14p = _14k.getValueAtKey(_14m[_14o]); _14n.push([String(_14m[_14o].ticks), typeof _14p === "number" ? _14p : [_14p[0], _14p[1]]]); } _14g.K[_14i] = _14n; } else { var _14q = _14k.getValue(); _14g.V[_14i] = typeof _14q === "number" ? _14q : [_14q[0], _14q[1]]; } }
_14g.dans = Number(_14e.start.ticks) <= _14c && Number(_14e.end.ticks) > _14c; delete _14g.P; _147.push(_14g);
}
for (_148 = 0; _148 < _146.videoTracks.numTracks; _148++) for (_149 = 0; _149 < _146.videoTracks[_148].clips.numItems && _147.length < 60; _149++) { _14a = _146.videoTracks[_148].clips[_149]; if (_14a.isSelected() && !cbNous(_14a)) { _14b++; _14d(_14a, _148); } }
for (_148 = _146.videoTracks.numTracks - 1; _148 >= 0 && !_14b && !_147.length; _148--) if (!_146.videoTracks[_148].isMuted()) for (_149 = 0; _149 < _146.videoTracks[_148].clips.numItems; _149++) { _14a = _146.videoTracks[_148].clips[_149]; if (Number(_14a.start.ticks) <= _14c && Number(_14a.end.ticks) > _14c && !cbNous(_14a) && !rtOff(_14a)) { _14d(_14a, _148); break; } }
return rtJson({ id: _146.sequenceID, im: Number(_146.timebase), L: _147 });
} catch (_14s) { return rtJson({ err: _14s.toString() + " (ligne " + _14s.line + ")" }); }
}
function cbmPose(_14t) {
var _14u = null;
try {
var _14v = app.project.activeSequence; if (!_14v || _14v.sequenceID !== _14t.id) return "ERR:La séquence a changé."; var _14w = _14v.videoTracks[_14t.p].clips, _14x = null, _14y, _14z, _150; for (_14y = 0; _14y < _14w.numItems; _14y++) if (String(_14w[_14y].start.ticks) === String(_14t.s)) _14x = _14w[_14y];
var _151 = _14x && _14x.components[_14t.c]; if (!_151 || _151.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14u = _151.properties[_14t.i];
if (_14u.isTimeVarying()) _14u.setTimeVarying(false); if (!_14t.K) { _14u.setValue(_14t.base, true); return "OK:[]"; }
_14u.setValue(_14t.base, false); _14u.setTimeVarying(true); var _152 = {}, _153 = Number(_14v.timebase) / 8, _154, _155 = [], _156;
for (_14z = 0; _14z < _14t.K.length; _14z++) { var _157 = new Time(); _157.ticks = String(_14t.K[_14z][0]); _14u.addKey(_157); _14u.setValueAtKey(_157, _14t.K[_14z][1], false); }
_154 = _14u.getKeys(); for (_14y = _154.length - 1; _14y >= 0; _14y--) { _156 = false; for (_14z = 0; _14z < _14t.K.length && !_156; _14z++) _156 = Math.abs(Number(_154[_14y].ticks) - Number(_14t.K[_14z][0])) < _153; if (!_156) _14u.removeKey(_154[_14y]); }
_154 = _14u.getKeys(); _14u.setValueAtKey(_154[0], _14u.getValueAtKey(_154[0]), true); for (_14z = 0; _14z < _154.length; _14z++) { var _158 = _14u.getValueAtKey(_154[_14z]); _155.push([String(_154[_14z].ticks), typeof _158 === "number" ? _158 : [_158[0], _158[1]]]); } return "OK:" + rtJson(_155);
} catch (_159) { try { _14u.setTimeVarying(false); _14u.setValue(_14t.base, true); } catch (_15a) {} return "ERR:" + _159.toString() + " (ligne " + _159.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_15b) { return _15b.name.indexOf(SHU_NOM) === 0 && rtAdj(_15b); }
function shuVieux(_15c, _15d, _15e) {
var _15f = [], _15g, _15h, _15i, _15j, _15k, _15l; for (_15g = 0; _15g < _15c.videoTracks.numTracks; _15g++) { _15i = _15c.videoTracks[_15g].clips; for (_15h = 0; _15h < _15i.numItems; _15h++) { if (!shuEst(_15i[_15h])) continue; _15j = Number(_15i[_15h].start.ticks); _15k = Number(_15i[_15h].end.ticks); _15l = Math.min(_15e, _15k) - Math.max(_15d, _15j); if (_15l > (_15k - _15j) / 2) _15f.push({ c: _15i[_15h], p: _15g }); } } return _15f;
}
function shuPose(_15m) {
var _15n = null, _15o = 0;
try {
var _15p = app.project.activeSequence, _15q, _15r, _15s; if (!_15p || _15p.sequenceID !== _15m.id) return "ERR:La séquence a changé."; var _15t = Number(_15p.timebase), _15u = rtModele(_15p); if (!_15u) return "ERR:Calque modèle absent.";
var _15v = _15m.F.length ? coEffet(["Echo", "Écho"]) : 1, _15w = _15m.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15v || !_15w) return "ERR:Effet absent de ce Premiere : " + (_15v ? "Postérisation temporelle" : "Echo"); if (!_15m.F.length && !_15m.ips) return "ERR:Monte la traînée ou la saccade.";
for (_15q = 0; _15q < _15m.L.length; _15q++) if (!coPlan(_15m.L[_15q][0], _15m.L[_15q][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15q = 0; _15q < _15m.L.length; _15q++) {
var _15x = coPlan(_15m.L[_15q][0], _15m.L[_15q][1]), _15y = Number(_15x.start.ticks), _15z = Number(_15x.end.ticks), _160 = shuVieux(_15p, _15y, _15z), _161 = -1; _15n = null;
for (_15r = 0; _15r < _160.length; _15r++) { if (_15p.videoTracks[_160[_15r].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _160[_15r].c.remove(false, false); }
for (_15s = _15m.L[_15q][0] + 1; _15s < _15p.videoTracks.numTracks && _161 < 0; _15s++) { var _162 = _15p.videoTracks[_15s], _163 = !_162.isLocked() && !_162.isMuted(); for (_15r = 0; _163 && _15r < _162.clips.numItems; _15r++) if (Number(_162.clips[_15r].start.ticks) < _15z - _15t / 2 && Number(_162.clips[_15r].end.ticks) > _15y + _15t / 2) _163 = false; if (_163) _161 = _15s; }
if (_161 < 0) { var _164 = _15p.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _164, 0); if (_15p.videoTracks.numTracks <= _164) return "ERR:Ajoute une piste vidéo libre au-dessus."; _161 = _164; }
_15u.setInPoint(0, 4); _15u.setOutPoint((_15z - _15y) / RT_TICKS, 4); var _165 = _15p.videoTracks[_161]; _165.overwriteClip(_15u, rtT(_15y));
for (_15r = 0; _15r < _165.clips.numItems; _15r++) if (Math.abs(Number(_165.clips[_15r].start.ticks) - _15y) < _15t / 2) _15n = _165.clips[_15r]; if (!_15n) return "ERR:Calque non posé.";
if (Math.abs(Number(_15n.end.ticks) - _15z) > _15t / 2) _15n.end = rtT(_15z); _15n.name = SHU_NOM;
for (var _166 = 0, _167 = _15m.pas || 1, _168 = Math.round((_15z - _15y) / _15t), _169 = Number(_15n.inPoint.ticks); _166 < _15m.F.length; _167 *= _15m.F[_166], _166++) {
var _16a = coPoseFx(_15n, _161, _15v), _16b = _16a && _16a.properties, _16c, _16d, _16e, _16f; if (!_16a || _16a.matchName !== "AE.ADBE Echo") { _15n.remove(false, false); return "ERR:Effet Echo non posé."; }
_16b[0].setValue(_167 * _15t / RT_TICKS, false); _16b[3].setValue(1, false); _16b[4].setValue(6, false); _16b[1].setTimeVarying(true); _16b[2].setTimeVarying(true);
for (_16c = _15m.F[_166] - 1; _16c >= 0; _16c--) { _16e = [_16c === _15m.F[_166] - 1 ? 0 : Math.max(0, _168 - (_16c + 1) * _167), _168 - 1 - _16c * _167]; if (_16e[1] < 0) continue; for (_16d = 0; _16d < 2; _16d++) { if (_16d && _16e[1] <= _16e[0]) continue; _16f = new Time(); _16f.ticks = String(Math.round(_169 + _16e[_16d] * _15t)); _16b[1].addKey(_16f); _16b[1].setValueAtKey(_16f, _16c, false); _16b[2].addKey(_16f); _16b[2].setValueAtKey(_16f, _16c ? 1 / (_16c + 1) + 0.002 : 1, false); } }
}
if (_15m.ips) { var _16g = coPoseFx(_15n, _161, _15w); if (!_16g || _16g.matchName !== "AE.ADBE Posterize Time") { _15n.remove(false, false); return "ERR:Effet de saccade non posé."; } _16g.properties[0].setValue(_15m.ips, true); }
_15o++; _15n = null;
}
return "OK:" + _15o;
} catch (_16h) { try { if (_15n) _15n.remove(false, false); } catch (_16i) {} return "ERR:" + _16h.toString() + " (ligne " + _16h.line + ")"; }
}
function shuEnleve() {
try {
var _16j = app.project.activeSequence, _16k = 0, _16l, _16m, _16n, _16o, _16p = [], _16q, _16r; if (!_16j) return "ERR:Ouvre une séquence d'abord."; _16r = Number(_16j.getPlayerPosition().ticks);
for (_16l = 0; _16l < _16j.videoTracks.numTracks; _16l++) { _16o = _16j.videoTracks[_16l].clips; for (_16m = 0; _16m < _16o.numItems; _16m++) if (_16o[_16m].isSelected()) { if (shuEst(_16o[_16m])) _16p.push(_16o[_16m]); else if (coFilme(_16o[_16m])) { _16q = shuVieux(_16j, Number(_16o[_16m].start.ticks), Number(_16o[_16m].end.ticks)); for (_16n = 0; _16n < _16q.length; _16n++) _16p.push(_16q[_16n].c); } } }
if (!_16p.length) for (_16l = _16j.videoTracks.numTracks - 1; _16l >= 0 && !_16p.length; _16l--) { _16o = _16j.videoTracks[_16l].clips; for (_16m = 0; _16m < _16o.numItems; _16m++) if (shuEst(_16o[_16m]) && Number(_16o[_16m].start.ticks) <= _16r && Number(_16o[_16m].end.ticks) > _16r) _16p.push(_16o[_16m]); }
for (_16m = 0; _16m < _16p.length; _16m++) try { _16p[_16m].remove(false, false); _16k++; } catch (_16s) {} return "OK:" + _16k;
} catch (_16t) { return "ERR:" + _16t.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16u) { return _16u.name.indexOf(D3_NOM) === 0 || _16u.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16v) {
var _16w = Number(_16v.getPlayerPosition().ticks), _16x, _16y, _16z, _170 = null, _171 = null, _172 = rtParNom(_16v, [D3_NOM, D3_FOND]), _173; if (!_172.length) return null;
function _174(_179) { return _179.nom.indexOf(D3_NOM) === 0; }
for (_16z = 0; _16z < 2 && !_170; _16z++) for (_16x = 0; _16x < _172.length; _16x++) { _16y = _172[_16x].c; if (_174(_172[_16x]) && (_16z ? Number(_16y.start.ticks) <= _16w && Number(_16y.end.ticks) > _16w : _16y.isSelected())) { _170 = _172[_16x]; break; } }
for (_16x = 0, _16z = null; _16x < _172.length && !_16z; _16x++) if (!_174(_172[_16x]) && _172[_16x].c.isSelected()) _16z = _172[_16x].c;
if (_16z && !(_170 && _170.c.isSelected())) for (_16x = 0, _173 = null; _16x < _172.length; _16x++) if (_174(_172[_16x]) && String(_172[_16x].c.start.ticks) === String(_16z.start.ticks) && (!_173 || _173.p === _172[_16x].p)) _170 = _173 = _172[_16x];
if (!_170) return null;
var _175 = [_170.c], _176 = /\((\d+)\/(\d+)\)$/.exec(_170.c.name), _177 = true, _178;
while (_176 && _177) { _177 = false; for (_16x = 0; _16x < _172.length; _16x++) { if (_172[_16x].p !== _170.p || !_174(_172[_16x])) continue; _16y = _172[_16x].c; _178 = /\((\d+)\/(\d+)\)$/.exec(_172[_16x].nom); if (!_178 || _178[2] !== _176[2]) continue; if (String(_16y.end.ticks) === String(_175[0].start.ticks) && Number(_178[1]) === Number(/\((\d+)\//.exec(_175[0].name)[1]) - 1) { _175.unshift(_16y); _177 = true; } else if (String(_16y.start.ticks) === String(_175[_175.length - 1].end.ticks) && Number(_178[1]) === Number(/\((\d+)\//.exec(_175[_175.length - 1].name)[1]) + 1) { _175.push(_16y); _177 = true; } } }
for (_16x = 0; _16x < _172.length && !_171; _16x++) if (_172[_16x].p < _170.p && !_174(_172[_16x]) && String(_172[_16x].c.start.ticks) === String(_175[0].start.ticks)) _171 = _172[_16x];
return { o: { c: _175[0], p: _170.p }, f: _171, S: _175 };
}
function d3Info() {
try {
var _17a = app.project.activeSequence; if (!_17a) return rtJson({ err: "Ouvre une séquence d'abord." }); var _17b = "", _17c = d3Sous(_17a); try { _17b = new File(rtChemin(app.project.path)).parent.fsName; } catch (_17d) {}
return rtJson({ id: _17a.sequenceID, w: Number(_17a.frameSizeHorizontal), h: Number(_17a.frameSizeVertical), fps: RT_TICKS / Number(_17a.timebase), dossier: _17b, sur: _17c ? _17c.o.c.name : "", vs: _17c ? String(_17c.o.c.start.ticks) : "", pos: String(_17a.getPlayerPosition().ticks), modele: !!rtModele(_17a) });
} catch (_17e) { return rtJson({ err: _17e.toString() + " (ligne " + _17e.line + ")" }); }
}
function d3Suit(_17f) {
try {
var _17g = app.project.activeSequence, _17h, _17i = null, _17j, _17k; if (!_17g) return "NON"; try { _17h = _17g.getSelection(); if (_17h && _17h.length) _17i = _17h[0]; } catch (_17l) {}
_17j = _17g.sequenceID + "|" + _17g.getPlayerPosition().ticks + "|" + (_17i ? _17i.nodeId + "|" + _17i.start.ticks + "|" + _17h.length : ""); if (_17j === _17f) return "=";
_17k = d3Sous(_17g); return rtJson({ cle: _17j, seq: _17g.sequenceID, pos: _17g.getPlayerPosition().seconds, im: Number(_17g.timebase) / RT_TICKS, sur: _17k ? { id: String(_17k.S[0].nodeId), nom: _17k.S[0].name, t0: _17k.S[0].start.seconds, choisi: !!(_17i && d3Est(_17i)) } : null });
} catch (_17m) { return "NON"; }
}
function d3Audio(_17n, _17o) {
try {
var _17p = app.project.activeSequence, _17q = [], _17r = {}, _17s, _17t, _17u, _17v, _17w, _17x; for (_17s = 0; _17s < _17p.audioTracks.numTracks; _17s++) { if (_17p.audioTracks[_17s].isMuted()) continue;
for (_17t = 0; _17t < _17p.audioTracks[_17s].clips.numItems; _17t++) { _17u = _17p.audioTracks[_17s].clips[_17t]; if (_17u.start.seconds >= _17o || _17u.end.seconds <= _17n || rtOff(_17u)) continue; _17v = ""; try { _17v = rtChemin(_17u.projectItem.getMediaPath()); } catch (_17y) {} if (!_17v) continue; _17w = _17v + "|" + _17u.start.ticks; if (_17r[_17w]) continue; _17r[_17w] = 1; _17x = 1; try { _17x = Number(_17u.getSpeed()) || 1; } catch (_17z) {} _17q.push({ f: _17v, a: _17u.start.seconds, b: _17u.end.seconds, e: _17u.inPoint.seconds * _17x, v: _17x }); } }
return rtJson({ L: _17q });
} catch (_180) { return "ERR:" + _180.toString(); }
}
function d3Retire(_181) { for (var _182 = _181.S.length - 1; _182 >= 0; _182--) _181.S[_182].remove(false, false); if (_181.f) _181.f.c.remove(false, false); }
function d3Item(_183) {
var _184 = app.project.rootItem, _185 = null, _186, _187 = new File(_183).fsName; for (_186 = 0; _186 < _184.children.numItems; _186++) if (_184.children[_186].name === "RED 3D" && _184.children[_186].type === 2) _185 = _184.children[_186];
if (!_185) _185 = _184.createBin("RED 3D");
function _188() { for (var _18a = _185.children.numItems - 1; _18a >= 0; _18a--) try { if (rtMeme(_185.children[_18a].getMediaPath(), _187)) return _185.children[_18a]; } catch (_18b) {} return null; }
var _189 = _188(); if (_189) return _189; if (!new File(_183).exists) return null; app.project.importFiles([_187], true, _185, false); return _188();
}
function d3Vue(_18c) {
var _18d = app.project.activeSequence, _18e = null, _18f = "OK"; if (!_18d) return "ERR:Ouvre une séquence d'abord.";
try {
var _18g = Number(_18d.timebase), _18h = Number(_18d.getPlayerPosition().ticks), _18i, _18j, _18k = [], _18l, _18m, _18n, _18o, _18p = rtParNom(_18d, [D3_NOM, D3_FOND]);
for (_18i = _18p.length - 1; _18i >= 0; _18i--) { _18j = _18p[_18i].c; if (!rtOff(_18j)) _18k.push([Number(_18j.start.ticks), Number(_18j.end.ticks)]); }
function _18q(_18r) { for (var _18s = 0; _18s < _18k.length; _18s++) if (_18k[_18s][0] <= _18r && _18k[_18s][1] > _18r) return _18k[_18s]; return null; }
for (_18m = 0; _18m < 2; _18m++) { _18l = _18h; _18n = 0; while ((_18o = _18q(_18l)) && _18n++ < 200) _18l = _18m ? _18o[1] : _18o[0] - _18g; if (_18l >= 0 && _18l < Number(_18d.end) && !_18q(_18l)) break; _18l = _18h; }
app.enableQE(); if (_18l !== _18h) { _18e = _18d.getPlayerPosition().ticks; _18d.setPlayerPosition(String(_18l)); }
lumPhoto(_18c);
} catch (_18t) { _18f = "ERR:" + _18t.toString(); }
if (_18e !== null) _18d.setPlayerPosition(_18e);
return _18f;
}
function d3Pistes(_18u, _18v, _18w, _18x) {
var _18y = Number(_18u.timebase), _18z = -1, _190 = [], _191, _192, _193;
for (_191 = 0; _191 < _18u.videoTracks.numTracks; _191++) for (_192 = 0; _192 < _18u.videoTracks[_191].clips.numItems; _192++) { _193 = _18u.videoTracks[_191].clips[_192]; if (Number(_193.start.ticks) < _18w - _18y / 2 && Number(_193.end.ticks) > _18v + _18y / 2) _18z = _191; }
for (_191 = _18z + 1; _191 < _18u.videoTracks.numTracks && _190.length < _18x; _191++) if (!_18u.videoTracks[_191].isLocked() && !_18u.videoTracks[_191].isMuted()) _190.push(_191);
while (_190.length < _18x) { app.enableQE(); var _194 = _18u.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _194, 0); if (_18u.videoTracks.numTracks <= _194) return null; _190.push(_194); }
return _190;
}
function d3Scene(_195) {
var _196 = null, _197;
try {
var _198 = app.project.activeSequence, _199, _19a; if (!_198 || _198.sequenceID !== _195.id) return "ERR:La séquence a changé."; var _19b = d3Item(_195.fo); if (!_19b) return "ERR:Fichier de la scène introuvable.";
var _19c = Number(_198.timebase), _19d = Math.round(Number(_198.getPlayerPosition().ticks) / _19c) - _195.avance, _19e = _19d * _19c, _19f, _19g, _19h, _19i, _19j;
if (_195.remplace) { _19a = d3Sous(_198); if (!_19a) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _19e = Number(_19a.o.c.start.ticks); }
else if (_19d < 0) return "ERR:Il manque " + (-_19d) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_19a) d3Retire(_19a);
_19f = _19e + _195.n * _19c; _19g = d3Pistes(_198, _19e, _19f, 1); if (!_19g) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19h = _198.videoTracks[_19g[0]];
_19b.setInPoint(0, 4); _19b.setOutPoint((_195.n * _19c - _19c / 4) / RT_TICKS, 4); _19h.overwriteClip(_19b, rtT(_19e)); for (_197 = 0; _197 < _19h.clips.numItems; _197++) if (Math.abs(Number(_19h.clips[_197].start.ticks) - _19e) < _19c / 2) _196 = _19h.clips[_197];
if (!_196) return "ERR:Scène non posée."; _196.end = rtT(_19f); if (Math.abs(Number(_196.end.ticks) - _19f) > _19c) throw new Error("Longueur refusée par Premiere."); _196.name = D3_NOM + _195.nom;
if (_195.fondu > 0) { _19i = _196.components[0].properties[0]; _19i.setTimeVarying(true); for (_197 = 0; _197 < 2; _197++) { _19j = new Time(); _19j.ticks = String(Math.round(Number(_196.inPoint.ticks) + (_197 ? _195.n - 1 : Math.max(0, _195.n - 1 - _195.fondu)) * _19c)); _19i.addKey(_19j); _19i.setValueAtKey(_19j, _197 ? 0 : 100, false); } }
try { var _19k = _198.getSelection(); for (_199 = 0; _19k && _199 < _19k.length; _199++) _19k[_199].setSelected(false, false); } catch (_19l) {} _196.components[1].properties[1].setValue(_195.ech, true);
return "OK:" + _19g[0];
} catch (_19m) { if (_196) try { _196.remove(false, false); } catch (_19n) {} return "ERR:" + _19m.toString() + " (ligne " + _19m.line + ")"; }
}
function d3Pose(_19o) {
var _19p = [];
try {
var _19q = app.project.activeSequence, _19r, _19s, _19t; if (!_19q || _19q.sequenceID !== _19o.id) return "ERR:La séquence a changé.";
var _19u, _19v, _19w = _19o.ff ? d3Item(_19o.ff) : (_19o.deco ? rtModele(_19q) : null); for (_19r = 0; _19r < _19o.L.length; _19r++) if (!(_19o.L[_19r].it = d3Item(_19o.L[_19r].fo))) return "ERR:Fichier de l'objet introuvable : " + _19o.L[_19r].nom; if (_19o.ff && !_19w) return "ERR:Fichier du fond introuvable."; if (_19o.deco && !_19w) return "ERR:Calque modèle absent."; if (_19o.deco) rtRepere(_19w);
var _19x = Number(_19q.timebase), _19y = RT_TICKS, _19z = Math.round(Number(_19o.pos || _19q.getPlayerPosition().ticks) / _19x) * _19x, _1a0 = _19o.n, _1a1 = null, _1a2 = [], _1a3 = [];
if (_19o.remplace) { var _1a4 = d3Sous(_19q); if (!_1a4) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19o.vs && String(_1a4.o.c.start.ticks) !== _19o.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19z = Number(_1a4.o.c.start.ticks); try { _1a1 = _1a4.o.c.components[1].properties[0].isTimeVarying() ? null : _1a4.o.c.components[1].properties[0].getValue(); } catch (_1ap) {} d3Retire(_1a4); }
var _1a5 = _19z + _1a0 * _19x;
var _1a6 = _19w ? 2 : 1; _1a2 = d3Pistes(_19q, _19z, _1a5, _1a6); if (!_1a2) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1a7(_1aq, _1ar, _1as, _1at, _1au, _1av) {
var _1aw = _19z + _1au * _19x, _1ax; _1ax = _1aw + _1av * _19x;
_1aq.setInPoint(_1at, 4); _1aq.setOutPoint(_1at + (_1av * _19x - _19x / 4) / _19y, 4); var _1ay = _19q.videoTracks[_1ar], _1az = null, _1b0; _1ay.overwriteClip(_1aq, rtT(_1aw)); for (_1b0 = 0; _1b0 < _1ay.clips.numItems; _1b0++) if (Math.abs(Number(_1ay.clips[_1b0].start.ticks) - _1aw) < _19x / 2) _1az = _1ay.clips[_1b0];
if (!_1az) throw new Error("Objet non posé."); _19p.push(_1az); _1az.end = rtT(_1ax); if (Math.abs(Number(_1az.end.ticks) - _1ax) > _19x) throw new Error("Longueur refusée par Premiere."); _1az.name = _1as; return _1az;
}
function _1a8(_1b1, _1b2, _1b3) { var _1b4 = coEffet(RT_FX[_1b3][1]), _1b5 = _1b4 ? coPoseFx(_1b1, _1b2, _1b4) : null; if (!_1b5 || _1b5.matchName !== RT_FX[_1b3][0]) { _1a3.push(RT_FX[_1b3][1][0]); return null; } return _1b5; }
function _1a9(_1b6) { for (var _1b7 = 1; _1b7 < _19v.length; _1b7++) if (Math.abs(_19v[_1b7][_1b6] - _19v[0][_1b6]) > 1e-3) return true; return false; }
function _1aa(_1b8, _1b9, _1ba, _1bb) {
var _1bc = Number(_1b9.inPoint.ticks), _1bd, _1be, _1bf = false; for (_1bd = 0; _1bd < _1ba.length; _1bd++) if (_1a9(_1ba[_1bd])) _1bf = true; if (!_1bf) { _1b8.setValue(_1bb(_19v[0]), false); return; }
_1b8.setTimeVarying(true); for (_1bd = 0; _1bd < _19v.length; _1bd++) { _1be = new Time(); _1be.ticks = String(Math.round(_1bc + _19v[_1bd][0] * _19x)); _1b8.addKey(_1be); _1b8.setValueAtKey(_1be, _1bb(_19v[_1bd]), false); }
}
function _1ab(_1bg, _1bh) { if (!_1a9(6) && !(_19v[0][6] > 0)) return; var _1bi = _1a8(_1bg, _1bh, "teinte"); if (!_1bi) return; _1bi.properties[0].setColorValue(255, 255, 255, 255, false); _1bi.properties[1].setColorValue(255, 255, 255, 255, false); _1aa(_1bi.properties[2], _1bg, [6], function (_1bj) { return _1bj[6]; }); }
if (_19o.deco) {
var _1ac = _1a7(_19w, _1a2[0], D3_FOND, RT_REPERE, 0, _1a0), _1ad;
function _1ae(_1bk, _1bl) { var _1bm = Number(_1ac.inPoint.ticks), _1bn = _19o.deco.K, _1bo, _1bp; if (_1a0 < 3) { _1bk.setValue(_1bl(1), false); return; } _1bk.setTimeVarying(true); for (_1bo = 0; _1bo < _1bn.length; _1bo++) { if (_1bo && _1bo < _1bn.length - 1 && _1bn[_1bo - 1] === _1bn[_1bo] && _1bn[_1bo + 1] === _1bn[_1bo]) continue; _1bp = new Time(); _1bp.ticks = String(Math.round(_1bm + _1bo * _19x)); _1bk.addKey(_1bp); _1bk.setValueAtKey(_1bp, _1bl(_1bn[_1bo]), false); } }
if (_19o.deco.sombre > 0 && (_1ad = _1a8(_1ac, _1a2[0], "niveaux"))) { _1ae(_1ad.properties[2], function (_1bq) { return 16 * _1bq * _19o.deco.sombre; }); _1ae(_1ad.properties[3], function (_1br) { return 255 - 239 * _1br * _19o.deco.sombre; }); }
if (_19o.deco.flou > 0 && (_1ad = _1a8(_1ac, _1a2[0], "flou"))) { _1ad.properties[2].setValue(true, false); _1ae(_1ad.properties[0], function (_1bs) { return _1bs * _19o.deco.flou; }); }
} else if (_19w) { _19v = _19o.K; var _1af = _1a7(_19w, _1a2[0], D3_FOND, 0, 0, _1a0), _1ag = _1af.components[1].properties[1], _1ah = Number(_1af.inPoint.ticks), _1ai, _1aj; _1ab(_1af, _1a2[0]); if (_1a0 < 3) _1ag.setValue(_19o.echF * 1.04, false); else { _1ag.setTimeVarying(true); for (_1ai = 0; _1ai < 2; _1ai++) { _1aj = new Time(); _1aj.ticks = String(Math.round(_1ah + _1ai * (_1a0 - 1) * _19x)); _1ag.addKey(_1aj); _1ag.setValueAtKey(_1aj, _19o.echF * (1.04 + _1ai * 0.04 * _1a0 * _19x / _19y), false); } } }
var _1ak = _1a2[_1a6 - 1], _1al, _1am;
for (_19u = 0; _19u < _19o.L.length; _19u++) {
_19v = _19o.L[_19u].K; _1al = _1a7(_19o.L[_19u].it, _1ak, D3_NOM + _19o.L[_19u].nom, _19o.deb || 0, _19o.L[_19u].d, _19o.L[_19u].n); _1al.components[1].properties[1].setValue(_19o.ech, false); if (_1a1) try { _1al.components[1].properties[0].setValue(_1a1, false); } catch (_1bt) {}
if (_19o.plein) { if (_1am = _1a8(_1al, _1ak, "teinte")) { _1am.properties[0].setColorValue(255, _19o.plein[0], _19o.plein[1], _19o.plein[2], false); _1am.properties[1].setColorValue(255, _19o.plein[0], _19o.plein[1], _19o.plein[2], false); _1am.properties[2].setValue(100, false); } }
else if (_19o.reflet > 0 && (_1am = _1a8(_1al, _1ak, "teinte"))) { _1am.properties[0].setColorValue(255, 0, 0, 0, false); _1am.properties[1].setColorValue(255, _19o.coul[0], _19o.coul[1], _19o.coul[2], false); _1am.properties[2].setValue(_19o.reflet, false); }
_1ab(_1al, _1ak);
if (_1a9(7) && (_1am = _1a8(_1al, _1ak, "flou"))) _1aa(_1am.properties[0], _1al, [7], function (_1bu) { return _1bu[7]; });
if (_19o.ombre > 0 && (_1am = _1a8(_1al, _1ak, "ombre"))) { _1am.properties[0].setColorValue(255, 0, 0, 0, false); _1am.properties[1].setValue(_19o.ombre * 2.55, false); _1am.properties[2].setValue(180 - (_19o.miroir ? -1 : 1) * (_19o.angle || 0), false); _1am.properties[3].setValue(28, false); _1am.properties[4].setValue(60, false); }
if ((_1a9(1) || _1a9(2) || _1a9(3) || _1a9(4) || _1a9(8) || Math.abs(_19v[0][8] - 1) > 0.001 || Math.abs(_19v[0][3] - 100) > 0.01 || Math.abs(_19v[0][4]) > 0.01 || _19v[0][1] || _19v[0][2] || _19o.miroir) && (_1am = _1a8(_1al, _1ak, "transfo"))) {
_1am.properties[0].setValue([0.5, 0.5], false); _1am.properties[2].setValue(false, false); _1am.properties[9].setValue(false, false); _1am.properties[10].setValue(200, false);
_1aa(_1am.properties[1], _1al, [1, 2], function (_1bv) { return [0.5 + _1bv[1], 0.5 + _1bv[2]]; }); _1aa(_1am.properties[3], _1al, [3], function (_1bw) { return Math.max(0.01, _1bw[3]); }); _1aa(_1am.properties[4], _1al, [3, 8], function (_1bx) { var _1by = _1bx[3] * _1bx[8] * (_19o.miroir ? -1 : 1); return Math.abs(_1by) < 0.01 ? 0.01 : _1by; }); _1aa(_1am.properties[7], _1al, [4], function (_1bz) { return _1bz[4]; });
}
if (_1a9(5)) _1aa(_1al.components[0].properties[0], _1al, [5], function (_1c0) { return _1c0[5]; });
}
try { var _1an = _19q.getSelection(); for (_19r = 0; _1an && _19r < _1an.length; _19r++) _1an[_19r].setSelected(false, false); } catch (_1c1) {} _1al.components[1].properties[1].setValue(_19o.ech, true);
for (_19r = _1a3.length - 1; _19r > 0; _19r--) for (_19s = 0; _19s < _19r; _19s++) if (_1a3[_19s] === _1a3[_19r]) { _1a3.splice(_19r, 1); break; } return "OK:" + _1ak + "/" + _1a3.join(", ");
} catch (_1c2) { for (var _1ao = 0; _1ao < _19p.length; _1ao++) try { _19p[_1ao].remove(false, false); } catch (_1c3) {} return "ERR:" + _1c2.toString() + " (ligne " + _1c2.line + ")"; }
}
function d3Enleve() {
try { var _1c4 = app.project.activeSequence; if (!_1c4) return "ERR:Ouvre une séquence d'abord."; var _1c5 = d3Sous(_1c4); if (!_1c5) return "OK:0"; d3Retire(_1c5); return "OK:" + _1c5.S.length; } catch (_1c6) { return "ERR:" + _1c6.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1c7) { return _1c7.name.indexOf(PO_NOM) === 0 || _1c7.name.indexOf(PO_OVE) === 0 || _1c7.name.indexOf(PO_REG) === 0 || _1c7.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c8) {
var _1c9 = Number(_1c8.getPlayerPosition().ticks), _1ca = null, _1cb, _1cc, _1cd, _1ce, _1cf = true, _1cg = rtParNom(_1c8, [PO_NOM, PO_OVE]);
for (_1cb = 0; _1cb < 2 && !_1ca; _1cb++) for (_1cc = 0; _1cc < _1cg.length; _1cc++) { _1cd = _1cg[_1cc].c; if (_1cb ? Number(_1cd.start.ticks) <= _1c9 && Number(_1cd.end.ticks) > _1c9 : _1cd.isSelected()) { _1ca = _1cg[_1cc]; break; } }
if (!_1ca) return null; _1ce = [_1ca.c];
while (_1cf) { _1cf = false; for (_1cc = 0; _1cc < _1cg.length; _1cc++) { _1cd = _1cg[_1cc].c; if (_1cg[_1cc].p !== _1ca.p || _1cg[_1cc].nom !== _1ca.nom || _1cd.projectItem.nodeId !== _1ca.c.projectItem.nodeId) continue; if (String(_1cd.end.ticks) === String(_1ce[0].start.ticks)) { _1ce.unshift(_1cd); _1cf = true; } else if (String(_1cd.start.ticks) === String(_1ce[_1ce.length - 1].end.ticks)) { _1ce.push(_1cd); _1cf = true; } } }
return { S: _1ce, p: _1ca.p, R: poRegardDe(_1c8, _1ce, _1ca.p) };
}
function poRegardDe(_1ch, _1ci, _1cj) {
if (_1ci[0].name.indexOf(PO_OVE) !== 0) return null; var _1ck = PO_REG + _1ci[0].name.slice(PO_OVE.length), _1cl = Number(_1ci[0].start.ticks), _1cm = Number(_1ci[_1ci.length - 1].end.ticks), _1cn = rtParNom(_1ch, [_1ck]), _1co, _1cp, _1cq, _1cr, _1cs = null;
for (_1co = 0; _1co < _1cn.length; _1co++) { _1cp = _1cn[_1co].c; if (_1cn[_1co].p >= _1cj || _1cp.name !== _1ck || !rtAdj(_1cp)) continue; _1cq = Number(_1cp.start.ticks); _1cr = Number(_1cp.end.ticks); if (Math.min(_1cm, _1cr) - Math.max(_1cl, _1cq) > (_1cr - _1cq) / 2 && (!_1cs || _1cn[_1co].p > _1cs.p)) _1cs = _1cn[_1co]; }
return _1cs;
}
function poTemps(_1ct, _1cu) {
var _1cv = {}, _1cw = null, _1cx, _1cy, _1cz, _1d0, _1d1, _1d2, _1d3; _1cu /= RT_TICKS;
for (_1cy = 0; _1cy < _1ct.audioTracks.numTracks; _1cy++) for (_1cz = 0; _1cz < _1ct.audioTracks[_1cy].clips.numItems; _1cz++) { _1d0 = _1ct.audioTracks[_1cy].clips[_1cz]; _1d1 = ""; try { _1d1 = String(_1d0.projectItem.getMediaPath()); } catch (_1d4) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1d1) || _1d0.name.indexOf(SFX_NOM) === 0 || rtOff(_1d0)) continue; if (!_1cv[_1d1]) _1cv[_1d1] = { d: 0, L: [] }; _1cv[_1d1].d += _1d0.end.seconds - _1d0.start.seconds; _1cv[_1d1].L.push(_1d0); }
for (_1cx in _1cv) if (_1cv.hasOwnProperty(_1cx) && _1cv[_1cx].d >= 8 && (!_1cw || _1cv[_1cx].d > _1cw.d)) _1cw = _1cv[_1cx]; if (!_1cw) return _1cu;
for (_1cy = 0; _1cy < _1cw.L.length; _1cy++) { _1d0 = _1cw.L[_1cy]; _1d3 = _1d0.start.seconds <= _1cu + .001 ? _1cu - _1d0.start.seconds : 1e6 + _1d0.start.seconds - _1cu; if (!_1d2 || (_1d0.end.seconds > _1cu ? _1d3 : _1d3 + 1e5) < _1d2.d) _1d2 = { d: _1d0.end.seconds > _1cu ? _1d3 : _1d3 + 1e5, c: _1d0 }; }
return Math.max(0, _1d2.c.inPoint.seconds + _1cu - _1d2.c.start.seconds);
}
function poRegard(_1d5, _1d6, _1d7, _1d8, _1d9) {
var _1da = rtModele(_1d5), _1db = Number(_1d5.timebase), _1dc = _1d5.videoTracks[_1d7], _1dd = null, _1de, _1df, _1dg, _1dh, _1di, _1dj, _1dk; if (!_1da) throw new Error("Calque modèle absent.");
for (_1de = 0; _1de < _1d6.fx.length; _1de++) if (!coEffet(_1d6.fx[_1de].noms)) throw new Error("Effet absent de ce Premiere : " + _1d6.fx[_1de].noms[0]);
_1da.setInPoint(0, 4); _1da.setOutPoint((_1d9 - _1d8) / RT_TICKS, 4); _1dc.overwriteClip(_1da, rtT(_1d8)); for (_1de = 0; _1de < _1dc.clips.numItems; _1de++) if (Math.abs(Number(_1dc.clips[_1de].start.ticks) - _1d8) < _1db / 2) _1dd = _1dc.clips[_1de]; if (!_1dd) throw new Error("Calque d'effets non posé.");
try {
_1dd.name = PO_REG + _1d6.nom; if (Math.abs(Number(_1dd.end.ticks) - _1d9) > _1db / 2) _1dd.end = rtT(_1d9);
for (_1de = 0; _1de < _1d6.fx.length; _1de++) {
_1di = _1d6.fx[_1de]; _1dg = coPoseFx(_1dd, _1d7, coEffet(_1di.noms)); if (!_1dg || _1dg.matchName !== _1di.m) throw new Error("Effet non posé : " + _1di.noms[0]);
for (_1df = 0; _1di.v && _1df < _1di.v.length; _1df++) _1dg.properties[_1di.v[_1df][0]].setValue(_1di.v[_1df][1], false);
for (_1df = 0; _1di.coul && _1df < _1di.coul.length; _1df++) _1dg.properties[_1di.coul[_1df][0]].setColorValue(255, _1di.coul[_1df][1], _1di.coul[_1df][2], _1di.coul[_1df][3], false);
for (_1df = 0; _1di.anim && _1df < _1di.anim.length; _1df++) { _1dj = _1dg.properties[_1di.anim[_1df][0]]; _1dj.setTimeVarying(true); for (_1dh = 0; _1dh < _1di.anim[_1df][1].length; _1dh++) { _1dk = new Time(); _1dk.seconds = _1dd.inPoint.seconds + _1di.anim[_1df][1][_1dh][0] * _1db / RT_TICKS; _1dj.addKey(_1dk); _1dj.setValueAtKey(_1dk, _1di.anim[_1df][1][_1dh][1], false); } }
}
_1dd.components[0].properties[0].setValue(_1d6.op, true);
} catch (_1dl) { _1dd.remove(false, false); throw _1dl; }
return _1dd;
}
function poIci() {
try { var _1dm = app.project.activeSequence, _1dn = Number(_1dm.getPlayerPosition().ticks), _1do = "OK:", _1dp, _1dq, _1dr; for (_1dp = 0; _1dp < _1dm.videoTracks.numTracks; _1dp++) for (_1dq = 0; _1dq < _1dm.videoTracks[_1dp].clips.numItems; _1dq++) { _1dr = _1dm.videoTracks[_1dp].clips[_1dq]; if (Number(_1dr.start.ticks) <= _1dn && Number(_1dr.end.ticks) > _1dn && !rtOff(_1dr)) { if (lumEst(_1dr)) _1do += "L"; else if (poEst(_1dr)) _1do += "P"; } } return _1do; } catch (_1ds) { return "OK:"; }
}
function poInfo() {
try {
var _1dt = app.project.activeSequence, _1du, _1dv = ""; if (!_1dt) return "NON"; _1du = poSous(_1dt); if (!_1du) return "RIEN"; try { _1dv = new File(_1du.S[0].projectItem.getMediaPath()).name; } catch (_1dw) {}
return rtJson({ nom: _1du.S[0].name, f: decodeURIComponent(_1dv), s: String(_1du.S[0].start.ticks), e: String(_1du.S[_1du.S.length - 1].end.ticks), op: Number(_1du.S[0].components[0].properties[0].getValue()) });
} catch (_1dx) { return "NON"; }
}
function poItem(_1dy, _1dz, _1e0) {
var _1e1 = app.project.rootItem, _1e2 = null, _1e3, _1e4 = new File(_1dy).fsName, _1e5, _1e6, _1e7 = _1dz ? "RED PARTICULES" : "RED OVERLAYS"; for (_1e3 = 0; _1e3 < _1e1.children.numItems; _1e3++) if (_1e1.children[_1e3].name === _1e7 && _1e1.children[_1e3].type === 2) _1e2 = _1e1.children[_1e3];
if (!_1e2) _1e2 = _1e1.createBin(_1e7);
function _1e8() { for (var _1e9 = _1e2.children.numItems - 1; _1e9 >= 0; _1e9--) try { if (rtMeme(_1e2.children[_1e9].getMediaPath(), _1e4)) return _1e2.children[_1e9]; } catch (_1ea) {} return null; }
_1e5 = _1e8(); if (_1e5) return _1e5; if (!new File(_1dy).exists) return null; app.project.importFiles([_1e4], true, _1e2, !!_1dz); _1e5 = _1e8(); if (!_1e5) return null;
if (_1dz) { _1e6 = _1e5.getFootageInterpretation(); if (Math.abs(_1e6.frameRate - _1e0) > 0.0005) { _1e6.frameRate = _1e0; _1e5.setFootageInterpretation(_1e6); } }
try { _1e5.setScaleToFrameSize(); } catch (_1eb) {}
return _1e5;
}
function poPose(_1ec) {
var _1ed = [], _1ee, _1ef = "", _1eg = -1;
try {
var _1eh = app.project.activeSequence, _1ei, _1ej, _1ek, _1el, _1em, _1en, _1eo, _1ep, _1eq, _1er, _1es, _1et; if (!_1eh || _1eh.sequenceID !== _1ec.id) return "ERR:La séquence a changé."; _1ej = Number(_1eh.timebase);
_1er = poItem(_1ec.f, _1ec.suite, RT_TICKS / _1ej); if (!_1er) return "ERR:Fichier introuvable."; _1ek = Number(_1ec.s); _1el = Number(_1ec.e);
if (_1ec.suite) _1en = _1ec.n; else { try { _1er.clearInPoint(); _1er.clearOutPoint(); } catch (_1ew) {} _1en = Math.floor((_1er.getOutPoint().seconds - _1er.getInPoint().seconds) * RT_TICKS / _1ej + 0.01); } if (!(_1en > 0)) return "ERR:Durée du fichier illisible.";
if ((_1el - _1ek) / _1ej / _1en > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1ec.remplace) { _1ei = poSous(_1eh); if (!_1ei) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1ec.vs && (String(_1ei.S[0].start.ticks) !== _1ec.vs || String(_1ei.S[_1ei.S.length - 1].end.ticks) !== _1ec.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1eo = _1ei.p; _1ep = _1eh.videoTracks[_1eo]; _1et = _1ep.isLocked() || !!_1ec.regard && !_1ei.R; if (_1ei.R) { _1eg = _1ei.R.p; if (_1eh.videoTracks[_1eg].isLocked()) return "ERR:La piste V" + (_1eg + 1) + " est verrouillée."; } for (_1eq = 0; _1eq < _1ep.clips.numItems; _1eq++) if (Number(_1ep.clips[_1eq].start.ticks) < _1el - _1ej / 2 && Number(_1ep.clips[_1eq].end.ticks) > _1ek + _1ej / 2) { for (_1em = 0, _1ee = false; _1em < _1ei.S.length; _1em++) if (_1ei.S[_1em].nodeId === _1ep.clips[_1eq].nodeId) _1ee = true; if (!_1ee) _1et = true; } _1ee = null;
for (_1eq = _1ei.S.length - 1; _1eq >= 0; _1eq--) _1ei.S[_1eq].remove(false, false); if (_1ei.R) _1ei.R.c.remove(false, false); _1ef = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1et) { _1eo = d3Pistes(_1eh, _1ek, _1el, _1ec.regard ? 2 : 1); if (!_1eo) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1ef; _1eg = _1eo[0]; _1eo = _1eo[_1eo.length - 1]; } }
else { _1eo = d3Pistes(_1eh, _1ek, _1el, _1ec.regard ? 2 : 1); if (!_1eo) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1eg = _1eo[0]; _1eo = _1eo[_1eo.length - 1]; }
_1ep = _1eh.videoTracks[_1eo]; try { var _1eu = _1eh.getSelection(); for (_1eq = 0; _1eu && _1eq < _1eu.length; _1eq++) _1eu[_1eq].setSelected(false, false); } catch (_1ex) {}
if (_1ec.regard) { _1ec.regard.nom = _1ec.nom; _1ec.regard.op = _1ec.op; _1ed.push(poRegard(_1eh, _1ec.regard, _1eg, _1ek, _1el)); }
var _1ev = _1ec.regard ? Math.round(poTemps(_1eh, _1ek) * RT_TICKS / _1ej) % _1en : 0;
for (_1em = _1ek; _1em < _1el - _1ej / 2; _1em = _1es, _1ev = 0) {
_1es = Math.min(_1el, _1em + (_1en - _1ev) * _1ej); _1er.setInPoint((_1ev + (_1ev ? .25 : 0)) * _1ej / RT_TICKS, 4); _1er.setOutPoint((_1ev * _1ej + _1es - _1em - _1ej / 4) / RT_TICKS, 4); _1ep.overwriteClip(_1er, rtT(_1em)); _1ee = null; for (_1eq = 0; _1eq < _1ep.clips.numItems; _1eq++) if (Math.abs(Number(_1ep.clips[_1eq].start.ticks) - _1em) < _1ej / 2) _1ee = _1ep.clips[_1eq];
if (!_1ee) throw new Error("Calque non posé."); _1ed.push(_1ee); _1ee.end = rtT(_1es); if (Math.abs(Number(_1ee.end.ticks) - _1es) > _1ej) throw new Error("Longueur refusée par Premiere.");
_1ee.name = (_1ec.suite ? PO_NOM : PO_OVE) + _1ec.nom; _1ee.components[0].properties[1].setValue(_1ec.fus, false); _1ee.components[0].properties[0].setValue(_1ec.op, false); _1ee.components[1].properties[1].setValue(_1ec.ech, _1es >= _1el - _1ej / 2);
}
return "OK:" + _1eo + "/" + (_1ed.length - (_1ec.regard ? 1 : 0));
} catch (_1ey) { for (_1et = 0; _1et < _1ed.length; _1et++) try { _1ed[_1et].remove(false, false); } catch (_1ez) {} return "ERR:" + _1ey.toString() + " (ligne " + _1ey.line + ")." + _1ef; }
}
function poEnleve() { try { var _1f0 = app.project.activeSequence, _1f1, _1f2; if (!_1f0) return "ERR:Ouvre une séquence d'abord."; _1f1 = poSous(_1f0); if (!_1f1) return "OK:0"; for (_1f2 = _1f1.S.length - 1; _1f2 >= 0; _1f2--) _1f1.S[_1f2].remove(false, false); if (_1f1.R) _1f1.R.c.remove(false, false); return "OK:1"; } catch (_1f3) { return "ERR:" + _1f3.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1f4, _1f5) {
var _1f6 = rtParNom(_1f4, [PAS_NOM]), _1f7, _1f8 = Number(_1f4.timebase); for (_1f7 = 0; _1f7 < _1f6.length; _1f7++) if (Number(_1f6[_1f7].c.start.ticks) < _1f5 + _1f8 && Number(_1f6[_1f7].c.end.ticks) > _1f5 - _1f8) return _1f6[_1f7]; return null;
}
function pasImages(_1f9, _1fa, _1fb, _1fc, _1fd, _1fe) {
var _1ff = app.project.activeSequence, _1fg = [], _1fh = [], _1fi, _1fj, _1fk, _1fl = "OK", _1fm = null, _1fn;
try {
if (!_1ff || _1ff.sequenceID !== _1f9) return "ERR:La séquence a changé."; _1fa = Number(_1fa); _1fn = Number(_1ff.timebase); _1fi = rtParNom(_1ff, [PAS_NOM, "RED "]);
for (_1fj = 0; _1fj < _1fi.length; _1fj++) { _1fk = _1fi[_1fj].c; if ((_1fi[_1fj].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1fk)) && !rtOff(_1fk) && Number(_1fk.start.ticks) < _1fa + _1fn && Number(_1fk.end.ticks) > _1fa - _1fn) { _1fk.disabled = true; _1fg.push(_1fk); } }
for (_1fj = 0; _1fj < _1fc; _1fj++) _1fh.push(_1fd + (_1fb + _1fj)); app.enableQE();
if (!rtSuite(_1ff, _1fa + _1fb * _1fn, _1fc, _1fh, "jpg", _1fe)) { _1fm = _1ff.getPlayerPosition().ticks; for (_1fj = 0; _1fj < _1fc; _1fj++) { _1ff.setPlayerPosition(String(_1fa + (_1fb + _1fj) * _1fn)); lumPhoto(_1fh[_1fj], !_1fe); } }
} catch (_1fo) { _1fl = "ERR:" + _1fo.toString(); }
for (_1fj = 0; _1fj < _1fg.length; _1fj++) try { _1fg[_1fj].disabled = false; } catch (_1fp) {}
if (_1fm !== null) try { _1ff.setPlayerPosition(String(_1fm)); } catch (_1fq) {}
return _1fl;
}
function pasPose(_1fr) {
var _1fs = null;
try {
var _1ft = app.project.activeSequence, _1fu, _1fv, _1fw, _1fx, _1fy, _1fz, _1g0, _1g1 = false, _1g2, _1g3, _1g4; if (!_1ft || _1ft.sequenceID !== _1fr.id) return "ERR:La séquence a changé."; _1fu = Number(_1ft.timebase); _1fx = Number(_1fr.x);
for (_1fy = 0; _1fy < _1ft.videoTracks.numTracks && !_1g1; _1fy++) for (_1fz = 0; _1fz < _1ft.videoTracks[_1fy].clips.numItems; _1fz++) if (Math.abs(Number(_1ft.videoTracks[_1fy].clips[_1fz].start.ticks) - _1fx) < _1fu / 2) { _1g1 = true; break; }
if (!_1g1) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1g4 = poItem(_1fr.f, true, RT_TICKS / _1fu); if (!_1g4) return "ERR:Film introuvable.";
_1fv = _1fx + _1fr.de * _1fu; _1fw = _1fv + _1fr.n * _1fu; _1g2 = pasLa(_1ft, _1fx); if (_1g2) _1g2.c.remove(false, false); _1g3 = d3Pistes(_1ft, _1fv, _1fw, 1); if (!_1g3) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1g0 = _1ft.videoTracks[_1g3[0]];
_1g4.setInPoint(0, 4); _1g4.setOutPoint((_1fr.n - .25) * _1fu / RT_TICKS, 4); _1g0.overwriteClip(_1g4, rtT(_1fv)); for (_1fy = 0; _1fy < _1g0.clips.numItems; _1fy++) if (Math.abs(Number(_1g0.clips[_1fy].start.ticks) - _1fv) < _1fu / 2) _1fs = _1g0.clips[_1fy]; if (!_1fs) return "ERR:Passage non posé.";
_1fs.end = rtT(_1fw); if (Math.abs(Number(_1fs.end.ticks) - _1fw) > _1fu / 2) { _1fs.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fs.name = PAS_NOM + "dans l'objet";
try { var _1g5 = _1ft.getSelection(); for (_1fy = 0; _1g5 && _1fy < _1g5.length; _1fy++) _1g5[_1fy].setSelected(false, false); _1fs.setSelected(false, true); } catch (_1g6) {}
return "OK:" + _1g3[0];
} catch (_1g7) { try { if (_1fs) _1fs.remove(false, false); } catch (_1g8) {} return "ERR:" + _1g7.toString() + " (ligne " + _1g7.line + ")"; }
}
function pasEnleve(_1g9, _1ga) { try { var _1gb = app.project.activeSequence, _1gc; if (!_1gb || _1gb.sequenceID !== _1g9) return "ERR:La séquence a changé."; _1gc = pasLa(_1gb, Number(_1ga)); if (!_1gc) return "OK:0"; _1gc.c.remove(false, true); return "OK:1"; } catch (_1gd) { return "ERR:" + _1gd.toString(); } }
var DEC_NOM = "DÉCOUPE · ";
function decLa(_1ge, _1gf, _1gg) { var _1gh = rtParNom(_1ge, [DEC_NOM]), _1gi = [], _1gj, _1gk = Number(_1ge.timebase); for (_1gj = 0; _1gj < _1gh.length; _1gj++) if (Number(_1gh[_1gj].c.start.ticks) < _1gg - _1gk / 2 && Number(_1gh[_1gj].c.end.ticks) > _1gf + _1gk / 2) _1gi.push(_1gh[_1gj].c); return _1gi; }
function decAvant(_1gl, _1gm) { var _1gn = Number(_1gl.timebase), _1go, _1gp, _1gq, _1gr, _1gs = _1gm; for (_1go = 0; _1go < _1gl.videoTracks.numTracks; _1go++) { if (_1gl.videoTracks[_1go].isMuted()) continue; _1gr = _1gl.videoTracks[_1go].clips; for (_1gp = 0; _1gp < _1gr.numItems; _1gp++) { _1gq = _1gr[_1gp]; if (Number(_1gq.start.ticks) > _1gm + _1gn / 2 || Number(_1gq.end.ticks) <= _1gm + _1gn / 2 || _1gq.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gq)) continue; _1gs = Math.min(_1gs, Number(_1gq.start.ticks)); } } return Math.round((_1gm - _1gs) / _1gn); }
function decInfo() {
try {
var _1gt = app.project.activeSequence, _1gu, _1gv, _1gw, _1gx, _1gy, _1gz, _1h0 = null, _1h1 = "", _1h2 = 0, _1h3 = null, _1h4; if (!_1gt) return rtJson({ err: "Ouvre une séquence d'abord." }); _1gv = Number(_1gt.timebase); _1gu = Math.floor(Number(_1gt.getPlayerPosition().ticks) / _1gv + 0.01) * _1gv;
for (_1gw = _1gt.videoTracks.numTracks - 1; _1gw >= 0; _1gw--) { if (_1gt.videoTracks[_1gw].isMuted()) continue; _1gz = _1gt.videoTracks[_1gw].clips; for (_1gx = 0; _1gx < _1gz.numItems; _1gx++) { _1gy = _1gz[_1gx]; if (Number(_1gy.start.ticks) > _1gu + _1gv / 2 || Number(_1gy.end.ticks) <= _1gu + _1gv / 2 || _1gy.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gy)) continue; if (!_1h0 || (_1gy.isSelected() && !_1h0.c.isSelected())) _1h0 = { c: _1gy, p: _1gw }; } }
if (!_1h0) return rtJson({ err: "Mets la tête de lecture sur le plan que tu as découpé." });
try { _1h1 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1h5) {} try { _1h2 = Number(_1gt.getSettings().workingColorSpace.transferCharacteristic); } catch (_1h6) {}
_1h4 = Number(_1h0.c.end.ticks); _1h3 = decSur(_1gt, _1h4); if (_1h3 && Math.abs(Number(_1h3.c.start.ticks) - _1h4) > _1gv / 2) _1h3 = null;
return rtJson({ p2: _1h3 ? _1h3.p : -1, s2: _1h3 ? String(_1h3.c.start.ticks) : "", n2: _1h3 ? Math.round((Number(_1h3.c.end.ticks) - _1h4) / _1gv) : 0, id: _1gt.sequenceID, w: Number(_1gt.frameSizeHorizontal), h: Number(_1gt.frameSizeVertical), im: _1gv, fps: RT_TICKS / _1gv, x: String(_1gu), p: _1h0.p, s: String(_1h0.c.start.ticks), nom: _1h0.c.name, avant: decAvant(_1gt, _1gu), reste: Math.round((Number(_1h0.c.end.ticks) - _1gu) / _1gv), dossier: _1h1, hdr: _1h2 === 16 || _1h2 === 18, pose: decLa(_1gt, _1gu, _1gu + _1gv).length });
} catch (_1h7) { return rtJson({ err: _1h7.toString() + " (ligne " + _1h7.line + ")" }); }
}
function decSource(_1h8) {
var _1h9, _1ha = Number(_1h8.timebase), _1hb, _1hc, _1hd, _1he, _1hf = null; _1h9 = Math.floor(Number(_1h8.getPlayerPosition().ticks) / _1ha + 0.01) * _1ha;
for (_1hb = _1h8.videoTracks.numTracks - 1; _1hb >= 0; _1hb--) { if (_1h8.videoTracks[_1hb].isMuted()) continue; _1he = _1h8.videoTracks[_1hb].clips; for (_1hc = 0; _1hc < _1he.numItems; _1hc++) { _1hd = _1he[_1hc]; if (Number(_1hd.start.ticks) > _1h9 + _1ha / 2 || Number(_1hd.end.ticks) <= _1h9 + _1ha / 2 || _1hd.name.indexOf(DEC_NOM) === 0 || !coFilme(_1hd)) continue; if (!_1hf || (_1hd.isSelected() && !_1hf.c.isSelected())) _1hf = { c: _1hd, p: _1hb, x: _1h9, im: _1ha }; } }
return _1hf;
}
function decDouble(_1hg, _1hh) {
var _1hi, _1hj, _1hk, _1hl, _1hm = "", _1hn, _1ho = Number(_1hh.c.inPoint.ticks) - Number(_1hh.c.start.ticks); try { _1hm = String(_1hh.c.projectItem.getMediaPath()); } catch (_1hp) {} if (!_1hm) return false;
for (_1hi = 0; _1hi < _1hg.videoTracks.numTracks; _1hi++) { if (_1hi === _1hh.p || _1hg.videoTracks[_1hi].isMuted()) continue; _1hk = _1hg.videoTracks[_1hi].clips; for (_1hj = 0; _1hj < _1hk.numItems; _1hj++) { _1hl = _1hk[_1hj]; if (Number(_1hl.start.ticks) > _1hh.x + _1hh.im / 2 || Number(_1hl.end.ticks) <= _1hh.x + _1hh.im / 2 || _1hl.disabled || _1hl.name.indexOf(DEC_NOM) === 0) continue; _1hn = ""; try { _1hn = String(_1hl.projectItem.getMediaPath()); } catch (_1hq) {} if (_1hn === _1hm && Math.abs(Number(_1hl.inPoint.ticks) - Number(_1hl.start.ticks) - _1ho) < _1hh.im * 1.5) return true; } }
return false;
}
function decPlan() {
try {
var _1hr = app.project.activeSequence, _1hs, _1ht, _1hu, _1hv, _1hw, _1hx = 1; if (!_1hr) return rtJson({ err: "Ouvre une séquence d'abord." }); _1hs = decSource(_1hr); if (!_1hs) return rtJson({ err: "Mets la tête de lecture sur le plan à découper." }); _1ht = _1hs.c;
if (_1ht.name.indexOf(DEC_COPIE) === 0) return rtJson({ err: "Ce plan est déjà préparé : découpe la personne, puis choisis un effet." });
if (decDouble(_1hr, _1hs)) return rtJson({ err: "Ton plan est déjà dupliqué, pas besoin de ce bouton. Une fois la personne découpée sur la copie du dessus, clique directement sur l'effet." });
try { if (_1ht.projectItem.isSequence()) return rtJson({ err: "C'est une séquence imbriquée : duplique-la toi-même au-dessus (Alt + glisser)." }); } catch (_1hy) {} try { _1hx = _1ht.getSpeed(); } catch (_1hz) {} try { if (_1ht.isSpeedReversed()) _1hx = -1; } catch (_1i0) {}
if (Math.abs(_1hx - 1) > .001) return rtJson({ err: "Ce plan est ralenti, accéléré ou à l'envers : duplique-le toi-même au-dessus (Alt + glisser)." });
for (_1hu = 0; _1hu < _1ht.components.numItems; _1hu++) { _1hw = _1ht.components[_1hu]; for (_1hv = 0; _1hv < _1hw.properties.numItems; _1hv++) if (_1hw.properties[_1hv].isTimeVarying()) return rtJson({ err: "Ce plan a déjà des images clés : duplique-le toi-même au-dessus (Alt + glisser)." }); }
return rtJson({ id: _1hr.sequenceID, x: String(_1hs.x), p: _1hs.p, s: String(_1ht.start.ticks), nom: _1ht.name, fps: RT_TICKS / _1hs.im, reste: Math.round((Number(_1ht.end.ticks) - _1hs.x) / _1hs.im) });
} catch (_1i1) { return rtJson({ err: _1i1.toString() + " (ligne " + _1i1.line + ")" }); }
}
var DEC_COPIE = "À DÉCOUPER · ";
function decPhoto(_1i2, _1i3, _1i4) { try { var _1i5 = app.project.activeSequence; if (!_1i5 || _1i5.sequenceID !== _1i2) return "ERR:La séquence a changé."; return rtSuite(_1i5, Number(_1i3), 1, [_1i4], "png") ? "OK" : "ERR:Premiere n'a pas donné l'image."; } catch (_1i6) { return "ERR:" + _1i6.toString(); } }
function decFixe(_1i7) { return _1i7.matchName === "AE.ADBE Motion" || _1i7.matchName === "AE.ADBE Opacity"; }
function decEffets(_1i8, _1i9, _1ia, _1ib) {
var _1ic = [], _1id = [], _1ie, _1if, _1ig, _1ih, _1ii, _1ij, _1ik, _1il, _1im = null; for (_1ie = 0; _1ie < _1i8.components.numItems; _1ie++) if (!decFixe(_1i8.components[_1ie])) _1ic.push(_1i8.components[_1ie]); if (!_1ic.length) return 0;
_1ih = coQe(_1ia, _1i9.start.ticks); if (!_1ih) return 0;
for (_1ie = _1ic.length - 1; _1ie >= 0; _1ie--) { _1ig = _1i9.components.numItems; _1ih.addVideoEffect(qe.project.getVideoEffectByName(_1ic[_1ie].displayName)); if (_1i9.components.numItems !== _1ig + 1) return 0; }
for (_1ie = 0; _1ie < _1i9.components.numItems; _1ie++) if (!decFixe(_1i9.components[_1ie])) _1id.push(_1i9.components[_1ie]);
for (_1ie = 0; _1ie < _1ic.length; _1ie++) { _1ik = _1ic[_1ie].properties; _1il = _1id[_1ie].properties; if (_1ic[_1ie].matchName !== _1id[_1ie].matchName || _1ik.numItems !== _1il.numItems) return 0;
for (_1if = 0; _1if < _1ik.numItems; _1if++) try { _1ii = _1ik[_1if].getValue(); _1ij = _1il[_1if].getValue(); if (String(_1ii) === String(_1ij)) continue; if (typeof _1ii === "number" && Math.abs(_1ii) > 65535) { _1ii = _1ik[_1if].getColorValue(); _1il[_1if].setColorValue(_1ii[0], _1ii[1], _1ii[2], _1ii[3], false); } else _1il[_1if].setValue(_1ii, false); _1im = [_1il[_1if], _1ii]; } catch (_1in) {} }
if (_1im && !(_1im[1] instanceof Array && _1im[1].length === 4)) try { _1im[0].setValue(_1im[1], true); } catch (_1io) {}
return _1ic.length;
}
function decCopie(_1ip) {
var _1iq = null, _1ir = null;
try {
var _1is = app.project.activeSequence, _1it, _1iu, _1iv, _1iw, _1ix, _1iy, _1iz, _1j0, _1j1, _1j2, _1j3, _1j4, _1j5, _1j6 = app.project.rootItem, _1j7 = null, _1j8, _1j9, _1ja; if (!_1is || _1is.sequenceID !== _1ip.id) return "ERR:La séquence a changé."; _1it = decSource(_1is); if (!_1it || _1it.p !== _1ip.p || String(_1it.c.start.ticks) !== _1ip.s) return "ERR:Le plan a bougé, recommence."; _1iu = _1it.c; _1iv = _1it.im; _1iw = Number(_1ip.x); _1ix = _1iw + _1ip.n * _1iv;
_1j3 = _1ip.p + 1; _1j4 = _1is.videoTracks.numTracks > _1j3; if (_1j4) { _1j8 = _1is.videoTracks[_1j3]; if (_1j8.isLocked() || _1j8.isMuted()) _1j4 = false; _1j2 = _1j8.clips; for (_1iz = 0; _1j4 && _1iz < _1j2.numItems; _1iz++) if (Number(_1j2[_1iz].start.ticks) < _1ix - _1iv / 2 && Number(_1j2[_1iz].end.ticks) > _1iw + _1iv / 2) _1j4 = false; }
if (!_1j4) { _1j5 = _1is.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _1j3, 0); if (_1is.videoTracks.numTracks !== _1j5 + 1 || _1is.videoTracks[_1j3].clips.numItems) return "ERR:Ajoute une piste vidéo juste au-dessus du plan."; }
for (_1iz = 0; _1iz < _1j6.children.numItems; _1iz++) if (_1j6.children[_1iz].name === "RED DECOUPES" && _1j6.children[_1iz].type === 2) _1j7 = _1j6.children[_1iz]; if (!_1j7) _1j7 = _1j6.createBin("RED DECOUPES");
_1iy = Number(_1iu.inPoint.ticks) + _1iw - Number(_1iu.start.ticks); _1ir = _1iu.projectItem.createSubClip(DEC_COPIE + _1iu.name, String(_1iy), String(_1iy + _1ip.n * _1iv), 0, 1, 0); if (!_1ir) return "ERR:Premiere n'a pas pu copier ce plan."; try { _1ir.moveBin(_1j7); } catch (_1jc) {}
_1j8 = _1is.videoTracks[_1j3]; _1j8.overwriteClip(_1ir, rtT(_1iw)); for (_1iz = 0; _1iz < _1j8.clips.numItems; _1iz++) if (Math.abs(Number(_1j8.clips[_1iz].start.ticks) - _1iw) < _1iv / 2) _1iq = _1j8.clips[_1iz]; if (!_1iq) return "ERR:Copie non posée."; if (Math.abs(Number(_1iq.end.ticks) - _1ix) > _1iv / 2) _1iq.end = rtT(_1ix); _1iq.name = DEC_COPIE + _1iu.name;
decEffets(_1iu, _1iq, _1j3, _1iw);
for (_1j0 = 0; _1j0 < _1iu.components.numItems; _1j0++) { _1j9 = _1iu.components[_1j0]; if (_1j9.matchName !== "AE.ADBE Motion" && _1j9.matchName !== "AE.ADBE Opacity") continue; _1ja = null; for (_1j1 = 0; _1j1 < _1iq.components.numItems; _1j1++) if (_1iq.components[_1j1].matchName === _1j9.matchName) _1ja = _1iq.components[_1j1]; for (_1j1 = 0; _1ja && _1j1 < _1j9.properties.numItems; _1j1++) try { _1ja.properties[_1j1].setValue(_1j9.properties[_1j1].getValue(), true); } catch (_1jd) {} }
try { var _1jb = _1is.getSelection(); for (_1iz = 0; _1jb && _1iz < _1jb.length; _1iz++) _1jb[_1iz].setSelected(false, false); _1iq.setSelected(true, true); } catch (_1je) {}
return "OK:" + _1j3;
} catch (_1jf) { try { if (_1iq) _1iq.remove(false, false); } catch (_1jg) {} return "ERR:" + _1jf.toString() + " (ligne " + _1jf.line + ")"; }
}
function decCopieOte(_1jh, _1ji) { try { var _1jj = app.project.activeSequence, _1jk, _1jl, _1jm; if (!_1jj || _1jj.sequenceID !== _1jh) return "ERR"; _1jm = Number(_1jj.timebase); _1jk = rtParNom(_1jj, [DEC_COPIE]); for (_1jl = 0; _1jl < _1jk.length; _1jl++) if (Math.abs(Number(_1jk[_1jl].c.start.ticks) - Number(_1ji)) < _1jm / 2) _1jk[_1jl].c.remove(false, false); return "OK"; } catch (_1jn) { return "ERR:" + _1jn.toString(); } }
function decAlphaReglage() { var _1jo = rtPreset("png"), _1jp; if (!_1jo) return null; _1jp = new File(String(_1jo).replace("Sequence (", "Sequence with Alpha (")); return _1jp.exists && _1jp.fsName !== _1jo ? _1jp.fsName : null; }
function decImages(_1jq) {
var _1jr = app.project.activeSequence, _1js, _1jt = [], _1ju = [], _1jv = [], _1jw, _1jx, _1jy, _1jz = null, _1k0, _1k1 = "OK", _1k2;
try {
if (!_1jr || _1jr.sequenceID !== _1jq.id) return "ERR:La séquence a changé : ferme et rouvre l'effet."; _1k2 = Number(_1jr.timebase); _1k0 = Number(_1jq.x) + _1jq.de * _1k2; _1js = _1jr.videoTracks;
_1jy = _1js[_1jq.p] ? _1js[_1jq.p].clips : null; _1jx = false; for (_1jw = 0; _1jy && _1jw < _1jy.numItems; _1jw++) if (String(_1jy[_1jw].start.ticks) === _1jq.s) _1jx = true; if (!_1jx) return "ERR:Le plan découpé a bougé : ferme et rouvre l'effet.";
if (_1jq.alpha) { _1jz = decAlphaReglage(); if (!_1jz) return "ERR:Le réglage d'export PNG avec transparence est introuvable dans ce Premiere."; }
_1jy = decLa(_1jr, _1k0, _1k0 + _1jq.nb * _1k2); for (_1jw = 0; _1jw < _1jy.length; _1jw++) if (!rtOff(_1jy[_1jw])) { _1jy[_1jw].disabled = true; _1ju.push(_1jy[_1jw]); }
if (_1jq.alpha) for (_1jx = 0; _1jx < _1js.numTracks; _1jx++) if (_1jx !== _1jq.p && !_1js[_1jx].isMuted()) { _1jt.push(_1jx); _1js[_1jx].setMute(1); }
for (_1jw = 0; _1jw < _1jq.nb; _1jw++) _1jv.push(_1jq.f + (_1jq.de + _1jw)); if (!rtSuite(_1jr, _1k0, _1jq.nb, _1jv, "png", false, _1jz)) _1k1 = "ERR:Premiere n'a pas donné les images.";
} catch (_1k3) { _1k1 = "ERR:" + _1k3.toString() + " (ligne " + _1k3.line + ")"; }
for (_1jw = 0; _1jw < _1jt.length; _1jw++) try { _1js[_1jt[_1jw]].setMute(0); } catch (_1k4) {}
for (_1jw = 0; _1jw < _1ju.length; _1jw++) try { _1ju[_1jw].disabled = false; } catch (_1k5) {}
return _1k1;
}
function decSur(_1k6, _1k7) { var _1k8 = Number(_1k6.timebase), _1k9, _1ka, _1kb, _1kc; for (_1k9 = _1k6.videoTracks.numTracks - 1; _1k9 >= 0; _1k9--) { if (_1k6.videoTracks[_1k9].isMuted()) continue; _1kc = _1k6.videoTracks[_1k9].clips; for (_1ka = 0; _1ka < _1kc.numItems; _1ka++) { _1kb = _1kc[_1ka]; if (Number(_1kb.start.ticks) > _1k7 + _1k8 / 2 || Number(_1kb.end.ticks) <= _1k7 + _1k8 / 2 || _1kb.name.indexOf(DEC_NOM) === 0 || !coFilme(_1kb)) continue; return { c: _1kb, p: _1k9 }; } } return null; }
function decCoupe() {
try {
var _1kd = app.project.activeSequence, _1ke, _1kf, _1kg, _1kh, _1ki, _1kj, _1kk = [], _1kl, _1km, _1kn = "", _1ko = 0; if (!_1kd) return rtJson({ err: "Ouvre une séquence d'abord." }); _1ke = Number(_1kd.timebase); _1kf = Math.floor(Number(_1kd.getPlayerPosition().ticks) / _1ke + .01) * _1ke;
for (_1kg = 0; _1kg < _1kd.videoTracks.numTracks; _1kg++) { _1ki = _1kd.videoTracks[_1kg].clips; for (_1kh = 0; _1kh < _1ki.numItems; _1kh++) { _1kj = Number(_1ki[_1kh].start.ticks); if (Math.abs(_1kj - _1kf) < 12.5 * _1ke && _1ki[_1kh].name.indexOf(DEC_NOM) !== 0) _1kk.push(_1kj); } } _1kk.sort(function (_1kp, _1kq) { return Math.abs(_1kp - _1kf) - Math.abs(_1kq - _1kf); });
for (_1kh = 0; _1kh < _1kk.length; _1kh++) { _1kl = decSur(_1kd, _1kk[_1kh] - _1ke); _1km = decSur(_1kd, _1kk[_1kh]); if (_1kl && _1km && Math.abs(Number(_1kl.c.end.ticks) - _1kk[_1kh]) < _1ke / 2 && Math.abs(Number(_1km.c.start.ticks) - _1kk[_1kh]) < _1ke / 2) break; }
if (_1kh >= _1kk.length) return rtJson({ err: "Mets la tête de lecture sur la coupe entre tes deux plans découpés (les deux copies découpées doivent se toucher)." });
try { _1kn = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1kr) {} try { _1ko = Number(_1kd.getSettings().workingColorSpace.transferCharacteristic); } catch (_1ks) {}
return rtJson({ id: _1kd.sequenceID, w: Number(_1kd.frameSizeHorizontal), h: Number(_1kd.frameSizeVertical), im: _1ke, fps: RT_TICKS / _1ke, k: String(_1kk[_1kh]), p: _1kl.p, s: String(_1kl.c.start.ticks), nom: _1kl.c.name, p2: _1km.p, s2: String(_1km.c.start.ticks), nom2: _1km.c.name, av: Math.round((_1kk[_1kh] - Number(_1kl.c.start.ticks)) / _1ke), ap: Math.round((Number(_1km.c.end.ticks) - _1kk[_1kh]) / _1ke), dossier: _1kn, hdr: _1ko === 16 || _1ko === 18 });
} catch (_1kt) { return rtJson({ err: _1kt.toString() + " (ligne " + _1kt.line + ")" }); }
}
function decFondInfo() {
try {
var _1ku = app.project.activeSequence, _1kv, _1kw = 0; if (!_1ku) return rtJson({ err: "Ouvre une séquence d'abord." }); _1kv = decSource(_1ku); if (!_1kv) return rtJson({ err: "Mets la tête de lecture sur le plan qui servira de décor." });
try { _1kw = Number(_1ku.getSettings().workingColorSpace.transferCharacteristic); } catch (_1kx) {}
return rtJson({ id: _1ku.sequenceID, x: String(_1kv.x), s: String(_1kv.c.start.ticks), nom: _1kv.c.name, fps: RT_TICKS / _1kv.im, w: Number(_1ku.frameSizeHorizontal), h: Number(_1ku.frameSizeVertical), reste: Math.round((Number(_1kv.c.end.ticks) - _1kv.x) / _1kv.im), hdr: _1kw === 16 || _1kw === 18 });
} catch (_1ky) { return rtJson({ err: _1ky.toString() + " (ligne " + _1ky.line + ")" }); }
}
function decFondPrend(_1kz) {
var _1l0 = [], _1l1, _1l2, _1l3 = [], _1l4 = "OK", _1l5, _1l6, _1l7;
try {
_1l5 = app.project.activeSequence; if (!_1l5 || _1l5.sequenceID !== _1kz.id) return "ERR:La séquence a changé, recommence."; _1l7 = Number(_1l5.timebase); _1l6 = Number(_1kz.x) + _1kz.de * _1l7;
_1l2 = decLa(_1l5, _1l6, _1l6 + _1kz.nb * _1l7); for (_1l1 = 0; _1l1 < _1l2.length; _1l1++) if (!rtOff(_1l2[_1l1])) { _1l2[_1l1].disabled = true; _1l0.push(_1l2[_1l1]); }
for (_1l1 = 0; _1l1 < _1kz.nb; _1l1++) _1l3.push(_1kz.f + (_1kz.de + _1l1)); if (!rtSuite(_1l5, _1l6, _1kz.nb, _1l3, "jpg")) _1l4 = "ERR:Premiere n'a pas donné les images de ce plan.";
} catch (_1l8) { _1l4 = "ERR:" + _1l8.toString() + " (ligne " + _1l8.line + ")"; }
for (_1l1 = 0; _1l1 < _1l0.length; _1l1++) try { _1l0[_1l1].disabled = false; } catch (_1l9) {}
return _1l4;
}
function decRevient(_1la, _1lb) { try { if (!app.project.activeSequence || app.project.activeSequence.sequenceID !== _1la) app.project.openSequence(_1la); var _1lc = app.project.activeSequence; if (!_1lc || _1lc.sequenceID !== _1la) return "ERR:Rouvre la séquence du plan découpé."; _1lc.setPlayerPosition(String(_1lb)); return "OK"; } catch (_1ld) { return "ERR:" + _1ld.toString(); } }
var CAL_NOM = "FISHEYE · à étirer";
function calPose(_1le) {
var _1lf = null;
try {
var _1lg = app.project.activeSequence, _1lh, _1li, _1lj, _1lk, _1ll, _1lm, _1ln, _1lo, _1lp, _1lq = null, _1lr, _1ls, _1lt, _1lu, _1lv, _1lw, _1lx, _1ly = 0; if (!_1lg) return "ERR:Ouvre une séquence d'abord."; _1lh = Number(_1lg.timebase); _1lv = Number(_1lg.frameSizeHorizontal); _1lw = Number(_1lg.frameSizeVertical); _1ln = rtModele(_1lg); if (!_1ln) return "ERR:Calque modèle absent.";
_1li = Math.floor(Number(_1lg.getPlayerPosition().ticks) / _1lh + .01) * _1lh; for (_1lk = 0; _1lk < _1lg.videoTracks.numTracks; _1lk++) for (_1ll = 0; _1ll < _1lg.videoTracks[_1lk].clips.numItems; _1ll++) _1ly = Math.max(_1ly, Number(_1lg.videoTracks[_1lk].clips[_1ll].end.ticks));
if (_1ly <= _1li + _1lh / 2) return "ERR:Mets la tête de lecture sur la vidéo."; _1lj = Math.min(_1ly, _1li + Math.round(_1le.sec * RT_TICKS / _1lh) * _1lh); _1lo = d3Pistes(_1lg, _1li, _1lj, 1); if (!_1lo) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1lp = _1lg.videoTracks[_1lo[0]];
_1ln.setInPoint(RT_REPERE + 60, 4); _1ln.setOutPoint(RT_REPERE + 60 + (_1lj - _1li) / RT_TICKS, 4); _1lp.overwriteClip(_1ln, rtT(_1li)); for (_1lk = 0; _1lk < _1lp.clips.numItems; _1lk++) if (Math.abs(Number(_1lp.clips[_1lk].start.ticks) - _1li) < _1lh / 2) _1lf = _1lp.clips[_1lk]; if (!_1lf) return "ERR:Calque non posé."; if (Math.abs(Number(_1lf.end.ticks) - _1lj) > _1lh / 2) _1lf.end = rtT(_1lj); _1lf.name = CAL_NOM;
app.enableQE(); _1lr = qe.project.getActiveSequence().getVideoTrackAt(_1lo[0]); for (_1lm = 0; _1lm < _1lr.numItems; _1lm++) { _1lk = _1lr.getItemAt(_1lm); if (_1lk && _1lk.type === "Clip" && String(_1lk.start.ticks) === String(_1lf.start.ticks)) _1lq = _1lk; } if (!_1lq) { _1lf.remove(false, false); return "ERR:Calque introuvable."; }
for (_1lm = 0; _1lm < _1le.fx.length; _1lm++) {
_1lt = _1lf.components.numItems; for (_1ll = 0; _1ll < _1le.fx[_1lm].n.length && _1lf.components.numItems === _1lt; _1ll++) try { _1ls = qe.project.getVideoEffectByName(_1le.fx[_1lm].n[_1ll]); if (_1ls) _1lq.addVideoEffect(_1ls); } catch (_1m3) {}
_1lu = _1lf.components.numItems === _1lt + 1 ? _1lf.components[2] : null; if (!_1lu || _1lu.matchName !== _1le.fx[_1lm].m) { if (_1le.fx[_1lm].plus) { if (_1lu) { _1lf.remove(false, false); return "ERR:Effet inattendu : " + _1lu.matchName; } continue; } _1lf.remove(false, false); return "ERR:Effet absent de ce Premiere : " + _1le.fx[_1lm].n[0]; }
_1lx = _1le.fx[_1lm].v; for (_1ll = 0; _1ll < _1lx.length; _1ll++) if (_1lx[_1ll][1] === "noir") _1lu.properties[_1lx[_1ll][0]].setColorValue(255, 0, 0, 0, false); else _1lu.properties[_1lx[_1ll][0]].setValue(_1lx[_1ll][1], _1ll === _1lx.length - 1);
_1lx = _1le.fx[_1lm].cles || []; for (_1ll = 0; _1ll < _1lx.length; _1ll++) { var _1lz = _1lu.properties[_1lx[_1ll][0]], _1m0, _1m1; _1lz.setTimeVarying(true); for (_1m0 = 0; _1m0 < _1lx[_1ll][1].length; _1m0++) { _1m1 = new Time(); _1m1.seconds = _1lf.inPoint.seconds + _1lx[_1ll][1][_1m0][0]; _1lz.addKey(_1m1); _1lz.setValueAtKey(_1m1, _1lx[_1ll][1][_1m0][1], false); } }
}
try { var _1m2 = _1lg.getSelection(); for (_1lk = 0; _1m2 && _1lk < _1m2.length; _1lk++) _1m2[_1lk].setSelected(false, false); _1lf.setSelected(true, true); } catch (_1m4) {}
return "OK:" + _1lo[0] + "/" + Math.round((_1lj - _1li) / _1lh);
} catch (_1m5) { try { if (_1lf) _1lf.remove(false, false); } catch (_1m6) {} return "ERR:" + _1m5.toString() + " (ligne " + _1m5.line + ")"; }
}
function decPose(_1m7) {
var _1m8 = null;
try {
var _1m9 = app.project.activeSequence, _1ma, _1mb, _1mc, _1md, _1me, _1mf, _1mg, _1mh; if (!_1m9 || _1m9.sequenceID !== _1m7.id) return "ERR:La séquence a changé."; _1ma = Number(_1m9.timebase); _1mb = Number(_1m7.x); _1mc = _1mb + _1m7.n * _1ma;
_1mg = poItem(_1m7.f, true, RT_TICKS / _1ma); if (!_1mg) return "ERR:Images introuvables."; try { _1mg.setOverrideColorSpace(_1m9.getSettings().workingColorSpace); } catch (_1mi) {}
_1mh = decLa(_1m9, _1mb, _1mc); for (_1md = 0; _1md < _1mh.length; _1md++) _1mh[_1md].remove(false, false); _1mf = d3Pistes(_1m9, _1mb, _1mc, 1); if (!_1mf) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1me = _1m9.videoTracks[_1mf[0]];
_1mg.setInPoint(0, 4); _1mg.setOutPoint((_1m7.n - .25) * _1ma / RT_TICKS, 4); _1me.overwriteClip(_1mg, rtT(_1mb)); for (_1md = 0; _1md < _1me.clips.numItems; _1md++) if (Math.abs(Number(_1me.clips[_1md].start.ticks) - _1mb) < _1ma / 2) _1m8 = _1me.clips[_1md]; if (!_1m8) return "ERR:Effet non posé.";
_1m8.end = rtT(_1mc); if (Math.abs(Number(_1m8.end.ticks) - _1mc) > _1ma / 2) { _1m8.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1m8.name = DEC_NOM + _1m7.nom; return "OK:" + _1mf[0];
} catch (_1mj) { try { if (_1m8) _1m8.remove(false, false); } catch (_1mk) {} return "ERR:" + _1mj.toString() + " (ligne " + _1mj.line + ")"; }
}
function decEnleve() { try { var _1ml = app.project.activeSequence, _1mm, _1mn, _1mo, _1mp; if (!_1ml) return "ERR:Ouvre une séquence d'abord."; _1mn = Number(_1ml.timebase); _1mm = Number(_1ml.getPlayerPosition().ticks); _1mo = decLa(_1ml, _1mm, _1mm + _1mn); for (_1mp = 0; _1mp < _1mo.length; _1mp++) _1mo[_1mp].remove(false, true); return "OK:" + _1mo.length; } catch (_1mq) { return "ERR:" + _1mq.toString(); } }
var ST_NOM = "SOUS-TITRES · ";
function stInfo() {
try {
var _1mr = app.project.activeSequence, _1ms, _1mt = "", _1mu = 0, _1mv = 0; if (!_1mr) return rtJson({ err: "Ouvre une séquence d'abord." }); _1ms = Number(_1mr.timebase);
try { _1mt = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1mw) {} if (!app.project.path) _1mt = ""; try { _1mu = Number(_1mr.getSettings().workingColorSpace.transferCharacteristic); } catch (_1mx) {} try { _1mv = Number(_1mr.zeroPoint) / RT_TICKS; } catch (_1my) {}
return rtJson({ id: _1mr.sequenceID, w: Number(_1mr.frameSizeHorizontal), h: Number(_1mr.frameSizeVertical), im: _1ms, fps: RT_TICKS / _1ms, x: String(_1mr.getPlayerPosition().ticks), zero: _1mv || 0, dossier: _1mt, hdr: _1mu === 16 || _1mu === 18 });
} catch (_1mz) { return rtJson({ err: _1mz.toString() + " (ligne " + _1mz.line + ")" }); }
}
function stChemin(_1n0) { try { return rtChemin(_1n0.projectItem.getMediaPath()).replace(/\\/g, "/"); } catch (_1n1) { return ""; } }
function stPoses(_1n2, _1n3) { var _1n4 = rtParNom(_1n2, [ST_NOM]), _1n5 = [], _1n6, _1n7; for (_1n6 = 0; _1n6 < _1n4.length; _1n6++) { _1n7 = stChemin(_1n4[_1n6].c); if (_1n7.indexOf("/" + _1n3 + "/") >= 0) _1n5.push({ c: _1n4[_1n6].c, p: _1n4[_1n6].p, f: _1n7 }); } return _1n5; }
function stVue(_1n8) {
var _1n9 = [], _1na, _1nb = "OK", _1nc, _1nd = Number(_1n8.x), _1ne, _1nf;
try {
_1nf = app.project.activeSequence; if (!_1nf || _1nf.sequenceID !== _1n8.id) return "NON"; if (Math.abs(Number(_1nf.getPlayerPosition().ticks) - _1nd) > 1) _1nf.setPlayerPosition(String(_1nd));
_1nc = rtParNom(_1nf, [ST_NOM]); for (_1na = 0; _1na < _1nc.length; _1na++) { _1ne = _1nc[_1na].c; if (!rtOff(_1ne) && Number(_1ne.start.ticks) <= _1nd && Number(_1ne.end.ticks) > _1nd) { _1ne.disabled = true; _1n9.push(_1ne); } } app.enableQE(); lumPhoto(_1n8.f);
} catch (_1ng) { _1nb = "ERR:" + _1ng.toString(); }
for (_1na = 0; _1na < _1n9.length; _1na++) try { _1n9[_1na].disabled = false; } catch (_1nh) {} return _1nb;
}
function stPrepare(_1ni) {
try {
var _1nj = app.project.activeSequence, _1nk, _1nl, _1nm, _1nn, _1no = {}, _1np = [], _1nq = -1, _1nr, _1ns, _1nt, _1nu, _1nv; if (!_1nj || _1nj.sequenceID !== _1ni.id) return "ERR:La séquence a changé."; _1nn = Number(_1nj.timebase); _1nk = stPoses(_1nj, _1ni.set);
function _1nw(_1nx) { return _1nx.substr(_1nx.lastIndexOf("/") + 1); }
for (_1nl = 0; _1nl < _1nk.length; _1nl++) if (_1nj.videoTracks[_1nk[_1nl].p].isLocked()) return "ERR:La piste V" + (_1nk[_1nl].p + 1) + " est verrouillée.";
for (_1nl = 0; _1nl < _1nk.length; _1nl++) {
_1nr = false; _1ns = _1nk[_1nl].c;
for (_1nm = 0; _1nm < _1ni.L.length && !_1nr; _1nm++) if (!_1no[_1nm] && _1nw(_1nk[_1nl].f) === _1nw(_1ni.L[_1nm].f) && Math.abs(Number(_1ns.start.ticks) - Number(_1ni.L[_1nm].x)) < _1nn / 2 && Math.abs(Number(_1ns.end.ticks) - Number(_1ni.L[_1nm].x) - _1ni.L[_1nm].n * _1nn) < _1nn / 2) { _1nr = true; _1no[_1nm] = 1; }
if (_1nr || _1nq < 0) _1nq = _1nk[_1nl].p; if (!_1nr) _1ns.remove(false, false);
}
for (_1nm = 0; _1nm < _1ni.L.length; _1nm++) if (!_1no[_1nm]) _1np.push(_1nm);
if (_1nq < 0) { _1nu = Number(_1ni.L[0].x); _1ns = _1ni.L[_1ni.L.length - 1]; _1nv = Number(_1ns.x) + _1ns.n * _1nn; _1nt = d3Pistes(_1nj, _1nu, _1nv, 1); if (!_1nt) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1nq = _1nt[0]; }
return "OK:" + rtJson({ manque: _1np, p: _1nq });
} catch (_1ny) { return "ERR:" + _1ny.toString() + " (ligne " + _1ny.line + ")"; }
}
function stItem(_1nz, _1o0) {
var _1o1 = app.project.rootItem, _1o2 = null, _1o3, _1o4 = new File(_1nz).fsName, _1o5 = null, _1o6; for (_1o3 = 0; _1o3 < _1o1.children.numItems; _1o3++) if (_1o1.children[_1o3].name === "RED SOUS-TITRES" && _1o1.children[_1o3].type === 2) _1o2 = _1o1.children[_1o3]; if (!_1o2) _1o2 = _1o1.createBin("RED SOUS-TITRES");
function _1o7() { for (var _1o8 = _1o2.children.numItems - 1; _1o8 >= 0; _1o8--) try { if (rtMeme(_1o2.children[_1o8].getMediaPath(), _1o4)) return _1o2.children[_1o8]; } catch (_1o9) {} return null; }
_1o5 = _1o7(); if (_1o5) return _1o5; if (!new File(_1nz).exists) return null; app.project.importFiles([_1o4], true, _1o2, true); _1o5 = _1o7(); if (!_1o5) return null;
_1o6 = _1o5.getFootageInterpretation(); if (Math.abs(_1o6.frameRate - _1o0) > 0.0005) { _1o6.frameRate = _1o0; _1o5.setFootageInterpretation(_1o6); } try { _1o5.setScaleToFrameSize(); } catch (_1oa) {} return _1o5;
}
function stPoseUn(_1ob) {
var _1oc = null;
try {
var _1od = app.project.activeSequence, _1oe, _1of, _1og, _1oh, _1oi, _1oj, _1ok, _1ol; if (!_1od || _1od.sequenceID !== _1ob.id) return "ERR:La séquence a changé."; _1oe = Number(_1od.timebase); _1of = Number(_1ob.x); _1og = _1of + _1ob.n * _1oe;
_1ok = stItem(_1ob.f, RT_TICKS / _1oe); if (!_1ok) return "ERR:Images introuvables."; try { _1ok.setOverrideColorSpace(_1od.getSettings().workingColorSpace); } catch (_1om) {}
_1oi = _1od.videoTracks[_1ob.p]; _1ol = !!_1oi && !_1oi.isLocked(); for (_1oh = 0; _1ol && _1oh < _1oi.clips.numItems; _1oh++) if (Number(_1oi.clips[_1oh].start.ticks) < _1og - _1oe / 2 && Number(_1oi.clips[_1oh].end.ticks) > _1of + _1oe / 2) _1ol = false;
if (!_1ol) { _1oj = d3Pistes(_1od, _1of, _1og, 1); if (!_1oj) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1oi = _1od.videoTracks[_1oj[0]]; }
_1ok.setInPoint(0, 4); _1ok.setOutPoint((_1ob.n - .25) * _1oe / RT_TICKS, 4); _1oi.overwriteClip(_1ok, rtT(_1of)); for (_1oh = 0; _1oh < _1oi.clips.numItems; _1oh++) if (Math.abs(Number(_1oi.clips[_1oh].start.ticks) - _1of) < _1oe / 2) _1oc = _1oi.clips[_1oh]; if (!_1oc) return "ERR:Phrase non posée.";
_1oc.end = rtT(_1og); if (Math.abs(Number(_1oc.end.ticks) - _1og) > _1oe / 2) { _1oc.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1oc.name = _1ob.nom; return "OK";
} catch (_1on) { try { if (_1oc) _1oc.remove(false, false); } catch (_1oo) {} return "ERR:" + _1on.toString() + " (ligne " + _1on.line + ")"; }
}
function stEnleve(_1op) { try { var _1oq = app.project.activeSequence, _1or, _1os; if (!_1oq) return "ERR:Ouvre une séquence d'abord."; _1or = stPoses(_1oq, _1op); for (_1os = 0; _1os < _1or.length; _1os++) _1or[_1os].c.remove(false, false); return "OK:" + _1or.length; } catch (_1ot) { return "ERR:" + _1ot.toString(); } }
function mirInfo() {
try {
var _1ou = [], _1ov = ""; try { _1ov = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1ox) {}
function _1ow(_1oy) { for (var _1oz = 0; _1oz < _1oy.children.numItems; _1oz++) { var _1p0 = _1oy.children[_1oz]; if (_1p0.type === 2) _1ow(_1p0); else if (_1p0.type === 1) try { var _1p1 = _1p0.getMediaPath(); if (_1p1 && _1ou.length < 5000) _1ou.push(rtChemin(_1p1)); } catch (_1p2) {} } }
_1ow(app.project.rootItem); return rtJson({ dossier: _1ov, medias: _1ou });
} catch (_1p3) { return rtJson({ err: _1p3.toString() }); }
}
function mirImporte(_1p4) {
try {
var _1p5 = app.project.rootItem, _1p6 = null, _1p7, _1p8 = {}, _1p9 = null, _1pa = app.project.sequences, _1pb = 0; for (_1p7 = 0; _1p7 < _1pa.numSequences; _1p7++) _1p8[_1pa[_1p7].sequenceID] = 1;
for (_1p7 = 0; _1p7 < _1p5.children.numItems; _1p7++) if (_1p5.children[_1p7].name === "MIROIR" && _1p5.children[_1p7].type === 2) _1p6 = _1p5.children[_1p7]; if (!_1p6) _1p6 = _1p5.createBin("MIROIR");
app.project.importFiles([new File(_1p4).fsName], true, _1p6, false); _1pa = app.project.sequences; for (_1p7 = 0; _1p7 < _1pa.numSequences; _1p7++) if (!_1p8[_1pa[_1p7].sequenceID]) _1p9 = _1pa[_1p7];
if (!_1p9) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1p9.sequenceID); var _1pc = 0, _1pd, _1pe;
for (_1pd = 0; _1pd < _1p9.videoTracks.numTracks; _1pd++) for (_1pe = 0; _1pe < _1p9.videoTracks[_1pd].clips.numItems; _1pe++) { _1pc++; try { if (_1p9.videoTracks[_1pd].clips[_1pe].projectItem.isOffline()) _1pb++; } catch (_1pf) {} }
return "OK:" + _1pc + "/" + _1pb + "/" + _1p9.name;
} catch (_1pg) { return "ERR:" + _1pg.toString() + " (ligne " + _1pg.line + ")"; }
}
function mirDuree(_1ph) { var _1pi; try { _1pi = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1ph.getProjectColumnsMetadata())); } catch (_1pj) {} return _1pi ? Number(_1pi[1]) / RT_TICKS : 0; }
function mirFilm(_1pk) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1pk); }
function mirSequence(_1pl) {
try {
var _1pm = app.project.activeSequence, _1pn = [], _1po = [], _1pp = [], _1pq = [], _1pr = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1ps = {}, _1pt = {}, _1pu = {}, _1pv, _1pw, _1px, _1py, _1pz, _1q0 = [], _1q1 = 0; if (!_1pm) return "ERR:Ouvre d'abord une séquence.";
function _1q2(_1q4, _1q5) {
var _1q6 = rtChemin(_1q5).toLowerCase(), _1q7, _1q8, _1q9 = 1; if (_1pt[_1q6] !== undefined) return _1pt[_1q6]; _1q7 = rtChemin(_1q5).replace(/\\/g, "/").split("/"); _1q8 = _1q7[_1q7.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1py = _1q8; while (_1pu[_1py.toLowerCase()]) _1py = _1q8 + " (" + (++_1q9) + ")"; _1pu[_1py.toLowerCase()] = 1;
_1po.push({ nom: _1py, chemin: rtChemin(_1q5), id: String(_1q4.nodeId), duree: mirDuree(_1q4), dossier: _1q7.length > 1 ? _1q7[_1q7.length - 2] : "" }); return _1pt[_1q6] = _1po.length - 1;
}
for (_1pv = 0; _1pv < _1pm.videoTracks.numTracks; _1pv++) for (_1pw = 0; _1pw < _1pm.videoTracks[_1pv].clips.numItems; _1pw++) {
_1px = _1pm.videoTracks[_1pv].clips[_1pw]; if (lumEst(_1px) || poEst(_1px) || d3Est(_1px) || rtEstRed(_1px) || rtAdj(_1px)) { _1pr.effets++; continue; } try { if (_1px.projectItem && _1px.projectItem.isSequence()) { _1pr.sequences++; continue; } } catch (_1qa) {}
_1pz = expMedia(_1px); if (!_1pz) { if (expTexte(_1px)) _1pr.textes++; else _1pr.images++; continue; } if (!mirFilm(_1pz)) { _1pr.images++; continue; } try { if (_1px.projectItem.isOffline()) { _1pr.absents++; continue; } } catch (_1qb) {}
var _1q3 = 1; try { _1q3 = Math.abs(Number(_1px.getSpeed())) || 1; if (_1px.isSpeedReversed()) _1pr.inverses++; } catch (_1qc) {}
_1pp.push({ m: _1q2(_1px.projectItem, _1pz), p: _1pv + 1, d: _1px.start.seconds, f: _1px.end.seconds, e: _1px.inPoint.seconds * _1q3, v: Math.round(_1q3 * 10000) / 100, x: rtOff(_1px) || _1pm.videoTracks[_1pv].isMuted() ? 1 : 0 });
}
if (_1pl) (function _1qd(_1qe) { for (var _1qf = 0; _1qf < _1qe.children.numItems; _1qf++) { var _1qg = _1qe.children[_1qf], _1qh; if (_1qg.type === 2) { _1qd(_1qg); continue; } if (_1qg.type !== 1) continue; try { if (_1qg.isSequence() || _1qg.isOffline()) continue; _1qh = _1qg.getMediaPath(); if (_1qh && mirFilm(_1qh) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1qh) && !/^RED /.test(_1qe.name) && _1po.length < 400) _1q2(_1qg, _1qh); } catch (_1qi) {} } })(app.project.rootItem);
for (_1pv = 0; _1pv < _1pm.audioTracks.numTracks; _1pv++) if (!_1pm.audioTracks[_1pv].isMuted()) for (_1pw = 0; _1pw < _1pm.audioTracks[_1pv].clips.numItems; _1pw++) { _1px = _1pm.audioTracks[_1pv].clips[_1pw]; if (rtOff(_1px)) continue; _1pz = expMedia(_1px); if (_1pz && !mirFilm(_1pz) && _1px.start.seconds < .001 && _1px.inPoint.seconds < .001) { _1pz = rtChemin(_1pz); for (_1py = 0; _1py < _1q0.length; _1py++) if (_1q0[_1py] === _1pz) break; if (_1py === _1q0.length) _1q0.push(_1pz); } else _1q1++; }
try { _1pz = _1pm.markers.getFirstMarker(); while (_1pz && _1pq.length < 3000) { _1pq.push([_1pz.start.seconds, _1pz.name]); _1pz = _1pm.markers.getNextMarker(_1pz); } } catch (_1qj) {}
return rtJson({ id: _1pm.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1pm.name, w: Number(_1pm.frameSizeHorizontal), h: Number(_1pm.frameSizeVertical), fps: RT_TICKS / Number(_1pm.timebase), fin: Number(_1pm.end) / RT_TICKS, M: _1po, C: _1pp, K: _1pq, X: _1pr, musique: _1q0.length === 1 && !_1q1 ? _1q0[0] : "" });
} catch (_1qk) { return "ERR:" + _1qk.toString() + " (ligne " + _1qk.line + ")"; }
}
function mirPresets(_1ql) {
var _1qm = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1qn = [_1qm + "/MediaIO", _1qm + "/Contents/MediaIO", _1qm.replace(/\/[^\/]*$/, "") + "/MediaIO", _1qm.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1qo, _1qp, _1qq; for (_1qp = 0; _1qp < _1ql.length; _1qp++) for (_1qo = 0; _1qo < _1qn.length; _1qo++) { _1qq = new File(_1qn[_1qo] + "/systempresets/" + _1ql[_1qp]); if (_1qq.exists) return _1qq; } return null;
}
function mirSon(_1qr, _1qs) {
var _1qt = app.project.activeSequence, _1qu = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1qv, _1qw; if (!_1qt || _1qt.sequenceID !== _1qr) return "ERR:La séquence a changé, recommence."; if (!_1qu) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1qw = new File(_1qs); _1qv = _1qt.exportAsMediaDirect(_1qw.fsName, _1qu.fsName, 0); _1qw = new File(_1qw.fsName); return _1qw.exists && _1qw.length > 1000 ? "OK:" + _1qw.length : "ERR:Le son n'est pas sorti (" + _1qv + ")."; } catch (_1qx) { return "ERR:" + _1qx.toString(); }
}
function mirTailles(_1qy) { var _1qz = [], _1r0, _1r1; for (_1r0 = 0; _1r0 < _1qy.length; _1r0++) { _1r1 = new File(_1qy[_1r0]); _1qz.push(_1r1.exists ? _1r1.length : 0); } return rtJson(_1qz); }
function mirRange(_1r2, _1r3) { try { var _1r4 = new File(_1r2), _1r5 = new File(_1r3), _1r6 = _1r4.length; if (_1r5.exists) _1r5.remove(); if (!_1r4.copy(_1r5.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1r4.error; _1r5 = new File(_1r5.fsName); if (_1r5.length !== _1r6) return "ERR:Copie incomplète : disque plein ?"; _1r4.remove(); return "OK"; } catch (_1r7) { return "ERR:" + _1r7.toString(); } }
function mirCopie(_1r8, _1r9, _1ra) {
var _1rb = app.project.activeSequence, _1rc = null, _1rd = null, _1re, _1rf = {}, _1rg = app.project.sequences, _1rh = "ERR:Copie impossible.", _1ri, _1rj, _1rk, _1rl, _1rm, _1rn, _1ro, _1rp, _1rq, _1rr = false; if (!_1rb || _1rb.sequenceID !== _1r8) return "ERR:La séquence a changé, recommence.";
(function _1rt(_1ru) { for (var _1rv = 0; _1rv < _1ru.children.numItems && !_1rc; _1rv++) { var _1rw = _1ru.children[_1rv]; if (_1rw.type === 2) _1rt(_1rw); else if (String(_1rw.nodeId) === _1r9) _1rc = _1rw; } })(app.project.rootItem); if (!_1rc) return "ERR:Rush introuvable dans le projet.";
try {
_1rp = _1rc.getInPoint(); _1rq = _1rc.getOutPoint(); _1rl = mirDuree(_1rc); if (_1rl && (_1rp.seconds > .001 || _1rq.seconds < _1rl - .05)) { _1rr = true; _1rc.clearInPoint(); _1rc.clearOutPoint(); }
for (_1re = 0; _1re < _1rg.numSequences; _1re++) _1rf[_1rg[_1re].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1rc], app.project.rootItem); _1rg = app.project.sequences; for (_1re = 0; _1re < _1rg.numSequences; _1re++) if (!_1rf[_1rg[_1re].sequenceID]) _1rd = _1rg[_1re]; if (!_1rd) throw new Error("séquence provisoire non créée");
_1rn = Number(_1rd.frameSizeHorizontal); _1ro = Number(_1rd.frameSizeVertical); _1rm = Math.min(1, 432 / Math.min(_1rn, _1ro)); _1rj = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1rj) throw new Error("réglage de base introuvable dans ce Premiere");
_1rj.encoding = "UTF-8"; _1rj.open("r"); _1rk = _1rj.read(); _1rj.close();
function _1rs(_1rx, _1ry) { var _1rz = _1rk.indexOf(">" + _1rx + "<"), _1s0 = _1rk.lastIndexOf("<ExporterParam ", _1rz), _1s1 = _1rk.indexOf("</ExporterParam>", _1rz), _1s2 = _1rz < 0 ? -1 : _1rk.indexOf("<ParamValue>", _1s0); if (_1s2 < 0 || _1s2 > _1s1) throw new Error("réglage " + _1rx); _1rk = _1rk.substring(0, _1s2 + 12) + _1ry + _1rk.substring(_1rk.indexOf("</ParamValue>", _1s2)); }
_1rs("ADBEVideoWidth", Math.round(_1rn * _1rm / 2) * 2); _1rs("ADBEVideoHeight", Math.round(_1ro * _1rm / 2) * 2); _1rs("ADBEVideoFPS", String(_1rd.timebase)); _1rs("ADBEVideoTargetBitrate", "2."); try { _1rs("ADBEVideoMaxBitrate", "3."); } catch (_1s3) {}
_1rl = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1rl.encoding = "UTF-8"; _1rl.open("w"); _1rl.write(_1rk); _1rl.close(); _1ri = new File(_1ra); if (_1ri.exists) _1ri.remove();
_1rh = _1rd.exportAsMediaDirect(_1ri.fsName, _1rl.fsName, 0); _1ri = new File(_1ri.fsName); _1rh = _1ri.exists && _1ri.length > 1000 ? "OK:" + rtJson({ o: _1ri.length, w: _1rn, h: _1ro, fps: RT_TICKS / Number(_1rd.timebase), son: _1rd.audioTracks.numTracks && _1rd.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1rh + ").";
} catch (_1s4) { _1rh = "ERR:" + _1s4.toString() + " (ligne " + _1s4.line + ")"; }
try { if (_1rd) app.project.deleteSequence(_1rd); } catch (_1s5) {} try { if (_1rr) { _1rc.setInPoint(_1rp.seconds, 4); _1rc.setOutPoint(_1rq.seconds, 4); } } catch (_1s6) {} try { app.project.openSequence(_1r8); } catch (_1s7) {}
return _1rh;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1s8) {
var _1s9 = Number(_1s8.getPlayerPosition().ticks), _1sa, _1sb, _1sc, _1sd = [], _1se = []; for (_1sa = 0; _1sa < _1s8.videoTracks.numTracks; _1sa++) for (_1sb = 0; _1sb < _1s8.videoTracks[_1sa].clips.numItems; _1sb++) { _1sc = _1s8.videoTracks[_1sa].clips[_1sb]; if (Number(_1sc.start.ticks) > _1s9 || Number(_1sc.end.ticks) <= _1s9 || !coFilme(_1sc)) continue; _1sd.push({ c: _1sc, p: _1sa }); if (_1sc.isSelected()) _1se.push({ c: _1sc, p: _1sa }); }
if (_1se.length === 1 && _1se[0].p > 0) return _1se[0]; return _1sd.length > 1 ? _1sd[_1sd.length - 1] : null;
}
function silLa(_1sf, _1sg) { var _1sh = rtParNom(_1sf, [SIL_NOM]), _1si, _1sj = []; for (_1si = 0; _1si < _1sh.length; _1si++) if (Number(_1sh[_1si].c.start.ticks) <= _1sg && Number(_1sh[_1si].c.end.ticks) > _1sg) _1sj.push(_1sh[_1si].c); return _1sj; }
function silEnleve() { try { var _1sk = app.project.activeSequence, _1sl, _1sm; if (!_1sk) return "ERR:Ouvre une séquence d'abord."; _1sl = silLa(_1sk, Number(_1sk.getPlayerPosition().ticks)); for (_1sm = _1sl.length - 1; _1sm >= 0; _1sm--) _1sl[_1sm].remove(false, false); return "OK:" + _1sl.length; } catch (_1sn) { return "ERR:" + _1sn.toString(); } }
function silDecoupe(_1so, _1sp) {
var _1sq = "", _1sr, _1ss = app.project.rootItem, _1st = null, _1su, _1sv, _1sw = [], _1sx = [], _1sy = Number(_1so.getInPoint()), _1sz = Number(_1so.getOutPoint()), _1t0; try { _1sq = String(_1sp.c.nodeId); } catch (_1t1) {}
_1sr = "RED DECOUPE " + _1sq + " " + Math.round(_1sp.c.start.seconds * 100) + "-" + Math.round(_1sp.c.end.seconds * 100);
for (_1su = 0; _1su < _1ss.children.numItems; _1su++) if (_1ss.children[_1su].name === "RED SILHOUETTES" && _1ss.children[_1su].type === 2) _1st = _1ss.children[_1su]; if (!_1st) _1st = _1ss.createBin("RED SILHOUETTES");
try {
for (_1sv = 0; _1sv < _1so.videoTracks.numTracks; _1sv++) { _1sw.push(_1so.videoTracks[_1sv].isTargeted()); _1so.videoTracks[_1sv].setTargeted(_1sv === _1sp.p, true); } for (_1sv = 0; _1sv < _1so.audioTracks.numTracks; _1sv++) { _1sx.push(_1so.audioTracks[_1sv].isTargeted()); _1so.audioTracks[_1sv].setTargeted(false, true); }
_1so.setInPoint(rtPile(_1sp.c.start.seconds)); _1so.setOutPoint(rtPile(_1sp.c.end.seconds)); _1t0 = _1so.createSubsequence(false);
} finally {
for (_1sv = 0; _1sv < _1sw.length; _1sv++) _1so.videoTracks[_1sv].setTargeted(_1sw[_1sv], true); for (_1sv = 0; _1sv < _1sx.length; _1sv++) _1so.audioTracks[_1sv].setTargeted(_1sx[_1sv], true); _1so.setInPoint(_1sy > 0 ? rtPile(_1sy) : _1sy); _1so.setOutPoint(_1sz > 0 ? rtPile(_1sz) : _1sz);
}
if (_1t0) for (_1sv = 0; _1sv < _1t0.videoTracks.numTracks; _1sv++) if (_1t0.videoTracks[_1sv].clips.numItems && _1t0.videoTracks[_1sv].isMuted()) _1t0.videoTracks[_1sv].setMute(0);
if (!_1t0 || !_1t0.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1t0.name = _1sr; try { _1t0.projectItem.moveBin(_1st); } catch (_1t2) {} return _1t0.projectItem;
}
function silPistes(_1t3, _1t4, _1t5, _1t6) {
var _1t7 = Number(_1t3.timebase), _1t8, _1t9, _1ta, _1tb = _1t3.videoTracks.numTracks > _1t4 + 3, _1tc = _1t3.videoTracks.numTracks;
for (_1t8 = _1t4 + 1; _1tb && _1t8 <= _1t4 + 3; _1t8++) { if (_1t3.videoTracks[_1t8].isLocked() || _1t3.videoTracks[_1t8].isMuted()) _1tb = false; _1ta = _1t3.videoTracks[_1t8].clips; for (_1t9 = 0; _1tb && _1t9 < _1ta.numItems; _1t9++) if (Number(_1ta[_1t9].start.ticks) < _1t6 - _1t7 / 2 && Number(_1ta[_1t9].end.ticks) > _1t5 + _1t7 / 2) _1tb = false; }
if (!_1tb) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1t4 + 1, 0); if (_1t3.videoTracks.numTracks !== _1tc + 3) return null; for (_1t8 = _1t4 + 1; _1t8 <= _1t4 + 3; _1t8++) if (_1t3.videoTracks[_1t8].clips.numItems) return null; }
return [_1t4 + 1, _1t4 + 2, _1t4 + 3];
}
function silSons(_1td, _1te, _1tf) {
var _1tg, _1th, _1ti; for (_1tg = 0; _1tg < _1tf.length; _1tg++) _1te.getAudioTrackAt(_1tg).setLock(_1tf[_1tg]);
for (_1tg = _1td.audioTracks.numTracks - 1; _1tg >= _1tf.length; _1tg--) { _1ti = _1td.audioTracks[_1tg].clips; for (_1th = _1ti.numItems - 1; _1th >= 0; _1th--) if (_1ti[_1th].name.indexOf("RED DECOUPE") === 0 || _1ti[_1th].name.indexOf(SIL_NOM) === 0) _1ti[_1th].remove(false, false); if (!_1ti.numItems) _1te.removeAudioTrack(_1tg); }
}
function silPose(_1tj) {
var _1tk = [], _1tl = app.project.activeSequence, _1tm, _1tn, _1to, _1tp, _1tq, _1tr, _1ts, _1tt, _1tu, _1tv, _1tw, _1tx, _1ty, _1tz = [], _1u0, _1u1 = 0;
try {
if (!_1tl || _1tl.sequenceID !== _1tj.id) return "ERR:La séquence a changé."; _1tm = Number(_1tl.timebase); _1tn = Number(_1tl.getPlayerPosition().ticks); _1tn = Math.round(_1tn / _1tm) * _1tm; _1to = silChoisi(_1tl); if (!_1to) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1tw = _1tn; _1tx = Math.min(_1tw + _1tj.n * _1tm, Number(_1to.c.end.ticks)); _1tv = Math.round((_1tx - _1tw) / _1tm); if (_1tv < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1ty = (_1tw - Number(_1to.c.start.ticks)) / RT_TICKS;
_1tq = silLa(_1tl, _1tn); _1tp = silDecoupe(_1tl, _1to); for (_1ts = _1tq.length - 1; _1ts >= 0; _1ts--) _1tq[_1ts].remove(false, false);
_1tr = silPistes(_1tl, _1to.p, _1tw, _1tx); if (!_1tr) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1u0 = qe.project.getActiveSequence(); for (_1ts = 0; _1ts < _1tl.audioTracks.numTracks; _1ts++) { _1tz.push(_1tl.audioTracks[_1ts].isLocked()); _1u0.getAudioTrackAt(_1ts).setLock(true); }
for (_1tt = 0; _1tt < 3; _1tt++) {
_1tp.setInPoint(_1ty + .25 * _1tm / RT_TICKS, 4); _1tp.setOutPoint(_1ty + (_1tv - .25) * _1tm / RT_TICKS, 4); var _1u2 = _1tl.videoTracks[_1tr[_1tt]]; _1u2.overwriteClip(_1tp, rtT(_1tw)); _1tu = null; for (_1ts = 0; _1ts < _1u2.clips.numItems; _1ts++) if (Math.abs(Number(_1u2.clips[_1ts].start.ticks) - _1tw) < _1tm / 2) _1tu = _1u2.clips[_1ts]; if (!_1tu) throw new Error("Calque non posé."); _1tk.push(_1tu);
_1tu.end = rtT(_1tx); _1tu.name = SIL_NOM + ["lueur", "lumière", "personne"][_1tt]; if (_1tt === 2) continue;
var _1u3 = coPoseFx(_1tu, _1tr[_1tt], coEffet(["Teinte", "Tint"])), _1u4 = _1tt ? _1tj.sil : _1tj.halo; if (!_1u3) throw new Error("Teinte non posée."); _1u3.properties[0].setColorValue(255, _1u4[0], _1u4[1], _1u4[2], false); _1u3.properties[1].setColorValue(255, _1u4[0], _1u4[1], _1u4[2], false); _1u3.properties[2].setValue(100, false);
_1u3 = coPoseFx(_1tu, _1tr[_1tt], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1u3) throw new Error("Flou non posé."); _1u3.properties[0].setValue((_1tt ? 5 : 95) * _1tj.ech, false); _1u3.properties[2].setValue(false, false);
_1tu.components[0].properties[1].setValue(22, false); var _1u5 = _1tu.components[1].properties[0], _1u6 = _1tu.components[0].properties[0], _1u7, _1u8; _1u5.setTimeVarying(true); _1u6.setTimeVarying(true);
for (_1u8 = 0; _1u8 < _1tv; _1u8++) { _1u7 = new Time(); _1u7.seconds = _1tu.inPoint.seconds + _1u8 * _1tm / RT_TICKS; _1u5.addKey(_1u7); _1u5.setValueAtKey(_1u7, [.5 + _1tj.X[_1u8], .5], false); _1u6.addKey(_1u7); _1u6.setValueAtKey(_1u7, _1tj.O[_1u8], _1tt === 1 && _1u8 === _1tv - 1); }
}
silSons(_1tl, _1u0, _1tz);
return "OK:" + (_1tr[2] + 1) + "/" + _1tv + "/" + _1to.c.name;
} catch (_1u9) { for (_1ts = _1tk.length - 1; _1ts >= 0; _1ts--) try { _1tk[_1ts].remove(false, false); } catch (_1ua) {} if (_1u0) try { silSons(_1tl, _1u0, _1tz); } catch (_1ub) {} return "ERR:" + _1u9.toString() + " (ligne " + _1u9.line + ")"; }
}
function expInfo() {
try {
var _1uc = app.project.activeSequence, _1ud = "", _1ue, _1uf, _1ug; if (!_1uc) return "ERR:Ouvre d'abord une séquence."; try { _1ug = new File(rtChemin(app.project.path)); if (_1ug.exists) _1ud = _1ug.parent.fsName; } catch (_1uh) {}
_1ue = Number(_1uc.getInPoint()); _1uf = Number(_1uc.getOutPoint()); _1ug = Number(_1uc.end) / RT_TICKS; if (!(_1ue >= 0)) _1ue = 0; if (!(_1uf > _1ue) || _1uf > _1ug) _1uf = _1ug;
return rtJson({ id: _1uc.sequenceID, nom: _1uc.name, w: Number(_1uc.frameSizeHorizontal), h: Number(_1uc.frameSizeVertical), fps: RT_TICKS / Number(_1uc.timebase), fin: _1ug, entree: _1ue, sortie: _1uf, dossier: _1ud });
} catch (_1ui) { return "ERR:" + _1ui.toString() + " (ligne " + _1ui.line + ")"; }
}
function expTexte(_1uj) { var _1uk; try { if (_1uj.getMGTComponent && _1uj.getMGTComponent()) return true; } catch (_1ul) {} for (_1uk = 0; _1uk < _1uj.components.numItems; _1uk++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1uj.components[_1uk].matchName)) return true; return false; }
function expMedia(_1um) { try { return _1um.projectItem && _1um.projectItem.getMediaPath() || ""; } catch (_1un) { return ""; } }
function expControle(_1uo, _1up) {
try {
var _1uq = app.project.activeSequence, _1ur, _1us, _1ut, _1uu = [], _1uv = [], _1uw = [], _1ux, _1uy, _1uz, _1v0, _1v1, _1v2, _1v3, _1v4, _1v5 = 0, _1v6; if (!_1uq) return "ERR:Ouvre d'abord une séquence."; _1ur = Number(_1uq.timebase); _1us = Math.round(_1uo * RT_TICKS); _1ut = Math.round(_1up * RT_TICKS);
for (_1ux = 0; _1ux < _1uq.videoTracks.numTracks; _1ux++) {
_1v4 = _1uq.videoTracks[_1ux]; if (_1v4.isMuted()) { for (_1uy = 0, _1v6 = 0; _1uy < _1v4.clips.numItems; _1uy++) if (Number(_1v4.clips[_1uy].end.ticks) > _1us && Number(_1v4.clips[_1uy].start.ticks) < _1ut) _1v6++; if (_1v6) _1uu.push(["piste", String(_1us), _1v6, "V" + (_1ux + 1)]); continue; }
for (_1uy = 0; _1uy < _1v4.clips.numItems; _1uy++) {
_1uz = _1v4.clips[_1uy]; _1v0 = Number(_1uz.start.ticks); _1v1 = Number(_1uz.end.ticks); if (_1v1 <= _1us || _1v0 >= _1ut) continue; _1v3 = Math.max(_1v0, _1us);
if (rtOff(_1uz)) { _1uu.push(["eteint", String(_1v3), Math.round((_1v1 - _1v0) / _1ur), _1uz.name]); continue; }
if (rtAdj(_1uz)) continue; _1v2 = expMedia(_1uz); if (_1v2) try { if (_1uz.projectItem.isOffline()) _1uu.push(["absent", String(_1v3), Math.round((_1v1 - _1v0) / _1ur), _1uz.name]); } catch (_1v8) {}
if (lumEst(_1uz) || poEst(_1uz) || d3Est(_1uz)) continue; if (!_1v2 && expTexte(_1uz)) { _1uw.push([_1v0, _1v1, _1uz.name]); continue; }
_1uv.push([_1v0, _1v1]); if (_1v1 - _1v0 < _1ur * 2.5) _1uu.push(["court", String(_1v3), Math.round((_1v1 - _1v0) / _1ur), _1uz.name]);
}
}
for (_1ux = 0; _1ux < _1uq.audioTracks.numTracks; _1ux++) { if (_1uq.audioTracks[_1ux].isMuted()) continue; for (_1uy = 0; _1uy < _1uq.audioTracks[_1ux].clips.numItems; _1uy++) { _1uz = _1uq.audioTracks[_1ux].clips[_1uy]; if (rtOff(_1uz)) continue; _1v0 = Number(_1uz.start.ticks); _1v1 = Number(_1uz.end.ticks); if (_1v1 <= _1us || _1v0 >= _1ut) continue; _1v5 = Math.max(_1v5, _1v1); _1v2 = expMedia(_1uz); if (_1v2) try { if (_1uz.projectItem.isOffline()) _1uu.push(["absent", String(Math.max(_1v0, _1us)), Math.round((_1v1 - _1v0) / _1ur), _1uz.name]); } catch (_1v9) {} } }
function _1v7(_1va, _1vb) { return _1va[0] - _1vb[0]; }
_1uv.sort(_1v7); for (_1uy = 0, _1v2 = _1us; _1uy <= _1uv.length; _1uy++) { _1v0 = _1uy < _1uv.length ? _1uv[_1uy][0] : _1ut; if (_1v0 - _1v2 > _1ur * .5) _1uu.push(["vide", String(_1v2), Math.round((_1v0 - _1v2) / _1ur), ""]); if (_1uy < _1uv.length) _1v2 = Math.max(_1v2, _1uv[_1uy][1]); }
_1uw.sort(_1v7); for (_1uy = 1, _1uz = _1uw[0]; _1uy < _1uw.length; _1uy++) { _1v1 = Math.min(_1uz[1], _1uw[_1uy][1]); if (_1v1 - _1uw[_1uy][0] > _1ur * .5) _1uu.push(["textes", String(Math.max(_1uw[_1uy][0], _1us)), Math.round((_1v1 - _1uw[_1uy][0]) / _1ur), _1uw[_1uy][2]]); if (_1uw[_1uy][1] > _1uz[1]) _1uz = _1uw[_1uy]; }
if (!_1v5) _1uu.push(["muet", String(_1us), 0, ""]); else if (_1ut - _1v5 > RT_TICKS) _1uu.push(["finson", String(_1v5), Math.round((_1ut - _1v5) / _1ur), ""]);
_1uu.sort(function (_1vc, _1vd) { return Number(_1vc[1]) - Number(_1vd[1]); }); return rtJson({ id: _1uq.sequenceID, im: _1ur, L: _1uu });
} catch (_1ve) { return "ERR:" + _1ve.toString() + " (ligne " + _1ve.line + ")"; }
}
function expReglage(_1vf, _1vg) {
var _1vh = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1vi = [_1vh + "/MediaIO", _1vh + "/Contents/MediaIO", _1vh.replace(/\/[^\/]*$/, "") + "/MediaIO", _1vh.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1vj = _1vf.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1vk, _1vl, _1vm = null, _1vn, _1vo;
function _1vp(_1vq, _1vr) { var _1vs = _1vn.indexOf(">" + _1vq + "<"), _1vt = _1vn.lastIndexOf("<ExporterParam ", _1vs), _1vu = _1vn.indexOf("</ExporterParam>", _1vs), _1vv = _1vs < 0 ? -1 : _1vn.indexOf("<ParamValue>", _1vt); if (_1vv < 0 || _1vv > _1vu) throw new Error("réglage " + _1vq); _1vn = _1vn.substring(0, _1vv + 12) + _1vr + _1vn.substring(_1vn.indexOf("</ParamValue>", _1vv)); }
for (_1vl = 0; _1vl < _1vj.length && !_1vm; _1vl++) for (_1vk = 0; _1vk < _1vi.length && !_1vm; _1vk++) { _1vo = new File(_1vi[_1vk] + "/systempresets/" + _1vj[_1vl]); if (_1vo.exists) _1vm = _1vo; }
if (!_1vm) throw new Error("réglage de base introuvable dans ce Premiere");
_1vm.encoding = "UTF-8"; _1vm.open("r"); _1vn = _1vm.read(); _1vm.close(); _1vp("ADBEVideoWidth", _1vf.w); _1vp("ADBEVideoHeight", _1vf.h); _1vp("ADBEVideoFPS", String(_1vg.timebase));
if (!_1vf.master) { _1vp("ADBEVideoBitrateEncoding", 1); _1vp("ADBEVideoTargetBitrate", _1vf.debit + "."); _1vp("ADBEVideoMaxBitrate", Math.round(_1vf.debit * 1.35) + "."); }
_1vn = _1vn.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1vo = new File(Folder.temp.fsName + "/red-export-" + (_1vf.master ? "master" : _1vf.debit) + "-" + _1vf.w + "x" + _1vf.h + ".epr"); _1vo.encoding = "UTF-8"; _1vo.open("w"); _1vo.write(_1vn); _1vo.close(); if (!_1vo.exists || _1vo.length < 1000) throw new Error("réglage non écrit"); return _1vo.fsName;
}
function expFait(_1vw) {
try {
var _1vx = app.project.activeSequence, _1vy, _1vz, _1w0, _1w1 = 1, _1w2 = _1vw.master ? ".mov" : ".mp4", _1w3; if (!_1vx || _1vx.sequenceID !== _1vw.id) return "ERR:La séquence a changé, recommence.";
_1vz = new Folder(_1vw.dossier); if (!_1vz.exists && !_1vz.create()) return "ERR:Dossier impossible à créer : " + _1vw.dossier; _1vy = expReglage(_1vw, _1vx);
do { _1w0 = new File(_1vz.fsName + "/" + _1vw.nom + (_1w1 > 1 ? " " + _1w1 : "") + _1w2); _1w1++; } while (_1w0.exists);
_1w3 = _1vx.exportAsMediaDirect(_1w0.fsName, _1vy, _1vw.entre ? 1 : 0); _1w0 = new File(_1w0.fsName); if (!_1w0.exists || _1w0.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1w3 + ").";
return "OK:" + _1w0.length + "|" + _1w0.fsName;
} catch (_1w4) { return "ERR:" + _1w4.toString() + " (ligne " + _1w4.line + ")"; }
}
function expOuvre(_1w5) { try { return new Folder(_1w5).execute() ? "OK" : "ERR"; } catch (_1w6) { return "ERR:" + _1w6.toString(); } }
function macInfos() {
try {
var _1w7 = app.project.activeSequence, _1w8 = [], _1w9 = [], _1wa, _1wb, _1wc, _1wd, _1we, _1wf, _1wg; if (!_1w7) return "ERR:Ouvre d'abord une séquence.";
for (_1we = 0; _1we < 2; _1we++) { _1wd = _1we ? _1w7.audioTracks : _1w7.videoTracks; for (_1wa = 0; _1wa < _1wd.numTracks; _1wa++) for (_1wb = 0; _1wb < _1wd[_1wa].clips.numItems; _1wb++) { if (_1w8.length >= 1500) break; _1wc = _1wd[_1wa].clips[_1wb]; _1w8.push([(_1we ? "A" : "V") + (_1wa + 1), _1wc.name, Math.round(_1wc.start.seconds * 1000) / 1000, Math.round(_1wc.end.seconds * 1000) / 1000, Math.round(_1wc.inPoint.seconds * 1000) / 1000]); } }
try { _1wf = _1w7.markers.getFirstMarker(); _1wg = 0; while (_1wf && _1wg++ < 300) { _1w9.push([Math.round(_1wf.start.seconds * 1000) / 1000, _1wf.name, _1wf.comments]); _1wf = _1w7.markers.getNextMarker(_1wf); } } catch (_1wh) {}
return rtJson({ projet: app.project.name, sequence: _1w7.name, id: _1w7.sequenceID, l: Number(_1w7.frameSizeHorizontal), h: Number(_1w7.frameSizeVertical), fps: RT_TICKS / Number(_1w7.timebase), tete: _1w7.getPlayerPosition().seconds, fin: Number(_1w7.end) / RT_TICKS, entree: Number(_1w7.getInPoint()), sortie: Number(_1w7.getOutPoint()), plans: _1w8, marqueurs: _1w9 });
} catch (_1wi) { return "ERR:" + _1wi.toString() + " (ligne " + _1wi.line + ")"; }
}
function macImage(_1wj, _1wk) {
var _1wl = app.project.activeSequence, _1wm, _1wn = "OK"; if (!_1wl) return "ERR:Ouvre d'abord une séquence."; _1wm = _1wl.getPlayerPosition().ticks;
try { app.enableQE(); if (_1wj >= 0) _1wl.setPlayerPosition(String(Math.round(_1wj * RT_TICKS / Number(_1wl.timebase)) * Number(_1wl.timebase))); lumPhoto(_1wk, true); } catch (_1wo) { _1wn = "ERR:" + _1wo.toString(); }
if (_1wj >= 0) _1wl.setPlayerPosition(_1wm);
return _1wn;
}
function macVideo(_1wp, _1wq, _1wr) {
var _1ws = app.project.activeSequence, _1wt = "ERR:Export impossible.", _1wu = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1wv, _1ww, _1wx, _1wy = null, _1wz, _1x0, _1x1, _1x2; if (!_1ws) return "ERR:Ouvre d'abord une séquence.";
_1x2 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1wv = [_1x2 + "/MediaIO", _1x2 + "/Contents/MediaIO", _1x2.replace(/\/[^\/]*$/, "") + "/MediaIO", _1x2.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1ww = 0; _1ww < _1wv.length && !_1wy; _1ww++) for (_1wx = 0; _1wx < _1wu.length && !_1wy; _1wx++) { _1wz = new File(_1wv[_1ww] + "/systempresets/4E49434B_48323634/" + _1wu[_1wx]); if (_1wz.exists) _1wy = _1wz.fsName; }
if (!_1wy) return "ERR:Préréglage d'export introuvable (" + _1x2 + ")";
_1x0 = Number(_1ws.getInPoint()); _1x1 = Number(_1ws.getOutPoint());
try { _1ws.setInPoint(rtPile(_1wp)); _1ws.setOutPoint(rtPile(_1wq)); _1wz = new File(_1wr); _1wt = _1ws.exportAsMediaDirect(_1wz.fsName, _1wy, 1); _1wt = _1wz.exists && _1wz.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1wt; } catch (_1x3) { _1wt = "ERR:" + _1x3.toString(); }
try { _1ws.setInPoint(rtPile(_1x0)); _1ws.setOutPoint(rtPile(_1x1)); } catch (_1x4) {}
return _1wt;
}
