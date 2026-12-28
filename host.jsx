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
var CO_BASE = "COLORI 709";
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
function coListe(_qd) {
try {
var _qe = app.project.activeSequence; if (!_qe) return rtJson({ err: "Ouvre une séquence d'abord." });
var _qf = [], _qg, _qh, _qi = 0, _qj = null, _qk = null;
for (_qg = 0; _qg < _qe.videoTracks.numTracks; _qg++) {
var _ql = _qe.videoTracks[_qg];
for (_qh = 0; _qh < _ql.clips.numItems; _qh++) {
var _qm = _ql.clips[_qh]; if (coEstStyle(_qm)) { _qj = _qm.name; continue; } if (coEstBase(_qm)) { _qk = Math.round(_qm.components[0].properties[0].getValue()); continue; }
if (!coFilme(_qm)) continue; if (Number(_qm.end.ticks) > _qi) _qi = Number(_qm.end.ticks);
if (_ql.isMuted() || _ql.isLocked() || (_qd && !_qm.isSelected())) continue;
_qf.push({ p: _qg, s: String(_qm.start.ticks), e: String(_qm.end.ticks), nom: _qm.name, m: _qm.projectItem.nodeId, fait: coNotre(_qm) ? true : false });
}
}
_qf.sort(function (_qn, _qo) { return Number(_qn.s) - Number(_qo.s) || _qn.p - _qo.p; });
return rtJson({ id: _qe.sequenceID, nom: _qe.name, w: Number(_qe.frameSizeHorizontal), h: Number(_qe.frameSizeVertical), pos: String(_qe.getPlayerPosition().ticks), fin: String(_qi), style: _qj, base: _qk, modele: rtModele(_qe) ? true : false, plans: _qf });
} catch (_qp) { return rtJson({ err: _qp.toString() + " (ligne " + _qp.line + ")" }); }
}
var CO_LU = {};
function coEgal(_qq, _qr) { return typeof _qq === "number" && typeof _qr === "number" ? Math.abs(_qq - _qr) <= 0.00002 * Math.max(1, Math.abs(_qr)) : _qq === _qr; }
function coNote(_qs, _qt, _qu) {
for (var _qv = 0; _qv < _qt.length; _qv++) {
var _qw = _qs.properties[_qt[_qv][0]], _qx = _qs.matchName + "|" + _qt[_qv][0] + "|" + _qt[_qv][1], _qy; try { _qy = _qw.getValue(); } catch (_qz) { _qy = undefined; }
if (coEgal(_qy, _qt[_qv][1]) || (CO_LU[_qx] !== undefined && coEgal(_qy, CO_LU[_qx]))) continue; _qu.push([_qw, _qt[_qv][1], _qx, _qy]);
}
}
function coEcrisTout(_r0, _r1) {
for (var _r2 = 0; _r2 < _r0.length; _r2++) {
_r0[_r2][0].setValue(_r0[_r2][1], _r1 && _r2 === _r0.length - 1 ? true : false);
try { var _r3 = _r0[_r2][0].getValue(); if (typeof _r3 === "number" && !coEgal(_r3, _r0[_r2][1]) && !coEgal(_r3, _r0[_r2][3]) && Math.abs(_r3 - _r0[_r2][1]) <= 0.51) CO_LU[_r0[_r2][2]] = _r3; } catch (_r4) {}
}
return _r0.length;
}
function coEcrit(_r5, _r6, _r7, _r8, _r9) {
var _ra = coNotre(_r5);
if (!_ra) {
var _rb = _r5.components.numItems, _rc = coEffet(["Couleur Lumetri", "Lumetri Color"]), _rd = coQe(_r6, _r7);
if (!_rc || !_rd) return "ERR:Effet Couleur Lumetri introuvable.";
_rd.addVideoEffect(qe.project.getVideoEffectByName(_rc));
if (_r5.components.numItems !== _rb + 1 || _r5.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_ra = _r5.components[2]; _ra.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_r5)) return "ERR:Effet non reconnu.";
}
var _re = _r9 || []; coNote(_ra, _r8, _re); if (!_r9) coEcrisTout(_re, false);
return "OK";
}
function coRegles(_rf, _rg) {
try {
var _rh = app.project.activeSequence, _ri = [], _rj = 0, _rk = "", _rl, _rm, _rn; if (!_rh || _rh.sequenceID !== _rf) return "ERR:La séquence a changé.";
for (_rl = 0; _rl < _rg.length; _rl++) { _rm = coPlan(_rg[_rl][0], _rg[_rl][1]); _rn = _rm ? coEcrit(_rm, _rg[_rl][0], _rg[_rl][1], _rg[_rl][2], _ri) : "ERR:Plan introuvable."; if (_rn === "OK") _rj++; else _rk = _rn; }
coEcrisTout(_ri, true); return _rj || !_rk ? "OK:" + _rj : _rk;
} catch (_ro) { return "ERR:" + _ro.toString(); }
}
function coRegle(_rp, _rq, _rr, _rs) {
try { var _rt = app.project.activeSequence; if (!_rt || _rt.sequenceID !== _rp) return "ERR:La séquence a changé."; var _ru = coPlan(_rq, _rr); if (!_ru) return "ERR:Plan introuvable."; return coEcrit(_ru, _rq, _rr, _rs); } catch (_rv) { return "ERR:" + _rv.toString(); }
}
function coRendu(_rw, _rx, _ry, _rz, _s0) {
var _s1 = app.project.activeSequence, _s2 = [], _s3 = "OK";
try {
if (!_s1 || _s1.sequenceID !== _rw) return "ERR:La séquence a changé."; var _s4 = coPlan(_rx, _ry); if (!_s4) return "ERR:Plan introuvable.";
if (_rz) { _s3 = coEcrit(_s4, _rx, _ry, _rz); if (_s3 !== "OK") return _s3; }
var _s5 = Number(_s1.timebase), _s6 = Number(_s4.start.ticks) + Math.floor((Number(_s4.end.ticks) - Number(_s4.start.ticks)) / _s5 / 2) * _s5;
for (var _s7 = _rx + 1; _s7 < _s1.videoTracks.numTracks; _s7++) for (var _s8 = 0; _s8 < _s1.videoTracks[_s7].clips.numItems; _s8++) { var _s9 = _s1.videoTracks[_s7].clips[_s8]; if (Number(_s9.start.ticks) <= _s6 && Number(_s9.end.ticks) > _s6 && !rtOff(_s9) && !coEstBase(_s9)) { _s9.disabled = true; _s2.push(_s9); } }
app.enableQE(); _s1.setPlayerPosition(String(_s6)); rtPhotoPng(_s0);
} catch (_sb) { _s3 = "ERR:" + _sb.toString(); }
for (var _sa = 0; _sa < _s2.length; _sa++) try { _s2[_sa].disabled = false; } catch (_sc) {}
return _s3;
}
function coImage(_sd) {
var _se = app.project.activeSequence, _sf = [], _sg = "OK", _sh, _si; if (!_se) return "ERR:Ouvre une séquence d'abord.";
try {
for (_sh = 0; _sh < _se.videoTracks.numTracks; _sh++) for (_si = 0; _si < _se.videoTracks[_sh].clips.numItems; _si++) { var _sj = _se.videoTracks[_sh].clips[_si]; if (coEstStyle(_sj) && !rtOff(_sj)) { _sj.disabled = true; _sf.push(_sj); } }
lumPhoto(_sd);
} catch (_sk) { _sg = "ERR:" + _sk.toString(); }
for (_si = 0; _si < _sf.length; _si++) try { _sf[_si].disabled = false; } catch (_sl) {}
return _sg;
}
function coPos() { try { var _sm = app.project.activeSequence; return _sm ? "OK:" + _sm.sequenceID + "|" + _sm.getPlayerPosition().ticks : "NON"; } catch (_sn) { return "NON"; } }
function coVue(_so) { try { var _sp = app.project.activeSequence; if (!_sp) return "NON"; app.enableQE(); lumPhoto(_so); var _sq = coTrouveStyle(_sp), _sr = Number(_sp.getPlayerPosition().ticks); return "OK:" + (_sq && !rtOff(_sq.c) && !_sp.videoTracks[_sq.p].isMuted() && Number(_sq.c.start.ticks) <= _sr && Number(_sq.c.end.ticks) > _sr ? 1 : 0); } catch (_ss) { return "ERR:" + _ss.toString(); } }
function coVa(_st) { try { app.project.activeSequence.setPlayerPosition(String(_st)); return "OK"; } catch (_su) { return "ERR:" + _su.toString(); } }
function coEnleve(_sv) {
try {
var _sw = app.project.activeSequence, _sx = 0, _sy = 0, _sz, _t0, _t1; if (!_sw) return "ERR:Ouvre une séquence d'abord.";
for (_sz = 0; _sz < _sw.videoTracks.numTracks; _sz++) for (_t0 = 0; _t0 < _sw.videoTracks[_sz].clips.numItems; _t0++) {
var _t2 = _sw.videoTracks[_sz].clips[_t0], _t3; if (rtAdj(_t2) || (_sv && !_t2.isSelected())) continue; _t3 = coNotre(_t2); if (!_t3) continue;
var _t4 = -1; for (_t1 = 0; _t1 < _t2.components.numItems; _t1++) if (_t2.components[_t1].matchName === CO_LUM) { _t4++; var _t5 = _t2.components[_t1]; if (Math.abs(Number(_t5.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _t6 = coQe(_sz, _t2.start.ticks), _t7 = -1, _t8 = _t2.components.numItems;
for (_t1 = 0; _t6 && _t1 < _t6.numComponents; _t1++) { var _t9 = _t6.getComponentAt(_t1); if (_t9 && /Lumetri/.test(String(_t9.name))) { _t7++; if (_t7 === _t4) { try { _t9.remove(); } catch (_tb) {} break; } } }
if (_t2.components.numItems < _t8 && !coNotre(_t2)) { _sx++; continue; }
_t3 = coNotre(_t2); if (_t3) { var _ta = [14, 15, 19, 20, 21, 22, 24]; for (_t1 = 0; _t1 < _ta.length; _t1++) _t3.properties[_ta[_t1]].setValue(0, false); _sy++; }
}
return "OK:" + _sx + "/" + _sy;
} catch (_tc) { return "ERR:" + _tc.toString() + " (ligne " + _tc.line + ")"; }
}
function coVoir(_td) {
try { var _te = app.project.activeSequence, _tf = 0; for (var _tg = 0; _tg < _te.videoTracks.numTracks; _tg++) for (var _th = 0; _th < _te.videoTracks[_tg].clips.numItems; _th++) { var _ti = _te.videoTracks[_tg].clips[_th]; if (coEstStyle(_ti)) { _ti.disabled = !_td; _tf++; } } return "OK:" + _tf; } catch (_tj) { return "ERR:" + _tj.toString(); }
}
function coLutCherche() { try { var _tk = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _tl, _tm; for (_tl = 0; _tl < _tk.length; _tl++) { var _tn = new Folder(_tk[_tl]).getFiles("*.cube"), _to = null; for (_tm = 0; _tn && _tm < _tn.length; _tm++) if (!/^\._/.test(_tn[_tm].name) && /v-?709/i.test(decodeURI(_tn[_tm].name)) && !_to) _to = _tn[_tm]; if (_to) return "OK:" + _to.fsName; } return "OK:"; } catch (_tp) { return "OK:"; } }
function coBaseModele(_tq) { var _tr = rtDossier(false); if (!_tr) return null; for (var _ts = 0; _ts < _tr.children.numItems; _ts++) if (_tr.children[_ts].name === _tq) return _tr.children[_ts]; return null; }
function coBasePret(_tt) { return coBaseModele(_tt) ? "OK:1" : "OK:0"; }
function coBaseImport(_tu, _tv) {
var _tw = app.project.activeSequence.sequenceID;
try {
var _tx = rtDossier(true); app.project.importFiles([_tu], true, _tx, false);
function _ty(_u1) { for (var _u2 = _u1.children.numItems - 1; _u2 >= 0; _u2--) { var _u3 = _u1.children[_u2]; if (_u3.type === 2) _ty(_u3); else if (_u3.isSequence() && _u3.name === "RED_TMP") { for (var _u4 = app.project.sequences.numSequences - 1; _u4 >= 0; _u4--) if (app.project.sequences[_u4].projectItem.nodeId === _u3.nodeId) { app.project.deleteSequence(app.project.sequences[_u4]); break; } } else if (_u3.name === _tv && _u1 !== _tx) _u3.moveBin(_tx); } }
_ty(_tx); var _tz = app.project.rootItem; for (var _u0 = _tz.children.numItems - 1; _u0 >= 0; _u0--) if (_tz.children[_u0].name === _tv) _tz.children[_u0].moveBin(_tx);
rtRetour(_tw); return coBaseModele(_tv) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_u5) { rtRetour(_tw); return "ERR:" + _u5.toString() + " (ligne " + _u5.line + ")"; }
}
function coTrouveBase(_u6) { for (var _u7 = 0; _u7 < _u6.videoTracks.numTracks; _u7++) for (var _u8 = 0; _u8 < _u6.videoTracks[_u7].clips.numItems; _u8++) if (coEstBase(_u6.videoTracks[_u7].clips[_u8])) return { c: _u6.videoTracks[_u7].clips[_u8], p: _u7 }; return null; }
function coBase(_u9) {
var _ua = null;
try {
var _ub = app.project.activeSequence, _uc, _ud, _ue; if (!_ub || _ub.sequenceID !== _u9.id) return "ERR:La séquence a changé."; var _uf = coTrouveBase(_ub), _ug = _uf ? _uf.c : null, _uh = Number(_ub.timebase), _ui = Number(_u9.fin), _uj = _uf ? _uf.p : -1;
if (_u9.nom && (!_ug || _ug.projectItem.name !== _u9.nom)) {
var _uk = coBaseModele(_u9.nom), _ul = -1; if (!_uk) return "ERR:Calque 709 absent."; if (!(_ui > 0)) return "ERR:La séquence est vide.";
if (_ug) { _ug.remove(false, false); _ug = null; }
else {
for (_ud = 0; _ud < _ub.videoTracks.numTracks; _ud++) for (_uc = 0; _uc < _ub.videoTracks[_ud].clips.numItems; _uc++) { _ue = _ub.videoTracks[_ud].clips[_uc]; if (coFilme(_ue) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_ue.projectItem.getMediaPath())) _ul = _ud; }
if (_ul < 0) return "ERR:Aucun plan filmé dans cette séquence."; _uj = _ul + 1;
if (_uj >= _ub.videoTracks.numTracks || _ub.videoTracks[_uj].clips.numItems || _ub.videoTracks[_uj].isLocked() || _ub.videoTracks[_uj].isMuted()) { var _um = _ub.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _uj, 0); if (_ub.videoTracks.numTracks <= _um || _ub.videoTracks[_uj].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_uk.setInPoint(0, 4); _uk.setOutPoint(_ui / RT_TICKS, 4); _ub.videoTracks[_uj].overwriteClip(_uk, rtT(0)); for (_uc = 0; _uc < _ub.videoTracks[_uj].clips.numItems; _uc++) if (_ub.videoTracks[_uj].clips[_uc].projectItem.name === _u9.nom) _ug = _ub.videoTracks[_uj].clips[_uc]; if (!_ug) return "ERR:Calque non posé."; _ua = _ug; _ug.name = CO_BASE + " " + _u9.lut;
}
if (!_ug) return "ERR:Pose d'abord la base 709."; if (_ui > 0 && Math.abs(Number(_ug.end.ticks) - _ui) > _uh / 2) _ug.end = rtT(_ui);
var _un = []; coNote(_ug.components[0], [[0, _u9.dose]], _un); coEcrisTout(_un, true); if (rtOff(_ug)) _ug.disabled = false; return "OK:" + (_ua ? 1 : 0);
} catch (_uo) { try { if (_ua) _ua.remove(false, false); } catch (_up) {} return "ERR:" + _uo.toString() + " (ligne " + _uo.line + ")"; }
}
function coBaseEnleve() { try { var _uq = app.project.activeSequence, _ur = 0, _us; while (_ur < 5000 && (_us = coTrouveBase(_uq))) { _us.c.remove(false, false); _ur++; } return "OK:" + _ur; } catch (_ut) { return "ERR:" + _ut.toString(); } }
function coTrouveStyle(_uu) { for (var _uv = _uu.videoTracks.numTracks - 1; _uv >= 0; _uv--) for (var _uw = 0; _uw < _uu.videoTracks[_uv].clips.numItems; _uw++) if (coEstStyle(_uu.videoTracks[_uv].clips[_uw])) return { c: _uu.videoTracks[_uv].clips[_uw], p: _uv }; return null; }
function coStyleEnleve() { try { var _ux = app.project.activeSequence, _uy = 0, _uz; while (_uy < 5000 && (_uz = coTrouveStyle(_ux))) { _uz.c.remove(false, false); _uy++; } return "OK:" + _uy; } catch (_v0) { return "ERR:" + _v0.toString(); } }
function coTrouveFx(_v1, _v2) {
for (var _v3 = 0; _v3 < _v1.components.numItems; _v3++) { var _v4 = _v1.components[_v3]; if (_v4.matchName !== _v2.m) continue; if (!_v2.sel || Math.abs(Number(_v4.properties[_v2.sel[0]].getValue()) - _v2.sel[1]) < 1) return { k: _v4, i: _v3 }; }
return null;
}
function coPoseFx(_v5, _v6, _v7) {
var _v8 = _v5.components.numItems, _v9 = coQe(_v6, _v5.start.ticks); if (!_v9) return null; _v9.addVideoEffect(qe.project.getVideoEffectByName(_v7)); return _v5.components.numItems === _v8 + 1 ? _v5.components[2] : null;
}
function coNoteFx(_va, _vb, _vc) {
var _vd, _ve = []; for (_vd = 0; _vd < _vb.v.length; _vd++) if (_vb.on || _vb.v[_vd][1] === 0) _ve.push(_vb.v[_vd]); coNote(_va, _ve, _vc); if (!_vb.coul || !_vb.on) return;
var _vf = _va.properties[_vb.coul[0]], _vg = _va.matchName + "|coul|" + _vb.coul.join(), _vh = null; try { _vh = String(_vf.getColorValue()); } catch (_vi) {}
if (_vh !== null && (_vh === "255," + _vb.coul.slice(1).join() || _vh === CO_LU[_vg])) return; _vf.setColorValue(255, _vb.coul[1], _vb.coul[2], _vb.coul[3], false); try { CO_LU[_vg] = String(_vf.getColorValue()); } catch (_vj) {}
}
function coStyle(_vk) {
var _vl = null, _vm = null;
try {
var _vn = app.project.activeSequence, _vo, _vp, _vq, _vr; if (!_vn || _vn.sequenceID !== _vk.id) return "ERR:La séquence a changé.";
_vo = Number(_vn.timebase); var _vs = coTrouveStyle(_vn), _vt = _vs ? _vs.c : null, _vu = _vk.fx || [], _vv = _vs ? _vs.p : -1, _vw = 0, _vx = Number(_vk.fin), _vy = [], _vz, _w0;
if (_vt) {
var _w1 = 1e9, _w2 = false;
for (_vp = 0; _vp < _vu.length; _vp++) { _w0 = coTrouveFx(_vt, _vu[_vp]); if (_w0) { if (_w0.i > _w1) _w2 = true; _w1 = _w0.i; } }
for (_vp = 0; _vp < _vu.length; _vp++) if (_vu[_vp].on && !coTrouveFx(_vt, _vu[_vp])) { if (_vu[_vp].avant) _w2 = true; for (_vq = _vp + 1; _vq < _vu.length; _vq++) if (coTrouveFx(_vt, _vu[_vq])) _w2 = true; }
if (_w2) { _vm = { d: Number(_vt.start.ticks), f: Number(_vt.end.ticks) }; if (_vn.videoTracks[_vv].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (_vk.vite && (!_vt || _vm)) return "ERR:relire";
if (!_vt || _vm) {
var _w3 = rtModele(_vn), _w4 = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _w5 = -1;
if (!_w3) return "ERR:Calque modèle absent."; if (!_w4[0] || !_w4[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_vx > 0)) return "ERR:La séquence est vide.";
if (_vm) { _vw = _vm.d; _vx = _vm.f; _vt.remove(false, false); }
else {
for (_vr = 0; _vr < _vn.videoTracks.numTracks; _vr++) if (_vn.videoTracks[_vr].clips.numItems) _w5 = _vr;
for (_vr = _w5 + 1; _vr < _vn.videoTracks.numTracks && _vv < 0; _vr++) if (!_vn.videoTracks[_vr].isLocked() && !_vn.videoTracks[_vr].isMuted()) _vv = _vr;
if (_vv < 0) { var _w6 = _vn.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _w6, 0); if (_vn.videoTracks.numTracks <= _w6) return "ERR:Ajoute une piste vidéo en haut."; _vv = _w6; }
}
_w3.setInPoint(0, 4); _w3.setOutPoint((_vx - _vw) / RT_TICKS, 4); _vn.videoTracks[_vv].overwriteClip(_w3, rtT(_vw)); _vt = null;
for (_vp = 0; _vp < _vn.videoTracks[_vv].clips.numItems; _vp++) if (Math.abs(Number(_vn.videoTracks[_vv].clips[_vp].start.ticks) - _vw) < _vo / 2) _vt = _vn.videoTracks[_vv].clips[_vp];
if (!_vt) return "ERR:Calque non posé."; _vl = _vt;
if (Math.abs(Number(_vt.end.ticks) - _vx) > _vo / 2) _vt.end = rtT(_vx);
_vt.name = CO_NOM;
for (_vp = 0; _vp < _vu.length; _vp++) if (_vu[_vp].avant && _vu[_vp].on) { _vz = coEffet(_vu[_vp].noms); if (_vz) coPoseFx(_vt, _vv, _vz); }
if (!coPoseFx(_vt, _vv, _w4[0]) || !coPoseFx(_vt, _vv, _w4[1])) { _vt.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_vp = 0; _vp < _vu.length; _vp++) if (_vu[_vp].on && !coTrouveFx(_vt, _vu[_vp])) {
_vz = coEffet(_vu[_vp].noms); _vq = _vz ? coPoseFx(_vt, _vv, _vz) : null; if (!_vq) { _vy.push(_vu[_vp].k); continue; } if (_vu[_vp].sel) _vq.properties[_vu[_vp].sel[0]].setValue(_vu[_vp].sel[1], false);
}
var _w7 = null, _w8 = null, _w9 = []; for (_vq = 0; _vq < _vt.components.numItems; _vq++) { if (_vt.components[_vq].matchName === CO_CDL) _w7 = _vt.components[_vq]; if (_vt.components[_vq].matchName === CO_LUM) _w8 = _vt.components[_vq]; }
if (!_w7 || !_w8) { if (_vl) _vl.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_vp = 0; _vp < _vk.cdl.length; _vp++) coNote(_w7, [[_vp, _vk.cdl[_vp]]], _w9);
coNote(_w8, _vk.lum, _w9);
for (_vp = 0; _vp < _vu.length; _vp++) if (_w0 = coTrouveFx(_vt, _vu[_vp])) coNoteFx(_w0.k, _vu[_vp], _w9);
coNote(_vt.components[0], [[0, _vk.force]], _w9); coEcrisTout(_w9, true); if (_vk.vite !== 2 && _vt.name !== _vk.nom) _vt.name = _vk.nom;  if (rtOff(_vt)) _vt.disabled = false;
return "OK:" + Math.round(Number(_vt.end.ticks) / _vo) + "/" + Math.round(Number(_vk.fin) / _vo) + "/" + _vy.join(",");
} catch (_wa) { try { if (_vl) _vl.remove(false, false); } catch (_wb) {} return "ERR:" + _wa.toString() + " (ligne " + _wa.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_wc) {
var _wd = app.project.rootItem, _we = null, _wf, _wg = new File(_wc).fsName; for (_wf = 0; _wf < _wd.children.numItems; _wf++) if (_wd.children[_wf].name === "RED SFX" && _wd.children[_wf].type === 2) _we = _wd.children[_wf];
if (!_we) _we = _wd.createBin("RED SFX");
function _wh() { for (var _wj = _we.children.numItems - 1; _wj >= 0; _wj--) try { if (rtMeme(_we.children[_wj].getMediaPath(), _wg)) return _we.children[_wj]; } catch (_wk) {} return null; }
var _wi = _wh(); if (_wi) return _wi; if (!new File(_wc).exists) return null; app.project.importFiles([_wg], true, _we, false); return _wh();
}
function sfxTrouve(_wl, _wm, _wn) { if (_wm >= _wl.audioTracks.numTracks) return null; var _wo = _wl.audioTracks[_wm].clips; for (var _wp = 0; _wp < _wo.numItems; _wp++) if (String(_wo[_wp].start.ticks) === String(_wn) && _wo[_wp].name.indexOf(SFX_NOM) === 0) return _wo[_wp]; return null; }
function sfxPose(_wq) {
var _wr = null;
try {
var _ws = app.project.activeSequence, _wt, _wu; if (!_ws) return "ERR:Ouvre une séquence d'abord."; if (_wq.seq && _wq.seq !== _ws.sequenceID) return "ERR:La séquence a changé.";
var _wv = sfxItem(_wq.f); if (!_wv) return "ERR:Son introuvable : " + _wq.nom;
var _ww = Number(_ws.timebase), _wx = RT_TICKS, _wy = Number(_wq.cible), _wz = _wy - _wq.pic / _wq.v * _wx, _x0 = 0; if (_wz < 0) { _x0 = -_wz / _wx * _wq.v; _wz = 0; }
_wz = Math.round(_wz / _ww) * _ww; var _x1 = _wz + (_wq.fin - _x0) / _wq.v * _wx, _x2 = _ww * 4, _x3 = _wz + (_wq.duree - _x0) * _wx; if (_x1 - _wz < _ww * 2) return "ERR:Son trop court à cet endroit.";
var _x4 = _wq.ancien ? sfxTrouve(_ws, _wq.ancien.piste, _wq.ancien.start) : null, _x5 = _x4 ? _wq.ancien.piste : -1; if (_wq.ancien && !_x4) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_x4) _x4.remove(false, false);
function _x6(_xg) { var _xh = _ws.audioTracks[_xg]; try { if (_xh.isLocked() || _xh.isMuted()) return false; } catch (_xj) {} for (var _xi = 0; _xi < _xh.clips.numItems; _xi++) if (Number(_xh.clips[_xi].start.ticks) < Math.max(_x1, _x3) + _x2 && Number(_xh.clips[_xi].end.ticks) > _wz - _x2) return false; return true; }
var _x7 = _x5 >= 0 && _x6(_x5) ? _x5 : -1; for (_wu = 1; _wu < _ws.audioTracks.numTracks && _x7 < 0; _wu++) if (_x6(_wu)) _x7 = _wu;
app.enableQE(); if (_x7 < 0) { var _x8 = _ws.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _x8); if (_ws.audioTracks.numTracks <= _x8) return "ERR:Ajoute une piste audio libre."; _x7 = _x8; }
_wv.setInPoint(_x0, 4); _wv.setOutPoint(_wq.duree, 4); var _x9 = _ws.audioTracks[_x7]; _x9.overwriteClip(_wv, rtT(_wz));
for (_wt = 0; _wt < _x9.clips.numItems; _wt++) if (Math.abs(Number(_x9.clips[_wt].start.ticks) - _wz) < _ww / 2) _wr = _x9.clips[_wt]; if (!_wr) return "ERR:Son non posé.";
_wr.name = SFX_NOM + _wq.nom; var _xa = 1;
if (Math.abs(_wq.v - 1) > 0.004) {
var _xb = qe.project.getActiveSequence().getAudioTrackAt(_x7), _xc = null; for (_wt = 0; _wt < _xb.numItems; _wt++) { var _xd = _xb.getItemAt(_wt); if (_xd && _xd.type === "Clip" && String(_xd.start.ticks) === String(_wr.start.ticks)) _xc = _xd; }
if (_xc) _xc.setSpeed(_wq.v, "", false, _wq.ton === true, false);
for (_wt = 0; _wt < _x9.clips.numItems; _wt++) if (Math.abs(Number(_x9.clips[_wt].start.ticks) - _wz) < _ww / 2) _wr = _x9.clips[_wt];
_xa = Number(_wr.getSpeed()) || 1; if (Math.abs(_xa - 1) < 0.004 && _xc) _xa = _wq.v;
}
_wr.end = rtT(Number(_wr.start.ticks) + Math.max(_ww, Math.round((_wq.fin - _x0) / _xa * _wx / _ww) * _ww));
var _xe = _wy - (Number(_wr.start.ticks) + (_wq.pic - _x0) / _xa * _wx); if (!_x0 && Math.abs(_xe) > _ww / 2 && Math.abs(_xe) < _x2) { var _xf = new Time(); _xf.ticks = String(Math.round(_xe / _ww) * _ww); _wr.move(_xf); }
_wr.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _wq.db) - 15) / 20), true);
return "OK:" + _x7 + "/" + _wr.start.ticks + "/" + Math.round((Number(_wr.start.ticks) + (_wq.pic - _x0) / _xa * _wx - _wy) / _wx * 1000) + "/" + Math.round(_xa * 100);
} catch (_xk) { try { if (_wr) _wr.remove(false, false); } catch (_xl) {} return "ERR:" + _xk.toString() + " (ligne " + _xk.line + ")"; }
}
function sfxEnleve(_xm) {
try {
var _xn = app.project.activeSequence, _xo = 0, _xp, _xq, _xr; if (!_xn) return "ERR:Ouvre une séquence d'abord.";
if (_xm) { for (_xp = 0; _xp < _xm.length; _xp++) { _xr = sfxTrouve(_xn, _xm[_xp][0], _xm[_xp][1]); if (_xr) { _xr.remove(false, false); _xo++; } } return "OK:" + _xo; }
var _xs = Number(_xn.getPlayerPosition().ticks); for (_xq = _xn.audioTracks.numTracks - 1; _xq >= 0 && !_xo; _xq--) for (_xp = 0; _xp < _xn.audioTracks[_xq].clips.numItems; _xp++) { _xr = _xn.audioTracks[_xq].clips[_xp]; if (_xr.name.indexOf(SFX_NOM) === 0 && Number(_xr.start.ticks) <= _xs && Number(_xr.end.ticks) > _xs) { _xr.remove(false, false); _xo++; break; } }
return "OK:" + _xo;
} catch (_xt) { return "ERR:" + _xt.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_xu) { return _xu.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_xv, _xw) {
for (var _xx = _xv.videoTracks.numTracks - 1; _xx >= 0; _xx--) { var _xy = _xv.videoTracks[_xx]; if (_xy.isMuted()) continue; for (var _xz = 0; _xz < _xy.clips.numItems; _xz++) { var _y0 = _xy.clips[_xz]; if (Number(_y0.start.ticks) <= _xw && Number(_y0.end.ticks) > _xw && !lumEst(_y0) && coFilme(_y0)) return { c: _y0, p: _xx }; } }
return null;
}
function lumFiche(_y1, _y2, _y3) { return { p: _y3, s: String(_y2.start.ticks), e: String(_y2.end.ticks), nom: _y2.name }; }
function rtChoisi(_y4, _y5) { try { var _y6 = _y4.getSelection(), _y7; if (!_y6) return true; for (_y7 = 0; _y7 < _y6.length; _y7++) if (_y6[_y7] && _y5(_y6[_y7])) return true; return false; } catch (_y8) { return true; } }
function lumPlan(_y9) {
try {
var _ya = app.project.activeSequence; if (!_ya) return rtJson({ err: "Ouvre une séquence d'abord." });
var _yb = Number(_ya.getPlayerPosition().ticks), _yc = [], _yd, _ye, _yf, _yg = null, _yh = 0, _yi = null, _yj = "", _yk = _ya.videoTracks, _yl = _yk.numTracks, _ym, _yn, _yo, _yp = _y9 || rtChoisi(_ya, lumEst);
for (_yd = 0; _yd < _yl; _yd++) {
_ym = _yk[_yd].clips; _yn = _ym.numItems; if (!_yn) continue; _yo = _yk[_yd].isMuted();
for (_ye = 0; _ye < _yn; _ye++) {
_yf = _ym[_ye];
if (_yp && _yf.isSelected()) { if (lumEst(_yf)) { _yh++; _yg = { piste: _yd, start: String(_yf.start.ticks), nom: _yf.name }; } else if (_y9 && coFilme(_yf)) _yc.push(lumFiche(_ya, _yf, _yd)); }
if (_y9 || Number(_yf.start.ticks) > _yb || Number(_yf.end.ticks) <= _yb) continue;
if (lumEst(_yf)) { if (!rtOff(_yf)) _yj += "L"; continue; } if (poEst(_yf)) { if (!rtOff(_yf)) _yj += "P"; continue; }
if (!_yo && !(_yi && _yi.p === _yd) && coFilme(_yf)) _yi = { c: _yf, p: _yd };
}
}
if (_yi) _yc.push(lumFiche(_ya, _yi.c, _yi.p));
var _yq = ""; try { _yq = new File(rtChemin(app.project.path)).parent.fsName; } catch (_yr) {}
return rtJson({ id: _ya.sequenceID, w: Number(_ya.frameSizeHorizontal), h: Number(_ya.frameSizeVertical), im: Number(_ya.timebase), fps: RT_TICKS / Number(_ya.timebase), pos: String(_yb), dossier: _yq, lum: _yh === 1 ? _yg : null, ici: _y9 ? null : _yj, plans: _yc });
} catch (_ys) { return rtJson({ err: _ys.toString() + " (ligne " + _ys.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_yt, _yu) {
var _yv = app.project.activeSequence; if (rtSuite(_yv, Number(_yv.getPlayerPosition().ticks), 1, [_yt], "jpg", !_yu)) return;
if (lumJpg) { try {
var _yw = new File(_yt).fsName, _yx = new File(_yw + ".jpg"), _yy, _yz = new File(_yw), _z0 = qe.project.getActiveSequence(); if (_yx.exists) _yx.remove(); _z0.exportFrameJPEG(_z0.CTI.timecode, _yw);
for (_yy = 0; _yy < 8; _yy++) { if (_yx.exists && _yx.length > 0) return; if (_yz.exists && _yz.length > 0 && _yz.rename(decodeURI(_yx.name))) return; $.sleep(40); }
} catch (_z1) {} lumJpg = false; }
rtPhotoPng(_yt);
}
function lumVue(_z2) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_z2); return "OK"; } catch (_z3) { return "ERR:" + _z3.toString(); } }
function lumPhotos(_z4, _z5, _z6, _z7, _z8) {
var _z9 = app.project.activeSequence, _za = [], _zb = "OK", _zc, _zd = null, _ze, _zf, _zg;
try {
if (!_z9 || _z9.sequenceID !== _z4) return "ERR:La séquence a changé."; var _zh = coPlan(_z5, _z6); if (!_zh) return "ERR:Le plan a bougé, recommence.";
var _zi = Number(_z9.timebase), _zj = Number(_zh.start.ticks), _zk = _zj + _z7[0] * _zi, _zl = _zj + (_z7[_z7.length - 1] + 1) * _zi; _zd = _z9.getPlayerPosition().ticks;
for (_ze = _z5 + 1; _ze < _z9.videoTracks.numTracks; _ze++) for (_zf = 0; _zf < _z9.videoTracks[_ze].clips.numItems; _zf++) { _zc = _z9.videoTracks[_ze].clips[_zf]; if (Number(_zc.start.ticks) < _zl && Number(_zc.end.ticks) > _zk && !rtOff(_zc) && !coEstBase(_zc)) { _zc.disabled = true; _za.push(_zc); } }
app.enableQE(); var _zm = _z7[_z7.length - 1] - _z7[0] + 1, _zn = []; for (_zf = 0; _zf < _zm; _zf++) _zn.push(null); for (_zf = 0; _zf < _z7.length; _zf++) _zn[_z7[_zf] - _z7[0]] = _z8 + _z7[_zf];
if (_zm > 3 * _z7.length || !rtSuite(_z9, _zk, _zm, _zn, "jpg", true)) for (_zf = 0; _zf < _z7.length; _zf++) { _z9.setPlayerPosition(String(_zj + _z7[_zf] * _zi)); lumPhoto(_z8 + _z7[_zf]); }
} catch (_zo) { _zb = "ERR:" + _zo.toString(); }
for (_zg = 0; _zg < _za.length; _zg++) try { _za[_zg].disabled = false; } catch (_zp) {}
if (_zd !== null) try { _z9.setPlayerPosition(String(_zd)); } catch (_zq) {}
return _zb;
}
function lumItem(_zr) {
var _zs = app.project.rootItem, _zt = null, _zu, _zv = new File(_zr).fsName; for (_zu = 0; _zu < _zs.children.numItems; _zu++) if (_zs.children[_zu].name === "RED LUMIÈRES" && _zs.children[_zu].type === 2) _zt = _zs.children[_zu];
if (!_zt) _zt = _zs.createBin("RED LUMIÈRES");
function _zw() { for (var _zy = _zt.children.numItems - 1; _zy >= 0; _zy--) try { if (rtMeme(_zt.children[_zy].getMediaPath(), _zv)) return _zt.children[_zy]; } catch (_zz) {} return null; }
var _zx = _zw(); if (_zx) return _zx; if (!new File(_zr).exists) return null; app.project.importFiles([_zv], true, _zt, false); return _zw();
}
function lumTrouve(_100, _101) { if (!_101 || _101.piste >= _100.videoTracks.numTracks) return null; var _102 = _100.videoTracks[_101.piste].clips; for (var _103 = 0; _103 < _102.numItems; _103++) if (String(_102[_103].start.ticks) === String(_101.start) && lumEst(_102[_103])) return _102[_103]; return null; }
function lumGlow(_104, _105, _106, _107) {
var _108 = app.project.activeSequence, _109, _10a, _10b, _10c = Number(_105), _10d = Number(_106), _10e, _10f; for (_109 = _104 + 1; _109 < _108.videoTracks.numTracks; _109++) { _10b = _108.videoTracks[_109].clips; var _10g = false; for (_10a = 0; _10a < _10b.numItems; _10a++) { _10e = _10b[_10a]; _10f = Math.min(_10d, Number(_10e.end.ticks)) - Math.max(_10c, Number(_10e.start.ticks)); if (_10f <= 0) continue; if (_10e.name === LUM_NOM + _107 && _10f > (_10d - _10c) / 2 && _10f > (Number(_10e.end.ticks) - Number(_10e.start.ticks)) / 2) return "OK:" + rtJson({ piste: _109, start: String(_10e.start.ticks) }); if (!lumEst(_10e) && coFilme(_10e) && Math.abs(Number(_10e.start.ticks) - _10c) < Number(_108.timebase)) _10g = true; } if (_10g) break; } return "OK:null";
}
function lumLa(_10h) { return lumTrouve(app.project.activeSequence, _10h) ? "OK:1" : "OK:0"; }
function lumPose(_10i) {
var _10j = null;
try {
var _10k = app.project.activeSequence, _10l, _10m, _10n; if (!_10k || _10k.sequenceID !== _10i.id) return "ERR:La séquence a changé."; var _10o = coPlan(_10i.p, _10i.s); if (!_10o) return "ERR:Le plan a bougé, recommence.";
var _10p = _10i.suite ? poItem(_10i.f, true, RT_TICKS / Number(_10k.timebase)) : lumItem(_10i.f); if (!_10p) return "ERR:Image de lumière introuvable.";
var _10q = Number(_10k.timebase), _10r = Number(_10o.start.ticks), _10s = Number(_10o.end.ticks), _10t = lumTrouve(_10k, _10i.ancien), _10u = _10t ? _10i.ancien.piste : -1; if (_10t) _10t.remove(false, false);
_10p.setInPoint(0, 4); _10p.setOutPoint((_10s - _10r - _10q / 4) / RT_TICKS, 4); var _10v = _10s;
function _10w(_115) { var _116 = _10k.videoTracks[_115]; if (_116.isLocked() || _116.isMuted()) return false; for (var _117 = 0; _117 < _116.clips.numItems; _117++) if (Number(_116.clips[_117].start.ticks) < Math.max(_10s, _10v) - _10q / 2 && Number(_116.clips[_117].end.ticks) > _10r + _10q / 2) return false; return true; }
var _10x = _10u > _10i.p && _10w(_10u) ? _10u : -1; for (_10m = _10i.p + 1; _10m < _10k.videoTracks.numTracks && _10x < 0; _10m++) if (_10w(_10m)) _10x = _10m;
if (_10x < 0) { app.enableQE(); var _10y = _10k.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _10y, 0); if (_10k.videoTracks.numTracks <= _10y) return "ERR:Ajoute une piste vidéo libre au-dessus."; _10x = _10y; }
var _10z = _10k.videoTracks[_10x]; _10z.overwriteClip(_10p, rtT(_10r)); for (_10n = 0; _10n < _10z.clips.numItems; _10n++) if (Math.abs(Number(_10z.clips[_10n].start.ticks) - _10r) < _10q / 2) _10j = _10z.clips[_10n]; if (!_10j) return "ERR:Lumière non posée.";
_10j.end = rtT(_10s); if (Math.abs(Number(_10j.end.ticks) - _10s) > _10q) { _10j.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_10j.name = LUM_NOM + _10i.nom; var _110 = _10j.components[0], _111 = _10j.components[1], _112 = Number(_10j.inPoint.ticks);
_110.properties[1].setValue(22, false); _111.properties[1].setValue(_10i.ech, false); _111.properties[4].setValue(_10i.rot, false);
function _113(_118, _119, _11a) { if (_119.length === 1) { _118.setValue(_11a(_119[0]), false); return; } _118.setTimeVarying(true); for (var _11b = 0; _11b < _119.length; _11b++) { var _11c = new Time(); _11c.ticks = String(Math.round(_112 + _119[_11b][0] * _10q)); _118.addKey(_11c); _118.setValueAtKey(_11c, _11a(_119[_11b]), _11b === _119.length - 1); } }
_113(_110.properties[0], _10i.V, function (_11d) { return _11d[1]; }); _113(_111.properties[0], _10i.P, function (_11e) { return [_11e[1], _11e[2]]; });
try { var _114 = _10k.getSelection(); for (_10l = 0; _114 && _10l < _114.length; _10l++) _114[_10l].setSelected(false, false); _10j.setSelected(false, true); } catch (_11f) {}
return "OK:" + _10x + "/" + _10j.start.ticks;
} catch (_11g) { try { if (_10j) _10j.remove(false, false); } catch (_11h) {} return "ERR:" + _11g.toString() + " (ligne " + _11g.line + ")"; }
}
function lumEnleve() {
try {
var _11i = app.project.activeSequence, _11j = 0, _11k, _11l, _11m; if (!_11i) return "ERR:Ouvre une séquence d'abord."; var _11n = Number(_11i.getPlayerPosition().ticks);
for (_11k = _11i.videoTracks.numTracks - 1; _11k >= 0; _11k--) for (_11l = _11i.videoTracks[_11k].clips.numItems - 1; _11l >= 0; _11l--) { _11m = _11i.videoTracks[_11k].clips[_11l]; if (lumEst(_11m) && _11m.isSelected()) { _11m.remove(false, false); _11j++; } }
for (_11k = _11i.videoTracks.numTracks - 1; _11k >= 0 && !_11j; _11k--) for (_11l = 0; _11l < _11i.videoTracks[_11k].clips.numItems; _11l++) { _11m = _11i.videoTracks[_11k].clips[_11l]; if (lumEst(_11m) && Number(_11m.start.ticks) <= _11n && Number(_11m.end.ticks) > _11n) { _11m.remove(false, false); _11j++; break; } }
return "OK:" + _11j;
} catch (_11o) { return "ERR:" + _11o.toString(); }
}
function cbCouleur(_11p) { try { var _11q = _11p.getColorValue(); return !!_11q && _11q.length === 4; } catch (_11r) { return false; } }
function cbPlan(_11s, _11t, _11u) {
var _11v = { p: _11t, s: String(_11s.start.ticks), nom: _11s.name, P: [] }, _11w, _11x, _11y, _11z, _120, _121, _122, _123 = 1, _124 = false; try { _123 = Math.abs(_11s.getSpeed()) || 1; _124 = !!_11s.isSpeedReversed(); } catch (_125) {}
try { _11v.inv = _124 || Math.abs(Number(_11s.outPoint.ticks) - Number(_11s.inPoint.ticks) - Number(_11s.end.ticks) + Number(_11s.start.ticks)) > RT_TICKS / 10; } catch (_126) {}
_11v.v = _123; _11v.tete = String(Math.round(_123 * (Number(_11s.inPoint.ticks) + (_124 ? Number(_11s.end.ticks) - _11u : _11u - Number(_11s.start.ticks)))));
for (_11w = 0; _11w < _11s.components.numItems; _11w++) for (_11x = 0; _11x < _11s.components[_11w].properties.numItems; _11x++) {
_120 = _11s.components[_11w].properties[_11x]; try { if (!_120.isTimeVarying()) continue; _11z = _120.getKeys(); if (!_11z || _11z.length < 2) continue; if (cbCouleur(_120)) continue; _122 = []; for (_11y = 0; _11y < _11z.length && _122; _11y++) { _121 = _120.getValueAtKey(_11z[_11y]); if (typeof _121 === "number") _122.push([String(_11z[_11y].ticks), _121]); else if (_121 && _121.length === 2 && typeof _121[0] === "number") _122.push([String(_11z[_11y].ticks), [_121[0], _121[1]]]); else _122 = null; } if (_122) _11v.P.push({ c: _11w, i: _11x, m: _11s.components[_11w].matchName, n: _120.displayName, K: _122 }); } catch (_127) {}
}
return _11v;
}
function cbNous(_128) { return rtEstRed(_128) || lumEst(_128) || poEst(_128) || /^3D( ·| FOND)/.test(_128.name); }
function cbLit() {
try {
var _129 = app.project.activeSequence, _12a = [], _12b, _12c, _12d, _12e, _12f = 0; if (!_129) return rtJson({ err: "Ouvre une séquence d'abord." }); var _12g = Number(_129.getPlayerPosition().ticks);
for (_12b = 0; _12b < _129.videoTracks.numTracks; _12b++) for (_12c = 0; _12c < _129.videoTracks[_12b].clips.numItems && _12a.length < 40; _12c++) { _12d = _129.videoTracks[_12b].clips[_12c]; if (_12d.isSelected() && !cbNous(_12d)) { _12f++; _12e = cbPlan(_12d, _12b, _12g); if (_12e.P.length) _12a.push(_12e); } }
for (_12b = _129.videoTracks.numTracks - 1; _12b >= 0 && !_12f && !_12a.length; _12b--) if (!_129.videoTracks[_12b].isMuted()) for (_12c = 0; _12c < _129.videoTracks[_12b].clips.numItems; _12c++) { _12d = _129.videoTracks[_12b].clips[_12c]; if (Number(_12d.start.ticks) <= _12g && Number(_12d.end.ticks) > _12g && !cbNous(_12d) && !rtOff(_12d)) { _12e = cbPlan(_12d, _12b, _12g); if (_12e.P.length) { _12a.push(_12e); break; } } }
return rtJson({ id: _129.sequenceID, im: Number(_129.timebase), choix: _12f, L: _12a });
} catch (_12h) { return rtJson({ err: _12h.toString() + " (ligne " + _12h.line + ")" }); }
}
function cbPose(_12i) {
try {
var _12j = app.project.activeSequence; if (!_12j || _12j.sequenceID !== _12i.id) return "ERR:La séquence a changé."; var _12k = _12j.videoTracks[_12i.p].clips, _12l = null, _12m, _12n, _12o = 0; for (_12m = 0; _12m < _12k.numItems; _12m++) if (String(_12k[_12m].start.ticks) === String(_12i.s)) _12l = _12k[_12m];
var _12p = _12l && _12l.components[_12i.c]; if (!_12p || _12p.matchName !== _12i.m) return "ERR:Le plan a changé, recommence."; var _12q = _12p.properties[_12i.i], _12r = Number(_12j.timebase) / 4;
function _12s(_132) { var _133 = new Time(); _133.ticks = String(Math.round(_132)); return _133; }
var _12t = _12q.getKeys(), _12u = []; for (_12n = 0; _12n < _12t.length; _12n++) _12u.push(Number(_12t[_12n].ticks));
try {
for (_12m = 0; _12m < _12i.S.length; _12m++) { var _12v = _12i.S[_12m], _12w = Number(_12v[0]), _12x = Number(_12v[1]), _12y = false; for (_12n = 0; _12n < _12u.length; _12n++) if (_12u[_12n] > _12w + _12r && _12u[_12n] < _12x - _12r) { _12y = true; break; } if (_12y) _12q.removeKeyRange(_12s(_12w + _12r), _12s(_12x - _12r), false); for (_12n = 0; _12n < _12v[2].length; _12n++) { var _12z = _12s(_12v[2][_12n][0]); _12q.addKey(_12z); _12q.setValueAtKey(_12z, _12v[2][_12n][1], false); _12o++; } }
} catch (_134) {
for (_12n = 0; _12n <= _12m && _12n < _12i.S.length; _12n++) try { _12q.removeKeyRange(_12s(Number(_12i.S[_12n][0]) + _12r), _12s(Number(_12i.S[_12n][1]) - _12r), false); } catch (_135) {} throw _134;
}
_12t = _12q.getKeys(); _12q.setValueAtKey(_12t[0], _12q.getValueAtKey(_12t[0]), true); var _130 = []; for (_12n = 0; _12n < _12t.length; _12n++) { var _131 = _12q.getValueAtKey(_12t[_12n]); _130.push([String(_12t[_12n].ticks), typeof _131 === "number" ? _131 : [_131[0], _131[1]]]); } return "OK:" + rtJson(_130);
} catch (_136) { return "ERR:" + _136.toString() + " (ligne " + _136.line + ")"; }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_137) { return _137.name.indexOf(D3_NOM) === 0 || _137.name.indexOf(D3_FOND) === 0; }
function d3Sous(_138) {
var _139 = Number(_138.getPlayerPosition().ticks), _13a, _13b, _13c, _13d = null, _13e = null, _13f = rtParNom(_138, [D3_NOM, D3_FOND]), _13g; if (!_13f.length) return null;
function _13h(_13m) { return _13m.nom.indexOf(D3_NOM) === 0; }
for (_13c = 0; _13c < 2 && !_13d; _13c++) for (_13a = 0; _13a < _13f.length; _13a++) { _13b = _13f[_13a].c; if (_13h(_13f[_13a]) && (_13c ? Number(_13b.start.ticks) <= _139 && Number(_13b.end.ticks) > _139 : _13b.isSelected())) { _13d = _13f[_13a]; break; } }
for (_13a = 0, _13c = null; _13a < _13f.length && !_13c; _13a++) if (!_13h(_13f[_13a]) && _13f[_13a].c.isSelected()) _13c = _13f[_13a].c;
if (_13c && !(_13d && _13d.c.isSelected())) for (_13a = 0, _13g = null; _13a < _13f.length; _13a++) if (_13h(_13f[_13a]) && String(_13f[_13a].c.start.ticks) === String(_13c.start.ticks) && (!_13g || _13g.p === _13f[_13a].p)) _13d = _13g = _13f[_13a];
if (!_13d) return null;
var _13i = [_13d.c], _13j = /\((\d+)\/(\d+)\)$/.exec(_13d.c.name), _13k = true, _13l;
while (_13j && _13k) { _13k = false; for (_13a = 0; _13a < _13f.length; _13a++) { if (_13f[_13a].p !== _13d.p || !_13h(_13f[_13a])) continue; _13b = _13f[_13a].c; _13l = /\((\d+)\/(\d+)\)$/.exec(_13f[_13a].nom); if (!_13l || _13l[2] !== _13j[2]) continue; if (String(_13b.end.ticks) === String(_13i[0].start.ticks) && Number(_13l[1]) === Number(/\((\d+)\//.exec(_13i[0].name)[1]) - 1) { _13i.unshift(_13b); _13k = true; } else if (String(_13b.start.ticks) === String(_13i[_13i.length - 1].end.ticks) && Number(_13l[1]) === Number(/\((\d+)\//.exec(_13i[_13i.length - 1].name)[1]) + 1) { _13i.push(_13b); _13k = true; } } }
for (_13a = 0; _13a < _13f.length && !_13e; _13a++) if (_13f[_13a].p < _13d.p && !_13h(_13f[_13a]) && String(_13f[_13a].c.start.ticks) === String(_13i[0].start.ticks)) _13e = _13f[_13a];
return { o: { c: _13i[0], p: _13d.p }, f: _13e, S: _13i };
}
function d3Info() {
try {
var _13n = app.project.activeSequence; if (!_13n) return rtJson({ err: "Ouvre une séquence d'abord." }); var _13o = "", _13p = d3Sous(_13n); try { _13o = new File(rtChemin(app.project.path)).parent.fsName; } catch (_13q) {}
return rtJson({ id: _13n.sequenceID, w: Number(_13n.frameSizeHorizontal), h: Number(_13n.frameSizeVertical), fps: RT_TICKS / Number(_13n.timebase), dossier: _13o, sur: _13p ? _13p.o.c.name : "", vs: _13p ? String(_13p.o.c.start.ticks) : "", pos: String(_13n.getPlayerPosition().ticks), modele: !!rtModele(_13n) });
} catch (_13r) { return rtJson({ err: _13r.toString() + " (ligne " + _13r.line + ")" }); }
}
function d3Suit(_13s) {
try {
var _13t = app.project.activeSequence, _13u, _13v = null, _13w, _13x; if (!_13t) return "NON"; try { _13u = _13t.getSelection(); if (_13u && _13u.length) _13v = _13u[0]; } catch (_13y) {}
_13w = _13t.sequenceID + "|" + _13t.getPlayerPosition().ticks + "|" + (_13v ? _13v.nodeId + "|" + _13v.start.ticks + "|" + _13u.length : ""); if (_13w === _13s) return "=";
_13x = d3Sous(_13t); return rtJson({ cle: _13w, seq: _13t.sequenceID, pos: _13t.getPlayerPosition().seconds, im: Number(_13t.timebase) / RT_TICKS, sur: _13x ? { id: String(_13x.S[0].nodeId), nom: _13x.S[0].name, t0: _13x.S[0].start.seconds, choisi: !!(_13v && d3Est(_13v)) } : null });
} catch (_13z) { return "NON"; }
}
function d3Audio(_140, _141) {
try {
var _142 = app.project.activeSequence, _143 = [], _144 = {}, _145, _146, _147, _148, _149, _14a; for (_145 = 0; _145 < _142.audioTracks.numTracks; _145++) { if (_142.audioTracks[_145].isMuted()) continue;
for (_146 = 0; _146 < _142.audioTracks[_145].clips.numItems; _146++) { _147 = _142.audioTracks[_145].clips[_146]; if (_147.start.seconds >= _141 || _147.end.seconds <= _140 || rtOff(_147)) continue; _148 = ""; try { _148 = rtChemin(_147.projectItem.getMediaPath()); } catch (_14b) {} if (!_148) continue; _149 = _148 + "|" + _147.start.ticks; if (_144[_149]) continue; _144[_149] = 1; _14a = 1; try { _14a = Number(_147.getSpeed()) || 1; } catch (_14c) {} _143.push({ f: _148, a: _147.start.seconds, b: _147.end.seconds, e: _147.inPoint.seconds * _14a, v: _14a }); } }
return rtJson({ L: _143 });
} catch (_14d) { return "ERR:" + _14d.toString(); }
}
function d3Retire(_14e) { for (var _14f = _14e.S.length - 1; _14f >= 0; _14f--) _14e.S[_14f].remove(false, false); if (_14e.f) _14e.f.c.remove(false, false); }
function d3Item(_14g) {
var _14h = app.project.rootItem, _14i = null, _14j, _14k = new File(_14g).fsName; for (_14j = 0; _14j < _14h.children.numItems; _14j++) if (_14h.children[_14j].name === "RED 3D" && _14h.children[_14j].type === 2) _14i = _14h.children[_14j];
if (!_14i) _14i = _14h.createBin("RED 3D");
function _14l() { for (var _14n = _14i.children.numItems - 1; _14n >= 0; _14n--) try { if (rtMeme(_14i.children[_14n].getMediaPath(), _14k)) return _14i.children[_14n]; } catch (_14o) {} return null; }
var _14m = _14l(); if (_14m) return _14m; if (!new File(_14g).exists) return null; app.project.importFiles([_14k], true, _14i, false); return _14l();
}
function d3Vue(_14p) {
var _14q = app.project.activeSequence, _14r = null, _14s = "OK"; if (!_14q) return "ERR:Ouvre une séquence d'abord.";
try {
var _14t = Number(_14q.timebase), _14u = Number(_14q.getPlayerPosition().ticks), _14v, _14w, _14x = [], _14y, _14z, _150, _151, _152 = rtParNom(_14q, [D3_NOM, D3_FOND]);
for (_14v = _152.length - 1; _14v >= 0; _14v--) { _14w = _152[_14v].c; if (!rtOff(_14w)) _14x.push([Number(_14w.start.ticks), Number(_14w.end.ticks)]); }
function _153(_154) { for (var _155 = 0; _155 < _14x.length; _155++) if (_14x[_155][0] <= _154 && _14x[_155][1] > _154) return _14x[_155]; return null; }
for (_14z = 0; _14z < 2; _14z++) { _14y = _14u; _150 = 0; while ((_151 = _153(_14y)) && _150++ < 200) _14y = _14z ? _151[1] : _151[0] - _14t; if (_14y >= 0 && _14y < Number(_14q.end) && !_153(_14y)) break; _14y = _14u; }
app.enableQE(); if (_14y !== _14u) { _14r = _14q.getPlayerPosition().ticks; _14q.setPlayerPosition(String(_14y)); }
lumPhoto(_14p);
} catch (_156) { _14s = "ERR:" + _156.toString(); }
if (_14r !== null) _14q.setPlayerPosition(_14r);
return _14s;
}
function d3Pistes(_157, _158, _159, _15a) {
var _15b = Number(_157.timebase), _15c = -1, _15d = [], _15e, _15f, _15g;
for (_15e = 0; _15e < _157.videoTracks.numTracks; _15e++) for (_15f = 0; _15f < _157.videoTracks[_15e].clips.numItems; _15f++) { _15g = _157.videoTracks[_15e].clips[_15f]; if (Number(_15g.start.ticks) < _159 - _15b / 2 && Number(_15g.end.ticks) > _158 + _15b / 2) _15c = _15e; }
for (_15e = _15c + 1; _15e < _157.videoTracks.numTracks && _15d.length < _15a; _15e++) if (!_157.videoTracks[_15e].isLocked() && !_157.videoTracks[_15e].isMuted()) _15d.push(_15e);
while (_15d.length < _15a) { app.enableQE(); var _15h = _157.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _15h, 0); if (_157.videoTracks.numTracks <= _15h) return null; _15d.push(_15h); }
return _15d;
}
function d3Scene(_15i) {
var _15j = null, _15k;
try {
var _15l = app.project.activeSequence, _15m, _15n; if (!_15l || _15l.sequenceID !== _15i.id) return "ERR:La séquence a changé."; var _15o = d3Item(_15i.fo); if (!_15o) return "ERR:Fichier de la scène introuvable.";
var _15p = Number(_15l.timebase), _15q = Math.round(Number(_15l.getPlayerPosition().ticks) / _15p) - _15i.avance, _15r = _15q * _15p, _15s, _15t, _15u, _15v, _15w;
if (_15i.remplace) { _15n = d3Sous(_15l); if (!_15n) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _15r = Number(_15n.o.c.start.ticks); }
else if (_15q < 0) return "ERR:Il manque " + (-_15q) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_15n) d3Retire(_15n);
_15s = _15r + _15i.n * _15p; _15t = d3Pistes(_15l, _15r, _15s, 1); if (!_15t) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15u = _15l.videoTracks[_15t[0]];
_15o.setInPoint(0, 4); _15o.setOutPoint((_15i.n * _15p - _15p / 4) / RT_TICKS, 4); _15u.overwriteClip(_15o, rtT(_15r)); for (_15k = 0; _15k < _15u.clips.numItems; _15k++) if (Math.abs(Number(_15u.clips[_15k].start.ticks) - _15r) < _15p / 2) _15j = _15u.clips[_15k];
if (!_15j) return "ERR:Scène non posée."; _15j.end = rtT(_15s); if (Math.abs(Number(_15j.end.ticks) - _15s) > _15p) throw new Error("Longueur refusée par Premiere."); _15j.name = D3_NOM + _15i.nom;
if (_15i.fondu > 0) { _15v = _15j.components[0].properties[0]; _15v.setTimeVarying(true); for (_15k = 0; _15k < 2; _15k++) { _15w = new Time(); _15w.ticks = String(Math.round(Number(_15j.inPoint.ticks) + (_15k ? _15i.n - 1 : Math.max(0, _15i.n - 1 - _15i.fondu)) * _15p)); _15v.addKey(_15w); _15v.setValueAtKey(_15w, _15k ? 0 : 100, false); } }
try { var _15x = _15l.getSelection(); for (_15m = 0; _15x && _15m < _15x.length; _15m++) _15x[_15m].setSelected(false, false); } catch (_15y) {} _15j.components[1].properties[1].setValue(_15i.ech, true);
return "OK:" + _15t[0];
} catch (_15z) { if (_15j) try { _15j.remove(false, false); } catch (_160) {} return "ERR:" + _15z.toString() + " (ligne " + _15z.line + ")"; }
}
function d3Pose(_161) {
var _162 = [];
try {
var _163 = app.project.activeSequence, _164, _165, _166; if (!_163 || _163.sequenceID !== _161.id) return "ERR:La séquence a changé.";
var _167, _168, _169 = _161.ff ? d3Item(_161.ff) : (_161.deco ? rtModele(_163) : null); for (_164 = 0; _164 < _161.L.length; _164++) if (!(_161.L[_164].it = d3Item(_161.L[_164].fo))) return "ERR:Fichier de l'objet introuvable : " + _161.L[_164].nom; if (_161.ff && !_169) return "ERR:Fichier du fond introuvable."; if (_161.deco && !_169) return "ERR:Calque modèle absent."; if (_161.deco) rtRepere(_169);
var _16a = Number(_163.timebase), _16b = RT_TICKS, _16c = Math.round(Number(_161.pos || _163.getPlayerPosition().ticks) / _16a) * _16a, _16d = _161.n, _16e = null, _16f = [], _16g = [];
if (_161.remplace) { var _16h = d3Sous(_163); if (!_16h) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_161.vs && String(_16h.o.c.start.ticks) !== _161.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _16c = Number(_16h.o.c.start.ticks); try { _16e = _16h.o.c.components[1].properties[0].isTimeVarying() ? null : _16h.o.c.components[1].properties[0].getValue(); } catch (_172) {} d3Retire(_16h); }
var _16i = _16c + _16d * _16a;
var _16j = _169 ? 2 : 1; _16f = d3Pistes(_163, _16c, _16i, _16j); if (!_16f) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _16k(_173, _174, _175, _176, _177, _178) {
var _179 = _16c + _177 * _16a, _17a; _17a = _179 + _178 * _16a;
_173.setInPoint(_176, 4); _173.setOutPoint(_176 + (_178 * _16a - _16a / 4) / _16b, 4); var _17b = _163.videoTracks[_174], _17c = null, _17d; _17b.overwriteClip(_173, rtT(_179)); for (_17d = 0; _17d < _17b.clips.numItems; _17d++) if (Math.abs(Number(_17b.clips[_17d].start.ticks) - _179) < _16a / 2) _17c = _17b.clips[_17d];
if (!_17c) throw new Error("Objet non posé."); _162.push(_17c); _17c.end = rtT(_17a); if (Math.abs(Number(_17c.end.ticks) - _17a) > _16a) throw new Error("Longueur refusée par Premiere."); _17c.name = _175; return _17c;
}
function _16l(_17e, _17f, _17g) { var _17h = coEffet(RT_FX[_17g][1]), _17i = _17h ? coPoseFx(_17e, _17f, _17h) : null; if (!_17i || _17i.matchName !== RT_FX[_17g][0]) { _16g.push(RT_FX[_17g][1][0]); return null; } return _17i; }
function _16m(_17j) { for (var _17k = 1; _17k < _168.length; _17k++) if (Math.abs(_168[_17k][_17j] - _168[0][_17j]) > 1e-3) return true; return false; }
function _16n(_17l, _17m, _17n, _17o) {
var _17p = Number(_17m.inPoint.ticks), _17q, _17r, _17s = false; for (_17q = 0; _17q < _17n.length; _17q++) if (_16m(_17n[_17q])) _17s = true; if (!_17s) { _17l.setValue(_17o(_168[0]), false); return; }
_17l.setTimeVarying(true); for (_17q = 0; _17q < _168.length; _17q++) { _17r = new Time(); _17r.ticks = String(Math.round(_17p + _168[_17q][0] * _16a)); _17l.addKey(_17r); _17l.setValueAtKey(_17r, _17o(_168[_17q]), false); }
}
function _16o(_17t, _17u) { if (!_16m(6) && !(_168[0][6] > 0)) return; var _17v = _16l(_17t, _17u, "teinte"); if (!_17v) return; _17v.properties[0].setColorValue(255, 255, 255, 255, false); _17v.properties[1].setColorValue(255, 255, 255, 255, false); _16n(_17v.properties[2], _17t, [6], function (_17w) { return _17w[6]; }); }
if (_161.deco) {
var _16p = _16k(_169, _16f[0], D3_FOND, RT_REPERE, 0, _16d), _16q;
function _16r(_17x, _17y) { var _17z = Number(_16p.inPoint.ticks), _180 = _161.deco.K, _181, _182; if (_16d < 3) { _17x.setValue(_17y(1), false); return; } _17x.setTimeVarying(true); for (_181 = 0; _181 < _180.length; _181++) { if (_181 && _181 < _180.length - 1 && _180[_181 - 1] === _180[_181] && _180[_181 + 1] === _180[_181]) continue; _182 = new Time(); _182.ticks = String(Math.round(_17z + _181 * _16a)); _17x.addKey(_182); _17x.setValueAtKey(_182, _17y(_180[_181]), false); } }
if (_161.deco.sombre > 0 && (_16q = _16l(_16p, _16f[0], "niveaux"))) { _16r(_16q.properties[2], function (_183) { return 16 * _183 * _161.deco.sombre; }); _16r(_16q.properties[3], function (_184) { return 255 - 239 * _184 * _161.deco.sombre; }); }
if (_161.deco.flou > 0 && (_16q = _16l(_16p, _16f[0], "flou"))) { _16q.properties[2].setValue(true, false); _16r(_16q.properties[0], function (_185) { return _185 * _161.deco.flou; }); }
} else if (_169) { _168 = _161.K; var _16s = _16k(_169, _16f[0], D3_FOND, 0, 0, _16d), _16t = _16s.components[1].properties[1], _16u = Number(_16s.inPoint.ticks), _16v, _16w; _16o(_16s, _16f[0]); if (_16d < 3) _16t.setValue(_161.echF * 1.04, false); else { _16t.setTimeVarying(true); for (_16v = 0; _16v < 2; _16v++) { _16w = new Time(); _16w.ticks = String(Math.round(_16u + _16v * (_16d - 1) * _16a)); _16t.addKey(_16w); _16t.setValueAtKey(_16w, _161.echF * (1.04 + _16v * 0.04 * _16d * _16a / _16b), false); } } }
var _16x = _16f[_16j - 1], _16y, _16z;
for (_167 = 0; _167 < _161.L.length; _167++) {
_168 = _161.L[_167].K; _16y = _16k(_161.L[_167].it, _16x, D3_NOM + _161.L[_167].nom, _161.deb || 0, _161.L[_167].d, _161.L[_167].n); _16y.components[1].properties[1].setValue(_161.ech, false); if (_16e) try { _16y.components[1].properties[0].setValue(_16e, false); } catch (_186) {}
if (_161.plein) { if (_16z = _16l(_16y, _16x, "teinte")) { _16z.properties[0].setColorValue(255, _161.plein[0], _161.plein[1], _161.plein[2], false); _16z.properties[1].setColorValue(255, _161.plein[0], _161.plein[1], _161.plein[2], false); _16z.properties[2].setValue(100, false); } }
else if (_161.reflet > 0 && (_16z = _16l(_16y, _16x, "teinte"))) { _16z.properties[0].setColorValue(255, 0, 0, 0, false); _16z.properties[1].setColorValue(255, _161.coul[0], _161.coul[1], _161.coul[2], false); _16z.properties[2].setValue(_161.reflet, false); }
_16o(_16y, _16x);
if (_16m(7) && (_16z = _16l(_16y, _16x, "flou"))) _16n(_16z.properties[0], _16y, [7], function (_187) { return _187[7]; });
if (_161.ombre > 0 && (_16z = _16l(_16y, _16x, "ombre"))) { _16z.properties[0].setColorValue(255, 0, 0, 0, false); _16z.properties[1].setValue(_161.ombre * 2.55, false); _16z.properties[2].setValue(180 - (_161.miroir ? -1 : 1) * (_161.angle || 0), false); _16z.properties[3].setValue(28, false); _16z.properties[4].setValue(60, false); }
if ((_16m(1) || _16m(2) || _16m(3) || _16m(4) || _16m(8) || Math.abs(_168[0][8] - 1) > 0.001 || Math.abs(_168[0][3] - 100) > 0.01 || Math.abs(_168[0][4]) > 0.01 || _168[0][1] || _168[0][2] || _161.miroir) && (_16z = _16l(_16y, _16x, "transfo"))) {
_16z.properties[0].setValue([0.5, 0.5], false); _16z.properties[2].setValue(false, false); _16z.properties[9].setValue(false, false); _16z.properties[10].setValue(200, false);
_16n(_16z.properties[1], _16y, [1, 2], function (_188) { return [0.5 + _188[1], 0.5 + _188[2]]; }); _16n(_16z.properties[3], _16y, [3], function (_189) { return Math.max(0.01, _189[3]); }); _16n(_16z.properties[4], _16y, [3, 8], function (_18a) { var _18b = _18a[3] * _18a[8] * (_161.miroir ? -1 : 1); return Math.abs(_18b) < 0.01 ? 0.01 : _18b; }); _16n(_16z.properties[7], _16y, [4], function (_18c) { return _18c[4]; });
}
if (_16m(5)) _16n(_16y.components[0].properties[0], _16y, [5], function (_18d) { return _18d[5]; });
}
try { var _170 = _163.getSelection(); for (_164 = 0; _170 && _164 < _170.length; _164++) _170[_164].setSelected(false, false); } catch (_18e) {} _16y.components[1].properties[1].setValue(_161.ech, true);
for (_164 = _16g.length - 1; _164 > 0; _164--) for (_165 = 0; _165 < _164; _165++) if (_16g[_165] === _16g[_164]) { _16g.splice(_164, 1); break; } return "OK:" + _16x + "/" + _16g.join(", ");
} catch (_18f) { for (var _171 = 0; _171 < _162.length; _171++) try { _162[_171].remove(false, false); } catch (_18g) {} return "ERR:" + _18f.toString() + " (ligne " + _18f.line + ")"; }
}
function d3Enleve() {
try { var _18h = app.project.activeSequence; if (!_18h) return "ERR:Ouvre une séquence d'abord."; var _18i = d3Sous(_18h); if (!_18i) return "OK:0"; d3Retire(_18i); return "OK:" + _18i.S.length; } catch (_18j) { return "ERR:" + _18j.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_18k) { return _18k.name.indexOf(PO_NOM) === 0 || _18k.name.indexOf(PO_OVE) === 0 || _18k.name.indexOf(PO_REG) === 0 || _18k.name.indexOf(SIL_NOM) === 0; }
function poSous(_18l) {
var _18m = Number(_18l.getPlayerPosition().ticks), _18n = null, _18o, _18p, _18q, _18r, _18s = true, _18t = rtParNom(_18l, [PO_NOM, PO_OVE]);
for (_18o = 0; _18o < 2 && !_18n; _18o++) for (_18p = 0; _18p < _18t.length; _18p++) { _18q = _18t[_18p].c; if (_18o ? Number(_18q.start.ticks) <= _18m && Number(_18q.end.ticks) > _18m : _18q.isSelected()) { _18n = _18t[_18p]; break; } }
if (!_18n) return null; _18r = [_18n.c];
while (_18s) { _18s = false; for (_18p = 0; _18p < _18t.length; _18p++) { _18q = _18t[_18p].c; if (_18t[_18p].p !== _18n.p || _18t[_18p].nom !== _18n.nom || _18q.projectItem.nodeId !== _18n.c.projectItem.nodeId) continue; if (String(_18q.end.ticks) === String(_18r[0].start.ticks)) { _18r.unshift(_18q); _18s = true; } else if (String(_18q.start.ticks) === String(_18r[_18r.length - 1].end.ticks)) { _18r.push(_18q); _18s = true; } } }
return { S: _18r, p: _18n.p, R: poRegardDe(_18l, _18r, _18n.p) };
}
function poRegardDe(_18u, _18v, _18w) {
if (_18v[0].name.indexOf(PO_OVE) !== 0) return null; var _18x = PO_REG + _18v[0].name.slice(PO_OVE.length), _18y = Number(_18v[0].start.ticks), _18z = Number(_18v[_18v.length - 1].end.ticks), _190 = rtParNom(_18u, [_18x]), _191, _192, _193, _194, _195 = null;
for (_191 = 0; _191 < _190.length; _191++) { _192 = _190[_191].c; if (_190[_191].p >= _18w || _192.name !== _18x || !rtAdj(_192)) continue; _193 = Number(_192.start.ticks); _194 = Number(_192.end.ticks); if (Math.min(_18z, _194) - Math.max(_18y, _193) > (_194 - _193) / 2 && (!_195 || _190[_191].p > _195.p)) _195 = _190[_191]; }
return _195;
}
function poTemps(_196, _197) {
var _198 = {}, _199 = null, _19a, _19b, _19c, _19d, _19e, _19f, _19g; _197 /= RT_TICKS;
for (_19b = 0; _19b < _196.audioTracks.numTracks; _19b++) for (_19c = 0; _19c < _196.audioTracks[_19b].clips.numItems; _19c++) { _19d = _196.audioTracks[_19b].clips[_19c]; _19e = ""; try { _19e = String(_19d.projectItem.getMediaPath()); } catch (_19h) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_19e) || _19d.name.indexOf(SFX_NOM) === 0 || rtOff(_19d)) continue; if (!_198[_19e]) _198[_19e] = { d: 0, L: [] }; _198[_19e].d += _19d.end.seconds - _19d.start.seconds; _198[_19e].L.push(_19d); }
for (_19a in _198) if (_198.hasOwnProperty(_19a) && _198[_19a].d >= 8 && (!_199 || _198[_19a].d > _199.d)) _199 = _198[_19a]; if (!_199) return _197;
for (_19b = 0; _19b < _199.L.length; _19b++) { _19d = _199.L[_19b]; _19g = _19d.start.seconds <= _197 + .001 ? _197 - _19d.start.seconds : 1e6 + _19d.start.seconds - _197; if (!_19f || (_19d.end.seconds > _197 ? _19g : _19g + 1e5) < _19f.d) _19f = { d: _19d.end.seconds > _197 ? _19g : _19g + 1e5, c: _19d }; }
return Math.max(0, _19f.c.inPoint.seconds + _197 - _19f.c.start.seconds);
}
function poRegard(_19i, _19j, _19k, _19l, _19m) {
var _19n = rtModele(_19i), _19o = Number(_19i.timebase), _19p = _19i.videoTracks[_19k], _19q = null, _19r, _19s, _19t, _19u, _19v, _19w, _19x; if (!_19n) throw new Error("Calque modèle absent.");
for (_19r = 0; _19r < _19j.fx.length; _19r++) if (!coEffet(_19j.fx[_19r].noms)) throw new Error("Effet absent de ce Premiere : " + _19j.fx[_19r].noms[0]);
_19n.setInPoint(0, 4); _19n.setOutPoint((_19m - _19l) / RT_TICKS, 4); _19p.overwriteClip(_19n, rtT(_19l)); for (_19r = 0; _19r < _19p.clips.numItems; _19r++) if (Math.abs(Number(_19p.clips[_19r].start.ticks) - _19l) < _19o / 2) _19q = _19p.clips[_19r]; if (!_19q) throw new Error("Calque d'effets non posé.");
try {
_19q.name = PO_REG + _19j.nom; if (Math.abs(Number(_19q.end.ticks) - _19m) > _19o / 2) _19q.end = rtT(_19m);
for (_19r = 0; _19r < _19j.fx.length; _19r++) {
_19v = _19j.fx[_19r]; _19t = coPoseFx(_19q, _19k, coEffet(_19v.noms)); if (!_19t || _19t.matchName !== _19v.m) throw new Error("Effet non posé : " + _19v.noms[0]);
for (_19s = 0; _19v.v && _19s < _19v.v.length; _19s++) _19t.properties[_19v.v[_19s][0]].setValue(_19v.v[_19s][1], false);
for (_19s = 0; _19v.coul && _19s < _19v.coul.length; _19s++) _19t.properties[_19v.coul[_19s][0]].setColorValue(255, _19v.coul[_19s][1], _19v.coul[_19s][2], _19v.coul[_19s][3], false);
for (_19s = 0; _19v.anim && _19s < _19v.anim.length; _19s++) { _19w = _19t.properties[_19v.anim[_19s][0]]; _19w.setTimeVarying(true); for (_19u = 0; _19u < _19v.anim[_19s][1].length; _19u++) { _19x = new Time(); _19x.seconds = _19q.inPoint.seconds + _19v.anim[_19s][1][_19u][0] * _19o / RT_TICKS; _19w.addKey(_19x); _19w.setValueAtKey(_19x, _19v.anim[_19s][1][_19u][1], false); } }
}
_19q.components[0].properties[0].setValue(_19j.op, true);
} catch (_19y) { _19q.remove(false, false); throw _19y; }
return _19q;
}
function poIci() {
try { var _19z = app.project.activeSequence, _1a0 = Number(_19z.getPlayerPosition().ticks), _1a1 = "OK:", _1a2, _1a3, _1a4; for (_1a2 = 0; _1a2 < _19z.videoTracks.numTracks; _1a2++) for (_1a3 = 0; _1a3 < _19z.videoTracks[_1a2].clips.numItems; _1a3++) { _1a4 = _19z.videoTracks[_1a2].clips[_1a3]; if (Number(_1a4.start.ticks) <= _1a0 && Number(_1a4.end.ticks) > _1a0 && !rtOff(_1a4)) { if (lumEst(_1a4)) _1a1 += "L"; else if (poEst(_1a4)) _1a1 += "P"; } } return _1a1; } catch (_1a5) { return "OK:"; }
}
function poInfo() {
try {
var _1a6 = app.project.activeSequence, _1a7, _1a8 = ""; if (!_1a6) return "NON"; _1a7 = poSous(_1a6); if (!_1a7) return "RIEN"; try { _1a8 = new File(_1a7.S[0].projectItem.getMediaPath()).name; } catch (_1a9) {}
return rtJson({ nom: _1a7.S[0].name, f: decodeURIComponent(_1a8), s: String(_1a7.S[0].start.ticks), e: String(_1a7.S[_1a7.S.length - 1].end.ticks), op: Number(_1a7.S[0].components[0].properties[0].getValue()) });
} catch (_1aa) { return "NON"; }
}
function poItem(_1ab, _1ac, _1ad) {
var _1ae = app.project.rootItem, _1af = null, _1ag, _1ah = new File(_1ab).fsName, _1ai, _1aj, _1ak = _1ac ? "RED PARTICULES" : "RED OVERLAYS"; for (_1ag = 0; _1ag < _1ae.children.numItems; _1ag++) if (_1ae.children[_1ag].name === _1ak && _1ae.children[_1ag].type === 2) _1af = _1ae.children[_1ag];
if (!_1af) _1af = _1ae.createBin(_1ak);
function _1al() { for (var _1am = _1af.children.numItems - 1; _1am >= 0; _1am--) try { if (rtMeme(_1af.children[_1am].getMediaPath(), _1ah)) return _1af.children[_1am]; } catch (_1an) {} return null; }
_1ai = _1al(); if (_1ai) return _1ai; if (!new File(_1ab).exists) return null; app.project.importFiles([_1ah], true, _1af, !!_1ac); _1ai = _1al(); if (!_1ai) return null;
if (_1ac) { _1aj = _1ai.getFootageInterpretation(); if (Math.abs(_1aj.frameRate - _1ad) > 0.0005) { _1aj.frameRate = _1ad; _1ai.setFootageInterpretation(_1aj); } }
try { _1ai.setScaleToFrameSize(); } catch (_1ao) {}
return _1ai;
}
function poPose(_1ap) {
var _1aq = [], _1ar, _1as = "", _1at = -1;
try {
var _1au = app.project.activeSequence, _1av, _1aw, _1ax, _1ay, _1az, _1b0, _1b1, _1b2, _1b3, _1b4, _1b5, _1b6; if (!_1au || _1au.sequenceID !== _1ap.id) return "ERR:La séquence a changé."; _1aw = Number(_1au.timebase);
_1b4 = poItem(_1ap.f, _1ap.suite, RT_TICKS / _1aw); if (!_1b4) return "ERR:Fichier introuvable."; _1ax = Number(_1ap.s); _1ay = Number(_1ap.e);
if (_1ap.suite) _1b0 = _1ap.n; else { try { _1b4.clearInPoint(); _1b4.clearOutPoint(); } catch (_1b9) {} _1b0 = Math.floor((_1b4.getOutPoint().seconds - _1b4.getInPoint().seconds) * RT_TICKS / _1aw + 0.01); } if (!(_1b0 > 0)) return "ERR:Durée du fichier illisible.";
if ((_1ay - _1ax) / _1aw / _1b0 > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1ap.remplace) { _1av = poSous(_1au); if (!_1av) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1ap.vs && (String(_1av.S[0].start.ticks) !== _1ap.vs || String(_1av.S[_1av.S.length - 1].end.ticks) !== _1ap.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1b1 = _1av.p; _1b2 = _1au.videoTracks[_1b1]; _1b6 = _1b2.isLocked() || !!_1ap.regard && !_1av.R; if (_1av.R) { _1at = _1av.R.p; if (_1au.videoTracks[_1at].isLocked()) return "ERR:La piste V" + (_1at + 1) + " est verrouillée."; } for (_1b3 = 0; _1b3 < _1b2.clips.numItems; _1b3++) if (Number(_1b2.clips[_1b3].start.ticks) < _1ay - _1aw / 2 && Number(_1b2.clips[_1b3].end.ticks) > _1ax + _1aw / 2) { for (_1az = 0, _1ar = false; _1az < _1av.S.length; _1az++) if (_1av.S[_1az].nodeId === _1b2.clips[_1b3].nodeId) _1ar = true; if (!_1ar) _1b6 = true; } _1ar = null;
for (_1b3 = _1av.S.length - 1; _1b3 >= 0; _1b3--) _1av.S[_1b3].remove(false, false); if (_1av.R) _1av.R.c.remove(false, false); _1as = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1b6) { _1b1 = d3Pistes(_1au, _1ax, _1ay, _1ap.regard ? 2 : 1); if (!_1b1) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1as; _1at = _1b1[0]; _1b1 = _1b1[_1b1.length - 1]; } }
else { _1b1 = d3Pistes(_1au, _1ax, _1ay, _1ap.regard ? 2 : 1); if (!_1b1) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1at = _1b1[0]; _1b1 = _1b1[_1b1.length - 1]; }
_1b2 = _1au.videoTracks[_1b1]; try { var _1b7 = _1au.getSelection(); for (_1b3 = 0; _1b7 && _1b3 < _1b7.length; _1b3++) _1b7[_1b3].setSelected(false, false); } catch (_1ba) {}
if (_1ap.regard) { _1ap.regard.nom = _1ap.nom; _1ap.regard.op = _1ap.op; _1aq.push(poRegard(_1au, _1ap.regard, _1at, _1ax, _1ay)); }
var _1b8 = _1ap.regard ? Math.round(poTemps(_1au, _1ax) * RT_TICKS / _1aw) % _1b0 : 0;
for (_1az = _1ax; _1az < _1ay - _1aw / 2; _1az = _1b5, _1b8 = 0) {
_1b5 = Math.min(_1ay, _1az + (_1b0 - _1b8) * _1aw); _1b4.setInPoint((_1b8 + (_1b8 ? .25 : 0)) * _1aw / RT_TICKS, 4); _1b4.setOutPoint((_1b8 * _1aw + _1b5 - _1az - _1aw / 4) / RT_TICKS, 4); _1b2.overwriteClip(_1b4, rtT(_1az)); _1ar = null; for (_1b3 = 0; _1b3 < _1b2.clips.numItems; _1b3++) if (Math.abs(Number(_1b2.clips[_1b3].start.ticks) - _1az) < _1aw / 2) _1ar = _1b2.clips[_1b3];
if (!_1ar) throw new Error("Calque non posé."); _1aq.push(_1ar); _1ar.end = rtT(_1b5); if (Math.abs(Number(_1ar.end.ticks) - _1b5) > _1aw) throw new Error("Longueur refusée par Premiere.");
_1ar.name = (_1ap.suite ? PO_NOM : PO_OVE) + _1ap.nom; _1ar.components[0].properties[1].setValue(_1ap.fus, false); _1ar.components[0].properties[0].setValue(_1ap.op, false); _1ar.components[1].properties[1].setValue(_1ap.ech, _1b5 >= _1ay - _1aw / 2);
}
return "OK:" + _1b1 + "/" + (_1aq.length - (_1ap.regard ? 1 : 0));
} catch (_1bb) { for (_1b6 = 0; _1b6 < _1aq.length; _1b6++) try { _1aq[_1b6].remove(false, false); } catch (_1bc) {} return "ERR:" + _1bb.toString() + " (ligne " + _1bb.line + ")." + _1as; }
}
function poEnleve() { try { var _1bd = app.project.activeSequence, _1be, _1bf; if (!_1bd) return "ERR:Ouvre une séquence d'abord."; _1be = poSous(_1bd); if (!_1be) return "OK:0"; for (_1bf = _1be.S.length - 1; _1bf >= 0; _1bf--) _1be.S[_1bf].remove(false, false); if (_1be.R) _1be.R.c.remove(false, false); return "OK:1"; } catch (_1bg) { return "ERR:" + _1bg.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1bh, _1bi) {
var _1bj = rtParNom(_1bh, [PAS_NOM]), _1bk, _1bl = Number(_1bh.timebase); for (_1bk = 0; _1bk < _1bj.length; _1bk++) if (Number(_1bj[_1bk].c.start.ticks) < _1bi + _1bl && Number(_1bj[_1bk].c.end.ticks) > _1bi - _1bl) return _1bj[_1bk]; return null;
}
function pasImages(_1bm, _1bn, _1bo, _1bp, _1bq, _1br) {
var _1bs = app.project.activeSequence, _1bt = [], _1bu = [], _1bv, _1bw, _1bx, _1by = "OK", _1bz = null, _1c0;
try {
if (!_1bs || _1bs.sequenceID !== _1bm) return "ERR:La séquence a changé."; _1bn = Number(_1bn); _1c0 = Number(_1bs.timebase); _1bv = rtParNom(_1bs, [PAS_NOM, "RED "]);
for (_1bw = 0; _1bw < _1bv.length; _1bw++) { _1bx = _1bv[_1bw].c; if ((_1bv[_1bw].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1bx)) && !rtOff(_1bx) && Number(_1bx.start.ticks) < _1bn + _1c0 && Number(_1bx.end.ticks) > _1bn - _1c0) { _1bx.disabled = true; _1bt.push(_1bx); } }
for (_1bw = 0; _1bw < _1bp; _1bw++) _1bu.push(_1bq + (_1bo + _1bw)); app.enableQE();
if (!rtSuite(_1bs, _1bn + _1bo * _1c0, _1bp, _1bu, "jpg", _1br)) { _1bz = _1bs.getPlayerPosition().ticks; for (_1bw = 0; _1bw < _1bp; _1bw++) { _1bs.setPlayerPosition(String(_1bn + (_1bo + _1bw) * _1c0)); lumPhoto(_1bu[_1bw], !_1br); } }
} catch (_1c1) { _1by = "ERR:" + _1c1.toString(); }
for (_1bw = 0; _1bw < _1bt.length; _1bw++) try { _1bt[_1bw].disabled = false; } catch (_1c2) {}
if (_1bz !== null) try { _1bs.setPlayerPosition(String(_1bz)); } catch (_1c3) {}
return _1by;
}
function pasPose(_1c4) {
var _1c5 = null;
try {
var _1c6 = app.project.activeSequence, _1c7, _1c8, _1c9, _1ca, _1cb, _1cc, _1cd, _1ce = false, _1cf, _1cg, _1ch; if (!_1c6 || _1c6.sequenceID !== _1c4.id) return "ERR:La séquence a changé."; _1c7 = Number(_1c6.timebase); _1ca = Number(_1c4.x);
for (_1cb = 0; _1cb < _1c6.videoTracks.numTracks && !_1ce; _1cb++) for (_1cc = 0; _1cc < _1c6.videoTracks[_1cb].clips.numItems; _1cc++) if (Math.abs(Number(_1c6.videoTracks[_1cb].clips[_1cc].start.ticks) - _1ca) < _1c7 / 2) { _1ce = true; break; }
if (!_1ce) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1ch = poItem(_1c4.f, true, RT_TICKS / _1c7); if (!_1ch) return "ERR:Film introuvable.";
_1c8 = _1ca + _1c4.de * _1c7; _1c9 = _1c8 + _1c4.n * _1c7; _1cf = pasLa(_1c6, _1ca); if (_1cf) _1cf.c.remove(false, false); _1cg = d3Pistes(_1c6, _1c8, _1c9, 1); if (!_1cg) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1cd = _1c6.videoTracks[_1cg[0]];
_1ch.setInPoint(0, 4); _1ch.setOutPoint((_1c4.n - .25) * _1c7 / RT_TICKS, 4); _1cd.overwriteClip(_1ch, rtT(_1c8)); for (_1cb = 0; _1cb < _1cd.clips.numItems; _1cb++) if (Math.abs(Number(_1cd.clips[_1cb].start.ticks) - _1c8) < _1c7 / 2) _1c5 = _1cd.clips[_1cb]; if (!_1c5) return "ERR:Passage non posé.";
_1c5.end = rtT(_1c9); if (Math.abs(Number(_1c5.end.ticks) - _1c9) > _1c7 / 2) { _1c5.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1c5.name = PAS_NOM + "dans l'objet";
try { var _1ci = _1c6.getSelection(); for (_1cb = 0; _1ci && _1cb < _1ci.length; _1cb++) _1ci[_1cb].setSelected(false, false); _1c5.setSelected(false, true); } catch (_1cj) {}
return "OK:" + _1cg[0];
} catch (_1ck) { try { if (_1c5) _1c5.remove(false, false); } catch (_1cl) {} return "ERR:" + _1ck.toString() + " (ligne " + _1ck.line + ")"; }
}
function pasEnleve(_1cm, _1cn) { try { var _1co = app.project.activeSequence, _1cp; if (!_1co || _1co.sequenceID !== _1cm) return "ERR:La séquence a changé."; _1cp = pasLa(_1co, Number(_1cn)); if (!_1cp) return "OK:0"; _1cp.c.remove(false, true); return "OK:1"; } catch (_1cq) { return "ERR:" + _1cq.toString(); } }
function mirInfo() {
try {
var _1cr = [], _1cs = ""; try { _1cs = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1cu) {}
function _1ct(_1cv) { for (var _1cw = 0; _1cw < _1cv.children.numItems; _1cw++) { var _1cx = _1cv.children[_1cw]; if (_1cx.type === 2) _1ct(_1cx); else if (_1cx.type === 1) try { var _1cy = _1cx.getMediaPath(); if (_1cy && _1cr.length < 5000) _1cr.push(rtChemin(_1cy)); } catch (_1cz) {} } }
_1ct(app.project.rootItem); return rtJson({ dossier: _1cs, medias: _1cr });
} catch (_1d0) { return rtJson({ err: _1d0.toString() }); }
}
function mirImporte(_1d1) {
try {
var _1d2 = app.project.rootItem, _1d3 = null, _1d4, _1d5 = {}, _1d6 = null, _1d7 = app.project.sequences, _1d8 = 0; for (_1d4 = 0; _1d4 < _1d7.numSequences; _1d4++) _1d5[_1d7[_1d4].sequenceID] = 1;
for (_1d4 = 0; _1d4 < _1d2.children.numItems; _1d4++) if (_1d2.children[_1d4].name === "MIROIR" && _1d2.children[_1d4].type === 2) _1d3 = _1d2.children[_1d4]; if (!_1d3) _1d3 = _1d2.createBin("MIROIR");
app.project.importFiles([new File(_1d1).fsName], true, _1d3, false); _1d7 = app.project.sequences; for (_1d4 = 0; _1d4 < _1d7.numSequences; _1d4++) if (!_1d5[_1d7[_1d4].sequenceID]) _1d6 = _1d7[_1d4];
if (!_1d6) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1d6.sequenceID); var _1d9 = 0, _1da, _1db;
for (_1da = 0; _1da < _1d6.videoTracks.numTracks; _1da++) for (_1db = 0; _1db < _1d6.videoTracks[_1da].clips.numItems; _1db++) { _1d9++; try { if (_1d6.videoTracks[_1da].clips[_1db].projectItem.isOffline()) _1d8++; } catch (_1dc) {} }
return "OK:" + _1d9 + "/" + _1d8 + "/" + _1d6.name;
} catch (_1dd) { return "ERR:" + _1dd.toString() + " (ligne " + _1dd.line + ")"; }
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1de) {
var _1df = Number(_1de.getPlayerPosition().ticks), _1dg, _1dh, _1di, _1dj = [], _1dk = []; for (_1dg = 0; _1dg < _1de.videoTracks.numTracks; _1dg++) for (_1dh = 0; _1dh < _1de.videoTracks[_1dg].clips.numItems; _1dh++) { _1di = _1de.videoTracks[_1dg].clips[_1dh]; if (Number(_1di.start.ticks) > _1df || Number(_1di.end.ticks) <= _1df || !coFilme(_1di)) continue; _1dj.push({ c: _1di, p: _1dg }); if (_1di.isSelected()) _1dk.push({ c: _1di, p: _1dg }); }
if (_1dk.length === 1 && _1dk[0].p > 0) return _1dk[0]; return _1dj.length > 1 ? _1dj[_1dj.length - 1] : null;
}
function silLa(_1dl, _1dm) { var _1dn = rtParNom(_1dl, [SIL_NOM]), _1do, _1dp = []; for (_1do = 0; _1do < _1dn.length; _1do++) if (Number(_1dn[_1do].c.start.ticks) <= _1dm && Number(_1dn[_1do].c.end.ticks) > _1dm) _1dp.push(_1dn[_1do].c); return _1dp; }
function silEnleve() { try { var _1dq = app.project.activeSequence, _1dr, _1ds; if (!_1dq) return "ERR:Ouvre une séquence d'abord."; _1dr = silLa(_1dq, Number(_1dq.getPlayerPosition().ticks)); for (_1ds = _1dr.length - 1; _1ds >= 0; _1ds--) _1dr[_1ds].remove(false, false); return "OK:" + _1dr.length; } catch (_1dt) { return "ERR:" + _1dt.toString(); } }
function silDecoupe(_1du, _1dv) {
var _1dw = "", _1dx, _1dy = app.project.rootItem, _1dz = null, _1e0, _1e1, _1e2 = [], _1e3 = [], _1e4 = Number(_1du.getInPoint()), _1e5 = Number(_1du.getOutPoint()), _1e6; try { _1dw = String(_1dv.c.nodeId); } catch (_1e7) {}
_1dx = "RED DECOUPE " + _1dw + " " + Math.round(_1dv.c.start.seconds * 100) + "-" + Math.round(_1dv.c.end.seconds * 100);
for (_1e0 = 0; _1e0 < _1dy.children.numItems; _1e0++) if (_1dy.children[_1e0].name === "RED SILHOUETTES" && _1dy.children[_1e0].type === 2) _1dz = _1dy.children[_1e0]; if (!_1dz) _1dz = _1dy.createBin("RED SILHOUETTES");
try {
for (_1e1 = 0; _1e1 < _1du.videoTracks.numTracks; _1e1++) { _1e2.push(_1du.videoTracks[_1e1].isTargeted()); _1du.videoTracks[_1e1].setTargeted(_1e1 === _1dv.p, true); } for (_1e1 = 0; _1e1 < _1du.audioTracks.numTracks; _1e1++) { _1e3.push(_1du.audioTracks[_1e1].isTargeted()); _1du.audioTracks[_1e1].setTargeted(false, true); }
_1du.setInPoint(rtPile(_1dv.c.start.seconds)); _1du.setOutPoint(rtPile(_1dv.c.end.seconds)); _1e6 = _1du.createSubsequence(false);
} finally {
for (_1e1 = 0; _1e1 < _1e2.length; _1e1++) _1du.videoTracks[_1e1].setTargeted(_1e2[_1e1], true); for (_1e1 = 0; _1e1 < _1e3.length; _1e1++) _1du.audioTracks[_1e1].setTargeted(_1e3[_1e1], true); _1du.setInPoint(_1e4 > 0 ? rtPile(_1e4) : _1e4); _1du.setOutPoint(_1e5 > 0 ? rtPile(_1e5) : _1e5);
}
if (_1e6) for (_1e1 = 0; _1e1 < _1e6.videoTracks.numTracks; _1e1++) if (_1e6.videoTracks[_1e1].clips.numItems && _1e6.videoTracks[_1e1].isMuted()) _1e6.videoTracks[_1e1].setMute(0);
if (!_1e6 || !_1e6.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1e6.name = _1dx; try { _1e6.projectItem.moveBin(_1dz); } catch (_1e8) {} return _1e6.projectItem;
}
function silPistes(_1e9, _1ea, _1eb, _1ec) {
var _1ed = Number(_1e9.timebase), _1ee, _1ef, _1eg, _1eh = _1e9.videoTracks.numTracks > _1ea + 3, _1ei = _1e9.videoTracks.numTracks;
for (_1ee = _1ea + 1; _1eh && _1ee <= _1ea + 3; _1ee++) { if (_1e9.videoTracks[_1ee].isLocked() || _1e9.videoTracks[_1ee].isMuted()) _1eh = false; _1eg = _1e9.videoTracks[_1ee].clips; for (_1ef = 0; _1eh && _1ef < _1eg.numItems; _1ef++) if (Number(_1eg[_1ef].start.ticks) < _1ec - _1ed / 2 && Number(_1eg[_1ef].end.ticks) > _1eb + _1ed / 2) _1eh = false; }
if (!_1eh) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1ea + 1, 0); if (_1e9.videoTracks.numTracks !== _1ei + 3) return null; for (_1ee = _1ea + 1; _1ee <= _1ea + 3; _1ee++) if (_1e9.videoTracks[_1ee].clips.numItems) return null; }
return [_1ea + 1, _1ea + 2, _1ea + 3];
}
function silSons(_1ej, _1ek, _1el) {
var _1em, _1en, _1eo; for (_1em = 0; _1em < _1el.length; _1em++) _1ek.getAudioTrackAt(_1em).setLock(_1el[_1em]);
for (_1em = _1ej.audioTracks.numTracks - 1; _1em >= _1el.length; _1em--) { _1eo = _1ej.audioTracks[_1em].clips; for (_1en = _1eo.numItems - 1; _1en >= 0; _1en--) if (_1eo[_1en].name.indexOf("RED DECOUPE") === 0 || _1eo[_1en].name.indexOf(SIL_NOM) === 0) _1eo[_1en].remove(false, false); if (!_1eo.numItems) _1ek.removeAudioTrack(_1em); }
}
function silPose(_1ep) {
var _1eq = [], _1er = app.project.activeSequence, _1es, _1et, _1eu, _1ev, _1ew, _1ex, _1ey, _1ez, _1f0, _1f1, _1f2, _1f3, _1f4, _1f5 = [], _1f6, _1f7 = 0;
try {
if (!_1er || _1er.sequenceID !== _1ep.id) return "ERR:La séquence a changé."; _1es = Number(_1er.timebase); _1et = Number(_1er.getPlayerPosition().ticks); _1et = Math.round(_1et / _1es) * _1es; _1eu = silChoisi(_1er); if (!_1eu) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1f2 = _1et; _1f3 = Math.min(_1f2 + _1ep.n * _1es, Number(_1eu.c.end.ticks)); _1f1 = Math.round((_1f3 - _1f2) / _1es); if (_1f1 < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1f4 = (_1f2 - Number(_1eu.c.start.ticks)) / RT_TICKS;
_1ew = silLa(_1er, _1et); _1ev = silDecoupe(_1er, _1eu); for (_1ey = _1ew.length - 1; _1ey >= 0; _1ey--) _1ew[_1ey].remove(false, false);
_1ex = silPistes(_1er, _1eu.p, _1f2, _1f3); if (!_1ex) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1f6 = qe.project.getActiveSequence(); for (_1ey = 0; _1ey < _1er.audioTracks.numTracks; _1ey++) { _1f5.push(_1er.audioTracks[_1ey].isLocked()); _1f6.getAudioTrackAt(_1ey).setLock(true); }
for (_1ez = 0; _1ez < 3; _1ez++) {
_1ev.setInPoint(_1f4 + .25 * _1es / RT_TICKS, 4); _1ev.setOutPoint(_1f4 + (_1f1 - .25) * _1es / RT_TICKS, 4); var _1f8 = _1er.videoTracks[_1ex[_1ez]]; _1f8.overwriteClip(_1ev, rtT(_1f2)); _1f0 = null; for (_1ey = 0; _1ey < _1f8.clips.numItems; _1ey++) if (Math.abs(Number(_1f8.clips[_1ey].start.ticks) - _1f2) < _1es / 2) _1f0 = _1f8.clips[_1ey]; if (!_1f0) throw new Error("Calque non posé."); _1eq.push(_1f0);
_1f0.end = rtT(_1f3); _1f0.name = SIL_NOM + ["lueur", "lumière", "personne"][_1ez]; if (_1ez === 2) continue;
var _1f9 = coPoseFx(_1f0, _1ex[_1ez], coEffet(["Teinte", "Tint"])), _1fa = _1ez ? _1ep.sil : _1ep.halo; if (!_1f9) throw new Error("Teinte non posée."); _1f9.properties[0].setColorValue(255, _1fa[0], _1fa[1], _1fa[2], false); _1f9.properties[1].setColorValue(255, _1fa[0], _1fa[1], _1fa[2], false); _1f9.properties[2].setValue(100, false);
_1f9 = coPoseFx(_1f0, _1ex[_1ez], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1f9) throw new Error("Flou non posé."); _1f9.properties[0].setValue((_1ez ? 5 : 95) * _1ep.ech, false); _1f9.properties[2].setValue(false, false);
_1f0.components[0].properties[1].setValue(22, false); var _1fb = _1f0.components[1].properties[0], _1fc = _1f0.components[0].properties[0], _1fd, _1fe; _1fb.setTimeVarying(true); _1fc.setTimeVarying(true);
for (_1fe = 0; _1fe < _1f1; _1fe++) { _1fd = new Time(); _1fd.seconds = _1f0.inPoint.seconds + _1fe * _1es / RT_TICKS; _1fb.addKey(_1fd); _1fb.setValueAtKey(_1fd, [.5 + _1ep.X[_1fe], .5], false); _1fc.addKey(_1fd); _1fc.setValueAtKey(_1fd, _1ep.O[_1fe], _1ez === 1 && _1fe === _1f1 - 1); }
}
silSons(_1er, _1f6, _1f5);
return "OK:" + (_1ex[2] + 1) + "/" + _1f1 + "/" + _1eu.c.name;
} catch (_1ff) { for (_1ey = _1eq.length - 1; _1ey >= 0; _1ey--) try { _1eq[_1ey].remove(false, false); } catch (_1fg) {} if (_1f6) try { silSons(_1er, _1f6, _1f5); } catch (_1fh) {} return "ERR:" + _1ff.toString() + " (ligne " + _1ff.line + ")"; }
}
function expInfo() {
try {
var _1fi = app.project.activeSequence, _1fj = "", _1fk, _1fl, _1fm; if (!_1fi) return "ERR:Ouvre d'abord une séquence."; try { _1fm = new File(rtChemin(app.project.path)); if (_1fm.exists) _1fj = _1fm.parent.fsName; } catch (_1fn) {}
_1fk = Number(_1fi.getInPoint()); _1fl = Number(_1fi.getOutPoint()); _1fm = Number(_1fi.end) / RT_TICKS; if (!(_1fk >= 0)) _1fk = 0; if (!(_1fl > _1fk) || _1fl > _1fm) _1fl = _1fm;
return rtJson({ id: _1fi.sequenceID, nom: _1fi.name, w: Number(_1fi.frameSizeHorizontal), h: Number(_1fi.frameSizeVertical), fps: RT_TICKS / Number(_1fi.timebase), fin: _1fm, entree: _1fk, sortie: _1fl, dossier: _1fj });
} catch (_1fo) { return "ERR:" + _1fo.toString() + " (ligne " + _1fo.line + ")"; }
}
function expReglage(_1fp, _1fq) {
var _1fr = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1fs = [_1fr + "/MediaIO", _1fr + "/Contents/MediaIO", _1fr.replace(/\/[^\/]*$/, "") + "/MediaIO", _1fr.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1ft = _1fp.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1fu, _1fv, _1fw = null, _1fx, _1fy;
function _1fz(_1g0, _1g1) { var _1g2 = _1fx.indexOf(">" + _1g0 + "<"), _1g3 = _1fx.lastIndexOf("<ExporterParam ", _1g2), _1g4 = _1fx.indexOf("</ExporterParam>", _1g2), _1g5 = _1g2 < 0 ? -1 : _1fx.indexOf("<ParamValue>", _1g3); if (_1g5 < 0 || _1g5 > _1g4) throw new Error("réglage " + _1g0); _1fx = _1fx.substring(0, _1g5 + 12) + _1g1 + _1fx.substring(_1fx.indexOf("</ParamValue>", _1g5)); }
for (_1fv = 0; _1fv < _1ft.length && !_1fw; _1fv++) for (_1fu = 0; _1fu < _1fs.length && !_1fw; _1fu++) { _1fy = new File(_1fs[_1fu] + "/systempresets/" + _1ft[_1fv]); if (_1fy.exists) _1fw = _1fy; }
if (!_1fw) throw new Error("réglage de base introuvable dans ce Premiere");
_1fw.encoding = "UTF-8"; _1fw.open("r"); _1fx = _1fw.read(); _1fw.close(); _1fz("ADBEVideoWidth", _1fp.w); _1fz("ADBEVideoHeight", _1fp.h); _1fz("ADBEVideoFPS", String(_1fq.timebase));
if (!_1fp.master) { _1fz("ADBEVideoBitrateEncoding", 1); _1fz("ADBEVideoTargetBitrate", _1fp.debit + "."); _1fz("ADBEVideoMaxBitrate", Math.round(_1fp.debit * 1.35) + "."); }
_1fx = _1fx.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1fy = new File(Folder.temp.fsName + "/red-export-" + (_1fp.master ? "master" : _1fp.debit) + "-" + _1fp.w + "x" + _1fp.h + ".epr"); _1fy.encoding = "UTF-8"; _1fy.open("w"); _1fy.write(_1fx); _1fy.close(); if (!_1fy.exists || _1fy.length < 1000) throw new Error("réglage non écrit"); return _1fy.fsName;
}
function expFait(_1g6) {
try {
var _1g7 = app.project.activeSequence, _1g8, _1g9, _1ga, _1gb = 1, _1gc = _1g6.master ? ".mov" : ".mp4", _1gd; if (!_1g7 || _1g7.sequenceID !== _1g6.id) return "ERR:La séquence a changé, recommence.";
_1g9 = new Folder(_1g6.dossier); if (!_1g9.exists && !_1g9.create()) return "ERR:Dossier impossible à créer : " + _1g6.dossier; _1g8 = expReglage(_1g6, _1g7);
do { _1ga = new File(_1g9.fsName + "/" + _1g6.nom + (_1gb > 1 ? " " + _1gb : "") + _1gc); _1gb++; } while (_1ga.exists);
_1gd = _1g7.exportAsMediaDirect(_1ga.fsName, _1g8, _1g6.entre ? 1 : 0); _1ga = new File(_1ga.fsName); if (!_1ga.exists || _1ga.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1gd + ").";
return "OK:" + _1ga.length + "|" + _1ga.fsName;
} catch (_1ge) { return "ERR:" + _1ge.toString() + " (ligne " + _1ge.line + ")"; }
}
function expOuvre(_1gf) { try { return new Folder(_1gf).execute() ? "OK" : "ERR"; } catch (_1gg) { return "ERR:" + _1gg.toString(); } }
function macInfos() {
try {
var _1gh = app.project.activeSequence, _1gi = [], _1gj = [], _1gk, _1gl, _1gm, _1gn, _1go, _1gp, _1gq; if (!_1gh) return "ERR:Ouvre d'abord une séquence.";
for (_1go = 0; _1go < 2; _1go++) { _1gn = _1go ? _1gh.audioTracks : _1gh.videoTracks; for (_1gk = 0; _1gk < _1gn.numTracks; _1gk++) for (_1gl = 0; _1gl < _1gn[_1gk].clips.numItems; _1gl++) { if (_1gi.length >= 1500) break; _1gm = _1gn[_1gk].clips[_1gl]; _1gi.push([(_1go ? "A" : "V") + (_1gk + 1), _1gm.name, Math.round(_1gm.start.seconds * 1000) / 1000, Math.round(_1gm.end.seconds * 1000) / 1000, Math.round(_1gm.inPoint.seconds * 1000) / 1000]); } }
try { _1gp = _1gh.markers.getFirstMarker(); _1gq = 0; while (_1gp && _1gq++ < 300) { _1gj.push([Math.round(_1gp.start.seconds * 1000) / 1000, _1gp.name, _1gp.comments]); _1gp = _1gh.markers.getNextMarker(_1gp); } } catch (_1gr) {}
return rtJson({ projet: app.project.name, sequence: _1gh.name, id: _1gh.sequenceID, l: Number(_1gh.frameSizeHorizontal), h: Number(_1gh.frameSizeVertical), fps: RT_TICKS / Number(_1gh.timebase), tete: _1gh.getPlayerPosition().seconds, fin: Number(_1gh.end) / RT_TICKS, entree: Number(_1gh.getInPoint()), sortie: Number(_1gh.getOutPoint()), plans: _1gi, marqueurs: _1gj });
} catch (_1gs) { return "ERR:" + _1gs.toString() + " (ligne " + _1gs.line + ")"; }
}
function macImage(_1gt, _1gu) {
var _1gv = app.project.activeSequence, _1gw, _1gx = "OK"; if (!_1gv) return "ERR:Ouvre d'abord une séquence."; _1gw = _1gv.getPlayerPosition().ticks;
try { app.enableQE(); if (_1gt >= 0) _1gv.setPlayerPosition(String(Math.round(_1gt * RT_TICKS / Number(_1gv.timebase)) * Number(_1gv.timebase))); lumPhoto(_1gu, true); } catch (_1gy) { _1gx = "ERR:" + _1gy.toString(); }
if (_1gt >= 0) _1gv.setPlayerPosition(_1gw);
return _1gx;
}
function macVideo(_1gz, _1h0, _1h1) {
var _1h2 = app.project.activeSequence, _1h3 = "ERR:Export impossible.", _1h4 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1h5, _1h6, _1h7, _1h8 = null, _1h9, _1ha, _1hb, _1hc; if (!_1h2) return "ERR:Ouvre d'abord une séquence.";
_1hc = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1h5 = [_1hc + "/MediaIO", _1hc + "/Contents/MediaIO", _1hc.replace(/\/[^\/]*$/, "") + "/MediaIO", _1hc.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1h6 = 0; _1h6 < _1h5.length && !_1h8; _1h6++) for (_1h7 = 0; _1h7 < _1h4.length && !_1h8; _1h7++) { _1h9 = new File(_1h5[_1h6] + "/systempresets/4E49434B_48323634/" + _1h4[_1h7]); if (_1h9.exists) _1h8 = _1h9.fsName; }
if (!_1h8) return "ERR:Préréglage d'export introuvable (" + _1hc + ")";
_1ha = Number(_1h2.getInPoint()); _1hb = Number(_1h2.getOutPoint());
try { _1h2.setInPoint(rtPile(_1gz)); _1h2.setOutPoint(rtPile(_1h0)); _1h9 = new File(_1h1); _1h3 = _1h2.exportAsMediaDirect(_1h9.fsName, _1h8, 1); _1h3 = _1h9.exists && _1h9.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1h3; } catch (_1hd) { _1h3 = "ERR:" + _1hd.toString(); }
try { _1h2.setInPoint(rtPile(_1ha)); _1h2.setOutPoint(rtPile(_1hb)); } catch (_1he) {}
return _1h3;
}
