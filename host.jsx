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
function bsSelectByCadence(_en) {
try {
var _eo = app.project.activeSequence, _ep = String(_en) === "120", _eq = 0, _er = 0, _es = 0, _et, _eu, _ev, _ew, _ex = [];
if (!_eo) return "ERR:no_sequence";
for (_et = 0; _et < _eo.videoTracks.numTracks; _et++) for (_eu = 0; _eu < _eo.videoTracks[_et].clips.numItems; _eu++) _ex.push(_eo.videoTracks[_et].clips[_eu]);
if (!_ex.length) return "ERR:no_clip";
if (typeof _ex[0].setSelected !== "function") return "ERR:no_setselected";
for (_eu = 0; _eu < _ex.length; _eu++) _ex[_eu].setSelected(false, false);
for (_eu = 0; _eu < _ex.length; _eu++) {
_ev = _ex[_eu]; _ew = bsCadence(_ev); if (!_ew) continue;
if (!_ew.ips && !_ew.ralenti) { _es++; continue; }
if (_ep ? _ew.ralenti : (!_ew.ralenti && Math.abs(_ew.ips - _en) < 0.02)) { _ev.setSelected(true, true); _eq++; }
else if (!_ep && _ew.ralenti && Math.abs(_ew.ips - _en) < 0.02) _er++;
}
if (_eq === 0 && !_er) return _ep ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _eq + "/" + _er + "/" + _es;
} catch (_ey) {
return "ERR:" + _ey.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_ez) {
if (BS_ENTETES[_ez] !== undefined) return BS_ENTETES[_ez];
var _f0 = new File(_ez), _f1 = null, _f2 = null;
if (!/\.(mp4|mov|m4v)$/i.test(_ez) || !_f0.exists) return null;
function _f3(_f5, _f6) { return _f5.charCodeAt(_f6) * 16777216 + _f5.charCodeAt(_f6 + 1) * 65536 + _f5.charCodeAt(_f6 + 2) * 256 + _f5.charCodeAt(_f6 + 3); }
function _f4(_f7, _f8, _f9) {
var _fa = _f7, _fb = 0, _fc, _fd, _fe, _ff, _fg, _fh, _fi, _fj, _fk;
while (_fa + 8 <= _f8 && _fb++ < 400 && !_f1) {
_f0.seek(_fa, 0); _fc = _f0.read(16); if (_fc.length < 8) return;
_fd = _f3(_fc, 0); _fe = _fc.substr(4, 4); _ff = 8;
if (_fd === 1) { _fd = _f3(_fc, 8) * 4294967296 + _f3(_fc, 12); _ff = 16; }
if (_fd === 0) _fd = _f8 - _fa;
if (_fd < _ff) return;
if (_fe === "trak") _f2 = {};
if (_fe === "moov" || _fe === "trak" || _fe === "mdia" || _fe === "minf" || _fe === "stbl") {
_f4(_fa + _ff, _fa + _fd, _f9 + 1);
if (_fe === "trak" && _f2.video && _f2.ips) { _f1 = { ips: _f2.ips, l: _f2.l, h: _f2.h }; return; }
if (_fe === "moov") return;
} else if (_f2 && (_fe === "tkhd" || _fe === "mdhd" || _fe === "hdlr" || _fe === "stts")) {
_f0.seek(_fa + _ff, 0); _fg = _f0.read(Math.min(_fd - _ff, _fe === "stts" ? 80008 : 120));
if (_fe === "tkhd") { _fh = _fg.charCodeAt(0) === 1 ? 88 : 76; _f2.l = _f3(_fg, _fh) / 65536; _f2.h = _f3(_fg, _fh + 4) / 65536; }
if (_fe === "mdhd") _f2.base = _f3(_fg, _fg.charCodeAt(0) === 1 ? 20 : 12);
if (_fe === "hdlr" && _fg.substr(8, 4) === "vide") _f2.video = true;
if (_fe === "stts") { _fj = 0; _fk = 0; _fi = Math.min(_f3(_fg, 4), 10000); for (_fh = 0; _fh < _fi && 16 + _fh * 8 <= _fg.length; _fh++) { _fj += _f3(_fg, 8 + _fh * 8); _fk += _f3(_fg, 8 + _fh * 8) * _f3(_fg, 12 + _fh * 8); } if (_fk) _f2.ips = Math.round(_fj * _f2.base / _fk * 100) / 100; }
}
_fa += _fd;
}
}
try { _f0.encoding = "BINARY"; if (_f0.open("r")) { _f4(0, 1e15, 0); _f0.close(); } } catch (_fl) { try { _f0.close(); } catch (_fm) {} }
if (_f1) BS_ENTETES[_ez] = _f1;
return _f1;
}
function bsCadence(_fn) {
var _fo = null, _fp = "", _fq = null, _fr = 0, _fs, _ft, _fu;
try { _fo = _fn.projectItem; _fp = rtChemin(_fo.getMediaPath()); } catch (_fv) {}
if (!_fo || !_fp || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_fp) || /^(RED |3D \u00b7)/.test(_fn.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_fp)) return null;
_fq = bsEntete(_fp);
if (_fq) return { ips: _fq.ips, ralenti: /\.mp4$/i.test(_fp) && Math.min(_fq.l, _fq.h) === 1080 };
_ft = _fp.replace(/\\/g, "/"); _ft = _ft.substring(_ft.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _fu = bsLisCadences(); if (_fu.table && _fu.table[_ft]) _fr = parseFloat(_fu.table[_ft]); } catch (_fw) {}
if (!_fr) try { _fs = _fo.getFootageInterpretation(); _fr = Math.round(_fs.frameRate * 100) / 100; } catch (_fx) {}
return { ips: _fr, ralenti: false };
}
function bsCompteCadences() {
try {
var _fy = app.project.activeSequence, _fz = {}, _g0 = [], _g1, _g2, _g3, _g4; if (!_fy) return "ERR:no_sequence";
for (_g1 = 0; _g1 < _fy.videoTracks.numTracks; _g1++) for (_g2 = 0; _g2 < _fy.videoTracks[_g1].clips.numItems; _g2++) { _g3 = bsCadence(_fy.videoTracks[_g1].clips[_g2]); if (!_g3) continue; _g4 = _g3.ralenti ? "R" : String(_g3.ips); _fz[_g4] = (_fz[_g4] || 0) + 1; }
for (_g4 in _fz) if (_fz.hasOwnProperty(_g4)) _g0.push(_g4 + "=" + _fz[_g4]);
return _g0.length ? "OK:" + _g0.join("|") : "ERR:no_clip";
} catch (_g5) { return "ERR:" + _g5.toString(); }
}
function bsColorPreview() {
try {
var _g6 = bsLisCadences();
if (_g6.err) return _g6.err;
var _g7 = _g6.table, _g8 = _g6.n;
var _g9 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_g9 = ProjectItemType.BIN;
}
var _ga = 0, _gb = 0, _gc = 0;
function _gd(_gf) {
if (!_gf) return "";
var _gg = String(_gf).replace(/\\/g, "/");
_gg = _gg.substring(_gg.lastIndexOf("/") + 1);
var _gh = _gg.lastIndexOf(".");
if (_gh > 0) _gg = _gg.substring(0, _gh);
return _gg.toUpperCase();
}
function _ge(_gi) {
var _gj = _gi.children;
for (var _gk = 0; _gk < _gj.numItems; _gk++) {
var _gl = _gj[_gk];
if (_gl.type === _g9) { _ge(_gl); continue; }
var _gm = _g7[_gd(_gl.name)];
if (_gm === undefined) {
try { _gm = _g7[_gd(_gl.getMediaPath())]; } catch (_gn) {}
}
if (_gm === "50")      _ga++;
else if (_gm === "25") _gb++;
else                   _gc++;
}
}
_ge(app.project.rootItem);
return "OK:" + _ga + "/" + _gb + "/" + _gc + "/" + _g8;
} catch (_go) {
return "ERR:" + _go.toString();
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
function rtJson(_gp) {
if (_gp === null || _gp === undefined) return "null";
if (typeof _gp === "number") return isFinite(_gp) ? String(_gp) : "null";
if (typeof _gp === "boolean") return _gp ? "true" : "false";
if (_gp instanceof Array) { var _gq = []; for (var _gr = 0; _gr < _gp.length; _gr++) _gq.push(rtJson(_gp[_gr])); return "[" + _gq.join(",") + "]"; }
if (typeof _gp === "object") { var _gs = []; for (var _gt in _gp) if (_gp.hasOwnProperty(_gt)) _gs.push('"' + _gt + '":' + rtJson(_gp[_gt])); return "{" + _gs.join(",") + "}"; }
return '"' + String(_gp).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\x00-\x1f]+/g, " ") + '"';
}
function rtChemin(_gu) { return String(_gu).replace(/^\\\\\?\\UNC\\/i, "\\\\").replace(/^\\\\\?\\/, ""); }
function rtMeme(_gv, _gw) { return new File(rtChemin(_gv)).fsName.toLowerCase() === _gw.toLowerCase(); }
function rtEstRed(_gx) { return _gx.name.indexOf("RED ") === 0 && _gx.isAdjustmentLayer(); }
function rtFins() {
var _gy = app.project.activeSequence, _gz = [], _h0, _h1, _h2, _h3; if (!_gy) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_h0 = 0; _h0 < _gy.videoTracks.numTracks; _h0++) for (_h1 = 0; _h1 < _gy.videoTracks[_h0].clips.numItems; _h1++) { _h2 = _gy.videoTracks[_h0].clips[_h1]; if (!rtEstRed(_h2)) continue; _h3 = _h2.components[0].properties[0]; _gz.push({ p: _h0, s: String(_h2.start.ticks), nom: _h2.name, deja: _h3.isTimeVarying() ? 1 : 0, v: _gy.videoTracks[_h0].isLocked() ? 1 : 0 }); }
return rtJson({ id: _gy.sequenceID, fps: RT_TICKS / Number(_gy.timebase), L: _gz });
}
function rtAdoucit(_h4, _h5, _h6) {
var _h7 = app.project.activeSequence, _h8 = 0, _h9, _ha, _hb, _hc, _hd, _he, _hf, _hg, _hh, _hi; if (!_h7 || _h7.sequenceID !== _h4) return "ERR:La séquence a changé, recommence."; _he = Number(_h7.timebase);
for (_h9 = 0; _h9 < _h5.length; _h9++) try {
_hc = null; for (_ha = 0; _ha < _h7.videoTracks[_h5[_h9].p].clips.numItems; _ha++) if (String(_h7.videoTracks[_h5[_h9].p].clips[_ha].start.ticks) === _h5[_h9].s) _hc = _h7.videoTracks[_h5[_h9].p].clips[_ha];
if (!_hc || !rtEstRed(_hc)) continue; _hd = _hc.components[0].properties[0];
if (_h6) { _hd.setTimeVarying(false); _hd.setValue(100, true); _h8++; continue; }
if (_hd.isTimeVarying() || Number(_hd.getValue()) < 99.9) continue; _hf = Math.round((Number(_hc.end.ticks) - Number(_hc.start.ticks)) / _he); _hg = Math.min(_h5[_h9].n, _hf - 2); if (_hg < 2) continue;
_hd.setTimeVarying(true);
for (_hb = 0; _hb <= _hg; _hb++) { _hh = new Time(); _hh.seconds = _hc.inPoint.seconds + (_hf - _hg + _hb) * _he / RT_TICKS; _hi = 1 - _hb / _hg; _hd.addKey(_hh); _hd.setValueAtKey(_hh, 100 * _hi * _hi * (3 - 2 * _hi), _hb === _hg); }
_h8++;
} catch (_hj) { return "ERR:" + _hj.toString() + " (" + _h8 + " corrigées)"; }
return "OK:" + _h8;
}
function rtT(_hk) { var _hl = new Time(); _hl.ticks = String(Math.round(_hk)); return _hl; }
function rtDossier(_hm) {
var _hn = app.project.rootItem;
for (var _ho = 0; _ho < _hn.children.numItems; _ho++) if (_hn.children[_ho].name === RT_DOSSIER && _hn.children[_ho].type === 2) return _hn.children[_ho];
return _hm ? _hn.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_hp) { return "RED calque " + _hp.frameSizeHorizontal + "x" + _hp.frameSizeVertical; }
function rtModele(_hq) {
var _hr = rtDossier(false); if (!_hr) return null;
for (var _hs = 0; _hs < _hr.children.numItems; _hs++) if (_hr.children[_hs].name === rtNomModele(_hq) && _hr.children[_hs].isAdjustmentLayer()) return _hr.children[_hs];
return null;
}
function rtEtat() {
try {
var _ht = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _ht ? _ht.name : null, w: _ht ? Number(_ht.frameSizeHorizontal) : 0, h: _ht ? Number(_ht.frameSizeVertical) : 0, fps: _ht ? RT_TICKS / Number(_ht.timebase) : 0 });
} catch (_hu) { return rtJson({ err: _hu.toString() }); }
}
function rtParNom(_hv, _hw) {
var _hx = _hv.videoTracks, _hy = [], _hz, _i0, _i1, _i2, _i3, _i4, _i5;
for (_hz = _hx.numTracks - 1; _hz >= 0; _hz--) { _i2 = _hx[_hz].clips; _i3 = _i2.numItems; for (_i0 = 0; _i0 < _i3; _i0++) { _i4 = _i2[_i0]; _i5 = _i4.name; for (_i1 = 0; _i1 < _hw.length; _i1++) if (_i5.indexOf(_hw[_i1]) === 0) { _hy.push({ c: _i4, p: _hz, nom: _i5 }); break; } } }
return _hy;
}
function rtAdj(_i6) { try { return _i6.isAdjustmentLayer(); } catch (_i7) { return false; } }
function rtOff(_i8) { try { return _i8.disabled === true; } catch (_i9) { return false; } }
function rtInfo(_ia, _ib) {
try {
var _ic = app.project.activeSequence;
if (!_ic) return rtJson({ err: "Ouvre une séquence d'abord." });
var _id = Number(_ic.timebase), _ie = RT_TICKS / _id, _if = _ia ? Number(_ia) : Number(_ic.getPlayerPosition().ticks), _ig = _id * Math.round(_ie * (_ib ? 0.5 : 0.12));
var _ih = null, _ii = [], _ij = -1, _ik = 0, _il = 0, _im, _in, _io, _ip, _iq, _ir;
for (_im = _ic.videoTracks.numTracks - 1; _im >= 0; _im--) {
var _is = _ic.videoTracks[_im], _it = _is.clips, _iu = _it.numItems; if (!_iu || _is.isMuted()) continue;
for (_in = 0; _in < _iu; _in++) {
_io = _it[_in]; _ip = Number(_io.start.ticks); _iq = Number(_io.end.ticks); _ir = Math.abs(_ip - _if);
var _iv = _if >= _ip && _if < _iq, _iw = Math.abs(_iq - _if) <= _ig;
if (_iq > _il && !rtEstRed(_io)) _il = _iq;
if (!_iv && !_iw && _ir > _ig) continue;
if (rtEstRed(_io) || rtOff(_io)) continue;
var _ix = rtAdj(_io);
if (_iv) { if (_ij < 0) _ij = _im; if (!_ix && !_ik) _ik = _iq; }
if (_ix) continue;
if (_ir <= _ig && (!_ih || _ir < _ih.e - _id / 2)) _ih = { e: _ir, piste: _im, d: _ip, f: _iq };
if (_iw) _ii.push({ e: Math.abs(_iq - _if), piste: _im, f: _iq });
}
}
if (!_ik) _ij = -1;
_ii.sort(function (_j9, _ja) { return _j9.e - _ja.e; });
for (var _iy = 0; _iy < _ii.length; _iy++) {
var _iz = _ii[_iy]; if (_ih && !(_iz.e < _id * 1.01 && _ih.e > _id * 1.01)) break;
var _j0 = null;
for (_im = _iz.piste - 1; _im >= 0 && !_j0; _im--) {
if (_ic.videoTracks[_im].isMuted()) continue;
for (_in = 0; _in < _ic.videoTracks[_im].clips.numItems; _in++) {
_io = _ic.videoTracks[_im].clips[_in]; _ip = Number(_io.start.ticks); _iq = Number(_io.end.ticks);
if (_ip < _iz.f - _id / 2 && _iq > _iz.f + _id / 2 && !rtOff(_io) && !rtAdj(_io)) { _j0 = { e: _iz.e, piste: _iz.piste, d: _iz.f, f: _iq }; break; }
}
}
if (_j0) { _ih = _j0; break; }
}
var _j1 = { fps: _ie, im: _id, w: Number(_ic.frameSizeHorizontal), h: Number(_ic.frameSizeVertical), pos: String(_if), sousPiste: _ij, apresIci: Math.round((_ik - _if) / _id), avant: 0, apres: 0, fin: String(_il), modele: rtModele(_ic) ? true : false, sequence: _ic.name, id: _ic.sequenceID };
if (_ih) {
_j1.coupe = String(_ih.d); _j1.piste = _ih.piste; _j1.apres = Math.round((_ih.f - _ih.d) / _id);
for (var _j2 = _ic.videoTracks.numTracks - 1; _j2 >= 0; _j2--) {
var _j3 = _ic.videoTracks[_j2].clips, _j4 = _j3.numItems; if (!_j4 || _ic.videoTracks[_j2].isMuted()) continue;
for (var _j5 = 0; _j5 < _j4; _j5++) {
var _j6 = _j3[_j5], _j7 = Number(_j6.start.ticks); if (_j7 >= _ih.d - _id / 2) continue; var _j8 = Number(_j6.end.ticks);
if (_j8 >= _ih.d - _id / 2 && !rtEstRed(_j6) && !rtOff(_j6) && !rtAdj(_j6)) _j1.avant = Math.max(_j1.avant, Math.round((_ih.d - _j7) / _id));
}
}
}
return rtJson(_j1);
} catch (_jb) { return rtJson({ err: _jb.toString() + " (ligne " + _jb.line + ")" }); }
}
function rtModeleExport(_jc) {
var _jd = app.project.activeSequence, _je = _jd.sequenceID;
try {
app.enableQE();
var _jf = app.project.rootItem, _jg = {}, _jh;
for (_jh = 0; _jh < _jf.children.numItems; _jh++) _jg[_jf.children[_jh].nodeId] = 1;
qe.project.newTransparentVideo(Number(_jd.frameSizeHorizontal), Number(_jd.frameSizeVertical), Number(_jd.timebase), 1, 1);
var _ji = null; for (_jh = 0; _jh < _jf.children.numItems; _jh++) if (!_jg[_jf.children[_jh].nodeId]) _ji = _jf.children[_jh];
if (!_ji) return "ERR:Vidéo transparente non créée.";
_ji.name = rtNomModele(_jd);
app.project.createNewSequenceFromClips("RED_TMP", [_ji], app.project.rootItem);
var _jj = app.project.activeSequence; if (_jj.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_jj.exportAsProject(_jc);
app.project.deleteSequence(_jj);
var _jk = _jf.createBin("RED_TMP_BIN"); _ji.moveBin(_jk); _jk.deleteBin();
rtRetour(_je);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_jl) { rtRetour(_je); return "ERR:" + _jl.toString() + " (ligne " + _jl.line + ")"; }
}
function rtRetour(_jm) { for (var _jn = 0; _jn < app.project.sequences.numSequences; _jn++) if (app.project.sequences[_jn].sequenceID === _jm) { app.project.activeSequence = app.project.sequences[_jn]; return; } }
function rtModeleImport(_jo) {
var _jp = app.project.activeSequence, _jq = _jp.sequenceID, _jr = rtNomModele(_jp);
try {
var _js = rtDossier(true);
app.project.importFiles([_jo], true, _js, false);
function _jt(_jw) { for (var _jx = _jw.children.numItems - 1; _jx >= 0; _jx--) { var _jy = _jw.children[_jx]; if (_jy.type === 2) _jt(_jy); else if (_jy.isSequence() && _jy.name === "RED_TMP") { for (var _jz = app.project.sequences.numSequences - 1; _jz >= 0; _jz--) if (app.project.sequences[_jz].projectItem.nodeId === _jy.nodeId) { app.project.deleteSequence(app.project.sequences[_jz]); break; } } else if (_jy.name === _jr && _jw !== _js) _jy.moveBin(_js); } }
_jt(_js);
var _ju = app.project.rootItem; for (var _jv = _ju.children.numItems - 1; _jv >= 0; _jv--) if (_ju.children[_jv].name === _jr) _ju.children[_jv].moveBin(_js);
rtRetour(_jq);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_k0) { rtRetour(_jq); return "ERR:" + _k0.toString() + " (ligne " + _k0.line + ")"; }
}
function rtAutreCoupe(_k1, _k2, _k3, _k4) {
for (var _k5 = 0; _k5 < _k1.videoTracks.numTracks; _k5++) for (var _k6 = 0; _k6 < _k1.videoTracks[_k5].clips.numItems; _k6++) {
var _k7 = _k1.videoTracks[_k5].clips[_k6], _k8 = Number(_k7.start.ticks);
if (_k8 >= _k2 - _k4 / 2 && _k8 < _k3 - _k4 / 2 && _k7.name.indexOf("RED ") !== 0 && !rtAdj(_k7)) return true;
}
return false;
}
function rtNeg(_k9) { return _k9.name.indexOf("RED + ") === 0; }
function rtOteNeg(_ka, _kb) { for (var _kc = 0; _kc < _ka.videoTracks.numTracks; _kc++) for (var _kd = _ka.videoTracks[_kc].clips, _ke = _kd.numItems - 1; _ke >= 0; _ke--) if (rtNeg(_kd[_ke]) && String(_kd[_ke].start.ticks) === String(_kb)) { _kd[_ke].remove(false, false); return 1; } return 0; }
function rtOte(_kf, _kg) { var _kh = String(_kg.start.ticks), _ki = _kg.name.indexOf("tirement") > 0; _kg.remove(false, false); if (_ki) rtOteNeg(_kf, _kh); }
function rtEnleve(_kj, _kk) {
try {
var _kl = app.project.activeSequence, _km = Number(_kl.timebase), _kn = Number(_kj), _ko = 0, _kp = null;
for (var _kq = 0; _kq < _kl.videoTracks.numTracks; _kq++) for (var _kr = _kl.videoTracks[_kq].clips.numItems - 1; _kr >= 0; _kr--) {
var _ks = _kl.videoTracks[_kq].clips[_kr]; if (!_ks || !rtEstRed(_ks) || rtNeg(_ks)) continue;
if (Number(_ks.start.ticks) <= _kn + _km / 2 && Number(_ks.end.ticks) > _kn + _km / 2) { if (_kk) { if (_kn - Number(_ks.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_kl, Number(_ks.start.ticks), _kn, _km)) { rtOte(_kl, _ks); _ko++; } } else _kp = _ks; }
}
var _kt = null, _ku = 0, _kv = _kl.getSelection ? _kl.getSelection() : null; for (_kr = 0; !_kk && _kv && _kr < _kv.length; _kr++) if (_kv[_kr] && rtEstRed(_kv[_kr]) && !rtNeg(_kv[_kr])) { _kt = _kv[_kr]; _ku++; } if (_ku === 1) _kp = _kt;
if (_kp) { rtOte(_kl, _kp); _ko = 1; }
return "OK:" + _ko;
} catch (_kw) { return "ERR:" + _kw.toString(); }
}
function rtSelection() {
try {
var _kx = app.project.activeSequence, _ky = _kx ? _kx.getSelection() : null, _kz = null, _l0 = 0, _l1, _l2, _l3;
for (_l1 = 0; _ky && _l1 < _ky.length; _l1++) if (_ky[_l1] && rtEstRed(_ky[_l1]) && !rtNeg(_ky[_l1])) { _kz = _ky[_l1]; _l0++; }
if (_l0 !== 1) return rtJson({ n: _l0, tout: _ky ? _ky.length : 0 });
var _l4 = _kx.videoTracks, _l5, _l6, _l7 = _kz.nodeId;
for (_l2 = _l4.numTracks - 1; _l2 >= 0; _l2--) for (_l3 = 0, _l5 = _l4[_l2].clips, _l6 = _l5.numItems; _l3 < _l6; _l3++) {
var _l8 = _l5[_l3];
if (_l8.nodeId === _l7) return rtJson({ n: 1, id: _kx.sequenceID, nom: _l8.name, start: String(_l8.start.ticks), piste: _l2, im: Number(_kx.timebase), ici: Number(_l8.start.ticks) <= Number(_kx.getPlayerPosition().ticks) && Number(_l8.end.ticks) >= Number(_kx.getPlayerPosition().ticks) });
}
return rtJson({ n: 0 });
} catch (_l9) { return rtJson({ n: 0, err: _l9.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_la) {
try {
var _lb = _la.getMarkers(), _lc = _lb.getFirstMarker(); while (_lc) { if (Math.abs(_lc.start.seconds - RT_REPERE) < 0.001) return; _lc = _lb.getNextMarker(_lc); }
_lc = _lb.createMarker(RT_REPERE); _lc.name = "COUPE"; _lc.setColorByIndex(4);
} catch (_ld) {}
}
function rtDebuts() {
try {
var _le = app.project.activeSequence, _lf = [], _lg = {}, _lh, _li, _lj, _lk; if (!_le) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_lh = 0; _lh < _le.videoTracks.numTracks; _lh++) { if (_le.videoTracks[_lh].isMuted()) continue; for (_li = 0; _li < _le.videoTracks[_lh].clips.numItems; _li++) { _lj = _le.videoTracks[_lh].clips[_li]; if (!_lj.isSelected() || !coFilme(_lj)) continue; _lk = String(_lj.start.ticks); if (!_lg[_lk]) { _lg[_lk] = 1; _lf.push(_lk); } } }
_lf.sort(function (_ll, _lm) { return Number(_ll) - Number(_lm); });
return rtJson({ id: _le.sequenceID, pos: String(_le.getPlayerPosition().ticks), debuts: _lf });
} catch (_ln) { return rtJson({ err: _ln.toString() }); }
}
function rtEnleveSerie(_lo, _lp) {
try {
var _lq = app.project.activeSequence, _lr = 0, _ls, _lt, _lu; if (!_lq || _lq.sequenceID !== _lo) return "ERR:Reviens sur la séquence de la série.";
for (_ls = 0; _ls < _lp.length; _ls++) { if (_lp[_ls][0] >= _lq.videoTracks.numTracks) continue; _lu = _lq.videoTracks[_lp[_ls][0]].clips; for (_lt = _lu.numItems - 1; _lt >= 0; _lt--) if (rtEstRed(_lu[_lt]) && String(_lu[_lt].start.ticks) === String(_lp[_ls][1])) { rtOte(_lq, _lu[_lt]); _lr++; break; } }
return "OK:" + _lr;
} catch (_lv) { return "ERR:" + _lv.toString(); }
}
function rtPose(_lw) {
var _lx = null;
try {
var _ly = app.project.activeSequence, _lz = Number(_ly.timebase), _m0 = Number(_lw.cible), _m1, _m2, _m3;
if (_lw.seq && _lw.seq !== _ly.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _m4 = rtModele(_ly); if (!_m4) return "ERR:Calque modèle absent.";
app.enableQE();
var _m5 = qe.project.getVideoEffectList(), _m6 = {}, _m7 = [];
var _m8 = _lw.effets[_lw.effets.length - 1].n === "calque" ? _lw.effets.pop() : null;
for (_m1 = 0; _m1 < _m5.length; _m1++) _m6[(typeof _m5[_m1] === "string") ? _m5[_m1] : _m5[_m1].name] = 1;
for (_m1 = 0; _m1 < _lw.effets.length; _m1++) {
var _m9 = RT_FX[_lw.effets[_m1].n][1], _ma = null; for (_m2 = 0; _m2 < _m9.length && !_ma; _m2++) if (_m6[_m9[_m2]]) _ma = _m9[_m2];
if (!_ma) return "ERR:Effet absent de ce Premiere : " + _m9[0]; _m7.push(_ma);
}
var _mb = null;
if (_lw.ancien && _ly.videoTracks.numTracks > _lw.ancien.piste) { var _mc = _ly.videoTracks[_lw.ancien.piste].clips; for (_m1 = 0; _m1 < _mc.numItems; _m1++) if (String(_mc[_m1].start.ticks) === String(_lw.ancien.start) && rtEstRed(_mc[_m1])) _mb = _mc[_m1]; }
if (_mb) rtOte(_ly, _mb);
var _md = _m0 + _lw.de * _lz, _me = _m0 + _lw.a * _lz, _mf = -1;
function _mg(_n7) { var _n8 = _ly.videoTracks[_n7].clips; for (var _n9 = 0; _n9 < _n8.numItems; _n9++) if (Number(_n8[_n9].start.ticks) < _me - _lz / 2 && Number(_n8[_n9].end.ticks) > _md + _lz / 2) return true; return false; }
function _mh(_na) { var _nb = _ly.videoTracks[_na]; return !_nb.isLocked() && !_nb.isMuted(); }
if (_mb && !_lw.ancien.bas && _lw.ancien.piste > _lw.piste && _lw.ancien.piste < _ly.videoTracks.numTracks && _mh(_lw.ancien.piste) && !_mg(_lw.ancien.piste)) _mf = _lw.ancien.piste;
var _mi = _lw.piste, _mj = 0; for (_m1 = _lw.piste + 1; _m1 < _ly.videoTracks.numTracks; _m1++) for (_m2 = 0; _m2 < _ly.videoTracks[_m1].clips.numItems; _m2++) { var _mk = _ly.videoTracks[_m1].clips[_m2]; if (Number(_mk.start.ticks) < _me - _lz / 2 && Number(_mk.end.ticks) > _md + _lz / 2 && rtEstRed(_mk)) { _mi = _m1; if (!rtNeg(_mk)) _mj++; } }
for (var _ml = _mi + 1; _ml < _ly.videoTracks.numTracks && _mf < 0; _ml++) if (_mh(_ml) && !_mg(_ml)) _mf = _ml;
if (_mf < 0) {
var _mm = _ly.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _mm, 0);
if (_ly.videoTracks.numTracks <= _mm) return "ERR:Ajoute une piste vidéo libre au-dessus."; _mf = _mm;
}
rtRepere(_m4); _m4.setInPoint(RT_REPERE + (_md - _m0) / RT_TICKS, 4); _m4.setOutPoint(RT_REPERE + (_me - _m0) / RT_TICKS, 4);
var _mn = _ly.videoTracks[_mf]; _mn.overwriteClip(_m4, rtT(_md));
for (_m3 = 0; _m3 < _mn.clips.numItems; _m3++) if (Math.abs(Number(_mn.clips[_m3].start.ticks) - _md) < _lz / 2) _lx = _mn.clips[_m3];
if (!_lx) return "ERR:Calque non posé.";
if (Math.abs(Number(_lx.end.ticks) - _me) > _lz / 2) _lx.end = rtT(_me);
_lx.name = _lw.nom;
var _mo = qe.project.getActiveSequence().getVideoTrackAt(_mf), _mp = null;
for (_m3 = 0; _m3 < _mo.numItems; _m3++) { var _mq = _mo.getItemAt(_m3); if (_mq && _mq.type === "Clip" && String(_mq.start.ticks) === String(_lx.start.ticks)) { _mp = _mq; break; } }
if (!_mp) { _lx.remove(false, false); return "ERR:Calque introuvable."; }
for (_m1 = 0; _m1 < _m7.length; _m1++) _mp.addVideoEffect(qe.project.getVideoEffectByName(_m7[_m1]));
var _mr = _m7.length, _ms = _lx.inPoint.seconds, _mt = 0;
for (_m1 = 0; _m1 < _mr; _m1++) {
var _mu = _lw.effets[_m1], _mv = _lx.components[2 + _mr - 1 - _m1];
if (!_mv || _mv.matchName !== RT_FX[_mu.n][0]) { _lx.remove(false, false); return "ERR:Ordre des effets inattendu (" + _mu.n + ")."; }
for (_m2 = 0; _m2 < _mu.fixe.length; _m2++) { var _mw = _mu.fixe[_m2][1]; _mv.properties[_mu.fixe[_m2][0]].setValue(_mw === "oui" ? true : (_mw === "non" ? false : _mw), false); }
for (_m2 = 0; _m2 < _mu.anim.length; _m2++) {
var _mx = _mv.properties[_mu.anim[_m2][0]], _my = _mu.anim[_m2][1];
if (_my.length === 1) { _mx.setValue(_my[0][1], false); continue; }
_mx.setTimeVarying(true);
for (_m3 = 0; _m3 < _my.length; _m3++) { var _mz = new Time(); _mz.seconds = _ms + (_my[_m3][0] - _lw.de) / _lw.fps; _mx.addKey(_mz); _mx.setValueAtKey(_mz, _my[_m3][1], false); _mt++; }
}
}
if (_m8) {
var _n0 = _lx.components[1]; if (!_n0 || _n0.matchName !== "AE.ADBE Motion") { _lx.remove(false, false); return "ERR:Réglages du calque introuvables."; }
for (_m2 = 0; _m2 < _m8.fixe.length; _m2++) _n0.properties[_m8.fixe[_m2][0]].setValue(_m8.fixe[_m2][1], true);
for (_m2 = 0; _m2 < _m8.anim.length; _m2++) { var _n1 = _n0.properties[_m8.anim[_m2][0]], _n2 = _m8.anim[_m2][1]; if (_n2.length === 1) { _n1.setValue(_n2[0][1], false); continue; } _n1.setTimeVarying(true); for (_m3 = 0; _m3 < _n2.length; _m3++) { var _n3 = new Time(); _n3.seconds = _ms + (_n2[_m3][0] - _lw.de) / _lw.fps; _n1.addKey(_n3); _n1.setValueAtKey(_n3, _n2[_m3][1], false); _mt++; } }
}
if (_lw.fondu) { var _n4 = _lx.components[0].properties[0]; _n4.setTimeVarying(true); for (_m3 = 0; _m3 < _lw.fondu.length; _m3++) { var _n5 = new Time(); _n5.seconds = _ms + (_lw.fondu[_m3][0] - _lw.de) / _lw.fps; _n4.addKey(_n5); _n4.setValueAtKey(_n5, _lw.fondu[_m3][1], false); } }
try { var _n6 = _ly.getSelection(); for (_m1 = 0; _n6 && _m1 < _n6.length; _m1++) _n6[_m1].setSelected(false, false); _lx.setSelected(false, true); } catch (_nc) {}
return "OK:" + _mt + "/" + _mf + "/" + _lx.start.ticks + "/" + (_mb ? 0 : _mj);
} catch (_nd) { try { if (_lx) _lx.remove(false, false); } catch (_ne) {} return "ERR:" + _nd.toString() + " (ligne " + _nd.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_nf) {
var _ng = Number(_nf.frameSizeHorizontal), _nh = Number(_nf.frameSizeVertical), _ni = 960 / Math.max(_ng, _nh), _nj = Math.round(_ng * _ni / 2) * 2, _nk = Math.round(_nh * _ni / 2) * 2, _nl = "p" + _nj + "x" + _nk, _nm = rtPreset("jpg"), _nn, _no, _np; if (_ni >= 1 || !_nm) return _nm;
if (RT_SUITE[_nl] === null) return _nm; if (RT_SUITE[_nl] && new File(RT_SUITE[_nl]).exists) return RT_SUITE[_nl];
function _nq(_nr, _ns) { var _nt = _no.indexOf(">" + _nr + "<"), _nu = _no.lastIndexOf("<ParamValue>", _nt), _nv = _no.lastIndexOf("<ExporterParam ", _nt); if (_nt < 0 || _nu < _nv) throw new Error(_nr); _no = _no.substring(0, _nu + 12) + _ns + _no.substring(_no.indexOf("</ParamValue>", _nu)); }
try {
_nn = new File(_nm); _nn.encoding = "UTF-8"; _nn.open("r"); _no = _nn.read(); _nn.close(); if (_no.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _no = _no.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _nq("ADBEVideoWidth", _nj); _nq("ADBEVideoHeight", _nk);
_np = new File(Folder.temp.fsName + "/red-suite-" + _nj + "x" + _nk + ".epr"); _np.encoding = "UTF-8"; _np.open("w"); _np.write(_no); _np.close(); return RT_SUITE[_nl] = _np.exists && _np.length > 1000 ? _np.fsName : null;
} catch (_nw) { RT_SUITE[_nl] = null; return _nm; }
}
function rtPreset(_nx) {
if (RT_SUITE[_nx] !== undefined) return RT_SUITE[_nx];
var _ny = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _nz = [_ny + "/MediaIO", _ny + "/Contents/MediaIO", _ny.replace(/\/[^\/]*$/, "") + "/MediaIO", _ny.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _o0 = _nx === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _o1, _o2;
for (_o1 = 0; _o1 < _nz.length; _o1++) { _o2 = new File(_nz[_o1] + "/systempresets/" + _o0 + " Sequence (Match Source).epr"); if (_o2.exists) return RT_SUITE[_nx] = _o2.fsName; }
return RT_SUITE[_nx] = rtCherche(_nz, _nx);
}
function rtCherche(_o3, _o4) {
var _o5, _o6, _o7, _o8, _o9 = _o4 === "png" ? "PNG" : "JPEG";
for (_o5 = 0; _o5 < _o3.length; _o5++) try { _o7 = new Folder(_o3[_o5] + "/systempresets"); if (!_o7.exists) continue; _o7 = _o7.getFiles(); for (_o6 = 0; _o6 < _o7.length; _o6++) { if (!(_o7[_o6] instanceof Folder)) continue; _o8 = _o7[_o6].getFiles(_o9 + " Sequence (Match Source)*.epr"); if (_o8.length) return _o8[0].fsName; } } catch (_oa) {}
return null;
}
function rtBilan() {
var _ob = app.project.activeSequence, _oc = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_ob) { _oc.push("petite suite " + rtPetit(_ob)); _oc.push("sequence " + _ob.frameSizeHorizontal + "x" + _ob.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_ob.timebase) * 100) / 100 + " ips, " + _ob.videoTracks.numTracks + " pistes"); }
return _oc.join("\n");
}
function rtPile(_od) { return _od > 0 ? (Math.round(_od * RT_TICKS) + .5) / RT_TICKS : _od; }
function rtSuite(_oe, _of, _og, _oh, _oi, _oj) {
var _ok = _oj ? rtPetit(_oe) : rtPreset(_oi), _ol = Number(_oe.timebase), _om, _on, _oo, _op, _oq, _or = true, _os, _ot; if (!_ok) return false;
for (_oo = 0; _oo < _oh.length && !_om; _oo++) if (_oh[_oo]) _om = new Folder(_oh[_oo] + "_s");
try {
if (!_om.exists && !_om.create()) return false; _os = Number(_oe.getInPoint()); _ot = Number(_oe.getOutPoint());
try { _oe.setInPoint((_of + _ol / 4) / RT_TICKS); _oe.setOutPoint((_of + (_og + .25) * _ol) / RT_TICKS);  _oe.exportAsMediaDirect(new File(_om.fsName + "/im." + _oi).fsName, _ok, 1); } catch (_ou) { _or = false; }
try { _oe.setInPoint(rtPile(_os)); _oe.setOutPoint(rtPile(_ot)); } catch (_ov) {}
_on = _om.getFiles("*." + _oi); _on.sort(function (_ow, _ox) { return parseInt(_ow.name.replace(/\D/g, ""), 10) - parseInt(_ox.name.replace(/\D/g, ""), 10); });
if (_oj && !_on.length && _ok !== rtPreset(_oi)) { for (_oo in RT_SUITE) if (RT_SUITE[_oo] === _ok) RT_SUITE[_oo] = null; return rtSuite(_oe, _of, _og, _oh, _oi); }
if (_on.length !== _og) _or = false;
for (_op = 0; _op < _on.length; _op++) {
if (!_or || !_oh[_op]) { _on[_op].remove(); continue; }
_oq = new File(_oh[_op] + "." + _oi); if (_oq.exists) _oq.remove(); if (!_on[_op].copy(_oq.fsName)) _or = false; _on[_op].remove();
}
_om.remove(); return _or;
} catch (_oy) { return false; }
}
function rtPhotoPng(_oz) {
var _p0 = app.project.activeSequence; if (rtSuite(_p0, Number(_p0.getPlayerPosition().ticks), 1, [_oz], "png")) return;
var _p1 = new File(_oz).fsName, _p2 = new File(_p1 + ".png"), _p3 = [_p1, _p1 + ".png", _oz], _p4, _p5, _p6, _p7, _p8; if (_p2.exists) _p2.remove(); app.enableQE();
for (_p4 = 0; _p4 < _p3.length; _p4++) {
try { var _p9 = qe.project.getActiveSequence(); _p9.exportFramePNG(_p9.CTI.timecode, _p3[_p4]); } catch (_pa) { if (_p4 === _p3.length - 1) throw _pa; }
for (_p5 = 0; _p5 < 8; _p5++) {
if (_p2.exists && _p2.length > 0) return;
_p7 = [_p1, _p1 + ".png.png"]; for (_p6 = 0; _p6 < 2; _p6++) { _p8 = new File(_p7[_p6]); if (_p8.exists && _p8.length > 0 && _p8.rename(decodeURI(_p2.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p2.parent.fsName);
}
function rtImages(_pb, _pc) {
var _pd = app.project.activeSequence, _pe = null, _pf = [];
function _pg() { for (var _pp = 0; _pp < _pf.length; _pp++) _pf[_pp].disabled = false; if (_pe !== null) _pd.setPlayerPosition(String(_pe)); }
try {
var _ph = eval("(" + rtInfo("", _pc) + ")"); if (_ph.err) return "ERR:" + _ph.err; if (!_ph.coupe) { if (_ph.sousPiste < 0) return "ERR:pas de plan"; _ph.coupe = _ph.pos; }
for (var _pi = rtParNom(_pd, ["RED "]), _pj = _pi.length - 1; _pj >= 0; _pj--) { var _pk = _pi[_pj].c; if (rtEstRed(_pk) && !_pk.disabled && Math.abs(Number(_pk.start.ticks) - Number(_ph.coupe)) < RT_TICKS * 20) { _pk.disabled = true; _pf.push(_pk); } }
app.enableQE(); _pe = _pd.getPlayerPosition().ticks;
var _pl = Number(_pd.timebase), _pm = Number(_ph.coupe);
var _pn = [_pm - _pl * Math.max(1, Math.min(Math.round(_ph.fps * .28), _ph.avant - 1)), _pm + _pl * Math.max(0, Math.min(Math.round(_ph.fps * .8), _ph.apres - 2))];
if (_ph.avant < 1) _pn[0] = _pn[1];
for (var _po = 0; _po < 2; _po++) { _pd.setPlayerPosition(String(Math.round(_pn[_po]))); lumPhoto(_pb + "/red-apercu-" + (_po ? "b" : "a"), true); }
_pg();
return "OK";
} catch (_pq) { _pg(); return "ERR:" + _pq.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_pr) { return _pr.name.indexOf(CO_BASE) === 0 && rtAdj(_pr); }
function coEstStyle(_ps) { return _ps.name.indexOf(CO_NOM) === 0 && rtAdj(_ps); }
function coNotre(_pt) {
for (var _pu = 0; _pu < _pt.components.numItems; _pu++) { var _pv = _pt.components[_pu]; if (_pv.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_pv.properties[113].getValue()) - CO_MARQUE) < 0.01) return _pv; } catch (_pw) {} }
return null;
}
function coPlan(_px, _py) { var _pz = app.project.activeSequence.videoTracks[_px]; if (!_pz) return null; for (var _q0 = 0; _q0 < _pz.clips.numItems; _q0++) if (String(_pz.clips[_q0].start.ticks) === String(_py)) return _pz.clips[_q0]; return null; }
function coQe(_q1, _q2) { app.enableQE(); var _q3 = qe.project.getActiveSequence().getVideoTrackAt(_q1); for (var _q4 = 0; _q4 < _q3.numItems; _q4++) { var _q5 = _q3.getItemAt(_q4); if (_q5 && _q5.type === "Clip" && String(_q5.start.ticks) === String(_q2)) return _q5; } return null; }
function coEffet(_q6) { app.enableQE(); var _q7 = qe.project.getVideoEffectList(), _q8, _q9; for (_q9 = 0; _q9 < _q6.length; _q9++) for (_q8 = 0; _q8 < _q7.length; _q8++) if ((typeof _q7[_q8] === "string" ? _q7[_q8] : _q7[_q8].name) === _q6[_q9]) return _q6[_q9]; return null; }
function coFilme(_qa) {
if (rtAdj(_qa) || rtOff(_qa) || rtEstRed(_qa) || lumEst(_qa) || poEst(_qa)) return false;
try { var _qb = _qa.projectItem; if (!_qb) return false; return _qb.isSequence() || _qb.getMediaPath() !== ""; } catch (_qc) { return false; }
}
function coLutDose(_qd, _qe, _qf) { var _qg = coLutPerso(_qd, _qe, coMilieu(_qd, _qf)); return _qg ? Math.round(_qg.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qh, _qi) { var _qj = Number(_qh.timebase), _qk = Number(_qi.start.ticks); return _qk + Math.floor((Number(_qi.end.ticks) - _qk) / _qj / 2) * _qj; }
function coLutPerso(_ql, _qm, _qn) {
var _qo = null, _qp, _qq, _qr, _qs, _qt; for (_qp = _qm + 1; _qp < _ql.videoTracks.numTracks; _qp++) {
if (_ql.videoTracks[_qp].isMuted()) continue; _qs = _ql.videoTracks[_qp].clips;
for (_qq = 0; _qq < _qs.numItems; _qq++) {
_qt = _qs[_qq]; if (Number(_qt.start.ticks) > _qn || Number(_qt.end.ticks) <= _qn || rtOff(_qt)) continue; if (coEstBase(_qt)) return null;
if (_qo || !rtAdj(_qt) || coEstStyle(_qt) || rtEstRed(_qt) || lumEst(_qt) || poEst(_qt)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qt.name + " " + (_qt.projectItem ? _qt.projectItem.name : ""))) { _qo = _qt; continue; }
for (_qr = 0; _qr < _qt.components.numItems; _qr++) if (_qt.components[_qr].matchName === CO_LUM || /LUT/.test(_qt.components[_qr].matchName)) { _qo = _qt; break; }
}
} return _qo;
}
function coListe(_qu) {
try {
var _qv = app.project.activeSequence; if (!_qv) return rtJson({ err: "Ouvre une séquence d'abord." });
var _qw = [], _qx, _qy, _qz = 0, _r0 = null, _r1 = null;
for (_qx = 0; _qx < _qv.videoTracks.numTracks; _qx++) {
var _r2 = _qv.videoTracks[_qx];
for (_qy = 0; _qy < _r2.clips.numItems; _qy++) {
var _r3 = _r2.clips[_qy]; if (coEstStyle(_r3)) { _r0 = _r3.name; continue; } if (coEstBase(_r3)) { _r1 = Math.round(_r3.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r3)) continue; if (Number(_r3.end.ticks) > _qz) _qz = Number(_r3.end.ticks);
if (_r2.isMuted() || _r2.isLocked() || (_qu && !_r3.isSelected())) continue;
_qw.push({ p: _qx, s: String(_r3.start.ticks), e: String(_r3.end.ticks), nom: _r3.name, m: _r3.projectItem.nodeId, perso: coLutDose(_qv, _qx, _r3), fait: coNotre(_r3) ? true : false });
}
}
_qw.sort(function (_r4, _r5) { return Number(_r4.s) - Number(_r5.s) || _r4.p - _r5.p; });
return rtJson({ id: _qv.sequenceID, nom: _qv.name, w: Number(_qv.frameSizeHorizontal), h: Number(_qv.frameSizeVertical), pos: String(_qv.getPlayerPosition().ticks), fin: String(_qz), style: _r0, base: _r1, modele: rtModele(_qv) ? true : false, plans: _qw });
} catch (_r6) { return rtJson({ err: _r6.toString() + " (ligne " + _r6.line + ")" }); }
}
var CO_LU = {};
function coEgal(_r7, _r8) { return typeof _r7 === "number" && typeof _r8 === "number" ? Math.abs(_r7 - _r8) <= 0.00002 * Math.max(1, Math.abs(_r8)) : _r7 === _r8; }
function coNote(_r9, _ra, _rb) {
for (var _rc = 0; _rc < _ra.length; _rc++) {
var _rd = _r9.properties[_ra[_rc][0]], _re = _r9.matchName + "|" + _ra[_rc][0] + "|" + _ra[_rc][1], _rf; try { _rf = _rd.getValue(); } catch (_rg) { _rf = undefined; }
if (coEgal(_rf, _ra[_rc][1]) || (CO_LU[_re] !== undefined && coEgal(_rf, CO_LU[_re]))) continue; _rb.push([_rd, _ra[_rc][1], _re, _rf]);
}
}
function coEcrisTout(_rh, _ri) {
for (var _rj = 0; _rj < _rh.length; _rj++) {
_rh[_rj][0].setValue(_rh[_rj][1], _ri && _rj === _rh.length - 1 ? true : false);
try { var _rk = _rh[_rj][0].getValue(); if (typeof _rk === "number" && !coEgal(_rk, _rh[_rj][1]) && !coEgal(_rk, _rh[_rj][3]) && Math.abs(_rk - _rh[_rj][1]) <= 0.51) CO_LU[_rh[_rj][2]] = _rk; } catch (_rl) {}
}
return _rh.length;
}
function coEcrit(_rm, _rn, _ro, _rp, _rq) {
var _rr = coNotre(_rm);
if (!_rr) {
var _rs = _rm.components.numItems, _rt = coEffet(["Couleur Lumetri", "Lumetri Color"]), _ru = coQe(_rn, _ro);
if (!_rt || !_ru) return "ERR:Effet Couleur Lumetri introuvable.";
_ru.addVideoEffect(qe.project.getVideoEffectByName(_rt));
if (_rm.components.numItems !== _rs + 1 || _rm.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rr = _rm.components[2]; _rr.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rm)) return "ERR:Effet non reconnu.";
}
var _rv = _rq || []; coNote(_rr, _rp, _rv); if (!_rq) coEcrisTout(_rv, false);
return "OK";
}
function coRegles(_rw, _rx) {
try {
var _ry = app.project.activeSequence, _rz = [], _s0 = 0, _s1 = "", _s2, _s3, _s4; if (!_ry || _ry.sequenceID !== _rw) return "ERR:La séquence a changé.";
for (_s2 = 0; _s2 < _rx.length; _s2++) { _s3 = coPlan(_rx[_s2][0], _rx[_s2][1]); _s4 = _s3 ? coEcrit(_s3, _rx[_s2][0], _rx[_s2][1], _rx[_s2][2], _rz) : "ERR:Plan introuvable."; if (_s4 === "OK") _s0++; else _s1 = _s4; }
coEcrisTout(_rz, true); return _s0 || !_s1 ? "OK:" + _s0 : _s1;
} catch (_s5) { return "ERR:" + _s5.toString(); }
}
function coRegle(_s6, _s7, _s8, _s9) {
try { var _sa = app.project.activeSequence; if (!_sa || _sa.sequenceID !== _s6) return "ERR:La séquence a changé."; var _sb = coPlan(_s7, _s8); if (!_sb) return "ERR:Plan introuvable."; return coEcrit(_sb, _s7, _s8, _s9); } catch (_sc) { return "ERR:" + _sc.toString(); }
}
function coRendu(_sd, _se, _sf, _sg, _sh) {
var _si = app.project.activeSequence, _sj = [], _sk = "OK";
try {
if (!_si || _si.sequenceID !== _sd) return "ERR:La séquence a changé."; var _sl = coPlan(_se, _sf); if (!_sl) return "ERR:Plan introuvable.";
if (_sg) { _sk = coEcrit(_sl, _se, _sf, _sg); if (_sk !== "OK") return _sk; }
var _sm = coMilieu(_si, _sl), _sn = coLutPerso(_si, _se, _sm), _so = _sn ? _sn.nodeId : null;
for (var _sp = _se + 1; _sp < _si.videoTracks.numTracks; _sp++) for (var _sq = 0; _sq < _si.videoTracks[_sp].clips.numItems; _sq++) { var _sr = _si.videoTracks[_sp].clips[_sq]; if (Number(_sr.start.ticks) <= _sm && Number(_sr.end.ticks) > _sm && !rtOff(_sr) && !coEstBase(_sr) && !(_sn && _sr.nodeId === _so)) { _sr.disabled = true; _sj.push(_sr); } }
app.enableQE(); _si.setPlayerPosition(String(_sm)); rtPhotoPng(_sh);
} catch (_st) { _sk = "ERR:" + _st.toString(); }
for (var _ss = 0; _ss < _sj.length; _ss++) try { _sj[_ss].disabled = false; } catch (_su) {}
return _sk;
}
function coImage(_sv) {
var _sw = app.project.activeSequence, _sx = [], _sy = "OK", _sz, _t0; if (!_sw) return "ERR:Ouvre une séquence d'abord.";
try {
for (_sz = 0; _sz < _sw.videoTracks.numTracks; _sz++) for (_t0 = 0; _t0 < _sw.videoTracks[_sz].clips.numItems; _t0++) { var _t1 = _sw.videoTracks[_sz].clips[_t0]; if (coEstStyle(_t1) && !rtOff(_t1)) { _t1.disabled = true; _sx.push(_t1); } }
lumPhoto(_sv);
} catch (_t2) { _sy = "ERR:" + _t2.toString(); }
for (_t0 = 0; _t0 < _sx.length; _t0++) try { _sx[_t0].disabled = false; } catch (_t3) {}
return _sy;
}
function coPos() { try { var _t4 = app.project.activeSequence; return _t4 ? "OK:" + _t4.sequenceID + "|" + _t4.getPlayerPosition().ticks : "NON"; } catch (_t5) { return "NON"; } }
function coVue(_t6) { try { var _t7 = app.project.activeSequence; if (!_t7) return "NON"; app.enableQE(); lumPhoto(_t6); var _t8 = coTrouveStyle(_t7), _t9 = Number(_t7.getPlayerPosition().ticks); return "OK:" + (_t8 && !rtOff(_t8.c) && !_t7.videoTracks[_t8.p].isMuted() && Number(_t8.c.start.ticks) <= _t9 && Number(_t8.c.end.ticks) > _t9 ? 1 : 0); } catch (_ta) { return "ERR:" + _ta.toString(); } }
function coVa(_tb) { try { app.project.activeSequence.setPlayerPosition(String(_tb)); return "OK"; } catch (_tc) { return "ERR:" + _tc.toString(); } }
function coEnleve(_td, _te, _tf) {
try {
var _tg = app.project.activeSequence, _th = 0, _ti = 0, _tj, _tk, _tl; if (!_tg) return "ERR:Ouvre une séquence d'abord.";
for (_tj = 0; _tj < _tg.videoTracks.numTracks; _tj++) for (_tk = 0; _tk < _tg.videoTracks[_tj].clips.numItems; _tk++) {
var _tm = _tg.videoTracks[_tj].clips[_tk], _tn; if (rtAdj(_tm) || (_tf ? _tj !== _te || String(_tm.start.ticks) !== String(_tf) : _td && !_tm.isSelected())) continue; _tn = coNotre(_tm); if (!_tn) continue;
var _to = -1; for (_tl = 0; _tl < _tm.components.numItems; _tl++) if (_tm.components[_tl].matchName === CO_LUM) { _to++; var _tp = _tm.components[_tl]; if (Math.abs(Number(_tp.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _tq = coQe(_tj, _tm.start.ticks), _tr = -1, _ts = _tm.components.numItems;
for (_tl = 0; _tq && _tl < _tq.numComponents; _tl++) { var _tt = _tq.getComponentAt(_tl); if (_tt && /Lumetri/.test(String(_tt.name))) { _tr++; if (_tr === _to) { try { _tt.remove(); } catch (_tv) {} break; } } }
if (_tm.components.numItems < _ts && !coNotre(_tm)) { _th++; continue; }
_tn = coNotre(_tm); if (_tn) { var _tu = [14, 15, 19, 20, 21, 22, 24]; for (_tl = 0; _tl < _tu.length; _tl++) _tn.properties[_tu[_tl]].setValue(0, false); _ti++; }
}
return "OK:" + _th + "/" + _ti;
} catch (_tw) { return "ERR:" + _tw.toString() + " (ligne " + _tw.line + ")"; }
}
function coVoir(_tx) {
try { var _ty = app.project.activeSequence, _tz = 0; for (var _u0 = 0; _u0 < _ty.videoTracks.numTracks; _u0++) for (var _u1 = 0; _u1 < _ty.videoTracks[_u0].clips.numItems; _u1++) { var _u2 = _ty.videoTracks[_u0].clips[_u1]; if (coEstStyle(_u2)) { _u2.disabled = !_tx; _tz++; } } return "OK:" + _tz; } catch (_u3) { return "ERR:" + _u3.toString(); }
}
function coLutCherche() { try { var _u4 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _u5, _u6; for (_u5 = 0; _u5 < _u4.length; _u5++) { var _u7 = new Folder(_u4[_u5]).getFiles("*.cube"), _u8 = null; for (_u6 = 0; _u7 && _u6 < _u7.length; _u6++) if (!/^\._/.test(_u7[_u6].name) && /v-?709/i.test(decodeURI(_u7[_u6].name)) && !_u8) _u8 = _u7[_u6]; if (_u8) return "OK:" + _u8.fsName; } return "OK:"; } catch (_u9) { return "OK:"; } }
function coBaseModele(_ua) { var _ub = rtDossier(false); if (!_ub) return null; for (var _uc = 0; _uc < _ub.children.numItems; _uc++) if (_ub.children[_uc].name === _ua) return _ub.children[_uc]; return null; }
function coBasePret(_ud) { return coBaseModele(_ud) ? "OK:1" : "OK:0"; }
function coBaseImport(_ue, _uf) {
var _ug = app.project.activeSequence.sequenceID;
try {
var _uh = rtDossier(true); app.project.importFiles([_ue], true, _uh, false);
function _ui(_ul) { for (var _um = _ul.children.numItems - 1; _um >= 0; _um--) { var _un = _ul.children[_um]; if (_un.type === 2) _ui(_un); else if (_un.isSequence() && _un.name === "RED_TMP") { for (var _uo = app.project.sequences.numSequences - 1; _uo >= 0; _uo--) if (app.project.sequences[_uo].projectItem.nodeId === _un.nodeId) { app.project.deleteSequence(app.project.sequences[_uo]); break; } } else if (_un.name === _uf && _ul !== _uh) _un.moveBin(_uh); } }
_ui(_uh); var _uj = app.project.rootItem; for (var _uk = _uj.children.numItems - 1; _uk >= 0; _uk--) if (_uj.children[_uk].name === _uf) _uj.children[_uk].moveBin(_uh);
rtRetour(_ug); return coBaseModele(_uf) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_up) { rtRetour(_ug); return "ERR:" + _up.toString() + " (ligne " + _up.line + ")"; }
}
function coTrouveBase(_uq) { for (var _ur = 0; _ur < _uq.videoTracks.numTracks; _ur++) for (var _us = 0; _us < _uq.videoTracks[_ur].clips.numItems; _us++) if (coEstBase(_uq.videoTracks[_ur].clips[_us])) return { c: _uq.videoTracks[_ur].clips[_us], p: _ur }; return null; }
function coBase(_ut) {
var _uu = null;
try {
var _uv = app.project.activeSequence, _uw, _ux, _uy; if (!_uv || _uv.sequenceID !== _ut.id) return "ERR:La séquence a changé."; var _uz = coTrouveBase(_uv), _v0 = _uz ? _uz.c : null, _v1 = Number(_uv.timebase), _v2 = Number(_ut.fin), _v3 = _uz ? _uz.p : -1;
if (_ut.nom && (!_v0 || _v0.projectItem.name !== _ut.nom)) {
var _v4 = coBaseModele(_ut.nom), _v5 = -1; if (!_v4) return "ERR:Calque 709 absent."; if (!(_v2 > 0)) return "ERR:La séquence est vide.";
if (_v0) { _v0.remove(false, false); _v0 = null; }
else {
for (_ux = 0; _ux < _uv.videoTracks.numTracks; _ux++) for (_uw = 0; _uw < _uv.videoTracks[_ux].clips.numItems; _uw++) { _uy = _uv.videoTracks[_ux].clips[_uw]; if (coFilme(_uy) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_uy.projectItem.getMediaPath())) _v5 = _ux; }
if (_v5 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v3 = _v5 + 1;
if (_v3 >= _uv.videoTracks.numTracks || _uv.videoTracks[_v3].clips.numItems || _uv.videoTracks[_v3].isLocked() || _uv.videoTracks[_v3].isMuted()) { var _v6 = _uv.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v3, 0); if (_uv.videoTracks.numTracks <= _v6 || _uv.videoTracks[_v3].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_v4.setInPoint(0, 4); _v4.setOutPoint(_v2 / RT_TICKS, 4); _uv.videoTracks[_v3].overwriteClip(_v4, rtT(0)); for (_uw = 0; _uw < _uv.videoTracks[_v3].clips.numItems; _uw++) if (_uv.videoTracks[_v3].clips[_uw].projectItem.name === _ut.nom) _v0 = _uv.videoTracks[_v3].clips[_uw]; if (!_v0) return "ERR:Calque non posé."; _uu = _v0; _v0.name = CO_BASE + " " + _ut.lut;
}
if (!_v0) return "ERR:Pose d'abord la base 709."; if (_v2 > 0 && Math.abs(Number(_v0.end.ticks) - _v2) > _v1 / 2) _v0.end = rtT(_v2);
var _v7 = []; coNote(_v0.components[0], [[0, _ut.dose]], _v7); coEcrisTout(_v7, true); if (rtOff(_v0)) _v0.disabled = false; return "OK:" + (_uu ? 1 : 0);
} catch (_v8) { try { if (_uu) _uu.remove(false, false); } catch (_v9) {} return "ERR:" + _v8.toString() + " (ligne " + _v8.line + ")"; }
}
function coBaseEnleve() { try { var _va = app.project.activeSequence, _vb = 0, _vc; while (_vb < 5000 && (_vc = coTrouveBase(_va))) { _vc.c.remove(false, false); _vb++; } return "OK:" + _vb; } catch (_vd) { return "ERR:" + _vd.toString(); } }
function coTrouveStyle(_ve) { for (var _vf = _ve.videoTracks.numTracks - 1; _vf >= 0; _vf--) for (var _vg = 0; _vg < _ve.videoTracks[_vf].clips.numItems; _vg++) if (coEstStyle(_ve.videoTracks[_vf].clips[_vg])) return { c: _ve.videoTracks[_vf].clips[_vg], p: _vf }; return null; }
function coStyleEnleve() { try { var _vh = app.project.activeSequence, _vi = 0, _vj; while (_vi < 5000 && (_vj = coTrouveStyle(_vh))) { _vj.c.remove(false, false); _vi++; } return "OK:" + _vi; } catch (_vk) { return "ERR:" + _vk.toString(); } }
function coTrouveFx(_vl, _vm) {
for (var _vn = 0; _vn < _vl.components.numItems; _vn++) { var _vo = _vl.components[_vn]; if (_vo.matchName !== _vm.m) continue; if (!_vm.sel) return { k: _vo, i: _vn }; var _vp = Number(_vo.properties[_vm.sel[0]].getValue()); if (_vm.sel.length > 2 ? _vp >= _vm.sel[2] && _vp < _vm.sel[3] : Math.abs(_vp - _vm.sel[1]) < 1) return { k: _vo, i: _vn }; }
return null;
}
function coPoseFx(_vq, _vr, _vs) {
var _vt = _vq.components.numItems, _vu = coQe(_vr, _vq.start.ticks); if (!_vu) return null; _vu.addVideoEffect(qe.project.getVideoEffectByName(_vs)); return _vq.components.numItems === _vt + 1 ? _vq.components[2] : null;
}
function coNoteFx(_vv, _vw, _vx) {
var _vy, _vz = []; for (_vy = 0; _vy < _vw.v.length; _vy++) if (_vw.on || _vw.v[_vy][1] === 0) _vz.push(_vw.v[_vy]); coNote(_vv, _vz, _vx); if (!_vw.coul || !_vw.on) return;
var _w0 = _vv.properties[_vw.coul[0]], _w1 = _vv.matchName + "|coul|" + _vw.coul.join(), _w2 = null; try { _w2 = String(_w0.getColorValue()); } catch (_w3) {}
if (_w2 !== null && (_w2 === "255," + _vw.coul.slice(1).join() || _w2 === CO_LU[_w1])) return; _w0.setColorValue(255, _vw.coul[1], _vw.coul[2], _vw.coul[3], false); try { CO_LU[_w1] = String(_w0.getColorValue()); } catch (_w4) {}
}
function coStyle(_w5) {
var _w6 = null, _w7 = null;
try {
var _w8 = app.project.activeSequence, _w9, _wa, _wb, _wc; if (!_w8 || _w8.sequenceID !== _w5.id) return "ERR:La séquence a changé.";
_w9 = Number(_w8.timebase); var _wd = coTrouveStyle(_w8), _we = _wd ? _wd.c : null, _wf = _w5.fx || [], _wg = _wd ? _wd.p : -1, _wh = 0, _wi = Number(_w5.fin), _wj = [], _wk, _wl;
if (_we) {
var _wm = 1e9, _wn = false;
for (_wa = 0; _wa < _wf.length; _wa++) { _wl = coTrouveFx(_we, _wf[_wa]); if (_wl) { if (_wl.i > _wm) _wn = true; _wm = _wl.i; } }
for (_wa = 0; _wa < _wf.length; _wa++) if (_wf[_wa].on && !coTrouveFx(_we, _wf[_wa])) { if (_wf[_wa].avant) _wn = true; for (_wb = _wa + 1; _wb < _wf.length; _wb++) if (coTrouveFx(_we, _wf[_wb])) _wn = true; }
if (_wn) { _w7 = { d: Number(_we.start.ticks), f: Number(_we.end.ticks) }; if (_w8.videoTracks[_wg].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _wo = _we && _we.projectItem ? String(_we.projectItem.name) : ""; if (_we && !_w7 && (_w5.modele ? _wo !== _w5.modele : _wo.indexOf(CO_TABLE) === 0)) { _w7 = { d: Number(_we.start.ticks), f: Number(_we.end.ticks) }; if (_w8.videoTracks[_wg].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_w5.vite && (!_we || _w7)) return "ERR:relire";
if (!_we || _w7) {
var _wp = _w5.modele ? coBaseModele(_w5.modele) : rtModele(_w8), _wq = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _wr = -1;
if (!_wp) return "ERR:Calque modèle absent."; if (!_wq[0] || !_wq[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wi > 0)) return "ERR:La séquence est vide.";
if (_w7) { _wh = _w7.d; _wi = _w7.f; _we.remove(false, false); }
else {
for (_wc = 0; _wc < _w8.videoTracks.numTracks; _wc++) if (_w8.videoTracks[_wc].clips.numItems) _wr = _wc;
for (_wc = _wr + 1; _wc < _w8.videoTracks.numTracks && _wg < 0; _wc++) if (!_w8.videoTracks[_wc].isLocked() && !_w8.videoTracks[_wc].isMuted()) _wg = _wc;
if (_wg < 0) { var _ws = _w8.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ws, 0); if (_w8.videoTracks.numTracks <= _ws) return "ERR:Ajoute une piste vidéo en haut."; _wg = _ws; }
}
_wp.setInPoint(0, 4); _wp.setOutPoint((_wi - _wh) / RT_TICKS, 4); _w8.videoTracks[_wg].overwriteClip(_wp, rtT(_wh)); _we = null;
for (_wa = 0; _wa < _w8.videoTracks[_wg].clips.numItems; _wa++) if (Math.abs(Number(_w8.videoTracks[_wg].clips[_wa].start.ticks) - _wh) < _w9 / 2) _we = _w8.videoTracks[_wg].clips[_wa];
if (!_we) return "ERR:Calque non posé."; _w6 = _we;
if (Math.abs(Number(_we.end.ticks) - _wi) > _w9 / 2) _we.end = rtT(_wi);
_we.name = CO_NOM;
for (_wa = 0; _wa < _wf.length; _wa++) if (_wf[_wa].avant && _wf[_wa].on) { _wk = coEffet(_wf[_wa].noms); if (_wk) coPoseFx(_we, _wg, _wk); }
if (!coPoseFx(_we, _wg, _wq[0]) || !coPoseFx(_we, _wg, _wq[1])) { _we.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wa = 0; _wa < _wf.length; _wa++) if (_wf[_wa].on && !coTrouveFx(_we, _wf[_wa])) {
_wk = coEffet(_wf[_wa].noms); _wb = _wk ? coPoseFx(_we, _wg, _wk) : null; if (!_wb) { _wj.push(_wf[_wa].k); continue; } if (_wf[_wa].sel) _wb.properties[_wf[_wa].sel[0]].setValue(_wf[_wa].sel[1], false);
}
var _wt = null, _wu = null, _wv = []; for (_wb = 0; _wb < _we.components.numItems; _wb++) { if (_we.components[_wb].matchName === CO_CDL) _wt = _we.components[_wb]; if (_we.components[_wb].matchName === CO_LUM) _wu = _we.components[_wb]; }
if (!_wt || !_wu) { if (_w6) _w6.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wa = 0; _wa < _w5.cdl.length; _wa++) coNote(_wt, [[_wa, _w5.cdl[_wa]]], _wv);
coNote(_wu, _w5.lum, _wv);
for (_wa = 0; _wa < _wf.length; _wa++) if (_wl = coTrouveFx(_we, _wf[_wa])) coNoteFx(_wl.k, _wf[_wa], _wv);
coNote(_we.components[0], [[0, _w5.force]], _wv); coEcrisTout(_wv, true); if (_w5.vite !== 2 && _we.name !== _w5.nom) _we.name = _w5.nom;  if (rtOff(_we)) _we.disabled = false;
return "OK:" + Math.round(Number(_we.end.ticks) / _w9) + "/" + Math.round(Number(_w5.fin) / _w9) + "/" + _wj.join(",");
} catch (_ww) { try { if (_w6) _w6.remove(false, false); } catch (_wx) {} return "ERR:" + _ww.toString() + " (ligne " + _ww.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_wy) {
var _wz = app.project.rootItem, _x0 = null, _x1, _x2 = new File(_wy).fsName; for (_x1 = 0; _x1 < _wz.children.numItems; _x1++) if (_wz.children[_x1].name === "RED SFX" && _wz.children[_x1].type === 2) _x0 = _wz.children[_x1];
if (!_x0) _x0 = _wz.createBin("RED SFX");
function _x3() { for (var _x5 = _x0.children.numItems - 1; _x5 >= 0; _x5--) try { if (rtMeme(_x0.children[_x5].getMediaPath(), _x2)) return _x0.children[_x5]; } catch (_x6) {} return null; }
var _x4 = _x3(); if (_x4) return _x4; if (!new File(_wy).exists) return null; app.project.importFiles([_x2], true, _x0, false); return _x3();
}
function sfxTrouve(_x7, _x8, _x9) { if (_x8 >= _x7.audioTracks.numTracks) return null; var _xa = _x7.audioTracks[_x8].clips; for (var _xb = 0; _xb < _xa.numItems; _xb++) if (String(_xa[_xb].start.ticks) === String(_x9) && _xa[_xb].name.indexOf(SFX_NOM) === 0) return _xa[_xb]; return null; }
function sfxPose(_xc) {
var _xd = null;
try {
var _xe = app.project.activeSequence, _xf, _xg; if (!_xe) return "ERR:Ouvre une séquence d'abord."; if (_xc.seq && _xc.seq !== _xe.sequenceID) return "ERR:La séquence a changé.";
var _xh = sfxItem(_xc.f); if (!_xh) return "ERR:Son introuvable : " + _xc.nom;
var _xi = Number(_xe.timebase), _xj = RT_TICKS, _xk = Number(_xc.cible), _xl = _xk - _xc.pic / _xc.v * _xj, _xm = 0; if (_xl < 0) { _xm = -_xl / _xj * _xc.v; _xl = 0; }
_xl = Math.round(_xl / _xi) * _xi; var _xn = _xl + (_xc.fin - _xm) / _xc.v * _xj, _xo = _xi * 4, _xp = _xl + (_xc.duree - _xm) * _xj; if (_xn - _xl < _xi * 2) return "ERR:Son trop court à cet endroit.";
var _xq = _xc.ancien ? sfxTrouve(_xe, _xc.ancien.piste, _xc.ancien.start) : null, _xr = _xq ? _xc.ancien.piste : -1; if (_xc.ancien && !_xq) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xq) _xq.remove(false, false);
function _xs(_y2) { var _y3 = _xe.audioTracks[_y2]; try { if (_y3.isLocked() || _y3.isMuted()) return false; } catch (_y5) {} for (var _y4 = 0; _y4 < _y3.clips.numItems; _y4++) if (Number(_y3.clips[_y4].start.ticks) < Math.max(_xn, _xp) + _xo && Number(_y3.clips[_y4].end.ticks) > _xl - _xo) return false; return true; }
var _xt = _xr >= 0 && _xs(_xr) ? _xr : -1; for (_xg = 1; _xg < _xe.audioTracks.numTracks && _xt < 0; _xg++) if (_xs(_xg)) _xt = _xg;
app.enableQE(); if (_xt < 0) { var _xu = _xe.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _xu); if (_xe.audioTracks.numTracks <= _xu) return "ERR:Ajoute une piste audio libre."; _xt = _xu; }
_xh.setInPoint(_xm, 4); _xh.setOutPoint(_xc.duree, 4); var _xv = _xe.audioTracks[_xt]; _xv.overwriteClip(_xh, rtT(_xl));
for (_xf = 0; _xf < _xv.clips.numItems; _xf++) if (Math.abs(Number(_xv.clips[_xf].start.ticks) - _xl) < _xi / 2) _xd = _xv.clips[_xf]; if (!_xd) return "ERR:Son non posé.";
_xd.name = SFX_NOM + _xc.nom; var _xw = 1;
if (Math.abs(_xc.v - 1) > 0.004) {
var _xx = qe.project.getActiveSequence().getAudioTrackAt(_xt), _xy = null; for (_xf = 0; _xf < _xx.numItems; _xf++) { var _xz = _xx.getItemAt(_xf); if (_xz && _xz.type === "Clip" && String(_xz.start.ticks) === String(_xd.start.ticks)) _xy = _xz; }
if (_xy) _xy.setSpeed(_xc.v, "", false, _xc.ton === true, false);
for (_xf = 0; _xf < _xv.clips.numItems; _xf++) if (Math.abs(Number(_xv.clips[_xf].start.ticks) - _xl) < _xi / 2) _xd = _xv.clips[_xf];
_xw = Number(_xd.getSpeed()) || 1; if (Math.abs(_xw - 1) < 0.004 && _xy) _xw = _xc.v;
}
_xd.end = rtT(Number(_xd.start.ticks) + Math.max(_xi, Math.round((_xc.fin - _xm) / _xw * _xj / _xi) * _xi));
var _y0 = _xk - (Number(_xd.start.ticks) + (_xc.pic - _xm) / _xw * _xj); if (!_xm && Math.abs(_y0) > _xi / 2 && Math.abs(_y0) < _xo) { var _y1 = new Time(); _y1.ticks = String(Math.round(_y0 / _xi) * _xi); _xd.move(_y1); }
_xd.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xc.db) - 15) / 20), true);
return "OK:" + _xt + "/" + _xd.start.ticks + "/" + Math.round((Number(_xd.start.ticks) + (_xc.pic - _xm) / _xw * _xj - _xk) / _xj * 1000) + "/" + Math.round(_xw * 100);
} catch (_y6) { try { if (_xd) _xd.remove(false, false); } catch (_y7) {} return "ERR:" + _y6.toString() + " (ligne " + _y6.line + ")"; }
}
function sfxEnleve(_y8) {
try {
var _y9 = app.project.activeSequence, _ya = 0, _yb, _yc, _yd; if (!_y9) return "ERR:Ouvre une séquence d'abord.";
if (_y8) { for (_yb = 0; _yb < _y8.length; _yb++) { _yd = sfxTrouve(_y9, _y8[_yb][0], _y8[_yb][1]); if (_yd) { _yd.remove(false, false); _ya++; } } return "OK:" + _ya; }
var _ye = Number(_y9.getPlayerPosition().ticks); for (_yc = _y9.audioTracks.numTracks - 1; _yc >= 0 && !_ya; _yc--) for (_yb = 0; _yb < _y9.audioTracks[_yc].clips.numItems; _yb++) { _yd = _y9.audioTracks[_yc].clips[_yb]; if (_yd.name.indexOf(SFX_NOM) === 0 && Number(_yd.start.ticks) <= _ye && Number(_yd.end.ticks) > _ye) { _yd.remove(false, false); _ya++; break; } }
return "OK:" + _ya;
} catch (_yf) { return "ERR:" + _yf.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_yg) { return _yg.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yh, _yi) {
for (var _yj = _yh.videoTracks.numTracks - 1; _yj >= 0; _yj--) { var _yk = _yh.videoTracks[_yj]; if (_yk.isMuted()) continue; for (var _yl = 0; _yl < _yk.clips.numItems; _yl++) { var _ym = _yk.clips[_yl]; if (Number(_ym.start.ticks) <= _yi && Number(_ym.end.ticks) > _yi && !lumEst(_ym) && coFilme(_ym)) return { c: _ym, p: _yj }; } }
return null;
}
function lumFiche(_yn, _yo, _yp) { return { p: _yp, s: String(_yo.start.ticks), e: String(_yo.end.ticks), nom: _yo.name }; }
function rtChoisi(_yq, _yr) { try { var _ys = _yq.getSelection(), _yt; if (!_ys) return true; for (_yt = 0; _yt < _ys.length; _yt++) if (_ys[_yt] && _yr(_ys[_yt])) return true; return false; } catch (_yu) { return true; } }
function lumPlan(_yv) {
try {
var _yw = app.project.activeSequence; if (!_yw) return rtJson({ err: "Ouvre une séquence d'abord." });
var _yx = Number(_yw.getPlayerPosition().ticks), _yy = [], _yz, _z0, _z1, _z2 = null, _z3 = 0, _z4 = null, _z5 = "", _z6 = _yw.videoTracks, _z7 = _z6.numTracks, _z8, _z9, _za, _zb = _yv || rtChoisi(_yw, lumEst);
for (_yz = 0; _yz < _z7; _yz++) {
_z8 = _z6[_yz].clips; _z9 = _z8.numItems; if (!_z9) continue; _za = _z6[_yz].isMuted();
for (_z0 = 0; _z0 < _z9; _z0++) {
_z1 = _z8[_z0];
if (_zb && _z1.isSelected()) { if (lumEst(_z1)) { _z3++; _z2 = { piste: _yz, start: String(_z1.start.ticks), nom: _z1.name }; } else if (_yv && coFilme(_z1)) _yy.push(lumFiche(_yw, _z1, _yz)); }
if (_yv || Number(_z1.start.ticks) > _yx || Number(_z1.end.ticks) <= _yx) continue;
if (lumEst(_z1)) { if (!rtOff(_z1)) _z5 += "L"; continue; } if (poEst(_z1)) { if (!rtOff(_z1)) _z5 += "P"; continue; }
if (!_za && !(_z4 && _z4.p === _yz) && coFilme(_z1)) _z4 = { c: _z1, p: _yz };
}
}
if (_z4) _yy.push(lumFiche(_yw, _z4.c, _z4.p));
var _zc = ""; try { _zc = new File(rtChemin(app.project.path)).parent.fsName; } catch (_ze) {}
var _zd = 0; try { _zd = Number(_yw.getSettings().workingColorSpace.transferCharacteristic); } catch (_zf) {}
return rtJson({ id: _yw.sequenceID, w: Number(_yw.frameSizeHorizontal), h: Number(_yw.frameSizeVertical), im: Number(_yw.timebase), fps: RT_TICKS / Number(_yw.timebase), pos: String(_yx), dossier: _zc, hdr: _zd === 16 || _zd === 18, lum: _z3 === 1 ? _z2 : null, ici: _yv ? null : _z5, plans: _yy });
} catch (_zg) { return rtJson({ err: _zg.toString() + " (ligne " + _zg.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zh, _zi) {
var _zj = app.project.activeSequence; if (rtSuite(_zj, Number(_zj.getPlayerPosition().ticks), 1, [_zh], "jpg", !_zi)) return;
if (lumJpg) { try {
var _zk = new File(_zh).fsName, _zl = new File(_zk + ".jpg"), _zm, _zn = new File(_zk), _zo = qe.project.getActiveSequence(); if (_zl.exists) _zl.remove(); _zo.exportFrameJPEG(_zo.CTI.timecode, _zk);
for (_zm = 0; _zm < 8; _zm++) { if (_zl.exists && _zl.length > 0) return; if (_zn.exists && _zn.length > 0 && _zn.rename(decodeURI(_zl.name))) return; $.sleep(40); }
} catch (_zp) {} lumJpg = false; }
rtPhotoPng(_zh);
}
function lumVue(_zq) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zq); return "OK"; } catch (_zr) { return "ERR:" + _zr.toString(); } }
function lumPhotos(_zs, _zt, _zu, _zv, _zw) {
var _zx = app.project.activeSequence, _zy = [], _zz = "OK", _100, _101 = null, _102, _103, _104;
try {
if (!_zx || _zx.sequenceID !== _zs) return "ERR:La séquence a changé."; var _105 = coPlan(_zt, _zu); if (!_105) return "ERR:Le plan a bougé, recommence.";
var _106 = Number(_zx.timebase), _107 = Number(_105.start.ticks), _108 = _107 + _zv[0] * _106, _109 = _107 + (_zv[_zv.length - 1] + 1) * _106; _101 = _zx.getPlayerPosition().ticks;
for (_102 = _zt + 1; _102 < _zx.videoTracks.numTracks; _102++) for (_103 = 0; _103 < _zx.videoTracks[_102].clips.numItems; _103++) { _100 = _zx.videoTracks[_102].clips[_103]; if (Number(_100.start.ticks) < _109 && Number(_100.end.ticks) > _108 && !rtOff(_100) && !coEstBase(_100)) { _100.disabled = true; _zy.push(_100); } }
app.enableQE(); var _10a = _zv[_zv.length - 1] - _zv[0] + 1, _10b = []; for (_103 = 0; _103 < _10a; _103++) _10b.push(null); for (_103 = 0; _103 < _zv.length; _103++) _10b[_zv[_103] - _zv[0]] = _zw + _zv[_103];
if (_10a > 3 * _zv.length || !rtSuite(_zx, _108, _10a, _10b, "jpg", true)) for (_103 = 0; _103 < _zv.length; _103++) { _zx.setPlayerPosition(String(_107 + _zv[_103] * _106)); lumPhoto(_zw + _zv[_103]); }
} catch (_10c) { _zz = "ERR:" + _10c.toString(); }
for (_104 = 0; _104 < _zy.length; _104++) try { _zy[_104].disabled = false; } catch (_10d) {}
if (_101 !== null) try { _zx.setPlayerPosition(String(_101)); } catch (_10e) {}
return _zz;
}
function lumItem(_10f) {
var _10g = app.project.rootItem, _10h = null, _10i, _10j = new File(_10f).fsName; for (_10i = 0; _10i < _10g.children.numItems; _10i++) if (_10g.children[_10i].name === "RED LUMIÈRES" && _10g.children[_10i].type === 2) _10h = _10g.children[_10i];
if (!_10h) _10h = _10g.createBin("RED LUMIÈRES");
function _10k() { for (var _10m = _10h.children.numItems - 1; _10m >= 0; _10m--) try { if (rtMeme(_10h.children[_10m].getMediaPath(), _10j)) return _10h.children[_10m]; } catch (_10n) {} return null; }
var _10l = _10k(); if (_10l) return _10l; if (!new File(_10f).exists) return null; app.project.importFiles([_10j], true, _10h, false); return _10k();
}
function lumTrouve(_10o, _10p) { if (!_10p || _10p.piste >= _10o.videoTracks.numTracks) return null; var _10q = _10o.videoTracks[_10p.piste].clips; for (var _10r = 0; _10r < _10q.numItems; _10r++) if (String(_10q[_10r].start.ticks) === String(_10p.start) && lumEst(_10q[_10r])) return _10q[_10r]; return null; }
function lumGlow(_10s, _10t, _10u, _10v) {
var _10w = app.project.activeSequence, _10x, _10y, _10z, _110 = Number(_10t), _111 = Number(_10u), _112, _113; for (_10x = _10s + 1; _10x < _10w.videoTracks.numTracks; _10x++) { _10z = _10w.videoTracks[_10x].clips; var _114 = false; for (_10y = 0; _10y < _10z.numItems; _10y++) { _112 = _10z[_10y]; _113 = Math.min(_111, Number(_112.end.ticks)) - Math.max(_110, Number(_112.start.ticks)); if (_113 <= 0) continue; if (_112.name === LUM_NOM + _10v && _113 > (_111 - _110) / 2 && _113 > (Number(_112.end.ticks) - Number(_112.start.ticks)) / 2) return "OK:" + rtJson({ piste: _10x, start: String(_112.start.ticks) }); if (!lumEst(_112) && coFilme(_112) && Math.abs(Number(_112.start.ticks) - _110) < Number(_10w.timebase)) _114 = true; } if (_114) break; } return "OK:null";
}
function lumLa(_115) { return lumTrouve(app.project.activeSequence, _115) ? "OK:1" : "OK:0"; }
function lumPose(_116) {
var _117 = null;
try {
var _118 = app.project.activeSequence, _119, _11a, _11b; if (!_118 || _118.sequenceID !== _116.id) return "ERR:La séquence a changé."; var _11c = coPlan(_116.p, _116.s); if (!_11c) return "ERR:Le plan a bougé, recommence.";
var _11d = _116.suite ? poItem(_116.f, true, RT_TICKS / Number(_118.timebase)) : lumItem(_116.f); if (!_11d) return "ERR:Image de lumière introuvable.";
var _11e = Number(_118.timebase), _11f = Number(_11c.start.ticks), _11g = Number(_11c.end.ticks), _11h = lumTrouve(_118, _116.ancien), _11i = _11h ? _116.ancien.piste : -1; if (_11h) _11h.remove(false, false);
_11d.setInPoint(0, 4); _11d.setOutPoint((_11g - _11f - _11e / 4) / RT_TICKS, 4); var _11j = _11g;
function _11k(_11t) { var _11u = _118.videoTracks[_11t]; if (_11u.isLocked() || _11u.isMuted()) return false; for (var _11v = 0; _11v < _11u.clips.numItems; _11v++) if (Number(_11u.clips[_11v].start.ticks) < Math.max(_11g, _11j) - _11e / 2 && Number(_11u.clips[_11v].end.ticks) > _11f + _11e / 2) return false; return true; }
var _11l = _11i > _116.p && _11k(_11i) ? _11i : -1; for (_11a = _116.p + 1; _11a < _118.videoTracks.numTracks && _11l < 0; _11a++) if (_11k(_11a)) _11l = _11a;
if (_11l < 0) { app.enableQE(); var _11m = _118.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11m, 0); if (_118.videoTracks.numTracks <= _11m) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11l = _11m; }
var _11n = _118.videoTracks[_11l]; _11n.overwriteClip(_11d, rtT(_11f)); for (_11b = 0; _11b < _11n.clips.numItems; _11b++) if (Math.abs(Number(_11n.clips[_11b].start.ticks) - _11f) < _11e / 2) _117 = _11n.clips[_11b]; if (!_117) return "ERR:Lumière non posée.";
_117.end = rtT(_11g); if (Math.abs(Number(_117.end.ticks) - _11g) > _11e) { _117.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_117.name = LUM_NOM + _116.nom; var _11o = _117.components[0], _11p = _117.components[1], _11q = Number(_117.inPoint.ticks);
_11o.properties[1].setValue(22, false); _11p.properties[1].setValue(_116.ech, false); _11p.properties[4].setValue(_116.rot, false);
function _11r(_11w, _11x, _11y) { if (_11x.length === 1) { _11w.setValue(_11y(_11x[0]), false); return; } _11w.setTimeVarying(true); for (var _11z = 0; _11z < _11x.length; _11z++) { var _120 = new Time(); _120.ticks = String(Math.round(_11q + _11x[_11z][0] * _11e)); _11w.addKey(_120); _11w.setValueAtKey(_120, _11y(_11x[_11z]), _11z === _11x.length - 1); } }
_11r(_11o.properties[0], _116.V, function (_121) { return _121[1]; }); _11r(_11p.properties[0], _116.P, function (_122) { return [_122[1], _122[2]]; });
try { var _11s = _118.getSelection(); for (_119 = 0; _11s && _119 < _11s.length; _119++) _11s[_119].setSelected(false, false); _117.setSelected(false, true); } catch (_123) {}
return "OK:" + _11l + "/" + _117.start.ticks;
} catch (_124) { try { if (_117) _117.remove(false, false); } catch (_125) {} return "ERR:" + _124.toString() + " (ligne " + _124.line + ")"; }
}
function lumEnleve() {
try {
var _126 = app.project.activeSequence, _127 = 0, _128, _129, _12a; if (!_126) return "ERR:Ouvre une séquence d'abord."; var _12b = Number(_126.getPlayerPosition().ticks);
for (_128 = _126.videoTracks.numTracks - 1; _128 >= 0; _128--) for (_129 = _126.videoTracks[_128].clips.numItems - 1; _129 >= 0; _129--) { _12a = _126.videoTracks[_128].clips[_129]; if (lumEst(_12a) && _12a.isSelected()) { _12a.remove(false, false); _127++; } }
for (_128 = _126.videoTracks.numTracks - 1; _128 >= 0 && !_127; _128--) for (_129 = 0; _129 < _126.videoTracks[_128].clips.numItems; _129++) { _12a = _126.videoTracks[_128].clips[_129]; if (lumEst(_12a) && Number(_12a.start.ticks) <= _12b && Number(_12a.end.ticks) > _12b) { _12a.remove(false, false); _127++; break; } }
return "OK:" + _127;
} catch (_12c) { return "ERR:" + _12c.toString(); }
}
function cbCouleur(_12d) { try { var _12e = _12d.getColorValue(); return !!_12e && _12e.length === 4; } catch (_12f) { return false; } }
function cbPlan(_12g, _12h, _12i) {
var _12j = { p: _12h, s: String(_12g.start.ticks), nom: _12g.name, P: [] }, _12k, _12l, _12m, _12n, _12o, _12p, _12q, _12r = 1, _12s = false; try { _12r = Math.abs(_12g.getSpeed()) || 1; _12s = !!_12g.isSpeedReversed(); } catch (_12t) {}
try { _12j.inv = _12s || Math.abs(Number(_12g.outPoint.ticks) - Number(_12g.inPoint.ticks) - Number(_12g.end.ticks) + Number(_12g.start.ticks)) > RT_TICKS / 10; } catch (_12u) {}
_12j.a = Math.round(_12r * Number(_12g.inPoint.ticks)); _12j.z = _12j.a + Math.round(_12r * (Number(_12g.end.ticks) - Number(_12g.start.ticks)));
_12j.v = _12r; _12j.tete = String(Math.round(_12r * (Number(_12g.inPoint.ticks) + (_12s ? Number(_12g.end.ticks) - _12i : _12i - Number(_12g.start.ticks)))));
for (_12k = 0; _12k < _12g.components.numItems; _12k++) for (_12l = 0; _12l < _12g.components[_12k].properties.numItems; _12l++) {
_12o = _12g.components[_12k].properties[_12l]; try { if (!_12o.isTimeVarying()) continue; _12n = _12o.getKeys(); if (!_12n || _12n.length < 2) continue; if (cbCouleur(_12o)) continue; _12q = []; for (_12m = 0; _12m < _12n.length && _12q; _12m++) { _12p = _12o.getValueAtKey(_12n[_12m]); if (typeof _12p === "number") _12q.push([String(_12n[_12m].ticks), _12p]); else if (_12p && _12p.length === 2 && typeof _12p[0] === "number") _12q.push([String(_12n[_12m].ticks), [_12p[0], _12p[1]]]); else _12q = null; } if (_12q) _12j.P.push({ c: _12k, i: _12l, m: _12g.components[_12k].matchName, n: _12o.displayName, K: _12q }); } catch (_12v) {}
}
return _12j;
}
function cbNous(_12w) { return rtEstRed(_12w) || shuEst(_12w) || lumEst(_12w) || poEst(_12w) || /^3D( ·| FOND)/.test(_12w.name); }
function cbLit() {
try {
var _12x = app.project.activeSequence, _12y = [], _12z, _130, _131, _132, _133 = 0; if (!_12x) return rtJson({ err: "Ouvre une séquence d'abord." }); var _134 = Number(_12x.getPlayerPosition().ticks);
for (_12z = 0; _12z < _12x.videoTracks.numTracks; _12z++) for (_130 = 0; _130 < _12x.videoTracks[_12z].clips.numItems && _12y.length < 40; _130++) { _131 = _12x.videoTracks[_12z].clips[_130]; if (_131.isSelected() && !cbNous(_131)) { _133++; _132 = cbPlan(_131, _12z, _134); if (_132.P.length) _12y.push(_132); } }
for (_12z = _12x.videoTracks.numTracks - 1; _12z >= 0 && !_133 && !_12y.length; _12z--) if (!_12x.videoTracks[_12z].isMuted()) for (_130 = 0; _130 < _12x.videoTracks[_12z].clips.numItems; _130++) { _131 = _12x.videoTracks[_12z].clips[_130]; if (Number(_131.start.ticks) <= _134 && Number(_131.end.ticks) > _134 && !cbNous(_131) && !rtOff(_131)) { _132 = cbPlan(_131, _12z, _134); if (_132.P.length) { _12y.push(_132); break; } } }
return rtJson({ id: _12x.sequenceID, im: Number(_12x.timebase), choix: _133, L: _12y });
} catch (_135) { return rtJson({ err: _135.toString() + " (ligne " + _135.line + ")" }); }
}
function cbPose(_136) {
try {
var _137 = app.project.activeSequence; if (!_137 || _137.sequenceID !== _136.id) return "ERR:La séquence a changé."; var _138 = _137.videoTracks[_136.p].clips, _139 = null, _13a, _13b, _13c = 0; for (_13a = 0; _13a < _138.numItems; _13a++) if (String(_138[_13a].start.ticks) === String(_136.s)) _139 = _138[_13a];
var _13d = _139 && _139.components[_136.c]; if (!_13d || _13d.matchName !== _136.m) return "ERR:Le plan a changé, recommence."; var _13e = _13d.properties[_136.i], _13f = Number(_137.timebase) / 4;
function _13g(_13t) { var _13u = new Time(); _13u.ticks = String(Math.round(_13t)); return _13u; }
var _13h = _13e.getKeys(), _13i = []; for (_13b = 0; _13b < _13h.length; _13b++) _13i.push(Number(_13h[_13b].ticks));
if (_136.B) {
var _13j = _13g(Number(_136.B.a)), _13k = _13g(Number(_136.B.z)), _13l = _13g(_136.B.n);
try { _13e.removeKeyRange(_13j, _13k, false); _13e.addKey(_13l); _13e.setValueAtKey(_13l, _136.B.v, false); } catch (_13v) { try { _13e.removeKeyRange(_13j, _13k, false); } catch (_13w) {} _13l = _13g(_136.B.t); _13e.addKey(_13l); _13e.setValueAtKey(_13l, _136.B.v, true); throw _13v; }
_13h = _13e.getKeys(); _13i = []; for (_13b = 0; _13b < _13h.length; _13b++) _13i.push(Number(_13h[_13b].ticks));
}
try {
for (_13a = 0; _13a < _136.S.length; _13a++) { var _13m = _136.S[_13a], _13n = Number(_13m[0]), _13o = Number(_13m[1]), _13p = false; for (_13b = 0; _13b < _13i.length; _13b++) if (_13i[_13b] > _13n + _13f && _13i[_13b] < _13o - _13f) { _13p = true; break; } if (_13p) _13e.removeKeyRange(_13g(_13n + _13f), _13g(_13o - _13f), false); for (_13b = 0; _13b < _13m[2].length; _13b++) { var _13q = _13g(_13m[2][_13b][0]); _13e.addKey(_13q); _13e.setValueAtKey(_13q, _13m[2][_13b][1], false); _13c++; } }
} catch (_13x) {
for (_13b = 0; _13b <= _13a && _13b < _136.S.length; _13b++) try { _13e.removeKeyRange(_13g(Number(_136.S[_13b][0]) + _13f), _13g(Number(_136.S[_13b][1]) - _13f), false); } catch (_13y) {} throw _13x;
}
_13h = _13e.getKeys(); _13e.setValueAtKey(_13h[0], _13e.getValueAtKey(_13h[0]), true); var _13r = []; for (_13b = 0; _13b < _13h.length; _13b++) { var _13s = _13e.getValueAtKey(_13h[_13b]); _13r.push([String(_13h[_13b].ticks), typeof _13s === "number" ? _13s : [_13s[0], _13s[1]]]); } return "OK:" + rtJson(_13r);
} catch (_13z) { return "ERR:" + _13z.toString() + " (ligne " + _13z.line + ")"; }
}
function cbmLit() {
try {
var _140 = app.project.activeSequence, _141 = [], _142, _143, _144, _145 = 0; if (!_140) return rtJson({ err: "Ouvre une séquence d'abord." }); var _146 = Number(_140.getPlayerPosition().ticks);
function _147(_148, _149) {
var _14a = cbPlan(_148, _149, _146), _14b, _14c, _14d, _14e, _14f = -1; for (_14b = 0; _14b < _148.components.numItems; _14b++) if (_148.components[_14b].matchName === "AE.ADBE Motion") { _14f = _14b; break; } if (_14f < 0) return; _14d = _148.components[_14f]; _14a.c = _14f; _14a.V = {}; _14a.K = {}; _14a.uni = true; try { _14a.uni = !!_14d.properties[3].getValue(); } catch (_14l) {}
for (_14b = 0; _14b < 3; _14b++) { _14c = [0, 1, 4][_14b]; _14e = _14d.properties[_14c]; if (_14e.isTimeVarying()) { var _14g = _14e.getKeys(), _14h = []; for (var _14i = 0; _14g && _14i < _14g.length; _14i++) { var _14j = _14e.getValueAtKey(_14g[_14i]); _14h.push([String(_14g[_14i].ticks), typeof _14j === "number" ? _14j : [_14j[0], _14j[1]]]); } _14a.K[_14c] = _14h; } else { var _14k = _14e.getValue(); _14a.V[_14c] = typeof _14k === "number" ? _14k : [_14k[0], _14k[1]]; } }
_14a.dans = Number(_148.start.ticks) <= _146 && Number(_148.end.ticks) > _146; delete _14a.P; _141.push(_14a);
}
for (_142 = 0; _142 < _140.videoTracks.numTracks; _142++) for (_143 = 0; _143 < _140.videoTracks[_142].clips.numItems && _141.length < 60; _143++) { _144 = _140.videoTracks[_142].clips[_143]; if (_144.isSelected() && !cbNous(_144)) { _145++; _147(_144, _142); } }
for (_142 = _140.videoTracks.numTracks - 1; _142 >= 0 && !_145 && !_141.length; _142--) if (!_140.videoTracks[_142].isMuted()) for (_143 = 0; _143 < _140.videoTracks[_142].clips.numItems; _143++) { _144 = _140.videoTracks[_142].clips[_143]; if (Number(_144.start.ticks) <= _146 && Number(_144.end.ticks) > _146 && !cbNous(_144) && !rtOff(_144)) { _147(_144, _142); break; } }
return rtJson({ id: _140.sequenceID, im: Number(_140.timebase), L: _141 });
} catch (_14m) { return rtJson({ err: _14m.toString() + " (ligne " + _14m.line + ")" }); }
}
function cbmPose(_14n) {
var _14o = null;
try {
var _14p = app.project.activeSequence; if (!_14p || _14p.sequenceID !== _14n.id) return "ERR:La séquence a changé."; var _14q = _14p.videoTracks[_14n.p].clips, _14r = null, _14s, _14t, _14u; for (_14s = 0; _14s < _14q.numItems; _14s++) if (String(_14q[_14s].start.ticks) === String(_14n.s)) _14r = _14q[_14s];
var _14v = _14r && _14r.components[_14n.c]; if (!_14v || _14v.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14o = _14v.properties[_14n.i];
if (_14o.isTimeVarying()) _14o.setTimeVarying(false); if (!_14n.K) { _14o.setValue(_14n.base, true); return "OK:[]"; }
_14o.setValue(_14n.base, false); _14o.setTimeVarying(true); var _14w = {}, _14x = Number(_14p.timebase) / 8, _14y, _14z = [], _150;
for (_14t = 0; _14t < _14n.K.length; _14t++) { var _151 = new Time(); _151.ticks = String(_14n.K[_14t][0]); _14o.addKey(_151); _14o.setValueAtKey(_151, _14n.K[_14t][1], false); }
_14y = _14o.getKeys(); for (_14s = _14y.length - 1; _14s >= 0; _14s--) { _150 = false; for (_14t = 0; _14t < _14n.K.length && !_150; _14t++) _150 = Math.abs(Number(_14y[_14s].ticks) - Number(_14n.K[_14t][0])) < _14x; if (!_150) _14o.removeKey(_14y[_14s]); }
_14y = _14o.getKeys(); _14o.setValueAtKey(_14y[0], _14o.getValueAtKey(_14y[0]), true); for (_14t = 0; _14t < _14y.length; _14t++) { var _152 = _14o.getValueAtKey(_14y[_14t]); _14z.push([String(_14y[_14t].ticks), typeof _152 === "number" ? _152 : [_152[0], _152[1]]]); } return "OK:" + rtJson(_14z);
} catch (_153) { try { _14o.setTimeVarying(false); _14o.setValue(_14n.base, true); } catch (_154) {} return "ERR:" + _153.toString() + " (ligne " + _153.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_155) { return _155.name.indexOf(SHU_NOM) === 0 && rtAdj(_155); }
function shuVieux(_156, _157, _158) {
var _159 = [], _15a, _15b, _15c, _15d, _15e, _15f; for (_15a = 0; _15a < _156.videoTracks.numTracks; _15a++) { _15c = _156.videoTracks[_15a].clips; for (_15b = 0; _15b < _15c.numItems; _15b++) { if (!shuEst(_15c[_15b])) continue; _15d = Number(_15c[_15b].start.ticks); _15e = Number(_15c[_15b].end.ticks); _15f = Math.min(_158, _15e) - Math.max(_157, _15d); if (_15f > (_15e - _15d) / 2) _159.push({ c: _15c[_15b], p: _15a }); } } return _159;
}
function shuPose(_15g) {
var _15h = null, _15i = 0;
try {
var _15j = app.project.activeSequence, _15k, _15l, _15m; if (!_15j || _15j.sequenceID !== _15g.id) return "ERR:La séquence a changé."; var _15n = Number(_15j.timebase), _15o = rtModele(_15j); if (!_15o) return "ERR:Calque modèle absent.";
var _15p = _15g.F.length ? coEffet(["Echo", "Écho"]) : 1, _15q = _15g.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15p || !_15q) return "ERR:Effet absent de ce Premiere : " + (_15p ? "Postérisation temporelle" : "Echo"); if (!_15g.F.length && !_15g.ips) return "ERR:Monte la traînée ou la saccade.";
for (_15k = 0; _15k < _15g.L.length; _15k++) if (!coPlan(_15g.L[_15k][0], _15g.L[_15k][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15k = 0; _15k < _15g.L.length; _15k++) {
var _15r = coPlan(_15g.L[_15k][0], _15g.L[_15k][1]), _15s = Number(_15r.start.ticks), _15t = Number(_15r.end.ticks), _15u = shuVieux(_15j, _15s, _15t), _15v = -1; _15h = null;
for (_15l = 0; _15l < _15u.length; _15l++) { if (_15j.videoTracks[_15u[_15l].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _15u[_15l].c.remove(false, false); }
for (_15m = _15g.L[_15k][0] + 1; _15m < _15j.videoTracks.numTracks && _15v < 0; _15m++) { var _15w = _15j.videoTracks[_15m], _15x = !_15w.isLocked() && !_15w.isMuted(); for (_15l = 0; _15x && _15l < _15w.clips.numItems; _15l++) if (Number(_15w.clips[_15l].start.ticks) < _15t - _15n / 2 && Number(_15w.clips[_15l].end.ticks) > _15s + _15n / 2) _15x = false; if (_15x) _15v = _15m; }
if (_15v < 0) { var _15y = _15j.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _15y, 0); if (_15j.videoTracks.numTracks <= _15y) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15v = _15y; }
_15o.setInPoint(0, 4); _15o.setOutPoint((_15t - _15s) / RT_TICKS, 4); var _15z = _15j.videoTracks[_15v]; _15z.overwriteClip(_15o, rtT(_15s));
for (_15l = 0; _15l < _15z.clips.numItems; _15l++) if (Math.abs(Number(_15z.clips[_15l].start.ticks) - _15s) < _15n / 2) _15h = _15z.clips[_15l]; if (!_15h) return "ERR:Calque non posé.";
if (Math.abs(Number(_15h.end.ticks) - _15t) > _15n / 2) _15h.end = rtT(_15t); _15h.name = SHU_NOM;
for (var _160 = 0, _161 = _15g.pas || 1, _162 = Math.round((_15t - _15s) / _15n), _163 = Number(_15h.inPoint.ticks); _160 < _15g.F.length; _161 *= _15g.F[_160], _160++) {
var _164 = coPoseFx(_15h, _15v, _15p), _165 = _164 && _164.properties, _166, _167, _168, _169; if (!_164 || _164.matchName !== "AE.ADBE Echo") { _15h.remove(false, false); return "ERR:Effet Echo non posé."; }
_165[0].setValue(_161 * _15n / RT_TICKS, false); _165[3].setValue(1, false); _165[4].setValue(6, false); _165[1].setTimeVarying(true); _165[2].setTimeVarying(true);
for (_166 = _15g.F[_160] - 1; _166 >= 0; _166--) { _168 = [_166 === _15g.F[_160] - 1 ? 0 : Math.max(0, _162 - (_166 + 1) * _161), _162 - 1 - _166 * _161]; if (_168[1] < 0) continue; for (_167 = 0; _167 < 2; _167++) { if (_167 && _168[1] <= _168[0]) continue; _169 = new Time(); _169.ticks = String(Math.round(_163 + _168[_167] * _15n)); _165[1].addKey(_169); _165[1].setValueAtKey(_169, _166, false); _165[2].addKey(_169); _165[2].setValueAtKey(_169, _166 ? 1 / (_166 + 1) + 0.002 : 1, false); } }
}
if (_15g.ips) { var _16a = coPoseFx(_15h, _15v, _15q); if (!_16a || _16a.matchName !== "AE.ADBE Posterize Time") { _15h.remove(false, false); return "ERR:Effet de saccade non posé."; } _16a.properties[0].setValue(_15g.ips, true); }
_15i++; _15h = null;
}
return "OK:" + _15i;
} catch (_16b) { try { if (_15h) _15h.remove(false, false); } catch (_16c) {} return "ERR:" + _16b.toString() + " (ligne " + _16b.line + ")"; }
}
function shuEnleve() {
try {
var _16d = app.project.activeSequence, _16e = 0, _16f, _16g, _16h, _16i, _16j = [], _16k, _16l; if (!_16d) return "ERR:Ouvre une séquence d'abord."; _16l = Number(_16d.getPlayerPosition().ticks);
for (_16f = 0; _16f < _16d.videoTracks.numTracks; _16f++) { _16i = _16d.videoTracks[_16f].clips; for (_16g = 0; _16g < _16i.numItems; _16g++) if (_16i[_16g].isSelected()) { if (shuEst(_16i[_16g])) _16j.push(_16i[_16g]); else if (coFilme(_16i[_16g])) { _16k = shuVieux(_16d, Number(_16i[_16g].start.ticks), Number(_16i[_16g].end.ticks)); for (_16h = 0; _16h < _16k.length; _16h++) _16j.push(_16k[_16h].c); } } }
if (!_16j.length) for (_16f = _16d.videoTracks.numTracks - 1; _16f >= 0 && !_16j.length; _16f--) { _16i = _16d.videoTracks[_16f].clips; for (_16g = 0; _16g < _16i.numItems; _16g++) if (shuEst(_16i[_16g]) && Number(_16i[_16g].start.ticks) <= _16l && Number(_16i[_16g].end.ticks) > _16l) _16j.push(_16i[_16g]); }
for (_16g = 0; _16g < _16j.length; _16g++) try { _16j[_16g].remove(false, false); _16e++; } catch (_16m) {} return "OK:" + _16e;
} catch (_16n) { return "ERR:" + _16n.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16o) { return _16o.name.indexOf(D3_NOM) === 0 || _16o.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16p) {
var _16q = Number(_16p.getPlayerPosition().ticks), _16r, _16s, _16t, _16u = null, _16v = null, _16w = rtParNom(_16p, [D3_NOM, D3_FOND]), _16x; if (!_16w.length) return null;
function _16y(_173) { return _173.nom.indexOf(D3_NOM) === 0; }
for (_16t = 0; _16t < 2 && !_16u; _16t++) for (_16r = 0; _16r < _16w.length; _16r++) { _16s = _16w[_16r].c; if (_16y(_16w[_16r]) && (_16t ? Number(_16s.start.ticks) <= _16q && Number(_16s.end.ticks) > _16q : _16s.isSelected())) { _16u = _16w[_16r]; break; } }
for (_16r = 0, _16t = null; _16r < _16w.length && !_16t; _16r++) if (!_16y(_16w[_16r]) && _16w[_16r].c.isSelected()) _16t = _16w[_16r].c;
if (_16t && !(_16u && _16u.c.isSelected())) for (_16r = 0, _16x = null; _16r < _16w.length; _16r++) if (_16y(_16w[_16r]) && String(_16w[_16r].c.start.ticks) === String(_16t.start.ticks) && (!_16x || _16x.p === _16w[_16r].p)) _16u = _16x = _16w[_16r];
if (!_16u) return null;
var _16z = [_16u.c], _170 = /\((\d+)\/(\d+)\)$/.exec(_16u.c.name), _171 = true, _172;
while (_170 && _171) { _171 = false; for (_16r = 0; _16r < _16w.length; _16r++) { if (_16w[_16r].p !== _16u.p || !_16y(_16w[_16r])) continue; _16s = _16w[_16r].c; _172 = /\((\d+)\/(\d+)\)$/.exec(_16w[_16r].nom); if (!_172 || _172[2] !== _170[2]) continue; if (String(_16s.end.ticks) === String(_16z[0].start.ticks) && Number(_172[1]) === Number(/\((\d+)\//.exec(_16z[0].name)[1]) - 1) { _16z.unshift(_16s); _171 = true; } else if (String(_16s.start.ticks) === String(_16z[_16z.length - 1].end.ticks) && Number(_172[1]) === Number(/\((\d+)\//.exec(_16z[_16z.length - 1].name)[1]) + 1) { _16z.push(_16s); _171 = true; } } }
for (_16r = 0; _16r < _16w.length && !_16v; _16r++) if (_16w[_16r].p < _16u.p && !_16y(_16w[_16r]) && String(_16w[_16r].c.start.ticks) === String(_16z[0].start.ticks)) _16v = _16w[_16r];
return { o: { c: _16z[0], p: _16u.p }, f: _16v, S: _16z };
}
function d3Info() {
try {
var _174 = app.project.activeSequence; if (!_174) return rtJson({ err: "Ouvre une séquence d'abord." }); var _175 = "", _176 = d3Sous(_174); try { _175 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_177) {}
return rtJson({ id: _174.sequenceID, w: Number(_174.frameSizeHorizontal), h: Number(_174.frameSizeVertical), fps: RT_TICKS / Number(_174.timebase), dossier: _175, sur: _176 ? _176.o.c.name : "", vs: _176 ? String(_176.o.c.start.ticks) : "", pos: String(_174.getPlayerPosition().ticks), modele: !!rtModele(_174) });
} catch (_178) { return rtJson({ err: _178.toString() + " (ligne " + _178.line + ")" }); }
}
function d3Suit(_179) {
try {
var _17a = app.project.activeSequence, _17b, _17c = null, _17d, _17e; if (!_17a) return "NON"; try { _17b = _17a.getSelection(); if (_17b && _17b.length) _17c = _17b[0]; } catch (_17f) {}
_17d = _17a.sequenceID + "|" + _17a.getPlayerPosition().ticks + "|" + (_17c ? _17c.nodeId + "|" + _17c.start.ticks + "|" + _17b.length : ""); if (_17d === _179) return "=";
_17e = d3Sous(_17a); return rtJson({ cle: _17d, seq: _17a.sequenceID, pos: _17a.getPlayerPosition().seconds, im: Number(_17a.timebase) / RT_TICKS, sur: _17e ? { id: String(_17e.S[0].nodeId), nom: _17e.S[0].name, t0: _17e.S[0].start.seconds, choisi: !!(_17c && d3Est(_17c)) } : null });
} catch (_17g) { return "NON"; }
}
function d3Audio(_17h, _17i) {
try {
var _17j = app.project.activeSequence, _17k = [], _17l = {}, _17m, _17n, _17o, _17p, _17q, _17r; for (_17m = 0; _17m < _17j.audioTracks.numTracks; _17m++) { if (_17j.audioTracks[_17m].isMuted()) continue;
for (_17n = 0; _17n < _17j.audioTracks[_17m].clips.numItems; _17n++) { _17o = _17j.audioTracks[_17m].clips[_17n]; if (_17o.start.seconds >= _17i || _17o.end.seconds <= _17h || rtOff(_17o)) continue; _17p = ""; try { _17p = rtChemin(_17o.projectItem.getMediaPath()); } catch (_17s) {} if (!_17p) continue; _17q = _17p + "|" + _17o.start.ticks; if (_17l[_17q]) continue; _17l[_17q] = 1; _17r = 1; try { _17r = Number(_17o.getSpeed()) || 1; } catch (_17t) {} _17k.push({ f: _17p, a: _17o.start.seconds, b: _17o.end.seconds, e: _17o.inPoint.seconds * _17r, v: _17r }); } }
return rtJson({ L: _17k });
} catch (_17u) { return "ERR:" + _17u.toString(); }
}
function d3Retire(_17v) { for (var _17w = _17v.S.length - 1; _17w >= 0; _17w--) _17v.S[_17w].remove(false, false); if (_17v.f) _17v.f.c.remove(false, false); }
function d3Item(_17x) {
var _17y = app.project.rootItem, _17z = null, _180, _181 = new File(_17x).fsName; for (_180 = 0; _180 < _17y.children.numItems; _180++) if (_17y.children[_180].name === "RED 3D" && _17y.children[_180].type === 2) _17z = _17y.children[_180];
if (!_17z) _17z = _17y.createBin("RED 3D");
function _182() { for (var _184 = _17z.children.numItems - 1; _184 >= 0; _184--) try { if (rtMeme(_17z.children[_184].getMediaPath(), _181)) return _17z.children[_184]; } catch (_185) {} return null; }
var _183 = _182(); if (_183) return _183; if (!new File(_17x).exists) return null; app.project.importFiles([_181], true, _17z, false); return _182();
}
function d3Vue(_186) {
var _187 = app.project.activeSequence, _188 = null, _189 = "OK"; if (!_187) return "ERR:Ouvre une séquence d'abord.";
try {
var _18a = Number(_187.timebase), _18b = Number(_187.getPlayerPosition().ticks), _18c, _18d, _18e = [], _18f, _18g, _18h, _18i, _18j = rtParNom(_187, [D3_NOM, D3_FOND]);
for (_18c = _18j.length - 1; _18c >= 0; _18c--) { _18d = _18j[_18c].c; if (!rtOff(_18d)) _18e.push([Number(_18d.start.ticks), Number(_18d.end.ticks)]); }
function _18k(_18l) { for (var _18m = 0; _18m < _18e.length; _18m++) if (_18e[_18m][0] <= _18l && _18e[_18m][1] > _18l) return _18e[_18m]; return null; }
for (_18g = 0; _18g < 2; _18g++) { _18f = _18b; _18h = 0; while ((_18i = _18k(_18f)) && _18h++ < 200) _18f = _18g ? _18i[1] : _18i[0] - _18a; if (_18f >= 0 && _18f < Number(_187.end) && !_18k(_18f)) break; _18f = _18b; }
app.enableQE(); if (_18f !== _18b) { _188 = _187.getPlayerPosition().ticks; _187.setPlayerPosition(String(_18f)); }
lumPhoto(_186);
} catch (_18n) { _189 = "ERR:" + _18n.toString(); }
if (_188 !== null) _187.setPlayerPosition(_188);
return _189;
}
function d3Pistes(_18o, _18p, _18q, _18r) {
var _18s = Number(_18o.timebase), _18t = -1, _18u = [], _18v, _18w, _18x;
for (_18v = 0; _18v < _18o.videoTracks.numTracks; _18v++) for (_18w = 0; _18w < _18o.videoTracks[_18v].clips.numItems; _18w++) { _18x = _18o.videoTracks[_18v].clips[_18w]; if (Number(_18x.start.ticks) < _18q - _18s / 2 && Number(_18x.end.ticks) > _18p + _18s / 2) _18t = _18v; }
for (_18v = _18t + 1; _18v < _18o.videoTracks.numTracks && _18u.length < _18r; _18v++) if (!_18o.videoTracks[_18v].isLocked() && !_18o.videoTracks[_18v].isMuted()) _18u.push(_18v);
while (_18u.length < _18r) { app.enableQE(); var _18y = _18o.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _18y, 0); if (_18o.videoTracks.numTracks <= _18y) return null; _18u.push(_18y); }
return _18u;
}
function d3Scene(_18z) {
var _190 = null, _191;
try {
var _192 = app.project.activeSequence, _193, _194; if (!_192 || _192.sequenceID !== _18z.id) return "ERR:La séquence a changé."; var _195 = d3Item(_18z.fo); if (!_195) return "ERR:Fichier de la scène introuvable.";
var _196 = Number(_192.timebase), _197 = Math.round(Number(_192.getPlayerPosition().ticks) / _196) - _18z.avance, _198 = _197 * _196, _199, _19a, _19b, _19c, _19d;
if (_18z.remplace) { _194 = d3Sous(_192); if (!_194) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _198 = Number(_194.o.c.start.ticks); }
else if (_197 < 0) return "ERR:Il manque " + (-_197) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_194) d3Retire(_194);
_199 = _198 + _18z.n * _196; _19a = d3Pistes(_192, _198, _199, 1); if (!_19a) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19b = _192.videoTracks[_19a[0]];
_195.setInPoint(0, 4); _195.setOutPoint((_18z.n * _196 - _196 / 4) / RT_TICKS, 4); _19b.overwriteClip(_195, rtT(_198)); for (_191 = 0; _191 < _19b.clips.numItems; _191++) if (Math.abs(Number(_19b.clips[_191].start.ticks) - _198) < _196 / 2) _190 = _19b.clips[_191];
if (!_190) return "ERR:Scène non posée."; _190.end = rtT(_199); if (Math.abs(Number(_190.end.ticks) - _199) > _196) throw new Error("Longueur refusée par Premiere."); _190.name = D3_NOM + _18z.nom;
if (_18z.fondu > 0) { _19c = _190.components[0].properties[0]; _19c.setTimeVarying(true); for (_191 = 0; _191 < 2; _191++) { _19d = new Time(); _19d.ticks = String(Math.round(Number(_190.inPoint.ticks) + (_191 ? _18z.n - 1 : Math.max(0, _18z.n - 1 - _18z.fondu)) * _196)); _19c.addKey(_19d); _19c.setValueAtKey(_19d, _191 ? 0 : 100, false); } }
try { var _19e = _192.getSelection(); for (_193 = 0; _19e && _193 < _19e.length; _193++) _19e[_193].setSelected(false, false); } catch (_19f) {} _190.components[1].properties[1].setValue(_18z.ech, true);
return "OK:" + _19a[0];
} catch (_19g) { if (_190) try { _190.remove(false, false); } catch (_19h) {} return "ERR:" + _19g.toString() + " (ligne " + _19g.line + ")"; }
}
function d3Pose(_19i) {
var _19j = [];
try {
var _19k = app.project.activeSequence, _19l, _19m, _19n; if (!_19k || _19k.sequenceID !== _19i.id) return "ERR:La séquence a changé.";
var _19o, _19p, _19q = _19i.ff ? d3Item(_19i.ff) : (_19i.deco ? rtModele(_19k) : null); for (_19l = 0; _19l < _19i.L.length; _19l++) if (!(_19i.L[_19l].it = d3Item(_19i.L[_19l].fo))) return "ERR:Fichier de l'objet introuvable : " + _19i.L[_19l].nom; if (_19i.ff && !_19q) return "ERR:Fichier du fond introuvable."; if (_19i.deco && !_19q) return "ERR:Calque modèle absent."; if (_19i.deco) rtRepere(_19q);
var _19r = Number(_19k.timebase), _19s = RT_TICKS, _19t = Math.round(Number(_19i.pos || _19k.getPlayerPosition().ticks) / _19r) * _19r, _19u = _19i.n, _19v = null, _19w = [], _19x = [];
if (_19i.remplace) { var _19y = d3Sous(_19k); if (!_19y) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19i.vs && String(_19y.o.c.start.ticks) !== _19i.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19t = Number(_19y.o.c.start.ticks); try { _19v = _19y.o.c.components[1].properties[0].isTimeVarying() ? null : _19y.o.c.components[1].properties[0].getValue(); } catch (_1aj) {} d3Retire(_19y); }
var _19z = _19t + _19u * _19r;
var _1a0 = _19q ? 2 : 1; _19w = d3Pistes(_19k, _19t, _19z, _1a0); if (!_19w) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1a1(_1ak, _1al, _1am, _1an, _1ao, _1ap) {
var _1aq = _19t + _1ao * _19r, _1ar; _1ar = _1aq + _1ap * _19r;
_1ak.setInPoint(_1an, 4); _1ak.setOutPoint(_1an + (_1ap * _19r - _19r / 4) / _19s, 4); var _1as = _19k.videoTracks[_1al], _1at = null, _1au; _1as.overwriteClip(_1ak, rtT(_1aq)); for (_1au = 0; _1au < _1as.clips.numItems; _1au++) if (Math.abs(Number(_1as.clips[_1au].start.ticks) - _1aq) < _19r / 2) _1at = _1as.clips[_1au];
if (!_1at) throw new Error("Objet non posé."); _19j.push(_1at); _1at.end = rtT(_1ar); if (Math.abs(Number(_1at.end.ticks) - _1ar) > _19r) throw new Error("Longueur refusée par Premiere."); _1at.name = _1am; return _1at;
}
function _1a2(_1av, _1aw, _1ax) { var _1ay = coEffet(RT_FX[_1ax][1]), _1az = _1ay ? coPoseFx(_1av, _1aw, _1ay) : null; if (!_1az || _1az.matchName !== RT_FX[_1ax][0]) { _19x.push(RT_FX[_1ax][1][0]); return null; } return _1az; }
function _1a3(_1b0) { for (var _1b1 = 1; _1b1 < _19p.length; _1b1++) if (Math.abs(_19p[_1b1][_1b0] - _19p[0][_1b0]) > 1e-3) return true; return false; }
function _1a4(_1b2, _1b3, _1b4, _1b5) {
var _1b6 = Number(_1b3.inPoint.ticks), _1b7, _1b8, _1b9 = false; for (_1b7 = 0; _1b7 < _1b4.length; _1b7++) if (_1a3(_1b4[_1b7])) _1b9 = true; if (!_1b9) { _1b2.setValue(_1b5(_19p[0]), false); return; }
_1b2.setTimeVarying(true); for (_1b7 = 0; _1b7 < _19p.length; _1b7++) { _1b8 = new Time(); _1b8.ticks = String(Math.round(_1b6 + _19p[_1b7][0] * _19r)); _1b2.addKey(_1b8); _1b2.setValueAtKey(_1b8, _1b5(_19p[_1b7]), false); }
}
function _1a5(_1ba, _1bb) { if (!_1a3(6) && !(_19p[0][6] > 0)) return; var _1bc = _1a2(_1ba, _1bb, "teinte"); if (!_1bc) return; _1bc.properties[0].setColorValue(255, 255, 255, 255, false); _1bc.properties[1].setColorValue(255, 255, 255, 255, false); _1a4(_1bc.properties[2], _1ba, [6], function (_1bd) { return _1bd[6]; }); }
if (_19i.deco) {
var _1a6 = _1a1(_19q, _19w[0], D3_FOND, RT_REPERE, 0, _19u), _1a7;
function _1a8(_1be, _1bf) { var _1bg = Number(_1a6.inPoint.ticks), _1bh = _19i.deco.K, _1bi, _1bj; if (_19u < 3) { _1be.setValue(_1bf(1), false); return; } _1be.setTimeVarying(true); for (_1bi = 0; _1bi < _1bh.length; _1bi++) { if (_1bi && _1bi < _1bh.length - 1 && _1bh[_1bi - 1] === _1bh[_1bi] && _1bh[_1bi + 1] === _1bh[_1bi]) continue; _1bj = new Time(); _1bj.ticks = String(Math.round(_1bg + _1bi * _19r)); _1be.addKey(_1bj); _1be.setValueAtKey(_1bj, _1bf(_1bh[_1bi]), false); } }
if (_19i.deco.sombre > 0 && (_1a7 = _1a2(_1a6, _19w[0], "niveaux"))) { _1a8(_1a7.properties[2], function (_1bk) { return 16 * _1bk * _19i.deco.sombre; }); _1a8(_1a7.properties[3], function (_1bl) { return 255 - 239 * _1bl * _19i.deco.sombre; }); }
if (_19i.deco.flou > 0 && (_1a7 = _1a2(_1a6, _19w[0], "flou"))) { _1a7.properties[2].setValue(true, false); _1a8(_1a7.properties[0], function (_1bm) { return _1bm * _19i.deco.flou; }); }
} else if (_19q) { _19p = _19i.K; var _1a9 = _1a1(_19q, _19w[0], D3_FOND, 0, 0, _19u), _1aa = _1a9.components[1].properties[1], _1ab = Number(_1a9.inPoint.ticks), _1ac, _1ad; _1a5(_1a9, _19w[0]); if (_19u < 3) _1aa.setValue(_19i.echF * 1.04, false); else { _1aa.setTimeVarying(true); for (_1ac = 0; _1ac < 2; _1ac++) { _1ad = new Time(); _1ad.ticks = String(Math.round(_1ab + _1ac * (_19u - 1) * _19r)); _1aa.addKey(_1ad); _1aa.setValueAtKey(_1ad, _19i.echF * (1.04 + _1ac * 0.04 * _19u * _19r / _19s), false); } } }
var _1ae = _19w[_1a0 - 1], _1af, _1ag;
for (_19o = 0; _19o < _19i.L.length; _19o++) {
_19p = _19i.L[_19o].K; _1af = _1a1(_19i.L[_19o].it, _1ae, D3_NOM + _19i.L[_19o].nom, _19i.deb || 0, _19i.L[_19o].d, _19i.L[_19o].n); _1af.components[1].properties[1].setValue(_19i.ech, false); if (_19v) try { _1af.components[1].properties[0].setValue(_19v, false); } catch (_1bn) {}
if (_19i.plein) { if (_1ag = _1a2(_1af, _1ae, "teinte")) { _1ag.properties[0].setColorValue(255, _19i.plein[0], _19i.plein[1], _19i.plein[2], false); _1ag.properties[1].setColorValue(255, _19i.plein[0], _19i.plein[1], _19i.plein[2], false); _1ag.properties[2].setValue(100, false); } }
else if (_19i.reflet > 0 && (_1ag = _1a2(_1af, _1ae, "teinte"))) { _1ag.properties[0].setColorValue(255, 0, 0, 0, false); _1ag.properties[1].setColorValue(255, _19i.coul[0], _19i.coul[1], _19i.coul[2], false); _1ag.properties[2].setValue(_19i.reflet, false); }
_1a5(_1af, _1ae);
if (_1a3(7) && (_1ag = _1a2(_1af, _1ae, "flou"))) _1a4(_1ag.properties[0], _1af, [7], function (_1bo) { return _1bo[7]; });
if (_19i.ombre > 0 && (_1ag = _1a2(_1af, _1ae, "ombre"))) { _1ag.properties[0].setColorValue(255, 0, 0, 0, false); _1ag.properties[1].setValue(_19i.ombre * 2.55, false); _1ag.properties[2].setValue(180 - (_19i.miroir ? -1 : 1) * (_19i.angle || 0), false); _1ag.properties[3].setValue(28, false); _1ag.properties[4].setValue(60, false); }
if ((_1a3(1) || _1a3(2) || _1a3(3) || _1a3(4) || _1a3(8) || Math.abs(_19p[0][8] - 1) > 0.001 || Math.abs(_19p[0][3] - 100) > 0.01 || Math.abs(_19p[0][4]) > 0.01 || _19p[0][1] || _19p[0][2] || _19i.miroir) && (_1ag = _1a2(_1af, _1ae, "transfo"))) {
_1ag.properties[0].setValue([0.5, 0.5], false); _1ag.properties[2].setValue(false, false); _1ag.properties[9].setValue(false, false); _1ag.properties[10].setValue(200, false);
_1a4(_1ag.properties[1], _1af, [1, 2], function (_1bp) { return [0.5 + _1bp[1], 0.5 + _1bp[2]]; }); _1a4(_1ag.properties[3], _1af, [3], function (_1bq) { return Math.max(0.01, _1bq[3]); }); _1a4(_1ag.properties[4], _1af, [3, 8], function (_1br) { var _1bs = _1br[3] * _1br[8] * (_19i.miroir ? -1 : 1); return Math.abs(_1bs) < 0.01 ? 0.01 : _1bs; }); _1a4(_1ag.properties[7], _1af, [4], function (_1bt) { return _1bt[4]; });
}
if (_1a3(5)) _1a4(_1af.components[0].properties[0], _1af, [5], function (_1bu) { return _1bu[5]; });
}
try { var _1ah = _19k.getSelection(); for (_19l = 0; _1ah && _19l < _1ah.length; _19l++) _1ah[_19l].setSelected(false, false); } catch (_1bv) {} _1af.components[1].properties[1].setValue(_19i.ech, true);
for (_19l = _19x.length - 1; _19l > 0; _19l--) for (_19m = 0; _19m < _19l; _19m++) if (_19x[_19m] === _19x[_19l]) { _19x.splice(_19l, 1); break; } return "OK:" + _1ae + "/" + _19x.join(", ");
} catch (_1bw) { for (var _1ai = 0; _1ai < _19j.length; _1ai++) try { _19j[_1ai].remove(false, false); } catch (_1bx) {} return "ERR:" + _1bw.toString() + " (ligne " + _1bw.line + ")"; }
}
function d3Enleve() {
try { var _1by = app.project.activeSequence; if (!_1by) return "ERR:Ouvre une séquence d'abord."; var _1bz = d3Sous(_1by); if (!_1bz) return "OK:0"; d3Retire(_1bz); return "OK:" + _1bz.S.length; } catch (_1c0) { return "ERR:" + _1c0.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1c1) { return _1c1.name.indexOf(PO_NOM) === 0 || _1c1.name.indexOf(PO_OVE) === 0 || _1c1.name.indexOf(PO_REG) === 0 || _1c1.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c2) {
var _1c3 = Number(_1c2.getPlayerPosition().ticks), _1c4 = null, _1c5, _1c6, _1c7, _1c8, _1c9 = true, _1ca = rtParNom(_1c2, [PO_NOM, PO_OVE]);
for (_1c5 = 0; _1c5 < 2 && !_1c4; _1c5++) for (_1c6 = 0; _1c6 < _1ca.length; _1c6++) { _1c7 = _1ca[_1c6].c; if (_1c5 ? Number(_1c7.start.ticks) <= _1c3 && Number(_1c7.end.ticks) > _1c3 : _1c7.isSelected()) { _1c4 = _1ca[_1c6]; break; } }
if (!_1c4) return null; _1c8 = [_1c4.c];
while (_1c9) { _1c9 = false; for (_1c6 = 0; _1c6 < _1ca.length; _1c6++) { _1c7 = _1ca[_1c6].c; if (_1ca[_1c6].p !== _1c4.p || _1ca[_1c6].nom !== _1c4.nom || _1c7.projectItem.nodeId !== _1c4.c.projectItem.nodeId) continue; if (String(_1c7.end.ticks) === String(_1c8[0].start.ticks)) { _1c8.unshift(_1c7); _1c9 = true; } else if (String(_1c7.start.ticks) === String(_1c8[_1c8.length - 1].end.ticks)) { _1c8.push(_1c7); _1c9 = true; } } }
return { S: _1c8, p: _1c4.p, R: poRegardDe(_1c2, _1c8, _1c4.p) };
}
function poRegardDe(_1cb, _1cc, _1cd) {
if (_1cc[0].name.indexOf(PO_OVE) !== 0) return null; var _1ce = PO_REG + _1cc[0].name.slice(PO_OVE.length), _1cf = Number(_1cc[0].start.ticks), _1cg = Number(_1cc[_1cc.length - 1].end.ticks), _1ch = rtParNom(_1cb, [_1ce]), _1ci, _1cj, _1ck, _1cl, _1cm = null;
for (_1ci = 0; _1ci < _1ch.length; _1ci++) { _1cj = _1ch[_1ci].c; if (_1ch[_1ci].p >= _1cd || _1cj.name !== _1ce || !rtAdj(_1cj)) continue; _1ck = Number(_1cj.start.ticks); _1cl = Number(_1cj.end.ticks); if (Math.min(_1cg, _1cl) - Math.max(_1cf, _1ck) > (_1cl - _1ck) / 2 && (!_1cm || _1ch[_1ci].p > _1cm.p)) _1cm = _1ch[_1ci]; }
return _1cm;
}
function poTemps(_1cn, _1co) {
var _1cp = {}, _1cq = null, _1cr, _1cs, _1ct, _1cu, _1cv, _1cw, _1cx; _1co /= RT_TICKS;
for (_1cs = 0; _1cs < _1cn.audioTracks.numTracks; _1cs++) for (_1ct = 0; _1ct < _1cn.audioTracks[_1cs].clips.numItems; _1ct++) { _1cu = _1cn.audioTracks[_1cs].clips[_1ct]; _1cv = ""; try { _1cv = String(_1cu.projectItem.getMediaPath()); } catch (_1cy) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1cv) || _1cu.name.indexOf(SFX_NOM) === 0 || rtOff(_1cu)) continue; if (!_1cp[_1cv]) _1cp[_1cv] = { d: 0, L: [] }; _1cp[_1cv].d += _1cu.end.seconds - _1cu.start.seconds; _1cp[_1cv].L.push(_1cu); }
for (_1cr in _1cp) if (_1cp.hasOwnProperty(_1cr) && _1cp[_1cr].d >= 8 && (!_1cq || _1cp[_1cr].d > _1cq.d)) _1cq = _1cp[_1cr]; if (!_1cq) return _1co;
for (_1cs = 0; _1cs < _1cq.L.length; _1cs++) { _1cu = _1cq.L[_1cs]; _1cx = _1cu.start.seconds <= _1co + .001 ? _1co - _1cu.start.seconds : 1e6 + _1cu.start.seconds - _1co; if (!_1cw || (_1cu.end.seconds > _1co ? _1cx : _1cx + 1e5) < _1cw.d) _1cw = { d: _1cu.end.seconds > _1co ? _1cx : _1cx + 1e5, c: _1cu }; }
return Math.max(0, _1cw.c.inPoint.seconds + _1co - _1cw.c.start.seconds);
}
function poRegard(_1cz, _1d0, _1d1, _1d2, _1d3) {
var _1d4 = rtModele(_1cz), _1d5 = Number(_1cz.timebase), _1d6 = _1cz.videoTracks[_1d1], _1d7 = null, _1d8, _1d9, _1da, _1db, _1dc, _1dd, _1de; if (!_1d4) throw new Error("Calque modèle absent.");
for (_1d8 = 0; _1d8 < _1d0.fx.length; _1d8++) if (!coEffet(_1d0.fx[_1d8].noms)) throw new Error("Effet absent de ce Premiere : " + _1d0.fx[_1d8].noms[0]);
_1d4.setInPoint(0, 4); _1d4.setOutPoint((_1d3 - _1d2) / RT_TICKS, 4); _1d6.overwriteClip(_1d4, rtT(_1d2)); for (_1d8 = 0; _1d8 < _1d6.clips.numItems; _1d8++) if (Math.abs(Number(_1d6.clips[_1d8].start.ticks) - _1d2) < _1d5 / 2) _1d7 = _1d6.clips[_1d8]; if (!_1d7) throw new Error("Calque d'effets non posé.");
try {
_1d7.name = PO_REG + _1d0.nom; if (Math.abs(Number(_1d7.end.ticks) - _1d3) > _1d5 / 2) _1d7.end = rtT(_1d3);
for (_1d8 = 0; _1d8 < _1d0.fx.length; _1d8++) {
_1dc = _1d0.fx[_1d8]; _1da = coPoseFx(_1d7, _1d1, coEffet(_1dc.noms)); if (!_1da || _1da.matchName !== _1dc.m) throw new Error("Effet non posé : " + _1dc.noms[0]);
for (_1d9 = 0; _1dc.v && _1d9 < _1dc.v.length; _1d9++) _1da.properties[_1dc.v[_1d9][0]].setValue(_1dc.v[_1d9][1], false);
for (_1d9 = 0; _1dc.coul && _1d9 < _1dc.coul.length; _1d9++) _1da.properties[_1dc.coul[_1d9][0]].setColorValue(255, _1dc.coul[_1d9][1], _1dc.coul[_1d9][2], _1dc.coul[_1d9][3], false);
for (_1d9 = 0; _1dc.anim && _1d9 < _1dc.anim.length; _1d9++) { _1dd = _1da.properties[_1dc.anim[_1d9][0]]; _1dd.setTimeVarying(true); for (_1db = 0; _1db < _1dc.anim[_1d9][1].length; _1db++) { _1de = new Time(); _1de.seconds = _1d7.inPoint.seconds + _1dc.anim[_1d9][1][_1db][0] * _1d5 / RT_TICKS; _1dd.addKey(_1de); _1dd.setValueAtKey(_1de, _1dc.anim[_1d9][1][_1db][1], false); } }
}
_1d7.components[0].properties[0].setValue(_1d0.op, true);
} catch (_1df) { _1d7.remove(false, false); throw _1df; }
return _1d7;
}
function poIci() {
try { var _1dg = app.project.activeSequence, _1dh = Number(_1dg.getPlayerPosition().ticks), _1di = "OK:", _1dj, _1dk, _1dl; for (_1dj = 0; _1dj < _1dg.videoTracks.numTracks; _1dj++) for (_1dk = 0; _1dk < _1dg.videoTracks[_1dj].clips.numItems; _1dk++) { _1dl = _1dg.videoTracks[_1dj].clips[_1dk]; if (Number(_1dl.start.ticks) <= _1dh && Number(_1dl.end.ticks) > _1dh && !rtOff(_1dl)) { if (lumEst(_1dl)) _1di += "L"; else if (poEst(_1dl)) _1di += "P"; } } return _1di; } catch (_1dm) { return "OK:"; }
}
function poInfo() {
try {
var _1dn = app.project.activeSequence, _1do, _1dp = ""; if (!_1dn) return "NON"; _1do = poSous(_1dn); if (!_1do) return "RIEN"; try { _1dp = new File(_1do.S[0].projectItem.getMediaPath()).name; } catch (_1dq) {}
return rtJson({ nom: _1do.S[0].name, f: decodeURIComponent(_1dp), s: String(_1do.S[0].start.ticks), e: String(_1do.S[_1do.S.length - 1].end.ticks), op: Number(_1do.S[0].components[0].properties[0].getValue()) });
} catch (_1dr) { return "NON"; }
}
function poItem(_1ds, _1dt, _1du) {
var _1dv = app.project.rootItem, _1dw = null, _1dx, _1dy = new File(_1ds).fsName, _1dz, _1e0, _1e1 = _1dt ? "RED PARTICULES" : "RED OVERLAYS"; for (_1dx = 0; _1dx < _1dv.children.numItems; _1dx++) if (_1dv.children[_1dx].name === _1e1 && _1dv.children[_1dx].type === 2) _1dw = _1dv.children[_1dx];
if (!_1dw) _1dw = _1dv.createBin(_1e1);
function _1e2() { for (var _1e3 = _1dw.children.numItems - 1; _1e3 >= 0; _1e3--) try { if (rtMeme(_1dw.children[_1e3].getMediaPath(), _1dy)) return _1dw.children[_1e3]; } catch (_1e4) {} return null; }
_1dz = _1e2(); if (_1dz) return _1dz; if (!new File(_1ds).exists) return null; app.project.importFiles([_1dy], true, _1dw, !!_1dt); _1dz = _1e2(); if (!_1dz) return null;
if (_1dt) { _1e0 = _1dz.getFootageInterpretation(); if (Math.abs(_1e0.frameRate - _1du) > 0.0005) { _1e0.frameRate = _1du; _1dz.setFootageInterpretation(_1e0); } }
try { _1dz.setScaleToFrameSize(); } catch (_1e5) {}
return _1dz;
}
function poPose(_1e6) {
var _1e7 = [], _1e8, _1e9 = "", _1ea = -1;
try {
var _1eb = app.project.activeSequence, _1ec, _1ed, _1ee, _1ef, _1eg, _1eh, _1ei, _1ej, _1ek, _1el, _1em, _1en; if (!_1eb || _1eb.sequenceID !== _1e6.id) return "ERR:La séquence a changé."; _1ed = Number(_1eb.timebase);
_1el = poItem(_1e6.f, _1e6.suite, RT_TICKS / _1ed); if (!_1el) return "ERR:Fichier introuvable."; _1ee = Number(_1e6.s); _1ef = Number(_1e6.e);
if (_1e6.suite) _1eh = _1e6.n; else { try { _1el.clearInPoint(); _1el.clearOutPoint(); } catch (_1eq) {} _1eh = Math.floor((_1el.getOutPoint().seconds - _1el.getInPoint().seconds) * RT_TICKS / _1ed + 0.01); } if (!(_1eh > 0)) return "ERR:Durée du fichier illisible.";
if ((_1ef - _1ee) / _1ed / _1eh > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1e6.remplace) { _1ec = poSous(_1eb); if (!_1ec) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1e6.vs && (String(_1ec.S[0].start.ticks) !== _1e6.vs || String(_1ec.S[_1ec.S.length - 1].end.ticks) !== _1e6.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1ei = _1ec.p; _1ej = _1eb.videoTracks[_1ei]; _1en = _1ej.isLocked() || !!_1e6.regard && !_1ec.R; if (_1ec.R) { _1ea = _1ec.R.p; if (_1eb.videoTracks[_1ea].isLocked()) return "ERR:La piste V" + (_1ea + 1) + " est verrouillée."; } for (_1ek = 0; _1ek < _1ej.clips.numItems; _1ek++) if (Number(_1ej.clips[_1ek].start.ticks) < _1ef - _1ed / 2 && Number(_1ej.clips[_1ek].end.ticks) > _1ee + _1ed / 2) { for (_1eg = 0, _1e8 = false; _1eg < _1ec.S.length; _1eg++) if (_1ec.S[_1eg].nodeId === _1ej.clips[_1ek].nodeId) _1e8 = true; if (!_1e8) _1en = true; } _1e8 = null;
for (_1ek = _1ec.S.length - 1; _1ek >= 0; _1ek--) _1ec.S[_1ek].remove(false, false); if (_1ec.R) _1ec.R.c.remove(false, false); _1e9 = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1en) { _1ei = d3Pistes(_1eb, _1ee, _1ef, _1e6.regard ? 2 : 1); if (!_1ei) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1e9; _1ea = _1ei[0]; _1ei = _1ei[_1ei.length - 1]; } }
else { _1ei = d3Pistes(_1eb, _1ee, _1ef, _1e6.regard ? 2 : 1); if (!_1ei) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ea = _1ei[0]; _1ei = _1ei[_1ei.length - 1]; }
_1ej = _1eb.videoTracks[_1ei]; try { var _1eo = _1eb.getSelection(); for (_1ek = 0; _1eo && _1ek < _1eo.length; _1ek++) _1eo[_1ek].setSelected(false, false); } catch (_1er) {}
if (_1e6.regard) { _1e6.regard.nom = _1e6.nom; _1e6.regard.op = _1e6.op; _1e7.push(poRegard(_1eb, _1e6.regard, _1ea, _1ee, _1ef)); }
var _1ep = _1e6.regard ? Math.round(poTemps(_1eb, _1ee) * RT_TICKS / _1ed) % _1eh : 0;
for (_1eg = _1ee; _1eg < _1ef - _1ed / 2; _1eg = _1em, _1ep = 0) {
_1em = Math.min(_1ef, _1eg + (_1eh - _1ep) * _1ed); _1el.setInPoint((_1ep + (_1ep ? .25 : 0)) * _1ed / RT_TICKS, 4); _1el.setOutPoint((_1ep * _1ed + _1em - _1eg - _1ed / 4) / RT_TICKS, 4); _1ej.overwriteClip(_1el, rtT(_1eg)); _1e8 = null; for (_1ek = 0; _1ek < _1ej.clips.numItems; _1ek++) if (Math.abs(Number(_1ej.clips[_1ek].start.ticks) - _1eg) < _1ed / 2) _1e8 = _1ej.clips[_1ek];
if (!_1e8) throw new Error("Calque non posé."); _1e7.push(_1e8); _1e8.end = rtT(_1em); if (Math.abs(Number(_1e8.end.ticks) - _1em) > _1ed) throw new Error("Longueur refusée par Premiere.");
_1e8.name = (_1e6.suite ? PO_NOM : PO_OVE) + _1e6.nom; _1e8.components[0].properties[1].setValue(_1e6.fus, false); _1e8.components[0].properties[0].setValue(_1e6.op, false); _1e8.components[1].properties[1].setValue(_1e6.ech, _1em >= _1ef - _1ed / 2);
}
return "OK:" + _1ei + "/" + (_1e7.length - (_1e6.regard ? 1 : 0));
} catch (_1es) { for (_1en = 0; _1en < _1e7.length; _1en++) try { _1e7[_1en].remove(false, false); } catch (_1et) {} return "ERR:" + _1es.toString() + " (ligne " + _1es.line + ")." + _1e9; }
}
function poEnleve() { try { var _1eu = app.project.activeSequence, _1ev, _1ew; if (!_1eu) return "ERR:Ouvre une séquence d'abord."; _1ev = poSous(_1eu); if (!_1ev) return "OK:0"; for (_1ew = _1ev.S.length - 1; _1ew >= 0; _1ew--) _1ev.S[_1ew].remove(false, false); if (_1ev.R) _1ev.R.c.remove(false, false); return "OK:1"; } catch (_1ex) { return "ERR:" + _1ex.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1ey, _1ez) {
var _1f0 = rtParNom(_1ey, [PAS_NOM]), _1f1, _1f2 = Number(_1ey.timebase); for (_1f1 = 0; _1f1 < _1f0.length; _1f1++) if (Number(_1f0[_1f1].c.start.ticks) < _1ez + _1f2 && Number(_1f0[_1f1].c.end.ticks) > _1ez - _1f2) return _1f0[_1f1]; return null;
}
function pasImages(_1f3, _1f4, _1f5, _1f6, _1f7, _1f8) {
var _1f9 = app.project.activeSequence, _1fa = [], _1fb = [], _1fc, _1fd, _1fe, _1ff = "OK", _1fg = null, _1fh;
try {
if (!_1f9 || _1f9.sequenceID !== _1f3) return "ERR:La séquence a changé."; _1f4 = Number(_1f4); _1fh = Number(_1f9.timebase); _1fc = rtParNom(_1f9, [PAS_NOM, "RED "]);
for (_1fd = 0; _1fd < _1fc.length; _1fd++) { _1fe = _1fc[_1fd].c; if ((_1fc[_1fd].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1fe)) && !rtOff(_1fe) && Number(_1fe.start.ticks) < _1f4 + _1fh && Number(_1fe.end.ticks) > _1f4 - _1fh) { _1fe.disabled = true; _1fa.push(_1fe); } }
for (_1fd = 0; _1fd < _1f6; _1fd++) _1fb.push(_1f7 + (_1f5 + _1fd)); app.enableQE();
if (!rtSuite(_1f9, _1f4 + _1f5 * _1fh, _1f6, _1fb, "jpg", _1f8)) { _1fg = _1f9.getPlayerPosition().ticks; for (_1fd = 0; _1fd < _1f6; _1fd++) { _1f9.setPlayerPosition(String(_1f4 + (_1f5 + _1fd) * _1fh)); lumPhoto(_1fb[_1fd], !_1f8); } }
} catch (_1fi) { _1ff = "ERR:" + _1fi.toString(); }
for (_1fd = 0; _1fd < _1fa.length; _1fd++) try { _1fa[_1fd].disabled = false; } catch (_1fj) {}
if (_1fg !== null) try { _1f9.setPlayerPosition(String(_1fg)); } catch (_1fk) {}
return _1ff;
}
function pasPose(_1fl) {
var _1fm = null;
try {
var _1fn = app.project.activeSequence, _1fo, _1fp, _1fq, _1fr, _1fs, _1ft, _1fu, _1fv = false, _1fw, _1fx, _1fy; if (!_1fn || _1fn.sequenceID !== _1fl.id) return "ERR:La séquence a changé."; _1fo = Number(_1fn.timebase); _1fr = Number(_1fl.x);
for (_1fs = 0; _1fs < _1fn.videoTracks.numTracks && !_1fv; _1fs++) for (_1ft = 0; _1ft < _1fn.videoTracks[_1fs].clips.numItems; _1ft++) if (Math.abs(Number(_1fn.videoTracks[_1fs].clips[_1ft].start.ticks) - _1fr) < _1fo / 2) { _1fv = true; break; }
if (!_1fv) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1fy = poItem(_1fl.f, true, RT_TICKS / _1fo); if (!_1fy) return "ERR:Film introuvable.";
_1fp = _1fr + _1fl.de * _1fo; _1fq = _1fp + _1fl.n * _1fo; _1fw = pasLa(_1fn, _1fr); if (_1fw) _1fw.c.remove(false, false); _1fx = d3Pistes(_1fn, _1fp, _1fq, 1); if (!_1fx) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1fu = _1fn.videoTracks[_1fx[0]];
_1fy.setInPoint(0, 4); _1fy.setOutPoint((_1fl.n - .25) * _1fo / RT_TICKS, 4); _1fu.overwriteClip(_1fy, rtT(_1fp)); for (_1fs = 0; _1fs < _1fu.clips.numItems; _1fs++) if (Math.abs(Number(_1fu.clips[_1fs].start.ticks) - _1fp) < _1fo / 2) _1fm = _1fu.clips[_1fs]; if (!_1fm) return "ERR:Passage non posé.";
_1fm.end = rtT(_1fq); if (Math.abs(Number(_1fm.end.ticks) - _1fq) > _1fo / 2) { _1fm.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fm.name = PAS_NOM + "dans l'objet";
try { var _1fz = _1fn.getSelection(); for (_1fs = 0; _1fz && _1fs < _1fz.length; _1fs++) _1fz[_1fs].setSelected(false, false); _1fm.setSelected(false, true); } catch (_1g0) {}
return "OK:" + _1fx[0];
} catch (_1g1) { try { if (_1fm) _1fm.remove(false, false); } catch (_1g2) {} return "ERR:" + _1g1.toString() + " (ligne " + _1g1.line + ")"; }
}
function pasEnleve(_1g3, _1g4) { try { var _1g5 = app.project.activeSequence, _1g6; if (!_1g5 || _1g5.sequenceID !== _1g3) return "ERR:La séquence a changé."; _1g6 = pasLa(_1g5, Number(_1g4)); if (!_1g6) return "OK:0"; _1g6.c.remove(false, true); return "OK:1"; } catch (_1g7) { return "ERR:" + _1g7.toString(); } }
function mirInfo() {
try {
var _1g8 = [], _1g9 = ""; try { _1g9 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1gb) {}
function _1ga(_1gc) { for (var _1gd = 0; _1gd < _1gc.children.numItems; _1gd++) { var _1ge = _1gc.children[_1gd]; if (_1ge.type === 2) _1ga(_1ge); else if (_1ge.type === 1) try { var _1gf = _1ge.getMediaPath(); if (_1gf && _1g8.length < 5000) _1g8.push(rtChemin(_1gf)); } catch (_1gg) {} } }
_1ga(app.project.rootItem); return rtJson({ dossier: _1g9, medias: _1g8 });
} catch (_1gh) { return rtJson({ err: _1gh.toString() }); }
}
function mirImporte(_1gi) {
try {
var _1gj = app.project.rootItem, _1gk = null, _1gl, _1gm = {}, _1gn = null, _1go = app.project.sequences, _1gp = 0; for (_1gl = 0; _1gl < _1go.numSequences; _1gl++) _1gm[_1go[_1gl].sequenceID] = 1;
for (_1gl = 0; _1gl < _1gj.children.numItems; _1gl++) if (_1gj.children[_1gl].name === "MIROIR" && _1gj.children[_1gl].type === 2) _1gk = _1gj.children[_1gl]; if (!_1gk) _1gk = _1gj.createBin("MIROIR");
app.project.importFiles([new File(_1gi).fsName], true, _1gk, false); _1go = app.project.sequences; for (_1gl = 0; _1gl < _1go.numSequences; _1gl++) if (!_1gm[_1go[_1gl].sequenceID]) _1gn = _1go[_1gl];
if (!_1gn) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1gn.sequenceID); var _1gq = 0, _1gr, _1gs;
for (_1gr = 0; _1gr < _1gn.videoTracks.numTracks; _1gr++) for (_1gs = 0; _1gs < _1gn.videoTracks[_1gr].clips.numItems; _1gs++) { _1gq++; try { if (_1gn.videoTracks[_1gr].clips[_1gs].projectItem.isOffline()) _1gp++; } catch (_1gt) {} }
return "OK:" + _1gq + "/" + _1gp + "/" + _1gn.name;
} catch (_1gu) { return "ERR:" + _1gu.toString() + " (ligne " + _1gu.line + ")"; }
}
function mirDuree(_1gv) { var _1gw; try { _1gw = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1gv.getProjectColumnsMetadata())); } catch (_1gx) {} return _1gw ? Number(_1gw[1]) / RT_TICKS : 0; }
function mirFilm(_1gy) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1gy); }
function mirSequence(_1gz) {
try {
var _1h0 = app.project.activeSequence, _1h1 = [], _1h2 = [], _1h3 = [], _1h4 = [], _1h5 = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1h6 = {}, _1h7 = {}, _1h8 = {}, _1h9, _1ha, _1hb, _1hc, _1hd, _1he = [], _1hf = 0; if (!_1h0) return "ERR:Ouvre d'abord une séquence.";
function _1hg(_1hi, _1hj) {
var _1hk = rtChemin(_1hj).toLowerCase(), _1hl, _1hm, _1hn = 1; if (_1h7[_1hk] !== undefined) return _1h7[_1hk]; _1hl = rtChemin(_1hj).replace(/\\/g, "/").split("/"); _1hm = _1hl[_1hl.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1hc = _1hm; while (_1h8[_1hc.toLowerCase()]) _1hc = _1hm + " (" + (++_1hn) + ")"; _1h8[_1hc.toLowerCase()] = 1;
_1h2.push({ nom: _1hc, chemin: rtChemin(_1hj), id: String(_1hi.nodeId), duree: mirDuree(_1hi), dossier: _1hl.length > 1 ? _1hl[_1hl.length - 2] : "" }); return _1h7[_1hk] = _1h2.length - 1;
}
for (_1h9 = 0; _1h9 < _1h0.videoTracks.numTracks; _1h9++) for (_1ha = 0; _1ha < _1h0.videoTracks[_1h9].clips.numItems; _1ha++) {
_1hb = _1h0.videoTracks[_1h9].clips[_1ha]; if (lumEst(_1hb) || poEst(_1hb) || d3Est(_1hb) || rtEstRed(_1hb) || rtAdj(_1hb)) { _1h5.effets++; continue; } try { if (_1hb.projectItem && _1hb.projectItem.isSequence()) { _1h5.sequences++; continue; } } catch (_1ho) {}
_1hd = expMedia(_1hb); if (!_1hd) { if (expTexte(_1hb)) _1h5.textes++; else _1h5.images++; continue; } if (!mirFilm(_1hd)) { _1h5.images++; continue; } try { if (_1hb.projectItem.isOffline()) { _1h5.absents++; continue; } } catch (_1hp) {}
var _1hh = 1; try { _1hh = Math.abs(Number(_1hb.getSpeed())) || 1; if (_1hb.isSpeedReversed()) _1h5.inverses++; } catch (_1hq) {}
_1h3.push({ m: _1hg(_1hb.projectItem, _1hd), p: _1h9 + 1, d: _1hb.start.seconds, f: _1hb.end.seconds, e: _1hb.inPoint.seconds * _1hh, v: Math.round(_1hh * 10000) / 100, x: rtOff(_1hb) || _1h0.videoTracks[_1h9].isMuted() ? 1 : 0 });
}
if (_1gz) (function _1hr(_1hs) { for (var _1ht = 0; _1ht < _1hs.children.numItems; _1ht++) { var _1hu = _1hs.children[_1ht], _1hv; if (_1hu.type === 2) { _1hr(_1hu); continue; } if (_1hu.type !== 1) continue; try { if (_1hu.isSequence() || _1hu.isOffline()) continue; _1hv = _1hu.getMediaPath(); if (_1hv && mirFilm(_1hv) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1hv) && !/^RED /.test(_1hs.name) && _1h2.length < 400) _1hg(_1hu, _1hv); } catch (_1hw) {} } })(app.project.rootItem);
for (_1h9 = 0; _1h9 < _1h0.audioTracks.numTracks; _1h9++) if (!_1h0.audioTracks[_1h9].isMuted()) for (_1ha = 0; _1ha < _1h0.audioTracks[_1h9].clips.numItems; _1ha++) { _1hb = _1h0.audioTracks[_1h9].clips[_1ha]; if (rtOff(_1hb)) continue; _1hd = expMedia(_1hb); if (_1hd && !mirFilm(_1hd) && _1hb.start.seconds < .001 && _1hb.inPoint.seconds < .001) { _1hd = rtChemin(_1hd); for (_1hc = 0; _1hc < _1he.length; _1hc++) if (_1he[_1hc] === _1hd) break; if (_1hc === _1he.length) _1he.push(_1hd); } else _1hf++; }
try { _1hd = _1h0.markers.getFirstMarker(); while (_1hd && _1h4.length < 3000) { _1h4.push([_1hd.start.seconds, _1hd.name]); _1hd = _1h0.markers.getNextMarker(_1hd); } } catch (_1hx) {}
return rtJson({ id: _1h0.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1h0.name, w: Number(_1h0.frameSizeHorizontal), h: Number(_1h0.frameSizeVertical), fps: RT_TICKS / Number(_1h0.timebase), fin: Number(_1h0.end) / RT_TICKS, M: _1h2, C: _1h3, K: _1h4, X: _1h5, musique: _1he.length === 1 && !_1hf ? _1he[0] : "" });
} catch (_1hy) { return "ERR:" + _1hy.toString() + " (ligne " + _1hy.line + ")"; }
}
function mirPresets(_1hz) {
var _1i0 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1i1 = [_1i0 + "/MediaIO", _1i0 + "/Contents/MediaIO", _1i0.replace(/\/[^\/]*$/, "") + "/MediaIO", _1i0.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1i2, _1i3, _1i4; for (_1i3 = 0; _1i3 < _1hz.length; _1i3++) for (_1i2 = 0; _1i2 < _1i1.length; _1i2++) { _1i4 = new File(_1i1[_1i2] + "/systempresets/" + _1hz[_1i3]); if (_1i4.exists) return _1i4; } return null;
}
function mirSon(_1i5, _1i6) {
var _1i7 = app.project.activeSequence, _1i8 = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1i9, _1ia; if (!_1i7 || _1i7.sequenceID !== _1i5) return "ERR:La séquence a changé, recommence."; if (!_1i8) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1ia = new File(_1i6); _1i9 = _1i7.exportAsMediaDirect(_1ia.fsName, _1i8.fsName, 0); _1ia = new File(_1ia.fsName); return _1ia.exists && _1ia.length > 1000 ? "OK:" + _1ia.length : "ERR:Le son n'est pas sorti (" + _1i9 + ")."; } catch (_1ib) { return "ERR:" + _1ib.toString(); }
}
function mirTailles(_1ic) { var _1id = [], _1ie, _1if; for (_1ie = 0; _1ie < _1ic.length; _1ie++) { _1if = new File(_1ic[_1ie]); _1id.push(_1if.exists ? _1if.length : 0); } return rtJson(_1id); }
function mirRange(_1ig, _1ih) { try { var _1ii = new File(_1ig), _1ij = new File(_1ih), _1ik = _1ii.length; if (_1ij.exists) _1ij.remove(); if (!_1ii.copy(_1ij.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1ii.error; _1ij = new File(_1ij.fsName); if (_1ij.length !== _1ik) return "ERR:Copie incomplète : disque plein ?"; _1ii.remove(); return "OK"; } catch (_1il) { return "ERR:" + _1il.toString(); } }
function mirCopie(_1im, _1in, _1io) {
var _1ip = app.project.activeSequence, _1iq = null, _1ir = null, _1is, _1it = {}, _1iu = app.project.sequences, _1iv = "ERR:Copie impossible.", _1iw, _1ix, _1iy, _1iz, _1j0, _1j1, _1j2, _1j3, _1j4, _1j5 = false; if (!_1ip || _1ip.sequenceID !== _1im) return "ERR:La séquence a changé, recommence.";
(function _1j7(_1j8) { for (var _1j9 = 0; _1j9 < _1j8.children.numItems && !_1iq; _1j9++) { var _1ja = _1j8.children[_1j9]; if (_1ja.type === 2) _1j7(_1ja); else if (String(_1ja.nodeId) === _1in) _1iq = _1ja; } })(app.project.rootItem); if (!_1iq) return "ERR:Rush introuvable dans le projet.";
try {
_1j3 = _1iq.getInPoint(); _1j4 = _1iq.getOutPoint(); _1iz = mirDuree(_1iq); if (_1iz && (_1j3.seconds > .001 || _1j4.seconds < _1iz - .05)) { _1j5 = true; _1iq.clearInPoint(); _1iq.clearOutPoint(); }
for (_1is = 0; _1is < _1iu.numSequences; _1is++) _1it[_1iu[_1is].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1iq], app.project.rootItem); _1iu = app.project.sequences; for (_1is = 0; _1is < _1iu.numSequences; _1is++) if (!_1it[_1iu[_1is].sequenceID]) _1ir = _1iu[_1is]; if (!_1ir) throw new Error("séquence provisoire non créée");
_1j1 = Number(_1ir.frameSizeHorizontal); _1j2 = Number(_1ir.frameSizeVertical); _1j0 = Math.min(1, 432 / Math.min(_1j1, _1j2)); _1ix = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1ix) throw new Error("réglage de base introuvable dans ce Premiere");
_1ix.encoding = "UTF-8"; _1ix.open("r"); _1iy = _1ix.read(); _1ix.close();
function _1j6(_1jb, _1jc) { var _1jd = _1iy.indexOf(">" + _1jb + "<"), _1je = _1iy.lastIndexOf("<ExporterParam ", _1jd), _1jf = _1iy.indexOf("</ExporterParam>", _1jd), _1jg = _1jd < 0 ? -1 : _1iy.indexOf("<ParamValue>", _1je); if (_1jg < 0 || _1jg > _1jf) throw new Error("réglage " + _1jb); _1iy = _1iy.substring(0, _1jg + 12) + _1jc + _1iy.substring(_1iy.indexOf("</ParamValue>", _1jg)); }
_1j6("ADBEVideoWidth", Math.round(_1j1 * _1j0 / 2) * 2); _1j6("ADBEVideoHeight", Math.round(_1j2 * _1j0 / 2) * 2); _1j6("ADBEVideoFPS", String(_1ir.timebase)); _1j6("ADBEVideoTargetBitrate", "2."); try { _1j6("ADBEVideoMaxBitrate", "3."); } catch (_1jh) {}
_1iz = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1iz.encoding = "UTF-8"; _1iz.open("w"); _1iz.write(_1iy); _1iz.close(); _1iw = new File(_1io); if (_1iw.exists) _1iw.remove();
_1iv = _1ir.exportAsMediaDirect(_1iw.fsName, _1iz.fsName, 0); _1iw = new File(_1iw.fsName); _1iv = _1iw.exists && _1iw.length > 1000 ? "OK:" + rtJson({ o: _1iw.length, w: _1j1, h: _1j2, fps: RT_TICKS / Number(_1ir.timebase), son: _1ir.audioTracks.numTracks && _1ir.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1iv + ").";
} catch (_1ji) { _1iv = "ERR:" + _1ji.toString() + " (ligne " + _1ji.line + ")"; }
try { if (_1ir) app.project.deleteSequence(_1ir); } catch (_1jj) {} try { if (_1j5) { _1iq.setInPoint(_1j3.seconds, 4); _1iq.setOutPoint(_1j4.seconds, 4); } } catch (_1jk) {} try { app.project.openSequence(_1im); } catch (_1jl) {}
return _1iv;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1jm) {
var _1jn = Number(_1jm.getPlayerPosition().ticks), _1jo, _1jp, _1jq, _1jr = [], _1js = []; for (_1jo = 0; _1jo < _1jm.videoTracks.numTracks; _1jo++) for (_1jp = 0; _1jp < _1jm.videoTracks[_1jo].clips.numItems; _1jp++) { _1jq = _1jm.videoTracks[_1jo].clips[_1jp]; if (Number(_1jq.start.ticks) > _1jn || Number(_1jq.end.ticks) <= _1jn || !coFilme(_1jq)) continue; _1jr.push({ c: _1jq, p: _1jo }); if (_1jq.isSelected()) _1js.push({ c: _1jq, p: _1jo }); }
if (_1js.length === 1 && _1js[0].p > 0) return _1js[0]; return _1jr.length > 1 ? _1jr[_1jr.length - 1] : null;
}
function silLa(_1jt, _1ju) { var _1jv = rtParNom(_1jt, [SIL_NOM]), _1jw, _1jx = []; for (_1jw = 0; _1jw < _1jv.length; _1jw++) if (Number(_1jv[_1jw].c.start.ticks) <= _1ju && Number(_1jv[_1jw].c.end.ticks) > _1ju) _1jx.push(_1jv[_1jw].c); return _1jx; }
function silEnleve() { try { var _1jy = app.project.activeSequence, _1jz, _1k0; if (!_1jy) return "ERR:Ouvre une séquence d'abord."; _1jz = silLa(_1jy, Number(_1jy.getPlayerPosition().ticks)); for (_1k0 = _1jz.length - 1; _1k0 >= 0; _1k0--) _1jz[_1k0].remove(false, false); return "OK:" + _1jz.length; } catch (_1k1) { return "ERR:" + _1k1.toString(); } }
function silDecoupe(_1k2, _1k3) {
var _1k4 = "", _1k5, _1k6 = app.project.rootItem, _1k7 = null, _1k8, _1k9, _1ka = [], _1kb = [], _1kc = Number(_1k2.getInPoint()), _1kd = Number(_1k2.getOutPoint()), _1ke; try { _1k4 = String(_1k3.c.nodeId); } catch (_1kf) {}
_1k5 = "RED DECOUPE " + _1k4 + " " + Math.round(_1k3.c.start.seconds * 100) + "-" + Math.round(_1k3.c.end.seconds * 100);
for (_1k8 = 0; _1k8 < _1k6.children.numItems; _1k8++) if (_1k6.children[_1k8].name === "RED SILHOUETTES" && _1k6.children[_1k8].type === 2) _1k7 = _1k6.children[_1k8]; if (!_1k7) _1k7 = _1k6.createBin("RED SILHOUETTES");
try {
for (_1k9 = 0; _1k9 < _1k2.videoTracks.numTracks; _1k9++) { _1ka.push(_1k2.videoTracks[_1k9].isTargeted()); _1k2.videoTracks[_1k9].setTargeted(_1k9 === _1k3.p, true); } for (_1k9 = 0; _1k9 < _1k2.audioTracks.numTracks; _1k9++) { _1kb.push(_1k2.audioTracks[_1k9].isTargeted()); _1k2.audioTracks[_1k9].setTargeted(false, true); }
_1k2.setInPoint(rtPile(_1k3.c.start.seconds)); _1k2.setOutPoint(rtPile(_1k3.c.end.seconds)); _1ke = _1k2.createSubsequence(false);
} finally {
for (_1k9 = 0; _1k9 < _1ka.length; _1k9++) _1k2.videoTracks[_1k9].setTargeted(_1ka[_1k9], true); for (_1k9 = 0; _1k9 < _1kb.length; _1k9++) _1k2.audioTracks[_1k9].setTargeted(_1kb[_1k9], true); _1k2.setInPoint(_1kc > 0 ? rtPile(_1kc) : _1kc); _1k2.setOutPoint(_1kd > 0 ? rtPile(_1kd) : _1kd);
}
if (_1ke) for (_1k9 = 0; _1k9 < _1ke.videoTracks.numTracks; _1k9++) if (_1ke.videoTracks[_1k9].clips.numItems && _1ke.videoTracks[_1k9].isMuted()) _1ke.videoTracks[_1k9].setMute(0);
if (!_1ke || !_1ke.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1ke.name = _1k5; try { _1ke.projectItem.moveBin(_1k7); } catch (_1kg) {} return _1ke.projectItem;
}
function silPistes(_1kh, _1ki, _1kj, _1kk) {
var _1kl = Number(_1kh.timebase), _1km, _1kn, _1ko, _1kp = _1kh.videoTracks.numTracks > _1ki + 3, _1kq = _1kh.videoTracks.numTracks;
for (_1km = _1ki + 1; _1kp && _1km <= _1ki + 3; _1km++) { if (_1kh.videoTracks[_1km].isLocked() || _1kh.videoTracks[_1km].isMuted()) _1kp = false; _1ko = _1kh.videoTracks[_1km].clips; for (_1kn = 0; _1kp && _1kn < _1ko.numItems; _1kn++) if (Number(_1ko[_1kn].start.ticks) < _1kk - _1kl / 2 && Number(_1ko[_1kn].end.ticks) > _1kj + _1kl / 2) _1kp = false; }
if (!_1kp) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1ki + 1, 0); if (_1kh.videoTracks.numTracks !== _1kq + 3) return null; for (_1km = _1ki + 1; _1km <= _1ki + 3; _1km++) if (_1kh.videoTracks[_1km].clips.numItems) return null; }
return [_1ki + 1, _1ki + 2, _1ki + 3];
}
function silSons(_1kr, _1ks, _1kt) {
var _1ku, _1kv, _1kw; for (_1ku = 0; _1ku < _1kt.length; _1ku++) _1ks.getAudioTrackAt(_1ku).setLock(_1kt[_1ku]);
for (_1ku = _1kr.audioTracks.numTracks - 1; _1ku >= _1kt.length; _1ku--) { _1kw = _1kr.audioTracks[_1ku].clips; for (_1kv = _1kw.numItems - 1; _1kv >= 0; _1kv--) if (_1kw[_1kv].name.indexOf("RED DECOUPE") === 0 || _1kw[_1kv].name.indexOf(SIL_NOM) === 0) _1kw[_1kv].remove(false, false); if (!_1kw.numItems) _1ks.removeAudioTrack(_1ku); }
}
function silPose(_1kx) {
var _1ky = [], _1kz = app.project.activeSequence, _1l0, _1l1, _1l2, _1l3, _1l4, _1l5, _1l6, _1l7, _1l8, _1l9, _1la, _1lb, _1lc, _1ld = [], _1le, _1lf = 0;
try {
if (!_1kz || _1kz.sequenceID !== _1kx.id) return "ERR:La séquence a changé."; _1l0 = Number(_1kz.timebase); _1l1 = Number(_1kz.getPlayerPosition().ticks); _1l1 = Math.round(_1l1 / _1l0) * _1l0; _1l2 = silChoisi(_1kz); if (!_1l2) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1la = _1l1; _1lb = Math.min(_1la + _1kx.n * _1l0, Number(_1l2.c.end.ticks)); _1l9 = Math.round((_1lb - _1la) / _1l0); if (_1l9 < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1lc = (_1la - Number(_1l2.c.start.ticks)) / RT_TICKS;
_1l4 = silLa(_1kz, _1l1); _1l3 = silDecoupe(_1kz, _1l2); for (_1l6 = _1l4.length - 1; _1l6 >= 0; _1l6--) _1l4[_1l6].remove(false, false);
_1l5 = silPistes(_1kz, _1l2.p, _1la, _1lb); if (!_1l5) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1le = qe.project.getActiveSequence(); for (_1l6 = 0; _1l6 < _1kz.audioTracks.numTracks; _1l6++) { _1ld.push(_1kz.audioTracks[_1l6].isLocked()); _1le.getAudioTrackAt(_1l6).setLock(true); }
for (_1l7 = 0; _1l7 < 3; _1l7++) {
_1l3.setInPoint(_1lc + .25 * _1l0 / RT_TICKS, 4); _1l3.setOutPoint(_1lc + (_1l9 - .25) * _1l0 / RT_TICKS, 4); var _1lg = _1kz.videoTracks[_1l5[_1l7]]; _1lg.overwriteClip(_1l3, rtT(_1la)); _1l8 = null; for (_1l6 = 0; _1l6 < _1lg.clips.numItems; _1l6++) if (Math.abs(Number(_1lg.clips[_1l6].start.ticks) - _1la) < _1l0 / 2) _1l8 = _1lg.clips[_1l6]; if (!_1l8) throw new Error("Calque non posé."); _1ky.push(_1l8);
_1l8.end = rtT(_1lb); _1l8.name = SIL_NOM + ["lueur", "lumière", "personne"][_1l7]; if (_1l7 === 2) continue;
var _1lh = coPoseFx(_1l8, _1l5[_1l7], coEffet(["Teinte", "Tint"])), _1li = _1l7 ? _1kx.sil : _1kx.halo; if (!_1lh) throw new Error("Teinte non posée."); _1lh.properties[0].setColorValue(255, _1li[0], _1li[1], _1li[2], false); _1lh.properties[1].setColorValue(255, _1li[0], _1li[1], _1li[2], false); _1lh.properties[2].setValue(100, false);
_1lh = coPoseFx(_1l8, _1l5[_1l7], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1lh) throw new Error("Flou non posé."); _1lh.properties[0].setValue((_1l7 ? 5 : 95) * _1kx.ech, false); _1lh.properties[2].setValue(false, false);
_1l8.components[0].properties[1].setValue(22, false); var _1lj = _1l8.components[1].properties[0], _1lk = _1l8.components[0].properties[0], _1ll, _1lm; _1lj.setTimeVarying(true); _1lk.setTimeVarying(true);
for (_1lm = 0; _1lm < _1l9; _1lm++) { _1ll = new Time(); _1ll.seconds = _1l8.inPoint.seconds + _1lm * _1l0 / RT_TICKS; _1lj.addKey(_1ll); _1lj.setValueAtKey(_1ll, [.5 + _1kx.X[_1lm], .5], false); _1lk.addKey(_1ll); _1lk.setValueAtKey(_1ll, _1kx.O[_1lm], _1l7 === 1 && _1lm === _1l9 - 1); }
}
silSons(_1kz, _1le, _1ld);
return "OK:" + (_1l5[2] + 1) + "/" + _1l9 + "/" + _1l2.c.name;
} catch (_1ln) { for (_1l6 = _1ky.length - 1; _1l6 >= 0; _1l6--) try { _1ky[_1l6].remove(false, false); } catch (_1lo) {} if (_1le) try { silSons(_1kz, _1le, _1ld); } catch (_1lp) {} return "ERR:" + _1ln.toString() + " (ligne " + _1ln.line + ")"; }
}
function expInfo() {
try {
var _1lq = app.project.activeSequence, _1lr = "", _1ls, _1lt, _1lu; if (!_1lq) return "ERR:Ouvre d'abord une séquence."; try { _1lu = new File(rtChemin(app.project.path)); if (_1lu.exists) _1lr = _1lu.parent.fsName; } catch (_1lv) {}
_1ls = Number(_1lq.getInPoint()); _1lt = Number(_1lq.getOutPoint()); _1lu = Number(_1lq.end) / RT_TICKS; if (!(_1ls >= 0)) _1ls = 0; if (!(_1lt > _1ls) || _1lt > _1lu) _1lt = _1lu;
return rtJson({ id: _1lq.sequenceID, nom: _1lq.name, w: Number(_1lq.frameSizeHorizontal), h: Number(_1lq.frameSizeVertical), fps: RT_TICKS / Number(_1lq.timebase), fin: _1lu, entree: _1ls, sortie: _1lt, dossier: _1lr });
} catch (_1lw) { return "ERR:" + _1lw.toString() + " (ligne " + _1lw.line + ")"; }
}
function expTexte(_1lx) { var _1ly; try { if (_1lx.getMGTComponent && _1lx.getMGTComponent()) return true; } catch (_1lz) {} for (_1ly = 0; _1ly < _1lx.components.numItems; _1ly++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1lx.components[_1ly].matchName)) return true; return false; }
function expMedia(_1m0) { try { return _1m0.projectItem && _1m0.projectItem.getMediaPath() || ""; } catch (_1m1) { return ""; } }
function expControle(_1m2, _1m3) {
try {
var _1m4 = app.project.activeSequence, _1m5, _1m6, _1m7, _1m8 = [], _1m9 = [], _1ma = [], _1mb, _1mc, _1md, _1me, _1mf, _1mg, _1mh, _1mi, _1mj = 0, _1mk; if (!_1m4) return "ERR:Ouvre d'abord une séquence."; _1m5 = Number(_1m4.timebase); _1m6 = Math.round(_1m2 * RT_TICKS); _1m7 = Math.round(_1m3 * RT_TICKS);
for (_1mb = 0; _1mb < _1m4.videoTracks.numTracks; _1mb++) {
_1mi = _1m4.videoTracks[_1mb]; if (_1mi.isMuted()) { for (_1mc = 0, _1mk = 0; _1mc < _1mi.clips.numItems; _1mc++) if (Number(_1mi.clips[_1mc].end.ticks) > _1m6 && Number(_1mi.clips[_1mc].start.ticks) < _1m7) _1mk++; if (_1mk) _1m8.push(["piste", String(_1m6), _1mk, "V" + (_1mb + 1)]); continue; }
for (_1mc = 0; _1mc < _1mi.clips.numItems; _1mc++) {
_1md = _1mi.clips[_1mc]; _1me = Number(_1md.start.ticks); _1mf = Number(_1md.end.ticks); if (_1mf <= _1m6 || _1me >= _1m7) continue; _1mh = Math.max(_1me, _1m6);
if (rtOff(_1md)) { _1m8.push(["eteint", String(_1mh), Math.round((_1mf - _1me) / _1m5), _1md.name]); continue; }
if (rtAdj(_1md)) continue; _1mg = expMedia(_1md); if (_1mg) try { if (_1md.projectItem.isOffline()) _1m8.push(["absent", String(_1mh), Math.round((_1mf - _1me) / _1m5), _1md.name]); } catch (_1mm) {}
if (lumEst(_1md) || poEst(_1md) || d3Est(_1md)) continue; if (!_1mg && expTexte(_1md)) { _1ma.push([_1me, _1mf, _1md.name]); continue; }
_1m9.push([_1me, _1mf]); if (_1mf - _1me < _1m5 * 2.5) _1m8.push(["court", String(_1mh), Math.round((_1mf - _1me) / _1m5), _1md.name]);
}
}
for (_1mb = 0; _1mb < _1m4.audioTracks.numTracks; _1mb++) { if (_1m4.audioTracks[_1mb].isMuted()) continue; for (_1mc = 0; _1mc < _1m4.audioTracks[_1mb].clips.numItems; _1mc++) { _1md = _1m4.audioTracks[_1mb].clips[_1mc]; if (rtOff(_1md)) continue; _1me = Number(_1md.start.ticks); _1mf = Number(_1md.end.ticks); if (_1mf <= _1m6 || _1me >= _1m7) continue; _1mj = Math.max(_1mj, _1mf); _1mg = expMedia(_1md); if (_1mg) try { if (_1md.projectItem.isOffline()) _1m8.push(["absent", String(Math.max(_1me, _1m6)), Math.round((_1mf - _1me) / _1m5), _1md.name]); } catch (_1mn) {} } }
function _1ml(_1mo, _1mp) { return _1mo[0] - _1mp[0]; }
_1m9.sort(_1ml); for (_1mc = 0, _1mg = _1m6; _1mc <= _1m9.length; _1mc++) { _1me = _1mc < _1m9.length ? _1m9[_1mc][0] : _1m7; if (_1me - _1mg > _1m5 * .5) _1m8.push(["vide", String(_1mg), Math.round((_1me - _1mg) / _1m5), ""]); if (_1mc < _1m9.length) _1mg = Math.max(_1mg, _1m9[_1mc][1]); }
_1ma.sort(_1ml); for (_1mc = 1, _1md = _1ma[0]; _1mc < _1ma.length; _1mc++) { _1mf = Math.min(_1md[1], _1ma[_1mc][1]); if (_1mf - _1ma[_1mc][0] > _1m5 * .5) _1m8.push(["textes", String(Math.max(_1ma[_1mc][0], _1m6)), Math.round((_1mf - _1ma[_1mc][0]) / _1m5), _1ma[_1mc][2]]); if (_1ma[_1mc][1] > _1md[1]) _1md = _1ma[_1mc]; }
if (!_1mj) _1m8.push(["muet", String(_1m6), 0, ""]); else if (_1m7 - _1mj > RT_TICKS) _1m8.push(["finson", String(_1mj), Math.round((_1m7 - _1mj) / _1m5), ""]);
_1m8.sort(function (_1mq, _1mr) { return Number(_1mq[1]) - Number(_1mr[1]); }); return rtJson({ id: _1m4.sequenceID, im: _1m5, L: _1m8 });
} catch (_1ms) { return "ERR:" + _1ms.toString() + " (ligne " + _1ms.line + ")"; }
}
function expReglage(_1mt, _1mu) {
var _1mv = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1mw = [_1mv + "/MediaIO", _1mv + "/Contents/MediaIO", _1mv.replace(/\/[^\/]*$/, "") + "/MediaIO", _1mv.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1mx = _1mt.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1my, _1mz, _1n0 = null, _1n1, _1n2;
function _1n3(_1n4, _1n5) { var _1n6 = _1n1.indexOf(">" + _1n4 + "<"), _1n7 = _1n1.lastIndexOf("<ExporterParam ", _1n6), _1n8 = _1n1.indexOf("</ExporterParam>", _1n6), _1n9 = _1n6 < 0 ? -1 : _1n1.indexOf("<ParamValue>", _1n7); if (_1n9 < 0 || _1n9 > _1n8) throw new Error("réglage " + _1n4); _1n1 = _1n1.substring(0, _1n9 + 12) + _1n5 + _1n1.substring(_1n1.indexOf("</ParamValue>", _1n9)); }
for (_1mz = 0; _1mz < _1mx.length && !_1n0; _1mz++) for (_1my = 0; _1my < _1mw.length && !_1n0; _1my++) { _1n2 = new File(_1mw[_1my] + "/systempresets/" + _1mx[_1mz]); if (_1n2.exists) _1n0 = _1n2; }
if (!_1n0) throw new Error("réglage de base introuvable dans ce Premiere");
_1n0.encoding = "UTF-8"; _1n0.open("r"); _1n1 = _1n0.read(); _1n0.close(); _1n3("ADBEVideoWidth", _1mt.w); _1n3("ADBEVideoHeight", _1mt.h); _1n3("ADBEVideoFPS", String(_1mu.timebase));
if (!_1mt.master) { _1n3("ADBEVideoBitrateEncoding", 1); _1n3("ADBEVideoTargetBitrate", _1mt.debit + "."); _1n3("ADBEVideoMaxBitrate", Math.round(_1mt.debit * 1.35) + "."); }
_1n1 = _1n1.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1n2 = new File(Folder.temp.fsName + "/red-export-" + (_1mt.master ? "master" : _1mt.debit) + "-" + _1mt.w + "x" + _1mt.h + ".epr"); _1n2.encoding = "UTF-8"; _1n2.open("w"); _1n2.write(_1n1); _1n2.close(); if (!_1n2.exists || _1n2.length < 1000) throw new Error("réglage non écrit"); return _1n2.fsName;
}
function expFait(_1na) {
try {
var _1nb = app.project.activeSequence, _1nc, _1nd, _1ne, _1nf = 1, _1ng = _1na.master ? ".mov" : ".mp4", _1nh; if (!_1nb || _1nb.sequenceID !== _1na.id) return "ERR:La séquence a changé, recommence.";
_1nd = new Folder(_1na.dossier); if (!_1nd.exists && !_1nd.create()) return "ERR:Dossier impossible à créer : " + _1na.dossier; _1nc = expReglage(_1na, _1nb);
do { _1ne = new File(_1nd.fsName + "/" + _1na.nom + (_1nf > 1 ? " " + _1nf : "") + _1ng); _1nf++; } while (_1ne.exists);
_1nh = _1nb.exportAsMediaDirect(_1ne.fsName, _1nc, _1na.entre ? 1 : 0); _1ne = new File(_1ne.fsName); if (!_1ne.exists || _1ne.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1nh + ").";
return "OK:" + _1ne.length + "|" + _1ne.fsName;
} catch (_1ni) { return "ERR:" + _1ni.toString() + " (ligne " + _1ni.line + ")"; }
}
function expOuvre(_1nj) { try { return new Folder(_1nj).execute() ? "OK" : "ERR"; } catch (_1nk) { return "ERR:" + _1nk.toString(); } }
function macInfos() {
try {
var _1nl = app.project.activeSequence, _1nm = [], _1nn = [], _1no, _1np, _1nq, _1nr, _1ns, _1nt, _1nu; if (!_1nl) return "ERR:Ouvre d'abord une séquence.";
for (_1ns = 0; _1ns < 2; _1ns++) { _1nr = _1ns ? _1nl.audioTracks : _1nl.videoTracks; for (_1no = 0; _1no < _1nr.numTracks; _1no++) for (_1np = 0; _1np < _1nr[_1no].clips.numItems; _1np++) { if (_1nm.length >= 1500) break; _1nq = _1nr[_1no].clips[_1np]; _1nm.push([(_1ns ? "A" : "V") + (_1no + 1), _1nq.name, Math.round(_1nq.start.seconds * 1000) / 1000, Math.round(_1nq.end.seconds * 1000) / 1000, Math.round(_1nq.inPoint.seconds * 1000) / 1000]); } }
try { _1nt = _1nl.markers.getFirstMarker(); _1nu = 0; while (_1nt && _1nu++ < 300) { _1nn.push([Math.round(_1nt.start.seconds * 1000) / 1000, _1nt.name, _1nt.comments]); _1nt = _1nl.markers.getNextMarker(_1nt); } } catch (_1nv) {}
return rtJson({ projet: app.project.name, sequence: _1nl.name, id: _1nl.sequenceID, l: Number(_1nl.frameSizeHorizontal), h: Number(_1nl.frameSizeVertical), fps: RT_TICKS / Number(_1nl.timebase), tete: _1nl.getPlayerPosition().seconds, fin: Number(_1nl.end) / RT_TICKS, entree: Number(_1nl.getInPoint()), sortie: Number(_1nl.getOutPoint()), plans: _1nm, marqueurs: _1nn });
} catch (_1nw) { return "ERR:" + _1nw.toString() + " (ligne " + _1nw.line + ")"; }
}
function macImage(_1nx, _1ny) {
var _1nz = app.project.activeSequence, _1o0, _1o1 = "OK"; if (!_1nz) return "ERR:Ouvre d'abord une séquence."; _1o0 = _1nz.getPlayerPosition().ticks;
try { app.enableQE(); if (_1nx >= 0) _1nz.setPlayerPosition(String(Math.round(_1nx * RT_TICKS / Number(_1nz.timebase)) * Number(_1nz.timebase))); lumPhoto(_1ny, true); } catch (_1o2) { _1o1 = "ERR:" + _1o2.toString(); }
if (_1nx >= 0) _1nz.setPlayerPosition(_1o0);
return _1o1;
}
function macVideo(_1o3, _1o4, _1o5) {
var _1o6 = app.project.activeSequence, _1o7 = "ERR:Export impossible.", _1o8 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1o9, _1oa, _1ob, _1oc = null, _1od, _1oe, _1of, _1og; if (!_1o6) return "ERR:Ouvre d'abord une séquence.";
_1og = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1o9 = [_1og + "/MediaIO", _1og + "/Contents/MediaIO", _1og.replace(/\/[^\/]*$/, "") + "/MediaIO", _1og.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1oa = 0; _1oa < _1o9.length && !_1oc; _1oa++) for (_1ob = 0; _1ob < _1o8.length && !_1oc; _1ob++) { _1od = new File(_1o9[_1oa] + "/systempresets/4E49434B_48323634/" + _1o8[_1ob]); if (_1od.exists) _1oc = _1od.fsName; }
if (!_1oc) return "ERR:Préréglage d'export introuvable (" + _1og + ")";
_1oe = Number(_1o6.getInPoint()); _1of = Number(_1o6.getOutPoint());
try { _1o6.setInPoint(rtPile(_1o3)); _1o6.setOutPoint(rtPile(_1o4)); _1od = new File(_1o5); _1o7 = _1o6.exportAsMediaDirect(_1od.fsName, _1oc, 1); _1o7 = _1od.exists && _1od.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1o7; } catch (_1oh) { _1o7 = "ERR:" + _1oh.toString(); }
try { _1o6.setInPoint(rtPile(_1oe)); _1o6.setOutPoint(rtPile(_1of)); } catch (_1oi) {}
return _1o7;
}
