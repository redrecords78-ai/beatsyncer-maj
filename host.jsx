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
var _zc = ""; try { _zc = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zd) {}
return rtJson({ id: _yw.sequenceID, w: Number(_yw.frameSizeHorizontal), h: Number(_yw.frameSizeVertical), im: Number(_yw.timebase), fps: RT_TICKS / Number(_yw.timebase), pos: String(_yx), dossier: _zc, lum: _z3 === 1 ? _z2 : null, ici: _yv ? null : _z5, plans: _yy });
} catch (_ze) { return rtJson({ err: _ze.toString() + " (ligne " + _ze.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zf, _zg) {
var _zh = app.project.activeSequence; if (rtSuite(_zh, Number(_zh.getPlayerPosition().ticks), 1, [_zf], "jpg", !_zg)) return;
if (lumJpg) { try {
var _zi = new File(_zf).fsName, _zj = new File(_zi + ".jpg"), _zk, _zl = new File(_zi), _zm = qe.project.getActiveSequence(); if (_zj.exists) _zj.remove(); _zm.exportFrameJPEG(_zm.CTI.timecode, _zi);
for (_zk = 0; _zk < 8; _zk++) { if (_zj.exists && _zj.length > 0) return; if (_zl.exists && _zl.length > 0 && _zl.rename(decodeURI(_zj.name))) return; $.sleep(40); }
} catch (_zn) {} lumJpg = false; }
rtPhotoPng(_zf);
}
function lumVue(_zo) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zo); return "OK"; } catch (_zp) { return "ERR:" + _zp.toString(); } }
function lumPhotos(_zq, _zr, _zs, _zt, _zu) {
var _zv = app.project.activeSequence, _zw = [], _zx = "OK", _zy, _zz = null, _100, _101, _102;
try {
if (!_zv || _zv.sequenceID !== _zq) return "ERR:La séquence a changé."; var _103 = coPlan(_zr, _zs); if (!_103) return "ERR:Le plan a bougé, recommence.";
var _104 = Number(_zv.timebase), _105 = Number(_103.start.ticks), _106 = _105 + _zt[0] * _104, _107 = _105 + (_zt[_zt.length - 1] + 1) * _104; _zz = _zv.getPlayerPosition().ticks;
for (_100 = _zr + 1; _100 < _zv.videoTracks.numTracks; _100++) for (_101 = 0; _101 < _zv.videoTracks[_100].clips.numItems; _101++) { _zy = _zv.videoTracks[_100].clips[_101]; if (Number(_zy.start.ticks) < _107 && Number(_zy.end.ticks) > _106 && !rtOff(_zy) && !coEstBase(_zy)) { _zy.disabled = true; _zw.push(_zy); } }
app.enableQE(); var _108 = _zt[_zt.length - 1] - _zt[0] + 1, _109 = []; for (_101 = 0; _101 < _108; _101++) _109.push(null); for (_101 = 0; _101 < _zt.length; _101++) _109[_zt[_101] - _zt[0]] = _zu + _zt[_101];
if (_108 > 3 * _zt.length || !rtSuite(_zv, _106, _108, _109, "jpg", true)) for (_101 = 0; _101 < _zt.length; _101++) { _zv.setPlayerPosition(String(_105 + _zt[_101] * _104)); lumPhoto(_zu + _zt[_101]); }
} catch (_10a) { _zx = "ERR:" + _10a.toString(); }
for (_102 = 0; _102 < _zw.length; _102++) try { _zw[_102].disabled = false; } catch (_10b) {}
if (_zz !== null) try { _zv.setPlayerPosition(String(_zz)); } catch (_10c) {}
return _zx;
}
function lumItem(_10d) {
var _10e = app.project.rootItem, _10f = null, _10g, _10h = new File(_10d).fsName; for (_10g = 0; _10g < _10e.children.numItems; _10g++) if (_10e.children[_10g].name === "RED LUMIÈRES" && _10e.children[_10g].type === 2) _10f = _10e.children[_10g];
if (!_10f) _10f = _10e.createBin("RED LUMIÈRES");
function _10i() { for (var _10k = _10f.children.numItems - 1; _10k >= 0; _10k--) try { if (rtMeme(_10f.children[_10k].getMediaPath(), _10h)) return _10f.children[_10k]; } catch (_10l) {} return null; }
var _10j = _10i(); if (_10j) return _10j; if (!new File(_10d).exists) return null; app.project.importFiles([_10h], true, _10f, false); return _10i();
}
function lumTrouve(_10m, _10n) { if (!_10n || _10n.piste >= _10m.videoTracks.numTracks) return null; var _10o = _10m.videoTracks[_10n.piste].clips; for (var _10p = 0; _10p < _10o.numItems; _10p++) if (String(_10o[_10p].start.ticks) === String(_10n.start) && lumEst(_10o[_10p])) return _10o[_10p]; return null; }
function lumGlow(_10q, _10r, _10s, _10t) {
var _10u = app.project.activeSequence, _10v, _10w, _10x, _10y = Number(_10r), _10z = Number(_10s), _110, _111; for (_10v = _10q + 1; _10v < _10u.videoTracks.numTracks; _10v++) { _10x = _10u.videoTracks[_10v].clips; var _112 = false; for (_10w = 0; _10w < _10x.numItems; _10w++) { _110 = _10x[_10w]; _111 = Math.min(_10z, Number(_110.end.ticks)) - Math.max(_10y, Number(_110.start.ticks)); if (_111 <= 0) continue; if (_110.name === LUM_NOM + _10t && _111 > (_10z - _10y) / 2 && _111 > (Number(_110.end.ticks) - Number(_110.start.ticks)) / 2) return "OK:" + rtJson({ piste: _10v, start: String(_110.start.ticks) }); if (!lumEst(_110) && coFilme(_110) && Math.abs(Number(_110.start.ticks) - _10y) < Number(_10u.timebase)) _112 = true; } if (_112) break; } return "OK:null";
}
function lumLa(_113) { return lumTrouve(app.project.activeSequence, _113) ? "OK:1" : "OK:0"; }
function lumPose(_114) {
var _115 = null;
try {
var _116 = app.project.activeSequence, _117, _118, _119; if (!_116 || _116.sequenceID !== _114.id) return "ERR:La séquence a changé."; var _11a = coPlan(_114.p, _114.s); if (!_11a) return "ERR:Le plan a bougé, recommence.";
var _11b = _114.suite ? poItem(_114.f, true, RT_TICKS / Number(_116.timebase)) : lumItem(_114.f); if (!_11b) return "ERR:Image de lumière introuvable.";
var _11c = Number(_116.timebase), _11d = Number(_11a.start.ticks), _11e = Number(_11a.end.ticks), _11f = lumTrouve(_116, _114.ancien), _11g = _11f ? _114.ancien.piste : -1; if (_11f) _11f.remove(false, false);
_11b.setInPoint(0, 4); _11b.setOutPoint((_11e - _11d - _11c / 4) / RT_TICKS, 4); var _11h = _11e;
function _11i(_11r) { var _11s = _116.videoTracks[_11r]; if (_11s.isLocked() || _11s.isMuted()) return false; for (var _11t = 0; _11t < _11s.clips.numItems; _11t++) if (Number(_11s.clips[_11t].start.ticks) < Math.max(_11e, _11h) - _11c / 2 && Number(_11s.clips[_11t].end.ticks) > _11d + _11c / 2) return false; return true; }
var _11j = _11g > _114.p && _11i(_11g) ? _11g : -1; for (_118 = _114.p + 1; _118 < _116.videoTracks.numTracks && _11j < 0; _118++) if (_11i(_118)) _11j = _118;
if (_11j < 0) { app.enableQE(); var _11k = _116.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11k, 0); if (_116.videoTracks.numTracks <= _11k) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11j = _11k; }
var _11l = _116.videoTracks[_11j]; _11l.overwriteClip(_11b, rtT(_11d)); for (_119 = 0; _119 < _11l.clips.numItems; _119++) if (Math.abs(Number(_11l.clips[_119].start.ticks) - _11d) < _11c / 2) _115 = _11l.clips[_119]; if (!_115) return "ERR:Lumière non posée.";
_115.end = rtT(_11e); if (Math.abs(Number(_115.end.ticks) - _11e) > _11c) { _115.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_115.name = LUM_NOM + _114.nom; var _11m = _115.components[0], _11n = _115.components[1], _11o = Number(_115.inPoint.ticks);
_11m.properties[1].setValue(22, false); _11n.properties[1].setValue(_114.ech, false); _11n.properties[4].setValue(_114.rot, false);
function _11p(_11u, _11v, _11w) { if (_11v.length === 1) { _11u.setValue(_11w(_11v[0]), false); return; } _11u.setTimeVarying(true); for (var _11x = 0; _11x < _11v.length; _11x++) { var _11y = new Time(); _11y.ticks = String(Math.round(_11o + _11v[_11x][0] * _11c)); _11u.addKey(_11y); _11u.setValueAtKey(_11y, _11w(_11v[_11x]), _11x === _11v.length - 1); } }
_11p(_11m.properties[0], _114.V, function (_11z) { return _11z[1]; }); _11p(_11n.properties[0], _114.P, function (_120) { return [_120[1], _120[2]]; });
try { var _11q = _116.getSelection(); for (_117 = 0; _11q && _117 < _11q.length; _117++) _11q[_117].setSelected(false, false); _115.setSelected(false, true); } catch (_121) {}
return "OK:" + _11j + "/" + _115.start.ticks;
} catch (_122) { try { if (_115) _115.remove(false, false); } catch (_123) {} return "ERR:" + _122.toString() + " (ligne " + _122.line + ")"; }
}
function lumEnleve() {
try {
var _124 = app.project.activeSequence, _125 = 0, _126, _127, _128; if (!_124) return "ERR:Ouvre une séquence d'abord."; var _129 = Number(_124.getPlayerPosition().ticks);
for (_126 = _124.videoTracks.numTracks - 1; _126 >= 0; _126--) for (_127 = _124.videoTracks[_126].clips.numItems - 1; _127 >= 0; _127--) { _128 = _124.videoTracks[_126].clips[_127]; if (lumEst(_128) && _128.isSelected()) { _128.remove(false, false); _125++; } }
for (_126 = _124.videoTracks.numTracks - 1; _126 >= 0 && !_125; _126--) for (_127 = 0; _127 < _124.videoTracks[_126].clips.numItems; _127++) { _128 = _124.videoTracks[_126].clips[_127]; if (lumEst(_128) && Number(_128.start.ticks) <= _129 && Number(_128.end.ticks) > _129) { _128.remove(false, false); _125++; break; } }
return "OK:" + _125;
} catch (_12a) { return "ERR:" + _12a.toString(); }
}
function cbCouleur(_12b) { try { var _12c = _12b.getColorValue(); return !!_12c && _12c.length === 4; } catch (_12d) { return false; } }
function cbPlan(_12e, _12f, _12g) {
var _12h = { p: _12f, s: String(_12e.start.ticks), nom: _12e.name, P: [] }, _12i, _12j, _12k, _12l, _12m, _12n, _12o, _12p = 1, _12q = false; try { _12p = Math.abs(_12e.getSpeed()) || 1; _12q = !!_12e.isSpeedReversed(); } catch (_12r) {}
try { _12h.inv = _12q || Math.abs(Number(_12e.outPoint.ticks) - Number(_12e.inPoint.ticks) - Number(_12e.end.ticks) + Number(_12e.start.ticks)) > RT_TICKS / 10; } catch (_12s) {}
_12h.a = Math.round(_12p * Number(_12e.inPoint.ticks)); _12h.z = _12h.a + Math.round(_12p * (Number(_12e.end.ticks) - Number(_12e.start.ticks)));
_12h.v = _12p; _12h.tete = String(Math.round(_12p * (Number(_12e.inPoint.ticks) + (_12q ? Number(_12e.end.ticks) - _12g : _12g - Number(_12e.start.ticks)))));
for (_12i = 0; _12i < _12e.components.numItems; _12i++) for (_12j = 0; _12j < _12e.components[_12i].properties.numItems; _12j++) {
_12m = _12e.components[_12i].properties[_12j]; try { if (!_12m.isTimeVarying()) continue; _12l = _12m.getKeys(); if (!_12l || _12l.length < 2) continue; if (cbCouleur(_12m)) continue; _12o = []; for (_12k = 0; _12k < _12l.length && _12o; _12k++) { _12n = _12m.getValueAtKey(_12l[_12k]); if (typeof _12n === "number") _12o.push([String(_12l[_12k].ticks), _12n]); else if (_12n && _12n.length === 2 && typeof _12n[0] === "number") _12o.push([String(_12l[_12k].ticks), [_12n[0], _12n[1]]]); else _12o = null; } if (_12o) _12h.P.push({ c: _12i, i: _12j, m: _12e.components[_12i].matchName, n: _12m.displayName, K: _12o }); } catch (_12t) {}
}
return _12h;
}
function cbNous(_12u) { return rtEstRed(_12u) || shuEst(_12u) || lumEst(_12u) || poEst(_12u) || /^3D( ·| FOND)/.test(_12u.name); }
function cbLit() {
try {
var _12v = app.project.activeSequence, _12w = [], _12x, _12y, _12z, _130, _131 = 0; if (!_12v) return rtJson({ err: "Ouvre une séquence d'abord." }); var _132 = Number(_12v.getPlayerPosition().ticks);
for (_12x = 0; _12x < _12v.videoTracks.numTracks; _12x++) for (_12y = 0; _12y < _12v.videoTracks[_12x].clips.numItems && _12w.length < 40; _12y++) { _12z = _12v.videoTracks[_12x].clips[_12y]; if (_12z.isSelected() && !cbNous(_12z)) { _131++; _130 = cbPlan(_12z, _12x, _132); if (_130.P.length) _12w.push(_130); } }
for (_12x = _12v.videoTracks.numTracks - 1; _12x >= 0 && !_131 && !_12w.length; _12x--) if (!_12v.videoTracks[_12x].isMuted()) for (_12y = 0; _12y < _12v.videoTracks[_12x].clips.numItems; _12y++) { _12z = _12v.videoTracks[_12x].clips[_12y]; if (Number(_12z.start.ticks) <= _132 && Number(_12z.end.ticks) > _132 && !cbNous(_12z) && !rtOff(_12z)) { _130 = cbPlan(_12z, _12x, _132); if (_130.P.length) { _12w.push(_130); break; } } }
return rtJson({ id: _12v.sequenceID, im: Number(_12v.timebase), choix: _131, L: _12w });
} catch (_133) { return rtJson({ err: _133.toString() + " (ligne " + _133.line + ")" }); }
}
function cbPose(_134) {
try {
var _135 = app.project.activeSequence; if (!_135 || _135.sequenceID !== _134.id) return "ERR:La séquence a changé."; var _136 = _135.videoTracks[_134.p].clips, _137 = null, _138, _139, _13a = 0; for (_138 = 0; _138 < _136.numItems; _138++) if (String(_136[_138].start.ticks) === String(_134.s)) _137 = _136[_138];
var _13b = _137 && _137.components[_134.c]; if (!_13b || _13b.matchName !== _134.m) return "ERR:Le plan a changé, recommence."; var _13c = _13b.properties[_134.i], _13d = Number(_135.timebase) / 4;
function _13e(_13r) { var _13s = new Time(); _13s.ticks = String(Math.round(_13r)); return _13s; }
var _13f = _13c.getKeys(), _13g = []; for (_139 = 0; _139 < _13f.length; _139++) _13g.push(Number(_13f[_139].ticks));
if (_134.B) {
var _13h = _13e(Number(_134.B.a)), _13i = _13e(Number(_134.B.z)), _13j = _13e(_134.B.n);
try { _13c.removeKeyRange(_13h, _13i, false); _13c.addKey(_13j); _13c.setValueAtKey(_13j, _134.B.v, false); } catch (_13t) { try { _13c.removeKeyRange(_13h, _13i, false); } catch (_13u) {} _13j = _13e(_134.B.t); _13c.addKey(_13j); _13c.setValueAtKey(_13j, _134.B.v, true); throw _13t; }
_13f = _13c.getKeys(); _13g = []; for (_139 = 0; _139 < _13f.length; _139++) _13g.push(Number(_13f[_139].ticks));
}
try {
for (_138 = 0; _138 < _134.S.length; _138++) { var _13k = _134.S[_138], _13l = Number(_13k[0]), _13m = Number(_13k[1]), _13n = false; for (_139 = 0; _139 < _13g.length; _139++) if (_13g[_139] > _13l + _13d && _13g[_139] < _13m - _13d) { _13n = true; break; } if (_13n) _13c.removeKeyRange(_13e(_13l + _13d), _13e(_13m - _13d), false); for (_139 = 0; _139 < _13k[2].length; _139++) { var _13o = _13e(_13k[2][_139][0]); _13c.addKey(_13o); _13c.setValueAtKey(_13o, _13k[2][_139][1], false); _13a++; } }
} catch (_13v) {
for (_139 = 0; _139 <= _138 && _139 < _134.S.length; _139++) try { _13c.removeKeyRange(_13e(Number(_134.S[_139][0]) + _13d), _13e(Number(_134.S[_139][1]) - _13d), false); } catch (_13w) {} throw _13v;
}
_13f = _13c.getKeys(); _13c.setValueAtKey(_13f[0], _13c.getValueAtKey(_13f[0]), true); var _13p = []; for (_139 = 0; _139 < _13f.length; _139++) { var _13q = _13c.getValueAtKey(_13f[_139]); _13p.push([String(_13f[_139].ticks), typeof _13q === "number" ? _13q : [_13q[0], _13q[1]]]); } return "OK:" + rtJson(_13p);
} catch (_13x) { return "ERR:" + _13x.toString() + " (ligne " + _13x.line + ")"; }
}
function cbmLit() {
try {
var _13y = app.project.activeSequence, _13z = [], _140, _141, _142, _143 = 0; if (!_13y) return rtJson({ err: "Ouvre une séquence d'abord." }); var _144 = Number(_13y.getPlayerPosition().ticks);
function _145(_146, _147) {
var _148 = cbPlan(_146, _147, _144), _149, _14a, _14b, _14c, _14d = -1; for (_149 = 0; _149 < _146.components.numItems; _149++) if (_146.components[_149].matchName === "AE.ADBE Motion") { _14d = _149; break; } if (_14d < 0) return; _14b = _146.components[_14d]; _148.c = _14d; _148.V = {}; _148.K = {}; _148.uni = true; try { _148.uni = !!_14b.properties[3].getValue(); } catch (_14j) {}
for (_149 = 0; _149 < 3; _149++) { _14a = [0, 1, 4][_149]; _14c = _14b.properties[_14a]; if (_14c.isTimeVarying()) { var _14e = _14c.getKeys(), _14f = []; for (var _14g = 0; _14e && _14g < _14e.length; _14g++) { var _14h = _14c.getValueAtKey(_14e[_14g]); _14f.push([String(_14e[_14g].ticks), typeof _14h === "number" ? _14h : [_14h[0], _14h[1]]]); } _148.K[_14a] = _14f; } else { var _14i = _14c.getValue(); _148.V[_14a] = typeof _14i === "number" ? _14i : [_14i[0], _14i[1]]; } }
_148.dans = Number(_146.start.ticks) <= _144 && Number(_146.end.ticks) > _144; delete _148.P; _13z.push(_148);
}
for (_140 = 0; _140 < _13y.videoTracks.numTracks; _140++) for (_141 = 0; _141 < _13y.videoTracks[_140].clips.numItems && _13z.length < 60; _141++) { _142 = _13y.videoTracks[_140].clips[_141]; if (_142.isSelected() && !cbNous(_142)) { _143++; _145(_142, _140); } }
for (_140 = _13y.videoTracks.numTracks - 1; _140 >= 0 && !_143 && !_13z.length; _140--) if (!_13y.videoTracks[_140].isMuted()) for (_141 = 0; _141 < _13y.videoTracks[_140].clips.numItems; _141++) { _142 = _13y.videoTracks[_140].clips[_141]; if (Number(_142.start.ticks) <= _144 && Number(_142.end.ticks) > _144 && !cbNous(_142) && !rtOff(_142)) { _145(_142, _140); break; } }
return rtJson({ id: _13y.sequenceID, im: Number(_13y.timebase), L: _13z });
} catch (_14k) { return rtJson({ err: _14k.toString() + " (ligne " + _14k.line + ")" }); }
}
function cbmPose(_14l) {
var _14m = null;
try {
var _14n = app.project.activeSequence; if (!_14n || _14n.sequenceID !== _14l.id) return "ERR:La séquence a changé."; var _14o = _14n.videoTracks[_14l.p].clips, _14p = null, _14q, _14r, _14s; for (_14q = 0; _14q < _14o.numItems; _14q++) if (String(_14o[_14q].start.ticks) === String(_14l.s)) _14p = _14o[_14q];
var _14t = _14p && _14p.components[_14l.c]; if (!_14t || _14t.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14m = _14t.properties[_14l.i];
if (_14m.isTimeVarying()) _14m.setTimeVarying(false); if (!_14l.K) { _14m.setValue(_14l.base, true); return "OK:[]"; }
_14m.setValue(_14l.base, false); _14m.setTimeVarying(true); var _14u = {}, _14v = Number(_14n.timebase) / 8, _14w, _14x = [], _14y;
for (_14r = 0; _14r < _14l.K.length; _14r++) { var _14z = new Time(); _14z.ticks = String(_14l.K[_14r][0]); _14m.addKey(_14z); _14m.setValueAtKey(_14z, _14l.K[_14r][1], false); }
_14w = _14m.getKeys(); for (_14q = _14w.length - 1; _14q >= 0; _14q--) { _14y = false; for (_14r = 0; _14r < _14l.K.length && !_14y; _14r++) _14y = Math.abs(Number(_14w[_14q].ticks) - Number(_14l.K[_14r][0])) < _14v; if (!_14y) _14m.removeKey(_14w[_14q]); }
_14w = _14m.getKeys(); _14m.setValueAtKey(_14w[0], _14m.getValueAtKey(_14w[0]), true); for (_14r = 0; _14r < _14w.length; _14r++) { var _150 = _14m.getValueAtKey(_14w[_14r]); _14x.push([String(_14w[_14r].ticks), typeof _150 === "number" ? _150 : [_150[0], _150[1]]]); } return "OK:" + rtJson(_14x);
} catch (_151) { try { _14m.setTimeVarying(false); _14m.setValue(_14l.base, true); } catch (_152) {} return "ERR:" + _151.toString() + " (ligne " + _151.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_153) { return _153.name.indexOf(SHU_NOM) === 0 && rtAdj(_153); }
function shuVieux(_154, _155, _156) {
var _157 = [], _158, _159, _15a, _15b, _15c, _15d; for (_158 = 0; _158 < _154.videoTracks.numTracks; _158++) { _15a = _154.videoTracks[_158].clips; for (_159 = 0; _159 < _15a.numItems; _159++) { if (!shuEst(_15a[_159])) continue; _15b = Number(_15a[_159].start.ticks); _15c = Number(_15a[_159].end.ticks); _15d = Math.min(_156, _15c) - Math.max(_155, _15b); if (_15d > (_15c - _15b) / 2) _157.push({ c: _15a[_159], p: _158 }); } } return _157;
}
function shuPose(_15e) {
var _15f = null, _15g = 0;
try {
var _15h = app.project.activeSequence, _15i, _15j, _15k; if (!_15h || _15h.sequenceID !== _15e.id) return "ERR:La séquence a changé."; var _15l = Number(_15h.timebase), _15m = rtModele(_15h); if (!_15m) return "ERR:Calque modèle absent.";
var _15n = _15e.F.length ? coEffet(["Echo", "Écho"]) : 1, _15o = _15e.h > 1 ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15n || !_15o) return "ERR:Effet absent de ce Premiere : " + (_15n ? "Postérisation temporelle" : "Echo"); if (!_15e.F.length && _15e.h < 2) return "ERR:Monte la traînée ou la saccade.";
for (_15i = 0; _15i < _15e.L.length; _15i++) if (!coPlan(_15e.L[_15i][0], _15e.L[_15i][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15i = 0; _15i < _15e.L.length; _15i++) {
var _15p = coPlan(_15e.L[_15i][0], _15e.L[_15i][1]), _15q = Number(_15p.start.ticks), _15r = Number(_15p.end.ticks), _15s = shuVieux(_15h, _15q, _15r), _15t = -1; _15f = null;
for (_15j = 0; _15j < _15s.length; _15j++) { if (_15h.videoTracks[_15s[_15j].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _15s[_15j].c.remove(false, false); }
for (_15k = _15e.L[_15i][0] + 1; _15k < _15h.videoTracks.numTracks && _15t < 0; _15k++) { var _15u = _15h.videoTracks[_15k], _15v = !_15u.isLocked() && !_15u.isMuted(); for (_15j = 0; _15v && _15j < _15u.clips.numItems; _15j++) if (Number(_15u.clips[_15j].start.ticks) < _15r - _15l / 2 && Number(_15u.clips[_15j].end.ticks) > _15q + _15l / 2) _15v = false; if (_15v) _15t = _15k; }
if (_15t < 0) { var _15w = _15h.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _15w, 0); if (_15h.videoTracks.numTracks <= _15w) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15t = _15w; }
_15m.setInPoint(0, 4); _15m.setOutPoint((_15r - _15q) / RT_TICKS, 4); var _15x = _15h.videoTracks[_15t]; _15x.overwriteClip(_15m, rtT(_15q));
for (_15j = 0; _15j < _15x.clips.numItems; _15j++) if (Math.abs(Number(_15x.clips[_15j].start.ticks) - _15q) < _15l / 2) _15f = _15x.clips[_15j]; if (!_15f) return "ERR:Calque non posé.";
if (Math.abs(Number(_15f.end.ticks) - _15r) > _15l / 2) _15f.end = rtT(_15r); _15f.name = SHU_NOM;
for (var _15y = 0, _15z = 1, _160 = Math.round((_15r - _15q) / _15l), _161 = Number(_15f.inPoint.ticks); _15y < _15e.F.length; _15z *= _15e.F[_15y], _15y++) {
var _162 = coPoseFx(_15f, _15t, _15n), _163 = _162 && _162.properties, _164, _165, _166, _167; if (!_162 || _162.matchName !== "AE.ADBE Echo") { _15f.remove(false, false); return "ERR:Effet Echo non posé."; }
_163[0].setValue(-_15z * _15l / RT_TICKS, false); _163[3].setValue(1, false); _163[4].setValue(6, false); _163[1].setTimeVarying(true); _163[2].setTimeVarying(true);
for (_164 = 0; _164 < _15e.F[_15y] && _164 * _15z < _160; _164++) { _166 = _15z > 1 && _164 < _15e.F[_15y] - 1 ? [_164 * _15z, Math.min((_164 + 1) * _15z, _160) - 1] : [_164 * _15z]; for (_165 = 0; _165 < _166.length; _165++) { if (_165 && _166[1] <= _166[0]) continue; _167 = new Time(); _167.ticks = String(Math.round(_161 + _166[_165] * _15l)); _163[1].addKey(_167); _163[1].setValueAtKey(_167, _164, false); _163[2].addKey(_167); _163[2].setValueAtKey(_167, _164 ? 1 / (_164 + 1) + 0.002 : 1, false); } }
}
if (_15e.h > 1) { var _168 = coPoseFx(_15f, _15t, _15o); if (!_168 || _168.matchName !== "AE.ADBE Posterize Time") { _15f.remove(false, false); return "ERR:Effet de saccade non posé."; } _168.properties[0].setValue(RT_TICKS / _15l / _15e.h, true); }
_15g++; _15f = null;
}
return "OK:" + _15g;
} catch (_169) { try { if (_15f) _15f.remove(false, false); } catch (_16a) {} return "ERR:" + _169.toString() + " (ligne " + _169.line + ")"; }
}
function shuEnleve() {
try {
var _16b = app.project.activeSequence, _16c = 0, _16d, _16e, _16f, _16g, _16h = [], _16i, _16j; if (!_16b) return "ERR:Ouvre une séquence d'abord."; _16j = Number(_16b.getPlayerPosition().ticks);
for (_16d = 0; _16d < _16b.videoTracks.numTracks; _16d++) { _16g = _16b.videoTracks[_16d].clips; for (_16e = 0; _16e < _16g.numItems; _16e++) if (_16g[_16e].isSelected()) { if (shuEst(_16g[_16e])) _16h.push(_16g[_16e]); else if (coFilme(_16g[_16e])) { _16i = shuVieux(_16b, Number(_16g[_16e].start.ticks), Number(_16g[_16e].end.ticks)); for (_16f = 0; _16f < _16i.length; _16f++) _16h.push(_16i[_16f].c); } } }
if (!_16h.length) for (_16d = _16b.videoTracks.numTracks - 1; _16d >= 0 && !_16h.length; _16d--) { _16g = _16b.videoTracks[_16d].clips; for (_16e = 0; _16e < _16g.numItems; _16e++) if (shuEst(_16g[_16e]) && Number(_16g[_16e].start.ticks) <= _16j && Number(_16g[_16e].end.ticks) > _16j) _16h.push(_16g[_16e]); }
for (_16e = 0; _16e < _16h.length; _16e++) try { _16h[_16e].remove(false, false); _16c++; } catch (_16k) {} return "OK:" + _16c;
} catch (_16l) { return "ERR:" + _16l.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16m) { return _16m.name.indexOf(D3_NOM) === 0 || _16m.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16n) {
var _16o = Number(_16n.getPlayerPosition().ticks), _16p, _16q, _16r, _16s = null, _16t = null, _16u = rtParNom(_16n, [D3_NOM, D3_FOND]), _16v; if (!_16u.length) return null;
function _16w(_171) { return _171.nom.indexOf(D3_NOM) === 0; }
for (_16r = 0; _16r < 2 && !_16s; _16r++) for (_16p = 0; _16p < _16u.length; _16p++) { _16q = _16u[_16p].c; if (_16w(_16u[_16p]) && (_16r ? Number(_16q.start.ticks) <= _16o && Number(_16q.end.ticks) > _16o : _16q.isSelected())) { _16s = _16u[_16p]; break; } }
for (_16p = 0, _16r = null; _16p < _16u.length && !_16r; _16p++) if (!_16w(_16u[_16p]) && _16u[_16p].c.isSelected()) _16r = _16u[_16p].c;
if (_16r && !(_16s && _16s.c.isSelected())) for (_16p = 0, _16v = null; _16p < _16u.length; _16p++) if (_16w(_16u[_16p]) && String(_16u[_16p].c.start.ticks) === String(_16r.start.ticks) && (!_16v || _16v.p === _16u[_16p].p)) _16s = _16v = _16u[_16p];
if (!_16s) return null;
var _16x = [_16s.c], _16y = /\((\d+)\/(\d+)\)$/.exec(_16s.c.name), _16z = true, _170;
while (_16y && _16z) { _16z = false; for (_16p = 0; _16p < _16u.length; _16p++) { if (_16u[_16p].p !== _16s.p || !_16w(_16u[_16p])) continue; _16q = _16u[_16p].c; _170 = /\((\d+)\/(\d+)\)$/.exec(_16u[_16p].nom); if (!_170 || _170[2] !== _16y[2]) continue; if (String(_16q.end.ticks) === String(_16x[0].start.ticks) && Number(_170[1]) === Number(/\((\d+)\//.exec(_16x[0].name)[1]) - 1) { _16x.unshift(_16q); _16z = true; } else if (String(_16q.start.ticks) === String(_16x[_16x.length - 1].end.ticks) && Number(_170[1]) === Number(/\((\d+)\//.exec(_16x[_16x.length - 1].name)[1]) + 1) { _16x.push(_16q); _16z = true; } } }
for (_16p = 0; _16p < _16u.length && !_16t; _16p++) if (_16u[_16p].p < _16s.p && !_16w(_16u[_16p]) && String(_16u[_16p].c.start.ticks) === String(_16x[0].start.ticks)) _16t = _16u[_16p];
return { o: { c: _16x[0], p: _16s.p }, f: _16t, S: _16x };
}
function d3Info() {
try {
var _172 = app.project.activeSequence; if (!_172) return rtJson({ err: "Ouvre une séquence d'abord." }); var _173 = "", _174 = d3Sous(_172); try { _173 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_175) {}
return rtJson({ id: _172.sequenceID, w: Number(_172.frameSizeHorizontal), h: Number(_172.frameSizeVertical), fps: RT_TICKS / Number(_172.timebase), dossier: _173, sur: _174 ? _174.o.c.name : "", vs: _174 ? String(_174.o.c.start.ticks) : "", pos: String(_172.getPlayerPosition().ticks), modele: !!rtModele(_172) });
} catch (_176) { return rtJson({ err: _176.toString() + " (ligne " + _176.line + ")" }); }
}
function d3Suit(_177) {
try {
var _178 = app.project.activeSequence, _179, _17a = null, _17b, _17c; if (!_178) return "NON"; try { _179 = _178.getSelection(); if (_179 && _179.length) _17a = _179[0]; } catch (_17d) {}
_17b = _178.sequenceID + "|" + _178.getPlayerPosition().ticks + "|" + (_17a ? _17a.nodeId + "|" + _17a.start.ticks + "|" + _179.length : ""); if (_17b === _177) return "=";
_17c = d3Sous(_178); return rtJson({ cle: _17b, seq: _178.sequenceID, pos: _178.getPlayerPosition().seconds, im: Number(_178.timebase) / RT_TICKS, sur: _17c ? { id: String(_17c.S[0].nodeId), nom: _17c.S[0].name, t0: _17c.S[0].start.seconds, choisi: !!(_17a && d3Est(_17a)) } : null });
} catch (_17e) { return "NON"; }
}
function d3Audio(_17f, _17g) {
try {
var _17h = app.project.activeSequence, _17i = [], _17j = {}, _17k, _17l, _17m, _17n, _17o, _17p; for (_17k = 0; _17k < _17h.audioTracks.numTracks; _17k++) { if (_17h.audioTracks[_17k].isMuted()) continue;
for (_17l = 0; _17l < _17h.audioTracks[_17k].clips.numItems; _17l++) { _17m = _17h.audioTracks[_17k].clips[_17l]; if (_17m.start.seconds >= _17g || _17m.end.seconds <= _17f || rtOff(_17m)) continue; _17n = ""; try { _17n = rtChemin(_17m.projectItem.getMediaPath()); } catch (_17q) {} if (!_17n) continue; _17o = _17n + "|" + _17m.start.ticks; if (_17j[_17o]) continue; _17j[_17o] = 1; _17p = 1; try { _17p = Number(_17m.getSpeed()) || 1; } catch (_17r) {} _17i.push({ f: _17n, a: _17m.start.seconds, b: _17m.end.seconds, e: _17m.inPoint.seconds * _17p, v: _17p }); } }
return rtJson({ L: _17i });
} catch (_17s) { return "ERR:" + _17s.toString(); }
}
function d3Retire(_17t) { for (var _17u = _17t.S.length - 1; _17u >= 0; _17u--) _17t.S[_17u].remove(false, false); if (_17t.f) _17t.f.c.remove(false, false); }
function d3Item(_17v) {
var _17w = app.project.rootItem, _17x = null, _17y, _17z = new File(_17v).fsName; for (_17y = 0; _17y < _17w.children.numItems; _17y++) if (_17w.children[_17y].name === "RED 3D" && _17w.children[_17y].type === 2) _17x = _17w.children[_17y];
if (!_17x) _17x = _17w.createBin("RED 3D");
function _180() { for (var _182 = _17x.children.numItems - 1; _182 >= 0; _182--) try { if (rtMeme(_17x.children[_182].getMediaPath(), _17z)) return _17x.children[_182]; } catch (_183) {} return null; }
var _181 = _180(); if (_181) return _181; if (!new File(_17v).exists) return null; app.project.importFiles([_17z], true, _17x, false); return _180();
}
function d3Vue(_184) {
var _185 = app.project.activeSequence, _186 = null, _187 = "OK"; if (!_185) return "ERR:Ouvre une séquence d'abord.";
try {
var _188 = Number(_185.timebase), _189 = Number(_185.getPlayerPosition().ticks), _18a, _18b, _18c = [], _18d, _18e, _18f, _18g, _18h = rtParNom(_185, [D3_NOM, D3_FOND]);
for (_18a = _18h.length - 1; _18a >= 0; _18a--) { _18b = _18h[_18a].c; if (!rtOff(_18b)) _18c.push([Number(_18b.start.ticks), Number(_18b.end.ticks)]); }
function _18i(_18j) { for (var _18k = 0; _18k < _18c.length; _18k++) if (_18c[_18k][0] <= _18j && _18c[_18k][1] > _18j) return _18c[_18k]; return null; }
for (_18e = 0; _18e < 2; _18e++) { _18d = _189; _18f = 0; while ((_18g = _18i(_18d)) && _18f++ < 200) _18d = _18e ? _18g[1] : _18g[0] - _188; if (_18d >= 0 && _18d < Number(_185.end) && !_18i(_18d)) break; _18d = _189; }
app.enableQE(); if (_18d !== _189) { _186 = _185.getPlayerPosition().ticks; _185.setPlayerPosition(String(_18d)); }
lumPhoto(_184);
} catch (_18l) { _187 = "ERR:" + _18l.toString(); }
if (_186 !== null) _185.setPlayerPosition(_186);
return _187;
}
function d3Pistes(_18m, _18n, _18o, _18p) {
var _18q = Number(_18m.timebase), _18r = -1, _18s = [], _18t, _18u, _18v;
for (_18t = 0; _18t < _18m.videoTracks.numTracks; _18t++) for (_18u = 0; _18u < _18m.videoTracks[_18t].clips.numItems; _18u++) { _18v = _18m.videoTracks[_18t].clips[_18u]; if (Number(_18v.start.ticks) < _18o - _18q / 2 && Number(_18v.end.ticks) > _18n + _18q / 2) _18r = _18t; }
for (_18t = _18r + 1; _18t < _18m.videoTracks.numTracks && _18s.length < _18p; _18t++) if (!_18m.videoTracks[_18t].isLocked() && !_18m.videoTracks[_18t].isMuted()) _18s.push(_18t);
while (_18s.length < _18p) { app.enableQE(); var _18w = _18m.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _18w, 0); if (_18m.videoTracks.numTracks <= _18w) return null; _18s.push(_18w); }
return _18s;
}
function d3Scene(_18x) {
var _18y = null, _18z;
try {
var _190 = app.project.activeSequence, _191, _192; if (!_190 || _190.sequenceID !== _18x.id) return "ERR:La séquence a changé."; var _193 = d3Item(_18x.fo); if (!_193) return "ERR:Fichier de la scène introuvable.";
var _194 = Number(_190.timebase), _195 = Math.round(Number(_190.getPlayerPosition().ticks) / _194) - _18x.avance, _196 = _195 * _194, _197, _198, _199, _19a, _19b;
if (_18x.remplace) { _192 = d3Sous(_190); if (!_192) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _196 = Number(_192.o.c.start.ticks); }
else if (_195 < 0) return "ERR:Il manque " + (-_195) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_192) d3Retire(_192);
_197 = _196 + _18x.n * _194; _198 = d3Pistes(_190, _196, _197, 1); if (!_198) return "ERR:Ajoute une piste vidéo libre au-dessus."; _199 = _190.videoTracks[_198[0]];
_193.setInPoint(0, 4); _193.setOutPoint((_18x.n * _194 - _194 / 4) / RT_TICKS, 4); _199.overwriteClip(_193, rtT(_196)); for (_18z = 0; _18z < _199.clips.numItems; _18z++) if (Math.abs(Number(_199.clips[_18z].start.ticks) - _196) < _194 / 2) _18y = _199.clips[_18z];
if (!_18y) return "ERR:Scène non posée."; _18y.end = rtT(_197); if (Math.abs(Number(_18y.end.ticks) - _197) > _194) throw new Error("Longueur refusée par Premiere."); _18y.name = D3_NOM + _18x.nom;
if (_18x.fondu > 0) { _19a = _18y.components[0].properties[0]; _19a.setTimeVarying(true); for (_18z = 0; _18z < 2; _18z++) { _19b = new Time(); _19b.ticks = String(Math.round(Number(_18y.inPoint.ticks) + (_18z ? _18x.n - 1 : Math.max(0, _18x.n - 1 - _18x.fondu)) * _194)); _19a.addKey(_19b); _19a.setValueAtKey(_19b, _18z ? 0 : 100, false); } }
try { var _19c = _190.getSelection(); for (_191 = 0; _19c && _191 < _19c.length; _191++) _19c[_191].setSelected(false, false); } catch (_19d) {} _18y.components[1].properties[1].setValue(_18x.ech, true);
return "OK:" + _198[0];
} catch (_19e) { if (_18y) try { _18y.remove(false, false); } catch (_19f) {} return "ERR:" + _19e.toString() + " (ligne " + _19e.line + ")"; }
}
function d3Pose(_19g) {
var _19h = [];
try {
var _19i = app.project.activeSequence, _19j, _19k, _19l; if (!_19i || _19i.sequenceID !== _19g.id) return "ERR:La séquence a changé.";
var _19m, _19n, _19o = _19g.ff ? d3Item(_19g.ff) : (_19g.deco ? rtModele(_19i) : null); for (_19j = 0; _19j < _19g.L.length; _19j++) if (!(_19g.L[_19j].it = d3Item(_19g.L[_19j].fo))) return "ERR:Fichier de l'objet introuvable : " + _19g.L[_19j].nom; if (_19g.ff && !_19o) return "ERR:Fichier du fond introuvable."; if (_19g.deco && !_19o) return "ERR:Calque modèle absent."; if (_19g.deco) rtRepere(_19o);
var _19p = Number(_19i.timebase), _19q = RT_TICKS, _19r = Math.round(Number(_19g.pos || _19i.getPlayerPosition().ticks) / _19p) * _19p, _19s = _19g.n, _19t = null, _19u = [], _19v = [];
if (_19g.remplace) { var _19w = d3Sous(_19i); if (!_19w) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19g.vs && String(_19w.o.c.start.ticks) !== _19g.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19r = Number(_19w.o.c.start.ticks); try { _19t = _19w.o.c.components[1].properties[0].isTimeVarying() ? null : _19w.o.c.components[1].properties[0].getValue(); } catch (_1ah) {} d3Retire(_19w); }
var _19x = _19r + _19s * _19p;
var _19y = _19o ? 2 : 1; _19u = d3Pistes(_19i, _19r, _19x, _19y); if (!_19u) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _19z(_1ai, _1aj, _1ak, _1al, _1am, _1an) {
var _1ao = _19r + _1am * _19p, _1ap; _1ap = _1ao + _1an * _19p;
_1ai.setInPoint(_1al, 4); _1ai.setOutPoint(_1al + (_1an * _19p - _19p / 4) / _19q, 4); var _1aq = _19i.videoTracks[_1aj], _1ar = null, _1as; _1aq.overwriteClip(_1ai, rtT(_1ao)); for (_1as = 0; _1as < _1aq.clips.numItems; _1as++) if (Math.abs(Number(_1aq.clips[_1as].start.ticks) - _1ao) < _19p / 2) _1ar = _1aq.clips[_1as];
if (!_1ar) throw new Error("Objet non posé."); _19h.push(_1ar); _1ar.end = rtT(_1ap); if (Math.abs(Number(_1ar.end.ticks) - _1ap) > _19p) throw new Error("Longueur refusée par Premiere."); _1ar.name = _1ak; return _1ar;
}
function _1a0(_1at, _1au, _1av) { var _1aw = coEffet(RT_FX[_1av][1]), _1ax = _1aw ? coPoseFx(_1at, _1au, _1aw) : null; if (!_1ax || _1ax.matchName !== RT_FX[_1av][0]) { _19v.push(RT_FX[_1av][1][0]); return null; } return _1ax; }
function _1a1(_1ay) { for (var _1az = 1; _1az < _19n.length; _1az++) if (Math.abs(_19n[_1az][_1ay] - _19n[0][_1ay]) > 1e-3) return true; return false; }
function _1a2(_1b0, _1b1, _1b2, _1b3) {
var _1b4 = Number(_1b1.inPoint.ticks), _1b5, _1b6, _1b7 = false; for (_1b5 = 0; _1b5 < _1b2.length; _1b5++) if (_1a1(_1b2[_1b5])) _1b7 = true; if (!_1b7) { _1b0.setValue(_1b3(_19n[0]), false); return; }
_1b0.setTimeVarying(true); for (_1b5 = 0; _1b5 < _19n.length; _1b5++) { _1b6 = new Time(); _1b6.ticks = String(Math.round(_1b4 + _19n[_1b5][0] * _19p)); _1b0.addKey(_1b6); _1b0.setValueAtKey(_1b6, _1b3(_19n[_1b5]), false); }
}
function _1a3(_1b8, _1b9) { if (!_1a1(6) && !(_19n[0][6] > 0)) return; var _1ba = _1a0(_1b8, _1b9, "teinte"); if (!_1ba) return; _1ba.properties[0].setColorValue(255, 255, 255, 255, false); _1ba.properties[1].setColorValue(255, 255, 255, 255, false); _1a2(_1ba.properties[2], _1b8, [6], function (_1bb) { return _1bb[6]; }); }
if (_19g.deco) {
var _1a4 = _19z(_19o, _19u[0], D3_FOND, RT_REPERE, 0, _19s), _1a5;
function _1a6(_1bc, _1bd) { var _1be = Number(_1a4.inPoint.ticks), _1bf = _19g.deco.K, _1bg, _1bh; if (_19s < 3) { _1bc.setValue(_1bd(1), false); return; } _1bc.setTimeVarying(true); for (_1bg = 0; _1bg < _1bf.length; _1bg++) { if (_1bg && _1bg < _1bf.length - 1 && _1bf[_1bg - 1] === _1bf[_1bg] && _1bf[_1bg + 1] === _1bf[_1bg]) continue; _1bh = new Time(); _1bh.ticks = String(Math.round(_1be + _1bg * _19p)); _1bc.addKey(_1bh); _1bc.setValueAtKey(_1bh, _1bd(_1bf[_1bg]), false); } }
if (_19g.deco.sombre > 0 && (_1a5 = _1a0(_1a4, _19u[0], "niveaux"))) { _1a6(_1a5.properties[2], function (_1bi) { return 16 * _1bi * _19g.deco.sombre; }); _1a6(_1a5.properties[3], function (_1bj) { return 255 - 239 * _1bj * _19g.deco.sombre; }); }
if (_19g.deco.flou > 0 && (_1a5 = _1a0(_1a4, _19u[0], "flou"))) { _1a5.properties[2].setValue(true, false); _1a6(_1a5.properties[0], function (_1bk) { return _1bk * _19g.deco.flou; }); }
} else if (_19o) { _19n = _19g.K; var _1a7 = _19z(_19o, _19u[0], D3_FOND, 0, 0, _19s), _1a8 = _1a7.components[1].properties[1], _1a9 = Number(_1a7.inPoint.ticks), _1aa, _1ab; _1a3(_1a7, _19u[0]); if (_19s < 3) _1a8.setValue(_19g.echF * 1.04, false); else { _1a8.setTimeVarying(true); for (_1aa = 0; _1aa < 2; _1aa++) { _1ab = new Time(); _1ab.ticks = String(Math.round(_1a9 + _1aa * (_19s - 1) * _19p)); _1a8.addKey(_1ab); _1a8.setValueAtKey(_1ab, _19g.echF * (1.04 + _1aa * 0.04 * _19s * _19p / _19q), false); } } }
var _1ac = _19u[_19y - 1], _1ad, _1ae;
for (_19m = 0; _19m < _19g.L.length; _19m++) {
_19n = _19g.L[_19m].K; _1ad = _19z(_19g.L[_19m].it, _1ac, D3_NOM + _19g.L[_19m].nom, _19g.deb || 0, _19g.L[_19m].d, _19g.L[_19m].n); _1ad.components[1].properties[1].setValue(_19g.ech, false); if (_19t) try { _1ad.components[1].properties[0].setValue(_19t, false); } catch (_1bl) {}
if (_19g.plein) { if (_1ae = _1a0(_1ad, _1ac, "teinte")) { _1ae.properties[0].setColorValue(255, _19g.plein[0], _19g.plein[1], _19g.plein[2], false); _1ae.properties[1].setColorValue(255, _19g.plein[0], _19g.plein[1], _19g.plein[2], false); _1ae.properties[2].setValue(100, false); } }
else if (_19g.reflet > 0 && (_1ae = _1a0(_1ad, _1ac, "teinte"))) { _1ae.properties[0].setColorValue(255, 0, 0, 0, false); _1ae.properties[1].setColorValue(255, _19g.coul[0], _19g.coul[1], _19g.coul[2], false); _1ae.properties[2].setValue(_19g.reflet, false); }
_1a3(_1ad, _1ac);
if (_1a1(7) && (_1ae = _1a0(_1ad, _1ac, "flou"))) _1a2(_1ae.properties[0], _1ad, [7], function (_1bm) { return _1bm[7]; });
if (_19g.ombre > 0 && (_1ae = _1a0(_1ad, _1ac, "ombre"))) { _1ae.properties[0].setColorValue(255, 0, 0, 0, false); _1ae.properties[1].setValue(_19g.ombre * 2.55, false); _1ae.properties[2].setValue(180 - (_19g.miroir ? -1 : 1) * (_19g.angle || 0), false); _1ae.properties[3].setValue(28, false); _1ae.properties[4].setValue(60, false); }
if ((_1a1(1) || _1a1(2) || _1a1(3) || _1a1(4) || _1a1(8) || Math.abs(_19n[0][8] - 1) > 0.001 || Math.abs(_19n[0][3] - 100) > 0.01 || Math.abs(_19n[0][4]) > 0.01 || _19n[0][1] || _19n[0][2] || _19g.miroir) && (_1ae = _1a0(_1ad, _1ac, "transfo"))) {
_1ae.properties[0].setValue([0.5, 0.5], false); _1ae.properties[2].setValue(false, false); _1ae.properties[9].setValue(false, false); _1ae.properties[10].setValue(200, false);
_1a2(_1ae.properties[1], _1ad, [1, 2], function (_1bn) { return [0.5 + _1bn[1], 0.5 + _1bn[2]]; }); _1a2(_1ae.properties[3], _1ad, [3], function (_1bo) { return Math.max(0.01, _1bo[3]); }); _1a2(_1ae.properties[4], _1ad, [3, 8], function (_1bp) { var _1bq = _1bp[3] * _1bp[8] * (_19g.miroir ? -1 : 1); return Math.abs(_1bq) < 0.01 ? 0.01 : _1bq; }); _1a2(_1ae.properties[7], _1ad, [4], function (_1br) { return _1br[4]; });
}
if (_1a1(5)) _1a2(_1ad.components[0].properties[0], _1ad, [5], function (_1bs) { return _1bs[5]; });
}
try { var _1af = _19i.getSelection(); for (_19j = 0; _1af && _19j < _1af.length; _19j++) _1af[_19j].setSelected(false, false); } catch (_1bt) {} _1ad.components[1].properties[1].setValue(_19g.ech, true);
for (_19j = _19v.length - 1; _19j > 0; _19j--) for (_19k = 0; _19k < _19j; _19k++) if (_19v[_19k] === _19v[_19j]) { _19v.splice(_19j, 1); break; } return "OK:" + _1ac + "/" + _19v.join(", ");
} catch (_1bu) { for (var _1ag = 0; _1ag < _19h.length; _1ag++) try { _19h[_1ag].remove(false, false); } catch (_1bv) {} return "ERR:" + _1bu.toString() + " (ligne " + _1bu.line + ")"; }
}
function d3Enleve() {
try { var _1bw = app.project.activeSequence; if (!_1bw) return "ERR:Ouvre une séquence d'abord."; var _1bx = d3Sous(_1bw); if (!_1bx) return "OK:0"; d3Retire(_1bx); return "OK:" + _1bx.S.length; } catch (_1by) { return "ERR:" + _1by.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1bz) { return _1bz.name.indexOf(PO_NOM) === 0 || _1bz.name.indexOf(PO_OVE) === 0 || _1bz.name.indexOf(PO_REG) === 0 || _1bz.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c0) {
var _1c1 = Number(_1c0.getPlayerPosition().ticks), _1c2 = null, _1c3, _1c4, _1c5, _1c6, _1c7 = true, _1c8 = rtParNom(_1c0, [PO_NOM, PO_OVE]);
for (_1c3 = 0; _1c3 < 2 && !_1c2; _1c3++) for (_1c4 = 0; _1c4 < _1c8.length; _1c4++) { _1c5 = _1c8[_1c4].c; if (_1c3 ? Number(_1c5.start.ticks) <= _1c1 && Number(_1c5.end.ticks) > _1c1 : _1c5.isSelected()) { _1c2 = _1c8[_1c4]; break; } }
if (!_1c2) return null; _1c6 = [_1c2.c];
while (_1c7) { _1c7 = false; for (_1c4 = 0; _1c4 < _1c8.length; _1c4++) { _1c5 = _1c8[_1c4].c; if (_1c8[_1c4].p !== _1c2.p || _1c8[_1c4].nom !== _1c2.nom || _1c5.projectItem.nodeId !== _1c2.c.projectItem.nodeId) continue; if (String(_1c5.end.ticks) === String(_1c6[0].start.ticks)) { _1c6.unshift(_1c5); _1c7 = true; } else if (String(_1c5.start.ticks) === String(_1c6[_1c6.length - 1].end.ticks)) { _1c6.push(_1c5); _1c7 = true; } } }
return { S: _1c6, p: _1c2.p, R: poRegardDe(_1c0, _1c6, _1c2.p) };
}
function poRegardDe(_1c9, _1ca, _1cb) {
if (_1ca[0].name.indexOf(PO_OVE) !== 0) return null; var _1cc = PO_REG + _1ca[0].name.slice(PO_OVE.length), _1cd = Number(_1ca[0].start.ticks), _1ce = Number(_1ca[_1ca.length - 1].end.ticks), _1cf = rtParNom(_1c9, [_1cc]), _1cg, _1ch, _1ci, _1cj, _1ck = null;
for (_1cg = 0; _1cg < _1cf.length; _1cg++) { _1ch = _1cf[_1cg].c; if (_1cf[_1cg].p >= _1cb || _1ch.name !== _1cc || !rtAdj(_1ch)) continue; _1ci = Number(_1ch.start.ticks); _1cj = Number(_1ch.end.ticks); if (Math.min(_1ce, _1cj) - Math.max(_1cd, _1ci) > (_1cj - _1ci) / 2 && (!_1ck || _1cf[_1cg].p > _1ck.p)) _1ck = _1cf[_1cg]; }
return _1ck;
}
function poTemps(_1cl, _1cm) {
var _1cn = {}, _1co = null, _1cp, _1cq, _1cr, _1cs, _1ct, _1cu, _1cv; _1cm /= RT_TICKS;
for (_1cq = 0; _1cq < _1cl.audioTracks.numTracks; _1cq++) for (_1cr = 0; _1cr < _1cl.audioTracks[_1cq].clips.numItems; _1cr++) { _1cs = _1cl.audioTracks[_1cq].clips[_1cr]; _1ct = ""; try { _1ct = String(_1cs.projectItem.getMediaPath()); } catch (_1cw) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1ct) || _1cs.name.indexOf(SFX_NOM) === 0 || rtOff(_1cs)) continue; if (!_1cn[_1ct]) _1cn[_1ct] = { d: 0, L: [] }; _1cn[_1ct].d += _1cs.end.seconds - _1cs.start.seconds; _1cn[_1ct].L.push(_1cs); }
for (_1cp in _1cn) if (_1cn.hasOwnProperty(_1cp) && _1cn[_1cp].d >= 8 && (!_1co || _1cn[_1cp].d > _1co.d)) _1co = _1cn[_1cp]; if (!_1co) return _1cm;
for (_1cq = 0; _1cq < _1co.L.length; _1cq++) { _1cs = _1co.L[_1cq]; _1cv = _1cs.start.seconds <= _1cm + .001 ? _1cm - _1cs.start.seconds : 1e6 + _1cs.start.seconds - _1cm; if (!_1cu || (_1cs.end.seconds > _1cm ? _1cv : _1cv + 1e5) < _1cu.d) _1cu = { d: _1cs.end.seconds > _1cm ? _1cv : _1cv + 1e5, c: _1cs }; }
return Math.max(0, _1cu.c.inPoint.seconds + _1cm - _1cu.c.start.seconds);
}
function poRegard(_1cx, _1cy, _1cz, _1d0, _1d1) {
var _1d2 = rtModele(_1cx), _1d3 = Number(_1cx.timebase), _1d4 = _1cx.videoTracks[_1cz], _1d5 = null, _1d6, _1d7, _1d8, _1d9, _1da, _1db, _1dc; if (!_1d2) throw new Error("Calque modèle absent.");
for (_1d6 = 0; _1d6 < _1cy.fx.length; _1d6++) if (!coEffet(_1cy.fx[_1d6].noms)) throw new Error("Effet absent de ce Premiere : " + _1cy.fx[_1d6].noms[0]);
_1d2.setInPoint(0, 4); _1d2.setOutPoint((_1d1 - _1d0) / RT_TICKS, 4); _1d4.overwriteClip(_1d2, rtT(_1d0)); for (_1d6 = 0; _1d6 < _1d4.clips.numItems; _1d6++) if (Math.abs(Number(_1d4.clips[_1d6].start.ticks) - _1d0) < _1d3 / 2) _1d5 = _1d4.clips[_1d6]; if (!_1d5) throw new Error("Calque d'effets non posé.");
try {
_1d5.name = PO_REG + _1cy.nom; if (Math.abs(Number(_1d5.end.ticks) - _1d1) > _1d3 / 2) _1d5.end = rtT(_1d1);
for (_1d6 = 0; _1d6 < _1cy.fx.length; _1d6++) {
_1da = _1cy.fx[_1d6]; _1d8 = coPoseFx(_1d5, _1cz, coEffet(_1da.noms)); if (!_1d8 || _1d8.matchName !== _1da.m) throw new Error("Effet non posé : " + _1da.noms[0]);
for (_1d7 = 0; _1da.v && _1d7 < _1da.v.length; _1d7++) _1d8.properties[_1da.v[_1d7][0]].setValue(_1da.v[_1d7][1], false);
for (_1d7 = 0; _1da.coul && _1d7 < _1da.coul.length; _1d7++) _1d8.properties[_1da.coul[_1d7][0]].setColorValue(255, _1da.coul[_1d7][1], _1da.coul[_1d7][2], _1da.coul[_1d7][3], false);
for (_1d7 = 0; _1da.anim && _1d7 < _1da.anim.length; _1d7++) { _1db = _1d8.properties[_1da.anim[_1d7][0]]; _1db.setTimeVarying(true); for (_1d9 = 0; _1d9 < _1da.anim[_1d7][1].length; _1d9++) { _1dc = new Time(); _1dc.seconds = _1d5.inPoint.seconds + _1da.anim[_1d7][1][_1d9][0] * _1d3 / RT_TICKS; _1db.addKey(_1dc); _1db.setValueAtKey(_1dc, _1da.anim[_1d7][1][_1d9][1], false); } }
}
_1d5.components[0].properties[0].setValue(_1cy.op, true);
} catch (_1dd) { _1d5.remove(false, false); throw _1dd; }
return _1d5;
}
function poIci() {
try { var _1de = app.project.activeSequence, _1df = Number(_1de.getPlayerPosition().ticks), _1dg = "OK:", _1dh, _1di, _1dj; for (_1dh = 0; _1dh < _1de.videoTracks.numTracks; _1dh++) for (_1di = 0; _1di < _1de.videoTracks[_1dh].clips.numItems; _1di++) { _1dj = _1de.videoTracks[_1dh].clips[_1di]; if (Number(_1dj.start.ticks) <= _1df && Number(_1dj.end.ticks) > _1df && !rtOff(_1dj)) { if (lumEst(_1dj)) _1dg += "L"; else if (poEst(_1dj)) _1dg += "P"; } } return _1dg; } catch (_1dk) { return "OK:"; }
}
function poInfo() {
try {
var _1dl = app.project.activeSequence, _1dm, _1dn = ""; if (!_1dl) return "NON"; _1dm = poSous(_1dl); if (!_1dm) return "RIEN"; try { _1dn = new File(_1dm.S[0].projectItem.getMediaPath()).name; } catch (_1do) {}
return rtJson({ nom: _1dm.S[0].name, f: decodeURIComponent(_1dn), s: String(_1dm.S[0].start.ticks), e: String(_1dm.S[_1dm.S.length - 1].end.ticks), op: Number(_1dm.S[0].components[0].properties[0].getValue()) });
} catch (_1dp) { return "NON"; }
}
function poItem(_1dq, _1dr, _1ds) {
var _1dt = app.project.rootItem, _1du = null, _1dv, _1dw = new File(_1dq).fsName, _1dx, _1dy, _1dz = _1dr ? "RED PARTICULES" : "RED OVERLAYS"; for (_1dv = 0; _1dv < _1dt.children.numItems; _1dv++) if (_1dt.children[_1dv].name === _1dz && _1dt.children[_1dv].type === 2) _1du = _1dt.children[_1dv];
if (!_1du) _1du = _1dt.createBin(_1dz);
function _1e0() { for (var _1e1 = _1du.children.numItems - 1; _1e1 >= 0; _1e1--) try { if (rtMeme(_1du.children[_1e1].getMediaPath(), _1dw)) return _1du.children[_1e1]; } catch (_1e2) {} return null; }
_1dx = _1e0(); if (_1dx) return _1dx; if (!new File(_1dq).exists) return null; app.project.importFiles([_1dw], true, _1du, !!_1dr); _1dx = _1e0(); if (!_1dx) return null;
if (_1dr) { _1dy = _1dx.getFootageInterpretation(); if (Math.abs(_1dy.frameRate - _1ds) > 0.0005) { _1dy.frameRate = _1ds; _1dx.setFootageInterpretation(_1dy); } }
try { _1dx.setScaleToFrameSize(); } catch (_1e3) {}
return _1dx;
}
function poPose(_1e4) {
var _1e5 = [], _1e6, _1e7 = "", _1e8 = -1;
try {
var _1e9 = app.project.activeSequence, _1ea, _1eb, _1ec, _1ed, _1ee, _1ef, _1eg, _1eh, _1ei, _1ej, _1ek, _1el; if (!_1e9 || _1e9.sequenceID !== _1e4.id) return "ERR:La séquence a changé."; _1eb = Number(_1e9.timebase);
_1ej = poItem(_1e4.f, _1e4.suite, RT_TICKS / _1eb); if (!_1ej) return "ERR:Fichier introuvable."; _1ec = Number(_1e4.s); _1ed = Number(_1e4.e);
if (_1e4.suite) _1ef = _1e4.n; else { try { _1ej.clearInPoint(); _1ej.clearOutPoint(); } catch (_1eo) {} _1ef = Math.floor((_1ej.getOutPoint().seconds - _1ej.getInPoint().seconds) * RT_TICKS / _1eb + 0.01); } if (!(_1ef > 0)) return "ERR:Durée du fichier illisible.";
if ((_1ed - _1ec) / _1eb / _1ef > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1e4.remplace) { _1ea = poSous(_1e9); if (!_1ea) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1e4.vs && (String(_1ea.S[0].start.ticks) !== _1e4.vs || String(_1ea.S[_1ea.S.length - 1].end.ticks) !== _1e4.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1eg = _1ea.p; _1eh = _1e9.videoTracks[_1eg]; _1el = _1eh.isLocked() || !!_1e4.regard && !_1ea.R; if (_1ea.R) { _1e8 = _1ea.R.p; if (_1e9.videoTracks[_1e8].isLocked()) return "ERR:La piste V" + (_1e8 + 1) + " est verrouillée."; } for (_1ei = 0; _1ei < _1eh.clips.numItems; _1ei++) if (Number(_1eh.clips[_1ei].start.ticks) < _1ed - _1eb / 2 && Number(_1eh.clips[_1ei].end.ticks) > _1ec + _1eb / 2) { for (_1ee = 0, _1e6 = false; _1ee < _1ea.S.length; _1ee++) if (_1ea.S[_1ee].nodeId === _1eh.clips[_1ei].nodeId) _1e6 = true; if (!_1e6) _1el = true; } _1e6 = null;
for (_1ei = _1ea.S.length - 1; _1ei >= 0; _1ei--) _1ea.S[_1ei].remove(false, false); if (_1ea.R) _1ea.R.c.remove(false, false); _1e7 = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1el) { _1eg = d3Pistes(_1e9, _1ec, _1ed, _1e4.regard ? 2 : 1); if (!_1eg) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1e7; _1e8 = _1eg[0]; _1eg = _1eg[_1eg.length - 1]; } }
else { _1eg = d3Pistes(_1e9, _1ec, _1ed, _1e4.regard ? 2 : 1); if (!_1eg) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1e8 = _1eg[0]; _1eg = _1eg[_1eg.length - 1]; }
_1eh = _1e9.videoTracks[_1eg]; try { var _1em = _1e9.getSelection(); for (_1ei = 0; _1em && _1ei < _1em.length; _1ei++) _1em[_1ei].setSelected(false, false); } catch (_1ep) {}
if (_1e4.regard) { _1e4.regard.nom = _1e4.nom; _1e4.regard.op = _1e4.op; _1e5.push(poRegard(_1e9, _1e4.regard, _1e8, _1ec, _1ed)); }
var _1en = _1e4.regard ? Math.round(poTemps(_1e9, _1ec) * RT_TICKS / _1eb) % _1ef : 0;
for (_1ee = _1ec; _1ee < _1ed - _1eb / 2; _1ee = _1ek, _1en = 0) {
_1ek = Math.min(_1ed, _1ee + (_1ef - _1en) * _1eb); _1ej.setInPoint((_1en + (_1en ? .25 : 0)) * _1eb / RT_TICKS, 4); _1ej.setOutPoint((_1en * _1eb + _1ek - _1ee - _1eb / 4) / RT_TICKS, 4); _1eh.overwriteClip(_1ej, rtT(_1ee)); _1e6 = null; for (_1ei = 0; _1ei < _1eh.clips.numItems; _1ei++) if (Math.abs(Number(_1eh.clips[_1ei].start.ticks) - _1ee) < _1eb / 2) _1e6 = _1eh.clips[_1ei];
if (!_1e6) throw new Error("Calque non posé."); _1e5.push(_1e6); _1e6.end = rtT(_1ek); if (Math.abs(Number(_1e6.end.ticks) - _1ek) > _1eb) throw new Error("Longueur refusée par Premiere.");
_1e6.name = (_1e4.suite ? PO_NOM : PO_OVE) + _1e4.nom; _1e6.components[0].properties[1].setValue(_1e4.fus, false); _1e6.components[0].properties[0].setValue(_1e4.op, false); _1e6.components[1].properties[1].setValue(_1e4.ech, _1ek >= _1ed - _1eb / 2);
}
return "OK:" + _1eg + "/" + (_1e5.length - (_1e4.regard ? 1 : 0));
} catch (_1eq) { for (_1el = 0; _1el < _1e5.length; _1el++) try { _1e5[_1el].remove(false, false); } catch (_1er) {} return "ERR:" + _1eq.toString() + " (ligne " + _1eq.line + ")." + _1e7; }
}
function poEnleve() { try { var _1es = app.project.activeSequence, _1et, _1eu; if (!_1es) return "ERR:Ouvre une séquence d'abord."; _1et = poSous(_1es); if (!_1et) return "OK:0"; for (_1eu = _1et.S.length - 1; _1eu >= 0; _1eu--) _1et.S[_1eu].remove(false, false); if (_1et.R) _1et.R.c.remove(false, false); return "OK:1"; } catch (_1ev) { return "ERR:" + _1ev.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1ew, _1ex) {
var _1ey = rtParNom(_1ew, [PAS_NOM]), _1ez, _1f0 = Number(_1ew.timebase); for (_1ez = 0; _1ez < _1ey.length; _1ez++) if (Number(_1ey[_1ez].c.start.ticks) < _1ex + _1f0 && Number(_1ey[_1ez].c.end.ticks) > _1ex - _1f0) return _1ey[_1ez]; return null;
}
function pasImages(_1f1, _1f2, _1f3, _1f4, _1f5, _1f6) {
var _1f7 = app.project.activeSequence, _1f8 = [], _1f9 = [], _1fa, _1fb, _1fc, _1fd = "OK", _1fe = null, _1ff;
try {
if (!_1f7 || _1f7.sequenceID !== _1f1) return "ERR:La séquence a changé."; _1f2 = Number(_1f2); _1ff = Number(_1f7.timebase); _1fa = rtParNom(_1f7, [PAS_NOM, "RED "]);
for (_1fb = 0; _1fb < _1fa.length; _1fb++) { _1fc = _1fa[_1fb].c; if ((_1fa[_1fb].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1fc)) && !rtOff(_1fc) && Number(_1fc.start.ticks) < _1f2 + _1ff && Number(_1fc.end.ticks) > _1f2 - _1ff) { _1fc.disabled = true; _1f8.push(_1fc); } }
for (_1fb = 0; _1fb < _1f4; _1fb++) _1f9.push(_1f5 + (_1f3 + _1fb)); app.enableQE();
if (!rtSuite(_1f7, _1f2 + _1f3 * _1ff, _1f4, _1f9, "jpg", _1f6)) { _1fe = _1f7.getPlayerPosition().ticks; for (_1fb = 0; _1fb < _1f4; _1fb++) { _1f7.setPlayerPosition(String(_1f2 + (_1f3 + _1fb) * _1ff)); lumPhoto(_1f9[_1fb], !_1f6); } }
} catch (_1fg) { _1fd = "ERR:" + _1fg.toString(); }
for (_1fb = 0; _1fb < _1f8.length; _1fb++) try { _1f8[_1fb].disabled = false; } catch (_1fh) {}
if (_1fe !== null) try { _1f7.setPlayerPosition(String(_1fe)); } catch (_1fi) {}
return _1fd;
}
function pasPose(_1fj) {
var _1fk = null;
try {
var _1fl = app.project.activeSequence, _1fm, _1fn, _1fo, _1fp, _1fq, _1fr, _1fs, _1ft = false, _1fu, _1fv, _1fw; if (!_1fl || _1fl.sequenceID !== _1fj.id) return "ERR:La séquence a changé."; _1fm = Number(_1fl.timebase); _1fp = Number(_1fj.x);
for (_1fq = 0; _1fq < _1fl.videoTracks.numTracks && !_1ft; _1fq++) for (_1fr = 0; _1fr < _1fl.videoTracks[_1fq].clips.numItems; _1fr++) if (Math.abs(Number(_1fl.videoTracks[_1fq].clips[_1fr].start.ticks) - _1fp) < _1fm / 2) { _1ft = true; break; }
if (!_1ft) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1fw = poItem(_1fj.f, true, RT_TICKS / _1fm); if (!_1fw) return "ERR:Film introuvable.";
_1fn = _1fp + _1fj.de * _1fm; _1fo = _1fn + _1fj.n * _1fm; _1fu = pasLa(_1fl, _1fp); if (_1fu) _1fu.c.remove(false, false); _1fv = d3Pistes(_1fl, _1fn, _1fo, 1); if (!_1fv) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1fs = _1fl.videoTracks[_1fv[0]];
_1fw.setInPoint(0, 4); _1fw.setOutPoint((_1fj.n - .25) * _1fm / RT_TICKS, 4); _1fs.overwriteClip(_1fw, rtT(_1fn)); for (_1fq = 0; _1fq < _1fs.clips.numItems; _1fq++) if (Math.abs(Number(_1fs.clips[_1fq].start.ticks) - _1fn) < _1fm / 2) _1fk = _1fs.clips[_1fq]; if (!_1fk) return "ERR:Passage non posé.";
_1fk.end = rtT(_1fo); if (Math.abs(Number(_1fk.end.ticks) - _1fo) > _1fm / 2) { _1fk.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fk.name = PAS_NOM + "dans l'objet";
try { var _1fx = _1fl.getSelection(); for (_1fq = 0; _1fx && _1fq < _1fx.length; _1fq++) _1fx[_1fq].setSelected(false, false); _1fk.setSelected(false, true); } catch (_1fy) {}
return "OK:" + _1fv[0];
} catch (_1fz) { try { if (_1fk) _1fk.remove(false, false); } catch (_1g0) {} return "ERR:" + _1fz.toString() + " (ligne " + _1fz.line + ")"; }
}
function pasEnleve(_1g1, _1g2) { try { var _1g3 = app.project.activeSequence, _1g4; if (!_1g3 || _1g3.sequenceID !== _1g1) return "ERR:La séquence a changé."; _1g4 = pasLa(_1g3, Number(_1g2)); if (!_1g4) return "OK:0"; _1g4.c.remove(false, true); return "OK:1"; } catch (_1g5) { return "ERR:" + _1g5.toString(); } }
function mirInfo() {
try {
var _1g6 = [], _1g7 = ""; try { _1g7 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1g9) {}
function _1g8(_1ga) { for (var _1gb = 0; _1gb < _1ga.children.numItems; _1gb++) { var _1gc = _1ga.children[_1gb]; if (_1gc.type === 2) _1g8(_1gc); else if (_1gc.type === 1) try { var _1gd = _1gc.getMediaPath(); if (_1gd && _1g6.length < 5000) _1g6.push(rtChemin(_1gd)); } catch (_1ge) {} } }
_1g8(app.project.rootItem); return rtJson({ dossier: _1g7, medias: _1g6 });
} catch (_1gf) { return rtJson({ err: _1gf.toString() }); }
}
function mirImporte(_1gg) {
try {
var _1gh = app.project.rootItem, _1gi = null, _1gj, _1gk = {}, _1gl = null, _1gm = app.project.sequences, _1gn = 0; for (_1gj = 0; _1gj < _1gm.numSequences; _1gj++) _1gk[_1gm[_1gj].sequenceID] = 1;
for (_1gj = 0; _1gj < _1gh.children.numItems; _1gj++) if (_1gh.children[_1gj].name === "MIROIR" && _1gh.children[_1gj].type === 2) _1gi = _1gh.children[_1gj]; if (!_1gi) _1gi = _1gh.createBin("MIROIR");
app.project.importFiles([new File(_1gg).fsName], true, _1gi, false); _1gm = app.project.sequences; for (_1gj = 0; _1gj < _1gm.numSequences; _1gj++) if (!_1gk[_1gm[_1gj].sequenceID]) _1gl = _1gm[_1gj];
if (!_1gl) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1gl.sequenceID); var _1go = 0, _1gp, _1gq;
for (_1gp = 0; _1gp < _1gl.videoTracks.numTracks; _1gp++) for (_1gq = 0; _1gq < _1gl.videoTracks[_1gp].clips.numItems; _1gq++) { _1go++; try { if (_1gl.videoTracks[_1gp].clips[_1gq].projectItem.isOffline()) _1gn++; } catch (_1gr) {} }
return "OK:" + _1go + "/" + _1gn + "/" + _1gl.name;
} catch (_1gs) { return "ERR:" + _1gs.toString() + " (ligne " + _1gs.line + ")"; }
}
function mirDuree(_1gt) { var _1gu; try { _1gu = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1gt.getProjectColumnsMetadata())); } catch (_1gv) {} return _1gu ? Number(_1gu[1]) / RT_TICKS : 0; }
function mirFilm(_1gw) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1gw); }
function mirSequence(_1gx) {
try {
var _1gy = app.project.activeSequence, _1gz = [], _1h0 = [], _1h1 = [], _1h2 = [], _1h3 = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1h4 = {}, _1h5 = {}, _1h6 = {}, _1h7, _1h8, _1h9, _1ha, _1hb, _1hc = [], _1hd = 0; if (!_1gy) return "ERR:Ouvre d'abord une séquence.";
function _1he(_1hg, _1hh) {
var _1hi = rtChemin(_1hh).toLowerCase(), _1hj, _1hk, _1hl = 1; if (_1h5[_1hi] !== undefined) return _1h5[_1hi]; _1hj = rtChemin(_1hh).replace(/\\/g, "/").split("/"); _1hk = _1hj[_1hj.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1ha = _1hk; while (_1h6[_1ha.toLowerCase()]) _1ha = _1hk + " (" + (++_1hl) + ")"; _1h6[_1ha.toLowerCase()] = 1;
_1h0.push({ nom: _1ha, chemin: rtChemin(_1hh), id: String(_1hg.nodeId), duree: mirDuree(_1hg), dossier: _1hj.length > 1 ? _1hj[_1hj.length - 2] : "" }); return _1h5[_1hi] = _1h0.length - 1;
}
for (_1h7 = 0; _1h7 < _1gy.videoTracks.numTracks; _1h7++) for (_1h8 = 0; _1h8 < _1gy.videoTracks[_1h7].clips.numItems; _1h8++) {
_1h9 = _1gy.videoTracks[_1h7].clips[_1h8]; if (lumEst(_1h9) || poEst(_1h9) || d3Est(_1h9) || rtEstRed(_1h9) || rtAdj(_1h9)) { _1h3.effets++; continue; } try { if (_1h9.projectItem && _1h9.projectItem.isSequence()) { _1h3.sequences++; continue; } } catch (_1hm) {}
_1hb = expMedia(_1h9); if (!_1hb) { if (expTexte(_1h9)) _1h3.textes++; else _1h3.images++; continue; } if (!mirFilm(_1hb)) { _1h3.images++; continue; } try { if (_1h9.projectItem.isOffline()) { _1h3.absents++; continue; } } catch (_1hn) {}
var _1hf = 1; try { _1hf = Math.abs(Number(_1h9.getSpeed())) || 1; if (_1h9.isSpeedReversed()) _1h3.inverses++; } catch (_1ho) {}
_1h1.push({ m: _1he(_1h9.projectItem, _1hb), p: _1h7 + 1, d: _1h9.start.seconds, f: _1h9.end.seconds, e: _1h9.inPoint.seconds * _1hf, v: Math.round(_1hf * 10000) / 100, x: rtOff(_1h9) || _1gy.videoTracks[_1h7].isMuted() ? 1 : 0 });
}
if (_1gx) (function _1hp(_1hq) { for (var _1hr = 0; _1hr < _1hq.children.numItems; _1hr++) { var _1hs = _1hq.children[_1hr], _1ht; if (_1hs.type === 2) { _1hp(_1hs); continue; } if (_1hs.type !== 1) continue; try { if (_1hs.isSequence() || _1hs.isOffline()) continue; _1ht = _1hs.getMediaPath(); if (_1ht && mirFilm(_1ht) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1ht) && !/^RED /.test(_1hq.name) && _1h0.length < 400) _1he(_1hs, _1ht); } catch (_1hu) {} } })(app.project.rootItem);
for (_1h7 = 0; _1h7 < _1gy.audioTracks.numTracks; _1h7++) if (!_1gy.audioTracks[_1h7].isMuted()) for (_1h8 = 0; _1h8 < _1gy.audioTracks[_1h7].clips.numItems; _1h8++) { _1h9 = _1gy.audioTracks[_1h7].clips[_1h8]; if (rtOff(_1h9)) continue; _1hb = expMedia(_1h9); if (_1hb && !mirFilm(_1hb) && _1h9.start.seconds < .001 && _1h9.inPoint.seconds < .001) { _1hb = rtChemin(_1hb); for (_1ha = 0; _1ha < _1hc.length; _1ha++) if (_1hc[_1ha] === _1hb) break; if (_1ha === _1hc.length) _1hc.push(_1hb); } else _1hd++; }
try { _1hb = _1gy.markers.getFirstMarker(); while (_1hb && _1h2.length < 3000) { _1h2.push([_1hb.start.seconds, _1hb.name]); _1hb = _1gy.markers.getNextMarker(_1hb); } } catch (_1hv) {}
return rtJson({ id: _1gy.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1gy.name, w: Number(_1gy.frameSizeHorizontal), h: Number(_1gy.frameSizeVertical), fps: RT_TICKS / Number(_1gy.timebase), fin: Number(_1gy.end) / RT_TICKS, M: _1h0, C: _1h1, K: _1h2, X: _1h3, musique: _1hc.length === 1 && !_1hd ? _1hc[0] : "" });
} catch (_1hw) { return "ERR:" + _1hw.toString() + " (ligne " + _1hw.line + ")"; }
}
function mirPresets(_1hx) {
var _1hy = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1hz = [_1hy + "/MediaIO", _1hy + "/Contents/MediaIO", _1hy.replace(/\/[^\/]*$/, "") + "/MediaIO", _1hy.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1i0, _1i1, _1i2; for (_1i1 = 0; _1i1 < _1hx.length; _1i1++) for (_1i0 = 0; _1i0 < _1hz.length; _1i0++) { _1i2 = new File(_1hz[_1i0] + "/systempresets/" + _1hx[_1i1]); if (_1i2.exists) return _1i2; } return null;
}
function mirSon(_1i3, _1i4) {
var _1i5 = app.project.activeSequence, _1i6 = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1i7, _1i8; if (!_1i5 || _1i5.sequenceID !== _1i3) return "ERR:La séquence a changé, recommence."; if (!_1i6) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1i8 = new File(_1i4); _1i7 = _1i5.exportAsMediaDirect(_1i8.fsName, _1i6.fsName, 0); _1i8 = new File(_1i8.fsName); return _1i8.exists && _1i8.length > 1000 ? "OK:" + _1i8.length : "ERR:Le son n'est pas sorti (" + _1i7 + ")."; } catch (_1i9) { return "ERR:" + _1i9.toString(); }
}
function mirTailles(_1ia) { var _1ib = [], _1ic, _1id; for (_1ic = 0; _1ic < _1ia.length; _1ic++) { _1id = new File(_1ia[_1ic]); _1ib.push(_1id.exists ? _1id.length : 0); } return rtJson(_1ib); }
function mirRange(_1ie, _1if) { try { var _1ig = new File(_1ie), _1ih = new File(_1if), _1ii = _1ig.length; if (_1ih.exists) _1ih.remove(); if (!_1ig.copy(_1ih.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1ig.error; _1ih = new File(_1ih.fsName); if (_1ih.length !== _1ii) return "ERR:Copie incomplète : disque plein ?"; _1ig.remove(); return "OK"; } catch (_1ij) { return "ERR:" + _1ij.toString(); } }
function mirCopie(_1ik, _1il, _1im) {
var _1in = app.project.activeSequence, _1io = null, _1ip = null, _1iq, _1ir = {}, _1is = app.project.sequences, _1it = "ERR:Copie impossible.", _1iu, _1iv, _1iw, _1ix, _1iy, _1iz, _1j0, _1j1, _1j2, _1j3 = false; if (!_1in || _1in.sequenceID !== _1ik) return "ERR:La séquence a changé, recommence.";
(function _1j5(_1j6) { for (var _1j7 = 0; _1j7 < _1j6.children.numItems && !_1io; _1j7++) { var _1j8 = _1j6.children[_1j7]; if (_1j8.type === 2) _1j5(_1j8); else if (String(_1j8.nodeId) === _1il) _1io = _1j8; } })(app.project.rootItem); if (!_1io) return "ERR:Rush introuvable dans le projet.";
try {
_1j1 = _1io.getInPoint(); _1j2 = _1io.getOutPoint(); _1ix = mirDuree(_1io); if (_1ix && (_1j1.seconds > .001 || _1j2.seconds < _1ix - .05)) { _1j3 = true; _1io.clearInPoint(); _1io.clearOutPoint(); }
for (_1iq = 0; _1iq < _1is.numSequences; _1iq++) _1ir[_1is[_1iq].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1io], app.project.rootItem); _1is = app.project.sequences; for (_1iq = 0; _1iq < _1is.numSequences; _1iq++) if (!_1ir[_1is[_1iq].sequenceID]) _1ip = _1is[_1iq]; if (!_1ip) throw new Error("séquence provisoire non créée");
_1iz = Number(_1ip.frameSizeHorizontal); _1j0 = Number(_1ip.frameSizeVertical); _1iy = Math.min(1, 432 / Math.min(_1iz, _1j0)); _1iv = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1iv) throw new Error("réglage de base introuvable dans ce Premiere");
_1iv.encoding = "UTF-8"; _1iv.open("r"); _1iw = _1iv.read(); _1iv.close();
function _1j4(_1j9, _1ja) { var _1jb = _1iw.indexOf(">" + _1j9 + "<"), _1jc = _1iw.lastIndexOf("<ExporterParam ", _1jb), _1jd = _1iw.indexOf("</ExporterParam>", _1jb), _1je = _1jb < 0 ? -1 : _1iw.indexOf("<ParamValue>", _1jc); if (_1je < 0 || _1je > _1jd) throw new Error("réglage " + _1j9); _1iw = _1iw.substring(0, _1je + 12) + _1ja + _1iw.substring(_1iw.indexOf("</ParamValue>", _1je)); }
_1j4("ADBEVideoWidth", Math.round(_1iz * _1iy / 2) * 2); _1j4("ADBEVideoHeight", Math.round(_1j0 * _1iy / 2) * 2); _1j4("ADBEVideoFPS", String(_1ip.timebase)); _1j4("ADBEVideoTargetBitrate", "2."); try { _1j4("ADBEVideoMaxBitrate", "3."); } catch (_1jf) {}
_1ix = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1ix.encoding = "UTF-8"; _1ix.open("w"); _1ix.write(_1iw); _1ix.close(); _1iu = new File(_1im); if (_1iu.exists) _1iu.remove();
_1it = _1ip.exportAsMediaDirect(_1iu.fsName, _1ix.fsName, 0); _1iu = new File(_1iu.fsName); _1it = _1iu.exists && _1iu.length > 1000 ? "OK:" + rtJson({ o: _1iu.length, w: _1iz, h: _1j0, fps: RT_TICKS / Number(_1ip.timebase), son: _1ip.audioTracks.numTracks && _1ip.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1it + ").";
} catch (_1jg) { _1it = "ERR:" + _1jg.toString() + " (ligne " + _1jg.line + ")"; }
try { if (_1ip) app.project.deleteSequence(_1ip); } catch (_1jh) {} try { if (_1j3) { _1io.setInPoint(_1j1.seconds, 4); _1io.setOutPoint(_1j2.seconds, 4); } } catch (_1ji) {} try { app.project.openSequence(_1ik); } catch (_1jj) {}
return _1it;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1jk) {
var _1jl = Number(_1jk.getPlayerPosition().ticks), _1jm, _1jn, _1jo, _1jp = [], _1jq = []; for (_1jm = 0; _1jm < _1jk.videoTracks.numTracks; _1jm++) for (_1jn = 0; _1jn < _1jk.videoTracks[_1jm].clips.numItems; _1jn++) { _1jo = _1jk.videoTracks[_1jm].clips[_1jn]; if (Number(_1jo.start.ticks) > _1jl || Number(_1jo.end.ticks) <= _1jl || !coFilme(_1jo)) continue; _1jp.push({ c: _1jo, p: _1jm }); if (_1jo.isSelected()) _1jq.push({ c: _1jo, p: _1jm }); }
if (_1jq.length === 1 && _1jq[0].p > 0) return _1jq[0]; return _1jp.length > 1 ? _1jp[_1jp.length - 1] : null;
}
function silLa(_1jr, _1js) { var _1jt = rtParNom(_1jr, [SIL_NOM]), _1ju, _1jv = []; for (_1ju = 0; _1ju < _1jt.length; _1ju++) if (Number(_1jt[_1ju].c.start.ticks) <= _1js && Number(_1jt[_1ju].c.end.ticks) > _1js) _1jv.push(_1jt[_1ju].c); return _1jv; }
function silEnleve() { try { var _1jw = app.project.activeSequence, _1jx, _1jy; if (!_1jw) return "ERR:Ouvre une séquence d'abord."; _1jx = silLa(_1jw, Number(_1jw.getPlayerPosition().ticks)); for (_1jy = _1jx.length - 1; _1jy >= 0; _1jy--) _1jx[_1jy].remove(false, false); return "OK:" + _1jx.length; } catch (_1jz) { return "ERR:" + _1jz.toString(); } }
function silDecoupe(_1k0, _1k1) {
var _1k2 = "", _1k3, _1k4 = app.project.rootItem, _1k5 = null, _1k6, _1k7, _1k8 = [], _1k9 = [], _1ka = Number(_1k0.getInPoint()), _1kb = Number(_1k0.getOutPoint()), _1kc; try { _1k2 = String(_1k1.c.nodeId); } catch (_1kd) {}
_1k3 = "RED DECOUPE " + _1k2 + " " + Math.round(_1k1.c.start.seconds * 100) + "-" + Math.round(_1k1.c.end.seconds * 100);
for (_1k6 = 0; _1k6 < _1k4.children.numItems; _1k6++) if (_1k4.children[_1k6].name === "RED SILHOUETTES" && _1k4.children[_1k6].type === 2) _1k5 = _1k4.children[_1k6]; if (!_1k5) _1k5 = _1k4.createBin("RED SILHOUETTES");
try {
for (_1k7 = 0; _1k7 < _1k0.videoTracks.numTracks; _1k7++) { _1k8.push(_1k0.videoTracks[_1k7].isTargeted()); _1k0.videoTracks[_1k7].setTargeted(_1k7 === _1k1.p, true); } for (_1k7 = 0; _1k7 < _1k0.audioTracks.numTracks; _1k7++) { _1k9.push(_1k0.audioTracks[_1k7].isTargeted()); _1k0.audioTracks[_1k7].setTargeted(false, true); }
_1k0.setInPoint(rtPile(_1k1.c.start.seconds)); _1k0.setOutPoint(rtPile(_1k1.c.end.seconds)); _1kc = _1k0.createSubsequence(false);
} finally {
for (_1k7 = 0; _1k7 < _1k8.length; _1k7++) _1k0.videoTracks[_1k7].setTargeted(_1k8[_1k7], true); for (_1k7 = 0; _1k7 < _1k9.length; _1k7++) _1k0.audioTracks[_1k7].setTargeted(_1k9[_1k7], true); _1k0.setInPoint(_1ka > 0 ? rtPile(_1ka) : _1ka); _1k0.setOutPoint(_1kb > 0 ? rtPile(_1kb) : _1kb);
}
if (_1kc) for (_1k7 = 0; _1k7 < _1kc.videoTracks.numTracks; _1k7++) if (_1kc.videoTracks[_1k7].clips.numItems && _1kc.videoTracks[_1k7].isMuted()) _1kc.videoTracks[_1k7].setMute(0);
if (!_1kc || !_1kc.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1kc.name = _1k3; try { _1kc.projectItem.moveBin(_1k5); } catch (_1ke) {} return _1kc.projectItem;
}
function silPistes(_1kf, _1kg, _1kh, _1ki) {
var _1kj = Number(_1kf.timebase), _1kk, _1kl, _1km, _1kn = _1kf.videoTracks.numTracks > _1kg + 3, _1ko = _1kf.videoTracks.numTracks;
for (_1kk = _1kg + 1; _1kn && _1kk <= _1kg + 3; _1kk++) { if (_1kf.videoTracks[_1kk].isLocked() || _1kf.videoTracks[_1kk].isMuted()) _1kn = false; _1km = _1kf.videoTracks[_1kk].clips; for (_1kl = 0; _1kn && _1kl < _1km.numItems; _1kl++) if (Number(_1km[_1kl].start.ticks) < _1ki - _1kj / 2 && Number(_1km[_1kl].end.ticks) > _1kh + _1kj / 2) _1kn = false; }
if (!_1kn) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1kg + 1, 0); if (_1kf.videoTracks.numTracks !== _1ko + 3) return null; for (_1kk = _1kg + 1; _1kk <= _1kg + 3; _1kk++) if (_1kf.videoTracks[_1kk].clips.numItems) return null; }
return [_1kg + 1, _1kg + 2, _1kg + 3];
}
function silSons(_1kp, _1kq, _1kr) {
var _1ks, _1kt, _1ku; for (_1ks = 0; _1ks < _1kr.length; _1ks++) _1kq.getAudioTrackAt(_1ks).setLock(_1kr[_1ks]);
for (_1ks = _1kp.audioTracks.numTracks - 1; _1ks >= _1kr.length; _1ks--) { _1ku = _1kp.audioTracks[_1ks].clips; for (_1kt = _1ku.numItems - 1; _1kt >= 0; _1kt--) if (_1ku[_1kt].name.indexOf("RED DECOUPE") === 0 || _1ku[_1kt].name.indexOf(SIL_NOM) === 0) _1ku[_1kt].remove(false, false); if (!_1ku.numItems) _1kq.removeAudioTrack(_1ks); }
}
function silPose(_1kv) {
var _1kw = [], _1kx = app.project.activeSequence, _1ky, _1kz, _1l0, _1l1, _1l2, _1l3, _1l4, _1l5, _1l6, _1l7, _1l8, _1l9, _1la, _1lb = [], _1lc, _1ld = 0;
try {
if (!_1kx || _1kx.sequenceID !== _1kv.id) return "ERR:La séquence a changé."; _1ky = Number(_1kx.timebase); _1kz = Number(_1kx.getPlayerPosition().ticks); _1kz = Math.round(_1kz / _1ky) * _1ky; _1l0 = silChoisi(_1kx); if (!_1l0) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1l8 = _1kz; _1l9 = Math.min(_1l8 + _1kv.n * _1ky, Number(_1l0.c.end.ticks)); _1l7 = Math.round((_1l9 - _1l8) / _1ky); if (_1l7 < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1la = (_1l8 - Number(_1l0.c.start.ticks)) / RT_TICKS;
_1l2 = silLa(_1kx, _1kz); _1l1 = silDecoupe(_1kx, _1l0); for (_1l4 = _1l2.length - 1; _1l4 >= 0; _1l4--) _1l2[_1l4].remove(false, false);
_1l3 = silPistes(_1kx, _1l0.p, _1l8, _1l9); if (!_1l3) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1lc = qe.project.getActiveSequence(); for (_1l4 = 0; _1l4 < _1kx.audioTracks.numTracks; _1l4++) { _1lb.push(_1kx.audioTracks[_1l4].isLocked()); _1lc.getAudioTrackAt(_1l4).setLock(true); }
for (_1l5 = 0; _1l5 < 3; _1l5++) {
_1l1.setInPoint(_1la + .25 * _1ky / RT_TICKS, 4); _1l1.setOutPoint(_1la + (_1l7 - .25) * _1ky / RT_TICKS, 4); var _1le = _1kx.videoTracks[_1l3[_1l5]]; _1le.overwriteClip(_1l1, rtT(_1l8)); _1l6 = null; for (_1l4 = 0; _1l4 < _1le.clips.numItems; _1l4++) if (Math.abs(Number(_1le.clips[_1l4].start.ticks) - _1l8) < _1ky / 2) _1l6 = _1le.clips[_1l4]; if (!_1l6) throw new Error("Calque non posé."); _1kw.push(_1l6);
_1l6.end = rtT(_1l9); _1l6.name = SIL_NOM + ["lueur", "lumière", "personne"][_1l5]; if (_1l5 === 2) continue;
var _1lf = coPoseFx(_1l6, _1l3[_1l5], coEffet(["Teinte", "Tint"])), _1lg = _1l5 ? _1kv.sil : _1kv.halo; if (!_1lf) throw new Error("Teinte non posée."); _1lf.properties[0].setColorValue(255, _1lg[0], _1lg[1], _1lg[2], false); _1lf.properties[1].setColorValue(255, _1lg[0], _1lg[1], _1lg[2], false); _1lf.properties[2].setValue(100, false);
_1lf = coPoseFx(_1l6, _1l3[_1l5], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1lf) throw new Error("Flou non posé."); _1lf.properties[0].setValue((_1l5 ? 5 : 95) * _1kv.ech, false); _1lf.properties[2].setValue(false, false);
_1l6.components[0].properties[1].setValue(22, false); var _1lh = _1l6.components[1].properties[0], _1li = _1l6.components[0].properties[0], _1lj, _1lk; _1lh.setTimeVarying(true); _1li.setTimeVarying(true);
for (_1lk = 0; _1lk < _1l7; _1lk++) { _1lj = new Time(); _1lj.seconds = _1l6.inPoint.seconds + _1lk * _1ky / RT_TICKS; _1lh.addKey(_1lj); _1lh.setValueAtKey(_1lj, [.5 + _1kv.X[_1lk], .5], false); _1li.addKey(_1lj); _1li.setValueAtKey(_1lj, _1kv.O[_1lk], _1l5 === 1 && _1lk === _1l7 - 1); }
}
silSons(_1kx, _1lc, _1lb);
return "OK:" + (_1l3[2] + 1) + "/" + _1l7 + "/" + _1l0.c.name;
} catch (_1ll) { for (_1l4 = _1kw.length - 1; _1l4 >= 0; _1l4--) try { _1kw[_1l4].remove(false, false); } catch (_1lm) {} if (_1lc) try { silSons(_1kx, _1lc, _1lb); } catch (_1ln) {} return "ERR:" + _1ll.toString() + " (ligne " + _1ll.line + ")"; }
}
function expInfo() {
try {
var _1lo = app.project.activeSequence, _1lp = "", _1lq, _1lr, _1ls; if (!_1lo) return "ERR:Ouvre d'abord une séquence."; try { _1ls = new File(rtChemin(app.project.path)); if (_1ls.exists) _1lp = _1ls.parent.fsName; } catch (_1lt) {}
_1lq = Number(_1lo.getInPoint()); _1lr = Number(_1lo.getOutPoint()); _1ls = Number(_1lo.end) / RT_TICKS; if (!(_1lq >= 0)) _1lq = 0; if (!(_1lr > _1lq) || _1lr > _1ls) _1lr = _1ls;
return rtJson({ id: _1lo.sequenceID, nom: _1lo.name, w: Number(_1lo.frameSizeHorizontal), h: Number(_1lo.frameSizeVertical), fps: RT_TICKS / Number(_1lo.timebase), fin: _1ls, entree: _1lq, sortie: _1lr, dossier: _1lp });
} catch (_1lu) { return "ERR:" + _1lu.toString() + " (ligne " + _1lu.line + ")"; }
}
function expTexte(_1lv) { var _1lw; try { if (_1lv.getMGTComponent && _1lv.getMGTComponent()) return true; } catch (_1lx) {} for (_1lw = 0; _1lw < _1lv.components.numItems; _1lw++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1lv.components[_1lw].matchName)) return true; return false; }
function expMedia(_1ly) { try { return _1ly.projectItem && _1ly.projectItem.getMediaPath() || ""; } catch (_1lz) { return ""; } }
function expControle(_1m0, _1m1) {
try {
var _1m2 = app.project.activeSequence, _1m3, _1m4, _1m5, _1m6 = [], _1m7 = [], _1m8 = [], _1m9, _1ma, _1mb, _1mc, _1md, _1me, _1mf, _1mg, _1mh = 0, _1mi; if (!_1m2) return "ERR:Ouvre d'abord une séquence."; _1m3 = Number(_1m2.timebase); _1m4 = Math.round(_1m0 * RT_TICKS); _1m5 = Math.round(_1m1 * RT_TICKS);
for (_1m9 = 0; _1m9 < _1m2.videoTracks.numTracks; _1m9++) {
_1mg = _1m2.videoTracks[_1m9]; if (_1mg.isMuted()) { for (_1ma = 0, _1mi = 0; _1ma < _1mg.clips.numItems; _1ma++) if (Number(_1mg.clips[_1ma].end.ticks) > _1m4 && Number(_1mg.clips[_1ma].start.ticks) < _1m5) _1mi++; if (_1mi) _1m6.push(["piste", String(_1m4), _1mi, "V" + (_1m9 + 1)]); continue; }
for (_1ma = 0; _1ma < _1mg.clips.numItems; _1ma++) {
_1mb = _1mg.clips[_1ma]; _1mc = Number(_1mb.start.ticks); _1md = Number(_1mb.end.ticks); if (_1md <= _1m4 || _1mc >= _1m5) continue; _1mf = Math.max(_1mc, _1m4);
if (rtOff(_1mb)) { _1m6.push(["eteint", String(_1mf), Math.round((_1md - _1mc) / _1m3), _1mb.name]); continue; }
if (rtAdj(_1mb)) continue; _1me = expMedia(_1mb); if (_1me) try { if (_1mb.projectItem.isOffline()) _1m6.push(["absent", String(_1mf), Math.round((_1md - _1mc) / _1m3), _1mb.name]); } catch (_1mk) {}
if (lumEst(_1mb) || poEst(_1mb) || d3Est(_1mb)) continue; if (!_1me && expTexte(_1mb)) { _1m8.push([_1mc, _1md, _1mb.name]); continue; }
_1m7.push([_1mc, _1md]); if (_1md - _1mc < _1m3 * 2.5) _1m6.push(["court", String(_1mf), Math.round((_1md - _1mc) / _1m3), _1mb.name]);
}
}
for (_1m9 = 0; _1m9 < _1m2.audioTracks.numTracks; _1m9++) { if (_1m2.audioTracks[_1m9].isMuted()) continue; for (_1ma = 0; _1ma < _1m2.audioTracks[_1m9].clips.numItems; _1ma++) { _1mb = _1m2.audioTracks[_1m9].clips[_1ma]; if (rtOff(_1mb)) continue; _1mc = Number(_1mb.start.ticks); _1md = Number(_1mb.end.ticks); if (_1md <= _1m4 || _1mc >= _1m5) continue; _1mh = Math.max(_1mh, _1md); _1me = expMedia(_1mb); if (_1me) try { if (_1mb.projectItem.isOffline()) _1m6.push(["absent", String(Math.max(_1mc, _1m4)), Math.round((_1md - _1mc) / _1m3), _1mb.name]); } catch (_1ml) {} } }
function _1mj(_1mm, _1mn) { return _1mm[0] - _1mn[0]; }
_1m7.sort(_1mj); for (_1ma = 0, _1me = _1m4; _1ma <= _1m7.length; _1ma++) { _1mc = _1ma < _1m7.length ? _1m7[_1ma][0] : _1m5; if (_1mc - _1me > _1m3 * .5) _1m6.push(["vide", String(_1me), Math.round((_1mc - _1me) / _1m3), ""]); if (_1ma < _1m7.length) _1me = Math.max(_1me, _1m7[_1ma][1]); }
_1m8.sort(_1mj); for (_1ma = 1, _1mb = _1m8[0]; _1ma < _1m8.length; _1ma++) { _1md = Math.min(_1mb[1], _1m8[_1ma][1]); if (_1md - _1m8[_1ma][0] > _1m3 * .5) _1m6.push(["textes", String(Math.max(_1m8[_1ma][0], _1m4)), Math.round((_1md - _1m8[_1ma][0]) / _1m3), _1m8[_1ma][2]]); if (_1m8[_1ma][1] > _1mb[1]) _1mb = _1m8[_1ma]; }
if (!_1mh) _1m6.push(["muet", String(_1m4), 0, ""]); else if (_1m5 - _1mh > RT_TICKS) _1m6.push(["finson", String(_1mh), Math.round((_1m5 - _1mh) / _1m3), ""]);
_1m6.sort(function (_1mo, _1mp) { return Number(_1mo[1]) - Number(_1mp[1]); }); return rtJson({ id: _1m2.sequenceID, im: _1m3, L: _1m6 });
} catch (_1mq) { return "ERR:" + _1mq.toString() + " (ligne " + _1mq.line + ")"; }
}
function expReglage(_1mr, _1ms) {
var _1mt = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1mu = [_1mt + "/MediaIO", _1mt + "/Contents/MediaIO", _1mt.replace(/\/[^\/]*$/, "") + "/MediaIO", _1mt.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1mv = _1mr.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1mw, _1mx, _1my = null, _1mz, _1n0;
function _1n1(_1n2, _1n3) { var _1n4 = _1mz.indexOf(">" + _1n2 + "<"), _1n5 = _1mz.lastIndexOf("<ExporterParam ", _1n4), _1n6 = _1mz.indexOf("</ExporterParam>", _1n4), _1n7 = _1n4 < 0 ? -1 : _1mz.indexOf("<ParamValue>", _1n5); if (_1n7 < 0 || _1n7 > _1n6) throw new Error("réglage " + _1n2); _1mz = _1mz.substring(0, _1n7 + 12) + _1n3 + _1mz.substring(_1mz.indexOf("</ParamValue>", _1n7)); }
for (_1mx = 0; _1mx < _1mv.length && !_1my; _1mx++) for (_1mw = 0; _1mw < _1mu.length && !_1my; _1mw++) { _1n0 = new File(_1mu[_1mw] + "/systempresets/" + _1mv[_1mx]); if (_1n0.exists) _1my = _1n0; }
if (!_1my) throw new Error("réglage de base introuvable dans ce Premiere");
_1my.encoding = "UTF-8"; _1my.open("r"); _1mz = _1my.read(); _1my.close(); _1n1("ADBEVideoWidth", _1mr.w); _1n1("ADBEVideoHeight", _1mr.h); _1n1("ADBEVideoFPS", String(_1ms.timebase));
if (!_1mr.master) { _1n1("ADBEVideoBitrateEncoding", 1); _1n1("ADBEVideoTargetBitrate", _1mr.debit + "."); _1n1("ADBEVideoMaxBitrate", Math.round(_1mr.debit * 1.35) + "."); }
_1mz = _1mz.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1n0 = new File(Folder.temp.fsName + "/red-export-" + (_1mr.master ? "master" : _1mr.debit) + "-" + _1mr.w + "x" + _1mr.h + ".epr"); _1n0.encoding = "UTF-8"; _1n0.open("w"); _1n0.write(_1mz); _1n0.close(); if (!_1n0.exists || _1n0.length < 1000) throw new Error("réglage non écrit"); return _1n0.fsName;
}
function expFait(_1n8) {
try {
var _1n9 = app.project.activeSequence, _1na, _1nb, _1nc, _1nd = 1, _1ne = _1n8.master ? ".mov" : ".mp4", _1nf; if (!_1n9 || _1n9.sequenceID !== _1n8.id) return "ERR:La séquence a changé, recommence.";
_1nb = new Folder(_1n8.dossier); if (!_1nb.exists && !_1nb.create()) return "ERR:Dossier impossible à créer : " + _1n8.dossier; _1na = expReglage(_1n8, _1n9);
do { _1nc = new File(_1nb.fsName + "/" + _1n8.nom + (_1nd > 1 ? " " + _1nd : "") + _1ne); _1nd++; } while (_1nc.exists);
_1nf = _1n9.exportAsMediaDirect(_1nc.fsName, _1na, _1n8.entre ? 1 : 0); _1nc = new File(_1nc.fsName); if (!_1nc.exists || _1nc.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1nf + ").";
return "OK:" + _1nc.length + "|" + _1nc.fsName;
} catch (_1ng) { return "ERR:" + _1ng.toString() + " (ligne " + _1ng.line + ")"; }
}
function expOuvre(_1nh) { try { return new Folder(_1nh).execute() ? "OK" : "ERR"; } catch (_1ni) { return "ERR:" + _1ni.toString(); } }
function macInfos() {
try {
var _1nj = app.project.activeSequence, _1nk = [], _1nl = [], _1nm, _1nn, _1no, _1np, _1nq, _1nr, _1ns; if (!_1nj) return "ERR:Ouvre d'abord une séquence.";
for (_1nq = 0; _1nq < 2; _1nq++) { _1np = _1nq ? _1nj.audioTracks : _1nj.videoTracks; for (_1nm = 0; _1nm < _1np.numTracks; _1nm++) for (_1nn = 0; _1nn < _1np[_1nm].clips.numItems; _1nn++) { if (_1nk.length >= 1500) break; _1no = _1np[_1nm].clips[_1nn]; _1nk.push([(_1nq ? "A" : "V") + (_1nm + 1), _1no.name, Math.round(_1no.start.seconds * 1000) / 1000, Math.round(_1no.end.seconds * 1000) / 1000, Math.round(_1no.inPoint.seconds * 1000) / 1000]); } }
try { _1nr = _1nj.markers.getFirstMarker(); _1ns = 0; while (_1nr && _1ns++ < 300) { _1nl.push([Math.round(_1nr.start.seconds * 1000) / 1000, _1nr.name, _1nr.comments]); _1nr = _1nj.markers.getNextMarker(_1nr); } } catch (_1nt) {}
return rtJson({ projet: app.project.name, sequence: _1nj.name, id: _1nj.sequenceID, l: Number(_1nj.frameSizeHorizontal), h: Number(_1nj.frameSizeVertical), fps: RT_TICKS / Number(_1nj.timebase), tete: _1nj.getPlayerPosition().seconds, fin: Number(_1nj.end) / RT_TICKS, entree: Number(_1nj.getInPoint()), sortie: Number(_1nj.getOutPoint()), plans: _1nk, marqueurs: _1nl });
} catch (_1nu) { return "ERR:" + _1nu.toString() + " (ligne " + _1nu.line + ")"; }
}
function macImage(_1nv, _1nw) {
var _1nx = app.project.activeSequence, _1ny, _1nz = "OK"; if (!_1nx) return "ERR:Ouvre d'abord une séquence."; _1ny = _1nx.getPlayerPosition().ticks;
try { app.enableQE(); if (_1nv >= 0) _1nx.setPlayerPosition(String(Math.round(_1nv * RT_TICKS / Number(_1nx.timebase)) * Number(_1nx.timebase))); lumPhoto(_1nw, true); } catch (_1o0) { _1nz = "ERR:" + _1o0.toString(); }
if (_1nv >= 0) _1nx.setPlayerPosition(_1ny);
return _1nz;
}
function macVideo(_1o1, _1o2, _1o3) {
var _1o4 = app.project.activeSequence, _1o5 = "ERR:Export impossible.", _1o6 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1o7, _1o8, _1o9, _1oa = null, _1ob, _1oc, _1od, _1oe; if (!_1o4) return "ERR:Ouvre d'abord une séquence.";
_1oe = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1o7 = [_1oe + "/MediaIO", _1oe + "/Contents/MediaIO", _1oe.replace(/\/[^\/]*$/, "") + "/MediaIO", _1oe.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1o8 = 0; _1o8 < _1o7.length && !_1oa; _1o8++) for (_1o9 = 0; _1o9 < _1o6.length && !_1oa; _1o9++) { _1ob = new File(_1o7[_1o8] + "/systempresets/4E49434B_48323634/" + _1o6[_1o9]); if (_1ob.exists) _1oa = _1ob.fsName; }
if (!_1oa) return "ERR:Préréglage d'export introuvable (" + _1oe + ")";
_1oc = Number(_1o4.getInPoint()); _1od = Number(_1o4.getOutPoint());
try { _1o4.setInPoint(rtPile(_1o1)); _1o4.setOutPoint(rtPile(_1o2)); _1ob = new File(_1o3); _1o5 = _1o4.exportAsMediaDirect(_1ob.fsName, _1oa, 1); _1o5 = _1ob.exists && _1ob.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1o5; } catch (_1of) { _1o5 = "ERR:" + _1of.toString(); }
try { _1o4.setInPoint(rtPile(_1oc)); _1o4.setOutPoint(rtPile(_1od)); } catch (_1og) {}
return _1o5;
}
