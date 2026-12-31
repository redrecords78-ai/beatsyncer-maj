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
function rtSuite(_oe, _of, _og, _oh, _oi, _oj, _ok) {
var _ol = _ok || (_oj ? rtPetit(_oe) : rtPreset(_oi)), _om = Number(_oe.timebase), _on, _oo, _op, _oq, _or, _os = true, _ot, _ou; if (!_ol) return false;
for (_op = 0; _op < _oh.length && !_on; _op++) if (_oh[_op]) _on = new Folder(_oh[_op] + "_s");
try {
if (!_on.exists && !_on.create()) return false; _ot = Number(_oe.getInPoint()); _ou = Number(_oe.getOutPoint());
try { _oe.setInPoint((_of + _om / 4) / RT_TICKS); _oe.setOutPoint((_of + (_og + .25) * _om) / RT_TICKS);  _oe.exportAsMediaDirect(new File(_on.fsName + "/im." + _oi).fsName, _ol, 1); } catch (_ov) { _os = false; }
try { _oe.setInPoint(rtPile(_ot)); _oe.setOutPoint(rtPile(_ou)); } catch (_ow) {}
_oo = _on.getFiles("*." + _oi); _oo.sort(function (_ox, _oy) { return parseInt(_ox.name.replace(/\D/g, ""), 10) - parseInt(_oy.name.replace(/\D/g, ""), 10); });
if (_oj && !_oo.length && _ol !== rtPreset(_oi)) { for (_op in RT_SUITE) if (RT_SUITE[_op] === _ol) RT_SUITE[_op] = null; return rtSuite(_oe, _of, _og, _oh, _oi); }
if (_oo.length !== _og) _os = false;
for (_oq = 0; _oq < _oo.length; _oq++) {
if (!_os || !_oh[_oq]) { _oo[_oq].remove(); continue; }
_or = new File(_oh[_oq] + "." + _oi); if (_or.exists) _or.remove(); if (!_oo[_oq].copy(_or.fsName)) _os = false; _oo[_oq].remove();
}
_on.remove(); return _os;
} catch (_oz) { return false; }
}
function rtPhotoPng(_p0) {
var _p1 = app.project.activeSequence; if (rtSuite(_p1, Number(_p1.getPlayerPosition().ticks), 1, [_p0], "png")) return;
var _p2 = new File(_p0).fsName, _p3 = new File(_p2 + ".png"), _p4 = [_p2, _p2 + ".png", _p0], _p5, _p6, _p7, _p8, _p9; if (_p3.exists) _p3.remove(); app.enableQE();
for (_p5 = 0; _p5 < _p4.length; _p5++) {
try { var _pa = qe.project.getActiveSequence(); _pa.exportFramePNG(_pa.CTI.timecode, _p4[_p5]); } catch (_pb) { if (_p5 === _p4.length - 1) throw _pb; }
for (_p6 = 0; _p6 < 8; _p6++) {
if (_p3.exists && _p3.length > 0) return;
_p8 = [_p2, _p2 + ".png.png"]; for (_p7 = 0; _p7 < 2; _p7++) { _p9 = new File(_p8[_p7]); if (_p9.exists && _p9.length > 0 && _p9.rename(decodeURI(_p3.name))) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _p3.parent.fsName);
}
function rtImages(_pc, _pd) {
var _pe = app.project.activeSequence, _pf = null, _pg = [];
function _ph() { for (var _pq = 0; _pq < _pg.length; _pq++) _pg[_pq].disabled = false; if (_pf !== null) _pe.setPlayerPosition(String(_pf)); }
try {
var _pi = eval("(" + rtInfo("", _pd) + ")"); if (_pi.err) return "ERR:" + _pi.err; if (!_pi.coupe) { if (_pi.sousPiste < 0) return "ERR:pas de plan"; _pi.coupe = _pi.pos; }
for (var _pj = rtParNom(_pe, ["RED "]), _pk = _pj.length - 1; _pk >= 0; _pk--) { var _pl = _pj[_pk].c; if (rtEstRed(_pl) && !_pl.disabled && Math.abs(Number(_pl.start.ticks) - Number(_pi.coupe)) < RT_TICKS * 20) { _pl.disabled = true; _pg.push(_pl); } }
app.enableQE(); _pf = _pe.getPlayerPosition().ticks;
var _pm = Number(_pe.timebase), _pn = Number(_pi.coupe);
var _po = [_pn - _pm * Math.max(1, Math.min(Math.round(_pi.fps * .28), _pi.avant - 1)), _pn + _pm * Math.max(0, Math.min(Math.round(_pi.fps * .8), _pi.apres - 2))];
if (_pi.avant < 1) _po[0] = _po[1];
for (var _pp = 0; _pp < 2; _pp++) { _pe.setPlayerPosition(String(Math.round(_po[_pp]))); lumPhoto(_pc + "/red-apercu-" + (_pp ? "b" : "a"), true); }
_ph();
return "OK";
} catch (_pr) { _ph(); return "ERR:" + _pr.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709", CO_TABLE = "RED style ";
function coEstBase(_ps) { return _ps.name.indexOf(CO_BASE) === 0 && rtAdj(_ps); }
function coEstStyle(_pt) { return _pt.name.indexOf(CO_NOM) === 0 && rtAdj(_pt); }
function coNotre(_pu) {
for (var _pv = 0; _pv < _pu.components.numItems; _pv++) { var _pw = _pu.components[_pv]; if (_pw.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_pw.properties[113].getValue()) - CO_MARQUE) < 0.01) return _pw; } catch (_px) {} }
return null;
}
function coPlan(_py, _pz) { var _q0 = app.project.activeSequence.videoTracks[_py]; if (!_q0) return null; for (var _q1 = 0; _q1 < _q0.clips.numItems; _q1++) if (String(_q0.clips[_q1].start.ticks) === String(_pz)) return _q0.clips[_q1]; return null; }
function coQe(_q2, _q3) { app.enableQE(); var _q4 = qe.project.getActiveSequence().getVideoTrackAt(_q2); for (var _q5 = 0; _q5 < _q4.numItems; _q5++) { var _q6 = _q4.getItemAt(_q5); if (_q6 && _q6.type === "Clip" && String(_q6.start.ticks) === String(_q3)) return _q6; } return null; }
function coEffet(_q7) { app.enableQE(); var _q8 = qe.project.getVideoEffectList(), _q9, _qa; for (_qa = 0; _qa < _q7.length; _qa++) for (_q9 = 0; _q9 < _q8.length; _q9++) if ((typeof _q8[_q9] === "string" ? _q8[_q9] : _q8[_q9].name) === _q7[_qa]) return _q7[_qa]; return null; }
function coFilme(_qb) {
if (rtAdj(_qb) || rtOff(_qb) || rtEstRed(_qb) || lumEst(_qb) || poEst(_qb)) return false;
try { var _qc = _qb.projectItem; if (!_qc) return false; return _qc.isSequence() || _qc.getMediaPath() !== ""; } catch (_qd) { return false; }
}
function coLutDose(_qe, _qf, _qg) { var _qh = coLutPerso(_qe, _qf, coMilieu(_qe, _qg)); return _qh ? Math.round(_qh.components[0].properties[0].getValue()) : 0; }
function coMilieu(_qi, _qj) { var _qk = Number(_qi.timebase), _ql = Number(_qj.start.ticks); return _ql + Math.floor((Number(_qj.end.ticks) - _ql) / _qk / 2) * _qk; }
function coLutPerso(_qm, _qn, _qo) {
var _qp = null, _qq, _qr, _qs, _qt, _qu; for (_qq = _qn + 1; _qq < _qm.videoTracks.numTracks; _qq++) {
if (_qm.videoTracks[_qq].isMuted()) continue; _qt = _qm.videoTracks[_qq].clips;
for (_qr = 0; _qr < _qt.numItems; _qr++) {
_qu = _qt[_qr]; if (Number(_qu.start.ticks) > _qo || Number(_qu.end.ticks) <= _qo || rtOff(_qu)) continue; if (coEstBase(_qu)) return null;
if (_qp || !rtAdj(_qu) || coEstStyle(_qu) || rtEstRed(_qu) || lumEst(_qu) || poEst(_qu)) continue;
if (/(^|[^a-z])lut([^a-z]|$)|709/i.test(_qu.name + " " + (_qu.projectItem ? _qu.projectItem.name : ""))) { _qp = _qu; continue; }
for (_qs = 0; _qs < _qu.components.numItems; _qs++) if (_qu.components[_qs].matchName === CO_LUM || /LUT/.test(_qu.components[_qs].matchName)) { _qp = _qu; break; }
}
} return _qp;
}
function coListe(_qv) {
try {
var _qw = app.project.activeSequence; if (!_qw) return rtJson({ err: "Ouvre une séquence d'abord." });
var _qx = [], _qy, _qz, _r0 = 0, _r1 = null, _r2 = null;
for (_qy = 0; _qy < _qw.videoTracks.numTracks; _qy++) {
var _r3 = _qw.videoTracks[_qy];
for (_qz = 0; _qz < _r3.clips.numItems; _qz++) {
var _r4 = _r3.clips[_qz]; if (coEstStyle(_r4)) { _r1 = _r4.name; continue; } if (coEstBase(_r4)) { _r2 = Math.round(_r4.components[0].properties[0].getValue()); continue; }
if (!coFilme(_r4)) continue; if (Number(_r4.end.ticks) > _r0) _r0 = Number(_r4.end.ticks);
if (_r3.isMuted() || _r3.isLocked() || (_qv && !_r4.isSelected())) continue;
_qx.push({ p: _qy, s: String(_r4.start.ticks), e: String(_r4.end.ticks), nom: _r4.name, m: _r4.projectItem.nodeId, perso: coLutDose(_qw, _qy, _r4), fait: coNotre(_r4) ? true : false });
}
}
_qx.sort(function (_r5, _r6) { return Number(_r5.s) - Number(_r6.s) || _r5.p - _r6.p; });
var _r3 = 0; try { _r3 = Number(_qw.getSettings().workingColorSpace.transferCharacteristic); } catch (_r7) {}
return rtJson({ id: _qw.sequenceID, nom: _qw.name, w: Number(_qw.frameSizeHorizontal), h: Number(_qw.frameSizeVertical), hdr: _r3 === 16 || _r3 === 18, pos: String(_qw.getPlayerPosition().ticks), fin: String(_r0), style: _r1, base: _r2, modele: rtModele(_qw) ? true : false, plans: _qx });
} catch (_r8) { return rtJson({ err: _r8.toString() + " (ligne " + _r8.line + ")" }); }
}
var CO_LU = {};
function coEgal(_r9, _ra) { return typeof _r9 === "number" && typeof _ra === "number" ? Math.abs(_r9 - _ra) <= 0.00002 * Math.max(1, Math.abs(_ra)) : _r9 === _ra; }
function coNote(_rb, _rc, _rd) {
for (var _re = 0; _re < _rc.length; _re++) {
var _rf = _rb.properties[_rc[_re][0]], _rg = _rb.matchName + "|" + _rc[_re][0] + "|" + _rc[_re][1], _rh; try { _rh = _rf.getValue(); } catch (_ri) { _rh = undefined; }
if (coEgal(_rh, _rc[_re][1]) || (CO_LU[_rg] !== undefined && coEgal(_rh, CO_LU[_rg]))) continue; _rd.push([_rf, _rc[_re][1], _rg, _rh]);
}
}
function coEcrisTout(_rj, _rk) {
for (var _rl = 0; _rl < _rj.length; _rl++) {
_rj[_rl][0].setValue(_rj[_rl][1], _rk && _rl === _rj.length - 1 ? true : false);
try { var _rm = _rj[_rl][0].getValue(); if (typeof _rm === "number" && !coEgal(_rm, _rj[_rl][1]) && !coEgal(_rm, _rj[_rl][3]) && Math.abs(_rm - _rj[_rl][1]) <= 0.51) CO_LU[_rj[_rl][2]] = _rm; } catch (_rn) {}
}
return _rj.length;
}
function coEcrit(_ro, _rp, _rq, _rr, _rs) {
var _rt = coNotre(_ro);
if (!_rt) {
var _ru = _ro.components.numItems, _rv = coEffet(["Couleur Lumetri", "Lumetri Color"]), _rw = coQe(_rp, _rq);
if (!_rv || !_rw) return "ERR:Effet Couleur Lumetri introuvable.";
_rw.addVideoEffect(qe.project.getVideoEffectByName(_rv));
if (_ro.components.numItems !== _ru + 1 || _ro.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_rt = _ro.components[2]; _rt.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_ro)) return "ERR:Effet non reconnu.";
}
var _rx = _rs || []; coNote(_rt, _rr, _rx); if (!_rs) coEcrisTout(_rx, false);
return "OK";
}
function coRegles(_ry, _rz) {
try {
var _s0 = app.project.activeSequence, _s1 = [], _s2 = 0, _s3 = "", _s4, _s5, _s6; if (!_s0 || _s0.sequenceID !== _ry) return "ERR:La séquence a changé.";
for (_s4 = 0; _s4 < _rz.length; _s4++) { _s5 = coPlan(_rz[_s4][0], _rz[_s4][1]); _s6 = _s5 ? coEcrit(_s5, _rz[_s4][0], _rz[_s4][1], _rz[_s4][2], _s1) : "ERR:Plan introuvable."; if (_s6 === "OK") _s2++; else _s3 = _s6; }
coEcrisTout(_s1, true); return _s2 || !_s3 ? "OK:" + _s2 : _s3;
} catch (_s7) { return "ERR:" + _s7.toString(); }
}
function coRegle(_s8, _s9, _sa, _sb) {
try { var _sc = app.project.activeSequence; if (!_sc || _sc.sequenceID !== _s8) return "ERR:La séquence a changé."; var _sd = coPlan(_s9, _sa); if (!_sd) return "ERR:Plan introuvable."; return coEcrit(_sd, _s9, _sa, _sb); } catch (_se) { return "ERR:" + _se.toString(); }
}
function coRendu(_sf, _sg, _sh, _si, _sj) {
var _sk = app.project.activeSequence, _sl = [], _sm = "OK";
try {
if (!_sk || _sk.sequenceID !== _sf) return "ERR:La séquence a changé."; var _sn = coPlan(_sg, _sh); if (!_sn) return "ERR:Plan introuvable.";
if (_si) { _sm = coEcrit(_sn, _sg, _sh, _si); if (_sm !== "OK") return _sm; }
var _so = coMilieu(_sk, _sn), _sp = coLutPerso(_sk, _sg, _so), _sq = _sp ? _sp.nodeId : null;
for (var _sr = _sg + 1; _sr < _sk.videoTracks.numTracks; _sr++) for (var _ss = 0; _ss < _sk.videoTracks[_sr].clips.numItems; _ss++) { var _st = _sk.videoTracks[_sr].clips[_ss]; if (Number(_st.start.ticks) <= _so && Number(_st.end.ticks) > _so && !rtOff(_st) && !coEstBase(_st) && !(_sp && _st.nodeId === _sq)) { _st.disabled = true; _sl.push(_st); } }
app.enableQE(); _sk.setPlayerPosition(String(_so)); rtPhotoPng(_sj);
} catch (_sv) { _sm = "ERR:" + _sv.toString(); }
for (var _su = 0; _su < _sl.length; _su++) try { _sl[_su].disabled = false; } catch (_sw) {}
return _sm;
}
function coImage(_sx) {
var _sy = app.project.activeSequence, _sz = [], _t0 = "OK", _t1, _t2; if (!_sy) return "ERR:Ouvre une séquence d'abord.";
try {
for (_t1 = 0; _t1 < _sy.videoTracks.numTracks; _t1++) for (_t2 = 0; _t2 < _sy.videoTracks[_t1].clips.numItems; _t2++) { var _t3 = _sy.videoTracks[_t1].clips[_t2]; if (coEstStyle(_t3) && !rtOff(_t3)) { _t3.disabled = true; _sz.push(_t3); } }
lumPhoto(_sx);
} catch (_t4) { _t0 = "ERR:" + _t4.toString(); }
for (_t2 = 0; _t2 < _sz.length; _t2++) try { _sz[_t2].disabled = false; } catch (_t5) {}
return _t0;
}
function coPos() { try { var _t6 = app.project.activeSequence; return _t6 ? "OK:" + _t6.sequenceID + "|" + _t6.getPlayerPosition().ticks : "NON"; } catch (_t7) { return "NON"; } }
function coVue(_t8) { try { var _t9 = app.project.activeSequence; if (!_t9) return "NON"; app.enableQE(); lumPhoto(_t8); var _ta = coTrouveStyle(_t9), _tb = Number(_t9.getPlayerPosition().ticks); return "OK:" + (_ta && !rtOff(_ta.c) && !_t9.videoTracks[_ta.p].isMuted() && Number(_ta.c.start.ticks) <= _tb && Number(_ta.c.end.ticks) > _tb ? 1 : 0); } catch (_tc) { return "ERR:" + _tc.toString(); } }
function coVa(_td) { try { app.project.activeSequence.setPlayerPosition(String(_td)); return "OK"; } catch (_te) { return "ERR:" + _te.toString(); } }
function coEnleve(_tf, _tg, _th) {
try {
var _ti = app.project.activeSequence, _tj = 0, _tk = 0, _tl, _tm, _tn; if (!_ti) return "ERR:Ouvre une séquence d'abord.";
for (_tl = 0; _tl < _ti.videoTracks.numTracks; _tl++) for (_tm = 0; _tm < _ti.videoTracks[_tl].clips.numItems; _tm++) {
var _to = _ti.videoTracks[_tl].clips[_tm], _tp; if (rtAdj(_to) || (_th ? _tl !== _tg || String(_to.start.ticks) !== String(_th) : _tf && !_to.isSelected())) continue; _tp = coNotre(_to); if (!_tp) continue;
var _tq = -1; for (_tn = 0; _tn < _to.components.numItems; _tn++) if (_to.components[_tn].matchName === CO_LUM) { _tq++; var _tr = _to.components[_tn]; if (Math.abs(Number(_tr.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _ts = coQe(_tl, _to.start.ticks), _tt = -1, _tu = _to.components.numItems;
for (_tn = 0; _ts && _tn < _ts.numComponents; _tn++) { var _tv = _ts.getComponentAt(_tn); if (_tv && /Lumetri/.test(String(_tv.name))) { _tt++; if (_tt === _tq) { try { _tv.remove(); } catch (_tx) {} break; } } }
if (_to.components.numItems < _tu && !coNotre(_to)) { _tj++; continue; }
_tp = coNotre(_to); if (_tp) { var _tw = [14, 15, 19, 20, 21, 22, 24]; for (_tn = 0; _tn < _tw.length; _tn++) _tp.properties[_tw[_tn]].setValue(0, false); _tk++; }
}
return "OK:" + _tj + "/" + _tk;
} catch (_ty) { return "ERR:" + _ty.toString() + " (ligne " + _ty.line + ")"; }
}
function coVoir(_tz) {
try { var _u0 = app.project.activeSequence, _u1 = 0; for (var _u2 = 0; _u2 < _u0.videoTracks.numTracks; _u2++) for (var _u3 = 0; _u3 < _u0.videoTracks[_u2].clips.numItems; _u3++) { var _u4 = _u0.videoTracks[_u2].clips[_u3]; if (coEstStyle(_u4)) { _u4.disabled = !_tz; _u1++; } } return "OK:" + _u1; } catch (_u5) { return "ERR:" + _u5.toString(); }
}
function coLutCherche() { try { var _u6 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _u7, _u8; for (_u7 = 0; _u7 < _u6.length; _u7++) { var _u9 = new Folder(_u6[_u7]).getFiles("*.cube"), _ua = null; for (_u8 = 0; _u9 && _u8 < _u9.length; _u8++) if (!/^\._/.test(_u9[_u8].name) && /v-?709/i.test(decodeURI(_u9[_u8].name)) && !_ua) _ua = _u9[_u8]; if (_ua) return "OK:" + _ua.fsName; } return "OK:"; } catch (_ub) { return "OK:"; } }
function coBaseModele(_uc) { var _ud = rtDossier(false); if (!_ud) return null; for (var _ue = 0; _ue < _ud.children.numItems; _ue++) if (_ud.children[_ue].name === _uc) return _ud.children[_ue]; return null; }
function coBasePret(_uf) { return coBaseModele(_uf) ? "OK:1" : "OK:0"; }
function coBaseImport(_ug, _uh) {
var _ui = app.project.activeSequence.sequenceID;
try {
var _uj = rtDossier(true); app.project.importFiles([_ug], true, _uj, false);
function _uk(_un) { for (var _uo = _un.children.numItems - 1; _uo >= 0; _uo--) { var _up = _un.children[_uo]; if (_up.type === 2) _uk(_up); else if (_up.isSequence() && _up.name === "RED_TMP") { for (var _uq = app.project.sequences.numSequences - 1; _uq >= 0; _uq--) if (app.project.sequences[_uq].projectItem.nodeId === _up.nodeId) { app.project.deleteSequence(app.project.sequences[_uq]); break; } } else if (_up.name === _uh && _un !== _uj) _up.moveBin(_uj); } }
_uk(_uj); var _ul = app.project.rootItem; for (var _um = _ul.children.numItems - 1; _um >= 0; _um--) if (_ul.children[_um].name === _uh) _ul.children[_um].moveBin(_uj);
rtRetour(_ui); return coBaseModele(_uh) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_ur) { rtRetour(_ui); return "ERR:" + _ur.toString() + " (ligne " + _ur.line + ")"; }
}
function coTrouveBase(_us) { for (var _ut = 0; _ut < _us.videoTracks.numTracks; _ut++) for (var _uu = 0; _uu < _us.videoTracks[_ut].clips.numItems; _uu++) if (coEstBase(_us.videoTracks[_ut].clips[_uu])) return { c: _us.videoTracks[_ut].clips[_uu], p: _ut }; return null; }
function coBase(_uv) {
var _uw = null;
try {
var _ux = app.project.activeSequence, _uy, _uz, _v0; if (!_ux || _ux.sequenceID !== _uv.id) return "ERR:La séquence a changé."; var _v1 = coTrouveBase(_ux), _v2 = _v1 ? _v1.c : null, _v3 = Number(_ux.timebase), _v4 = Number(_uv.fin), _v5 = _v1 ? _v1.p : -1;
if (_uv.nom && (!_v2 || _v2.projectItem.name !== _uv.nom)) {
var _v6 = coBaseModele(_uv.nom), _v7 = -1; if (!_v6) return "ERR:Calque 709 absent."; if (!(_v4 > 0)) return "ERR:La séquence est vide.";
if (_v2) { _v2.remove(false, false); _v2 = null; }
else {
for (_uz = 0; _uz < _ux.videoTracks.numTracks; _uz++) for (_uy = 0; _uy < _ux.videoTracks[_uz].clips.numItems; _uy++) { _v0 = _ux.videoTracks[_uz].clips[_uy]; if (coFilme(_v0) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_v0.projectItem.getMediaPath())) _v7 = _uz; }
if (_v7 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _v5 = _v7 + 1;
if (_v5 >= _ux.videoTracks.numTracks || _ux.videoTracks[_v5].clips.numItems || _ux.videoTracks[_v5].isLocked() || _ux.videoTracks[_v5].isMuted()) { var _v8 = _ux.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _v5, 0); if (_ux.videoTracks.numTracks <= _v8 || _ux.videoTracks[_v5].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_v6.setInPoint(0, 4); _v6.setOutPoint(_v4 / RT_TICKS, 4); _ux.videoTracks[_v5].overwriteClip(_v6, rtT(0)); for (_uy = 0; _uy < _ux.videoTracks[_v5].clips.numItems; _uy++) if (_ux.videoTracks[_v5].clips[_uy].projectItem.name === _uv.nom) _v2 = _ux.videoTracks[_v5].clips[_uy]; if (!_v2) return "ERR:Calque non posé."; _uw = _v2; _v2.name = CO_BASE + " " + _uv.lut;
}
if (!_v2) return "ERR:Pose d'abord la base 709."; if (_v4 > 0 && Math.abs(Number(_v2.end.ticks) - _v4) > _v3 / 2) _v2.end = rtT(_v4);
var _v9 = []; coNote(_v2.components[0], [[0, _uv.dose]], _v9); coEcrisTout(_v9, true); if (rtOff(_v2)) _v2.disabled = false; return "OK:" + (_uw ? 1 : 0);
} catch (_va) { try { if (_uw) _uw.remove(false, false); } catch (_vb) {} return "ERR:" + _va.toString() + " (ligne " + _va.line + ")"; }
}
function coBaseEnleve() { try { var _vc = app.project.activeSequence, _vd = 0, _ve; while (_vd < 5000 && (_ve = coTrouveBase(_vc))) { _ve.c.remove(false, false); _vd++; } return "OK:" + _vd; } catch (_vf) { return "ERR:" + _vf.toString(); } }
function coTrouveStyle(_vg) { for (var _vh = _vg.videoTracks.numTracks - 1; _vh >= 0; _vh--) for (var _vi = 0; _vi < _vg.videoTracks[_vh].clips.numItems; _vi++) if (coEstStyle(_vg.videoTracks[_vh].clips[_vi])) return { c: _vg.videoTracks[_vh].clips[_vi], p: _vh }; return null; }
function coStyleEnleve() { try { var _vj = app.project.activeSequence, _vk = 0, _vl; while (_vk < 5000 && (_vl = coTrouveStyle(_vj))) { _vl.c.remove(false, false); _vk++; } return "OK:" + _vk; } catch (_vm) { return "ERR:" + _vm.toString(); } }
function coTrouveFx(_vn, _vo) {
for (var _vp = 0; _vp < _vn.components.numItems; _vp++) { var _vq = _vn.components[_vp]; if (_vq.matchName !== _vo.m) continue; if (!_vo.sel) return { k: _vq, i: _vp }; var _vr = Number(_vq.properties[_vo.sel[0]].getValue()); if (_vo.sel.length > 2 ? _vr >= _vo.sel[2] && _vr < _vo.sel[3] : Math.abs(_vr - _vo.sel[1]) < 1) return { k: _vq, i: _vp }; }
return null;
}
function coPoseFx(_vs, _vt, _vu) {
var _vv = _vs.components.numItems, _vw = coQe(_vt, _vs.start.ticks); if (!_vw) return null; _vw.addVideoEffect(qe.project.getVideoEffectByName(_vu)); return _vs.components.numItems === _vv + 1 ? _vs.components[2] : null;
}
function coNoteFx(_vx, _vy, _vz) {
var _w0, _w1 = []; for (_w0 = 0; _w0 < _vy.v.length; _w0++) if (_vy.on || _vy.v[_w0][1] === 0) _w1.push(_vy.v[_w0]); coNote(_vx, _w1, _vz); if (!_vy.coul || !_vy.on) return;
var _w2 = _vx.properties[_vy.coul[0]], _w3 = _vx.matchName + "|coul|" + _vy.coul.join(), _w4 = null; try { _w4 = String(_w2.getColorValue()); } catch (_w5) {}
if (_w4 !== null && (_w4 === "255," + _vy.coul.slice(1).join() || _w4 === CO_LU[_w3])) return; _w2.setColorValue(255, _vy.coul[1], _vy.coul[2], _vy.coul[3], false); try { CO_LU[_w3] = String(_w2.getColorValue()); } catch (_w6) {}
}
function coStyle(_w7) {
var _w8 = null, _w9 = null;
try {
var _wa = app.project.activeSequence, _wb, _wc, _wd, _we; if (!_wa || _wa.sequenceID !== _w7.id) return "ERR:La séquence a changé.";
_wb = Number(_wa.timebase); var _wf = coTrouveStyle(_wa), _wg = _wf ? _wf.c : null, _wh = _w7.fx || [], _wi = _wf ? _wf.p : -1, _wj = 0, _wk = Number(_w7.fin), _wl = [], _wm, _wn;
if (_wg) {
var _wo = 1e9, _wp = false;
for (_wc = 0; _wc < _wh.length; _wc++) { _wn = coTrouveFx(_wg, _wh[_wc]); if (_wn) { if (_wn.i > _wo) _wp = true; _wo = _wn.i; } }
for (_wc = 0; _wc < _wh.length; _wc++) if (_wh[_wc].on && !coTrouveFx(_wg, _wh[_wc])) { if (_wh[_wc].avant) _wp = true; for (_wd = _wc + 1; _wd < _wh.length; _wd++) if (coTrouveFx(_wg, _wh[_wd])) _wp = true; }
if (_wp) { _w9 = { d: Number(_wg.start.ticks), f: Number(_wg.end.ticks) }; if (_wa.videoTracks[_wi].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
var _wq = _wg && _wg.projectItem ? String(_wg.projectItem.name) : ""; if (_wg && !_w9 && (_w7.modele ? _wq !== _w7.modele : _wq.indexOf(CO_TABLE) === 0)) { _w9 = { d: Number(_wg.start.ticks), f: Number(_wg.end.ticks) }; if (_wa.videoTracks[_wi].isLocked()) return "ERR:La piste du style est verrouillée."; }
if (_w7.vite && (!_wg || _w9)) return "ERR:relire";
if (!_wg || _w9) {
var _wr = _w7.modele ? coBaseModele(_w7.modele) : rtModele(_wa), _ws = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _wt = -1;
if (!_wr) return "ERR:Calque modèle absent."; if (!_ws[0] || !_ws[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_wk > 0)) return "ERR:La séquence est vide.";
if (_w9) { _wj = _w9.d; _wk = _w9.f; _wg.remove(false, false); }
else {
for (_we = 0; _we < _wa.videoTracks.numTracks; _we++) if (_wa.videoTracks[_we].clips.numItems) _wt = _we;
for (_we = _wt + 1; _we < _wa.videoTracks.numTracks && _wi < 0; _we++) if (!_wa.videoTracks[_we].isLocked() && !_wa.videoTracks[_we].isMuted()) _wi = _we;
if (_wi < 0) { var _wu = _wa.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _wu, 0); if (_wa.videoTracks.numTracks <= _wu) return "ERR:Ajoute une piste vidéo en haut."; _wi = _wu; }
}
_wr.setInPoint(0, 4); _wr.setOutPoint((_wk - _wj) / RT_TICKS, 4); _wa.videoTracks[_wi].overwriteClip(_wr, rtT(_wj)); _wg = null;
for (_wc = 0; _wc < _wa.videoTracks[_wi].clips.numItems; _wc++) if (Math.abs(Number(_wa.videoTracks[_wi].clips[_wc].start.ticks) - _wj) < _wb / 2) _wg = _wa.videoTracks[_wi].clips[_wc];
if (!_wg) return "ERR:Calque non posé."; _w8 = _wg;
if (Math.abs(Number(_wg.end.ticks) - _wk) > _wb / 2) _wg.end = rtT(_wk);
_wg.name = CO_NOM;
for (_wc = 0; _wc < _wh.length; _wc++) if (_wh[_wc].avant && _wh[_wc].on) { _wm = coEffet(_wh[_wc].noms); if (_wm) coPoseFx(_wg, _wi, _wm); }
if (!coPoseFx(_wg, _wi, _ws[0]) || !coPoseFx(_wg, _wi, _ws[1])) { _wg.remove(false, false); return "ERR:Effets du style non posés."; }
}
for (_wc = 0; _wc < _wh.length; _wc++) if (_wh[_wc].on && !coTrouveFx(_wg, _wh[_wc])) {
_wm = coEffet(_wh[_wc].noms); _wd = _wm ? coPoseFx(_wg, _wi, _wm) : null; if (!_wd) { _wl.push(_wh[_wc].k); continue; } if (_wh[_wc].sel) _wd.properties[_wh[_wc].sel[0]].setValue(_wh[_wc].sel[1], false);
}
var _wv = null, _ww = null, _wx = []; for (_wd = 0; _wd < _wg.components.numItems; _wd++) { if (_wg.components[_wd].matchName === CO_CDL) _wv = _wg.components[_wd]; if (_wg.components[_wd].matchName === CO_LUM) _ww = _wg.components[_wd]; }
if (!_wv || !_ww) { if (_w8) _w8.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_wc = 0; _wc < _w7.cdl.length; _wc++) coNote(_wv, [[_wc, _w7.cdl[_wc]]], _wx);
coNote(_ww, _w7.lum, _wx);
for (_wc = 0; _wc < _wh.length; _wc++) if (_wn = coTrouveFx(_wg, _wh[_wc])) coNoteFx(_wn.k, _wh[_wc], _wx);
coNote(_wg.components[0], [[0, _w7.force]], _wx); coEcrisTout(_wx, true); if (_w7.vite !== 2 && _wg.name !== _w7.nom) _wg.name = _w7.nom;  if (rtOff(_wg)) _wg.disabled = false;
return "OK:" + Math.round(Number(_wg.end.ticks) / _wb) + "/" + Math.round(Number(_w7.fin) / _wb) + "/" + _wl.join(",");
} catch (_wy) { try { if (_w8) _w8.remove(false, false); } catch (_wz) {} return "ERR:" + _wy.toString() + " (ligne " + _wy.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_x0) {
var _x1 = app.project.rootItem, _x2 = null, _x3, _x4 = new File(_x0).fsName; for (_x3 = 0; _x3 < _x1.children.numItems; _x3++) if (_x1.children[_x3].name === "RED SFX" && _x1.children[_x3].type === 2) _x2 = _x1.children[_x3];
if (!_x2) _x2 = _x1.createBin("RED SFX");
function _x5() { for (var _x7 = _x2.children.numItems - 1; _x7 >= 0; _x7--) try { if (rtMeme(_x2.children[_x7].getMediaPath(), _x4)) return _x2.children[_x7]; } catch (_x8) {} return null; }
var _x6 = _x5(); if (_x6) return _x6; if (!new File(_x0).exists) return null; app.project.importFiles([_x4], true, _x2, false); return _x5();
}
function sfxTrouve(_x9, _xa, _xb) { if (_xa >= _x9.audioTracks.numTracks) return null; var _xc = _x9.audioTracks[_xa].clips; for (var _xd = 0; _xd < _xc.numItems; _xd++) if (String(_xc[_xd].start.ticks) === String(_xb) && _xc[_xd].name.indexOf(SFX_NOM) === 0) return _xc[_xd]; return null; }
function sfxPose(_xe) {
var _xf = null;
try {
var _xg = app.project.activeSequence, _xh, _xi; if (!_xg) return "ERR:Ouvre une séquence d'abord."; if (_xe.seq && _xe.seq !== _xg.sequenceID) return "ERR:La séquence a changé.";
var _xj = sfxItem(_xe.f); if (!_xj) return "ERR:Son introuvable : " + _xe.nom;
var _xk = Number(_xg.timebase), _xl = RT_TICKS, _xm = Number(_xe.cible), _xn = _xm - _xe.pic / _xe.v * _xl, _xo = 0; if (_xn < 0) { _xo = -_xn / _xl * _xe.v; _xn = 0; }
_xn = Math.round(_xn / _xk) * _xk; var _xp = _xn + (_xe.fin - _xo) / _xe.v * _xl, _xq = _xk * 4, _xr = _xn + (_xe.duree - _xo) * _xl; if (_xp - _xn < _xk * 2) return "ERR:Son trop court à cet endroit.";
var _xs = _xe.ancien ? sfxTrouve(_xg, _xe.ancien.piste, _xe.ancien.start) : null, _xt = _xs ? _xe.ancien.piste : -1; if (_xe.ancien && !_xs) return "ERR:Ce son a été déplacé ou enlevé : repose-le."; if (_xs) _xs.remove(false, false);
function _xu(_y4) { var _y5 = _xg.audioTracks[_y4]; try { if (_y5.isLocked() || _y5.isMuted()) return false; } catch (_y7) {} for (var _y6 = 0; _y6 < _y5.clips.numItems; _y6++) if (Number(_y5.clips[_y6].start.ticks) < Math.max(_xp, _xr) + _xq && Number(_y5.clips[_y6].end.ticks) > _xn - _xq) return false; return true; }
var _xv = _xt >= 0 && _xu(_xt) ? _xt : -1; for (_xi = 1; _xi < _xg.audioTracks.numTracks && _xv < 0; _xi++) if (_xu(_xi)) _xv = _xi;
app.enableQE(); if (_xv < 0) { var _xw = _xg.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _xw); if (_xg.audioTracks.numTracks <= _xw) return "ERR:Ajoute une piste audio libre."; _xv = _xw; }
_xj.setInPoint(_xo, 4); _xj.setOutPoint(_xe.duree, 4); var _xx = _xg.audioTracks[_xv]; _xx.overwriteClip(_xj, rtT(_xn));
for (_xh = 0; _xh < _xx.clips.numItems; _xh++) if (Math.abs(Number(_xx.clips[_xh].start.ticks) - _xn) < _xk / 2) _xf = _xx.clips[_xh]; if (!_xf) return "ERR:Son non posé.";
_xf.name = SFX_NOM + _xe.nom; var _xy = 1;
if (Math.abs(_xe.v - 1) > 0.004) {
var _xz = qe.project.getActiveSequence().getAudioTrackAt(_xv), _y0 = null; for (_xh = 0; _xh < _xz.numItems; _xh++) { var _y1 = _xz.getItemAt(_xh); if (_y1 && _y1.type === "Clip" && String(_y1.start.ticks) === String(_xf.start.ticks)) _y0 = _y1; }
if (_y0) _y0.setSpeed(_xe.v, "", false, _xe.ton === true, false);
for (_xh = 0; _xh < _xx.clips.numItems; _xh++) if (Math.abs(Number(_xx.clips[_xh].start.ticks) - _xn) < _xk / 2) _xf = _xx.clips[_xh];
_xy = Number(_xf.getSpeed()) || 1; if (Math.abs(_xy - 1) < 0.004 && _y0) _xy = _xe.v;
}
_xf.end = rtT(Number(_xf.start.ticks) + Math.max(_xk, Math.round((_xe.fin - _xo) / _xy * _xl / _xk) * _xk));
var _y2 = _xm - (Number(_xf.start.ticks) + (_xe.pic - _xo) / _xy * _xl); if (!_xo && Math.abs(_y2) > _xk / 2 && Math.abs(_y2) < _xq) { var _y3 = new Time(); _y3.ticks = String(Math.round(_y2 / _xk) * _xk); _xf.move(_y3); }
_xf.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _xe.db) - 15) / 20), true);
return "OK:" + _xv + "/" + _xf.start.ticks + "/" + Math.round((Number(_xf.start.ticks) + (_xe.pic - _xo) / _xy * _xl - _xm) / _xl * 1000) + "/" + Math.round(_xy * 100);
} catch (_y8) { try { if (_xf) _xf.remove(false, false); } catch (_y9) {} return "ERR:" + _y8.toString() + " (ligne " + _y8.line + ")"; }
}
function sfxEnleve(_ya) {
try {
var _yb = app.project.activeSequence, _yc = 0, _yd, _ye, _yf; if (!_yb) return "ERR:Ouvre une séquence d'abord.";
if (_ya) { for (_yd = 0; _yd < _ya.length; _yd++) { _yf = sfxTrouve(_yb, _ya[_yd][0], _ya[_yd][1]); if (_yf) { _yf.remove(false, false); _yc++; } } return "OK:" + _yc; }
var _yg = Number(_yb.getPlayerPosition().ticks); for (_ye = _yb.audioTracks.numTracks - 1; _ye >= 0 && !_yc; _ye--) for (_yd = 0; _yd < _yb.audioTracks[_ye].clips.numItems; _yd++) { _yf = _yb.audioTracks[_ye].clips[_yd]; if (_yf.name.indexOf(SFX_NOM) === 0 && Number(_yf.start.ticks) <= _yg && Number(_yf.end.ticks) > _yg) { _yf.remove(false, false); _yc++; break; } }
return "OK:" + _yc;
} catch (_yh) { return "ERR:" + _yh.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_yi) { return _yi.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_yj, _yk) {
for (var _yl = _yj.videoTracks.numTracks - 1; _yl >= 0; _yl--) { var _ym = _yj.videoTracks[_yl]; if (_ym.isMuted()) continue; for (var _yn = 0; _yn < _ym.clips.numItems; _yn++) { var _yo = _ym.clips[_yn]; if (Number(_yo.start.ticks) <= _yk && Number(_yo.end.ticks) > _yk && !lumEst(_yo) && coFilme(_yo)) return { c: _yo, p: _yl }; } }
return null;
}
function lumFiche(_yp, _yq, _yr) { return { p: _yr, s: String(_yq.start.ticks), e: String(_yq.end.ticks), nom: _yq.name }; }
function rtChoisi(_ys, _yt) { try { var _yu = _ys.getSelection(), _yv; if (!_yu) return true; for (_yv = 0; _yv < _yu.length; _yv++) if (_yu[_yv] && _yt(_yu[_yv])) return true; return false; } catch (_yw) { return true; } }
function lumPlan(_yx) {
try {
var _yy = app.project.activeSequence; if (!_yy) return rtJson({ err: "Ouvre une séquence d'abord." });
var _yz = Number(_yy.getPlayerPosition().ticks), _z0 = [], _z1, _z2, _z3, _z4 = null, _z5 = 0, _z6 = null, _z7 = "", _z8 = _yy.videoTracks, _z9 = _z8.numTracks, _za, _zb, _zc, _zd = _yx || rtChoisi(_yy, lumEst);
for (_z1 = 0; _z1 < _z9; _z1++) {
_za = _z8[_z1].clips; _zb = _za.numItems; if (!_zb) continue; _zc = _z8[_z1].isMuted();
for (_z2 = 0; _z2 < _zb; _z2++) {
_z3 = _za[_z2];
if (_zd && _z3.isSelected()) { if (lumEst(_z3)) { _z5++; _z4 = { piste: _z1, start: String(_z3.start.ticks), nom: _z3.name }; } else if (_yx && coFilme(_z3)) _z0.push(lumFiche(_yy, _z3, _z1)); }
if (_yx || Number(_z3.start.ticks) > _yz || Number(_z3.end.ticks) <= _yz) continue;
if (lumEst(_z3)) { if (!rtOff(_z3)) _z7 += "L"; continue; } if (poEst(_z3)) { if (!rtOff(_z3)) _z7 += "P"; continue; }
if (!_zc && !(_z6 && _z6.p === _z1) && coFilme(_z3)) _z6 = { c: _z3, p: _z1 };
}
}
if (_z6) _z0.push(lumFiche(_yy, _z6.c, _z6.p));
var _ze = ""; try { _ze = new File(rtChemin(app.project.path)).parent.fsName; } catch (_zg) {}
var _zf = 0; try { _zf = Number(_yy.getSettings().workingColorSpace.transferCharacteristic); } catch (_zh) {}
return rtJson({ id: _yy.sequenceID, w: Number(_yy.frameSizeHorizontal), h: Number(_yy.frameSizeVertical), im: Number(_yy.timebase), fps: RT_TICKS / Number(_yy.timebase), pos: String(_yz), dossier: _ze, hdr: _zf === 16 || _zf === 18, lum: _z5 === 1 ? _z4 : null, ici: _yx ? null : _z7, plans: _z0 });
} catch (_zi) { return rtJson({ err: _zi.toString() + " (ligne " + _zi.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_zj, _zk) {
var _zl = app.project.activeSequence; if (rtSuite(_zl, Number(_zl.getPlayerPosition().ticks), 1, [_zj], "jpg", !_zk)) return;
if (lumJpg) { try {
var _zm = new File(_zj).fsName, _zn = new File(_zm + ".jpg"), _zo, _zp = new File(_zm), _zq = qe.project.getActiveSequence(); if (_zn.exists) _zn.remove(); _zq.exportFrameJPEG(_zq.CTI.timecode, _zm);
for (_zo = 0; _zo < 8; _zo++) { if (_zn.exists && _zn.length > 0) return; if (_zp.exists && _zp.length > 0 && _zp.rename(decodeURI(_zn.name))) return; $.sleep(40); }
} catch (_zr) {} lumJpg = false; }
rtPhotoPng(_zj);
}
function lumVue(_zs) { try { if (!app.project.activeSequence) return "NON"; app.enableQE(); lumPhoto(_zs); return "OK"; } catch (_zt) { return "ERR:" + _zt.toString(); } }
function lumPhotos(_zu, _zv, _zw, _zx, _zy) {
var _zz = app.project.activeSequence, _100 = [], _101 = "OK", _102, _103 = null, _104, _105, _106;
try {
if (!_zz || _zz.sequenceID !== _zu) return "ERR:La séquence a changé."; var _107 = coPlan(_zv, _zw); if (!_107) return "ERR:Le plan a bougé, recommence.";
var _108 = Number(_zz.timebase), _109 = Number(_107.start.ticks), _10a = _109 + _zx[0] * _108, _10b = _109 + (_zx[_zx.length - 1] + 1) * _108; _103 = _zz.getPlayerPosition().ticks;
for (_104 = _zv + 1; _104 < _zz.videoTracks.numTracks; _104++) for (_105 = 0; _105 < _zz.videoTracks[_104].clips.numItems; _105++) { _102 = _zz.videoTracks[_104].clips[_105]; if (Number(_102.start.ticks) < _10b && Number(_102.end.ticks) > _10a && !rtOff(_102) && !coEstBase(_102)) { _102.disabled = true; _100.push(_102); } }
app.enableQE(); var _10c = _zx[_zx.length - 1] - _zx[0] + 1, _10d = []; for (_105 = 0; _105 < _10c; _105++) _10d.push(null); for (_105 = 0; _105 < _zx.length; _105++) _10d[_zx[_105] - _zx[0]] = _zy + _zx[_105];
if (_10c > 3 * _zx.length || !rtSuite(_zz, _10a, _10c, _10d, "jpg", true)) for (_105 = 0; _105 < _zx.length; _105++) { _zz.setPlayerPosition(String(_109 + _zx[_105] * _108)); lumPhoto(_zy + _zx[_105]); }
} catch (_10e) { _101 = "ERR:" + _10e.toString(); }
for (_106 = 0; _106 < _100.length; _106++) try { _100[_106].disabled = false; } catch (_10f) {}
if (_103 !== null) try { _zz.setPlayerPosition(String(_103)); } catch (_10g) {}
return _101;
}
function lumItem(_10h) {
var _10i = app.project.rootItem, _10j = null, _10k, _10l = new File(_10h).fsName; for (_10k = 0; _10k < _10i.children.numItems; _10k++) if (_10i.children[_10k].name === "RED LUMIÈRES" && _10i.children[_10k].type === 2) _10j = _10i.children[_10k];
if (!_10j) _10j = _10i.createBin("RED LUMIÈRES");
function _10m() { for (var _10o = _10j.children.numItems - 1; _10o >= 0; _10o--) try { if (rtMeme(_10j.children[_10o].getMediaPath(), _10l)) return _10j.children[_10o]; } catch (_10p) {} return null; }
var _10n = _10m(); if (_10n) return _10n; if (!new File(_10h).exists) return null; app.project.importFiles([_10l], true, _10j, false); return _10m();
}
function lumTrouve(_10q, _10r) { if (!_10r || _10r.piste >= _10q.videoTracks.numTracks) return null; var _10s = _10q.videoTracks[_10r.piste].clips; for (var _10t = 0; _10t < _10s.numItems; _10t++) if (String(_10s[_10t].start.ticks) === String(_10r.start) && lumEst(_10s[_10t])) return _10s[_10t]; return null; }
function lumGlow(_10u, _10v, _10w, _10x) {
var _10y = app.project.activeSequence, _10z, _110, _111, _112 = Number(_10v), _113 = Number(_10w), _114, _115; for (_10z = _10u + 1; _10z < _10y.videoTracks.numTracks; _10z++) { _111 = _10y.videoTracks[_10z].clips; var _116 = false; for (_110 = 0; _110 < _111.numItems; _110++) { _114 = _111[_110]; _115 = Math.min(_113, Number(_114.end.ticks)) - Math.max(_112, Number(_114.start.ticks)); if (_115 <= 0) continue; if (_114.name === LUM_NOM + _10x && _115 > (_113 - _112) / 2 && _115 > (Number(_114.end.ticks) - Number(_114.start.ticks)) / 2) return "OK:" + rtJson({ piste: _10z, start: String(_114.start.ticks) }); if (!lumEst(_114) && coFilme(_114) && Math.abs(Number(_114.start.ticks) - _112) < Number(_10y.timebase)) _116 = true; } if (_116) break; } return "OK:null";
}
function lumLa(_117) { return lumTrouve(app.project.activeSequence, _117) ? "OK:1" : "OK:0"; }
function lumPose(_118) {
var _119 = null;
try {
var _11a = app.project.activeSequence, _11b, _11c, _11d; if (!_11a || _11a.sequenceID !== _118.id) return "ERR:La séquence a changé."; var _11e = coPlan(_118.p, _118.s); if (!_11e) return "ERR:Le plan a bougé, recommence.";
var _11f = _118.suite ? poItem(_118.f, true, RT_TICKS / Number(_11a.timebase)) : lumItem(_118.f); if (!_11f) return "ERR:Image de lumière introuvable.";
var _11g = Number(_11a.timebase), _11h = Number(_11e.start.ticks), _11i = Number(_11e.end.ticks), _11j = lumTrouve(_11a, _118.ancien), _11k = _11j ? _118.ancien.piste : -1; if (_11j) _11j.remove(false, false);
_11f.setInPoint(0, 4); _11f.setOutPoint((_11i - _11h - _11g / 4) / RT_TICKS, 4); var _11l = _11i;
function _11m(_11v) { var _11w = _11a.videoTracks[_11v]; if (_11w.isLocked() || _11w.isMuted()) return false; for (var _11x = 0; _11x < _11w.clips.numItems; _11x++) if (Number(_11w.clips[_11x].start.ticks) < Math.max(_11i, _11l) - _11g / 2 && Number(_11w.clips[_11x].end.ticks) > _11h + _11g / 2) return false; return true; }
var _11n = _11k > _118.p && _11m(_11k) ? _11k : -1; for (_11c = _118.p + 1; _11c < _11a.videoTracks.numTracks && _11n < 0; _11c++) if (_11m(_11c)) _11n = _11c;
if (_11n < 0) { app.enableQE(); var _11o = _11a.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _11o, 0); if (_11a.videoTracks.numTracks <= _11o) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11n = _11o; }
var _11p = _11a.videoTracks[_11n]; _11p.overwriteClip(_11f, rtT(_11h)); for (_11d = 0; _11d < _11p.clips.numItems; _11d++) if (Math.abs(Number(_11p.clips[_11d].start.ticks) - _11h) < _11g / 2) _119 = _11p.clips[_11d]; if (!_119) return "ERR:Lumière non posée.";
_119.end = rtT(_11i); if (Math.abs(Number(_119.end.ticks) - _11i) > _11g) { _119.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_119.name = LUM_NOM + _118.nom; var _11q = _119.components[0], _11r = _119.components[1], _11s = Number(_119.inPoint.ticks);
_11q.properties[1].setValue(22, false); _11r.properties[1].setValue(_118.ech, false); _11r.properties[4].setValue(_118.rot, false);
function _11t(_11y, _11z, _120) { if (_11z.length === 1) { _11y.setValue(_120(_11z[0]), false); return; } _11y.setTimeVarying(true); for (var _121 = 0; _121 < _11z.length; _121++) { var _122 = new Time(); _122.ticks = String(Math.round(_11s + _11z[_121][0] * _11g)); _11y.addKey(_122); _11y.setValueAtKey(_122, _120(_11z[_121]), _121 === _11z.length - 1); } }
_11t(_11q.properties[0], _118.V, function (_123) { return _123[1]; }); _11t(_11r.properties[0], _118.P, function (_124) { return [_124[1], _124[2]]; });
try { var _11u = _11a.getSelection(); for (_11b = 0; _11u && _11b < _11u.length; _11b++) _11u[_11b].setSelected(false, false); _119.setSelected(false, true); } catch (_125) {}
return "OK:" + _11n + "/" + _119.start.ticks;
} catch (_126) { try { if (_119) _119.remove(false, false); } catch (_127) {} return "ERR:" + _126.toString() + " (ligne " + _126.line + ")"; }
}
function lumEnleve() {
try {
var _128 = app.project.activeSequence, _129 = 0, _12a, _12b, _12c; if (!_128) return "ERR:Ouvre une séquence d'abord."; var _12d = Number(_128.getPlayerPosition().ticks);
for (_12a = _128.videoTracks.numTracks - 1; _12a >= 0; _12a--) for (_12b = _128.videoTracks[_12a].clips.numItems - 1; _12b >= 0; _12b--) { _12c = _128.videoTracks[_12a].clips[_12b]; if (lumEst(_12c) && _12c.isSelected()) { _12c.remove(false, false); _129++; } }
for (_12a = _128.videoTracks.numTracks - 1; _12a >= 0 && !_129; _12a--) for (_12b = 0; _12b < _128.videoTracks[_12a].clips.numItems; _12b++) { _12c = _128.videoTracks[_12a].clips[_12b]; if (lumEst(_12c) && Number(_12c.start.ticks) <= _12d && Number(_12c.end.ticks) > _12d) { _12c.remove(false, false); _129++; break; } }
return "OK:" + _129;
} catch (_12e) { return "ERR:" + _12e.toString(); }
}
function cbCouleur(_12f) { try { var _12g = _12f.getColorValue(); return !!_12g && _12g.length === 4; } catch (_12h) { return false; } }
function cbPlan(_12i, _12j, _12k) {
var _12l = { p: _12j, s: String(_12i.start.ticks), nom: _12i.name, P: [] }, _12m, _12n, _12o, _12p, _12q, _12r, _12s, _12t = 1, _12u = false; try { _12t = Math.abs(_12i.getSpeed()) || 1; _12u = !!_12i.isSpeedReversed(); } catch (_12v) {}
try { _12l.inv = _12u || Math.abs(Number(_12i.outPoint.ticks) - Number(_12i.inPoint.ticks) - Number(_12i.end.ticks) + Number(_12i.start.ticks)) > RT_TICKS / 10; } catch (_12w) {}
_12l.a = Math.round(_12t * Number(_12i.inPoint.ticks)); _12l.z = _12l.a + Math.round(_12t * (Number(_12i.end.ticks) - Number(_12i.start.ticks)));
_12l.v = _12t; _12l.tete = String(Math.round(_12t * (Number(_12i.inPoint.ticks) + (_12u ? Number(_12i.end.ticks) - _12k : _12k - Number(_12i.start.ticks)))));
for (_12m = 0; _12m < _12i.components.numItems; _12m++) for (_12n = 0; _12n < _12i.components[_12m].properties.numItems; _12n++) {
_12q = _12i.components[_12m].properties[_12n]; try { if (!_12q.isTimeVarying()) continue; _12p = _12q.getKeys(); if (!_12p || _12p.length < 2) continue; if (cbCouleur(_12q)) continue; _12s = []; for (_12o = 0; _12o < _12p.length && _12s; _12o++) { _12r = _12q.getValueAtKey(_12p[_12o]); if (typeof _12r === "number") _12s.push([String(_12p[_12o].ticks), _12r]); else if (_12r && _12r.length === 2 && typeof _12r[0] === "number") _12s.push([String(_12p[_12o].ticks), [_12r[0], _12r[1]]]); else _12s = null; } if (_12s) _12l.P.push({ c: _12m, i: _12n, m: _12i.components[_12m].matchName, n: _12q.displayName, K: _12s }); } catch (_12x) {}
}
return _12l;
}
function cbNous(_12y) { return rtEstRed(_12y) || shuEst(_12y) || lumEst(_12y) || poEst(_12y) || /^3D( ·| FOND)/.test(_12y.name); }
function cbLit() {
try {
var _12z = app.project.activeSequence, _130 = [], _131, _132, _133, _134, _135 = 0; if (!_12z) return rtJson({ err: "Ouvre une séquence d'abord." }); var _136 = Number(_12z.getPlayerPosition().ticks);
for (_131 = 0; _131 < _12z.videoTracks.numTracks; _131++) for (_132 = 0; _132 < _12z.videoTracks[_131].clips.numItems && _130.length < 40; _132++) { _133 = _12z.videoTracks[_131].clips[_132]; if (_133.isSelected() && !cbNous(_133)) { _135++; _134 = cbPlan(_133, _131, _136); if (_134.P.length) _130.push(_134); } }
for (_131 = _12z.videoTracks.numTracks - 1; _131 >= 0 && !_135 && !_130.length; _131--) if (!_12z.videoTracks[_131].isMuted()) for (_132 = 0; _132 < _12z.videoTracks[_131].clips.numItems; _132++) { _133 = _12z.videoTracks[_131].clips[_132]; if (Number(_133.start.ticks) <= _136 && Number(_133.end.ticks) > _136 && !cbNous(_133) && !rtOff(_133)) { _134 = cbPlan(_133, _131, _136); if (_134.P.length) { _130.push(_134); break; } } }
return rtJson({ id: _12z.sequenceID, im: Number(_12z.timebase), choix: _135, L: _130 });
} catch (_137) { return rtJson({ err: _137.toString() + " (ligne " + _137.line + ")" }); }
}
function cbPose(_138) {
try {
var _139 = app.project.activeSequence; if (!_139 || _139.sequenceID !== _138.id) return "ERR:La séquence a changé."; var _13a = _139.videoTracks[_138.p].clips, _13b = null, _13c, _13d, _13e = 0; for (_13c = 0; _13c < _13a.numItems; _13c++) if (String(_13a[_13c].start.ticks) === String(_138.s)) _13b = _13a[_13c];
var _13f = _13b && _13b.components[_138.c]; if (!_13f || _13f.matchName !== _138.m) return "ERR:Le plan a changé, recommence."; var _13g = _13f.properties[_138.i], _13h = Number(_139.timebase) / 4;
function _13i(_13v) { var _13w = new Time(); _13w.ticks = String(Math.round(_13v)); return _13w; }
var _13j = _13g.getKeys(), _13k = []; for (_13d = 0; _13d < _13j.length; _13d++) _13k.push(Number(_13j[_13d].ticks));
if (_138.B) {
var _13l = _13i(Number(_138.B.a)), _13m = _13i(Number(_138.B.z)), _13n = _13i(_138.B.n);
try { _13g.removeKeyRange(_13l, _13m, false); _13g.addKey(_13n); _13g.setValueAtKey(_13n, _138.B.v, false); } catch (_13x) { try { _13g.removeKeyRange(_13l, _13m, false); } catch (_13y) {} _13n = _13i(_138.B.t); _13g.addKey(_13n); _13g.setValueAtKey(_13n, _138.B.v, true); throw _13x; }
_13j = _13g.getKeys(); _13k = []; for (_13d = 0; _13d < _13j.length; _13d++) _13k.push(Number(_13j[_13d].ticks));
}
try {
for (_13c = 0; _13c < _138.S.length; _13c++) { var _13o = _138.S[_13c], _13p = Number(_13o[0]), _13q = Number(_13o[1]), _13r = false; for (_13d = 0; _13d < _13k.length; _13d++) if (_13k[_13d] > _13p + _13h && _13k[_13d] < _13q - _13h) { _13r = true; break; } if (_13r) _13g.removeKeyRange(_13i(_13p + _13h), _13i(_13q - _13h), false); for (_13d = 0; _13d < _13o[2].length; _13d++) { var _13s = _13i(_13o[2][_13d][0]); _13g.addKey(_13s); _13g.setValueAtKey(_13s, _13o[2][_13d][1], false); _13e++; } }
} catch (_13z) {
for (_13d = 0; _13d <= _13c && _13d < _138.S.length; _13d++) try { _13g.removeKeyRange(_13i(Number(_138.S[_13d][0]) + _13h), _13i(Number(_138.S[_13d][1]) - _13h), false); } catch (_140) {} throw _13z;
}
_13j = _13g.getKeys(); _13g.setValueAtKey(_13j[0], _13g.getValueAtKey(_13j[0]), true); var _13t = []; for (_13d = 0; _13d < _13j.length; _13d++) { var _13u = _13g.getValueAtKey(_13j[_13d]); _13t.push([String(_13j[_13d].ticks), typeof _13u === "number" ? _13u : [_13u[0], _13u[1]]]); } return "OK:" + rtJson(_13t);
} catch (_141) { return "ERR:" + _141.toString() + " (ligne " + _141.line + ")"; }
}
function cbmLit() {
try {
var _142 = app.project.activeSequence, _143 = [], _144, _145, _146, _147 = 0; if (!_142) return rtJson({ err: "Ouvre une séquence d'abord." }); var _148 = Number(_142.getPlayerPosition().ticks);
function _149(_14a, _14b) {
var _14c = cbPlan(_14a, _14b, _148), _14d, _14e, _14f, _14g, _14h = -1; for (_14d = 0; _14d < _14a.components.numItems; _14d++) if (_14a.components[_14d].matchName === "AE.ADBE Motion") { _14h = _14d; break; } if (_14h < 0) return; _14f = _14a.components[_14h]; _14c.c = _14h; _14c.V = {}; _14c.K = {}; _14c.uni = true; try { _14c.uni = !!_14f.properties[3].getValue(); } catch (_14n) {}
for (_14d = 0; _14d < 3; _14d++) { _14e = [0, 1, 4][_14d]; _14g = _14f.properties[_14e]; if (_14g.isTimeVarying()) { var _14i = _14g.getKeys(), _14j = []; for (var _14k = 0; _14i && _14k < _14i.length; _14k++) { var _14l = _14g.getValueAtKey(_14i[_14k]); _14j.push([String(_14i[_14k].ticks), typeof _14l === "number" ? _14l : [_14l[0], _14l[1]]]); } _14c.K[_14e] = _14j; } else { var _14m = _14g.getValue(); _14c.V[_14e] = typeof _14m === "number" ? _14m : [_14m[0], _14m[1]]; } }
_14c.dans = Number(_14a.start.ticks) <= _148 && Number(_14a.end.ticks) > _148; delete _14c.P; _143.push(_14c);
}
for (_144 = 0; _144 < _142.videoTracks.numTracks; _144++) for (_145 = 0; _145 < _142.videoTracks[_144].clips.numItems && _143.length < 60; _145++) { _146 = _142.videoTracks[_144].clips[_145]; if (_146.isSelected() && !cbNous(_146)) { _147++; _149(_146, _144); } }
for (_144 = _142.videoTracks.numTracks - 1; _144 >= 0 && !_147 && !_143.length; _144--) if (!_142.videoTracks[_144].isMuted()) for (_145 = 0; _145 < _142.videoTracks[_144].clips.numItems; _145++) { _146 = _142.videoTracks[_144].clips[_145]; if (Number(_146.start.ticks) <= _148 && Number(_146.end.ticks) > _148 && !cbNous(_146) && !rtOff(_146)) { _149(_146, _144); break; } }
return rtJson({ id: _142.sequenceID, im: Number(_142.timebase), L: _143 });
} catch (_14o) { return rtJson({ err: _14o.toString() + " (ligne " + _14o.line + ")" }); }
}
function cbmPose(_14p) {
var _14q = null;
try {
var _14r = app.project.activeSequence; if (!_14r || _14r.sequenceID !== _14p.id) return "ERR:La séquence a changé."; var _14s = _14r.videoTracks[_14p.p].clips, _14t = null, _14u, _14v, _14w; for (_14u = 0; _14u < _14s.numItems; _14u++) if (String(_14s[_14u].start.ticks) === String(_14p.s)) _14t = _14s[_14u];
var _14x = _14t && _14t.components[_14p.c]; if (!_14x || _14x.matchName !== "AE.ADBE Motion") return "ERR:Le plan a changé, recommence."; _14q = _14x.properties[_14p.i];
if (_14q.isTimeVarying()) _14q.setTimeVarying(false); if (!_14p.K) { _14q.setValue(_14p.base, true); return "OK:[]"; }
_14q.setValue(_14p.base, false); _14q.setTimeVarying(true); var _14y = {}, _14z = Number(_14r.timebase) / 8, _150, _151 = [], _152;
for (_14v = 0; _14v < _14p.K.length; _14v++) { var _153 = new Time(); _153.ticks = String(_14p.K[_14v][0]); _14q.addKey(_153); _14q.setValueAtKey(_153, _14p.K[_14v][1], false); }
_150 = _14q.getKeys(); for (_14u = _150.length - 1; _14u >= 0; _14u--) { _152 = false; for (_14v = 0; _14v < _14p.K.length && !_152; _14v++) _152 = Math.abs(Number(_150[_14u].ticks) - Number(_14p.K[_14v][0])) < _14z; if (!_152) _14q.removeKey(_150[_14u]); }
_150 = _14q.getKeys(); _14q.setValueAtKey(_150[0], _14q.getValueAtKey(_150[0]), true); for (_14v = 0; _14v < _150.length; _14v++) { var _154 = _14q.getValueAtKey(_150[_14v]); _151.push([String(_150[_14v].ticks), typeof _154 === "number" ? _154 : [_154[0], _154[1]]]); } return "OK:" + rtJson(_151);
} catch (_155) { try { _14q.setTimeVarying(false); _14q.setValue(_14p.base, true); } catch (_156) {} return "ERR:" + _155.toString() + " (ligne " + _155.line + ")"; }
}
var SHU_NOM = "LOW SHUTTER";
function shuEst(_157) { return _157.name.indexOf(SHU_NOM) === 0 && rtAdj(_157); }
function shuVieux(_158, _159, _15a) {
var _15b = [], _15c, _15d, _15e, _15f, _15g, _15h; for (_15c = 0; _15c < _158.videoTracks.numTracks; _15c++) { _15e = _158.videoTracks[_15c].clips; for (_15d = 0; _15d < _15e.numItems; _15d++) { if (!shuEst(_15e[_15d])) continue; _15f = Number(_15e[_15d].start.ticks); _15g = Number(_15e[_15d].end.ticks); _15h = Math.min(_15a, _15g) - Math.max(_159, _15f); if (_15h > (_15g - _15f) / 2) _15b.push({ c: _15e[_15d], p: _15c }); } } return _15b;
}
function shuPose(_15i) {
var _15j = null, _15k = 0;
try {
var _15l = app.project.activeSequence, _15m, _15n, _15o; if (!_15l || _15l.sequenceID !== _15i.id) return "ERR:La séquence a changé."; var _15p = Number(_15l.timebase), _15q = rtModele(_15l); if (!_15q) return "ERR:Calque modèle absent.";
var _15r = _15i.F.length ? coEffet(["Echo", "Écho"]) : 1, _15s = _15i.ips ? coEffet(["Postérisation temporelle", "Posterize Time"]) : 1; if (!_15r || !_15s) return "ERR:Effet absent de ce Premiere : " + (_15r ? "Postérisation temporelle" : "Echo"); if (!_15i.F.length && !_15i.ips) return "ERR:Monte la traînée ou la saccade.";
for (_15m = 0; _15m < _15i.L.length; _15m++) if (!coPlan(_15i.L[_15m][0], _15i.L[_15m][1])) return "ERR:Un plan a bougé, recommence.";
app.enableQE();
for (_15m = 0; _15m < _15i.L.length; _15m++) {
var _15t = coPlan(_15i.L[_15m][0], _15i.L[_15m][1]), _15u = Number(_15t.start.ticks), _15v = Number(_15t.end.ticks), _15w = shuVieux(_15l, _15u, _15v), _15x = -1; _15j = null;
for (_15n = 0; _15n < _15w.length; _15n++) { if (_15l.videoTracks[_15w[_15n].p].isLocked()) return "ERR:La piste du low shutter est verrouillée."; _15w[_15n].c.remove(false, false); }
for (_15o = _15i.L[_15m][0] + 1; _15o < _15l.videoTracks.numTracks && _15x < 0; _15o++) { var _15y = _15l.videoTracks[_15o], _15z = !_15y.isLocked() && !_15y.isMuted(); for (_15n = 0; _15z && _15n < _15y.clips.numItems; _15n++) if (Number(_15y.clips[_15n].start.ticks) < _15v - _15p / 2 && Number(_15y.clips[_15n].end.ticks) > _15u + _15p / 2) _15z = false; if (_15z) _15x = _15o; }
if (_15x < 0) { var _160 = _15l.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _160, 0); if (_15l.videoTracks.numTracks <= _160) return "ERR:Ajoute une piste vidéo libre au-dessus."; _15x = _160; }
_15q.setInPoint(0, 4); _15q.setOutPoint((_15v - _15u) / RT_TICKS, 4); var _161 = _15l.videoTracks[_15x]; _161.overwriteClip(_15q, rtT(_15u));
for (_15n = 0; _15n < _161.clips.numItems; _15n++) if (Math.abs(Number(_161.clips[_15n].start.ticks) - _15u) < _15p / 2) _15j = _161.clips[_15n]; if (!_15j) return "ERR:Calque non posé.";
if (Math.abs(Number(_15j.end.ticks) - _15v) > _15p / 2) _15j.end = rtT(_15v); _15j.name = SHU_NOM;
for (var _162 = 0, _163 = _15i.pas || 1, _164 = Math.round((_15v - _15u) / _15p), _165 = Number(_15j.inPoint.ticks); _162 < _15i.F.length; _163 *= _15i.F[_162], _162++) {
var _166 = coPoseFx(_15j, _15x, _15r), _167 = _166 && _166.properties, _168, _169, _16a, _16b; if (!_166 || _166.matchName !== "AE.ADBE Echo") { _15j.remove(false, false); return "ERR:Effet Echo non posé."; }
_167[0].setValue(_163 * _15p / RT_TICKS, false); _167[3].setValue(1, false); _167[4].setValue(6, false); _167[1].setTimeVarying(true); _167[2].setTimeVarying(true);
for (_168 = _15i.F[_162] - 1; _168 >= 0; _168--) { _16a = [_168 === _15i.F[_162] - 1 ? 0 : Math.max(0, _164 - (_168 + 1) * _163), _164 - 1 - _168 * _163]; if (_16a[1] < 0) continue; for (_169 = 0; _169 < 2; _169++) { if (_169 && _16a[1] <= _16a[0]) continue; _16b = new Time(); _16b.ticks = String(Math.round(_165 + _16a[_169] * _15p)); _167[1].addKey(_16b); _167[1].setValueAtKey(_16b, _168, false); _167[2].addKey(_16b); _167[2].setValueAtKey(_16b, _168 ? 1 / (_168 + 1) + 0.002 : 1, false); } }
}
if (_15i.ips) { var _16c = coPoseFx(_15j, _15x, _15s); if (!_16c || _16c.matchName !== "AE.ADBE Posterize Time") { _15j.remove(false, false); return "ERR:Effet de saccade non posé."; } _16c.properties[0].setValue(_15i.ips, true); }
_15k++; _15j = null;
}
return "OK:" + _15k;
} catch (_16d) { try { if (_15j) _15j.remove(false, false); } catch (_16e) {} return "ERR:" + _16d.toString() + " (ligne " + _16d.line + ")"; }
}
function shuEnleve() {
try {
var _16f = app.project.activeSequence, _16g = 0, _16h, _16i, _16j, _16k, _16l = [], _16m, _16n; if (!_16f) return "ERR:Ouvre une séquence d'abord."; _16n = Number(_16f.getPlayerPosition().ticks);
for (_16h = 0; _16h < _16f.videoTracks.numTracks; _16h++) { _16k = _16f.videoTracks[_16h].clips; for (_16i = 0; _16i < _16k.numItems; _16i++) if (_16k[_16i].isSelected()) { if (shuEst(_16k[_16i])) _16l.push(_16k[_16i]); else if (coFilme(_16k[_16i])) { _16m = shuVieux(_16f, Number(_16k[_16i].start.ticks), Number(_16k[_16i].end.ticks)); for (_16j = 0; _16j < _16m.length; _16j++) _16l.push(_16m[_16j].c); } } }
if (!_16l.length) for (_16h = _16f.videoTracks.numTracks - 1; _16h >= 0 && !_16l.length; _16h--) { _16k = _16f.videoTracks[_16h].clips; for (_16i = 0; _16i < _16k.numItems; _16i++) if (shuEst(_16k[_16i]) && Number(_16k[_16i].start.ticks) <= _16n && Number(_16k[_16i].end.ticks) > _16n) _16l.push(_16k[_16i]); }
for (_16i = 0; _16i < _16l.length; _16i++) try { _16l[_16i].remove(false, false); _16g++; } catch (_16o) {} return "OK:" + _16g;
} catch (_16p) { return "ERR:" + _16p.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_16q) { return _16q.name.indexOf(D3_NOM) === 0 || _16q.name.indexOf(D3_FOND) === 0; }
function d3Sous(_16r) {
var _16s = Number(_16r.getPlayerPosition().ticks), _16t, _16u, _16v, _16w = null, _16x = null, _16y = rtParNom(_16r, [D3_NOM, D3_FOND]), _16z; if (!_16y.length) return null;
function _170(_175) { return _175.nom.indexOf(D3_NOM) === 0; }
for (_16v = 0; _16v < 2 && !_16w; _16v++) for (_16t = 0; _16t < _16y.length; _16t++) { _16u = _16y[_16t].c; if (_170(_16y[_16t]) && (_16v ? Number(_16u.start.ticks) <= _16s && Number(_16u.end.ticks) > _16s : _16u.isSelected())) { _16w = _16y[_16t]; break; } }
for (_16t = 0, _16v = null; _16t < _16y.length && !_16v; _16t++) if (!_170(_16y[_16t]) && _16y[_16t].c.isSelected()) _16v = _16y[_16t].c;
if (_16v && !(_16w && _16w.c.isSelected())) for (_16t = 0, _16z = null; _16t < _16y.length; _16t++) if (_170(_16y[_16t]) && String(_16y[_16t].c.start.ticks) === String(_16v.start.ticks) && (!_16z || _16z.p === _16y[_16t].p)) _16w = _16z = _16y[_16t];
if (!_16w) return null;
var _171 = [_16w.c], _172 = /\((\d+)\/(\d+)\)$/.exec(_16w.c.name), _173 = true, _174;
while (_172 && _173) { _173 = false; for (_16t = 0; _16t < _16y.length; _16t++) { if (_16y[_16t].p !== _16w.p || !_170(_16y[_16t])) continue; _16u = _16y[_16t].c; _174 = /\((\d+)\/(\d+)\)$/.exec(_16y[_16t].nom); if (!_174 || _174[2] !== _172[2]) continue; if (String(_16u.end.ticks) === String(_171[0].start.ticks) && Number(_174[1]) === Number(/\((\d+)\//.exec(_171[0].name)[1]) - 1) { _171.unshift(_16u); _173 = true; } else if (String(_16u.start.ticks) === String(_171[_171.length - 1].end.ticks) && Number(_174[1]) === Number(/\((\d+)\//.exec(_171[_171.length - 1].name)[1]) + 1) { _171.push(_16u); _173 = true; } } }
for (_16t = 0; _16t < _16y.length && !_16x; _16t++) if (_16y[_16t].p < _16w.p && !_170(_16y[_16t]) && String(_16y[_16t].c.start.ticks) === String(_171[0].start.ticks)) _16x = _16y[_16t];
return { o: { c: _171[0], p: _16w.p }, f: _16x, S: _171 };
}
function d3Info() {
try {
var _176 = app.project.activeSequence; if (!_176) return rtJson({ err: "Ouvre une séquence d'abord." }); var _177 = "", _178 = d3Sous(_176); try { _177 = new File(rtChemin(app.project.path)).parent.fsName; } catch (_179) {}
return rtJson({ id: _176.sequenceID, w: Number(_176.frameSizeHorizontal), h: Number(_176.frameSizeVertical), fps: RT_TICKS / Number(_176.timebase), dossier: _177, sur: _178 ? _178.o.c.name : "", vs: _178 ? String(_178.o.c.start.ticks) : "", pos: String(_176.getPlayerPosition().ticks), modele: !!rtModele(_176) });
} catch (_17a) { return rtJson({ err: _17a.toString() + " (ligne " + _17a.line + ")" }); }
}
function d3Suit(_17b) {
try {
var _17c = app.project.activeSequence, _17d, _17e = null, _17f, _17g; if (!_17c) return "NON"; try { _17d = _17c.getSelection(); if (_17d && _17d.length) _17e = _17d[0]; } catch (_17h) {}
_17f = _17c.sequenceID + "|" + _17c.getPlayerPosition().ticks + "|" + (_17e ? _17e.nodeId + "|" + _17e.start.ticks + "|" + _17d.length : ""); if (_17f === _17b) return "=";
_17g = d3Sous(_17c); return rtJson({ cle: _17f, seq: _17c.sequenceID, pos: _17c.getPlayerPosition().seconds, im: Number(_17c.timebase) / RT_TICKS, sur: _17g ? { id: String(_17g.S[0].nodeId), nom: _17g.S[0].name, t0: _17g.S[0].start.seconds, choisi: !!(_17e && d3Est(_17e)) } : null });
} catch (_17i) { return "NON"; }
}
function d3Audio(_17j, _17k) {
try {
var _17l = app.project.activeSequence, _17m = [], _17n = {}, _17o, _17p, _17q, _17r, _17s, _17t; for (_17o = 0; _17o < _17l.audioTracks.numTracks; _17o++) { if (_17l.audioTracks[_17o].isMuted()) continue;
for (_17p = 0; _17p < _17l.audioTracks[_17o].clips.numItems; _17p++) { _17q = _17l.audioTracks[_17o].clips[_17p]; if (_17q.start.seconds >= _17k || _17q.end.seconds <= _17j || rtOff(_17q)) continue; _17r = ""; try { _17r = rtChemin(_17q.projectItem.getMediaPath()); } catch (_17u) {} if (!_17r) continue; _17s = _17r + "|" + _17q.start.ticks; if (_17n[_17s]) continue; _17n[_17s] = 1; _17t = 1; try { _17t = Number(_17q.getSpeed()) || 1; } catch (_17v) {} _17m.push({ f: _17r, a: _17q.start.seconds, b: _17q.end.seconds, e: _17q.inPoint.seconds * _17t, v: _17t }); } }
return rtJson({ L: _17m });
} catch (_17w) { return "ERR:" + _17w.toString(); }
}
function d3Retire(_17x) { for (var _17y = _17x.S.length - 1; _17y >= 0; _17y--) _17x.S[_17y].remove(false, false); if (_17x.f) _17x.f.c.remove(false, false); }
function d3Item(_17z) {
var _180 = app.project.rootItem, _181 = null, _182, _183 = new File(_17z).fsName; for (_182 = 0; _182 < _180.children.numItems; _182++) if (_180.children[_182].name === "RED 3D" && _180.children[_182].type === 2) _181 = _180.children[_182];
if (!_181) _181 = _180.createBin("RED 3D");
function _184() { for (var _186 = _181.children.numItems - 1; _186 >= 0; _186--) try { if (rtMeme(_181.children[_186].getMediaPath(), _183)) return _181.children[_186]; } catch (_187) {} return null; }
var _185 = _184(); if (_185) return _185; if (!new File(_17z).exists) return null; app.project.importFiles([_183], true, _181, false); return _184();
}
function d3Vue(_188) {
var _189 = app.project.activeSequence, _18a = null, _18b = "OK"; if (!_189) return "ERR:Ouvre une séquence d'abord.";
try {
var _18c = Number(_189.timebase), _18d = Number(_189.getPlayerPosition().ticks), _18e, _18f, _18g = [], _18h, _18i, _18j, _18k, _18l = rtParNom(_189, [D3_NOM, D3_FOND]);
for (_18e = _18l.length - 1; _18e >= 0; _18e--) { _18f = _18l[_18e].c; if (!rtOff(_18f)) _18g.push([Number(_18f.start.ticks), Number(_18f.end.ticks)]); }
function _18m(_18n) { for (var _18o = 0; _18o < _18g.length; _18o++) if (_18g[_18o][0] <= _18n && _18g[_18o][1] > _18n) return _18g[_18o]; return null; }
for (_18i = 0; _18i < 2; _18i++) { _18h = _18d; _18j = 0; while ((_18k = _18m(_18h)) && _18j++ < 200) _18h = _18i ? _18k[1] : _18k[0] - _18c; if (_18h >= 0 && _18h < Number(_189.end) && !_18m(_18h)) break; _18h = _18d; }
app.enableQE(); if (_18h !== _18d) { _18a = _189.getPlayerPosition().ticks; _189.setPlayerPosition(String(_18h)); }
lumPhoto(_188);
} catch (_18p) { _18b = "ERR:" + _18p.toString(); }
if (_18a !== null) _189.setPlayerPosition(_18a);
return _18b;
}
function d3Pistes(_18q, _18r, _18s, _18t) {
var _18u = Number(_18q.timebase), _18v = -1, _18w = [], _18x, _18y, _18z;
for (_18x = 0; _18x < _18q.videoTracks.numTracks; _18x++) for (_18y = 0; _18y < _18q.videoTracks[_18x].clips.numItems; _18y++) { _18z = _18q.videoTracks[_18x].clips[_18y]; if (Number(_18z.start.ticks) < _18s - _18u / 2 && Number(_18z.end.ticks) > _18r + _18u / 2) _18v = _18x; }
for (_18x = _18v + 1; _18x < _18q.videoTracks.numTracks && _18w.length < _18t; _18x++) if (!_18q.videoTracks[_18x].isLocked() && !_18q.videoTracks[_18x].isMuted()) _18w.push(_18x);
while (_18w.length < _18t) { app.enableQE(); var _190 = _18q.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _190, 0); if (_18q.videoTracks.numTracks <= _190) return null; _18w.push(_190); }
return _18w;
}
function d3Scene(_191) {
var _192 = null, _193;
try {
var _194 = app.project.activeSequence, _195, _196; if (!_194 || _194.sequenceID !== _191.id) return "ERR:La séquence a changé."; var _197 = d3Item(_191.fo); if (!_197) return "ERR:Fichier de la scène introuvable.";
var _198 = Number(_194.timebase), _199 = Math.round(Number(_194.getPlayerPosition().ticks) / _198) - _191.avance, _19a = _199 * _198, _19b, _19c, _19d, _19e, _19f;
if (_191.remplace) { _196 = d3Sous(_194); if (!_196) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _19a = Number(_196.o.c.start.ticks); }
else if (_199 < 0) return "ERR:Il manque " + (-_199) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_196) d3Retire(_196);
_19b = _19a + _191.n * _198; _19c = d3Pistes(_194, _19a, _19b, 1); if (!_19c) return "ERR:Ajoute une piste vidéo libre au-dessus."; _19d = _194.videoTracks[_19c[0]];
_197.setInPoint(0, 4); _197.setOutPoint((_191.n * _198 - _198 / 4) / RT_TICKS, 4); _19d.overwriteClip(_197, rtT(_19a)); for (_193 = 0; _193 < _19d.clips.numItems; _193++) if (Math.abs(Number(_19d.clips[_193].start.ticks) - _19a) < _198 / 2) _192 = _19d.clips[_193];
if (!_192) return "ERR:Scène non posée."; _192.end = rtT(_19b); if (Math.abs(Number(_192.end.ticks) - _19b) > _198) throw new Error("Longueur refusée par Premiere."); _192.name = D3_NOM + _191.nom;
if (_191.fondu > 0) { _19e = _192.components[0].properties[0]; _19e.setTimeVarying(true); for (_193 = 0; _193 < 2; _193++) { _19f = new Time(); _19f.ticks = String(Math.round(Number(_192.inPoint.ticks) + (_193 ? _191.n - 1 : Math.max(0, _191.n - 1 - _191.fondu)) * _198)); _19e.addKey(_19f); _19e.setValueAtKey(_19f, _193 ? 0 : 100, false); } }
try { var _19g = _194.getSelection(); for (_195 = 0; _19g && _195 < _19g.length; _195++) _19g[_195].setSelected(false, false); } catch (_19h) {} _192.components[1].properties[1].setValue(_191.ech, true);
return "OK:" + _19c[0];
} catch (_19i) { if (_192) try { _192.remove(false, false); } catch (_19j) {} return "ERR:" + _19i.toString() + " (ligne " + _19i.line + ")"; }
}
function d3Pose(_19k) {
var _19l = [];
try {
var _19m = app.project.activeSequence, _19n, _19o, _19p; if (!_19m || _19m.sequenceID !== _19k.id) return "ERR:La séquence a changé.";
var _19q, _19r, _19s = _19k.ff ? d3Item(_19k.ff) : (_19k.deco ? rtModele(_19m) : null); for (_19n = 0; _19n < _19k.L.length; _19n++) if (!(_19k.L[_19n].it = d3Item(_19k.L[_19n].fo))) return "ERR:Fichier de l'objet introuvable : " + _19k.L[_19n].nom; if (_19k.ff && !_19s) return "ERR:Fichier du fond introuvable."; if (_19k.deco && !_19s) return "ERR:Calque modèle absent."; if (_19k.deco) rtRepere(_19s);
var _19t = Number(_19m.timebase), _19u = RT_TICKS, _19v = Math.round(Number(_19k.pos || _19m.getPlayerPosition().ticks) / _19t) * _19t, _19w = _19k.n, _19x = null, _19y = [], _19z = [];
if (_19k.remplace) { var _1a0 = d3Sous(_19m); if (!_1a0) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; if (_19k.vs && String(_1a0.o.c.start.ticks) !== _19k.vs) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur l'objet et recommence."; _19v = Number(_1a0.o.c.start.ticks); try { _19x = _1a0.o.c.components[1].properties[0].isTimeVarying() ? null : _1a0.o.c.components[1].properties[0].getValue(); } catch (_1al) {} d3Retire(_1a0); }
var _1a1 = _19v + _19w * _19t;
var _1a2 = _19s ? 2 : 1; _19y = d3Pistes(_19m, _19v, _1a1, _1a2); if (!_19y) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _1a3(_1am, _1an, _1ao, _1ap, _1aq, _1ar) {
var _1as = _19v + _1aq * _19t, _1at; _1at = _1as + _1ar * _19t;
_1am.setInPoint(_1ap, 4); _1am.setOutPoint(_1ap + (_1ar * _19t - _19t / 4) / _19u, 4); var _1au = _19m.videoTracks[_1an], _1av = null, _1aw; _1au.overwriteClip(_1am, rtT(_1as)); for (_1aw = 0; _1aw < _1au.clips.numItems; _1aw++) if (Math.abs(Number(_1au.clips[_1aw].start.ticks) - _1as) < _19t / 2) _1av = _1au.clips[_1aw];
if (!_1av) throw new Error("Objet non posé."); _19l.push(_1av); _1av.end = rtT(_1at); if (Math.abs(Number(_1av.end.ticks) - _1at) > _19t) throw new Error("Longueur refusée par Premiere."); _1av.name = _1ao; return _1av;
}
function _1a4(_1ax, _1ay, _1az) { var _1b0 = coEffet(RT_FX[_1az][1]), _1b1 = _1b0 ? coPoseFx(_1ax, _1ay, _1b0) : null; if (!_1b1 || _1b1.matchName !== RT_FX[_1az][0]) { _19z.push(RT_FX[_1az][1][0]); return null; } return _1b1; }
function _1a5(_1b2) { for (var _1b3 = 1; _1b3 < _19r.length; _1b3++) if (Math.abs(_19r[_1b3][_1b2] - _19r[0][_1b2]) > 1e-3) return true; return false; }
function _1a6(_1b4, _1b5, _1b6, _1b7) {
var _1b8 = Number(_1b5.inPoint.ticks), _1b9, _1ba, _1bb = false; for (_1b9 = 0; _1b9 < _1b6.length; _1b9++) if (_1a5(_1b6[_1b9])) _1bb = true; if (!_1bb) { _1b4.setValue(_1b7(_19r[0]), false); return; }
_1b4.setTimeVarying(true); for (_1b9 = 0; _1b9 < _19r.length; _1b9++) { _1ba = new Time(); _1ba.ticks = String(Math.round(_1b8 + _19r[_1b9][0] * _19t)); _1b4.addKey(_1ba); _1b4.setValueAtKey(_1ba, _1b7(_19r[_1b9]), false); }
}
function _1a7(_1bc, _1bd) { if (!_1a5(6) && !(_19r[0][6] > 0)) return; var _1be = _1a4(_1bc, _1bd, "teinte"); if (!_1be) return; _1be.properties[0].setColorValue(255, 255, 255, 255, false); _1be.properties[1].setColorValue(255, 255, 255, 255, false); _1a6(_1be.properties[2], _1bc, [6], function (_1bf) { return _1bf[6]; }); }
if (_19k.deco) {
var _1a8 = _1a3(_19s, _19y[0], D3_FOND, RT_REPERE, 0, _19w), _1a9;
function _1aa(_1bg, _1bh) { var _1bi = Number(_1a8.inPoint.ticks), _1bj = _19k.deco.K, _1bk, _1bl; if (_19w < 3) { _1bg.setValue(_1bh(1), false); return; } _1bg.setTimeVarying(true); for (_1bk = 0; _1bk < _1bj.length; _1bk++) { if (_1bk && _1bk < _1bj.length - 1 && _1bj[_1bk - 1] === _1bj[_1bk] && _1bj[_1bk + 1] === _1bj[_1bk]) continue; _1bl = new Time(); _1bl.ticks = String(Math.round(_1bi + _1bk * _19t)); _1bg.addKey(_1bl); _1bg.setValueAtKey(_1bl, _1bh(_1bj[_1bk]), false); } }
if (_19k.deco.sombre > 0 && (_1a9 = _1a4(_1a8, _19y[0], "niveaux"))) { _1aa(_1a9.properties[2], function (_1bm) { return 16 * _1bm * _19k.deco.sombre; }); _1aa(_1a9.properties[3], function (_1bn) { return 255 - 239 * _1bn * _19k.deco.sombre; }); }
if (_19k.deco.flou > 0 && (_1a9 = _1a4(_1a8, _19y[0], "flou"))) { _1a9.properties[2].setValue(true, false); _1aa(_1a9.properties[0], function (_1bo) { return _1bo * _19k.deco.flou; }); }
} else if (_19s) { _19r = _19k.K; var _1ab = _1a3(_19s, _19y[0], D3_FOND, 0, 0, _19w), _1ac = _1ab.components[1].properties[1], _1ad = Number(_1ab.inPoint.ticks), _1ae, _1af; _1a7(_1ab, _19y[0]); if (_19w < 3) _1ac.setValue(_19k.echF * 1.04, false); else { _1ac.setTimeVarying(true); for (_1ae = 0; _1ae < 2; _1ae++) { _1af = new Time(); _1af.ticks = String(Math.round(_1ad + _1ae * (_19w - 1) * _19t)); _1ac.addKey(_1af); _1ac.setValueAtKey(_1af, _19k.echF * (1.04 + _1ae * 0.04 * _19w * _19t / _19u), false); } } }
var _1ag = _19y[_1a2 - 1], _1ah, _1ai;
for (_19q = 0; _19q < _19k.L.length; _19q++) {
_19r = _19k.L[_19q].K; _1ah = _1a3(_19k.L[_19q].it, _1ag, D3_NOM + _19k.L[_19q].nom, _19k.deb || 0, _19k.L[_19q].d, _19k.L[_19q].n); _1ah.components[1].properties[1].setValue(_19k.ech, false); if (_19x) try { _1ah.components[1].properties[0].setValue(_19x, false); } catch (_1bp) {}
if (_19k.plein) { if (_1ai = _1a4(_1ah, _1ag, "teinte")) { _1ai.properties[0].setColorValue(255, _19k.plein[0], _19k.plein[1], _19k.plein[2], false); _1ai.properties[1].setColorValue(255, _19k.plein[0], _19k.plein[1], _19k.plein[2], false); _1ai.properties[2].setValue(100, false); } }
else if (_19k.reflet > 0 && (_1ai = _1a4(_1ah, _1ag, "teinte"))) { _1ai.properties[0].setColorValue(255, 0, 0, 0, false); _1ai.properties[1].setColorValue(255, _19k.coul[0], _19k.coul[1], _19k.coul[2], false); _1ai.properties[2].setValue(_19k.reflet, false); }
_1a7(_1ah, _1ag);
if (_1a5(7) && (_1ai = _1a4(_1ah, _1ag, "flou"))) _1a6(_1ai.properties[0], _1ah, [7], function (_1bq) { return _1bq[7]; });
if (_19k.ombre > 0 && (_1ai = _1a4(_1ah, _1ag, "ombre"))) { _1ai.properties[0].setColorValue(255, 0, 0, 0, false); _1ai.properties[1].setValue(_19k.ombre * 2.55, false); _1ai.properties[2].setValue(180 - (_19k.miroir ? -1 : 1) * (_19k.angle || 0), false); _1ai.properties[3].setValue(28, false); _1ai.properties[4].setValue(60, false); }
if ((_1a5(1) || _1a5(2) || _1a5(3) || _1a5(4) || _1a5(8) || Math.abs(_19r[0][8] - 1) > 0.001 || Math.abs(_19r[0][3] - 100) > 0.01 || Math.abs(_19r[0][4]) > 0.01 || _19r[0][1] || _19r[0][2] || _19k.miroir) && (_1ai = _1a4(_1ah, _1ag, "transfo"))) {
_1ai.properties[0].setValue([0.5, 0.5], false); _1ai.properties[2].setValue(false, false); _1ai.properties[9].setValue(false, false); _1ai.properties[10].setValue(200, false);
_1a6(_1ai.properties[1], _1ah, [1, 2], function (_1br) { return [0.5 + _1br[1], 0.5 + _1br[2]]; }); _1a6(_1ai.properties[3], _1ah, [3], function (_1bs) { return Math.max(0.01, _1bs[3]); }); _1a6(_1ai.properties[4], _1ah, [3, 8], function (_1bt) { var _1bu = _1bt[3] * _1bt[8] * (_19k.miroir ? -1 : 1); return Math.abs(_1bu) < 0.01 ? 0.01 : _1bu; }); _1a6(_1ai.properties[7], _1ah, [4], function (_1bv) { return _1bv[4]; });
}
if (_1a5(5)) _1a6(_1ah.components[0].properties[0], _1ah, [5], function (_1bw) { return _1bw[5]; });
}
try { var _1aj = _19m.getSelection(); for (_19n = 0; _1aj && _19n < _1aj.length; _19n++) _1aj[_19n].setSelected(false, false); } catch (_1bx) {} _1ah.components[1].properties[1].setValue(_19k.ech, true);
for (_19n = _19z.length - 1; _19n > 0; _19n--) for (_19o = 0; _19o < _19n; _19o++) if (_19z[_19o] === _19z[_19n]) { _19z.splice(_19n, 1); break; } return "OK:" + _1ag + "/" + _19z.join(", ");
} catch (_1by) { for (var _1ak = 0; _1ak < _19l.length; _1ak++) try { _19l[_1ak].remove(false, false); } catch (_1bz) {} return "ERR:" + _1by.toString() + " (ligne " + _1by.line + ")"; }
}
function d3Enleve() {
try { var _1c0 = app.project.activeSequence; if (!_1c0) return "ERR:Ouvre une séquence d'abord."; var _1c1 = d3Sous(_1c0); if (!_1c1) return "OK:0"; d3Retire(_1c1); return "OK:" + _1c1.S.length; } catch (_1c2) { return "ERR:" + _1c2.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ", PO_REG = "OVERLAY IMAGE · ";
function poEst(_1c3) { return _1c3.name.indexOf(PO_NOM) === 0 || _1c3.name.indexOf(PO_OVE) === 0 || _1c3.name.indexOf(PO_REG) === 0 || _1c3.name.indexOf(SIL_NOM) === 0; }
function poSous(_1c4) {
var _1c5 = Number(_1c4.getPlayerPosition().ticks), _1c6 = null, _1c7, _1c8, _1c9, _1ca, _1cb = true, _1cc = rtParNom(_1c4, [PO_NOM, PO_OVE]);
for (_1c7 = 0; _1c7 < 2 && !_1c6; _1c7++) for (_1c8 = 0; _1c8 < _1cc.length; _1c8++) { _1c9 = _1cc[_1c8].c; if (_1c7 ? Number(_1c9.start.ticks) <= _1c5 && Number(_1c9.end.ticks) > _1c5 : _1c9.isSelected()) { _1c6 = _1cc[_1c8]; break; } }
if (!_1c6) return null; _1ca = [_1c6.c];
while (_1cb) { _1cb = false; for (_1c8 = 0; _1c8 < _1cc.length; _1c8++) { _1c9 = _1cc[_1c8].c; if (_1cc[_1c8].p !== _1c6.p || _1cc[_1c8].nom !== _1c6.nom || _1c9.projectItem.nodeId !== _1c6.c.projectItem.nodeId) continue; if (String(_1c9.end.ticks) === String(_1ca[0].start.ticks)) { _1ca.unshift(_1c9); _1cb = true; } else if (String(_1c9.start.ticks) === String(_1ca[_1ca.length - 1].end.ticks)) { _1ca.push(_1c9); _1cb = true; } } }
return { S: _1ca, p: _1c6.p, R: poRegardDe(_1c4, _1ca, _1c6.p) };
}
function poRegardDe(_1cd, _1ce, _1cf) {
if (_1ce[0].name.indexOf(PO_OVE) !== 0) return null; var _1cg = PO_REG + _1ce[0].name.slice(PO_OVE.length), _1ch = Number(_1ce[0].start.ticks), _1ci = Number(_1ce[_1ce.length - 1].end.ticks), _1cj = rtParNom(_1cd, [_1cg]), _1ck, _1cl, _1cm, _1cn, _1co = null;
for (_1ck = 0; _1ck < _1cj.length; _1ck++) { _1cl = _1cj[_1ck].c; if (_1cj[_1ck].p >= _1cf || _1cl.name !== _1cg || !rtAdj(_1cl)) continue; _1cm = Number(_1cl.start.ticks); _1cn = Number(_1cl.end.ticks); if (Math.min(_1ci, _1cn) - Math.max(_1ch, _1cm) > (_1cn - _1cm) / 2 && (!_1co || _1cj[_1ck].p > _1co.p)) _1co = _1cj[_1ck]; }
return _1co;
}
function poTemps(_1cp, _1cq) {
var _1cr = {}, _1cs = null, _1ct, _1cu, _1cv, _1cw, _1cx, _1cy, _1cz; _1cq /= RT_TICKS;
for (_1cu = 0; _1cu < _1cp.audioTracks.numTracks; _1cu++) for (_1cv = 0; _1cv < _1cp.audioTracks[_1cu].clips.numItems; _1cv++) { _1cw = _1cp.audioTracks[_1cu].clips[_1cv]; _1cx = ""; try { _1cx = String(_1cw.projectItem.getMediaPath()); } catch (_1d0) {} if (!/\.(wav|mp3|aiff?|m4a|aac|flac)$/i.test(_1cx) || _1cw.name.indexOf(SFX_NOM) === 0 || rtOff(_1cw)) continue; if (!_1cr[_1cx]) _1cr[_1cx] = { d: 0, L: [] }; _1cr[_1cx].d += _1cw.end.seconds - _1cw.start.seconds; _1cr[_1cx].L.push(_1cw); }
for (_1ct in _1cr) if (_1cr.hasOwnProperty(_1ct) && _1cr[_1ct].d >= 8 && (!_1cs || _1cr[_1ct].d > _1cs.d)) _1cs = _1cr[_1ct]; if (!_1cs) return _1cq;
for (_1cu = 0; _1cu < _1cs.L.length; _1cu++) { _1cw = _1cs.L[_1cu]; _1cz = _1cw.start.seconds <= _1cq + .001 ? _1cq - _1cw.start.seconds : 1e6 + _1cw.start.seconds - _1cq; if (!_1cy || (_1cw.end.seconds > _1cq ? _1cz : _1cz + 1e5) < _1cy.d) _1cy = { d: _1cw.end.seconds > _1cq ? _1cz : _1cz + 1e5, c: _1cw }; }
return Math.max(0, _1cy.c.inPoint.seconds + _1cq - _1cy.c.start.seconds);
}
function poRegard(_1d1, _1d2, _1d3, _1d4, _1d5) {
var _1d6 = rtModele(_1d1), _1d7 = Number(_1d1.timebase), _1d8 = _1d1.videoTracks[_1d3], _1d9 = null, _1da, _1db, _1dc, _1dd, _1de, _1df, _1dg; if (!_1d6) throw new Error("Calque modèle absent.");
for (_1da = 0; _1da < _1d2.fx.length; _1da++) if (!coEffet(_1d2.fx[_1da].noms)) throw new Error("Effet absent de ce Premiere : " + _1d2.fx[_1da].noms[0]);
_1d6.setInPoint(0, 4); _1d6.setOutPoint((_1d5 - _1d4) / RT_TICKS, 4); _1d8.overwriteClip(_1d6, rtT(_1d4)); for (_1da = 0; _1da < _1d8.clips.numItems; _1da++) if (Math.abs(Number(_1d8.clips[_1da].start.ticks) - _1d4) < _1d7 / 2) _1d9 = _1d8.clips[_1da]; if (!_1d9) throw new Error("Calque d'effets non posé.");
try {
_1d9.name = PO_REG + _1d2.nom; if (Math.abs(Number(_1d9.end.ticks) - _1d5) > _1d7 / 2) _1d9.end = rtT(_1d5);
for (_1da = 0; _1da < _1d2.fx.length; _1da++) {
_1de = _1d2.fx[_1da]; _1dc = coPoseFx(_1d9, _1d3, coEffet(_1de.noms)); if (!_1dc || _1dc.matchName !== _1de.m) throw new Error("Effet non posé : " + _1de.noms[0]);
for (_1db = 0; _1de.v && _1db < _1de.v.length; _1db++) _1dc.properties[_1de.v[_1db][0]].setValue(_1de.v[_1db][1], false);
for (_1db = 0; _1de.coul && _1db < _1de.coul.length; _1db++) _1dc.properties[_1de.coul[_1db][0]].setColorValue(255, _1de.coul[_1db][1], _1de.coul[_1db][2], _1de.coul[_1db][3], false);
for (_1db = 0; _1de.anim && _1db < _1de.anim.length; _1db++) { _1df = _1dc.properties[_1de.anim[_1db][0]]; _1df.setTimeVarying(true); for (_1dd = 0; _1dd < _1de.anim[_1db][1].length; _1dd++) { _1dg = new Time(); _1dg.seconds = _1d9.inPoint.seconds + _1de.anim[_1db][1][_1dd][0] * _1d7 / RT_TICKS; _1df.addKey(_1dg); _1df.setValueAtKey(_1dg, _1de.anim[_1db][1][_1dd][1], false); } }
}
_1d9.components[0].properties[0].setValue(_1d2.op, true);
} catch (_1dh) { _1d9.remove(false, false); throw _1dh; }
return _1d9;
}
function poIci() {
try { var _1di = app.project.activeSequence, _1dj = Number(_1di.getPlayerPosition().ticks), _1dk = "OK:", _1dl, _1dm, _1dn; for (_1dl = 0; _1dl < _1di.videoTracks.numTracks; _1dl++) for (_1dm = 0; _1dm < _1di.videoTracks[_1dl].clips.numItems; _1dm++) { _1dn = _1di.videoTracks[_1dl].clips[_1dm]; if (Number(_1dn.start.ticks) <= _1dj && Number(_1dn.end.ticks) > _1dj && !rtOff(_1dn)) { if (lumEst(_1dn)) _1dk += "L"; else if (poEst(_1dn)) _1dk += "P"; } } return _1dk; } catch (_1do) { return "OK:"; }
}
function poInfo() {
try {
var _1dp = app.project.activeSequence, _1dq, _1dr = ""; if (!_1dp) return "NON"; _1dq = poSous(_1dp); if (!_1dq) return "RIEN"; try { _1dr = new File(_1dq.S[0].projectItem.getMediaPath()).name; } catch (_1ds) {}
return rtJson({ nom: _1dq.S[0].name, f: decodeURIComponent(_1dr), s: String(_1dq.S[0].start.ticks), e: String(_1dq.S[_1dq.S.length - 1].end.ticks), op: Number(_1dq.S[0].components[0].properties[0].getValue()) });
} catch (_1dt) { return "NON"; }
}
function poItem(_1du, _1dv, _1dw) {
var _1dx = app.project.rootItem, _1dy = null, _1dz, _1e0 = new File(_1du).fsName, _1e1, _1e2, _1e3 = _1dv ? "RED PARTICULES" : "RED OVERLAYS"; for (_1dz = 0; _1dz < _1dx.children.numItems; _1dz++) if (_1dx.children[_1dz].name === _1e3 && _1dx.children[_1dz].type === 2) _1dy = _1dx.children[_1dz];
if (!_1dy) _1dy = _1dx.createBin(_1e3);
function _1e4() { for (var _1e5 = _1dy.children.numItems - 1; _1e5 >= 0; _1e5--) try { if (rtMeme(_1dy.children[_1e5].getMediaPath(), _1e0)) return _1dy.children[_1e5]; } catch (_1e6) {} return null; }
_1e1 = _1e4(); if (_1e1) return _1e1; if (!new File(_1du).exists) return null; app.project.importFiles([_1e0], true, _1dy, !!_1dv); _1e1 = _1e4(); if (!_1e1) return null;
if (_1dv) { _1e2 = _1e1.getFootageInterpretation(); if (Math.abs(_1e2.frameRate - _1dw) > 0.0005) { _1e2.frameRate = _1dw; _1e1.setFootageInterpretation(_1e2); } }
try { _1e1.setScaleToFrameSize(); } catch (_1e7) {}
return _1e1;
}
function poPose(_1e8) {
var _1e9 = [], _1ea, _1eb = "", _1ec = -1;
try {
var _1ed = app.project.activeSequence, _1ee, _1ef, _1eg, _1eh, _1ei, _1ej, _1ek, _1el, _1em, _1en, _1eo, _1ep; if (!_1ed || _1ed.sequenceID !== _1e8.id) return "ERR:La séquence a changé."; _1ef = Number(_1ed.timebase);
_1en = poItem(_1e8.f, _1e8.suite, RT_TICKS / _1ef); if (!_1en) return "ERR:Fichier introuvable."; _1eg = Number(_1e8.s); _1eh = Number(_1e8.e);
if (_1e8.suite) _1ej = _1e8.n; else { try { _1en.clearInPoint(); _1en.clearOutPoint(); } catch (_1es) {} _1ej = Math.floor((_1en.getOutPoint().seconds - _1en.getInPoint().seconds) * RT_TICKS / _1ef + 0.01); } if (!(_1ej > 0)) return "ERR:Durée du fichier illisible.";
if ((_1eh - _1eg) / _1ef / _1ej > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_1e8.remplace) { _1ee = poSous(_1ed); if (!_1ee) return "ERR:Mets la tête de lecture sur un calque déjà posé."; if (_1e8.vs && (String(_1ee.S[0].start.ticks) !== _1e8.vs || String(_1ee.S[_1ee.S.length - 1].end.ticks) !== _1e8.ve)) return "ERR:La tête de lecture ou la sélection a changé : remets-toi sur le calque et recommence."; _1ek = _1ee.p; _1el = _1ed.videoTracks[_1ek]; _1ep = _1el.isLocked() || !!_1e8.regard && !_1ee.R; if (_1ee.R) { _1ec = _1ee.R.p; if (_1ed.videoTracks[_1ec].isLocked()) return "ERR:La piste V" + (_1ec + 1) + " est verrouillée."; } for (_1em = 0; _1em < _1el.clips.numItems; _1em++) if (Number(_1el.clips[_1em].start.ticks) < _1eh - _1ef / 2 && Number(_1el.clips[_1em].end.ticks) > _1eg + _1ef / 2) { for (_1ei = 0, _1ea = false; _1ei < _1ee.S.length; _1ei++) if (_1ee.S[_1ei].nodeId === _1el.clips[_1em].nodeId) _1ea = true; if (!_1ea) _1ep = true; } _1ea = null;
for (_1em = _1ee.S.length - 1; _1em >= 0; _1em--) _1ee.S[_1em].remove(false, false); if (_1ee.R) _1ee.R.c.remove(false, false); _1eb = " L'ancien a été retiré : fais Ctrl+Z pour le retrouver."; if (_1ep) { _1ek = d3Pistes(_1ed, _1eg, _1eh, _1e8.regard ? 2 : 1); if (!_1ek) return "ERR:Ajoute une piste vidéo libre au-dessus." + _1eb; _1ec = _1ek[0]; _1ek = _1ek[_1ek.length - 1]; } }
else { _1ek = d3Pistes(_1ed, _1eg, _1eh, _1e8.regard ? 2 : 1); if (!_1ek) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ec = _1ek[0]; _1ek = _1ek[_1ek.length - 1]; }
_1el = _1ed.videoTracks[_1ek]; try { var _1eq = _1ed.getSelection(); for (_1em = 0; _1eq && _1em < _1eq.length; _1em++) _1eq[_1em].setSelected(false, false); } catch (_1et) {}
if (_1e8.regard) { _1e8.regard.nom = _1e8.nom; _1e8.regard.op = _1e8.op; _1e9.push(poRegard(_1ed, _1e8.regard, _1ec, _1eg, _1eh)); }
var _1er = _1e8.regard ? Math.round(poTemps(_1ed, _1eg) * RT_TICKS / _1ef) % _1ej : 0;
for (_1ei = _1eg; _1ei < _1eh - _1ef / 2; _1ei = _1eo, _1er = 0) {
_1eo = Math.min(_1eh, _1ei + (_1ej - _1er) * _1ef); _1en.setInPoint((_1er + (_1er ? .25 : 0)) * _1ef / RT_TICKS, 4); _1en.setOutPoint((_1er * _1ef + _1eo - _1ei - _1ef / 4) / RT_TICKS, 4); _1el.overwriteClip(_1en, rtT(_1ei)); _1ea = null; for (_1em = 0; _1em < _1el.clips.numItems; _1em++) if (Math.abs(Number(_1el.clips[_1em].start.ticks) - _1ei) < _1ef / 2) _1ea = _1el.clips[_1em];
if (!_1ea) throw new Error("Calque non posé."); _1e9.push(_1ea); _1ea.end = rtT(_1eo); if (Math.abs(Number(_1ea.end.ticks) - _1eo) > _1ef) throw new Error("Longueur refusée par Premiere.");
_1ea.name = (_1e8.suite ? PO_NOM : PO_OVE) + _1e8.nom; _1ea.components[0].properties[1].setValue(_1e8.fus, false); _1ea.components[0].properties[0].setValue(_1e8.op, false); _1ea.components[1].properties[1].setValue(_1e8.ech, _1eo >= _1eh - _1ef / 2);
}
return "OK:" + _1ek + "/" + (_1e9.length - (_1e8.regard ? 1 : 0));
} catch (_1eu) { for (_1ep = 0; _1ep < _1e9.length; _1ep++) try { _1e9[_1ep].remove(false, false); } catch (_1ev) {} return "ERR:" + _1eu.toString() + " (ligne " + _1eu.line + ")." + _1eb; }
}
function poEnleve() { try { var _1ew = app.project.activeSequence, _1ex, _1ey; if (!_1ew) return "ERR:Ouvre une séquence d'abord."; _1ex = poSous(_1ew); if (!_1ex) return "OK:0"; for (_1ey = _1ex.S.length - 1; _1ey >= 0; _1ey--) _1ex.S[_1ey].remove(false, false); if (_1ex.R) _1ex.R.c.remove(false, false); return "OK:1"; } catch (_1ez) { return "ERR:" + _1ez.toString(); } }
var PAS_NOM = "PASSAGE · ";
function pasLa(_1f0, _1f1) {
var _1f2 = rtParNom(_1f0, [PAS_NOM]), _1f3, _1f4 = Number(_1f0.timebase); for (_1f3 = 0; _1f3 < _1f2.length; _1f3++) if (Number(_1f2[_1f3].c.start.ticks) < _1f1 + _1f4 && Number(_1f2[_1f3].c.end.ticks) > _1f1 - _1f4) return _1f2[_1f3]; return null;
}
function pasImages(_1f5, _1f6, _1f7, _1f8, _1f9, _1fa) {
var _1fb = app.project.activeSequence, _1fc = [], _1fd = [], _1fe, _1ff, _1fg, _1fh = "OK", _1fi = null, _1fj;
try {
if (!_1fb || _1fb.sequenceID !== _1f5) return "ERR:La séquence a changé."; _1f6 = Number(_1f6); _1fj = Number(_1fb.timebase); _1fe = rtParNom(_1fb, [PAS_NOM, "RED "]);
for (_1ff = 0; _1ff < _1fe.length; _1ff++) { _1fg = _1fe[_1ff].c; if ((_1fe[_1ff].nom.indexOf(PAS_NOM) === 0 || rtEstRed(_1fg)) && !rtOff(_1fg) && Number(_1fg.start.ticks) < _1f6 + _1fj && Number(_1fg.end.ticks) > _1f6 - _1fj) { _1fg.disabled = true; _1fc.push(_1fg); } }
for (_1ff = 0; _1ff < _1f8; _1ff++) _1fd.push(_1f9 + (_1f7 + _1ff)); app.enableQE();
if (!rtSuite(_1fb, _1f6 + _1f7 * _1fj, _1f8, _1fd, "jpg", _1fa)) { _1fi = _1fb.getPlayerPosition().ticks; for (_1ff = 0; _1ff < _1f8; _1ff++) { _1fb.setPlayerPosition(String(_1f6 + (_1f7 + _1ff) * _1fj)); lumPhoto(_1fd[_1ff], !_1fa); } }
} catch (_1fk) { _1fh = "ERR:" + _1fk.toString(); }
for (_1ff = 0; _1ff < _1fc.length; _1ff++) try { _1fc[_1ff].disabled = false; } catch (_1fl) {}
if (_1fi !== null) try { _1fb.setPlayerPosition(String(_1fi)); } catch (_1fm) {}
return _1fh;
}
function pasPose(_1fn) {
var _1fo = null;
try {
var _1fp = app.project.activeSequence, _1fq, _1fr, _1fs, _1ft, _1fu, _1fv, _1fw, _1fx = false, _1fy, _1fz, _1g0; if (!_1fp || _1fp.sequenceID !== _1fn.id) return "ERR:La séquence a changé."; _1fq = Number(_1fp.timebase); _1ft = Number(_1fn.x);
for (_1fu = 0; _1fu < _1fp.videoTracks.numTracks && !_1fx; _1fu++) for (_1fv = 0; _1fv < _1fp.videoTracks[_1fu].clips.numItems; _1fv++) if (Math.abs(Number(_1fp.videoTracks[_1fu].clips[_1fv].start.ticks) - _1ft) < _1fq / 2) { _1fx = true; break; }
if (!_1fx) return "ERR:La coupe a bougé : ferme et rouvre le passage."; _1g0 = poItem(_1fn.f, true, RT_TICKS / _1fq); if (!_1g0) return "ERR:Film introuvable.";
_1fr = _1ft + _1fn.de * _1fq; _1fs = _1fr + _1fn.n * _1fq; _1fy = pasLa(_1fp, _1ft); if (_1fy) _1fy.c.remove(false, false); _1fz = d3Pistes(_1fp, _1fr, _1fs, 1); if (!_1fz) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1fw = _1fp.videoTracks[_1fz[0]];
_1g0.setInPoint(0, 4); _1g0.setOutPoint((_1fn.n - .25) * _1fq / RT_TICKS, 4); _1fw.overwriteClip(_1g0, rtT(_1fr)); for (_1fu = 0; _1fu < _1fw.clips.numItems; _1fu++) if (Math.abs(Number(_1fw.clips[_1fu].start.ticks) - _1fr) < _1fq / 2) _1fo = _1fw.clips[_1fu]; if (!_1fo) return "ERR:Passage non posé.";
_1fo.end = rtT(_1fs); if (Math.abs(Number(_1fo.end.ticks) - _1fs) > _1fq / 2) { _1fo.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1fo.name = PAS_NOM + "dans l'objet";
try { var _1g1 = _1fp.getSelection(); for (_1fu = 0; _1g1 && _1fu < _1g1.length; _1fu++) _1g1[_1fu].setSelected(false, false); _1fo.setSelected(false, true); } catch (_1g2) {}
return "OK:" + _1fz[0];
} catch (_1g3) { try { if (_1fo) _1fo.remove(false, false); } catch (_1g4) {} return "ERR:" + _1g3.toString() + " (ligne " + _1g3.line + ")"; }
}
function pasEnleve(_1g5, _1g6) { try { var _1g7 = app.project.activeSequence, _1g8; if (!_1g7 || _1g7.sequenceID !== _1g5) return "ERR:La séquence a changé."; _1g8 = pasLa(_1g7, Number(_1g6)); if (!_1g8) return "OK:0"; _1g8.c.remove(false, true); return "OK:1"; } catch (_1g9) { return "ERR:" + _1g9.toString(); } }
var DEC_NOM = "DÉCOUPE · ";
function decLa(_1ga, _1gb, _1gc) { var _1gd = rtParNom(_1ga, [DEC_NOM]), _1ge = [], _1gf, _1gg = Number(_1ga.timebase); for (_1gf = 0; _1gf < _1gd.length; _1gf++) if (Number(_1gd[_1gf].c.start.ticks) < _1gc - _1gg / 2 && Number(_1gd[_1gf].c.end.ticks) > _1gb + _1gg / 2) _1ge.push(_1gd[_1gf].c); return _1ge; }
function decInfo() {
try {
var _1gh = app.project.activeSequence, _1gi, _1gj, _1gk, _1gl, _1gm, _1gn, _1go = null, _1gp = "", _1gq = 0; if (!_1gh) return rtJson({ err: "Ouvre une séquence d'abord." }); _1gj = Number(_1gh.timebase); _1gi = Math.floor(Number(_1gh.getPlayerPosition().ticks) / _1gj + 0.01) * _1gj;
for (_1gk = _1gh.videoTracks.numTracks - 1; _1gk >= 0; _1gk--) { if (_1gh.videoTracks[_1gk].isMuted()) continue; _1gn = _1gh.videoTracks[_1gk].clips; for (_1gl = 0; _1gl < _1gn.numItems; _1gl++) { _1gm = _1gn[_1gl]; if (Number(_1gm.start.ticks) > _1gi + _1gj / 2 || Number(_1gm.end.ticks) <= _1gi + _1gj / 2 || _1gm.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gm)) continue; if (!_1go || (_1gm.isSelected() && !_1go.c.isSelected())) _1go = { c: _1gm, p: _1gk }; } }
if (!_1go) return rtJson({ err: "Mets la tête de lecture sur le plan que tu as découpé." });
try { _1gp = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1gr) {} try { _1gq = Number(_1gh.getSettings().workingColorSpace.transferCharacteristic); } catch (_1gs) {}
return rtJson({ id: _1gh.sequenceID, w: Number(_1gh.frameSizeHorizontal), h: Number(_1gh.frameSizeVertical), im: _1gj, fps: RT_TICKS / _1gj, x: String(_1gi), p: _1go.p, s: String(_1go.c.start.ticks), nom: _1go.c.name, reste: Math.round((Number(_1go.c.end.ticks) - _1gi) / _1gj), dossier: _1gp, hdr: _1gq === 16 || _1gq === 18, pose: decLa(_1gh, _1gi, _1gi + _1gj).length });
} catch (_1gt) { return rtJson({ err: _1gt.toString() + " (ligne " + _1gt.line + ")" }); }
}
function decSource(_1gu) {
var _1gv, _1gw = Number(_1gu.timebase), _1gx, _1gy, _1gz, _1h0, _1h1 = null; _1gv = Math.floor(Number(_1gu.getPlayerPosition().ticks) / _1gw + 0.01) * _1gw;
for (_1gx = _1gu.videoTracks.numTracks - 1; _1gx >= 0; _1gx--) { if (_1gu.videoTracks[_1gx].isMuted()) continue; _1h0 = _1gu.videoTracks[_1gx].clips; for (_1gy = 0; _1gy < _1h0.numItems; _1gy++) { _1gz = _1h0[_1gy]; if (Number(_1gz.start.ticks) > _1gv + _1gw / 2 || Number(_1gz.end.ticks) <= _1gv + _1gw / 2 || _1gz.name.indexOf(DEC_NOM) === 0 || !coFilme(_1gz)) continue; if (!_1h1 || (_1gz.isSelected() && !_1h1.c.isSelected())) _1h1 = { c: _1gz, p: _1gx, x: _1gv, im: _1gw }; } }
return _1h1;
}
function decPlan() {
try {
var _1h2 = app.project.activeSequence, _1h3, _1h4, _1h5, _1h6, _1h7, _1h8 = 1; if (!_1h2) return rtJson({ err: "Ouvre une séquence d'abord." }); _1h3 = decSource(_1h2); if (!_1h3) return rtJson({ err: "Mets la tête de lecture sur le plan à découper." }); _1h4 = _1h3.c;
if (_1h4.name.indexOf(DEC_COPIE) === 0) return rtJson({ err: "Ce plan est déjà préparé : découpe la personne, puis choisis un effet." });
try { if (_1h4.projectItem.isSequence()) return rtJson({ err: "C'est une séquence imbriquée : duplique-la toi-même au-dessus (Alt + glisser)." }); } catch (_1h9) {} try { _1h8 = _1h4.getSpeed(); } catch (_1ha) {} try { if (_1h4.isSpeedReversed()) _1h8 = -1; } catch (_1hb) {}
if (Math.abs(_1h8 - 1) > .001) return rtJson({ err: "Ce plan est ralenti, accéléré ou à l'envers : duplique-le toi-même au-dessus (Alt + glisser)." });
for (_1h5 = 0; _1h5 < _1h4.components.numItems; _1h5++) { _1h7 = _1h4.components[_1h5]; if (_1h7.matchName !== "AE.ADBE Motion" && _1h7.matchName !== "AE.ADBE Opacity") continue; for (_1h6 = 0; _1h6 < _1h7.properties.numItems; _1h6++) if (_1h7.properties[_1h6].isTimeVarying()) return rtJson({ err: "Ce plan a déjà des images clés de mouvement : duplique-le toi-même au-dessus (Alt + glisser)." }); }
return rtJson({ id: _1h2.sequenceID, x: String(_1h3.x), p: _1h3.p, s: String(_1h4.start.ticks), nom: _1h4.name, fps: RT_TICKS / _1h3.im, reste: Math.round((Number(_1h4.end.ticks) - _1h3.x) / _1h3.im) });
} catch (_1hc) { return rtJson({ err: _1hc.toString() + " (ligne " + _1hc.line + ")" }); }
}
var DEC_COPIE = "À DÉCOUPER · ";
function decPhoto(_1hd, _1he, _1hf) { try { var _1hg = app.project.activeSequence; if (!_1hg || _1hg.sequenceID !== _1hd) return "ERR:La séquence a changé."; return rtSuite(_1hg, Number(_1he), 1, [_1hf], "png") ? "OK" : "ERR:Premiere n'a pas donné l'image."; } catch (_1hh) { return "ERR:" + _1hh.toString(); } }
function decCopie(_1hi) {
var _1hj = null, _1hk = null;
try {
var _1hl = app.project.activeSequence, _1hm, _1hn, _1ho, _1hp, _1hq, _1hr, _1hs, _1ht, _1hu, _1hv, _1hw, _1hx, _1hy, _1hz = app.project.rootItem, _1i0 = null, _1i1, _1i2, _1i3; if (!_1hl || _1hl.sequenceID !== _1hi.id) return "ERR:La séquence a changé."; _1hm = decSource(_1hl); if (!_1hm || _1hm.p !== _1hi.p || String(_1hm.c.start.ticks) !== _1hi.s) return "ERR:Le plan a bougé, recommence."; _1hn = _1hm.c; _1ho = _1hm.im; _1hp = Number(_1hi.x); _1hq = _1hp + _1hi.n * _1ho;
_1hw = _1hi.p + 1; _1hx = _1hl.videoTracks.numTracks > _1hw; if (_1hx) { _1i1 = _1hl.videoTracks[_1hw]; if (_1i1.isLocked() || _1i1.isMuted()) _1hx = false; _1hv = _1i1.clips; for (_1hs = 0; _1hx && _1hs < _1hv.numItems; _1hs++) if (Number(_1hv[_1hs].start.ticks) < _1hq - _1ho / 2 && Number(_1hv[_1hs].end.ticks) > _1hp + _1ho / 2) _1hx = false; }
if (!_1hx) { _1hy = _1hl.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _1hw, 0); if (_1hl.videoTracks.numTracks !== _1hy + 1 || _1hl.videoTracks[_1hw].clips.numItems) return "ERR:Ajoute une piste vidéo juste au-dessus du plan."; }
for (_1hs = 0; _1hs < _1hz.children.numItems; _1hs++) if (_1hz.children[_1hs].name === "RED DECOUPES" && _1hz.children[_1hs].type === 2) _1i0 = _1hz.children[_1hs]; if (!_1i0) _1i0 = _1hz.createBin("RED DECOUPES");
_1hr = Number(_1hn.inPoint.ticks) + _1hp - Number(_1hn.start.ticks); _1hk = _1hn.projectItem.createSubClip(DEC_COPIE + _1hn.name, String(_1hr), String(_1hr + _1hi.n * _1ho), 0, 1, 0); if (!_1hk) return "ERR:Premiere n'a pas pu copier ce plan."; try { _1hk.moveBin(_1i0); } catch (_1i5) {}
_1i1 = _1hl.videoTracks[_1hw]; _1i1.overwriteClip(_1hk, rtT(_1hp)); for (_1hs = 0; _1hs < _1i1.clips.numItems; _1hs++) if (Math.abs(Number(_1i1.clips[_1hs].start.ticks) - _1hp) < _1ho / 2) _1hj = _1i1.clips[_1hs]; if (!_1hj) return "ERR:Copie non posée."; if (Math.abs(Number(_1hj.end.ticks) - _1hq) > _1ho / 2) _1hj.end = rtT(_1hq); _1hj.name = DEC_COPIE + _1hn.name;
for (_1ht = 0; _1ht < _1hn.components.numItems; _1ht++) { _1i2 = _1hn.components[_1ht]; if (_1i2.matchName !== "AE.ADBE Motion" && _1i2.matchName !== "AE.ADBE Opacity") continue; _1i3 = null; for (_1hu = 0; _1hu < _1hj.components.numItems; _1hu++) if (_1hj.components[_1hu].matchName === _1i2.matchName) _1i3 = _1hj.components[_1hu]; for (_1hu = 0; _1i3 && _1hu < _1i2.properties.numItems; _1hu++) try { _1i3.properties[_1hu].setValue(_1i2.properties[_1hu].getValue(), true); } catch (_1i6) {} }
try { var _1i4 = _1hl.getSelection(); for (_1hs = 0; _1i4 && _1hs < _1i4.length; _1hs++) _1i4[_1hs].setSelected(false, false); _1hj.setSelected(true, true); } catch (_1i7) {}
return "OK:" + _1hw;
} catch (_1i8) { try { if (_1hj) _1hj.remove(false, false); } catch (_1i9) {} return "ERR:" + _1i8.toString() + " (ligne " + _1i8.line + ")"; }
}
function decCopieOte(_1ia, _1ib) { try { var _1ic = app.project.activeSequence, _1id, _1ie, _1if; if (!_1ic || _1ic.sequenceID !== _1ia) return "ERR"; _1if = Number(_1ic.timebase); _1id = rtParNom(_1ic, [DEC_COPIE]); for (_1ie = 0; _1ie < _1id.length; _1ie++) if (Math.abs(Number(_1id[_1ie].c.start.ticks) - Number(_1ib)) < _1if / 2) _1id[_1ie].c.remove(false, false); return "OK"; } catch (_1ig) { return "ERR:" + _1ig.toString(); } }
function decAlphaReglage() { var _1ih = rtPreset("png"), _1ii; if (!_1ih) return null; _1ii = new File(String(_1ih).replace("Sequence (", "Sequence with Alpha (")); return _1ii.exists && _1ii.fsName !== _1ih ? _1ii.fsName : null; }
function decImages(_1ij) {
var _1ik = app.project.activeSequence, _1il, _1im = [], _1in = [], _1io = [], _1ip, _1iq, _1ir, _1is = null, _1it, _1iu = "OK", _1iv;
try {
if (!_1ik || _1ik.sequenceID !== _1ij.id) return "ERR:La séquence a changé : ferme et rouvre l'effet."; _1iv = Number(_1ik.timebase); _1it = Number(_1ij.x) + _1ij.de * _1iv; _1il = _1ik.videoTracks;
_1ir = _1il[_1ij.p] ? _1il[_1ij.p].clips : null; _1iq = false; for (_1ip = 0; _1ir && _1ip < _1ir.numItems; _1ip++) if (String(_1ir[_1ip].start.ticks) === _1ij.s) _1iq = true; if (!_1iq) return "ERR:Le plan découpé a bougé : ferme et rouvre l'effet.";
if (_1ij.alpha) { _1is = decAlphaReglage(); if (!_1is) return "ERR:Le réglage d'export PNG avec transparence est introuvable dans ce Premiere."; }
_1ir = decLa(_1ik, _1it, _1it + _1ij.nb * _1iv); for (_1ip = 0; _1ip < _1ir.length; _1ip++) if (!rtOff(_1ir[_1ip])) { _1ir[_1ip].disabled = true; _1in.push(_1ir[_1ip]); }
if (_1ij.alpha) for (_1iq = 0; _1iq < _1il.numTracks; _1iq++) if (_1iq !== _1ij.p && !_1il[_1iq].isMuted()) { _1im.push(_1iq); _1il[_1iq].setMute(1); }
for (_1ip = 0; _1ip < _1ij.nb; _1ip++) _1io.push(_1ij.f + (_1ij.de + _1ip)); if (!rtSuite(_1ik, _1it, _1ij.nb, _1io, "png", false, _1is)) _1iu = "ERR:Premiere n'a pas donné les images.";
} catch (_1iw) { _1iu = "ERR:" + _1iw.toString() + " (ligne " + _1iw.line + ")"; }
for (_1ip = 0; _1ip < _1im.length; _1ip++) try { _1il[_1im[_1ip]].setMute(0); } catch (_1ix) {}
for (_1ip = 0; _1ip < _1in.length; _1ip++) try { _1in[_1ip].disabled = false; } catch (_1iy) {}
return _1iu;
}
function decSur(_1iz, _1j0) { var _1j1 = Number(_1iz.timebase), _1j2, _1j3, _1j4, _1j5; for (_1j2 = _1iz.videoTracks.numTracks - 1; _1j2 >= 0; _1j2--) { if (_1iz.videoTracks[_1j2].isMuted()) continue; _1j5 = _1iz.videoTracks[_1j2].clips; for (_1j3 = 0; _1j3 < _1j5.numItems; _1j3++) { _1j4 = _1j5[_1j3]; if (Number(_1j4.start.ticks) > _1j0 + _1j1 / 2 || Number(_1j4.end.ticks) <= _1j0 + _1j1 / 2 || _1j4.name.indexOf(DEC_NOM) === 0 || !coFilme(_1j4)) continue; return { c: _1j4, p: _1j2 }; } } return null; }
function decCoupe() {
try {
var _1j6 = app.project.activeSequence, _1j7, _1j8, _1j9, _1ja, _1jb, _1jc, _1jd = [], _1je, _1jf, _1jg = "", _1jh = 0; if (!_1j6) return rtJson({ err: "Ouvre une séquence d'abord." }); _1j7 = Number(_1j6.timebase); _1j8 = Math.floor(Number(_1j6.getPlayerPosition().ticks) / _1j7 + .01) * _1j7;
for (_1j9 = 0; _1j9 < _1j6.videoTracks.numTracks; _1j9++) { _1jb = _1j6.videoTracks[_1j9].clips; for (_1ja = 0; _1ja < _1jb.numItems; _1ja++) { _1jc = Number(_1jb[_1ja].start.ticks); if (Math.abs(_1jc - _1j8) < 12.5 * _1j7 && _1jb[_1ja].name.indexOf(DEC_NOM) !== 0) _1jd.push(_1jc); } } _1jd.sort(function (_1ji, _1jj) { return Math.abs(_1ji - _1j8) - Math.abs(_1jj - _1j8); });
for (_1ja = 0; _1ja < _1jd.length; _1ja++) { _1je = decSur(_1j6, _1jd[_1ja] - _1j7); _1jf = decSur(_1j6, _1jd[_1ja]); if (_1je && _1jf && Math.abs(Number(_1je.c.end.ticks) - _1jd[_1ja]) < _1j7 / 2 && Math.abs(Number(_1jf.c.start.ticks) - _1jd[_1ja]) < _1j7 / 2) break; }
if (_1ja >= _1jd.length) return rtJson({ err: "Mets la tête de lecture sur la coupe entre tes deux plans découpés (les deux copies découpées doivent se toucher)." });
try { _1jg = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1jk) {} try { _1jh = Number(_1j6.getSettings().workingColorSpace.transferCharacteristic); } catch (_1jl) {}
return rtJson({ id: _1j6.sequenceID, w: Number(_1j6.frameSizeHorizontal), h: Number(_1j6.frameSizeVertical), im: _1j7, fps: RT_TICKS / _1j7, k: String(_1jd[_1ja]), p: _1je.p, s: String(_1je.c.start.ticks), nom: _1je.c.name, p2: _1jf.p, s2: String(_1jf.c.start.ticks), nom2: _1jf.c.name, av: Math.round((_1jd[_1ja] - Number(_1je.c.start.ticks)) / _1j7), ap: Math.round((Number(_1jf.c.end.ticks) - _1jd[_1ja]) / _1j7), dossier: _1jg, hdr: _1jh === 16 || _1jh === 18 });
} catch (_1jm) { return rtJson({ err: _1jm.toString() + " (ligne " + _1jm.line + ")" }); }
}
function decFondInfo() {
try {
var _1jn = app.project.activeSequence, _1jo, _1jp = 0; if (!_1jn) return rtJson({ err: "Ouvre une séquence d'abord." }); _1jo = decSource(_1jn); if (!_1jo) return rtJson({ err: "Mets la tête de lecture sur le plan qui servira de décor." });
try { _1jp = Number(_1jn.getSettings().workingColorSpace.transferCharacteristic); } catch (_1jq) {}
return rtJson({ id: _1jn.sequenceID, x: String(_1jo.x), s: String(_1jo.c.start.ticks), nom: _1jo.c.name, fps: RT_TICKS / _1jo.im, w: Number(_1jn.frameSizeHorizontal), h: Number(_1jn.frameSizeVertical), reste: Math.round((Number(_1jo.c.end.ticks) - _1jo.x) / _1jo.im), hdr: _1jp === 16 || _1jp === 18 });
} catch (_1jr) { return rtJson({ err: _1jr.toString() + " (ligne " + _1jr.line + ")" }); }
}
function decFondPrend(_1js) {
var _1jt = [], _1ju, _1jv, _1jw = [], _1jx = "OK", _1jy, _1jz, _1k0;
try {
_1jy = app.project.activeSequence; if (!_1jy || _1jy.sequenceID !== _1js.id) return "ERR:La séquence a changé, recommence."; _1k0 = Number(_1jy.timebase); _1jz = Number(_1js.x) + _1js.de * _1k0;
_1jv = decLa(_1jy, _1jz, _1jz + _1js.nb * _1k0); for (_1ju = 0; _1ju < _1jv.length; _1ju++) if (!rtOff(_1jv[_1ju])) { _1jv[_1ju].disabled = true; _1jt.push(_1jv[_1ju]); }
for (_1ju = 0; _1ju < _1js.nb; _1ju++) _1jw.push(_1js.f + (_1js.de + _1ju)); if (!rtSuite(_1jy, _1jz, _1js.nb, _1jw, "jpg")) _1jx = "ERR:Premiere n'a pas donné les images de ce plan.";
} catch (_1k1) { _1jx = "ERR:" + _1k1.toString() + " (ligne " + _1k1.line + ")"; }
for (_1ju = 0; _1ju < _1jt.length; _1ju++) try { _1jt[_1ju].disabled = false; } catch (_1k2) {}
return _1jx;
}
function decRevient(_1k3, _1k4) { try { if (!app.project.activeSequence || app.project.activeSequence.sequenceID !== _1k3) app.project.openSequence(_1k3); var _1k5 = app.project.activeSequence; if (!_1k5 || _1k5.sequenceID !== _1k3) return "ERR:Rouvre la séquence du plan découpé."; _1k5.setPlayerPosition(String(_1k4)); return "OK"; } catch (_1k6) { return "ERR:" + _1k6.toString(); } }
function decPose(_1k7) {
var _1k8 = null;
try {
var _1k9 = app.project.activeSequence, _1ka, _1kb, _1kc, _1kd, _1ke, _1kf, _1kg, _1kh; if (!_1k9 || _1k9.sequenceID !== _1k7.id) return "ERR:La séquence a changé."; _1ka = Number(_1k9.timebase); _1kb = Number(_1k7.x); _1kc = _1kb + _1k7.n * _1ka;
_1kg = poItem(_1k7.f, true, RT_TICKS / _1ka); if (!_1kg) return "ERR:Images introuvables."; try { _1kg.setOverrideColorSpace(_1k9.getSettings().workingColorSpace); } catch (_1ki) {}
_1kh = decLa(_1k9, _1kb, _1kc); for (_1kd = 0; _1kd < _1kh.length; _1kd++) _1kh[_1kd].remove(false, false); _1kf = d3Pistes(_1k9, _1kb, _1kc, 1); if (!_1kf) return "ERR:Ajoute une piste vidéo libre au-dessus."; _1ke = _1k9.videoTracks[_1kf[0]];
_1kg.setInPoint(0, 4); _1kg.setOutPoint((_1k7.n - .25) * _1ka / RT_TICKS, 4); _1ke.overwriteClip(_1kg, rtT(_1kb)); for (_1kd = 0; _1kd < _1ke.clips.numItems; _1kd++) if (Math.abs(Number(_1ke.clips[_1kd].start.ticks) - _1kb) < _1ka / 2) _1k8 = _1ke.clips[_1kd]; if (!_1k8) return "ERR:Effet non posé.";
_1k8.end = rtT(_1kc); if (Math.abs(Number(_1k8.end.ticks) - _1kc) > _1ka / 2) { _1k8.remove(false, false); return "ERR:Longueur refusée par Premiere."; } _1k8.name = DEC_NOM + _1k7.nom; return "OK:" + _1kf[0];
} catch (_1kj) { try { if (_1k8) _1k8.remove(false, false); } catch (_1kk) {} return "ERR:" + _1kj.toString() + " (ligne " + _1kj.line + ")"; }
}
function decEnleve() { try { var _1kl = app.project.activeSequence, _1km, _1kn, _1ko, _1kp; if (!_1kl) return "ERR:Ouvre une séquence d'abord."; _1kn = Number(_1kl.timebase); _1km = Number(_1kl.getPlayerPosition().ticks); _1ko = decLa(_1kl, _1km, _1km + _1kn); for (_1kp = 0; _1kp < _1ko.length; _1kp++) _1ko[_1kp].remove(false, true); return "OK:" + _1ko.length; } catch (_1kq) { return "ERR:" + _1kq.toString(); } }
function mirInfo() {
try {
var _1kr = [], _1ks = ""; try { _1ks = new File(rtChemin(app.project.path)).parent.fsName; } catch (_1ku) {}
function _1kt(_1kv) { for (var _1kw = 0; _1kw < _1kv.children.numItems; _1kw++) { var _1kx = _1kv.children[_1kw]; if (_1kx.type === 2) _1kt(_1kx); else if (_1kx.type === 1) try { var _1ky = _1kx.getMediaPath(); if (_1ky && _1kr.length < 5000) _1kr.push(rtChemin(_1ky)); } catch (_1kz) {} } }
_1kt(app.project.rootItem); return rtJson({ dossier: _1ks, medias: _1kr });
} catch (_1l0) { return rtJson({ err: _1l0.toString() }); }
}
function mirImporte(_1l1) {
try {
var _1l2 = app.project.rootItem, _1l3 = null, _1l4, _1l5 = {}, _1l6 = null, _1l7 = app.project.sequences, _1l8 = 0; for (_1l4 = 0; _1l4 < _1l7.numSequences; _1l4++) _1l5[_1l7[_1l4].sequenceID] = 1;
for (_1l4 = 0; _1l4 < _1l2.children.numItems; _1l4++) if (_1l2.children[_1l4].name === "MIROIR" && _1l2.children[_1l4].type === 2) _1l3 = _1l2.children[_1l4]; if (!_1l3) _1l3 = _1l2.createBin("MIROIR");
app.project.importFiles([new File(_1l1).fsName], true, _1l3, false); _1l7 = app.project.sequences; for (_1l4 = 0; _1l4 < _1l7.numSequences; _1l4++) if (!_1l5[_1l7[_1l4].sequenceID]) _1l6 = _1l7[_1l4];
if (!_1l6) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_1l6.sequenceID); var _1l9 = 0, _1la, _1lb;
for (_1la = 0; _1la < _1l6.videoTracks.numTracks; _1la++) for (_1lb = 0; _1lb < _1l6.videoTracks[_1la].clips.numItems; _1lb++) { _1l9++; try { if (_1l6.videoTracks[_1la].clips[_1lb].projectItem.isOffline()) _1l8++; } catch (_1lc) {} }
return "OK:" + _1l9 + "/" + _1l8 + "/" + _1l6.name;
} catch (_1ld) { return "ERR:" + _1ld.toString() + " (ligne " + _1ld.line + ")"; }
}
function mirDuree(_1le) { var _1lf; try { _1lf = /"Column\.Intrinsic\.MediaDuration"[^}]*?"ColumnValue":"(\d+)"/.exec(String(_1le.getProjectColumnsMetadata())); } catch (_1lg) {} return _1lf ? Number(_1lf[1]) / RT_TICKS : 0; }
function mirFilm(_1lh) { return /\.(mp4|mov|m4v|mxf|mts|m2ts|avi|braw|r3d|webm|mpg|mpeg|3gp|insv)$/i.test(_1lh); }
function mirSequence(_1li) {
try {
var _1lj = app.project.activeSequence, _1lk = [], _1ll = [], _1lm = [], _1ln = [], _1lo = { effets: 0, textes: 0, images: 0, sequences: 0, absents: 0, inverses: 0 }, _1lp = {}, _1lq = {}, _1lr = {}, _1ls, _1lt, _1lu, _1lv, _1lw, _1lx = [], _1ly = 0; if (!_1lj) return "ERR:Ouvre d'abord une séquence.";
function _1lz(_1m1, _1m2) {
var _1m3 = rtChemin(_1m2).toLowerCase(), _1m4, _1m5, _1m6 = 1; if (_1lq[_1m3] !== undefined) return _1lq[_1m3]; _1m4 = rtChemin(_1m2).replace(/\\/g, "/").split("/"); _1m5 = _1m4[_1m4.length - 1].replace(/\.[^.]*$/, "").replace(/[\/\\:*?"<>|#%&]/g, "_"); _1lv = _1m5; while (_1lr[_1lv.toLowerCase()]) _1lv = _1m5 + " (" + (++_1m6) + ")"; _1lr[_1lv.toLowerCase()] = 1;
_1ll.push({ nom: _1lv, chemin: rtChemin(_1m2), id: String(_1m1.nodeId), duree: mirDuree(_1m1), dossier: _1m4.length > 1 ? _1m4[_1m4.length - 2] : "" }); return _1lq[_1m3] = _1ll.length - 1;
}
for (_1ls = 0; _1ls < _1lj.videoTracks.numTracks; _1ls++) for (_1lt = 0; _1lt < _1lj.videoTracks[_1ls].clips.numItems; _1lt++) {
_1lu = _1lj.videoTracks[_1ls].clips[_1lt]; if (lumEst(_1lu) || poEst(_1lu) || d3Est(_1lu) || rtEstRed(_1lu) || rtAdj(_1lu)) { _1lo.effets++; continue; } try { if (_1lu.projectItem && _1lu.projectItem.isSequence()) { _1lo.sequences++; continue; } } catch (_1m7) {}
_1lw = expMedia(_1lu); if (!_1lw) { if (expTexte(_1lu)) _1lo.textes++; else _1lo.images++; continue; } if (!mirFilm(_1lw)) { _1lo.images++; continue; } try { if (_1lu.projectItem.isOffline()) { _1lo.absents++; continue; } } catch (_1m8) {}
var _1m0 = 1; try { _1m0 = Math.abs(Number(_1lu.getSpeed())) || 1; if (_1lu.isSpeedReversed()) _1lo.inverses++; } catch (_1m9) {}
_1lm.push({ m: _1lz(_1lu.projectItem, _1lw), p: _1ls + 1, d: _1lu.start.seconds, f: _1lu.end.seconds, e: _1lu.inPoint.seconds * _1m0, v: Math.round(_1m0 * 10000) / 100, x: rtOff(_1lu) || _1lj.videoTracks[_1ls].isMuted() ? 1 : 0 });
}
if (_1li) (function _1ma(_1mb) { for (var _1mc = 0; _1mc < _1mb.children.numItems; _1mc++) { var _1md = _1mb.children[_1mc], _1me; if (_1md.type === 2) { _1ma(_1md); continue; } if (_1md.type !== 1) continue; try { if (_1md.isSequence() || _1md.isOffline()) continue; _1me = _1md.getMediaPath(); if (_1me && mirFilm(_1me) && !/[\/\\](OVERLAYS RED|POUSSIERE RED|PROXIES|PROXY|OBJETS 3D RED)[\/\\]/i.test(_1me) && !/^RED /.test(_1mb.name) && _1ll.length < 400) _1lz(_1md, _1me); } catch (_1mf) {} } })(app.project.rootItem);
for (_1ls = 0; _1ls < _1lj.audioTracks.numTracks; _1ls++) if (!_1lj.audioTracks[_1ls].isMuted()) for (_1lt = 0; _1lt < _1lj.audioTracks[_1ls].clips.numItems; _1lt++) { _1lu = _1lj.audioTracks[_1ls].clips[_1lt]; if (rtOff(_1lu)) continue; _1lw = expMedia(_1lu); if (_1lw && !mirFilm(_1lw) && _1lu.start.seconds < .001 && _1lu.inPoint.seconds < .001) { _1lw = rtChemin(_1lw); for (_1lv = 0; _1lv < _1lx.length; _1lv++) if (_1lx[_1lv] === _1lw) break; if (_1lv === _1lx.length) _1lx.push(_1lw); } else _1ly++; }
try { _1lw = _1lj.markers.getFirstMarker(); while (_1lw && _1ln.length < 3000) { _1ln.push([_1lw.start.seconds, _1lw.name]); _1lw = _1lj.markers.getNextMarker(_1lw); } } catch (_1mg) {}
return rtJson({ id: _1lj.sequenceID, projet: String(app.project.name).replace(/\.prproj$/i, ""), nom: _1lj.name, w: Number(_1lj.frameSizeHorizontal), h: Number(_1lj.frameSizeVertical), fps: RT_TICKS / Number(_1lj.timebase), fin: Number(_1lj.end) / RT_TICKS, M: _1ll, C: _1lm, K: _1ln, X: _1lo, musique: _1lx.length === 1 && !_1ly ? _1lx[0] : "" });
} catch (_1mh) { return "ERR:" + _1mh.toString() + " (ligne " + _1mh.line + ")"; }
}
function mirPresets(_1mi) {
var _1mj = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1mk = [_1mj + "/MediaIO", _1mj + "/Contents/MediaIO", _1mj.replace(/\/[^\/]*$/, "") + "/MediaIO", _1mj.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1ml, _1mm, _1mn; for (_1mm = 0; _1mm < _1mi.length; _1mm++) for (_1ml = 0; _1ml < _1mk.length; _1ml++) { _1mn = new File(_1mk[_1ml] + "/systempresets/" + _1mi[_1mm]); if (_1mn.exists) return _1mn; } return null;
}
function mirSon(_1mo, _1mp) {
var _1mq = app.project.activeSequence, _1mr = mirPresets(["3F3F3F3F_57415645/Waveform Audio 48kHz 16-bit.epr"]), _1ms, _1mt; if (!_1mq || _1mq.sequenceID !== _1mo) return "ERR:La séquence a changé, recommence."; if (!_1mr) return "ERR:Réglage du son introuvable dans ce Premiere.";
try { _1mt = new File(_1mp); _1ms = _1mq.exportAsMediaDirect(_1mt.fsName, _1mr.fsName, 0); _1mt = new File(_1mt.fsName); return _1mt.exists && _1mt.length > 1000 ? "OK:" + _1mt.length : "ERR:Le son n'est pas sorti (" + _1ms + ")."; } catch (_1mu) { return "ERR:" + _1mu.toString(); }
}
function mirTailles(_1mv) { var _1mw = [], _1mx, _1my; for (_1mx = 0; _1mx < _1mv.length; _1mx++) { _1my = new File(_1mv[_1mx]); _1mw.push(_1my.exists ? _1my.length : 0); } return rtJson(_1mw); }
function mirRange(_1mz, _1n0) { try { var _1n1 = new File(_1mz), _1n2 = new File(_1n0), _1n3 = _1n1.length; if (_1n2.exists) _1n2.remove(); if (!_1n1.copy(_1n2.fsName)) return "ERR:Copie vers ECHANGE-RED impossible : " + _1n1.error; _1n2 = new File(_1n2.fsName); if (_1n2.length !== _1n3) return "ERR:Copie incomplète : disque plein ?"; _1n1.remove(); return "OK"; } catch (_1n4) { return "ERR:" + _1n4.toString(); } }
function mirCopie(_1n5, _1n6, _1n7) {
var _1n8 = app.project.activeSequence, _1n9 = null, _1na = null, _1nb, _1nc = {}, _1nd = app.project.sequences, _1ne = "ERR:Copie impossible.", _1nf, _1ng, _1nh, _1ni, _1nj, _1nk, _1nl, _1nm, _1nn, _1no = false; if (!_1n8 || _1n8.sequenceID !== _1n5) return "ERR:La séquence a changé, recommence.";
(function _1nq(_1nr) { for (var _1ns = 0; _1ns < _1nr.children.numItems && !_1n9; _1ns++) { var _1nt = _1nr.children[_1ns]; if (_1nt.type === 2) _1nq(_1nt); else if (String(_1nt.nodeId) === _1n6) _1n9 = _1nt; } })(app.project.rootItem); if (!_1n9) return "ERR:Rush introuvable dans le projet.";
try {
_1nm = _1n9.getInPoint(); _1nn = _1n9.getOutPoint(); _1ni = mirDuree(_1n9); if (_1ni && (_1nm.seconds > .001 || _1nn.seconds < _1ni - .05)) { _1no = true; _1n9.clearInPoint(); _1n9.clearOutPoint(); }
for (_1nb = 0; _1nb < _1nd.numSequences; _1nb++) _1nc[_1nd[_1nb].sequenceID] = 1; app.project.createNewSequenceFromClips("RED_TMP", [_1n9], app.project.rootItem); _1nd = app.project.sequences; for (_1nb = 0; _1nb < _1nd.numSequences; _1nb++) if (!_1nc[_1nd[_1nb].sequenceID]) _1na = _1nd[_1nb]; if (!_1na) throw new Error("séquence provisoire non créée");
_1nk = Number(_1na.frameSizeHorizontal); _1nl = Number(_1na.frameSizeVertical); _1nj = Math.min(1, 432 / Math.min(_1nk, _1nl)); _1ng = mirPresets(["4E49434B_48323634/High Quality 720 HD.epr", "4E49434B_48323634/YouTube 720p HD.epr", "4E49434B_48323634/Vimeo 720p HD.epr"]); if (!_1ng) throw new Error("réglage de base introuvable dans ce Premiere");
_1ng.encoding = "UTF-8"; _1ng.open("r"); _1nh = _1ng.read(); _1ng.close();
function _1np(_1nu, _1nv) { var _1nw = _1nh.indexOf(">" + _1nu + "<"), _1nx = _1nh.lastIndexOf("<ExporterParam ", _1nw), _1ny = _1nh.indexOf("</ExporterParam>", _1nw), _1nz = _1nw < 0 ? -1 : _1nh.indexOf("<ParamValue>", _1nx); if (_1nz < 0 || _1nz > _1ny) throw new Error("réglage " + _1nu); _1nh = _1nh.substring(0, _1nz + 12) + _1nv + _1nh.substring(_1nh.indexOf("</ParamValue>", _1nz)); }
_1np("ADBEVideoWidth", Math.round(_1nk * _1nj / 2) * 2); _1np("ADBEVideoHeight", Math.round(_1nl * _1nj / 2) * 2); _1np("ADBEVideoFPS", String(_1na.timebase)); _1np("ADBEVideoTargetBitrate", "2."); try { _1np("ADBEVideoMaxBitrate", "3."); } catch (_1o0) {}
_1ni = new File(Folder.temp.fsName + "/red-miroir-copie.epr"); _1ni.encoding = "UTF-8"; _1ni.open("w"); _1ni.write(_1nh); _1ni.close(); _1nf = new File(_1n7); if (_1nf.exists) _1nf.remove();
_1ne = _1na.exportAsMediaDirect(_1nf.fsName, _1ni.fsName, 0); _1nf = new File(_1nf.fsName); _1ne = _1nf.exists && _1nf.length > 1000 ? "OK:" + rtJson({ o: _1nf.length, w: _1nk, h: _1nl, fps: RT_TICKS / Number(_1na.timebase), son: _1na.audioTracks.numTracks && _1na.audioTracks[0].clips.numItems ? 1 : 0 }) : "ERR:Export refusé par Premiere (" + _1ne + ").";
} catch (_1o1) { _1ne = "ERR:" + _1o1.toString() + " (ligne " + _1o1.line + ")"; }
try { if (_1na) app.project.deleteSequence(_1na); } catch (_1o2) {} try { if (_1no) { _1n9.setInPoint(_1nm.seconds, 4); _1n9.setOutPoint(_1nn.seconds, 4); } } catch (_1o3) {} try { app.project.openSequence(_1n5); } catch (_1o4) {}
return _1ne;
}
var SIL_NOM = "SILHOUETTE · ";
function silChoisi(_1o5) {
var _1o6 = Number(_1o5.getPlayerPosition().ticks), _1o7, _1o8, _1o9, _1oa = [], _1ob = []; for (_1o7 = 0; _1o7 < _1o5.videoTracks.numTracks; _1o7++) for (_1o8 = 0; _1o8 < _1o5.videoTracks[_1o7].clips.numItems; _1o8++) { _1o9 = _1o5.videoTracks[_1o7].clips[_1o8]; if (Number(_1o9.start.ticks) > _1o6 || Number(_1o9.end.ticks) <= _1o6 || !coFilme(_1o9)) continue; _1oa.push({ c: _1o9, p: _1o7 }); if (_1o9.isSelected()) _1ob.push({ c: _1o9, p: _1o7 }); }
if (_1ob.length === 1 && _1ob[0].p > 0) return _1ob[0]; return _1oa.length > 1 ? _1oa[_1oa.length - 1] : null;
}
function silLa(_1oc, _1od) { var _1oe = rtParNom(_1oc, [SIL_NOM]), _1of, _1og = []; for (_1of = 0; _1of < _1oe.length; _1of++) if (Number(_1oe[_1of].c.start.ticks) <= _1od && Number(_1oe[_1of].c.end.ticks) > _1od) _1og.push(_1oe[_1of].c); return _1og; }
function silEnleve() { try { var _1oh = app.project.activeSequence, _1oi, _1oj; if (!_1oh) return "ERR:Ouvre une séquence d'abord."; _1oi = silLa(_1oh, Number(_1oh.getPlayerPosition().ticks)); for (_1oj = _1oi.length - 1; _1oj >= 0; _1oj--) _1oi[_1oj].remove(false, false); return "OK:" + _1oi.length; } catch (_1ok) { return "ERR:" + _1ok.toString(); } }
function silDecoupe(_1ol, _1om) {
var _1on = "", _1oo, _1op = app.project.rootItem, _1oq = null, _1or, _1os, _1ot = [], _1ou = [], _1ov = Number(_1ol.getInPoint()), _1ow = Number(_1ol.getOutPoint()), _1ox; try { _1on = String(_1om.c.nodeId); } catch (_1oy) {}
_1oo = "RED DECOUPE " + _1on + " " + Math.round(_1om.c.start.seconds * 100) + "-" + Math.round(_1om.c.end.seconds * 100);
for (_1or = 0; _1or < _1op.children.numItems; _1or++) if (_1op.children[_1or].name === "RED SILHOUETTES" && _1op.children[_1or].type === 2) _1oq = _1op.children[_1or]; if (!_1oq) _1oq = _1op.createBin("RED SILHOUETTES");
try {
for (_1os = 0; _1os < _1ol.videoTracks.numTracks; _1os++) { _1ot.push(_1ol.videoTracks[_1os].isTargeted()); _1ol.videoTracks[_1os].setTargeted(_1os === _1om.p, true); } for (_1os = 0; _1os < _1ol.audioTracks.numTracks; _1os++) { _1ou.push(_1ol.audioTracks[_1os].isTargeted()); _1ol.audioTracks[_1os].setTargeted(false, true); }
_1ol.setInPoint(rtPile(_1om.c.start.seconds)); _1ol.setOutPoint(rtPile(_1om.c.end.seconds)); _1ox = _1ol.createSubsequence(false);
} finally {
for (_1os = 0; _1os < _1ot.length; _1os++) _1ol.videoTracks[_1os].setTargeted(_1ot[_1os], true); for (_1os = 0; _1os < _1ou.length; _1os++) _1ol.audioTracks[_1os].setTargeted(_1ou[_1os], true); _1ol.setInPoint(_1ov > 0 ? rtPile(_1ov) : _1ov); _1ol.setOutPoint(_1ow > 0 ? rtPile(_1ow) : _1ow);
}
if (_1ox) for (_1os = 0; _1os < _1ox.videoTracks.numTracks; _1os++) if (_1ox.videoTracks[_1os].clips.numItems && _1ox.videoTracks[_1os].isMuted()) _1ox.videoTracks[_1os].setMute(0);
if (!_1ox || !_1ox.projectItem) throw new Error("Premiere n'a pas pu isoler le plan découpé"); _1ox.name = _1oo; try { _1ox.projectItem.moveBin(_1oq); } catch (_1oz) {} return _1ox.projectItem;
}
function silPistes(_1p0, _1p1, _1p2, _1p3) {
var _1p4 = Number(_1p0.timebase), _1p5, _1p6, _1p7, _1p8 = _1p0.videoTracks.numTracks > _1p1 + 3, _1p9 = _1p0.videoTracks.numTracks;
for (_1p5 = _1p1 + 1; _1p8 && _1p5 <= _1p1 + 3; _1p5++) { if (_1p0.videoTracks[_1p5].isLocked() || _1p0.videoTracks[_1p5].isMuted()) _1p8 = false; _1p7 = _1p0.videoTracks[_1p5].clips; for (_1p6 = 0; _1p8 && _1p6 < _1p7.numItems; _1p6++) if (Number(_1p7[_1p6].start.ticks) < _1p3 - _1p4 / 2 && Number(_1p7[_1p6].end.ticks) > _1p2 + _1p4 / 2) _1p8 = false; }
if (!_1p8) { app.enableQE(); qe.project.getActiveSequence().addTracks(3, _1p1 + 1, 0); if (_1p0.videoTracks.numTracks !== _1p9 + 3) return null; for (_1p5 = _1p1 + 1; _1p5 <= _1p1 + 3; _1p5++) if (_1p0.videoTracks[_1p5].clips.numItems) return null; }
return [_1p1 + 1, _1p1 + 2, _1p1 + 3];
}
function silSons(_1pa, _1pb, _1pc) {
var _1pd, _1pe, _1pf; for (_1pd = 0; _1pd < _1pc.length; _1pd++) _1pb.getAudioTrackAt(_1pd).setLock(_1pc[_1pd]);
for (_1pd = _1pa.audioTracks.numTracks - 1; _1pd >= _1pc.length; _1pd--) { _1pf = _1pa.audioTracks[_1pd].clips; for (_1pe = _1pf.numItems - 1; _1pe >= 0; _1pe--) if (_1pf[_1pe].name.indexOf("RED DECOUPE") === 0 || _1pf[_1pe].name.indexOf(SIL_NOM) === 0) _1pf[_1pe].remove(false, false); if (!_1pf.numItems) _1pb.removeAudioTrack(_1pd); }
}
function silPose(_1pg) {
var _1ph = [], _1pi = app.project.activeSequence, _1pj, _1pk, _1pl, _1pm, _1pn, _1po, _1pp, _1pq, _1pr, _1ps, _1pt, _1pu, _1pv, _1pw = [], _1px, _1py = 0;
try {
if (!_1pi || _1pi.sequenceID !== _1pg.id) return "ERR:La séquence a changé."; _1pj = Number(_1pi.timebase); _1pk = Number(_1pi.getPlayerPosition().ticks); _1pk = Math.round(_1pk / _1pj) * _1pj; _1pl = silChoisi(_1pi); if (!_1pl) return "ERR:plan";
if (!coEffet(["Teinte", "Tint"]) || !coEffet(["Flou accéléré", "Fast Blur"])) return "ERR:Effet Teinte ou Flou accéléré absent de ce Premiere.";
_1pt = _1pk; _1pu = Math.min(_1pt + _1pg.n * _1pj, Number(_1pl.c.end.ticks)); _1ps = Math.round((_1pu - _1pt) / _1pj); if (_1ps < 3) return "ERR:Trop près de la fin du plan découpé : recule un peu la tête de lecture."; _1pv = (_1pt - Number(_1pl.c.start.ticks)) / RT_TICKS;
_1pn = silLa(_1pi, _1pk); _1pm = silDecoupe(_1pi, _1pl); for (_1pp = _1pn.length - 1; _1pp >= 0; _1pp--) _1pn[_1pp].remove(false, false);
_1po = silPistes(_1pi, _1pl.p, _1pt, _1pu); if (!_1po) throw new Error("Ajoute 3 pistes vidéo juste au-dessus du plan découpé.");
app.enableQE(); _1px = qe.project.getActiveSequence(); for (_1pp = 0; _1pp < _1pi.audioTracks.numTracks; _1pp++) { _1pw.push(_1pi.audioTracks[_1pp].isLocked()); _1px.getAudioTrackAt(_1pp).setLock(true); }
for (_1pq = 0; _1pq < 3; _1pq++) {
_1pm.setInPoint(_1pv + .25 * _1pj / RT_TICKS, 4); _1pm.setOutPoint(_1pv + (_1ps - .25) * _1pj / RT_TICKS, 4); var _1pz = _1pi.videoTracks[_1po[_1pq]]; _1pz.overwriteClip(_1pm, rtT(_1pt)); _1pr = null; for (_1pp = 0; _1pp < _1pz.clips.numItems; _1pp++) if (Math.abs(Number(_1pz.clips[_1pp].start.ticks) - _1pt) < _1pj / 2) _1pr = _1pz.clips[_1pp]; if (!_1pr) throw new Error("Calque non posé."); _1ph.push(_1pr);
_1pr.end = rtT(_1pu); _1pr.name = SIL_NOM + ["lueur", "lumière", "personne"][_1pq]; if (_1pq === 2) continue;
var _1q0 = coPoseFx(_1pr, _1po[_1pq], coEffet(["Teinte", "Tint"])), _1q1 = _1pq ? _1pg.sil : _1pg.halo; if (!_1q0) throw new Error("Teinte non posée."); _1q0.properties[0].setColorValue(255, _1q1[0], _1q1[1], _1q1[2], false); _1q0.properties[1].setColorValue(255, _1q1[0], _1q1[1], _1q1[2], false); _1q0.properties[2].setValue(100, false);
_1q0 = coPoseFx(_1pr, _1po[_1pq], coEffet(["Flou accéléré", "Fast Blur"])); if (!_1q0) throw new Error("Flou non posé."); _1q0.properties[0].setValue((_1pq ? 5 : 95) * _1pg.ech, false); _1q0.properties[2].setValue(false, false);
_1pr.components[0].properties[1].setValue(22, false); var _1q2 = _1pr.components[1].properties[0], _1q3 = _1pr.components[0].properties[0], _1q4, _1q5; _1q2.setTimeVarying(true); _1q3.setTimeVarying(true);
for (_1q5 = 0; _1q5 < _1ps; _1q5++) { _1q4 = new Time(); _1q4.seconds = _1pr.inPoint.seconds + _1q5 * _1pj / RT_TICKS; _1q2.addKey(_1q4); _1q2.setValueAtKey(_1q4, [.5 + _1pg.X[_1q5], .5], false); _1q3.addKey(_1q4); _1q3.setValueAtKey(_1q4, _1pg.O[_1q5], _1pq === 1 && _1q5 === _1ps - 1); }
}
silSons(_1pi, _1px, _1pw);
return "OK:" + (_1po[2] + 1) + "/" + _1ps + "/" + _1pl.c.name;
} catch (_1q6) { for (_1pp = _1ph.length - 1; _1pp >= 0; _1pp--) try { _1ph[_1pp].remove(false, false); } catch (_1q7) {} if (_1px) try { silSons(_1pi, _1px, _1pw); } catch (_1q8) {} return "ERR:" + _1q6.toString() + " (ligne " + _1q6.line + ")"; }
}
function expInfo() {
try {
var _1q9 = app.project.activeSequence, _1qa = "", _1qb, _1qc, _1qd; if (!_1q9) return "ERR:Ouvre d'abord une séquence."; try { _1qd = new File(rtChemin(app.project.path)); if (_1qd.exists) _1qa = _1qd.parent.fsName; } catch (_1qe) {}
_1qb = Number(_1q9.getInPoint()); _1qc = Number(_1q9.getOutPoint()); _1qd = Number(_1q9.end) / RT_TICKS; if (!(_1qb >= 0)) _1qb = 0; if (!(_1qc > _1qb) || _1qc > _1qd) _1qc = _1qd;
return rtJson({ id: _1q9.sequenceID, nom: _1q9.name, w: Number(_1q9.frameSizeHorizontal), h: Number(_1q9.frameSizeVertical), fps: RT_TICKS / Number(_1q9.timebase), fin: _1qd, entree: _1qb, sortie: _1qc, dossier: _1qa });
} catch (_1qf) { return "ERR:" + _1qf.toString() + " (ligne " + _1qf.line + ")"; }
}
function expTexte(_1qg) { var _1qh; try { if (_1qg.getMGTComponent && _1qg.getMGTComponent()) return true; } catch (_1qi) {} for (_1qh = 0; _1qh < _1qg.components.numItems; _1qh++) if (/ADBE (Text|Type|Capsule|Title)/.test(_1qg.components[_1qh].matchName)) return true; return false; }
function expMedia(_1qj) { try { return _1qj.projectItem && _1qj.projectItem.getMediaPath() || ""; } catch (_1qk) { return ""; } }
function expControle(_1ql, _1qm) {
try {
var _1qn = app.project.activeSequence, _1qo, _1qp, _1qq, _1qr = [], _1qs = [], _1qt = [], _1qu, _1qv, _1qw, _1qx, _1qy, _1qz, _1r0, _1r1, _1r2 = 0, _1r3; if (!_1qn) return "ERR:Ouvre d'abord une séquence."; _1qo = Number(_1qn.timebase); _1qp = Math.round(_1ql * RT_TICKS); _1qq = Math.round(_1qm * RT_TICKS);
for (_1qu = 0; _1qu < _1qn.videoTracks.numTracks; _1qu++) {
_1r1 = _1qn.videoTracks[_1qu]; if (_1r1.isMuted()) { for (_1qv = 0, _1r3 = 0; _1qv < _1r1.clips.numItems; _1qv++) if (Number(_1r1.clips[_1qv].end.ticks) > _1qp && Number(_1r1.clips[_1qv].start.ticks) < _1qq) _1r3++; if (_1r3) _1qr.push(["piste", String(_1qp), _1r3, "V" + (_1qu + 1)]); continue; }
for (_1qv = 0; _1qv < _1r1.clips.numItems; _1qv++) {
_1qw = _1r1.clips[_1qv]; _1qx = Number(_1qw.start.ticks); _1qy = Number(_1qw.end.ticks); if (_1qy <= _1qp || _1qx >= _1qq) continue; _1r0 = Math.max(_1qx, _1qp);
if (rtOff(_1qw)) { _1qr.push(["eteint", String(_1r0), Math.round((_1qy - _1qx) / _1qo), _1qw.name]); continue; }
if (rtAdj(_1qw)) continue; _1qz = expMedia(_1qw); if (_1qz) try { if (_1qw.projectItem.isOffline()) _1qr.push(["absent", String(_1r0), Math.round((_1qy - _1qx) / _1qo), _1qw.name]); } catch (_1r5) {}
if (lumEst(_1qw) || poEst(_1qw) || d3Est(_1qw)) continue; if (!_1qz && expTexte(_1qw)) { _1qt.push([_1qx, _1qy, _1qw.name]); continue; }
_1qs.push([_1qx, _1qy]); if (_1qy - _1qx < _1qo * 2.5) _1qr.push(["court", String(_1r0), Math.round((_1qy - _1qx) / _1qo), _1qw.name]);
}
}
for (_1qu = 0; _1qu < _1qn.audioTracks.numTracks; _1qu++) { if (_1qn.audioTracks[_1qu].isMuted()) continue; for (_1qv = 0; _1qv < _1qn.audioTracks[_1qu].clips.numItems; _1qv++) { _1qw = _1qn.audioTracks[_1qu].clips[_1qv]; if (rtOff(_1qw)) continue; _1qx = Number(_1qw.start.ticks); _1qy = Number(_1qw.end.ticks); if (_1qy <= _1qp || _1qx >= _1qq) continue; _1r2 = Math.max(_1r2, _1qy); _1qz = expMedia(_1qw); if (_1qz) try { if (_1qw.projectItem.isOffline()) _1qr.push(["absent", String(Math.max(_1qx, _1qp)), Math.round((_1qy - _1qx) / _1qo), _1qw.name]); } catch (_1r6) {} } }
function _1r4(_1r7, _1r8) { return _1r7[0] - _1r8[0]; }
_1qs.sort(_1r4); for (_1qv = 0, _1qz = _1qp; _1qv <= _1qs.length; _1qv++) { _1qx = _1qv < _1qs.length ? _1qs[_1qv][0] : _1qq; if (_1qx - _1qz > _1qo * .5) _1qr.push(["vide", String(_1qz), Math.round((_1qx - _1qz) / _1qo), ""]); if (_1qv < _1qs.length) _1qz = Math.max(_1qz, _1qs[_1qv][1]); }
_1qt.sort(_1r4); for (_1qv = 1, _1qw = _1qt[0]; _1qv < _1qt.length; _1qv++) { _1qy = Math.min(_1qw[1], _1qt[_1qv][1]); if (_1qy - _1qt[_1qv][0] > _1qo * .5) _1qr.push(["textes", String(Math.max(_1qt[_1qv][0], _1qp)), Math.round((_1qy - _1qt[_1qv][0]) / _1qo), _1qt[_1qv][2]]); if (_1qt[_1qv][1] > _1qw[1]) _1qw = _1qt[_1qv]; }
if (!_1r2) _1qr.push(["muet", String(_1qp), 0, ""]); else if (_1qq - _1r2 > RT_TICKS) _1qr.push(["finson", String(_1r2), Math.round((_1qq - _1r2) / _1qo), ""]);
_1qr.sort(function (_1r9, _1ra) { return Number(_1r9[1]) - Number(_1ra[1]); }); return rtJson({ id: _1qn.sequenceID, im: _1qo, L: _1qr });
} catch (_1rb) { return "ERR:" + _1rb.toString() + " (ligne " + _1rb.line + ")"; }
}
function expReglage(_1rc, _1rd) {
var _1re = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _1rf = [_1re + "/MediaIO", _1re + "/Contents/MediaIO", _1re.replace(/\/[^\/]*$/, "") + "/MediaIO", _1re.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _1rg = _1rc.master ? ["3F3F3F3F_4D6F6F56/Apple ProRes 422 HQ.epr"] : ["4E49434B_48323634/YouTube 2160p 4K.epr", "4E49434B_48323634/High Quality 2160 4K.epr", "4E49434B_48323634/Vimeo 2160p 4k.epr"], _1rh, _1ri, _1rj = null, _1rk, _1rl;
function _1rm(_1rn, _1ro) { var _1rp = _1rk.indexOf(">" + _1rn + "<"), _1rq = _1rk.lastIndexOf("<ExporterParam ", _1rp), _1rr = _1rk.indexOf("</ExporterParam>", _1rp), _1rs = _1rp < 0 ? -1 : _1rk.indexOf("<ParamValue>", _1rq); if (_1rs < 0 || _1rs > _1rr) throw new Error("réglage " + _1rn); _1rk = _1rk.substring(0, _1rs + 12) + _1ro + _1rk.substring(_1rk.indexOf("</ParamValue>", _1rs)); }
for (_1ri = 0; _1ri < _1rg.length && !_1rj; _1ri++) for (_1rh = 0; _1rh < _1rf.length && !_1rj; _1rh++) { _1rl = new File(_1rf[_1rh] + "/systempresets/" + _1rg[_1ri]); if (_1rl.exists) _1rj = _1rl; }
if (!_1rj) throw new Error("réglage de base introuvable dans ce Premiere");
_1rj.encoding = "UTF-8"; _1rj.open("r"); _1rk = _1rj.read(); _1rj.close(); _1rm("ADBEVideoWidth", _1rc.w); _1rm("ADBEVideoHeight", _1rc.h); _1rm("ADBEVideoFPS", String(_1rd.timebase));
if (!_1rc.master) { _1rm("ADBEVideoBitrateEncoding", 1); _1rm("ADBEVideoTargetBitrate", _1rc.debit + "."); _1rm("ADBEVideoMaxBitrate", Math.round(_1rc.debit * 1.35) + "."); }
_1rk = _1rk.replace("<UseMaximumRenderQuality>false<", "<UseMaximumRenderQuality>true<");
_1rl = new File(Folder.temp.fsName + "/red-export-" + (_1rc.master ? "master" : _1rc.debit) + "-" + _1rc.w + "x" + _1rc.h + ".epr"); _1rl.encoding = "UTF-8"; _1rl.open("w"); _1rl.write(_1rk); _1rl.close(); if (!_1rl.exists || _1rl.length < 1000) throw new Error("réglage non écrit"); return _1rl.fsName;
}
function expFait(_1rt) {
try {
var _1ru = app.project.activeSequence, _1rv, _1rw, _1rx, _1ry = 1, _1rz = _1rt.master ? ".mov" : ".mp4", _1s0; if (!_1ru || _1ru.sequenceID !== _1rt.id) return "ERR:La séquence a changé, recommence.";
_1rw = new Folder(_1rt.dossier); if (!_1rw.exists && !_1rw.create()) return "ERR:Dossier impossible à créer : " + _1rt.dossier; _1rv = expReglage(_1rt, _1ru);
do { _1rx = new File(_1rw.fsName + "/" + _1rt.nom + (_1ry > 1 ? " " + _1ry : "") + _1rz); _1ry++; } while (_1rx.exists);
_1s0 = _1ru.exportAsMediaDirect(_1rx.fsName, _1rv, _1rt.entre ? 1 : 0); _1rx = new File(_1rx.fsName); if (!_1rx.exists || _1rx.length < 1000) return "ERR:Export arrêté ou refusé par Premiere (" + _1s0 + ").";
return "OK:" + _1rx.length + "|" + _1rx.fsName;
} catch (_1s1) { return "ERR:" + _1s1.toString() + " (ligne " + _1s1.line + ")"; }
}
function expOuvre(_1s2) { try { return new Folder(_1s2).execute() ? "OK" : "ERR"; } catch (_1s3) { return "ERR:" + _1s3.toString(); } }
function macInfos() {
try {
var _1s4 = app.project.activeSequence, _1s5 = [], _1s6 = [], _1s7, _1s8, _1s9, _1sa, _1sb, _1sc, _1sd; if (!_1s4) return "ERR:Ouvre d'abord une séquence.";
for (_1sb = 0; _1sb < 2; _1sb++) { _1sa = _1sb ? _1s4.audioTracks : _1s4.videoTracks; for (_1s7 = 0; _1s7 < _1sa.numTracks; _1s7++) for (_1s8 = 0; _1s8 < _1sa[_1s7].clips.numItems; _1s8++) { if (_1s5.length >= 1500) break; _1s9 = _1sa[_1s7].clips[_1s8]; _1s5.push([(_1sb ? "A" : "V") + (_1s7 + 1), _1s9.name, Math.round(_1s9.start.seconds * 1000) / 1000, Math.round(_1s9.end.seconds * 1000) / 1000, Math.round(_1s9.inPoint.seconds * 1000) / 1000]); } }
try { _1sc = _1s4.markers.getFirstMarker(); _1sd = 0; while (_1sc && _1sd++ < 300) { _1s6.push([Math.round(_1sc.start.seconds * 1000) / 1000, _1sc.name, _1sc.comments]); _1sc = _1s4.markers.getNextMarker(_1sc); } } catch (_1se) {}
return rtJson({ projet: app.project.name, sequence: _1s4.name, id: _1s4.sequenceID, l: Number(_1s4.frameSizeHorizontal), h: Number(_1s4.frameSizeVertical), fps: RT_TICKS / Number(_1s4.timebase), tete: _1s4.getPlayerPosition().seconds, fin: Number(_1s4.end) / RT_TICKS, entree: Number(_1s4.getInPoint()), sortie: Number(_1s4.getOutPoint()), plans: _1s5, marqueurs: _1s6 });
} catch (_1sf) { return "ERR:" + _1sf.toString() + " (ligne " + _1sf.line + ")"; }
}
function macImage(_1sg, _1sh) {
var _1si = app.project.activeSequence, _1sj, _1sk = "OK"; if (!_1si) return "ERR:Ouvre d'abord une séquence."; _1sj = _1si.getPlayerPosition().ticks;
try { app.enableQE(); if (_1sg >= 0) _1si.setPlayerPosition(String(Math.round(_1sg * RT_TICKS / Number(_1si.timebase)) * Number(_1si.timebase))); lumPhoto(_1sh, true); } catch (_1sl) { _1sk = "ERR:" + _1sl.toString(); }
if (_1sg >= 0) _1si.setPlayerPosition(_1sj);
return _1sk;
}
function macVideo(_1sm, _1sn, _1so) {
var _1sp = app.project.activeSequence, _1sq = "ERR:Export impossible.", _1sr = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _1ss, _1st, _1su, _1sv = null, _1sw, _1sx, _1sy, _1sz; if (!_1sp) return "ERR:Ouvre d'abord une séquence.";
_1sz = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _1ss = [_1sz + "/MediaIO", _1sz + "/Contents/MediaIO", _1sz.replace(/\/[^\/]*$/, "") + "/MediaIO", _1sz.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_1st = 0; _1st < _1ss.length && !_1sv; _1st++) for (_1su = 0; _1su < _1sr.length && !_1sv; _1su++) { _1sw = new File(_1ss[_1st] + "/systempresets/4E49434B_48323634/" + _1sr[_1su]); if (_1sw.exists) _1sv = _1sw.fsName; }
if (!_1sv) return "ERR:Préréglage d'export introuvable (" + _1sz + ")";
_1sx = Number(_1sp.getInPoint()); _1sy = Number(_1sp.getOutPoint());
try { _1sp.setInPoint(rtPile(_1sm)); _1sp.setOutPoint(rtPile(_1sn)); _1sw = new File(_1so); _1sq = _1sp.exportAsMediaDirect(_1sw.fsName, _1sv, 1); _1sq = _1sw.exists && _1sw.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _1sq; } catch (_1t0) { _1sq = "ERR:" + _1t0.toString(); }
try { _1sp.setInPoint(rtPile(_1sx)); _1sp.setOutPoint(rtPile(_1sy)); } catch (_1t1) {}
return _1sq;
}
