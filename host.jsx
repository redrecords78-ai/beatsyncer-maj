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
var _r2 = 0; try { _r2 = Number(_qv.getSettings().workingColorSpace.transferCharacteristic); } catch (_r6) {}
return rtJson({ id: _qv.sequenceID, nom: _qv.name, w: Number(_qv.frameSizeHorizontal), h: Number(_qv.frameSizeVertical), hdr: _r2 === 16 || _r2 === 18, pos: String(_qv.getPlayerPosition().ticks), fin: String(_qz), style: _r0, base: _r1, modele: rtModele(_qv) ? true : false, plans: _qw });
} catch (_r7) { return rtJson({ err: _r7.toString() + " (ligne " + _r7.line + ")" }); }
}
var CO_LU = {};
function coEgal(_r8, _r9) { return typeof _r8 === "number" && typeof _r9 === "number" ? Math.abs(_r8 - _r9) <= 0.00002 * Math.max(1, Math.abs(_r9)) : _r8 === _r9; }
function coNote(_ra, _rb, _rc) {
for (var _rd = 0; _rd < _rb.length; _rd++) {
var _re = _ra.properties[_rb[_rd][0]], _rf = _ra.matchName + "|" + _rb[_rd][0] + "|" + _rb[_rd][1], _rg; try { _rg = _re.getValue(); } catch (_rh) { _rg = undefined; }
if (coEgal(_rg, _rb[_rd][1]) || (CO_LU[_rf] !== undefined && coEgal(_rg, CO_LU[_rf]))) continue; _rc.push([_re, _rb[_rd][1], _rf, _rg]);
}
}
function coEcrisTout(_ri, _rj) {
for (var _rk = 0; _rk < _ri.length; _rk++) {
_ri[_rk][0].setValue(_ri[_rk][1], _rj && _rk === _ri.length - 1 ? true : false);
try { var _rl = _ri[_rk][0].getValue(); if (typeof _rl === "number" && !coEgal(_rl, _ri[_rk][1]) && !coEgal(_rl, _ri[_rk][3]) && Math.abs(_rl - _ri[_rk][1]) <= 0.51) CO_LU[_ri[_rk][2]] = _rl; } catch (_rm) {}
}
return _ri.length;
}
function coEcrit(_rn, _ro, _rp, _rq, _rr) {
var _rs = coNotre(_rn);
if (!_rs) {
var _rt = _rn.components.numItems, _ru = coEffet(["Couleur Lumetri", "Lumetri Color"]), _rv = coQe(_ro, _rp);
if (!_ru || !_rv) return "ERR:Effet Couleur Lumetri introuvable.";
_rv.addVideoEffect(qe.project.getVideoEffectByName(_ru));
if (_rn.components.numItems !== _rt + 1 || _rn.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rs = _rn.components[2]; _rs.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_rn)) return "ERR:Effet non reconnu.";
}
var _rw = _rr || []; coNote(_rs, _rq, _rw); if (!_rr) coEcrisTout(_rw, false);
return "OK";
}
function coRegles(_rx, _ry) {
try {
var _rz = app.project.activeSequence, _s0 = [], _s1 = 0, _s2 = "", _s3, _s4, _s5; if (!_rz || _rz.sequenceID !== _rx) return "ERR:La séquence a changé.";
for (_s3 = 0; _s3 < _ry.length; _s3++) { _s4 = coPlan(_ry[_s3][0], _ry[_s3][1]); _s5 = _s4 ? coEcrit(_s4, _ry[_s3][0], _ry[_s3][1], _ry[_s3][2], _s0) : "ERR:Plan introuvable."; if (_s5 === "OK") _s1++; else _s2 = _s5; }
coEcrisTout(_s0, true); return _s1 || !_s2 ? "OK:" + _s1 : _s2;
} catch (_s6) { return "ERR:" + _s6.toString(); }
}
function coRegle(_s7, _s8, _s9, _sa) {
try { var _sb = app.project.activeSequence; if (!_sb || _sb.sequenceID !== _s7) return "ERR:La séquence a changé."; var _sc = coPlan(_s8, _s9); if (!_sc) return "ERR:Plan introuvable."; return coEcrit(_sc, _s8, _s9, _sa); } catch (_sd) { return "ERR:" + _sd.toString(); }
}
function coRendu(_se, _sf, _sg, _sh, _si) {
var _sj = app.project.activeSequence, _sk = [], _sl = "OK";
try {
if (!_sj || _sj.sequenceID !== _se) return "ERR:La séquence a changé."; var _sm = coPlan(_sf, _sg); if (!_sm) return "ERR:Plan introuvable.";
if (_sh) { _sl = coEcrit(_sm, _sf, _sg, _sh); if (_sl !== "OK") return _sl; }
var _sn = coMilieu(_sj, _sm), _so = coLutPerso(_sj, _sf, _sn), _sp = _so ? _so.nodeId : null;
for (var _sq = _sf + 1; _sq < _sj.videoTracks.numTracks; _sq++) for (var _sr = 0; _sr < _sj.videoTracks[_sq].clips.numItems; _sr++) { var _ss = _sj.videoTracks[_sq].clips[_sr]; if (Number(_ss.start.ticks) <= _sn && Number(_ss.end.ticks) > _sn && !rtOff(_ss) && !coEstBase(_ss) && !(_so && _ss.nodeId === _sp)) { _ss.disabled = true; _sk.push(_ss); } }
app.enableQE(); _sj.setPlayerPosition(String(_sn)); rtPhotoPng(_si);
} catch (_su) { _sl = "ERR:" + _su.toString(); }
for (var _st = 0; _st < _sk.length; _st++) try { _sk[_st].disabled = false; } catch (_sv) {}
return _sl;
}
function coImage(_sw) {
var _sx = app.project.activeSequence, _sy = [], _sz = "OK", _t0, _t1; if (!_sx) return "ERR:Ouvre une séquence d'abord.";
try {
for (_t0 = 0; _t0 < _sx.videoTracks.numTracks; _t0++) for (_t1 = 0; _t1 < _sx.videoTracks[_t0].clips.numItems; _t1++) { var _t2 = _sx.videoTracks[_t0].clips[_t1]; if (coEstStyle(_t2) && !rtOff(_t2)) { _t2.disabled = true; _sy.push(_t2); } }
lumPhoto(_sw);
} catch (_t3) { _sz = "ERR:" + _t3.toString(); }
for (_t1 = 0; _t1 < _sy.length; _t1++) try { _sy[_t1].disabled = false; } catch (_t4) {}
return _sz;
}
function coPos() { try { var _t5 = app.project.activeSequence; return _t5 ? "OK:" + _t5.sequenceID + "|" + _t5.getPlayerPosition().ticks : "NON"; } catch (_t6) { return "NON"; } }
function coVue(_t7) { try { var _t8 = app.project.activeSequence; if (!_t8) return "NON"; app.enableQE(); lumPhoto(_t7); var _t9 = coTrouveStyle(_t8), _ta = Number(_t8.getPlayerPosition().ticks); return "OK:" + (_t9 && !rtOff(_t9.c) && !_t8.videoTracks[_t9.p].isMuted() && Number(_t9.c.start.ticks) <= _ta && Number(_t9.c.end.ticks) > _ta ? 1 : 0); } catch (_tb) { return "ERR:" + _tb.toString(); } }
function coVa(_tc) { try { app.project.activeSequence.setPlayerPosition(String(_tc)); return "OK"; } catch (_td) { return "ERR:" + _td.toString(); } }
function coEnleve(_te, _tf, _tg) {
try {
var _th = app.project.activeSequence, _ti = 0, _tj = 0, _tk, _tl, _tm; if (!_th) return "ERR:Ouvre une séquence d'abord.";
for (_tk = 0; _tk < _th.videoTracks.numTracks; _tk++) for (_tl = 0; _tl < _th.videoTracks[_tk].clips.numItems; _tl++) {
var _tn = _th.videoTracks[_tk].clips[_tl], _to; if (rtAdj(_tn) || (_tg ? _tk !== _tf || String(_tn.start.ticks) !== String(_tg) : _te && !_tn.isSelected())) continue; _to = coNotre(_tn); if (!_to) continue;
var _tp = -1; for (_tm = 0; _tm < _tn.components.numItems; _tm++) if (_tn.components[_tm].matchName === CO_LUM) { _tp++; var _tq = _tn.components[_tm]; if (Math.abs(Number(_tq.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _tr = coQe(_tk, _tn.start.ticks), _ts = -1, _tt = _tn.components.numItems;
for (_tm = 0; _tr && _tm < _tr.numComponents; _tm++) { var _tu = _tr.getComponentAt(_tm); if (_tu && /Lumetri/.test(String(_tu.name))) { _ts++; if (_ts === _tp) { try { _tu.remove(); } catch (_tw) {} break; } } }
if (_tn.components.numItems < _tt && !coNotre(_tn)) { _ti++; continue; }
_to = coNotre(_tn); if (_to) { var _tv = [14, 15, 19, 20, 21, 22, 24]; for (_tm = 0; _tm < _tv.length; _tm++) _to.properties[_tv[_tm]].setValue(0, false); _tj++; }
}
return "OK:" + _ti + "/" + _tj;
} catch (_tx) { return "ERR:" + _tx.toString() + " (ligne " + _tx.line + ")"; }
}
function coVoir(_ty) {
try { var _tz = app.project.activeSequence, _u0 = 0; for (var _u1 = 0; _u1 < _tz.videoTracks.numTracks; _u1++) for (var _u2 = 0; _u2 < _tz.videoTracks[_u1].clips.numItems; _u2++) { var _u3 = _tz.videoTracks[_u1].clips[_u2]; if (coEstStyle(_u3)) { _u3.disabled = !_ty; _u0++; } } return "OK:" + _u0; } catch (_u4) { return "ERR:" + _u4.toString(); }
}
function coLutCherche() { try { var _u5 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _u6, _u7; for (_u6 = 0; _u6 < _u5.length; _u6++) { var _u8 = new Folder(_u5[_u6]).getFiles("*.cube"), _u9 = null; for (_u7 = 0; _u8 && _u7 < _u8.length; _u7++) if (!/^\._/.test(_u8[_u7].name) && /v-?709/i.test(decodeURI(_u8[_u7].name)) && !_u9) _u9 = _u8[_u7]; if (_u9) return "OK:" + _u9.fsName; } return "OK:"; } catch (_ua) { return "OK:"; } }
function coBaseModele(_ub) { var _uc = rtDossier(false); if (!_uc) return null; for (var _ud = 0; _ud < _uc.children.numItems; _ud++) if (_uc.children[_ud].name === _ub) return _uc.children[_ud]; return null; }
function coBasePret(_ue) { return coBaseModele(_ue) ? "OK:1" : "OK:0"; }
function coBaseImport(_uf, _ug) {
var _uh = app.project.activeSequence.sequenceID;
try {
var _ui = rtDossier(true); app.project.importFiles([_uf], true, _ui, false);
function _uj(_um) { for (var _un = _um.children.numItems - 1; _un >= 0; _un--) { var _uo = _um.children[_un]; if (_uo.type === 2) _uj(_uo); else if (_uo.isSequence() && _uo.name === "RED_TMP") { for (var _up = app.project.sequences.numSequences - 1; _up >= 0; _up--) if (app.project.sequences[_up].projectItem.nodeId === _uo.nodeId) { app.project.deleteSequence(app.project.sequences[_up]); break; } } else if (_uo.name === _ug && _um !== _ui) _uo.moveBin(_ui); } }
_uj(_ui); var _uk = app.project.rootItem; for (var _ul = _uk.children.numItems - 1; _ul >= 0; _ul--) if (_uk.children[_ul].name === _ug) _uk.children[_ul].moveBin(_ui);
rtRetour(_uh); return coBaseModele(_ug) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_uq) { rtRetour(_uh); return "ERR:" + _uq.toString() + " (ligne " + _uq.line + ")"; }
}
function coTrouveBase(_ur) { for (var _us = 0; _us < _ur.videoTracks.numTracks; _us++) for (var _ut = 0; _ut < _ur.videoTracks[_us].clips.numItems; _ut++) if (coEstBase(_ur.videoTracks[_us].clips[_ut])) return { c: _ur.videoTracks[_us].clips[_ut], p: _us }; return null; }
function coBase(_uu) {
var _uv = null;
try {
var _uw = app.project.activeSequence, _ux, _uy, _uz; if (!_uw || _uw.sequenceID !== _uu.id) return "ERR:La séquence a changé."; var _v0 = coTrouveBase(_uw), _v1 = _v0 ? _v0.c : null, _v2 = Number(_uw.timebase), _v3 = Number(_uu.fin), _v4 = _v0 ? _v0.p : -1;
if (_uu.nom && (!_v1 || _v1.projectItem.name !== _uu.nom)) {
var _v5 = coBaseModele(_uu.nom), _v6 = -1; if (!_v5) return "ERR:Calque 709 absent."; if (!(_v3 > 0)) return "ERR:La séquence est vide.";
if (_v1) { _v1.remove(false, false); _v1 = null; }
else {
for (_uy = 0; _uy < _uw.videoTracks.numTracks; _uy++) for (_ux = 0; _ux < _uw.videoTracks[_uy].clips.numItems; _ux++) { _uz = _uw.videoTracks[_uy].clips[_ux]; if (coFilme(_uz) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_uz.projectItem.getMediaPath())) _v6 = _uy; }
if (_v6 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v4 = _v6 + 1;
if (_v4 >= _uw.videoTracks.numTracks || _uw.videoTracks[_v4].clips.numItems || _uw.videoTracks[_v4].isLocked() || _uw.videoTracks[_v4].isMuted()) { var _v7 = _uw.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v4, 0); if (_uw.videoTracks.numTracks <= _v7 || _uw.videoTracks[_v4].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_v5.setInPoint(0, 4); _v5.setOutPoint(_v3 / RT_TICKS, 4); _uw.videoTracks[_v4].overwriteClip(_v5, rtT(0)); for (_ux = 0; _ux < _uw.videoTracks[_v4].clips.numItems; _ux++) if (_uw.videoTracks[_v4].clips[_ux].projectItem.name === _uu.nom) _v1 = _uw.videoTracks[_v4].clips[_ux]; if (!_v1) return "ERR:Calque non posé."; _uv = _v1; _v1.name = CO_BASE + " " + _uu.lut;
}
if (!_v1) return "ERR:Pose d'abord la base 709."; if (_v3 > 0 && Math.abs(Number(_v1.end.ticks) - _v3) > _v2 / 2) _v1.end = rtT(_v3);
var _v8 = []; coNote(_v1.components[0], [[0, _uu.dose]], _v8); coEcrisTout(_v8, true); if (rtOff(_v1)) _v1.disabled = false; return "OK:" + (_uv ? 1 : 0);
} catch (_v9) { try { if (_uv) _uv.remove(false, false); } catch (_va) {} return "ERR:" + _v9.toString() + " (ligne " + _v9.line + ")"; }
}
function coBaseEnleve() { try { var _vb = app.project.activeSequence, _vc = 0, _vd; while (_vc < 5000 && (_vd = coTrouveBase(_vb))) { _vd.c.remove(false, false); _vc++; } return "OK:" + _vc; } catch (_ve) { return "ERR:" + _ve.toString(); } }
function coTrouveStyle(_vf) { for (var _vg = _vf.videoTracks.numTracks - 1; _vg >= 0; _vg--) for (var _vh = 0; _vh < _vf.videoTracks[_vg].clips.numItems; _vh++) if (coEstStyle(_vf.videoTracks[_vg].clips[_vh])) return { c: _vf.videoTracks[_vg].clips[_vh], p: _vg }; return null; }
function coStyleEnleve() { try { var _vi = app.project.activeSequence, _vj = 0, _vk; while (_vj < 5000 && (_vk = coTrouveStyle(_vi))) { _vk.c.remove(false, false); _vj++; } return "OK:" + _vj; } catch (_vl) { return "ERR:" + _vl.toString(); } }
function coTrouveFx(_vm, _vn) {
for (var _vo = 0; _vo < _vm.components.numItems; _vo++) { var _vp = _vm.components[_vo]; if (_vp.matchName !== _vn.m) continue; if (!_vn.sel) return { k: _vp, i: _vo }; var _vq = Number(_vp.properties[_vn.sel[0]].getValue()); if (_vn.sel.length > 2 ? _vq >= _vn.sel[2] && _vq < _vn.sel[3] : Math.abs(_vq - _vn.sel[1]) < 1) return { k: _vp, i: _vo }; }
return null;
}
function coPoseFx(_vr, _vs, _vt) {
var _vu = _vr.components.numItems, _vv = coQe(_vs, _vr.start.ticks); if (!_vv) return null; _vv.addVideoEffect(qe.project.getVideoEffectByName(_vt)); return _vr.components.numItems === _vu + 1 ? _vr.components[2] : null;
}
function coNoteFx(_vw, _vx, _vy) {
var _vz, _w0 = []; for (_vz = 0; _vz < _vx.v.length; _vz++) if (_vx.on || _vx.v[_vz][1] === 0) _w0.push(_vx.v[_vz]); coNote(_vw, _w0, _vy); if (!_vx.coul || !_vx.on) return;
var _w1 = _vw.properties[_vx.coul[0]], _w2 = _vw.matchName + "|coul|" + _vx.coul.join(), _w3 = null; try { _w3 = String(_w1.getColorValue()); } catch (_w4) {}
if (_w3 !== null && (_w3 === "255," + _vx.coul.slice(1).join() || _w3 === CO_LU[_w2])) return; _w1.setColorValue(255, _vx.coul[1], _vx.coul[2], _vx.coul[3], false); try { CO_LU[_w2] = String(_w1.getColorValue()); } catch (_w5) {}
}
function coStyle(_w6) {
var _w7 = null, _w8 = null;
try {
var _w9 = app.project.activeSequence, _wa, _wb, _wc, _wd; if (!_w9 || _w9.sequenceID !== _w6.id) return "ERR:La séquence a changé.";
_wa = Number(_w9.timebase); var _we = coTrouveStyle(_w9), _wf = _we ? _we.c : null, _wg = _w6.fx || [], _wh = _we ? _we.p : -1, _wi = 0, _wj = Number(_w6.fin), _wk = [], _wl, _wm;
if (_wf) {
var _wn = 1e9, _wo = false;
for (_wb = 0; _wb < _wg.length; _wb++) { _wm = coTrouveFx(_wf, _wg[_wb]); if (_wm) { if (_wm.i > _wn) _wo = true; _wn = _wm.i; } }
for (_wb = 0; _wb < _wg.length; _wb++) if (_wg[_wb].on && !coTrouveFx(_wf, _wg[_wb])) { if (_wg[_wb].avant) _wo = true; for (_wc = _wb + 1; _wc < _wg.length; _wc++) if (coTrouveFx(_wf, _wg[_wc])) _wo = true; }
if (_wo) { _w8 = { d: Number(_wf.start.ticks), f: Number(_wf.end.ticks) }; if (_w9.videoTracks[_wh].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _wp = _wf && _wf.projectItem ? String(_wf.projectItem.name) : ""; if (_wf && !_w8 && (_w6.modele ? _wp !== _w6.modele : _wp.indexOf(CO_TABLE) === 0)) { _w8 = { d: Number(_wf.start.ticks), f: Number(_wf.end.ticks) }; if (_w9.videoTracks[_wh].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_w6.vite && (!_wf || _w8)) return "ERR:relire";
if (!_wf || _w8) {
var _wq = _w6.modele ? coBaseModele(_w6.modele) : rtModele(_w9), _wr = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _ws = -1;
if (!_wq) return "ERR:Calque modèle absent."; if (!_wr[0] || !_wr[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wj > 0)) return "ERR:La séquence est vide.";
if (_w8) { _wi = _w8.d; _wj = _w8.f; _wf.remove(false, false); }
else {
for (_wd = 0; _wd < _w9.videoTracks.numTracks; _wd++) if (_w9.videoTracks[_wd].clips.numItems) _ws = _wd;
for (_wd = _ws + 1; _wd < _w9.videoTracks.numTracks && _wh < 0; _wd++) if (!_w9.videoTracks[_wd].isLocked() && !_w9.videoTracks[_wd].isMuted()) _wh = _wd;
if (_wh < 0) { var _wt = _w9.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _wt, 0); if (_w9.videoTracks.numTracks <= _wt) return "ERR:Ajoute une piste vidéo en haut."; _wh = _wt; }
}
_wq.setInPoint(0, 4); _wq.setOutPoint((_wj - _wi) / RT_TICKS, 4); _w9.videoTracks[_wh].overwriteClip(_wq, rtT(_wi)); _wf = null;
for (_wb = 0; _wb < _w9.videoTracks[_wh].clips.numItems; _wb++) if (Math.abs(Number(_w9.videoTracks[_wh].clips[_wb].start.ticks) - _wi) < _wa / 2) _wf = _w9.videoTracks[_wh].clips[_wb];
if (!_wf) return "ERR:Calque non posé."; _w7 = _wf;
if (Math.abs(Number(_wf.end.ticks) - _wj) > _wa / 2) _wf.end = rtT(_wj);
_wf.name = CO_NOM;
for (_wb = 0; _wb < _wg.length; _wb++) if (_wg[_wb].avant && _wg[_wb].on) { _wl = coEffet(_wg[_wb].noms); if (_wl) coPoseFx(_wf, _wh, _wl); }
if (!coPoseFx(_wf, _wh, _wr[0]) || !coPoseFx(_wf, _wh, _wr[1])) { _wf.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wb = 0; _wb < _wg.length; _wb++) if (_wg[_wb].on && !coTrouveFx(_wf, _wg[_wb])) {
_wl = coEffet(_wg[_wb].noms); _wc = _wl ? coPoseFx(_wf, _wh, _wl) : null; if (!_wc) { _wk.push(_wg[_wb].k); continue; } if (_wg[_wb].sel) _wc.properties[_wg[_wb].sel[0]].setValue(_wg[_wb].sel[1], false);
}
var _wu = null, _wv = null, _ww = []; for (_wc = 0; _wc < _wf.components.numItems; _wc++) { if (_wf.components[_wc].matchName === CO_CDL) _wu = _wf.components[_wc]; if (_wf.components[_wc].matchName === CO_LUM) _wv = _wf.components[_wc]; }
if (!_wu || !_wv) { if (_w7) _w7.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wb = 0; _wb < _w6.cdl.length; _wb++) coNote(_wu, [[_wb, _w6.cdl[_wb]]], _ww);
coNote(_wv, _w6.lum, _ww);
for (_wb = 0; _wb < _wg.length; _wb++) if (_wm = coTrouveFx(_wf, _wg[_wb])) coNoteFx(_wm.k, _wg[_wb], _ww);
coNote(_wf.components[0], [[0, _w6.force]], _ww); coEcrisTout(_ww, true); if (_w6.vite !== 2 && _wf.name !== _w6.nom) _wf.name = _w6.nom;  if (rtOff(_wf)) _wf.disabled = false;
return "OK:" + Math.round(Number(_wf.end.ticks) / _wa) + "/" + Math.round(Number(_w6.fin) / _wa) + "/" + _wk.join(",");
} catch (_wx) { try { if (_w7) _w7.remove(false, false); } catch (_wy) {} return "ERR:" + _wx.toString() + " (ligne " + _wx.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_wz) {
var _x0 = app.project.rootItem, _x1 = null, _x2, _x3 = new File(_wz).fsName; for (_x2 = 0; _x2 < _x0.children.numItems; _x2++) if (_x0.children[_x2].name === "RED SFX" && _x0.children[_x2].type === 2) _x1 = _x0.children[_x2];
if (!_x1) _x1 = _x0.createBin("RED SFX");
function _x4() { for (var _x6 = _x1.children.numItems - 1; _x6 >= 0; _x6--) try { if (rtMeme(_x1.children[_x6].getMediaPath(), _x3)) return _x1.children[_x6]; } catch (_x7) {} return null; }
var _x5 = _x4(); if (_x5) return _x5; if (!new File(_wz).exists) return null; app.project.importFiles([_x3], true, _x1, false); return _x4();
}
function sfxTrouve(_x8, _x9, _xa) { if (_x9 >= _x8.audioTracks.numTracks) return null; var _xb = _x8.audioTracks[_x9].clips; for (var _xc = 0; _xc < _xb.numItems; _xc++) if (String(_xb[_xc].start.ticks) === String(_xa) && _xb[_xc].name.indexOf(SFX_NOM) === 0) return _xb[_xc]; return null; }
function sfxPose(_xd) {
var _xe = null;
try {
var _xf = app.project.activeSequence, _xg, _xh; if (!_xf) return "ERR:Ouvre une séquence d'abord."; if (_xd.seq && _xd.seq !== _xf.sequenceID) return "ERR:La séquence a changé.";
var _xi = sfxItem(_xd.f); if (!_xi) return "ERR:Son introuvable : " + _xd.nom;
var _xj = Number(_xf.timebase), _xk = RT_TICKS, _xl = Number(_xd.cible), _xm = _xl - _xd.pic / _xd.v * _xk, _xn = 0; if (_xm < 0) { _xn = -_xm / _xk * _xd.v; _xm = 0; }
_xm = Math.round(_xm / _xj) * _xj; var _xo = _xm + (_xd.fin - _xn) / _xd.v * _xk, _xp = _xj * 4, _xq = _xm + (_xd.duree - _xn) * _xk; if (_xo - _xm < _xj * 2) return "ERR:Son trop court à cet endroit.";
var _xr = _xd.ancien ? sfxTrouve(_xf, _xd.ancien.piste, _xd.ancien.start) : null, _xs = _xr ? _xd.ancien.piste : -1; if (_xd.ancien && !_xr) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xr) _xr.remove(false, false);
function _xt(_y3) { var _y4 = _xf.audioTracks[_y3]; try { if (_y4.isLocked() || _y4.isMuted()) return false; } catch (_y6) {} for (var _y5 = 0; _y5 < _y4.clips.numItems; _y5++) if (Number(_y4.clips[_y5].start.ticks) < Math.max(_xo, _xq) + _xp && Number(_y4.clips[_y5].end.ticks) > _xm - _xp) return false; return true; }
var _xu = _xs >= 0 && _xt(_xs) ? _xs : -1; for (_xh = 1; _xh < _xf.audioTracks.numTracks && _xu < 0; _xh++) if (_xt(_xh)) _xu = _xh;
app.enableQE(); if (_xu < 0) { var _xv = _xf.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _xv); if (_xf.audioTracks.numTracks <= _xv) return "ERR:Ajoute une piste audio libre."; _xu = _xv; }
_xi.setInPoint(_xn, 4); _xi.setOutPoint(_xd.duree, 4); var _xw = _xf.audioTracks[_xu]; _xw.overwriteClip(_xi, rtT(_xm));
for (_xg = 0; _xg < _xw.clips.numItems; _xg++) if (Math.abs(Number(_xw.clips[_xg].start.ticks) - _xm) < _xj / 2) _xe = _xw.clips[_xg]; if (!_xe) return "ERR:Son non posé.";
_xe.name = SFX_NOM + _xd.nom; var _xx = 1;
if (Math.abs(_xd.v - 1) > 0.004) {
var _xy = qe.project.getActiveSequence().getAudioTrackAt(_xu), _xz = null; for (_xg = 0; _xg < _xy.numItems; _xg++) { var _y0 = _xy.getItemAt(_xg); if (_y0 && _y0.type === "Clip" && String(_y0.start.ticks) === String(_xe.start.ticks)) _xz = _y0; }
if (_xz) _xz.setSpeed(_xd.v, "", false, _xd.ton === true, false);
for (_xg = 0; _xg < _xw.clips.numItems; _xg++) if (Math.abs(Number(_xw.clips[_xg].start.ticks) - _xm) < _xj / 2) _xe = _xw.clips[_xg];
_xx = Number(_xe.getSpeed()) || 1; if (Math.abs(_xx - 1) < 0.004 && _xz) _xx = _xd.v;
}
_xe.end = rtT(Number(_xe.start.ticks) + Math.max(_xj, Math.round((_xd.fin - _xn) / _xx * _xk / _xj) * _xj));
var _y1 = _xl - (Number(_xe.start.ticks) + (_xd.pic - _xn) / _xx * _xk); if (!_xn && Math.abs(_y1) > _xj / 2 && Math.abs(_y1) < _xp) { var _y2 = new Time(); _y2.ticks = String(Math.round(_y1 / _xj) * _xj); _xe.move(_y2); }
_xe.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xd.db) - 15) / 20), true);
return "OK:" + _xu + "/" + _xe.start.ticks + "/" + Math.round((Number(_xe.start.ticks) + (_xd.pic - _xn) / _xx * _xk - _xl) / _xk * 1000) + "/" + Math.round(_xx * 100);
} catch (_y7) { try { if (_xe) _xe.remove(false, false); } catch (_y8) {} return "ERR:" + _y7.toString() + " (ligne " + _y7.line + ")"; }
}
function sfxEnleve(_y9) {
try {
var _ya = app.project.activeSequence, _yb = 0, _yc, _yd, _ye; if (!_ya) return "ERR:Ouvre une séquence d'abord.";
if (_y9) { for (_yc = 0; _yc < _y9.length; _yc++) { _ye = sfxTrouve(_ya, _y9[_yc][0], _y9[_yc][1]); if (_ye) { _ye.remove(false, false); _yb++; } } return "OK:" + _yb; }
var _yf = Number(_ya.getPlayerPosition().ticks); for (_yd = _ya.audioTracks.numTracks - 1; _yd >= 0 && !_yb; _yd--) for (_yc = 0; _yc < _ya.audioTracks[_yd].clips.numItems; _yc++) { _ye = _ya.audioTracks[_yd].clips[_yc]; if (_ye.name.indexOf(SFX_NOM) === 0 && Number(_ye.start.ticks) <= _yf && Number(_ye.end.ticks) > _yf) { _ye.remove(false, false); _yb++; break; } }
return "OK:" + _yb;
} catch (_yg) { return "ERR:" + _yg.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_yh) { return _yh.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yi, _yj) {
for (var _yk = _yi.videoTracks.numTracks - 1; _yk >= 0; _yk--) { var _yl = _yi.videoTracks[_yk]; if (_yl.isMuted()) continue; for (var _ym = 0; _ym < _yl.clips.numItems; _ym++) { var _yn = _yl.clips[_ym]; if (Number(_yn.start.ticks) <= _yj && Number(_yn.end.ticks) > _yj && !lumEst(_yn) && coFilme(_yn)) return { c: _yn, p: _yk }; } }
return null;
}
function lumFiche(_yo, _yp, _yq) { return { p: _yq, s: String(_yp.start.ticks), e: String(_yp.end.ticks), nom: _yp.name }; }
function rtChoisi(_yr, _ys) { try { var _yt = _yr.getSelection(), _yu; if (!_yt) return true; for (_yu = 0; _yu < _yt.length; _yu++) if (_yt[_yu] && _ys(_yt[_yu])) return true; return false; } catch (_yv) { return true; } }
function lumPlan(_yw) {
try {
var _yx = app.project.activeSequence; if (!_yx) return rtJson({ err: "Ouvre une séquence d'abord." });
var _yy = Number(_yx.getPlayerPosition().ticks), _yz = [], _z0, _z1, _z2, _z3 = null, _z4 = 0, _z5 = null, _z6 = "", _z7 = _yx.videoTracks, _z8 = _z7.numTracks, _z9, _za, _zb, _zc = _yw || rtChoisi(_yx, lumEst);
for (_z0 = 0; _z0 < _z8; _z0++) {
_z9 = _z7[_z0].clips; _za = _z9.numItems; if (!_za) continue; _zb = _z7[_z0].isMuted();
for (_z1 = 0; _z1 < _za; _z1++) {
_z2 = _z9[_z1];
if (_zc && _z2.isSelected()) { if (lumEst(_z2)) { _z4++; _z3 = { piste: _z0, start: String(_z2.start.ticks), nom: _z2.name }; } else if (_yw && coFilme(_z2)) _yz.push(lumFiche(_yx, _z2, _z0)); }
if (_yw || Number(_z2.start.ticks) > _yy || Number(_z2.end.ticks) <= _yy) continue;
if (lumEst(_z2)) { if (!rtOff(_z2)) _z6 += "L"; continue; } if (poEst(_z2)) { if (!rtOff(_z2)) _z6 += "P"; continue; }
if (!_zb && !(_z5 && _z5.p === _z0) && coFilme(_z2)) _z5 = { c: _z2, p: _z0 };
}
}
if (_z5) _yz.push(lumFiche(_yx, _z5.c, _z5.p));
var _zd = ""; try { _zd = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zf) {}
var _ze = 0; try { _ze = Number(_yx.getSettings().workingColorSpace.transferCharacteristic); } catch (_zg) {}
return rtJson({ id: _yx.sequenceID, w: Number(_yx.frameSizeHorizontal), h: Number(_yx.frameSizeVertical), im: Number(_yx.timebase), fps: RT_TICKS / Number(_yx.timebase), pos: String(_yy), dossier: _zd, hdr: _ze === 16 || _ze === 18, lum: _z4 === 1 ? _z3 : null, ici: _yw ? null : _z6, plans: _yz });
} catch (_zh) { return rtJson({ err: _zh.toString() + " (ligne " + _zh.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zi, _zj) {
var _zk = app.project.activeSequence; if (rtSuite(_zk, Number(_zk.getPlayerPosition().ticks), 1, [_zi], "jpg", !_zj)) return;
if (lumJpg) { try {
var _zl = new File(_zi).fsName, _zm = new File(_zl + ".jpg"), _zn, _zo = new File(_zl), _zp = qe.project.getActiveSequence(); if (_zm.exists) _zm.remove(); _zp.exportFrameJPEG(_zp.CTI.timecode, _zl);
for (_zn = 0; _zn < 8; _zn++) { if (_zm.exists && _zm.length > 0) return; if (_zo.exists && _zo.length > 0 && _zo.rename(decodeURI(_zm.name))) return; $.sleep(40); }
} catch (_zq) {} lumJpg = false; }
rtPhotoPng(_zi);
}
function lumVue(_zr) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zr); return "OK"; } catch (_zs) { return "ERR:" + _zs.toString(); } }
function lumPhotos(_zt, _zu, _zv, _zw, _zx) {
var _zy = app.project.activeSequence, _zz = [], _100 = "OK", _101, _102 = null, _103, _104, _105;
try {
if (!_zy || _zy.sequenceID !== _zt) return "ERR:La séquence a changé."; var _106 = coPlan(_zu, _zv); if (!_106) return "ERR:Le plan a bougé, recommence.";
var _107 = Number(_zy.timebase), _108 = Number(_106.start.ticks), _109 = _108 + _zw[0] * _107, _10a = _108 + (_zw[_zw.length - 1] + 1) * _107; _102 = _zy.getPlayerPosition().ticks;
for (_103 = _zu + 1; _103 < _zy.videoTracks.numTracks; _103++) for (_104 = 0; _104 < _zy.videoTracks[_103].clips.numItems; _104++) { _101 = _zy.videoTracks[_103].clips[_104]; if (Number(_101.start.ticks) < _10a && Number(_101.end.ticks) > _109 && !rtOff(_101) && !coEstBase(_101)) { _101.disabled = true; _zz.push(_101); } }
app.enableQE(); var _10b = _zw[_zw.length - 1] - _zw[0] + 1, _10c = []; for (_104 = 0; _104 < _10b; _104++) _10c.push(null); for (_104 = 0; _104 < _zw.length; _104++) _10c[_zw[_104] - _zw[0]] = _zx + _zw[_104];
if (_10b > 3 * _zw.length || !rtSuite(_zy, _109, _10b, _10c, "jpg", true)) for (_104 = 0; _104 < _zw.length; _104++) { _zy.setPlayerPosition(String(_108 + _zw[_104] * _107)); lumPhoto(_zx + _zw[_104]); }
} catch (_10d) { _100 = "ERR:" + _10d.toString(); }
for (_105 = 0; _105 < _zz.length; _105++) try { _zz[_105].disabled = false; } catch (_10e) {}
if (_102 !== null) try { _zy.setPlayerPosition(String(_102)); } catch (_10f) {}
return _100;
}
function lumItem(_10g) {
var _10h = app.project.rootItem, _10i = null, _10j, _10k = new File(_10g).fsName; for (_10j = 0; _10j < _10h.children.numItems; _10j++) if (_10h.children[_10j].name === "RED LUMIÈRES" && _10h.children[_10j].type === 2) _10i = _10h.children[_10j];
if (!_10i) _10i = _10h.createBin("RED LUMIÈRES");
function _10l() { for (var _10n = _10i.children.numItems - 1; _10n >= 0; _10n--) try { if (rtMeme(_10i.children[_10n].getMediaPath(), _10k)) return _10i.children[_10n]; } catch (_10o) {} return null; }
var _10m = _10l(); if (_10m) return _10m; if (!new File(_10g).exists) return null; app.project.importFiles([_10k], true, _10i, false); return _10l();
}
function lumTrouve(_10p, _10q) { if (!_10q || _10q.piste >= _10p.videoTracks.numTracks) return null; var _10r = _10p.videoTracks[_10q.piste].clips; for (var _10s = 0; _10s < _10r.numItems; _10s++) if (String(_10r[_10s].start.ticks) === String(_10q.start) && lumEst(_10r[_10s])) return _10r[_10s]; return null; }
function lumGlow(_10t, _10u, _10v, _10w) {
var _10x = app.project.activeSequence, _10y, _10z, _110, _111 = Number(_10u), _112 = Number(_10v), _113, _114; for (_10y = _10t + 1; _10y < _10x.videoTracks.numTracks; _10y++) { _110 = _10x.videoTracks[_10y].clips; var _115 = false; for (_10z = 0; _10z < _110.numItems; _10z++) { _113 = _110[_10z]; _114 = Math.min(_112, Number(_113.end.ticks)) - Math.max(_111, Number(_113.start.ticks)); if (_114 <= 0) continue; if (_113.name === LUM_NOM + _10w && _114 > (_112 - _111) / 2 && _114 > (Number(_113.end.ticks) - Number(_113.start.ticks)) / 2) return "OK:" + rtJson({ piste: _10y, start: String(_113.start.ticks) }); if (!lumEst(_113) && coFilme(_113) && Math.abs(Number(_113.start.ticks) - _111) < Number(_10x.timebase)) _115 = true; } if (_115) break; } return "OK:null";
}
function lumLa(_116) { return lumTrouve(app.project.activeSequence, _116) ? "OK:1" : "OK:0"; }
function lumPose(_117) {
var _118 = null;
try {
var _119 = app.project.activeSequence, _11a, _11b, _11c; if (!_119 || _119.sequenceID !== _117.id) return "ERR:La séquence a changé."; var _11d = coPlan(_117.p, _117.s); if (!_11d) return "ERR:Le plan a bougé, recommence.";
var _11e = _117.suite ? poItem(_117.f, true, RT_TICKS / Number(_119.timebase)) : lumItem(_117.f); if (!_11e) return "ERR:Image de lumière introuvable.";
var _11f = Number(_119.timebase), _11g = Number(_11d.start.ticks), _11h = Number(_11d.end.ticks), _11i = lumTrouve(_119, _117.ancien), _11j = _11i ? _117.ancien.piste : -1; if (_11i) _11i.remove(false, false);
_11e.setInPoint(0, 4); _11e.setOutPoint((_11h - _11g - _11f / 4) / RT_TICKS, 4); var _11k = _11h;
function _11l(_11u) { var _11v = _119.videoTracks[_11u]; if (_11v.isLocked() || _11v.isMuted()) return false; for (var _11w = 0; _11w < _11v.clips.numItems; _11w++) if (Number(_11v.clips[_11w].start.ticks) < Math.max(_11h, _11k) - _11f / 2 && Number(_11v.clips[_11w].end.ticks) > _11g + _11f / 2) return false; return true; }
var _11m = _11j > _117.p && _11l(_11j) ? _11j : -1; for (_11b = _117.p + 1; _11b < _119.videoTracks.numTracks && _11m < 0; _11b++) if (_11l(_11b)) _11m = _11b;
if (_11m < 0) { app.enableQE(); var _11n = _119.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11n, 0); if (_119.videoTracks.numTracks <= _11n) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11m = _11n; }
var _11o = _119.videoTracks[_11m]; _11o.overwriteClip(_11e, rtT(_11g)); for (_11c = 0; _11c < _11o.clips.numItems; _11c++) if (Math.abs(Number(_11o.clips[_11c].start.ticks) - _11g) < _11f / 2) _118 = _11o.clips[_11c]; if (!_118) return "ERR:Lumière non posée.";
_118.end = rtT(_11h); if (Math.abs(Number(_118.end.ticks) - _11h) > _11f) { _118.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_118.name = LUM_NOM + _117.nom; var _11p = _118.components[0], _11q = _118.components[1], _11r = Number(_118.inPoint.ticks);
_11p.properties[1].setValue(22, false); _11q.properties[1].setValue(_117.ech, false); _11q.properties[4].setValue(_117.rot, false);
function _11s(_11x, _11y, _11z) { if (_11y.length === 1) { _11x.setValue(_11z(_11y[0]), false); return; } _11x.setTimeVarying(true); for (var _120 = 0; _120 < _11y.length; _120++) { var _121 = new Time(); _121.ticks = String(Math.round(_11r + _11y[_120][0] * _11f)); _11x.addKey(_121); _11x.setValueAtKey(_121, _11z(_11y[_120]), _120 === _11y.length - 1); } }
_11s(_11p.properties[0], _117.V, function (_122) { return _122[1]; }); _11s(_11q.properties[0], _117.P, function (_123) { return [_123[1], _123[2]]; });
try { var _11t = _119.getSelection(); for (_11a = 0; _11t && _11a < _11t.length; _11a++) _11t[_11a].setSelected(false, false); _118.setSelected(false, true); } catch (_124) {}
return "OK:" + _11m + "/" + _118.start.ticks;
} catch (_125) { try { if (_118) _118.remove(false, false); } catch (_126) {} return "ERR:" + _125.toString() + " (ligne " + _125.line + ")"; }
}
function lumEnleve() {
try {
var _127 = app.project.activeSequence, _128 = 0, _129, _12a, _12b; if (!_127) return "ERR:Ouvre une séquence d'abord."; var _12c = Number(_127.getPlayerPosition().ticks);
for (_129 = _127.videoTracks.numTracks - 1; _129 >= 0; _129--) for (_12a = _127.videoTracks[_129].clips.numItems - 1; _12a >= 0; _12a--) { _12b = _127.videoTracks[_129].clips[_12a]; if (lumEst(_12b) && _12b.isSelected()) { _12b.remove(false, false); _128++; } }
for (_129 = _127.videoTracks.numTracks - 1; _129 >= 0 && !_128; _129--) for (_12a = 0; _12a < _127.videoTracks[_129].clips.numItems; _12a++) { _12b = _127.videoTracks[_129].clips[_12a]; if (lumEst(_12b) && Number(_12b.start.ticks) <= _12c && Number(_12b.end.ticks) > _12c) { _12b.remove(false, false); _128++; break; } }
return "OK:" + _128;
} catch (_12d) { return "ERR:" + _12d.toString(); }
}
function cbCouleur(_12e) { try { var _12f = _12e.getColorValue(); return !!_12f && _12f.length === 4; } catch (_12g) { return false; } }
function cbPlan(_12h, _12i, _12j) {
var _12k = { p: _12i, s: String(_12h.start.ticks), nom: _12h.name, P: [] }, _12l, _12m, _12n, _12o, _12p, _12q, _12r, _12s = 1, _12t = false; try { _12s = Math.abs(_12h.getSpeed()) || 1; _12t = !!_12h.isSpeedReversed(); } catch (_12u) {}
try { _12k.inv = _12t || Math.abs(Number(_12h.outPoint.ticks) - Number(_12h.inPoint.ticks) - Number(_12h.end.ticks) + Number(_12h.start.ticks)) > RT_TICKS / 10; } catch (_12v) {}
_12k.a = Math.round(_12s * Number(_12h.inPoint.ticks)); _12k.z = _12k.a + Math.round(_12s * (Number(_12h.end.ticks) - Number(_12h.start.ticks)));
_12k.v = _12s; _12k.tete = String(Math.round(_12s * (Number(_12h.inPoint.ticks) + (_12t ? Number(_12h.end.ticks) - _12j : _12j - Number(_12h.start.ticks)))));
for (_12l = 0; _12l < _12h.components.numItems; _12l++) for (_12m = 0; _12m < _12h.components[_12l].properties.numItems; _12m++) {
_12p = _12h.components[_12l].properties[_12m]; try { if (!_12p.isTimeVarying()) continue; _12o = _12p.getKeys(); if (!_12o || _12o.length < 2) continue; if (cbCouleur(_12p)) continue; _12r = []; for (_12n = 0; _12n < _12o.length && _12r; _12n++) { _12q = _12p.getValueAtKey(_12o[_12n]); if (typeof _12q === "number") _12r.push([String(_12o[_12n].ticks), _12q]); else if (_12q && _12q.length === 2 && typeof _12q[0] === "number") _12r.push([String(_12o[_12n].ticks), [_12q[0], _12q[1]]]); else _12r = null; } if (_12r) _12k.P.push({ c: _12l, i: _12m, m: _12h.components[_12l].matchName, n: _12p.displayName, K: _12r }); } catch (_12w) {}
}
return _12k;
}
function cbNous(_12x) { return rtEstRed(_12x) || shuEst(_12x) || lumEst(_12x) || poEst(_12x) || /^3D( ·| FOND)/.test(_12x.name); }
function cbLit() {
try {
var _12y = app.project.activeSequence, _12z = [], _130, _131, _132, _133, _134 = 0; if (!_12y) return rtJson({ err: "Ouvre une séquence d'abord." }); var _135 = Number(_12y.getPlayerPosition().ticks);
for (_130 = 0; _130 < _12y.videoTracks.numTracks; _130++) for (_131 = 0; _131 < _12y.videoTracks[_130].clips.numItems && _12z.length < 40; _131++) { _132 = _12y.videoTracks[_130].clips[_131]; if (_132.isSelected() && !cbNous(_132)) { _134++; _133 = cbPlan(_132, _130, _135); if (_133.P.length) _12z.push(_133); } }
for (_130 = _12y.videoTracks.numTracks - 1; _130 >= 0 && !_134 && !_12z.length; _130--) if (!_12y.videoTracks[_130].isMuted()) for (_131 = 0; _131 < _12y.videoTracks[_130].clips.numItems; _131++) { _132 = _12y.videoTracks[_130].clips[_131]; if (Number(_132.start.ticks) <= _135 && Number(_132.end.ticks) > _135 && !cbNous(_132) && !rtOff(_132)) { _133 = cbPlan(_132, _130, _135); if (_133.P.length) { _12z.push(_133); break; } } }
return rtJson({ id: _12y.sequenceID, im: Number(_12y.timebase), choix: _134, L: _12z });
} catch (_136) { return rtJson({ err: _136.toString() + " (ligne " + _136.line + ")" }); }
}
function cbPose(_137) {
try {
var _138 = app.project.activeSequence; if (!_138 || _138.sequenceID !== _137.id) return "ERR:La séquence a changé."; var _139 = _138.videoTracks[_137.p].clips, _13a = null, _13b, _13c, _13d = 0; for (_13b = 0; _13b < _139.numItems; _13b++) if (String(_139[_13b].start.ticks) === String(_137.s)) _13a = _139[_13b];
var _13e = _13a && _13a.components[_137.c]; if (!_13e || _13e.matchName !== _137.m) return "ERR:Le plan a changé, recommence."; var _13f = _13e.properties[_137.i], _13g = Number(_138.timebase) / 4;
function _13h(_13u) { var _13v = new Time(); _13v.ticks = String(Math.round(_13u)); return _13v; }
var _13i = _13f.getKeys(), _13j = []; for (_13c = 0; _13c < _13i.length; _13c++) _13j.push(Number(_13i[_13c].ticks));
if (_137.B) {
var _13k = _13h(Number(_137.B.a)), _13l = _13h(Number(_137.B.z)), _13m = _13h(_137.B.n);
try { _13f.removeKeyRange(_13k, _13l, false); _13f.addKey(_13m); _13f.setValueAtKey(_13m, _137.B.v, false); } catch (_13w) { try { _13f.removeKeyRange(_13k, _13l, false); } catch (_13x) {} _13m = _13h(_137.B.t); _13f.addKey(_13m); _13f.setValueAtKey(_13m, _137.B.v, true); throw _13w; }
_13i = _13f.getKeys(); _13j = []; for (_13c = 0; _13c < _13i.length; _13c++) _13j.push(Number(_13i[_13c].ticks));
}
try {
for (_13b = 0; _13b < _137.S.length; _13b++) { var _13n = _137.S[_13b], _13o = Number(_13n[0]), _13p = Number(_13n[1]), _13q = false; for (_13c = 0; _13c < _13j.length; _13c++) if (_13j[_13c] > _13o + _13g && _13j[_13c] < _13p - _13g) { _13q = true; break; } if (_13q) _13f.removeKeyRange(_13h(_13o + _13g), _13h(_13p - _13g), false); for (_13c = 0; _13c < _13n[2].length; _13c++) { var _13r = _13h(_13n[2][_13c][0]); _13f.addKey(_13r); _13f.setValueAtKey(_13r, _13n[2][_13c][1], false); _13d++; } }
} catch (_13y) {
for (_13c = 0; _13c <= _13b && _13c < _137.S.length; _13c++) try { _13f.removeKeyRange(_13h(Number(_137.S[_13c][0]) + _13g), _13h(Number(_137.S[_13c][1]) - _13g), false); } catch (_13z) {} throw _13y;
}
_13i = _13f.getKeys(); _13f.setValueAtKey(_13i[0], _13f.getValueAtKey(_13i[0]), true); var _13s = []; for (_13c = 0; _13c < _13i.length; _13c++) { var _13t = _13f.getValueAtKey(_13i[_13c]); _13s.push([String(_13i[_13c].ticks), typeof _13t === "number" ? _13t : [_13t[0], _13t[1]]]); } return "OK:" + rtJson(_13s);
} catch (_140) { return "ERR:" + _140.toString() + " (ligne " + _140.line + ")"; }
}
function cbmLit() {
try {
var _141 = app.project.activeSequence, _142 = [], _143, _144, _145, _146 = 0; if (!_141) return rtJson({ err: "Ouvre une séquence d'abord." }); var _147 = Number(_141.getPlayerPosition().ticks);
function _148(_149, _14a) {
var _14b = cbPlan(_149, _14a, _147), _14c, _14d, _14e, _14f, _14g = -1; for (_14c = 0; _14c < _149.components.numItems; _14c++) if (_149.components[_14c].matchName === "AE.ADBE Motion") { _14g = _14c; break; } if (_14g < 0) return; _14e = _149.components[_14g]; _14b.c = _14g; _14b.V = {}; _14b.K = {}; _14b.uni = true; try { _14b.uni = !!_14e.properties[3].getValue(); } catch (_14m) {}
for (_14c = 0; _14c < 3; _14c++) { _14d = [0, 1, 4][_14c]; _14f = _14e.properties[_14d]; if (_14f.isTimeVarying()) { var _14h = _14f.getKeys(), _14i = []; for (var _14j = 0; _14h && _14j < _14h.length; _14j++) { var _14k = _14f.getValueAtKey(_14h[_14j]); _14i.push([String(_14h[_14j].ticks), typeof _14k === "number" ? _14k : [_14k[0], _14k[1]]]); } _14b.K[_14d] = _14i; } else { var _14l = _14f.getValue(); _14b.V[_14d] = typeof _14l === "number" ? _14l : [_14l[0], _14l[1]]; } }
_14b.dans = Number(_149.start.ticks) <= _147 && Number(_149.end.ticks) > _147; delete _14b.P; _142.push(_14b);
}
for (_143 = 0; _143 < _141.videoTracks.numTracks; _143++) for (_144 = 0; _144 < _141.videoTracks[_143].clips.numItems && _142.length < 60; _144++) { _145 = _141.videoTracks[_143].clips[_144]; if (_145.isSelected() && !cbNous(_145)) { _146++; _148(_145, _143); } }
for (_143 = _141.videoTracks.numTracks - 1; _143 >= 0 && !_146 && !_142.length; _143--) if (!_141.videoTracks[_143].isMuted()) for (_144 = 0; _144 < _141.videoTracks[_143].clips.numItems; _144++) { _145 = _141.videoTracks[_143].clips[_144]; if (Number(_145.start.ticks) <= _147 && Number(_145.end.ticks) > _147 && !cbNous(_145) && !rtOff(_145)) { _148(_145, _143); break; } }
return rtJson({ id: _141.sequenceID, im: Number(_141.timebase), L: _142 });
} catch (_14n) { return rtJson({ err: _14n.toString() + " (ligne " + _14n.line + ")" }); }
}
function cbmPose(_14o) {
var _14p = null;
try {
var _14q = app.project.activeSequence; if (!_14q || _14q.sequenceID !== _14o.id) return "ERR:La séquence a changé."; var _14r = _14q.videoTracks[_14o.p].clips, _14s = null, _14t, _14u, _14v; for (_14t = 0; _14t < _14r.numItems; _14t++) if (String(_14r[_14t].start.ticks) === String(_14o.s)) _14s = _14r[_14t];
var _14w = _14s && _14s.components[_14o.c]; if (!_14w || _14w.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14p = _14w.properties[_14o.i];
if (_14p.isTimeVarying()) _14p.setTimeVarying(false); if (!_14o.K) { _14p.setValue(_14o.base, true); return "OK:[]"; }
_14p.setValue(_14o.base, false); _14p.setTimeVarying(true); var _14x = {}, _14y = Number(_14q.timebase) / 8, _14z, _150 = [], _151;
for (_14u = 0; _14u < _14o.K.length; _14u++) { var _152 = new Time(); _152.ticks = String(_14o.K[_14u][0]); _14p.addKey(_152); _14p.setValueAtKey(_152, _14o.K[_14u][1], false); }
_14z = _14p.getKeys(); for (_14t = _14z.length - 1; _14t >= 0; _14t--) { _151 = false; for (_14u = 0; _14u < _14o.K.length && !_151; _14u++) _151 = Math.abs(Number(_14z[_14t].ticks) - Number(_14o.K[_14u][0])) < _14y; if (!_151) _14p.removeKey(_14z[_14t]); }
_14z = _14p.getKeys(); _14p.setValueAtKey(_14z[0], _14p.getValueAtKey(_14z[0]), true); for (_14u = 0; _14u < _14z.length; _14u++) { var _153 = _14p.getValueAtKey(_14z[_14u]); _150.push([String(_14z[_14u].ticks), typeof _153 === "number" ? _153 : [_153[0], _153[1]]]); } return "OK:" + rtJson(_150);
} catch (_154) { try { _14p.setTimeVarying(false); _14p.setValue(_14o.base, true); } catch (_155) {} return "ERR:" + _154.toString() + " (ligne " + _154.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_156) { return _156.name.indexOf(SHU_NOM) === 0 && rtAdj(_156); }
function shuVieux(_157, _158, _159) {
var _15a = [], _15b, _15c, _15d, _15e, _15f, _15g; for (_15b = 0; _15b < _157.videoTracks.numTracks; _15b++) { _15d = _157.videoTracks[_15b].clips; for (_15c = 0; _15c < _15d.numItems; _15c++) { if (!shuEst(_15d[_15c])) continue; _15e = Number(_15d[_15c].start.ticks); _15f = Number(_15d[_15c].end.ticks); _15g = Math.min(_159, _15f) - Math.max(_158, _15e); if (_15g > (_15f - _15e) / 2) _15a.push({ c: _15d[_15c], p: _15b }); } } return _15a;
}
function shuPose(_15h) {
var _15i = null, _15j = 0;
try {
var _15k = app.project.activeSequence, _15l, _15m, _15n; if (!_15k || _15k.sequenceID !== _15h.id) return "ERR:La séquence a changé."; var _15o = Number(_15k.timebase), _15p = rtModele(_15k); if (!_15p) return "ERR:Calque modèle absent.";
var _15q = _15h.F.length ? coEffet(["Echo", "Écho"]) : 1, _15r = _15h.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15q || !_15r) return "ERR:Effet absent de ce Premiere : " + (_15q ? "Postérisation temporelle" : "Echo"); if (!_15h.F.length && !_15h.ips) return "ERR:Monte la traînée ou la saccade.";
for (_15l = 0; _15l < _15h.L.length; _15l++) if (!coPlan(_15h.L[_15l][0], _15h.L[_15l][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15l = 0; _15l < _15h.L.length; _15l++) {
var _15s = coPlan(_15h.L[_15l][0], _15h.L[_15l][1]), _15t = Number(_15s.start.ticks), _15u = Number(_15s.end.ticks), _15v = shuVieux(_15k, _15t, _15u), _15w = -1; _15i = null;
for (_15m = 0; _15m < _15v.length; _15m++) { if (_15k.videoTracks[_15v[_15m].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _15v[_15m].c.remove(false, false); }
for (_15n = _15h.L[_15l][0] + 1; _15n < _15k.videoTracks.numTracks && _15w < 0; _15n++) { var _15x = _15k.videoTracks[_15n], _15y = !_15x.isLocked() && !_15x.isMuted(); for (_15m = 0; _15y && _15m < _15x.clips.numItems; _15m++) if (Number(_15x.clips[_15m].start.ticks) < _15u - _15o / 2 && Number(_15x.clips[_15m].end.ticks) > _15t + _15o / 2) _15y = false; if (_15y) _15w = _15n; }
if (_15w < 0) { var _15z = _15k.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _15z, 0); if (_15k.videoTracks.numTracks <= _15z) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15w = _15z; }
_15p.setInPoint(0, 4); _15p.setOutPoint((_15u - _15t) / RT_TICKS, 4); var _160 = _15k.videoTracks[_15w]; _160.overwriteClip(_15p, rtT(_15t));
for (_15m = 0; _15m < _160.clips.numItems; _15m++) if (Math.abs(Number(_160.clips[_15m].start.ticks) - _15t) < _15o / 2) _15i = _160.clips[_15m]; if (!_15i) return "ERR:Calque non posé.";
if (Math.abs(Number(_15i.end.ticks) - _15u) > _15o / 2) _15i.end = rtT(_15u); _15i.name = SHU_NOM;
for (var _161 = 0, _162 = _15h.pas || 1, _163 = Math.round((_15u - _15t) / _15o), _164 = Number(_15i.inPoint.ticks); _161 < _15h.F.length; _162 *= _15h.F[_161], _161++) {
var _165 = coPoseFx(_15i, _15w, _15q), _166 = _165 && _165.properties, _167, _168, _169, _16a; if (!_165 || _165.matchName !== "AE.ADBE Echo") { _15i.remove(false, false); return "ERR:Effet Echo non posé."; }
_166[0].setValue(_162 * _15o / RT_TICKS, false); _166[3].setValue(1, false); _166[4].setValue(6, false); _166[1].setTimeVarying(true); _166[2].setTimeVarying(true);
for (_167 = _15h.F[_161] - 1; _167 >= 0; _167--) { _169 = [_167 === _15h.F[_161] - 1 ? 0 : Math.max(0, _163 - (_167 + 1) * _162), _163 - 1 - _167 * _162]; if (_169[1] < 0) continue; for (_168 = 0; _168 < 2; _168++) { if (_168 && _169[1] <= _169[0]) continue; _16a = new Time(); _16a.ticks = String(Math.round(_164 + _169[_168] * _15o)); _166[1].addKey(_16a); _166[1].setValueAtKey(_16a, _167, false); _166[2].addKey(_16a); _166[2].setValueAtKey(_16a, _167 ? 1 / (_167 + 1) + 0.002 : 1, false); } }
}
if (_15h.ips) { var _16b = coPoseFx(_15i, _15w, _15r); if (!_16b || _16b.matchName !== "AE.ADBE Posterize Time") { _15i.remove(false, false); return "ERR:Effet de saccade non posé."; } _16b.properties[0].setValue(_15h.ips, true); }
_15j++; _15i = null;
}
return "OK:" + _15j;
} catch (_16c) { try { if (_15i) _15i.remove(false, false); } catch (_16d) {} return "ERR:" + _16c.toString() + " (ligne " + _16c.line + ")"; }
}
function shuEnleve() {
try {
var _16e = app.project.activeSequence, _16f = 0, _16g, _16h, _16i, _16j, _16k = [], _16l, _16m; if (!_16e) return "ERR:Ouvre une séquence d'abord."; _16m = Number(_16e.getPlayerPosition().ticks);
for (_16g = 0; _16g < _16e.videoTracks.numTracks; _16g++) { _16j = _16e.videoTracks[_16g].clips; for (_16h = 0; _16h < _16j.numItems; _16h++) if (_16j[_16h].isSelected()) { if (shuEst(_16j[_16h])) _16k.push(_16j[_16h]); else if (coFilme(_16j[_16h])) { _16l = shuVieux(_16e, Number(_16j[_16h].start.ticks), Number(_16j[_16h].end.ticks)); for (_16i = 0; _16i < _16l.length; _16i++) _16k.push(_16l[_16i].c); } } }
if (!_16k.length) for (_16g = _16e.videoTracks.numTracks - 1; _16g >= 0 && !_16k.length; _16g--) { _16j = _16e.videoTracks[_16g].clips; for (_16h = 0; _16h < _16j.numItems; _16h++) if (shuEst(_16j[_16h]) && Number(_16j[_16h].start.ticks) <= _16m && Number(_16j[_16h].end.ticks) > _16m) _16k.push(_16j[_16h]); }
for (_16h = 0; _16h < _16k.length; _16h++) try { _16k[_16h].remove(false, false); _16f++; } catch (_16n) {} return "OK:" + _16f;
} catch (_16o) { return "ERR:" + _16o.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16p) { return _16p.name.indexOf(D3_NOM) === 0 || _16p.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16q) {
var _16r = Number(_16q.getPlayerPosition().ticks), _16s, _16t, _16u, _16v = null, _16w = null, _16x = rtParNom(_16q, [D3_NOM, D3_FOND]), _16y; if (!_16x.length) return null;
function _16z(_174) { return _174.nom.indexOf(D3_NOM) === 0; }
for (_16u = 0; _16u < 2 && !_16v; _16u++) for (_16s = 0; _16s < _16x.length; _16s++) { _16t = _16x[_16s].c; if (_16z(_16x[_16s]) && (_16u ? Number(_16t.start.ticks) <= _16r && Number(_16t.end.ticks) > _16r : _16t.isSelected())) { _16v = _16x[_16s]; break; } }
for (_16s = 0, _16u = null; _16s < _16x.length && !_16u; _16s++) if (!_16z(_16x[_16s]) && _16x[_16s].c.isSelected()) _16u = _16x[_16s].c;
if (_16u && !(_16v && _16v.c.isSelected())) for (_16s = 0, _16y = null; _16s < _16x.length; _16s++) if (_16z(_16x[_16s]) && String(_16x[_16s].c.start.ticks) === String(_16u.start.ticks) && (!_16y || _16y.p === _16x[_16s].p)) _16v = _16y = _16x[_16s];
if (!_16v) return null;
var _170 = [_16v.c], _171 = /\((\d+)\/(\d+)\)$/.exec(_16v.c.name), _172 = true, _173;
while (_171 && _172) { _172 = false; for (_16s = 0; _16s < _16x.length; _16s++) { if (_16x[_16s].p !== _16v.p || !_16z(_16x[_16s])) continue; _16t = _16x[_16s].c; _173 = /\((\d+)\/(\d+)\)$/.exec(_16x[_16s].nom); if (!_173 || _173[2] !== _171[2]) continue; if (String(_16t.end.ticks) === String(_170[0].start.ticks) && Number(_173[1]) === Number(/\((\d+)\//.exec(_170[0].name)[1]) - 1) { _170.unshift(_16t); _172 = true; } else if (String(_16t.start.ticks) === String(_170[_170.length - 1].end.ticks) && Number(_173[1]) === Number(/\((\d+)\//.exec(_170[_170.length - 1].name)[1]) + 1) { _170.push(_16t); _172 = true; } } }
for (_16s = 0; _16s < _16x.length && !_16w; _16s++) if (_16x[_16s].p < _16v.p && !_16z(_16x[_16s]) && String(_16x[_16s].c.start.ticks) === String(_170[0].start.ticks)) _16w = _16x[_16s];
return { o: { c: _170[0], p: _16v.p }, f: _16w, S: _170 };
}
function d3Info() {
try {
var _175 = app.project.activeSequence; if (!_175) return rtJson({ err: "Ouvre une séquence d'abord." }); var _176 = "", _177 = d3Sous(_175); try { _176 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_178) {}
return rtJson({ id: _175.sequenceID, w: Number(_175.frameSizeHorizontal), h: Number(_175.frameSizeVertical), fps: RT_TICKS / Number(_175.timebase), dossier: _176, sur: _177 ? _177.o.c.name : "", vs: _177 ? String(_177.o.c.start.ticks) : "", pos: String(_175.getPlayerPosition().ticks), modele: !!rtModele(_175) });
} catch (_179) { return rtJson({ err: _179.toString() + " (ligne " + _179.line + ")" }); }
}
function d3Suit(_17a) {
try {
var _17b = app.project.activeSequence, _17c, _17d = null, _17e, _17f; if (!_17b) return "NON"; try { _17c = _17b.getSelection(); if (_17c && _17c.length) _17d = _17c[0]; } catch (_17g) {}
_17e = _17b.sequenceID + "|" + _17b.getPlayerPosition().ticks + "|" + (_17d ? _17d.nodeId + "|" + _17d.start.ticks + "|" + _17c.length : ""); if (_17e === _17a) return "=";
_17f = d3Sous(_17b); return rtJson({ cle: _17e, seq: _17b.sequenceID, pos: _17b.getPlayerPosition().seconds, im: Number(_17b.timebase) / RT_TICKS, sur: _17f ? { id: String(_17f.S[0].nodeId), nom: _17f.S[0].name, t0: _17f.S[0].start.seconds, choisi: !!(_17d && d3Est(_17d)) } : null });
} catch (_17h) { return "NON"; }
}
function d3Audio(_17i, _17j) {
try {
var _17k = app.project.activeSequence, _17l = [], _17m = {}, _17n, _17o, _17p, _17q, _17r, _17s; for (_17n = 0; _17n < _17k.audioTracks.numTracks; _17n++) { if (_17k.audioTracks[_17n].isMuted()) continue;
for (_17o = 0; _17o < _17k.audioTracks[_17n].clips.numItems; _17o++) { _17p = _17k.audioTracks[_17n].clips[_17o]; if (_17p.start.seconds >= _17j || _17p.end.seconds <= _17i || rtOff(_17p)) continue; _17q = ""; try { _17q = rtChemin(_17p.projectItem.getMediaPath()); } catch (_17t) {} if (!_17q) continue; _17r = _17q + "|" + _17p.start.ticks; if (_17m[_17r]) continue; _17m[_17r] = 1; _17s = 1; try { _17s = Number(_17p.getSpeed()) || 1; } catch (_17u) {} _17l.push({ f: _17q, a: _17p.start.seconds, b: _17p.end.seconds, e: _17p.inPoint.seconds * _17s, v: _17s }); } }
return rtJson({ L: _17l });
} catch (_17v) { return "ERR:" + _17v.toString(); }
}
function d3Retire(_17w) { for (var _17x = _17w.S.length - 1; _17x >= 0; _17x--) _17w.S[_17x].remove(false, false); if (_17w.f) _17w.f.c.remove(false, false); }
function d3Item(_17y) {
var _17z = app.project.rootItem, _180 = null, _181, _182 = new File(_17y).fsName; for (_181 = 0; _181 < _17z.children.numItems; _181++) if (_17z.children[_181].name === "RED 3D" && _17z.children[_181].type === 2) _180 = _17z.children[_181];
if (!_180) _180 = _17z.createBin("RED 3D");
function _183() { for (var _185 = _180.children.numItems - 1; _185 >= 0; _185--) try { if (rtMeme(_180.children[_185].getMediaPath(), _182)) return _180.children[_185]; } catch (_186) {} return null; }
var _184 = _183(); if (_184) return _184; if (!new File(_17y).exists) return null; app.project.importFiles([_182], true, _180, false); return _183();
}
function d3Vue(_187) {
var _188 = app.project.activeSequence, _189 = null, _18a = "OK"; if (!_188) return "ERR:Ouvre une séquence d'abord.";
try {
var _18b = Number(_188.timebase), _18c = Number(_188.getPlayerPosition().ticks), _18d, _18e, _18f = [], _18g, _18h, _18i, _18j, _18k = rtParNom(_188, [D3_NOM, D3_FOND]);
for (_18d = _18k.length - 1; _18d >= 0; _18d--) { _18e = _18k[_18d].c; if (!rtOff(_18e)) _18f.push([Number(_18e.start.ticks), Number(_18e.end.ticks)]); }
function _18l(_18m) { for (var _18n = 0; _18n < _18f.length; _18n++) if (_18f[_18n][0] <= _18m && _18f[_18n][1] > _18m) return _18f[_18n]; return null; }
for (_18h = 0; _18h < 2; _18h++) { _18g = _18c; _18i = 0; while ((_18j = _18l(_18g)) && _18i++ < 200) _18g = _18h ? _18j[1] : _18j[0] - _18b; if (_18g >= 0 && _18g < Number(_188.end) && !_18l(_18g)) break; _18g = _18c; }
app.enableQE(); if (_18g !== _18c) { _189 = _188.getPlayerPosition().ticks; _188.setPlayerPosition(String(_18g)); }
lumPhoto(_187);
} catch (_18o) { _18a = "ERR:" + _18o.toString(); }
if (_189 !== null) _188.setPlayerPosition(_189);
return _18a;
}
function d3Pistes(_18p, _18q, _18r, _18s) {
var _18t = Number(_18p.timebase), _18u = -1, _18v = [], _18w, _18x, _18y;
for (_18w = 0; _18w < _18p.videoTracks.numTracks; _18w++) for (_18x = 0; _18x < _18p.videoTracks[_18w].clips.numItems; _18x++) { _18y = _18p.videoTracks[_18w].clips[_18x]; if (Number(_18y.start.ticks) < _18r - _18t / 2 && Number(_18y.end.ticks) > _18q + _18t / 2) _18u = _18w; }
for (_18w = _18u + 1; _18w < _18p.videoTracks.numTracks && _18v.length < _18s; _18w++) if (!_18p.videoTracks[_18w].isLocked() && !_18p.videoTracks[_18w].isMuted()) _18v.push(_18w);
while (_18v.length < _18s) { app.enableQE(); var _18z = _18p.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _18z, 0); if (_18p.videoTracks.numTracks <= _18z) return null; _18v.push(_18z); }
return _18v;
}
function d3Scene(_190) {
var _191 = null, _192;
try {
var _193 = app.project.activeSequence, _194, _195; if (!_193 || _193.sequenceID !== _190.id) return "ERR:La séquence a changé."; var _196 = d3Item(_190.fo); if (!_196) return "ERR:Fichier de la scène introuvable.";
var _197 = Number(_193.timebase), _198 = Math.round(Number(_193.getPlayerPosition().ticks) / _197) - _190.avance, _199 = _198 * _197, _19a, _19b, _19c, _19d, _19e;
if (_190.remplace) { _195 = d3Sous(_193); if (!_195) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _199 = Number(_195.o.c.start.ticks); }
else if (_198 < 0) return "ERR:Il manque " + (-_198) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_195) d3Retire(_195);
_19a = _199 + _190.n * _197; _19b = d3Pistes(_193, _199, _19a, 1); if (!_19b) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19c = _193.videoTracks[_19b[0]];
_196.setInPoint(0, 4); _196.setOutPoint((_190.n * _197 - _197 / 4) / RT_TICKS, 4); _19c.overwriteClip(_196, rtT(_199)); for (_192 = 0; _192 < _19c.clips.numItems; _192++) if (Math.abs(Number(_19c.clips[_192].start.ticks) - _199) < _197 / 2) _191 = _19c.clips[_192];
if (!_191) return "ERR:Scène non posée."; _191.end = rtT(_19a); if (Math.abs(Number(_191.end.ticks) - _19a) > _197) throw new Error("Longueur refusée par Premiere."); _191.name = D3_NOM + _190.nom;
if (_190.fondu > 0) { _19d = _191.components[0].properties[0]; _19d.setTimeVarying(true); for (_192 = 0; _192 < 2; _192++) { _19e = new Time(); _19e.ticks = String(Math.round(Number(_191.inPoint.ticks) + (_192 ? _190.n - 1 : Math.max(0, _190.n - 1 - _190.fondu)) * _197)); _19d.addKey(_19e); _19d.setValueAtKey(_19e, _192 ? 0 : 100, false); } }
try { var _19f = _193.getSelection(); for (_194 = 0; _19f && _194 < _19f.length; _194++) _19f[_194].setSelected(false, false); } catch (_19g) {} _191.components[1].properties[1].setValue(_190.ech, true);
return "OK:" + _19b[0];
} catch (_19h) { if (_191) try { _191.remove(false, false); } catch (_19i) {} return "ERR:" + _19h.toString() + " (ligne " + _19h.line + ")"; }
}
function d3Pose(_19j) {
var _19k = [];
try {
var _19l = app.project.activeSequence, _19m, _19n, _19o; if (!_19l || _19l.sequenceID !== _19j.id) return "ERR:La séquence a changé.";
var _19p, _19q, _19r = _19j.ff ? d3Item(_19j.ff) : (_19j.deco ? rtModele(_19l) : null); for (_19m = 0; _19m < _19j.L.length; _19m++) if (!(_19j.L[_19m].it = d3Item(_19j.L[_19m].fo))) return "ERR:Fichier de l'objet introuvable : " + _19j.L[_19m].nom; if (_19j.ff && !_19r) return "ERR:Fichier du fond introuvable."; if (_19j.deco && !_19r) return "ERR:Calque modèle absent."; if (_19j.deco) rtRepere(_19r);
var _19s = Number(_19l.timebase), _19t = RT_TICKS, _19u = Math.round(Number(_19j.pos || _19l.getPlayerPosition().ticks) / _19s) * _19s, _19v = _19j.n, _19w = null, _19x = [], _19y = [];
if (_19j.remplace) { var _19z = d3Sous(_19l); if (!_19z) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19j.vs && String(_19z.o.c.start.ticks) !== _19j.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19u = Number(_19z.o.c.start.ticks); try { _19w = _19z.o.c.components[1].properties[0].isTimeVarying() ? null : _19z.o.c.components[1].properties[0].getValue(); } catch (_1ak) {} d3Retire(_19z); }
var _1a0 = _19u + _19v * _19s;
var _1a1 = _19r ? 2 : 1; _19x = d3Pistes(_19l, _19u, _1a0, _1a1); if (!_19x) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1a2(_1al, _1am, _1an, _1ao, _1ap, _1aq) {
var _1ar = _19u + _1ap * _19s, _1as; _1as = _1ar + _1aq * _19s;
_1al.setInPoint(_1ao, 4); _1al.setOutPoint(_1ao + (_1aq * _19s - _19s / 4) / _19t, 4); var _1at = _19l.videoTracks[_1am], _1au = null, _1av; _1at.overwriteClip(_1al, rtT(_1ar)); for (_1av = 0; _1av < _1at.clips.numItems; _1av++) if (Math.abs(Number(_1at.clips[_1av].start.ticks) - _1ar) < _19s / 2) _1au = _1at.clips[_1av];
if (!_1au) throw new Error("Objet non posé."); _19k.push(_1au); _1au.end = rtT(_1as); if (Math.abs(Number(_1au.end.ticks) - _1as) > _19s) throw new Error("Longueur refusée par Premiere."); _1au.name = _1an; return _1au;
}
function _1a3(_1aw, _1ax, _1ay) { var _1az = coEffet(RT_FX[_1ay][1]), _1b0 = _1az ? coPoseFx(_1aw, _1ax, _1az) : null; if (!_1b0 || _1b0.matchName !== RT_FX[_1ay][0]) { _19y.push(RT_FX[_1ay][1][0]); return null; } return _1b0; }
function _1a4(_1b1) { for (var _1b2 = 1; _1b2 < _19q.length; _1b2++) if (Math.abs(_19q[_1b2][_1b1] - _19q[0][_1b1]) > 1e-3) return true; return false; }
function _1a5(_1b3, _1b4, _1b5, _1b6) {
var _1b7 = Number(_1b4.inPoint.ticks), _1b8, _1b9, _1ba = false; for (_1b8 = 0; _1b8 < _1b5.length; _1b8++) if (_1a4(_1b5[_1b8])) _1ba = true; if (!_1ba) { _1b3.setValue(_1b6(_19q[0]), false); return; }
_1b3.setTimeVarying(true); for (_1b8 = 0; _1b8 < _19q.length; _1b8++) { _1b9 = new Time(); _1b9.ticks = String(Math.round(_1b7 + _19q[_1b8][0] * _19s)); _1b3.addKey(_1b9); _1b3.setValueAtKey(_1b9, _1b6(_19q[_1b8]), false); }
}
function _1a6(_1bb, _1bc) { if (!_1a4(6) && !(_19q[0][6] > 0)) return; var _1bd = _1a3(_1bb, _1bc, "teinte"); if (!_1bd) return; _1bd.properties[0].setColorValue(255, 255, 255, 255, false); _1bd.properties[1].setColorValue(255, 255, 255, 255, false); _1a5(_1bd.properties[2], _1bb, [6], function (_1be) { return _1be[6]; }); }
if (_19j.deco) {
var _1a7 = _1a2(_19r, _19x[0], D3_FOND, RT_REPERE, 0, _19v), _1a8;
function _1a9(_1bf, _1bg) { var _1bh = Number(_1a7.inPoint.ticks), _1bi = _19j.deco.K, _1bj, _1bk; if (_19v < 3) { _1bf.setValue(_1bg(1), false); return; } _1bf.setTimeVarying(true); for (_1bj = 0; _1bj < _1bi.length; _1bj++) { if (_1bj && _1bj < _1bi.length - 1 && _1bi[_1bj - 1] === _1bi[_1bj] && _1bi[_1bj + 1] === _1bi[_1bj]) continue; _1bk = new Time(); _1bk.ticks = String(Math.round(_1bh + _1bj * _19s)); _1bf.addKey(_1bk); _1bf.setValueAtKey(_1bk, _1bg(_1bi[_1bj]), false); } }
if (_19j.deco.sombre > 0 && (_1a8 = _1a3(_1a7, _19x[0], "niveaux"))) { _1a9(_1a8.properties[2], function (_1bl) { return 16 * _1bl * _19j.deco.sombre; }); _1a9(_1a8.properties[3], function (_1bm) { return 255 - 239 * _1bm * _19j.deco.sombre; }); }
if (_19j.deco.flou > 0 && (_1a8 = _1a3(_1a7, _19x[0], "flou"))) { _1a8.properties[2].setValue(true, false); _1a9(_1a8.properties[0], function (_1bn) { return _1bn * _19j.deco.flou; }); }
} else if (_19r) { _19q = _19j.K; var _1aa = _1a2(_19r, _19x[0], D3_FOND, 0, 0, _19v), _1ab = _1aa.components[1].properties[1], _1ac = Number(_1aa.inPoint.ticks), _1ad, _1ae; _1a6(_1aa, _19x[0]); if (_19v < 3) _1ab.setValue(_19j.echF * 1.04, false); else { _1ab.setTimeVarying(true); for (_1ad = 0; _1ad < 2; _1ad++) { _1ae = new Time(); _1ae.ticks = String(Math.round(_1ac + _1ad * (_19v - 1) * _19s)); _1ab.addKey(_1ae); _1ab.setValueAtKey(_1ae, _19j.echF * (1.04 + _1ad * 0.04 * _19v * _19s / _19t), false); } } }
var _1af = _19x[_1a1 - 1], _1ag, _1ah;
for (_19p = 0; _19p < _19j.L.length; _19p++) {
_19q = _19j.L[_19p].K; _1ag = _1a2(_19j.L[_19p].it, _1af, D3_NOM + _19j.L[_19p].nom, _19j.deb || 0, _19j.L[_19p].d, _19j.L[_19p].n); _1ag.components[1].properties[1].setValue(_19j.ech, false); if (_19w) try { _1ag.components[1].properties[0].setValue(_19w, false); } catch (_1bo) {}
if (_19j.plein) { if (_1ah = _1a3(_1ag, _1af, "teinte")) { _1ah.properties[0].setColorValue(255, _19j.plein[0], _19j.plein[1], _19j.plein[2], false); _1ah.properties[1].setColorValue(255, _19j.plein[0], _19j.plein[1], _19j.plein[2], false); _1ah.properties[2].setValue(100, false); } }
else if (_19j.reflet > 0 && (_1ah = _1a3(_1ag, _1af, "teinte"))) { _1ah.properties[0].setColorValue(255, 0, 0, 0, false); _1ah.properties[1].setColorValue(255, _19j.coul[0], _19j.coul[1], _19j.coul[2], false); _1ah.properties[2].setValue(_19j.reflet, false); }
_1a6(_1ag, _1af);
if (_1a4(7) && (_1ah = _1a3(_1ag, _1af, "flou"))) _1a5(_1ah.properties[0], _1ag, [7], function (_1bp) { return _1bp[7]; });
if (_19j.ombre > 0 && (_1ah = _1a3(_1ag, _1af, "ombre"))) { _1ah.properties[0].setColorValue(255, 0, 0, 0, false); _1ah.properties[1].setValue(_19j.ombre * 2.55, false); _1ah.properties[2].setValue(180 - (_19j.miroir ? -1 : 1) * (_19j.angle || 0), false); _1ah.properties[3].setValue(28, false); _1ah.properties[4].setValue(60, false); }
if ((_1a4(1) || _1a4(2) || _1a4(3) || _1a4(4) || _1a4(8) || Math.abs(_19q[0][8] - 1) > 0.001 || Math.abs(_19q[0][3] - 100) > 0.01 || Math.abs(_19q[0][4]) > 0.01 || _19q[0][1] || _19q[0][2] || _19j.miroir) && (_1ah = _1a3(_1ag, _1af, "transfo"))) {
_1ah.properties[0].setValue([0.5, 0.5], false); _1ah.properties[2].setValue(false, false); _1ah.properties[9].setValue(false, false); _1ah.properties[10].setValue(200, false);
_1a5(_1ah.properties[1], _1ag, [1, 2], function (_1bq) { return [0.5 + _1bq[1], 0.5 + _1bq[2]]; }); _1a5(_1ah.properties[3], _1ag, [3], function (_1br) { return Math.max(0.01, _1br[3]); }); _1a5(_1ah.properties[4], _1ag, [3, 8], function (_1bs) { var _1bt = _1bs[3] * _1bs[8] * (_19j.miroir ? -1 : 1); return Math.abs(_1bt) < 0.01 ? 0.01 : _1bt; }); _1a5(_1ah.properties[7], _1ag, [4], function (_1bu) { return _1bu[4]; });
}
if (_1a4(5)) _1a5(_1ag.components[0].properties[0], _1ag, [5], function (_1bv) { return _1bv[5]; });
}
try { var _1ai = _19l.getSelection(); for (_19m = 0; _1ai && _19m < _1ai.length; _19m++) _1ai[_19m].setSelected(false, false); } catch (_1bw) {} _1ag.components[1].properties[1].setValue(_19j.ech, true);
for (_19m = _19y.length - 1; _19m > 0; _19m--) for (_19n = 0; _19n < _19m; _19n++) if (_19y[_19n] === _19y[_19m]) { _19y.splice(_19m, 1); break; } return "OK:" + _1af + "/" + _19y.join(", ");
} catch (_1bx) { for (var _1aj = 0; _1aj < _19k.length; _1aj++) try { _19k[_1aj].remove(false, false); } catch (_1by) {} return "ERR:" + _1bx.toString() + " (ligne " + _1bx.line + ")"; }
}
function d3Enleve() {
try { var _1bz = app.project.activeSequence; if (!_1bz) return "ERR:Ouvre une séquence d'abord."; var _1c0 = d3Sous(_1bz); if (!_1c0) return "OK:0"; d3Retire(_1c0); return "OK:" + _1c0.S.length; } catch (_1c1) { return "ERR:" + _1c1.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1c2) { return _1c2.name.indexOf(PO_NOM) === 0 || _1c2.name.indexOf(PO_OVE) === 0 || _1c2.name.indexOf(PO_REG) === 0 || _1c2.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c3) {
var _1c4 = Number(_1c3.getPlayerPosition().ticks), _1c5 = null, _1c6, _1c7, _1c8, _1c9, _1ca = true, _1cb = rtParNom(_1c3, [PO_NOM, PO_OVE]);
for (_1c6 = 0; _1c6 < 2 && !_1c5; _1c6++) for (_1c7 = 0; _1c7 < _1cb.length; _1c7++) { _1c8 = _1cb[_1c7].c; if (_1c6 ? Number(_1c8.start.ticks) <= _1c4 && Number(_1c8.end.ticks) > _1c4 : _1c8.isSelected()) { _1c5 = _1cb[_1c7]; break; } }
if (!_1c5) return null; _1c9 = [_1c5.c];
while (_1ca) { _1ca = false; for (_1c7 = 0; _1c7 < _1cb.length; _1c7++) { _1c8 = _1cb[_1c7].c; if (_1cb[_1c7].p !== _1c5.p || _1cb[_1c7].nom !== _1c5.nom || _1c8.projectItem.nodeId !== _1c5.c.projectItem.nodeId) continue; if (String(_1c8.end.ticks) === String(_1c9[0].start.ticks)) { _1c9.unshift(_1c8); _1ca = true; } else if (String(_1c8.start.ticks) === String(_1c9[_1c9.length - 1].end.ticks)) { _1c9.push(_1c8); _1ca = true; } } }
return { S: _1c9, p: _1c5.p, R: poRegardDe(_1c3, _1c9, _1c5.p) };
}
function poRegardDe(_1cc, _1cd, _1ce) {
if (_1cd[0].name.indexOf(PO_OVE) !== 0) return null; var _1cf = PO_REG + _1cd[0].name.slice(PO_OVE.length), _1cg = Number(_1cd[0].start.ticks), _1ch = Number(_1cd[_1cd.length - 1].end.ticks), _1ci = rtParNom(_1cc, [_1cf]), _1cj, _1ck, _1cl, _1cm, _1cn = null;
for (_1cj = 0; _1cj < _1ci.length; _1cj++) { _1ck = _1ci[_1cj].c; if (_1ci[_1cj].p >= _1ce || _1ck.name !== _1cf || !rtAdj(_1ck)) continue; _1cl = Number(_1ck.start.ticks); _1cm = Number(_1ck.end.ticks); if (Math.min(_1ch, _1cm) - Math.max(_1cg, _1cl) > (_1cm - _1cl) / 2 && (!_1cn || _1ci[_1cj].p > _1cn.p)) _1cn = _1ci[_1cj]; }
return _1cn;
}
function poTemps(_1co, _1cp) {
var _1cq = {}, _1cr = null, _1cs, _1ct, _1cu, _1cv, _1cw, _1cx, _1cy; _1cp /= RT_TICKS;
for (_1ct = 0; _1ct < _1co.audioTracks.numTracks; _1ct++) for (_1cu = 0; _1cu < _1co.audioTracks[_1ct].clips.numItems; _1cu++) { _1cv = _1co.audioTracks[_1ct].clips[_1cu]; _1cw = ""; try { _1cw = String(_1cv.projectItem.getMediaPath()); } catch (_1cz) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1cw) || _1cv.name.indexOf(SFX_NOM) === 0 || rtOff(_1cv)) continue; if (!_1cq[_1cw]) _1cq[_1cw] = { d: 0, L: [] }; _1cq[_1cw].d += _1cv.end.seconds - _1cv.start.seconds; _1cq[_1cw].L.push(_1cv); }
for (_1cs in _1cq) if (_1cq.hasOwnProperty(_1cs) && _1cq[_1cs].d >= 8 && (!_1cr || _1cq[_1cs].d > _1cr.d)) _1cr = _1cq[_1cs]; if (!_1cr) return _1cp;
for (_1ct = 0; _1ct < _1cr.L.length; _1ct++) { _1cv = _1cr.L[_1ct]; _1cy = _1cv.start.seconds <= _1cp + .001 ? _1cp - _1cv.start.seconds : 1e6 + _1cv.start.seconds - _1cp; if (!_1cx || (_1cv.end.seconds > _1cp ? _1cy : _1cy + 1e5) < _1cx.d) _1cx = { d: _1cv.end.seconds > _1cp ? _1cy : _1cy + 1e5, c: _1cv }; }
return Math.max(0, _1cx.c.inPoint.seconds + _1cp - _1cx.c.start.seconds);
}
function poRegard(_1d0, _1d1, _1d2, _1d3, _1d4) {
var _1d5 = rtModele(_1d0), _1d6 = Number(_1d0.timebase), _1d7 = _1d0.videoTracks[_1d2], _1d8 = null, _1d9, _1da, _1db, _1dc, _1dd, _1de, _1df; if (!_1d5) throw new Error("Calque modèle absent.");
for (_1d9 = 0; _1d9 < _1d1.fx.length; _1d9++) if (!coEffet(_1d1.fx[_1d9].noms)) throw new Error("Effet absent de ce Premiere : " + _1d1.fx[_1d9].noms[0]);
_1d5.setInPoint(0, 4); _1d5.setOutPoint((_1d4 - _1d3) / RT_TICKS, 4); _1d7.overwriteClip(_1d5, rtT(_1d3)); for (_1d9 = 0; _1d9 < _1d7.clips.numItems; _1d9++) if (Math.abs(Number(_1d7.clips[_1d9].start.ticks) - _1d3) < _1d6 / 2) _1d8 = _1d7.clips[_1d9]; if (!_1d8) throw new Error("Calque d'effets non posé.");
try {
_1d8.name = PO_REG + _1d1.nom; if (Math.abs(Number(_1d8.end.ticks) - _1d4) > _1d6 / 2) _1d8.end = rtT(_1d4);
for (_1d9 = 0; _1d9 < _1d1.fx.length; _1d9++) {
_1dd = _1d1.fx[_1d9]; _1db = coPoseFx(_1d8, _1d2, coEffet(_1dd.noms)); if (!_1db || _1db.matchName !== _1dd.m) throw new Error("Effet non posé : " + _1dd.noms[0]);
for (_1da = 0; _1dd.v && _1da < _1dd.v.length; _1da++) _1db.properties[_1dd.v[_1da][0]].setValue(_1dd.v[_1da][1], false);
for (_1da = 0; _1dd.coul && _1da < _1dd.coul.length; _1da++) _1db.properties[_1dd.coul[_1da][0]].setColorValue(255, _1dd.coul[_1da][1], _1dd.coul[_1da][2], _1dd.coul[_1da][3], false);
for (_1da = 0; _1dd.anim && _1da < _1dd.anim.length; _1da++) { _1de = _1db.properties[_1dd.anim[_1da][0]]; _1de.setTimeVarying(true); for (_1dc = 0; _1dc < _1dd.anim[_1da][1].length; _1dc++) { _1df = new Time(); _1df.seconds = _1d8.inPoint.seconds + _1dd.anim[_1da][1][_1dc][0] * _1d6 / RT_TICKS; _1de.addKey(_1df); _1de.setValueAtKey(_1df, _1dd.anim[_1da][1][_1dc][1], false); } }
}
_1d8.components[0].properties[0].setValue(_1d1.op, true);
} catch (_1dg) { _1d8.remove(false, false); throw _1dg; }
return _1d8;
}
function poIci() {
try { var _1dh = app.project.activeSequence, _1di = Number(_1dh.getPlayerPosition().ticks), _1dj = "OK:", _1dk, _1dl, _1dm; for (_1dk = 0; _1dk < _1dh.videoTracks.numTracks; _1dk++) for (_1dl = 0; _1dl < _1dh.videoTracks[_1dk].clips.numItems; _1dl++) { _1dm = _1dh.videoTracks[_1dk].clips[_1dl]; if (Number(_1dm.start.ticks) <= _1di && Number(_1dm.end.ticks) > _1di && !rtOff(_1dm)) { if (lumEst(_1dm)) _1dj += "L"; else if (poEst(_1dm)) _1dj += "P"; } } return _1dj; } catch (_1dn) { return "OK:"; }
}
function poInfo() {
try {
var _1do = app.project.activeSequence, _1dp, _1dq = ""; if (!_1do) return "NON"; _1dp = poSous(_1do); if (!_1dp) return "RIEN"; try { _1dq = new File(_1dp.S[0].projectItem.getMediaPath()).name; } catch (_1dr) {}
return rtJson({ nom: _1dp.S[0].name, f: decodeURIComponent(_1dq), s: String(_1dp.S[0].start.ticks), e: String(_1dp.S[_1dp.S.length - 1].end.ticks), op: Number(_1dp.S[0].components[0].properties[0].getValue()) });
} catch (_1ds) { return "NON"; }
}
function poItem(_1dt, _1du, _1dv) {
var _1dw = app.project.rootItem, _1dx = null, _1dy, _1dz = new File(_1dt).fsName, _1e0, _1e1, _1e2 = _1du ? "RED PARTICULES" : "RED OVERLAYS"; for (_1dy = 0; _1dy < _1dw.children.numItems; _1dy++) if (_1dw.children[_1dy].name === _1e2 && _1dw.children[_1dy].type === 2) _1dx = _1dw.children[_1dy];
if (!_1dx) _1dx = _1dw.createBin(_1e2);
function _1e3() { for (var _1e4 = _1dx.children.numItems - 1; _1e4 >= 0; _1e4--) try { if (rtMeme(_1dx.children[_1e4].getMediaPath(), _1dz)) return _1dx.children[_1e4]; } catch (_1e5) {} return null; }
_1e0 = _1e3(); if (_1e0) return _1e0; if (!new File(_1dt).exists) return null; app.project.importFiles([_1dz], true, _1dx, !!_1du); _1e0 = _1e3(); if (!_1e0) return null;
if (_1du) { _1e1 = _1e0.getFootageInterpretation(); if (Math.abs(_1e1.frameRate - _1dv) > 0.0005) { _1e1.frameRate = _1dv; _1e0.setFootageInterpretation(_1e1); } }
try { _1e0.setScaleToFrameSize(); } catch (_1e6) {}
return _1e0;
}
function poPose(_1e7) {
var _1e8 = [], _1e9, _1ea = "", _1eb = -1;
try {
var _1ec = app.project.activeSequence, _1ed, _1ee, _1ef, _1eg, _1eh, _1ei, _1ej, _1ek, _1el, _1em, _1en, _1eo; if (!_1ec || _1ec.sequenceID !== _1e7.id) return "ERR:La séquence a changé."; _1ee = Number(_1ec.timebase);
_1em = poItem(_1e7.f, _1e7.suite, RT_TICKS / _1ee); if (!_1em) return "ERR:Fichier introuvable."; _1ef = Number(_1e7.s); _1eg = Number(_1e7.e);
if (_1e7.suite) _1ei = _1e7.n; else { try { _1em.clearInPoint(); _1em.clearOutPoint(); } catch (_1er) {} _1ei = Math.floor((_1em.getOutPoint().seconds - _1em.getInPoint().seconds) * RT_TICKS / _1ee + 0.01); } if (!(_1ei > 0)) return "ERR:Durée du fichier illisible.";
if ((_1eg - _1ef) / _1ee / _1ei > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1e7.remplace) { _1ed = poSous(_1ec); if (!_1ed) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1e7.vs && (String(_1ed.S[0].start.ticks) !== _1e7.vs || String(_1ed.S[_1ed.S.length - 1].end.ticks) !== _1e7.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1ej = _1ed.p; _1ek = _1ec.videoTracks[_1ej]; _1eo = _1ek.isLocked() || !!_1e7.regard && !_1ed.R; if (_1ed.R) { _1eb = _1ed.R.p; if (_1ec.videoTracks[_1eb].isLocked()) return "ERR:La piste V" + (_1eb + 1) + " est verrouillée."; } for (_1el = 0; _1el < _1ek.clips.numItems; _1el++) if (Number(_1ek.clips[_1el].start.ticks) < _1eg - _1ee / 2 && Number(_1ek.clips[_1el].end.ticks) > _1ef + _1ee / 2) { for (_1eh = 0, _1e9 = false; _1eh < _1ed.S.length; _1eh++) if (_1ed.S[_1eh].nodeId === _1ek.clips[_1el].nodeId) _1e9 = true; if (!_1e9) _1eo = true; } _1e9 = null;
for (_1el = _1ed.S.length - 1; _1el >= 0; _1el--) _1ed.S[_1el].remove(false, false); if (_1ed.R) _1ed.R.c.remove(false, false); _1ea = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1eo) { _1ej = d3Pistes(_1ec, _1ef, _1eg, _1e7.regard ? 2 : 1); if (!_1ej) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1ea; _1eb = _1ej[0]; _1ej = _1ej[_1ej.length - 1]; } }
else { _1ej = d3Pistes(_1ec, _1ef, _1eg, _1e7.regard ? 2 : 1); if (!_1ej) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1eb = _1ej[0]; _1ej = _1ej[_1ej.length - 1]; }
_1ek = _1ec.videoTracks[_1ej]; try { var _1ep = _1ec.getSelection(); for (_1el = 0; _1ep && _1el < _1ep.length; _1el++) _1ep[_1el].setSelected(false, false); } catch (_1es) {}
if (_1e7.regard) { _1e7.regard.nom = _1e7.nom; _1e7.regard.op = _1e7.op; _1e8.push(poRegard(_1ec, _1e7.regard, _1eb, _1ef, _1eg)); }
var _1eq = _1e7.regard ? Math.round(poTemps(_1ec, _1ef) * RT_TICKS / _1ee) % _1ei : 0;
for (_1eh = _1ef; _1eh < _1eg - _1ee / 2; _1eh = _1en, _1eq = 0) {
_1en = Math.min(_1eg, _1eh + (_1ei - _1eq) * _1ee); _1em.setInPoint((_1eq + (_1eq ? .25 : 0)) * _1ee / RT_TICKS, 4); _1em.setOutPoint((_1eq * _1ee + _1en - _1eh - _1ee / 4) / RT_TICKS, 4); _1ek.overwriteClip(_1em, rtT(_1eh)); _1e9 = null; for (_1el = 0; _1el < _1ek.clips.numItems; _1el++) if (Math.abs(Number(_1ek.clips[_1el].start.ticks) - _1eh) < _1ee / 2) _1e9 = _1ek.clips[_1el];
if (!_1e9) throw new Error("Calque non posé."); _1e8.push(_1e9); _1e9.end = rtT(_1en); if (Math.abs(Number(_1e9.end.ticks) - _1en) > _1ee) throw new Error("Longueur refusée par Premiere.");
_1e9.name = (_1e7.suite ? PO_NOM : PO_OVE) + _1e7.nom; _1e9.components[0].properties[1].setValue(_1e7.fus, false); _1e9.components[0].properties[0].setValue(_1e7.op, false); _1e9.components[1].properties[1].setValue(_1e7.ech, _1en >= _1eg - _1ee / 2);
}
return "OK:" + _1ej + "/" + (_1e8.length - (_1e7.regard ? 1 : 0));
} catch (_1et) { for (_1eo = 0; _1eo < _1e8.length; _1eo++) try { _1e8[_1eo].remove(false, false); } catch (_1eu) {} return "ERR:" + _1et.toString() + " (ligne " + _1et.line + ")." + _1ea; }
}
function poEnleve() { try { var _1ev = app.project.activeSequence, _1ew, _1ex; if (!_1ev) return "ERR:Ouvre une séquence d'abord."; _1ew = poSous(_1ev); if (!_1ew) return "OK:0"; for (_1ex = _1ew.S.length - 1; _1ex >= 0; _1ex--) _1ew.S[_1ex].remove(false, false); if (_1ew.R) _1ew.R.c.remove(false, false); return "OK:1"; } catch (_1ey) { return "ERR:" + _1ey.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1ez, _1f0) {
var _1f1 = rtParNom(_1ez, [PAS_NOM]), _1f2, _1f3 = Number(_1ez.timebase); for (_1f2 = 0; _1f2 < _1f1.length; _1f2++) if (Number(_1f1[_1f2].c.start.ticks) < _1f0 + _1f3 && Number(_1f1[_1f2].c.end.ticks) > _1f0 - _1f3) return _1f1[_1f2]; return null;
}
function pasImages(_1f4, _1f5, _1f6, _1f7, _1f8, _1f9) {
var _1fa = app.project.activeSequence, _1fb = [], _1fc = [], _1fd, _1fe, _1ff, _1fg = "OK", _1fh = null, _1fi;
try {
if (!_1fa || _1fa.sequenceID !== _1f4) return "ERR:La séquence a changé."; _1f5 = Number(_1f5); _1fi = Number(_1fa.timebase); _1fd = rtParNom(_1fa, [PAS_NOM, "RED "]);
for (_1fe = 0; _1fe < _1fd.length; _1fe++) { _1ff = _1fd[_1fe].c; if ((_1fd[_1fe].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1ff)) && !rtOff(_1ff) && Number(_1ff.start.ticks) < _1f5 + _1fi && Number(_1ff.end.ticks) > _1f5 - _1fi) { _1ff.disabled = true; _1fb.push(_1ff); } }
for (_1fe = 0; _1fe < _1f7; _1fe++) _1fc.push(_1f8 + (_1f6 + _1fe)); app.enableQE();
if (!rtSuite(_1fa, _1f5 + _1f6 * _1fi, _1f7, _1fc, "jpg", _1f9)) { _1fh = _1fa.getPlayerPosition().ticks; for (_1fe = 0; _1fe < _1f7; _1fe++) { _1fa.setPlayerPosition(String(_1f5 + (_1f6 + _1fe) * _1fi)); lumPhoto(_1fc[_1fe], !_1f9); } }
} catch (_1fj) { _1fg = "ERR:" + _1fj.toString(); }
for (_1fe = 0; _1fe < _1fb.length; _1fe++) try { _1fb[_1fe].disabled = false; } catch (_1fk) {}
if (_1fh !== null) try { _1fa.setPlayerPosition(String(_1fh)); } catch (_1fl) {}
return _1fg;
}
function pasPose(_1fm) {
var _1fn = null;
try {
var _1fo = app.project.activeSequence, _1fp, _1fq, _1fr, _1fs, _1ft, _1fu, _1fv, _1fw = false, _1fx, _1fy, _1fz; if (!_1fo || _1fo.sequenceID !== _1fm.id) return "ERR:La séquence a changé."; _1fp = Number(_1fo.timebase); _1fs = Number(_1fm.x);
for (_1ft = 0; _1ft < _1fo.videoTracks.numTracks && !_1fw; _1ft++) for (_1fu = 0; _1fu < _1fo.videoTracks[_1ft].clips.numItems; _1fu++) if (Math.abs(Number(_1fo.videoTracks[_1ft].clips[_1fu].start.ticks) - _1fs) < _1fp / 2) { _1fw = true; break; }
if (!_1fw) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1fz = poItem(_1fm.f, true, RT_TICKS / _1fp); if (!_1fz) return "ERR:Film introuvable.";
_1fq = _1fs + _1fm.de * _1fp; _1fr = _1fq + _1fm.n * _1fp; _1fx = pasLa(_1fo, _1fs); if (_1fx) _1fx.c.remove(false, false); _1fy = d3Pistes(_1fo, _1fq, _1fr, 1); if (!_1fy) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1fv = _1fo.videoTracks[_1fy[0]];
_1fz.setInPoint(0, 4); _1fz.setOutPoint((_1fm.n - .25) * _1fp / RT_TICKS, 4); _1fv.overwriteClip(_1fz, rtT(_1fq)); for (_1ft = 0; _1ft < _1fv.clips.numItems; _1ft++) if (Math.abs(Number(_1fv.clips[_1ft].start.ticks) - _1fq) < _1fp / 2) _1fn = _1fv.clips[_1ft]; if (!_1fn) return "ERR:Passage non posé.";
_1fn.end = rtT(_1fr); if (Math.abs(Number(_1fn.end.ticks) - _1fr) > _1fp / 2) { _1fn.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fn.name = PAS_NOM + "dans l'objet";
try { var _1g0 = _1fo.getSelection(); for (_1ft = 0; _1g0 && _1ft < _1g0.length; _1ft++) _1g0[_1ft].setSelected(false, false); _1fn.setSelected(false, true); } catch (_1g1) {}
return "OK:" + _1fy[0];
} catch (_1g2) { try { if (_1fn) _1fn.remove(false, false); } catch (_1g3) {} return "ERR:" + _1g2.toString() + " (ligne " + _1g2.line + ")"; }
}
function pasEnleve(_1g4, _1g5) { try { var _1g6 = app.project.activeSequence, _1g7; if (!_1g6 || _1g6.sequenceID !== _1g4) return "ERR:La séquence a changé."; _1g7 = pasLa(_1g6, Number(_1g5)); if (!_1g7) return "OK:0"; _1g7.c.remove(false, true); return "OK:1"; } catch (_1g8) { return "ERR:" + _1g8.toString(); } }
function mirInfo() {
try {
var _1g9 = [], _1ga = ""; try { _1ga = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1gc) {}
function _1gb(_1gd) { for (var _1ge = 0; _1ge < _1gd.children.numItems; _1ge++) { var _1gf = _1gd.children[_1ge]; if (_1gf.type === 2) _1gb(_1gf); else if (_1gf.type === 1) try { var _1gg = _1gf.getMediaPath(); if (_1gg && _1g9.length < 5000) _1g9.push(rtChemin(_1gg)); } catch (_1gh) {} } }
_1gb(app.project.rootItem); return rtJson({ dossier: _1ga, medias: _1g9 });
} catch (_1gi) { return rtJson({ err: _1gi.toString() }); }
}
function mirImporte(_1gj) {
try {
var _1gk = app.project.rootItem, _1gl = null, _1gm, _1gn = {}, _1go = null, _1gp = app.project.sequences, _1gq = 0; for (_1gm = 0; _1gm < _1gp.numSequences; _1gm++) _1gn[_1gp[_1gm].sequenceID] = 1;
for (_1gm = 0; _1gm < _1gk.children.numItems; _1gm++) if (_1gk.children[_1gm].name === "MIROIR" && _1gk.children[_1gm].type === 2) _1gl = _1gk.children[_1gm]; if (!_1gl) _1gl = _1gk.createBin("MIROIR");
app.project.importFiles([new File(_1gj).fsName], true, _1gl, false); _1gp = app.project.sequences; for (_1gm = 0; _1gm < _1gp.numSequences; _1gm++) if (!_1gn[_1gp[_1gm].sequenceID]) _1go = _1gp[_1gm];
if (!_1go) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1go.sequenceID); var _1gr = 0, _1gs, _1gt;
for (_1gs = 0; _1gs < _1go.videoTracks.numTracks; _1gs++) for (_1gt = 0; _1gt < _1go.videoTracks[_1gs].clips.numItems; _1gt++) { _1gr++; try { if (_1go.videoTracks[_1gs].clips[_1gt].projectItem.isOffline()) _1gq++; } catch (_1gu) {} }
return "OK:" + _1gr + "/" + _1gq + "/" + _1go.name;
} catch (_1gv) { return "ERR:" + _1gv.toString() + " (ligne " + _1gv.line + ")"; }
}
function mirDuree(_1gw) { var _1gx; try { _1gx = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1gw.getProjectColumnsMetadata())); } catch (_1gy) {} return _1gx ? Number(_1gx[1]) / RT_TICKS : 0; }
function mirFilm(_1gz) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1gz); }
function mirSequence(_1h0) {
try {
var _1h1 = app.project.activeSequence, _1h2 = [], _1h3 = [], _1h4 = [], _1h5 = [], _1h6 = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1h7 = {}, _1h8 = {}, _1h9 = {}, _1ha, _1hb, _1hc, _1hd, _1he, _1hf = [], _1hg = 0; if (!_1h1) return "ERR:Ouvre d'abord une séquence.";
function _1hh(_1hj, _1hk) {
var _1hl = rtChemin(_1hk).toLowerCase(), _1hm, _1hn, _1ho = 1; if (_1h8[_1hl] !== undefined) return _1h8[_1hl]; _1hm = rtChemin(_1hk).replace(/\\/g, "/").split("/"); _1hn = _1hm[_1hm.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1hd = _1hn; while (_1h9[_1hd.toLowerCase()]) _1hd = _1hn + " (" + (++_1ho) + ")"; _1h9[_1hd.toLowerCase()] = 1;
_1h3.push({ nom: _1hd, chemin: rtChemin(_1hk), id: String(_1hj.nodeId), duree: mirDuree(_1hj), dossier: _1hm.length > 1 ? _1hm[_1hm.length - 2] : "" }); return _1h8[_1hl] = _1h3.length - 1;
}
for (_1ha = 0; _1ha < _1h1.videoTracks.numTracks; _1ha++) for (_1hb = 0; _1hb < _1h1.videoTracks[_1ha].clips.numItems; _1hb++) {
_1hc = _1h1.videoTracks[_1ha].clips[_1hb]; if (lumEst(_1hc) || poEst(_1hc) || d3Est(_1hc) || rtEstRed(_1hc) || rtAdj(_1hc)) { _1h6.effets++; continue; } try { if (_1hc.projectItem && _1hc.projectItem.isSequence()) { _1h6.sequences++; continue; } } catch (_1hp) {}
_1he = expMedia(_1hc); if (!_1he) { if (expTexte(_1hc)) _1h6.textes++; else _1h6.images++; continue; } if (!mirFilm(_1he)) { _1h6.images++; continue; } try { if (_1hc.projectItem.isOffline()) { _1h6.absents++; continue; } } catch (_1hq) {}
var _1hi = 1; try { _1hi = Math.abs(Number(_1hc.getSpeed())) || 1; if (_1hc.isSpeedReversed()) _1h6.inverses++; } catch (_1hr) {}
_1h4.push({ m: _1hh(_1hc.projectItem, _1he), p: _1ha + 1, d: _1hc.start.seconds, f: _1hc.end.seconds, e: _1hc.inPoint.seconds * _1hi, v: Math.round(_1hi * 10000) / 100, x: rtOff(_1hc) || _1h1.videoTracks[_1ha].isMuted() ? 1 : 0 });
}
if (_1h0) (function _1hs(_1ht) { for (var _1hu = 0; _1hu < _1ht.children.numItems; _1hu++) { var _1hv = _1ht.children[_1hu], _1hw; if (_1hv.type === 2) { _1hs(_1hv); continue; } if (_1hv.type !== 1) continue; try { if (_1hv.isSequence() || _1hv.isOffline()) continue; _1hw = _1hv.getMediaPath(); if (_1hw && mirFilm(_1hw) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1hw) && !/^RED /.test(_1ht.name) && _1h3.length < 400) _1hh(_1hv, _1hw); } catch (_1hx) {} } })(app.project.rootItem);
for (_1ha = 0; _1ha < _1h1.audioTracks.numTracks; _1ha++) if (!_1h1.audioTracks[_1ha].isMuted()) for (_1hb = 0; _1hb < _1h1.audioTracks[_1ha].clips.numItems; _1hb++) { _1hc = _1h1.audioTracks[_1ha].clips[_1hb]; if (rtOff(_1hc)) continue; _1he = expMedia(_1hc); if (_1he && !mirFilm(_1he) && _1hc.start.seconds < .001 && _1hc.inPoint.seconds < .001) { _1he = rtChemin(_1he); for (_1hd = 0; _1hd < _1hf.length; _1hd++) if (_1hf[_1hd] === _1he) break; if (_1hd === _1hf.length) _1hf.push(_1he); } else _1hg++; }
try { _1he = _1h1.markers.getFirstMarker(); while (_1he && _1h5.length < 3000) { _1h5.push([_1he.start.seconds, _1he.name]); _1he = _1h1.markers.getNextMarker(_1he); } } catch (_1hy) {}
return rtJson({ id: _1h1.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1h1.name, w: Number(_1h1.frameSizeHorizontal), h: Number(_1h1.frameSizeVertical), fps: RT_TICKS / Number(_1h1.timebase), fin: Number(_1h1.end) / RT_TICKS, M: _1h3, C: _1h4, K: _1h5, X: _1h6, musique: _1hf.length === 1 && !_1hg ? _1hf[0] : "" });
} catch (_1hz) { return "ERR:" + _1hz.toString() + " (ligne " + _1hz.line + ")"; }
}
function mirPresets(_1i0) {
var _1i1 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1i2 = [_1i1 + "/MediaIO", _1i1 + "/Contents/MediaIO", _1i1.replace(/\/[^\/]*$/, "") + "/MediaIO", _1i1.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1i3, _1i4, _1i5; for (_1i4 = 0; _1i4 < _1i0.length; _1i4++) for (_1i3 = 0; _1i3 < _1i2.length; _1i3++) { _1i5 = new File(_1i2[_1i3] + "/systempresets/" + _1i0[_1i4]); if (_1i5.exists) return _1i5; } return null;
}
function mirSon(_1i6, _1i7) {
var _1i8 = app.project.activeSequence, _1i9 = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1ia, _1ib; if (!_1i8 || _1i8.sequenceID !== _1i6) return "ERR:La séquence a changé, recommence."; if (!_1i9) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1ib = new File(_1i7); _1ia = _1i8.exportAsMediaDirect(_1ib.fsName, _1i9.fsName, 0); _1ib = new File(_1ib.fsName); return _1ib.exists && _1ib.length > 1000 ? "OK:" + _1ib.length : "ERR:Le son n'est pas sorti (" + _1ia + ")."; } catch (_1ic) { return "ERR:" + _1ic.toString(); }
}
function mirTailles(_1id) { var _1ie = [], _1if, _1ig; for (_1if = 0; _1if < _1id.length; _1if++) { _1ig = new File(_1id[_1if]); _1ie.push(_1ig.exists ? _1ig.length : 0); } return rtJson(_1ie); }
function mirRange(_1ih, _1ii) { try { var _1ij = new File(_1ih), _1ik = new File(_1ii), _1il = _1ij.length; if (_1ik.exists) _1ik.remove(); if (!_1ij.copy(_1ik.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1ij.error; _1ik = new File(_1ik.fsName); if (_1ik.length !== _1il) return "ERR:Copie incomplète : disque plein ?"; _1ij.remove(); return "OK"; } catch (_1im) { return "ERR:" + _1im.toString(); } }
function mirCopie(_1in, _1io, _1ip) {
var _1iq = app.project.activeSequence, _1ir = null, _1is = null, _1it, _1iu = {}, _1iv = app.project.sequences, _1iw = "ERR:Copie impossible.", _1ix, _1iy, _1iz, _1j0, _1j1, _1j2, _1j3, _1j4, _1j5, _1j6 = false; if (!_1iq || _1iq.sequenceID !== _1in) return "ERR:La séquence a changé, recommence.";
(function _1j8(_1j9) { for (var _1ja = 0; _1ja < _1j9.children.numItems && !_1ir; _1ja++) { var _1jb = _1j9.children[_1ja]; if (_1jb.type === 2) _1j8(_1jb); else if (String(_1jb.nodeId) === _1io) _1ir = _1jb; } })(app.project.rootItem); if (!_1ir) return "ERR:Rush introuvable dans le projet.";
try {
_1j4 = _1ir.getInPoint(); _1j5 = _1ir.getOutPoint(); _1j0 = mirDuree(_1ir); if (_1j0 && (_1j4.seconds > .001 || _1j5.seconds < _1j0 - .05)) { _1j6 = true; _1ir.clearInPoint(); _1ir.clearOutPoint(); }
for (_1it = 0; _1it < _1iv.numSequences; _1it++) _1iu[_1iv[_1it].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1ir], app.project.rootItem); _1iv = app.project.sequences; for (_1it = 0; _1it < _1iv.numSequences; _1it++) if (!_1iu[_1iv[_1it].sequenceID]) _1is = _1iv[_1it]; if (!_1is) throw new Error("séquence provisoire non créée");
_1j2 = Number(_1is.frameSizeHorizontal); _1j3 = Number(_1is.frameSizeVertical); _1j1 = Math.min(1, 432 / Math.min(_1j2, _1j3)); _1iy = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1iy) throw new Error("réglage de base introuvable dans ce Premiere");
_1iy.encoding = "UTF-8"; _1iy.open("r"); _1iz = _1iy.read(); _1iy.close();
function _1j7(_1jc, _1jd) { var _1je = _1iz.indexOf(">" + _1jc + "<"), _1jf = _1iz.lastIndexOf("<ExporterParam ", _1je), _1jg = _1iz.indexOf("</ExporterParam>", _1je), _1jh = _1je < 0 ? -1 : _1iz.indexOf("<ParamValue>", _1jf); if (_1jh < 0 || _1jh > _1jg) throw new Error("réglage " + _1jc); _1iz = _1iz.substring(0, _1jh + 12) + _1jd + _1iz.substring(_1iz.indexOf("</ParamValue>", _1jh)); }
_1j7("ADBEVideoWidth", Math.round(_1j2 * _1j1 / 2) * 2); _1j7("ADBEVideoHeight", Math.round(_1j3 * _1j1 / 2) * 2); _1j7("ADBEVideoFPS", String(_1is.timebase)); _1j7("ADBEVideoTargetBitrate", "2."); try { _1j7("ADBEVideoMaxBitrate", "3."); } catch (_1ji) {}
_1j0 = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1j0.encoding = "UTF-8"; _1j0.open("w"); _1j0.write(_1iz); _1j0.close(); _1ix = new File(_1ip); if (_1ix.exists) _1ix.remove();
_1iw = _1is.exportAsMediaDirect(_1ix.fsName, _1j0.fsName, 0); _1ix = new File(_1ix.fsName); _1iw = _1ix.exists && _1ix.length > 1000 ? "OK:" + rtJson({ o: _1ix.length, w: _1j2, h: _1j3, fps: RT_TICKS / Number(_1is.timebase), son: _1is.audioTracks.numTracks && _1is.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1iw + ").";
} catch (_1jj) { _1iw = "ERR:" + _1jj.toString() + " (ligne " + _1jj.line + ")"; }
try { if (_1is) app.project.deleteSequence(_1is); } catch (_1jk) {} try { if (_1j6) { _1ir.setInPoint(_1j4.seconds, 4); _1ir.setOutPoint(_1j5.seconds, 4); } } catch (_1jl) {} try { app.project.openSequence(_1in); } catch (_1jm) {}
return _1iw;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1jn) {
var _1jo = Number(_1jn.getPlayerPosition().ticks), _1jp, _1jq, _1jr, _1js = [], _1jt = []; for (_1jp = 0; _1jp < _1jn.videoTracks.numTracks; _1jp++) for (_1jq = 0; _1jq < _1jn.videoTracks[_1jp].clips.numItems; _1jq++) { _1jr = _1jn.videoTracks[_1jp].clips[_1jq]; if (Number(_1jr.start.ticks) > _1jo || Number(_1jr.end.ticks) <= _1jo || !coFilme(_1jr)) continue; _1js.push({ c: _1jr, p: _1jp }); if (_1jr.isSelected()) _1jt.push({ c: _1jr, p: _1jp }); }
if (_1jt.length === 1 && _1jt[0].p > 0) return _1jt[0]; return _1js.length > 1 ? _1js[_1js.length - 1] : null;
}
function silLa(_1ju, _1jv) { var _1jw = rtParNom(_1ju, [SIL_NOM]), _1jx, _1jy = []; for (_1jx = 0; _1jx < _1jw.length; _1jx++) if (Number(_1jw[_1jx].c.start.ticks) <= _1jv && Number(_1jw[_1jx].c.end.ticks) > _1jv) _1jy.push(_1jw[_1jx].c); return _1jy; }
function silEnleve() { try { var _1jz = app.project.activeSequence, _1k0, _1k1; if (!_1jz) return "ERR:Ouvre une séquence d'abord."; _1k0 = silLa(_1jz, Number(_1jz.getPlayerPosition().ticks)); for (_1k1 = _1k0.length - 1; _1k1 >= 0; _1k1--) _1k0[_1k1].remove(false, false); return "OK:" + _1k0.length; } catch (_1k2) { return "ERR:" + _1k2.toString(); } }
function silDecoupe(_1k3, _1k4) {
var _1k5 = "", _1k6, _1k7 = app.project.rootItem, _1k8 = null, _1k9, _1ka, _1kb = [], _1kc = [], _1kd = Number(_1k3.getInPoint()), _1ke = Number(_1k3.getOutPoint()), _1kf; try { _1k5 = String(_1k4.c.nodeId); } catch (_1kg) {}
_1k6 = "RED DECOUPE " + _1k5 + " " + Math.round(_1k4.c.start.seconds * 100) + "-" + Math.round(_1k4.c.end.seconds * 100);
for (_1k9 = 0; _1k9 < _1k7.children.numItems; _1k9++) if (_1k7.children[_1k9].name === "RED SILHOUETTES" && _1k7.children[_1k9].type === 2) _1k8 = _1k7.children[_1k9]; if (!_1k8) _1k8 = _1k7.createBin("RED SILHOUETTES");
try {
for (_1ka = 0; _1ka < _1k3.videoTracks.numTracks; _1ka++) { _1kb.push(_1k3.videoTracks[_1ka].isTargeted()); _1k3.videoTracks[_1ka].setTargeted(_1ka === _1k4.p, true); } for (_1ka = 0; _1ka < _1k3.audioTracks.numTracks; _1ka++) { _1kc.push(_1k3.audioTracks[_1ka].isTargeted()); _1k3.audioTracks[_1ka].setTargeted(false, true); }
_1k3.setInPoint(rtPile(_1k4.c.start.seconds)); _1k3.setOutPoint(rtPile(_1k4.c.end.seconds)); _1kf = _1k3.createSubsequence(false);
} finally {
for (_1ka = 0; _1ka < _1kb.length; _1ka++) _1k3.videoTracks[_1ka].setTargeted(_1kb[_1ka], true); for (_1ka = 0; _1ka < _1kc.length; _1ka++) _1k3.audioTracks[_1ka].setTargeted(_1kc[_1ka], true); _1k3.setInPoint(_1kd > 0 ? rtPile(_1kd) : _1kd); _1k3.setOutPoint(_1ke > 0 ? rtPile(_1ke) : _1ke);
}
if (_1kf) for (_1ka = 0; _1ka < _1kf.videoTracks.numTracks; _1ka++) if (_1kf.videoTracks[_1ka].clips.numItems && _1kf.videoTracks[_1ka].isMuted()) _1kf.videoTracks[_1ka].setMute(0);
if (!_1kf || !_1kf.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1kf.name = _1k6; try { _1kf.projectItem.moveBin(_1k8); } catch (_1kh) {} return _1kf.projectItem;
}
function silPistes(_1ki, _1kj, _1kk, _1kl) {
var _1km = Number(_1ki.timebase), _1kn, _1ko, _1kp, _1kq = _1ki.videoTracks.numTracks > _1kj + 3, _1kr = _1ki.videoTracks.numTracks;
for (_1kn = _1kj + 1; _1kq && _1kn <= _1kj + 3; _1kn++) { if (_1ki.videoTracks[_1kn].isLocked() || _1ki.videoTracks[_1kn].isMuted()) _1kq = false; _1kp = _1ki.videoTracks[_1kn].clips; for (_1ko = 0; _1kq && _1ko < _1kp.numItems; _1ko++) if (Number(_1kp[_1ko].start.ticks) < _1kl - _1km / 2 && Number(_1kp[_1ko].end.ticks) > _1kk + _1km / 2) _1kq = false; }
if (!_1kq) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1kj + 1, 0); if (_1ki.videoTracks.numTracks !== _1kr + 3) return null; for (_1kn = _1kj + 1; _1kn <= _1kj + 3; _1kn++) if (_1ki.videoTracks[_1kn].clips.numItems) return null; }
return [_1kj + 1, _1kj + 2, _1kj + 3];
}
function silSons(_1ks, _1kt, _1ku) {
var _1kv, _1kw, _1kx; for (_1kv = 0; _1kv < _1ku.length; _1kv++) _1kt.getAudioTrackAt(_1kv).setLock(_1ku[_1kv]);
for (_1kv = _1ks.audioTracks.numTracks - 1; _1kv >= _1ku.length; _1kv--) { _1kx = _1ks.audioTracks[_1kv].clips; for (_1kw = _1kx.numItems - 1; _1kw >= 0; _1kw--) if (_1kx[_1kw].name.indexOf("RED DECOUPE") === 0 || _1kx[_1kw].name.indexOf(SIL_NOM) === 0) _1kx[_1kw].remove(false, false); if (!_1kx.numItems) _1kt.removeAudioTrack(_1kv); }
}
function silPose(_1ky) {
var _1kz = [], _1l0 = app.project.activeSequence, _1l1, _1l2, _1l3, _1l4, _1l5, _1l6, _1l7, _1l8, _1l9, _1la, _1lb, _1lc, _1ld, _1le = [], _1lf, _1lg = 0;
try {
if (!_1l0 || _1l0.sequenceID !== _1ky.id) return "ERR:La séquence a changé."; _1l1 = Number(_1l0.timebase); _1l2 = Number(_1l0.getPlayerPosition().ticks); _1l2 = Math.round(_1l2 / _1l1) * _1l1; _1l3 = silChoisi(_1l0); if (!_1l3) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1lb = _1l2; _1lc = Math.min(_1lb + _1ky.n * _1l1, Number(_1l3.c.end.ticks)); _1la = Math.round((_1lc - _1lb) / _1l1); if (_1la < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1ld = (_1lb - Number(_1l3.c.start.ticks)) / RT_TICKS;
_1l5 = silLa(_1l0, _1l2); _1l4 = silDecoupe(_1l0, _1l3); for (_1l7 = _1l5.length - 1; _1l7 >= 0; _1l7--) _1l5[_1l7].remove(false, false);
_1l6 = silPistes(_1l0, _1l3.p, _1lb, _1lc); if (!_1l6) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1lf = qe.project.getActiveSequence(); for (_1l7 = 0; _1l7 < _1l0.audioTracks.numTracks; _1l7++) { _1le.push(_1l0.audioTracks[_1l7].isLocked()); _1lf.getAudioTrackAt(_1l7).setLock(true); }
for (_1l8 = 0; _1l8 < 3; _1l8++) {
_1l4.setInPoint(_1ld + .25 * _1l1 / RT_TICKS, 4); _1l4.setOutPoint(_1ld + (_1la - .25) * _1l1 / RT_TICKS, 4); var _1lh = _1l0.videoTracks[_1l6[_1l8]]; _1lh.overwriteClip(_1l4, rtT(_1lb)); _1l9 = null; for (_1l7 = 0; _1l7 < _1lh.clips.numItems; _1l7++) if (Math.abs(Number(_1lh.clips[_1l7].start.ticks) - _1lb) < _1l1 / 2) _1l9 = _1lh.clips[_1l7]; if (!_1l9) throw new Error("Calque non posé."); _1kz.push(_1l9);
_1l9.end = rtT(_1lc); _1l9.name = SIL_NOM + ["lueur", "lumière", "personne"][_1l8]; if (_1l8 === 2) continue;
var _1li = coPoseFx(_1l9, _1l6[_1l8], coEffet(["Teinte", "Tint"])), _1lj = _1l8 ? _1ky.sil : _1ky.halo; if (!_1li) throw new Error("Teinte non posée."); _1li.properties[0].setColorValue(255, _1lj[0], _1lj[1], _1lj[2], false); _1li.properties[1].setColorValue(255, _1lj[0], _1lj[1], _1lj[2], false); _1li.properties[2].setValue(100, false);
_1li = coPoseFx(_1l9, _1l6[_1l8], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1li) throw new Error("Flou non posé."); _1li.properties[0].setValue((_1l8 ? 5 : 95) * _1ky.ech, false); _1li.properties[2].setValue(false, false);
_1l9.components[0].properties[1].setValue(22, false); var _1lk = _1l9.components[1].properties[0], _1ll = _1l9.components[0].properties[0], _1lm, _1ln; _1lk.setTimeVarying(true); _1ll.setTimeVarying(true);
for (_1ln = 0; _1ln < _1la; _1ln++) { _1lm = new Time(); _1lm.seconds = _1l9.inPoint.seconds + _1ln * _1l1 / RT_TICKS; _1lk.addKey(_1lm); _1lk.setValueAtKey(_1lm, [.5 + _1ky.X[_1ln], .5], false); _1ll.addKey(_1lm); _1ll.setValueAtKey(_1lm, _1ky.O[_1ln], _1l8 === 1 && _1ln === _1la - 1); }
}
silSons(_1l0, _1lf, _1le);
return "OK:" + (_1l6[2] + 1) + "/" + _1la + "/" + _1l3.c.name;
} catch (_1lo) { for (_1l7 = _1kz.length - 1; _1l7 >= 0; _1l7--) try { _1kz[_1l7].remove(false, false); } catch (_1lp) {} if (_1lf) try { silSons(_1l0, _1lf, _1le); } catch (_1lq) {} return "ERR:" + _1lo.toString() + " (ligne " + _1lo.line + ")"; }
}
function expInfo() {
try {
var _1lr = app.project.activeSequence, _1ls = "", _1lt, _1lu, _1lv; if (!_1lr) return "ERR:Ouvre d'abord une séquence."; try { _1lv = new File(rtChemin(app.project.path)); if (_1lv.exists) _1ls = _1lv.parent.fsName; } catch (_1lw) {}
_1lt = Number(_1lr.getInPoint()); _1lu = Number(_1lr.getOutPoint()); _1lv = Number(_1lr.end) / RT_TICKS; if (!(_1lt >= 0)) _1lt = 0; if (!(_1lu > _1lt) || _1lu > _1lv) _1lu = _1lv;
return rtJson({ id: _1lr.sequenceID, nom: _1lr.name, w: Number(_1lr.frameSizeHorizontal), h: Number(_1lr.frameSizeVertical), fps: RT_TICKS / Number(_1lr.timebase), fin: _1lv, entree: _1lt, sortie: _1lu, dossier: _1ls });
} catch (_1lx) { return "ERR:" + _1lx.toString() + " (ligne " + _1lx.line + ")"; }
}
function expTexte(_1ly) { var _1lz; try { if (_1ly.getMGTComponent && _1ly.getMGTComponent()) return true; } catch (_1m0) {} for (_1lz = 0; _1lz < _1ly.components.numItems; _1lz++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1ly.components[_1lz].matchName)) return true; return false; }
function expMedia(_1m1) { try { return _1m1.projectItem && _1m1.projectItem.getMediaPath() || ""; } catch (_1m2) { return ""; } }
function expControle(_1m3, _1m4) {
try {
var _1m5 = app.project.activeSequence, _1m6, _1m7, _1m8, _1m9 = [], _1ma = [], _1mb = [], _1mc, _1md, _1me, _1mf, _1mg, _1mh, _1mi, _1mj, _1mk = 0, _1ml; if (!_1m5) return "ERR:Ouvre d'abord une séquence."; _1m6 = Number(_1m5.timebase); _1m7 = Math.round(_1m3 * RT_TICKS); _1m8 = Math.round(_1m4 * RT_TICKS);
for (_1mc = 0; _1mc < _1m5.videoTracks.numTracks; _1mc++) {
_1mj = _1m5.videoTracks[_1mc]; if (_1mj.isMuted()) { for (_1md = 0, _1ml = 0; _1md < _1mj.clips.numItems; _1md++) if (Number(_1mj.clips[_1md].end.ticks) > _1m7 && Number(_1mj.clips[_1md].start.ticks) < _1m8) _1ml++; if (_1ml) _1m9.push(["piste", String(_1m7), _1ml, "V" + (_1mc + 1)]); continue; }
for (_1md = 0; _1md < _1mj.clips.numItems; _1md++) {
_1me = _1mj.clips[_1md]; _1mf = Number(_1me.start.ticks); _1mg = Number(_1me.end.ticks); if (_1mg <= _1m7 || _1mf >= _1m8) continue; _1mi = Math.max(_1mf, _1m7);
if (rtOff(_1me)) { _1m9.push(["eteint", String(_1mi), Math.round((_1mg - _1mf) / _1m6), _1me.name]); continue; }
if (rtAdj(_1me)) continue; _1mh = expMedia(_1me); if (_1mh) try { if (_1me.projectItem.isOffline()) _1m9.push(["absent", String(_1mi), Math.round((_1mg - _1mf) / _1m6), _1me.name]); } catch (_1mn) {}
if (lumEst(_1me) || poEst(_1me) || d3Est(_1me)) continue; if (!_1mh && expTexte(_1me)) { _1mb.push([_1mf, _1mg, _1me.name]); continue; }
_1ma.push([_1mf, _1mg]); if (_1mg - _1mf < _1m6 * 2.5) _1m9.push(["court", String(_1mi), Math.round((_1mg - _1mf) / _1m6), _1me.name]);
}
}
for (_1mc = 0; _1mc < _1m5.audioTracks.numTracks; _1mc++) { if (_1m5.audioTracks[_1mc].isMuted()) continue; for (_1md = 0; _1md < _1m5.audioTracks[_1mc].clips.numItems; _1md++) { _1me = _1m5.audioTracks[_1mc].clips[_1md]; if (rtOff(_1me)) continue; _1mf = Number(_1me.start.ticks); _1mg = Number(_1me.end.ticks); if (_1mg <= _1m7 || _1mf >= _1m8) continue; _1mk = Math.max(_1mk, _1mg); _1mh = expMedia(_1me); if (_1mh) try { if (_1me.projectItem.isOffline()) _1m9.push(["absent", String(Math.max(_1mf, _1m7)), Math.round((_1mg - _1mf) / _1m6), _1me.name]); } catch (_1mo) {} } }
function _1mm(_1mp, _1mq) { return _1mp[0] - _1mq[0]; }
_1ma.sort(_1mm); for (_1md = 0, _1mh = _1m7; _1md <= _1ma.length; _1md++) { _1mf = _1md < _1ma.length ? _1ma[_1md][0] : _1m8; if (_1mf - _1mh > _1m6 * .5) _1m9.push(["vide", String(_1mh), Math.round((_1mf - _1mh) / _1m6), ""]); if (_1md < _1ma.length) _1mh = Math.max(_1mh, _1ma[_1md][1]); }
_1mb.sort(_1mm); for (_1md = 1, _1me = _1mb[0]; _1md < _1mb.length; _1md++) { _1mg = Math.min(_1me[1], _1mb[_1md][1]); if (_1mg - _1mb[_1md][0] > _1m6 * .5) _1m9.push(["textes", String(Math.max(_1mb[_1md][0], _1m7)), Math.round((_1mg - _1mb[_1md][0]) / _1m6), _1mb[_1md][2]]); if (_1mb[_1md][1] > _1me[1]) _1me = _1mb[_1md]; }
if (!_1mk) _1m9.push(["muet", String(_1m7), 0, ""]); else if (_1m8 - _1mk > RT_TICKS) _1m9.push(["finson", String(_1mk), Math.round((_1m8 - _1mk) / _1m6), ""]);
_1m9.sort(function (_1mr, _1ms) { return Number(_1mr[1]) - Number(_1ms[1]); }); return rtJson({ id: _1m5.sequenceID, im: _1m6, L: _1m9 });
} catch (_1mt) { return "ERR:" + _1mt.toString() + " (ligne " + _1mt.line + ")"; }
}
function expReglage(_1mu, _1mv) {
var _1mw = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1mx = [_1mw + "/MediaIO", _1mw + "/Contents/MediaIO", _1mw.replace(/\/[^\/]*$/, "") + "/MediaIO", _1mw.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1my = _1mu.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1mz, _1n0, _1n1 = null, _1n2, _1n3;
function _1n4(_1n5, _1n6) { var _1n7 = _1n2.indexOf(">" + _1n5 + "<"), _1n8 = _1n2.lastIndexOf("<ExporterParam ", _1n7), _1n9 = _1n2.indexOf("</ExporterParam>", _1n7), _1na = _1n7 < 0 ? -1 : _1n2.indexOf("<ParamValue>", _1n8); if (_1na < 0 || _1na > _1n9) throw new Error("réglage " + _1n5); _1n2 = _1n2.substring(0, _1na + 12) + _1n6 + _1n2.substring(_1n2.indexOf("</ParamValue>", _1na)); }
for (_1n0 = 0; _1n0 < _1my.length && !_1n1; _1n0++) for (_1mz = 0; _1mz < _1mx.length && !_1n1; _1mz++) { _1n3 = new File(_1mx[_1mz] + "/systempresets/" + _1my[_1n0]); if (_1n3.exists) _1n1 = _1n3; }
if (!_1n1) throw new Error("réglage de base introuvable dans ce Premiere");
_1n1.encoding = "UTF-8"; _1n1.open("r"); _1n2 = _1n1.read(); _1n1.close(); _1n4("ADBEVideoWidth", _1mu.w); _1n4("ADBEVideoHeight", _1mu.h); _1n4("ADBEVideoFPS", String(_1mv.timebase));
if (!_1mu.master) { _1n4("ADBEVideoBitrateEncoding", 1); _1n4("ADBEVideoTargetBitrate", _1mu.debit + "."); _1n4("ADBEVideoMaxBitrate", Math.round(_1mu.debit * 1.35) + "."); }
_1n2 = _1n2.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1n3 = new File(Folder.temp.fsName + "/red-export-" + (_1mu.master ? "master" : _1mu.debit) + "-" + _1mu.w + "x" + _1mu.h + ".epr"); _1n3.encoding = "UTF-8"; _1n3.open("w"); _1n3.write(_1n2); _1n3.close(); if (!_1n3.exists || _1n3.length < 1000) throw new Error("réglage non écrit"); return _1n3.fsName;
}
function expFait(_1nb) {
try {
var _1nc = app.project.activeSequence, _1nd, _1ne, _1nf, _1ng = 1, _1nh = _1nb.master ? ".mov" : ".mp4", _1ni; if (!_1nc || _1nc.sequenceID !== _1nb.id) return "ERR:La séquence a changé, recommence.";
_1ne = new Folder(_1nb.dossier); if (!_1ne.exists && !_1ne.create()) return "ERR:Dossier impossible à créer : " + _1nb.dossier; _1nd = expReglage(_1nb, _1nc);
do { _1nf = new File(_1ne.fsName + "/" + _1nb.nom + (_1ng > 1 ? " " + _1ng : "") + _1nh); _1ng++; } while (_1nf.exists);
_1ni = _1nc.exportAsMediaDirect(_1nf.fsName, _1nd, _1nb.entre ? 1 : 0); _1nf = new File(_1nf.fsName); if (!_1nf.exists || _1nf.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1ni + ").";
return "OK:" + _1nf.length + "|" + _1nf.fsName;
} catch (_1nj) { return "ERR:" + _1nj.toString() + " (ligne " + _1nj.line + ")"; }
}
function expOuvre(_1nk) { try { return new Folder(_1nk).execute() ? "OK" : "ERR"; } catch (_1nl) { return "ERR:" + _1nl.toString(); } }
function macInfos() {
try {
var _1nm = app.project.activeSequence, _1nn = [], _1no = [], _1np, _1nq, _1nr, _1ns, _1nt, _1nu, _1nv; if (!_1nm) return "ERR:Ouvre d'abord une séquence.";
for (_1nt = 0; _1nt < 2; _1nt++) { _1ns = _1nt ? _1nm.audioTracks : _1nm.videoTracks; for (_1np = 0; _1np < _1ns.numTracks; _1np++) for (_1nq = 0; _1nq < _1ns[_1np].clips.numItems; _1nq++) { if (_1nn.length >= 1500) break; _1nr = _1ns[_1np].clips[_1nq]; _1nn.push([(_1nt ? "A" : "V") + (_1np + 1), _1nr.name, Math.round(_1nr.start.seconds * 1000) / 1000, Math.round(_1nr.end.seconds * 1000) / 1000, Math.round(_1nr.inPoint.seconds * 1000) / 1000]); } }
try { _1nu = _1nm.markers.getFirstMarker(); _1nv = 0; while (_1nu && _1nv++ < 300) { _1no.push([Math.round(_1nu.start.seconds * 1000) / 1000, _1nu.name, _1nu.comments]); _1nu = _1nm.markers.getNextMarker(_1nu); } } catch (_1nw) {}
return rtJson({ projet: app.project.name, sequence: _1nm.name, id: _1nm.sequenceID, l: Number(_1nm.frameSizeHorizontal), h: Number(_1nm.frameSizeVertical), fps: RT_TICKS / Number(_1nm.timebase), tete: _1nm.getPlayerPosition().seconds, fin: Number(_1nm.end) / RT_TICKS, entree: Number(_1nm.getInPoint()), sortie: Number(_1nm.getOutPoint()), plans: _1nn, marqueurs: _1no });
} catch (_1nx) { return "ERR:" + _1nx.toString() + " (ligne " + _1nx.line + ")"; }
}
function macImage(_1ny, _1nz) {
var _1o0 = app.project.activeSequence, _1o1, _1o2 = "OK"; if (!_1o0) return "ERR:Ouvre d'abord une séquence."; _1o1 = _1o0.getPlayerPosition().ticks;
try { app.enableQE(); if (_1ny >= 0) _1o0.setPlayerPosition(String(Math.round(_1ny * RT_TICKS / Number(_1o0.timebase)) * Number(_1o0.timebase))); lumPhoto(_1nz, true); } catch (_1o3) { _1o2 = "ERR:" + _1o3.toString(); }
if (_1ny >= 0) _1o0.setPlayerPosition(_1o1);
return _1o2;
}
function macVideo(_1o4, _1o5, _1o6) {
var _1o7 = app.project.activeSequence, _1o8 = "ERR:Export impossible.", _1o9 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1oa, _1ob, _1oc, _1od = null, _1oe, _1of, _1og, _1oh; if (!_1o7) return "ERR:Ouvre d'abord une séquence.";
_1oh = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1oa = [_1oh + "/MediaIO", _1oh + "/Contents/MediaIO", _1oh.replace(/\/[^\/]*$/, "") + "/MediaIO", _1oh.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1ob = 0; _1ob < _1oa.length && !_1od; _1ob++) for (_1oc = 0; _1oc < _1o9.length && !_1od; _1oc++) { _1oe = new File(_1oa[_1ob] + "/systempresets/4E49434B_48323634/" + _1o9[_1oc]); if (_1oe.exists) _1od = _1oe.fsName; }
if (!_1od) return "ERR:Préréglage d'export introuvable (" + _1oh + ")";
_1of = Number(_1o7.getInPoint()); _1og = Number(_1o7.getOutPoint());
try { _1o7.setInPoint(rtPile(_1o4)); _1o7.setOutPoint(rtPile(_1o5)); _1oe = new File(_1o6); _1o8 = _1o7.exportAsMediaDirect(_1oe.fsName, _1od, 1); _1o8 = _1oe.exists && _1oe.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1o8; } catch (_1oi) { _1o8 = "ERR:" + _1oi.toString(); }
try { _1o7.setInPoint(rtPile(_1of)); _1o7.setOutPoint(rtPile(_1og)); } catch (_1oj) {}
return _1o8;
}
