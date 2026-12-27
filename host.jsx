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
function bsCaleSelection(_3w, _3x) {
try {
var _3y = parseFloat(_3w), _3z = app.project.activeSequence, _40, _41, _42, _43, _44, _45, _46, _47 = [], _48 = false;
if (isNaN(_3y)) return "ERR:bad_anchor";
if (!_3z) return "ERR:no_sequence";
var _49 = bsPlanCalage(_3z, _3y);
if (!_49) return "ERR:no_selection";
for (_40 = 0; _40 < _49.G.length; _40++) if (_49.G[_40].marque) _48 = true;
if (!_48) return "ERR:no_marked_selection";
for (_40 = 0; _40 < _49.G.length; _40++) {
_42 = _49.G[_40];
if (_3x && (_42.etat === "ok" || _42.etat === "rogne")) {
var _4a = []; for (_41 = 0; _41 < _42.membres.length; _41++) _4a.push([_42.membres[_41].start.seconds, _42.membres[_41].end.seconds]);
for (_41 = 0; _41 < _42.membres.length; _41++) {
_43 = _42.membres[_41]; _44 = _4a[_41][0]; _45 = _4a[_41][1];
if (_44 + _42.dep >= -_49.im / 2) { if (Math.abs(_43.start.seconds - _44) < _49.im / 2) _43.move(_42.dep); continue; }
_46 = new Time(); _46.seconds = _43.inPoint.seconds - (_44 + _42.dep); _43.inPoint = _46;
if (Math.abs(_43.start.seconds) > _49.im / 2) _43.move(-_43.start.seconds);
_46 = new Time(); _46.seconds = _45 + _42.dep; if (_43.end.seconds > _46.seconds + _49.im / 2) _43.end = _46;
}
}
_47.push(_42.etat + "\t" + (Math.round(_42.dep * 100) / 100) + "\t" + _42.nom);
}
return "OK:" + _47.join("\n");
} catch (_4b) { return "ERR:" + _4b.toString(); }
}
function bsSecToTC(_4c, _4d, _4e) {
var _4f = Math.round(_4c * _4d);
if (_4e) {
var _4g = Math.round(_4d) / 15, _4h = Math.round(_4d) * 60 - _4g, _4i = _4h * 10 + _4g, _4j = Math.floor(_4f / _4i), _4k = _4f % _4i;
_4f += 9 * _4g * _4j + (_4k > _4g ? _4g * Math.floor((_4k - _4g) / _4h) : 0);
}
var _4l = _4f % Math.round(_4d);
var _4m = Math.floor(_4f / Math.round(_4d));
var _4n = _4m % 60;
var _4o = Math.floor(_4m / 60) % 60;
var _4p = Math.floor(_4m / 3600);
function _4q(_4r) { return (_4r < 10 ? "0" : "") + _4r; }
return _4q(_4p) + ":" + _4q(_4o) + ":" + _4q(_4n) + ":" + _4q(_4l);
}
function bsCutMeasures(_4s, _4t) {
try {
var _4u = app.project.activeSequence;
if (!_4u) return "ERR:no_sequence";
if (!_4s) return "ERR:no_times";
app.enableQE();
var _4v = qe.project.getActiveSequence();
if (!_4v) return "ERR:qe_no_sequence";
var _4w = _4u.getSettings();
var _4x = 254016000000 / _4w.videoFrameRate.ticks;
var _4y = _4s.split(",");
var _4z = _4v.numVideoTracks;
var _50 = _4v.numAudioTracks;
var _51 = 0, _52 = [];
for (var _53 = 0; _53 < _4u.videoTracks.numTracks; _53++) {
_52[_53] = [];
for (var _54 = 0; _54 < _4u.videoTracks[_53].clips.numItems; _54++) {
var _55 = _4u.videoTracks[_53].clips[_54];
if (rtEstRed(_55)) _52[_53].push([_55.start.seconds, _55.end.seconds]);
}
}
function _56(_5e, _5f) {
var _5g = _52[_5e] || [];
for (var _5h = 0; _5h < _5g.length; _5h++) if (_5f > _5g[_5h][0] && _5f < _5g[_5h][1]) return true;
return false;
}
for (var _57 = 0; _57 < _4y.length; _57++) {
var _58 = parseFloat(_4y[_57]);
if (isNaN(_58) || _58 < 0) continue;
var _59 = bsSecToTC(_58, _4x, _4u.videoDisplayFormat === 102 || _4u.videoDisplayFormat === 106);
for (var _5a = 0; _5a < _4z; _5a++) {
var _5b = _4v.getVideoTrackAt(_5a);
if (_5b && !_56(_5a, _58)) _5b.razor(_59);
}
if (_4t === "1" || _4t === true) {
for (var _5c = 0; _5c < _50; _5c++) {
var _5d = _4v.getAudioTrackAt(_5c);
if (_5d) _5d.razor(_59);
}
}
_51++;
}
if (_4t === "1" || _4t === true) try { bsRattache(_4u); } catch (_5i) {}
return "OK:" + _51;
} catch (_5j) {
return "ERR:" + _5j.toString();
}
}
function bsDuplicateSequence() {
try {
var _5k = app.project.activeSequence;
if (!_5k) return "ERR:no_sequence";
var _5l = app.project.sequences, _5m = {}, _5n;
for (_5n = 0; _5n < _5l.numSequences; _5n++) _5m[_5l[_5n].sequenceID] = 1;
_5k.clone();
_5l = app.project.sequences;
var _5o = null;
for (_5n = 0; _5n < _5l.numSequences; _5n++) if (!_5m[_5l[_5n].sequenceID]) _5o = _5l[_5n];
if (_5o) {
app.project.openSequence(_5o.sequenceID);
return "OK:" + _5o.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_5p) {
return "ERR:" + _5p.toString();
}
}
function bsCutAtPlayhead(_5q) {
try {
var _5r = app.project.activeSequence;
if (!_5r) return "ERR:no_sequence";
var _5s = _5r.getPlayerPosition();
return bsCutMeasures("" + _5s.seconds, _5q);
} catch (_5t) {
return "ERR:" + _5t.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_5u) {
return "ERR:" + _5u.toString();
}
}
function bsPing() {
try {
var _5v = app.project.activeSequence;
if (!_5v) return "ERR:no_sequence";
return "OK:" + _5v.name;
} catch (_5w) {
return "ERR:" + _5w.toString();
}
}
function bsGapTargetTracks(_5x) {
var _5y = _5x.getSelection();
var _5z = {}, _60 = false;
if (_5y && _5y.length) {
for (var _61 = 0; _61 < _5y.length; _61++) {
if (_5y[_61] && _5y[_61].nodeId != null) { _5z[_5y[_61].nodeId] = true; _60 = true; }
}
}
var _62 = [];
function _63(_64, _65) {
for (var _66 = 0; _66 < _64.numTracks; _66++) {
var _67 = _64[_66];
if (!_60) { _62.push({ track: _67, label: _65 + (_66 + 1) }); continue; }
for (var _68 = 0; _68 < _67.clips.numItems; _68++) {
if (_67.clips[_68] && _5z[_67.clips[_68].nodeId]) { _62.push({ track: _67, label: _65 + (_66 + 1) }); break; }
}
}
}
_63(_5x.videoTracks, "V");
_63(_5x.audioTracks, "A");
return { tracks: _62, hasSel: _60 };
}
function bsGapPlanForTrack(_69) {
var _6a = [];
for (var _6b = 0; _6b < _69.clips.numItems; _6b++) {
var _6c = false; try { _6c = _69.clips[_6b].isAdjustmentLayer(); } catch (_6l) {}
if (_69.clips[_6b].name.indexOf("RED ") === 0) _6c = true;
if (!_6c) _6a.push(_69.clips[_6b]);
}
_6a.sort(function (_6m, _6n) { return _6m.start.seconds - _6n.start.seconds; });
var _6d = [], _6e = 0, _6f = 0, _6g = 0.0005;
if (_6a.length < 2) return { gaps: 0, recovered: 0, plan: _6d };
var _6h = _6a[0].end.seconds;
for (var _6i = 1; _6i < _6a.length; _6i++) {
var _6j = _6a[_6i];
var _6k = _6j.start.seconds - _6h;
if (_6k > _6g) { _6f += _6k; _6e++; }
if (_6f > _6g) _6d.push({ item: _6j, shift: -_6f, d: _6j.start.seconds, f: _6j.end.seconds });
_6h = _6j.end.seconds;
}
return { gaps: _6e, recovered: _6f, plan: _6d };
}
function bsCle(_6o, _6p) { var _6q = ""; try { _6q = _6o.projectItem.nodeId; } catch (_6r) {} return _6q ? _6q + "|" + Math.round(_6o.start.seconds / _6p) + "|" + Math.round(_6o.end.seconds / _6p) : ""; }
function bsCarteSons(_6s) {
var _6t = {}, _6u = Number(_6s.timebase) / 254016000000;
for (var _6v = 0; _6v < _6s.audioTracks.numTracks; _6v++) for (var _6w = 0; _6w < _6s.audioTracks[_6v].clips.numItems; _6w++) {
var _6x = _6s.audioTracks[_6v].clips[_6w], _6y = bsCle(_6x, _6u); if (_6y) (_6t[_6y] = _6t[_6y] || []).push(_6x);
}
return { M: _6t, im: _6u };
}
function bsLies(_6z, _70) {
var _71 = [], _72 = {}, _73;
_72[_6z.nodeId] = 1;
function _74(_77) { if (_77 && !_72[_77.nodeId]) { _72[_77.nodeId] = 1; _71.push(_77); } }
try { var _75 = _6z.getLinkedItems(); for (_73 = 0; _75 && _73 < _75.numItems; _73++) _74(_75[_73]); } catch (_78) {}
var _76 = _70.M[bsCle(_6z, _70.im)] || []; for (_73 = 0; _73 < _76.length; _73++) _74(_76[_73]);
return _71;
}
function bsRattache(_79) {
if (typeof _79.linkSelection !== "function") return 0;
var _7a = bsCarteSons(_79), _7b = 0, _7c = [], _7d, _7e, _7f, _7g, _7h;
var _7i = []; for (_7d = 0; _7d < _79.videoTracks.numTracks; _7d++) _7i.push(_79.videoTracks[_7d]); for (_7d = 0; _7d < _79.audioTracks.numTracks; _7d++) _7i.push(_79.audioTracks[_7d]);
for (_7d = 0; _7d < _7i.length; _7d++) { _7g = _7i[_7d].clips; for (_7e = 0; _7e < _7g.numItems; _7e++) if (_7g[_7e].isSelected()) { _7c.push(_7g[_7e]); _7g[_7e].setSelected(false, false); } }
for (_7d = 0; _7d < _79.videoTracks.numTracks; _7d++) {
_7g = _79.videoTracks[_7d].clips;
for (_7e = 0; _7e < _7g.numItems; _7e++) {
_7h = _7g[_7e]; var _7j = null; try { _7j = _7h.getLinkedItems(); } catch (_7l) {}
if (_7j && _7j.numItems > 1) continue;
var _7k = _7a.M[bsCle(_7h, _7a.im)]; if (!_7k) continue;
_7h.setSelected(true, false); for (_7f = 0; _7f < _7k.length; _7f++) _7k[_7f].setSelected(true, false);
_79.linkSelection(); _7b++;
_7h.setSelected(false, false); for (_7f = 0; _7f < _7k.length; _7f++) _7k[_7f].setSelected(false, false);
}
}
for (_7e = 0; _7e < _7c.length; _7e++) _7c[_7e].setSelected(true, false);
return _7b;
}
function bsGapPlans(_7m, _7n) {
var _7o = {}, _7p = [], _7q, _7r, _7s, _7t;
for (_7q = 0; _7q < _7m.tracks.length; _7q++) if (_7m.tracks[_7q].label.charAt(0) === "V") {
var _7u = _7m.tracks[_7q].track.clips;
for (_7r = 0; _7r < _7u.numItems; _7r++) { _7t = bsLies(_7u[_7r], _7n); for (_7s = 0; _7s < _7t.length; _7s++) _7o[_7t[_7s].nodeId] = 1; }
}
for (_7q = 0; _7q < _7m.tracks.length; _7q++) {
var _7v = _7m.tracks[_7q], _7w = false;
if (_7v.label.charAt(0) === "A") for (_7r = 0; _7r < _7v.track.clips.numItems && !_7w; _7r++) if (_7o[_7v.track.clips[_7r].nodeId]) _7w = true;
if (!_7w) _7p.push({ label: _7v.label, p: bsGapPlanForTrack(_7v.track) });
}
return _7p;
}
function bsPlanCommun(_7x) {
var _7y = Number(_7x.timebase) / 254016000000, _7z = bsCarteSons(_7x), _80 = [], _81 = [], _82 = {}, _83 = [], _84, _85, _86, _87, _88, _89, _8a;
for (_84 = 0; _84 < _7x.videoTracks.numTracks; _84++) {
_88 = [];
for (_85 = 0; _85 < _7x.videoTracks[_84].clips.numItems; _85++) {
_87 = _7x.videoTracks[_84].clips[_85];
_89 = { item: _87, d: _87.start.seconds, f: _87.end.seconds, red: rtEstRed(_87), calque: _87.name.indexOf("RED ") === 0 };
try { if (_87.isAdjustmentLayer()) _89.calque = true; } catch (_8i) {}
_89.ref = _89.d; _88.push(_89);
if (!_89.calque && !_89.red) { _80.push(_89); _8a = bsLies(_87, _7z); for (_86 = 0; _86 < _8a.length; _86++) _82[_8a[_86].nodeId] = _89.d; }
}
_81.push(_88);
}
_80.sort(function (_8j, _8k) { return _8j.d - _8k.d; });
for (_84 = 0; _84 < _81.length; _84++) for (_85 = 0; _85 < _81[_84].length; _85++) if (_81[_84][_85].red) {
_89 = _81[_84][_85];
for (_86 = 0; _86 < _80.length; _86++) if (_80[_86].d >= _89.d - _7y / 2 && _80[_86].d < Math.min(_89.f, _89.d + 12.5 * _7y)) { _89.ref = _80[_86].d; break; }
}
for (_84 = 0; _84 < _7x.audioTracks.numTracks; _84++) {
_88 = [];
for (_85 = 0; _85 < _7x.audioTracks[_84].clips.numItems; _85++) {
_87 = _7x.audioTracks[_84].clips[_85]; _89 = { item: _87, d: _87.start.seconds, f: _87.end.seconds };
_89.ref = _82[_87.nodeId] !== undefined ? _82[_87.nodeId] : _89.d; _88.push(_89);
}
_81.push(_88);
}
for (_84 = 0; _84 < _81.length; _84++) _81[_84].sort(function (_8l, _8m) { return _8l.d - _8m.d; });
var _8b = _80.length ? _80[0].f : 0;
for (_85 = 1; _85 < _80.length; _85++) { if (_80[_85].d - _8b > _7y / 2) _83.push({ b: _80[_85].d, a: _80[_85].d - _8b }); _8b = Math.max(_8b, _80[_85].f); }
function _8c(_8n) { var _8o = 0; for (var _8p = 0; _8p < _83.length; _8p++) if (!_83[_8p].non && _83[_8p].b <= _8n + _7y / 2) _8o += _83[_8p].a; return _8o; }
var _8d = 0, _8e, _8f;
for (_8e = 0; _8e < _83.length; _8e++) _83[_8e].non = true;
for (_8e = 0; _8e < _83.length; _8e++) {
_83[_8e].non = false; _8f = false;
for (_84 = 0; _84 < _81.length && !_8f; _84++) for (_85 = 1; _85 < _81[_84].length; _85++) if (_81[_84][_85].d - _8c(_81[_84][_85].ref) < _81[_84][_85 - 1].f - _8c(_81[_84][_85 - 1].ref) - _7y / 2) { _8f = true; break; }
if (_8f) { _83[_8e].non = true; _8d++; }
}
var _8g = 0, _8h = 0;
for (_8e = 0; _8e < _83.length; _8e++) if (!_83[_8e].non) { _8g++; _8h += _83[_8e].a; }
return { P: _81, n: _8g, s: _8h, laisses: _8d, recul: _8c, im: _7y };
}
function bsLaisses(_8q) { return _8q ? "  |  " + _8q + " vide(s) laisse(s) : un clip ou un son passe par-dessus" : ""; }
function bsCloseGapsPreview() {
try {
var _8r = app.project.activeSequence;
if (!_8r) return "ERR:no_sequence";
var _8s = bsGapTargetTracks(_8r);
if (!_8s.hasSel) {
var _8t = bsPlanCommun(_8r);
if (!_8t.n && !_8t.laisses) return "ERR:no_gaps_all";
return "OK:(tout le montage)  |  " + _8t.n + " vide(s) sans image, " + (Math.round(_8t.s * 100) / 100) + "s a recuperer" + bsLaisses(_8t.laisses);
}
var _8u = [], _8v = 0;
var _8w = bsGapPlans(_8s, bsCarteSons(_8r));
for (var _8x = 0; _8x < _8w.length; _8x++) {
var _8y = _8w[_8x].p;
if (_8y.gaps > 0) {
_8v += _8y.gaps;
_8u.push(_8w[_8x].label + " : " + _8y.gaps + " vide(s), " + (Math.round(_8y.recovered * 100) / 100) + "s a recuperer");
}
}
if (_8v === 0) return "ERR:no_gaps";
return "OK:(pistes selectionnees)  |  " + _8u.join("  |  ");
} catch (_8z) {
return "ERR:" + _8z.toString();
}
}
function bsCloseGaps() {
try {
var _90 = app.project.activeSequence;
if (!_90) return "ERR:no_sequence";
var _91 = bsGapTargetTracks(_90);
if (!_91.hasSel) {
var _92 = bsPlanCommun(_90), _93, _94, _95, _96;
if (!_92.n) return _92.laisses ? "ERR:gaps_blocked" : "ERR:no_gaps_all";
for (_93 = 0; _93 < _92.P.length; _93++) for (_94 = 0; _94 < _92.P[_93].length; _94++) {
_95 = _92.P[_93][_94]; _96 = _92.recul(_95.ref);
if (_96 && Math.abs(_95.item.start.seconds - _95.d) < _92.im / 2) _95.item.move(-_96);
}
return "OK:" + _92.n + " vide(s) ferme(s) sur tout le montage, " + (Math.round(_92.s * 100) / 100) + "s recuperes" + bsLaisses(_92.laisses);
}
var _97 = 0, _98 = 0, _99 = 0;
var _9a = bsCarteSons(_90), _9b = bsGapPlans(_91, _9a), _9c = Number(_90.timebase) / 254016000000, _9d, _9e, _9f, _9g = [], _9h = [];
for (_9d = 0; _9d < _9b.length; _9d++) if (_9b[_9d].label.charAt(0) === "V") _9h = _9h.concat(_9b[_9d].p.plan);
for (_9d = 0; _9d < _90.videoTracks.numTracks; _9d++) for (_9e = 0; _9e < _90.videoTracks[_9d].clips.numItems; _9e++) {
var _9i = _90.videoTracks[_9d].clips[_9e]; if (!rtEstRed(_9i)) continue;
var _9j = _9i.start.seconds, _94 = _9i.end.seconds, _9k = null, _9l = null;
for (_9f = 0; _9f < _9h.length; _9f++) {
if (_9h[_9f].d >= _9j - _9c / 2 && _9h[_9f].d < Math.min(_94, _9j + 12.5 * _9c) && (!_9k || _9h[_9f].d < _9k.d)) _9k = _9h[_9f];
if (_9h[_9f].d <= _9j && _9h[_9f].f > _9j) _9l = _9h[_9f];
}
_9k = _9k || _9l; if (_9k) _9g.push({ item: _9i, y: _9j, shift: _9k.shift });
}
_9g.sort(function (_9p, _9q) { return _9p.y - _9q.y; });
for (_9d = 0; _9d < _9b.length; _9d++) if (_9b[_9d].label.charAt(0) === "V") for (_9e = 0; _9e < _9b[_9d].p.plan.length; _9e++) _9b[_9d].p.plan[_9e].sons = bsLies(_9b[_9d].p.plan[_9e].item, _9a);
for (_9d = 0; _9d < _9b.length; _9d++) {
var _9m = _9b[_9d].p;
if (_9m.gaps === 0) continue;
for (_9e = 0; _9e < _9m.plan.length; _9e++) {
var _9n = _9m.plan[_9e], _9o = _9n.sons || [];
_9n.item.move(_9n.shift);
for (_9f = 0; _9f < _9o.length; _9f++) if (Math.abs(_9o[_9f].start.seconds - _9n.d) < _9c / 2) _9o[_9f].move(_9n.shift);
}
_97 += _9m.gaps;
_98 += _9m.recovered;
_99++;
}
for (_9d = 0; _9d < _9g.length; _9d++) _9g[_9d].item.move(_9g[_9d].shift);
if (_97 === 0) return "ERR:no_gaps";
return "OK:" + _97 + " vide(s) ferme(s) sur " + _99 + " piste(s), " + (Math.round(_98 * 100) / 100) + "s recuperes";
} catch (_9r) {
return "ERR:" + _9r.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_9s) { return ""; }
})();
function bsTrouveCadences() {
var _9t = [];
if (BS_DIR) _9t.push(BS_DIR + "/cadences.txt");
try {
_9t.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_9w) {}
_9t.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _9u = 0; _9u < _9t.length; _9u++) {
var _9v = new File(_9t[_9u]);
if (_9v.exists) return { file: _9v, tries: _9t.join(" | ") };
}
return { file: null, tries: _9t.join(" | ") };
}
function bsLisCadences() {
var _9x = bsTrouveCadences();
if (!_9x.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _9x.tries };
_9x.file.encoding = "UTF-8";
_9x.file.open("r");
var _9y = _9x.file.read();
_9x.file.close();
var _9z = {}, _a0 = 0, _a1 = _9y.split(/[\r\n]+/);
for (var _a2 = 0; _a2 < _a1.length; _a2++) {
var _a3 = _a1[_a2];
if (!_a3 || _a3.charAt(0) === "#") continue;
var _a4 = _a3.lastIndexOf("=");
if (_a4 < 1) continue;
_9z[_a3.substring(0, _a4).toUpperCase()] = _a3.substring(_a4 + 1);
_a0++;
}
if (_a0 === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _9z, n: _a0, err: null };
}
function bsCadencesDiag() {
try {
var _a5 = bsTrouveCadences();
if (!_a5.file) return "OK:INTROUVABLE. Cherche dans : " + _a5.tries;
var _a6 = bsLisCadences();
return "OK:Trouve -> " + _a5.file.fsName + " (" + _a6.n + " rushs)";
} catch (_a7) {
return "ERR:" + _a7.toString();
}
}
function bsListeMedias() {
try {
var _a8 = app.project.activeSequence;
if (!_a8) return "ERR:no_sequence";
var _a9 = {}, _aa = [];
for (var _ab = 0; _ab < _a8.videoTracks.numTracks; _ab++) {
var _ac = _a8.videoTracks[_ab];
for (var _ad = 0; _ad < _ac.clips.numItems; _ad++) {
var _ae = "";
try { var _af = _ac.clips[_ad].projectItem; if (_af) _ae = String(_af.getMediaPath()); } catch (_ag) {}
if (_ae && !_a9[_ae]) { _a9[_ae] = true; _aa.push(_ae); }
}
}
return "OK:" + _aa.join("\n");
} catch (_ah) {
return "ERR:" + _ah.toString();
}
}
function bsColorByCadence(_ai, _aj) {
try {
var _ak = bsLisCadences();
if (_ak.err) return _ak.err;
var _al = _ak.table;
var _am = parseInt(_ai, 10), _an = parseInt(_aj, 10);
if (isNaN(_am) || isNaN(_an)) return "ERR:bad_color";
var _ao = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_ao = ProjectItemType.BIN;
}
var _ap = 0, _aq = 0, _ar = 0, _as = 0;
function _at(_av) {
if (!_av) return "";
var _aw = String(_av).replace(/\\/g, "/");
_aw = _aw.substring(_aw.lastIndexOf("/") + 1);
var _ax = _aw.lastIndexOf(".");
if (_ax > 0) _aw = _aw.substring(0, _ax);
return _aw.toUpperCase();
}
function _au(_ay) {
var _az = _ay.children;
for (var _b0 = 0; _b0 < _az.numItems; _b0++) {
var _b1 = _az[_b0];
if (_b1.type === _ao) { _au(_b1); continue; }
var _b2 = _al[_at(_b1.name)];
if (_b2 === undefined) {
try { _b2 = _al[_at(_b1.getMediaPath())]; } catch (_b3) {}
}
if (_b2 === undefined) { _ar++; continue; }
if (typeof _b1.setColorLabel !== "function") { _as++; continue; }
if (_b2 === "50")      { _b1.setColorLabel(_am); _ap++; }
else if (_b2 === "25") { _b1.setColorLabel(_an); _aq++; }
else                   { _ar++; }
}
}
_au(app.project.rootItem);
if (_as > 0 && _ap + _aq === 0) return "ERR:no_setcolorlabel";
return "OK:" + _ap + "/" + _aq + "/" + _ar;
} catch (_b4) {
return "ERR:" + _b4.toString();
}
}
function bsMembres(_b5, _b6) {
var _b7 = [];
try {
var _b8 = _b5.reflect;
var _b9 = [_b8.properties, _b8.methods];
for (var _ba = 0; _ba < _b9.length; _ba++) {
var _bb = _b9[_ba];
if (!_bb) continue;
for (var _bc = 0; _bc < _bb.length; _bc++) {
var _bd = String(_bb[_bc].name);
if (!_b6 || _b6.test(_bd)) _b7.push(_bd);
}
}
} catch (_be) {}
return _b7;
}
function bsDiagLabelApi() {
try {
var _bf = app.project.activeSequence;
if (!_bf) return "ERR:no_sequence";
var _bg = null;
for (var _bh = 0; _bh < _bf.videoTracks.numTracks && !_bg; _bh++) {
var _bi = _bf.videoTracks[_bh];
if (_bi.clips.numItems > 0) _bg = _bi.clips[0];
}
if (!_bg) return "ERR:no_clip";
var _bj = [];
_bj.push("TrackItem « " + _bg.name + " » :");
_bj.push("  setColorLabel = " + (typeof _bg.setColorLabel)
+ " | getColorLabel = " + (typeof _bg.getColorLabel)
+ " | setSelected = " + (typeof _bg.setSelected));
var _bk = bsMembres(_bg, /color|label|etiquette/i);
_bj.push("  membres couleur/label : " + (_bk.length ? _bk.join(", ") : "aucun"));
var _bl = bsMembres(_bg, null);
_bj.push("  TOUS les membres (" + _bl.length + ") : " + (_bl.length ? _bl.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _bm = qe.project.getActiveSequence();
if (_bm) {
var _bn = null;
for (var _bo = 0; _bo < _bm.numVideoTracks && !_bn; _bo++) {
var _bp = _bm.getVideoTrackAt(_bo);
if (_bp && _bp.numItems > 0) {
for (var _bq = 0; _bq < _bp.numItems && !_bn; _bq++) {
var _br = _bp.getItemAt(_bq);
if (_br && String(_br.type) !== "Empty") _bn = _br;
}
}
}
if (_bn) {
_bj.push("QE item « " + _bn.name + " » (type " + _bn.type + ") :");
_bj.push("  setColorLabel = " + (typeof _bn.setColorLabel));
var _bs = bsMembres(_bn, /color|label|etiquette/i);
_bj.push("  membres couleur/label : " + (_bs.length ? _bs.join(", ") : "aucun"));
var _bt = bsMembres(_bn, null);
_bj.push("  TOUS les membres QE (" + _bt.length + ") : " + (_bt.length ? _bt.join(", ") : "reflexion indisponible"));
} else {
_bj.push("QE : aucun item trouve.");
}
} else {
_bj.push("QE : sequence inaccessible.");
}
} catch (_bu) {
_bj.push("QE : indisponible (" + _bu.toString() + ")");
}
return "OK:" + _bj.join("\n");
} catch (_bv) {
return "ERR:" + _bv.toString();
}
}
function bsColorTimeline(_bw, _bx) {
try {
var _by = app.project.activeSequence;
if (!_by) return "ERR:no_sequence";
var _bz = bsLisCadences();
if (_bz.err) return _bz.err;
var _c0 = _bz.table;
var _c1 = parseInt(_bw, 10), _c2 = parseInt(_bx, 10);
if (isNaN(_c1) || isNaN(_c2)) return "ERR:bad_color";
function _c3(_cs) {
if (!_cs) return "";
var _ct = String(_cs).replace(/\\/g, "/");
_ct = _ct.substring(_ct.lastIndexOf("/") + 1);
var _cu = _ct.lastIndexOf(".");
if (_cu > 0) _ct = _ct.substring(0, _cu);
return _ct.toUpperCase();
}
function _c4(_cv) {
var _cw;
try {
var _cx = _cv.projectItem;
if (_cx) {
_cw = _c0[_c3(_cx.name)];
if (_cw === undefined) {
try { _cw = _c0[_c3(_cx.getMediaPath())]; } catch (_cy) {}
}
}
} catch (_cz) {}
if (_cw === undefined) _cw = _c0[_c3(_cv.name)];
return _cw;
}
var _c5 = 0, _c6 = 0, _c7 = 0, _c8 = "aucune";
var _c9 = false;
for (var _ca = 0; _ca < _by.videoTracks.numTracks && !_c9; _ca++) {
var _cb = _by.videoTracks[_ca];
if (_cb.clips.numItems > 0 && typeof _cb.clips[0].setColorLabel === "function") _c9 = true;
}
if (_c9) {
_c8 = "TrackItem";
for (var _cc = 0; _cc < _by.videoTracks.numTracks; _cc++) {
var _cd = _by.videoTracks[_cc];
for (var _ce = 0; _ce < _cd.clips.numItems; _ce++) {
var _cf = _cd.clips[_ce];
var _cg = _c4(_cf);
if (_cg === "50")      { _cf.setColorLabel(_c1); _c5++; }
else if (_cg === "25") { _cf.setColorLabel(_c2); _c6++; }
else                   { _c7++; }
}
}
return "OK:" + _c5 + "/" + _c6 + "/" + _c7 + "/" + _c8;
}
app.enableQE();
var _ch = qe.project.getActiveSequence();
if (!_ch) return "ERR:qe_no_sequence";
var _ci = false;
for (var _cj = 0; _cj < _ch.numVideoTracks && !_ci; _cj++) {
var _ck = _ch.getVideoTrackAt(_cj);
if (!_ck) continue;
for (var _cl = 0; _cl < _ck.numItems && !_ci; _cl++) {
var _cm = _ck.getItemAt(_cl);
if (_cm && typeof _cm.setColorLabel === "function") _ci = true;
}
}
if (!_ci) return "ERR:no_timeline_label_api";
_c8 = "QE";
for (var _cn = 0; _cn < _ch.numVideoTracks; _cn++) {
var _co = _ch.getVideoTrackAt(_cn);
if (!_co) continue;
for (var _cp = 0; _cp < _co.numItems; _cp++) {
var _cq = _co.getItemAt(_cp);
if (!_cq || String(_cq.type) === "Empty") continue;
var _cr = _c0[_c3(_cq.name)];
if (_cr === "50")      { _cq.setColorLabel(_c1); _c5++; }
else if (_cr === "25") { _cq.setColorLabel(_c2); _c6++; }
else                    { _c7++; }
}
}
return "OK:" + _c5 + "/" + _c6 + "/" + _c7 + "/" + _c8;
} catch (_d0) {
return "ERR:" + _d0.toString();
}
}
function bsSelectByCadence(_d1) {
try {
var _d2 = app.project.activeSequence, _d3 = String(_d1) === "120", _d4 = 0, _d5 = 0, _d6 = 0, _d7, _d8, _d9, _da, _db = [];
if (!_d2) return "ERR:no_sequence";
for (_d7 = 0; _d7 < _d2.videoTracks.numTracks; _d7++) for (_d8 = 0; _d8 < _d2.videoTracks[_d7].clips.numItems; _d8++) _db.push(_d2.videoTracks[_d7].clips[_d8]);
if (!_db.length) return "ERR:no_clip";
if (typeof _db[0].setSelected !== "function") return "ERR:no_setselected";
for (_d8 = 0; _d8 < _db.length; _d8++) _db[_d8].setSelected(false, false);
for (_d8 = 0; _d8 < _db.length; _d8++) {
_d9 = _db[_d8]; _da = bsCadence(_d9); if (!_da) continue;
if (!_da.ips && !_da.ralenti) { _d6++; continue; }
if (_d3 ? _da.ralenti : (!_da.ralenti && Math.abs(_da.ips - _d1) < 0.02)) { _d9.setSelected(true, true); _d4++; }
else if (!_d3 && _da.ralenti && Math.abs(_da.ips - _d1) < 0.02) _d5++;
}
if (_d4 === 0 && !_d5) return _d3 ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _d4 + "/" + _d5 + "/" + _d6;
} catch (_dc) {
return "ERR:" + _dc.toString();
}
}
var BS_ENTETES = {};
function bsEntete(_dd) {
if (BS_ENTETES[_dd] !== undefined) return BS_ENTETES[_dd];
var _de = new File(_dd), _df = null, _dg = null;
if (!/\.(mp4|mov|m4v)$/i.test(_dd) || !_de.exists) return null;
function _dh(_dj, _dk) { return _dj.charCodeAt(_dk) * 16777216 + _dj.charCodeAt(_dk + 1) * 65536 + _dj.charCodeAt(_dk + 2) * 256 + _dj.charCodeAt(_dk + 3); }
function _di(_dl, _dm, _dn) {
var _do = _dl, _dp = 0, _dq, _dr, _ds, _dt, _du, _dv, _dw, _dx, _dy;
while (_do + 8 <= _dm && _dp++ < 400 && !_df) {
_de.seek(_do, 0); _dq = _de.read(16); if (_dq.length < 8) return;
_dr = _dh(_dq, 0); _ds = _dq.substr(4, 4); _dt = 8;
if (_dr === 1) { _dr = _dh(_dq, 8) * 4294967296 + _dh(_dq, 12); _dt = 16; }
if (_dr === 0) _dr = _dm - _do;
if (_dr < _dt) return;
if (_ds === "trak") _dg = {};
if (_ds === "moov" || _ds === "trak" || _ds === "mdia" || _ds === "minf" || _ds === "stbl") {
_di(_do + _dt, _do + _dr, _dn + 1);
if (_ds === "trak" && _dg.video && _dg.ips) { _df = { ips: _dg.ips, l: _dg.l, h: _dg.h }; return; }
if (_ds === "moov") return;
} else if (_dg && (_ds === "tkhd" || _ds === "mdhd" || _ds === "hdlr" || _ds === "stts")) {
_de.seek(_do + _dt, 0); _du = _de.read(Math.min(_dr - _dt, _ds === "stts" ? 80008 : 120));
if (_ds === "tkhd") { _dv = _du.charCodeAt(0) === 1 ? 88 : 76; _dg.l = _dh(_du, _dv) / 65536; _dg.h = _dh(_du, _dv + 4) / 65536; }
if (_ds === "mdhd") _dg.base = _dh(_du, _du.charCodeAt(0) === 1 ? 20 : 12);
if (_ds === "hdlr" && _du.substr(8, 4) === "vide") _dg.video = true;
if (_ds === "stts") { _dx = 0; _dy = 0; _dw = Math.min(_dh(_du, 4), 10000); for (_dv = 0; _dv < _dw && 16 + _dv * 8 <= _du.length; _dv++) { _dx += _dh(_du, 8 + _dv * 8); _dy += _dh(_du, 8 + _dv * 8) * _dh(_du, 12 + _dv * 8); } if (_dy) _dg.ips = Math.round(_dx * _dg.base / _dy * 100) / 100; }
}
_do += _dr;
}
}
try { _de.encoding = "BINARY"; if (_de.open("r")) { _di(0, 1e15, 0); _de.close(); } } catch (_dz) { try { _de.close(); } catch (_e0) {} }
if (_df) BS_ENTETES[_dd] = _df;
return _df;
}
function bsCadence(_e1) {
var _e2 = null, _e3 = "", _e4 = null, _e5 = 0, _e6, _e7, _e8;
try { _e2 = _e1.projectItem; _e3 = String(_e2.getMediaPath()); } catch (_e9) {}
if (!_e2 || !_e3 || !/\.(mp4|mov|m4v|mxf|avi|mts|m2ts)$/i.test(_e3) || /^(RED |3D \u00b7)/.test(_e1.name) || /[\\\/](RED (3D|Lumieres|PARTICULES)|OBJETS 3D RED|OVERLAYS RED|PACK OVERLAY[^\\\/]*)[\\\/]/i.test(_e3)) return null;
_e4 = bsEntete(_e3);
if (_e4) return { ips: _e4.ips, ralenti: /\.mp4$/i.test(_e3) && Math.min(_e4.l, _e4.h) === 1080 };
_e7 = _e3.replace(/\\/g, "/"); _e7 = _e7.substring(_e7.lastIndexOf("/") + 1).replace(/\.[^.]*$/, "").toUpperCase();
try { _e8 = bsLisCadences(); if (_e8.table && _e8.table[_e7]) _e5 = parseFloat(_e8.table[_e7]); } catch (_ea) {}
if (!_e5) try { _e6 = _e2.getFootageInterpretation(); _e5 = Math.round(_e6.frameRate * 100) / 100; } catch (_eb) {}
return { ips: _e5, ralenti: false };
}
function bsCompteCadences() {
try {
var _ec = app.project.activeSequence, _ed = {}, _ee = [], _ef, _eg, _eh, _ei; if (!_ec) return "ERR:no_sequence";
for (_ef = 0; _ef < _ec.videoTracks.numTracks; _ef++) for (_eg = 0; _eg < _ec.videoTracks[_ef].clips.numItems; _eg++) { _eh = bsCadence(_ec.videoTracks[_ef].clips[_eg]); if (!_eh) continue; _ei = _eh.ralenti ? "R" : String(_eh.ips); _ed[_ei] = (_ed[_ei] || 0) + 1; }
for (_ei in _ed) if (_ed.hasOwnProperty(_ei)) _ee.push(_ei + "=" + _ed[_ei]);
return _ee.length ? "OK:" + _ee.join("|") : "ERR:no_clip";
} catch (_ej) { return "ERR:" + _ej.toString(); }
}
function bsColorPreview() {
try {
var _ek = bsLisCadences();
if (_ek.err) return _ek.err;
var _el = _ek.table, _em = _ek.n;
var _en = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_en = ProjectItemType.BIN;
}
var _eo = 0, _ep = 0, _eq = 0;
function _er(_et) {
if (!_et) return "";
var _eu = String(_et).replace(/\\/g, "/");
_eu = _eu.substring(_eu.lastIndexOf("/") + 1);
var _ev = _eu.lastIndexOf(".");
if (_ev > 0) _eu = _eu.substring(0, _ev);
return _eu.toUpperCase();
}
function _es(_ew) {
var _ex = _ew.children;
for (var _ey = 0; _ey < _ex.numItems; _ey++) {
var _ez = _ex[_ey];
if (_ez.type === _en) { _es(_ez); continue; }
var _f0 = _el[_er(_ez.name)];
if (_f0 === undefined) {
try { _f0 = _el[_er(_ez.getMediaPath())]; } catch (_f1) {}
}
if (_f0 === "50")      _eo++;
else if (_f0 === "25") _ep++;
else                   _eq++;
}
}
_es(app.project.rootItem);
return "OK:" + _eo + "/" + _ep + "/" + _eq + "/" + _em;
} catch (_f2) {
return "ERR:" + _f2.toString();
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
function rtJson(_f3) {
if (_f3 === null || _f3 === undefined) return "null";
if (typeof _f3 === "number") return isFinite(_f3) ? String(_f3) : "null";
if (typeof _f3 === "boolean") return _f3 ? "true" : "false";
if (_f3 instanceof Array) { var _f4 = []; for (var _f5 = 0; _f5 < _f3.length; _f5++) _f4.push(rtJson(_f3[_f5])); return "[" + _f4.join(",") + "]"; }
if (typeof _f3 === "object") { var _f6 = []; for (var _f7 in _f3) if (_f3.hasOwnProperty(_f7)) _f6.push('"' + _f7 + '":' + rtJson(_f3[_f7])); return "{" + _f6.join(",") + "}"; }
return '"' + String(_f3).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_f8) { return _f8.name.indexOf("RED ") === 0 && _f8.isAdjustmentLayer(); }
function rtFins() {
var _f9 = app.project.activeSequence, _fa = [], _fb, _fc, _fd, _fe; if (!_f9) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_fb = 0; _fb < _f9.videoTracks.numTracks; _fb++) for (_fc = 0; _fc < _f9.videoTracks[_fb].clips.numItems; _fc++) { _fd = _f9.videoTracks[_fb].clips[_fc]; if (!rtEstRed(_fd)) continue; _fe = _fd.components[0].properties[0]; _fa.push({ p: _fb, s: String(_fd.start.ticks), nom: _fd.name, deja: _fe.isTimeVarying() ? 1 : 0, v: _f9.videoTracks[_fb].isLocked() ? 1 : 0 }); }
return rtJson({ id: _f9.sequenceID, fps: RT_TICKS / Number(_f9.timebase), L: _fa });
}
function rtAdoucit(_ff, _fg, _fh) {
var _fi = app.project.activeSequence, _fj = 0, _fk, _fl, _fm, _fn, _fo, _fp, _fq, _fr, _fs, _ft; if (!_fi || _fi.sequenceID !== _ff) return "ERR:La séquence a changé, recommence."; _fp = Number(_fi.timebase);
for (_fk = 0; _fk < _fg.length; _fk++) try {
_fn = null; for (_fl = 0; _fl < _fi.videoTracks[_fg[_fk].p].clips.numItems; _fl++) if (String(_fi.videoTracks[_fg[_fk].p].clips[_fl].start.ticks) === _fg[_fk].s) _fn = _fi.videoTracks[_fg[_fk].p].clips[_fl];
if (!_fn || !rtEstRed(_fn)) continue; _fo = _fn.components[0].properties[0];
if (_fh) { _fo.setTimeVarying(false); _fo.setValue(100, true); _fj++; continue; }
if (_fo.isTimeVarying() || Number(_fo.getValue()) < 99.9) continue; _fq = Math.round((Number(_fn.end.ticks) - Number(_fn.start.ticks)) / _fp); _fr = Math.min(_fg[_fk].n, _fq - 2); if (_fr < 2) continue;
_fo.setTimeVarying(true);
for (_fm = 0; _fm <= _fr; _fm++) { _fs = new Time(); _fs.seconds = _fn.inPoint.seconds + (_fq - _fr + _fm) * _fp / RT_TICKS; _ft = 1 - _fm / _fr; _fo.addKey(_fs); _fo.setValueAtKey(_fs, 100 * _ft * _ft * (3 - 2 * _ft), _fm === _fr); }
_fj++;
} catch (_fu) { return "ERR:" + _fu.toString() + " (" + _fj + " corrigées)"; }
return "OK:" + _fj;
}
function rtT(_fv) { var _fw = new Time(); _fw.ticks = String(Math.round(_fv)); return _fw; }
function rtDossier(_fx) {
var _fy = app.project.rootItem;
for (var _fz = 0; _fz < _fy.children.numItems; _fz++) if (_fy.children[_fz].name === RT_DOSSIER && _fy.children[_fz].type === 2) return _fy.children[_fz];
return _fx ? _fy.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_g0) { return "RED calque " + _g0.frameSizeHorizontal + "x" + _g0.frameSizeVertical; }
function rtModele(_g1) {
var _g2 = rtDossier(false); if (!_g2) return null;
for (var _g3 = 0; _g3 < _g2.children.numItems; _g3++) if (_g2.children[_g3].name === rtNomModele(_g1) && _g2.children[_g3].isAdjustmentLayer()) return _g2.children[_g3];
return null;
}
function rtEtat() {
try {
var _g4 = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _g4 ? _g4.name : null, w: _g4 ? Number(_g4.frameSizeHorizontal) : 0, h: _g4 ? Number(_g4.frameSizeVertical) : 0, fps: _g4 ? RT_TICKS / Number(_g4.timebase) : 0 });
} catch (_g5) { return rtJson({ err: _g5.toString() }); }
}
function rtAdj(_g6) { try { return _g6.isAdjustmentLayer(); } catch (_g7) { return false; } }
function rtOff(_g8) { try { return _g8.disabled === true; } catch (_g9) { return false; } }
function rtInfo(_ga) {
try {
var _gb = app.project.activeSequence;
if (!_gb) return rtJson({ err: "Ouvre une séquence d'abord." });
var _gc = Number(_gb.timebase), _gd = RT_TICKS / _gc, _ge = _ga ? Number(_ga) : Number(_gb.getPlayerPosition().ticks), _gf = _gc * Math.round(_gd * 0.5);
var _gg = null, _gh = [], _gi = -1, _gj = 0, _gk = 0, _gl, _gm, _gn, _go, _gp, _gq;
for (_gl = _gb.videoTracks.numTracks - 1; _gl >= 0; _gl--) {
var _gr = _gb.videoTracks[_gl]; if (_gr.isMuted()) continue;
for (_gm = 0; _gm < _gr.clips.numItems; _gm++) {
_gn = _gr.clips[_gm]; _go = Number(_gn.start.ticks); _gp = Number(_gn.end.ticks); _gq = Math.abs(_go - _ge);
var _gs = _ge >= _go && _ge < _gp, _gt = Math.abs(_gp - _ge) <= _gf;
if (_gp > _gk && !rtEstRed(_gn)) _gk = _gp;
if (!_gs && !_gt && _gq > _gf) continue;
if (rtEstRed(_gn) || rtOff(_gn)) continue;
var _gu = rtAdj(_gn);
if (_gs) { if (_gi < 0) _gi = _gl; if (!_gu && !_gj) _gj = _gp; }
if (_gu) continue;
if (_gq <= _gf && (!_gg || _gq < _gg.e - _gc / 2)) _gg = { e: _gq, piste: _gl, d: _go, f: _gp };
if (_gt) _gh.push({ e: Math.abs(_gp - _ge), piste: _gl, f: _gp });
}
}
if (!_gj) _gi = -1;
_gh.sort(function (_h4, _h5) { return _h4.e - _h5.e; });
for (var _gv = 0; _gv < _gh.length; _gv++) {
var _gw = _gh[_gv]; if (_gg && !(_gw.e < _gc * 1.01 && _gg.e > _gc * 1.01)) break;
var _gx = null;
for (_gl = _gw.piste - 1; _gl >= 0 && !_gx; _gl--) {
if (_gb.videoTracks[_gl].isMuted()) continue;
for (_gm = 0; _gm < _gb.videoTracks[_gl].clips.numItems; _gm++) {
_gn = _gb.videoTracks[_gl].clips[_gm]; _go = Number(_gn.start.ticks); _gp = Number(_gn.end.ticks);
if (_go < _gw.f - _gc / 2 && _gp > _gw.f + _gc / 2 && !rtOff(_gn) && !rtAdj(_gn)) { _gx = { e: _gw.e, piste: _gw.piste, d: _gw.f, f: _gp }; break; }
}
}
if (_gx) { _gg = _gx; break; }
}
var _gy = { fps: _gd, im: _gc, w: Number(_gb.frameSizeHorizontal), h: Number(_gb.frameSizeVertical), pos: String(_ge), sousPiste: _gi, apresIci: Math.round((_gj - _ge) / _gc), avant: 0, apres: 0, fin: String(_gk), modele: rtModele(_gb) ? true : false, sequence: _gb.name, id: _gb.sequenceID };
if (_gg) {
_gy.coupe = String(_gg.d); _gy.piste = _gg.piste; _gy.apres = Math.round((_gg.f - _gg.d) / _gc);
for (var _gz = _gb.videoTracks.numTracks - 1; _gz >= 0; _gz--) {
if (_gb.videoTracks[_gz].isMuted()) continue;
for (var _h0 = 0; _h0 < _gb.videoTracks[_gz].clips.numItems; _h0++) {
var _h1 = _gb.videoTracks[_gz].clips[_h0], _h2 = Number(_h1.start.ticks), _h3 = Number(_h1.end.ticks);
if (_h2 < _gg.d - _gc / 2 && _h3 >= _gg.d - _gc / 2 && !rtEstRed(_h1) && !rtOff(_h1) && !rtAdj(_h1)) _gy.avant = Math.max(_gy.avant, Math.round((_gg.d - _h2) / _gc));
}
}
}
return rtJson(_gy);
} catch (_h6) { return rtJson({ err: _h6.toString() + " (ligne " + _h6.line + ")" }); }
}
function rtModeleExport(_h7) {
var _h8 = app.project.activeSequence, _h9 = _h8.sequenceID;
try {
app.enableQE();
var _ha = app.project.rootItem, _hb = {}, _hc;
for (_hc = 0; _hc < _ha.children.numItems; _hc++) _hb[_ha.children[_hc].nodeId] = 1;
qe.project.newTransparentVideo(Number(_h8.frameSizeHorizontal), Number(_h8.frameSizeVertical), Number(_h8.timebase), 1, 1);
var _hd = null; for (_hc = 0; _hc < _ha.children.numItems; _hc++) if (!_hb[_ha.children[_hc].nodeId]) _hd = _ha.children[_hc];
if (!_hd) return "ERR:Vidéo transparente non créée.";
_hd.name = rtNomModele(_h8);
app.project.createNewSequenceFromClips("RED_TMP", [_hd], app.project.rootItem);
var _he = app.project.activeSequence; if (_he.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_he.exportAsProject(_h7);
app.project.deleteSequence(_he);
var _hf = _ha.createBin("RED_TMP_BIN"); _hd.moveBin(_hf); _hf.deleteBin();
rtRetour(_h9);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_hg) { rtRetour(_h9); return "ERR:" + _hg.toString() + " (ligne " + _hg.line + ")"; }
}
function rtRetour(_hh) { for (var _hi = 0; _hi < app.project.sequences.numSequences; _hi++) if (app.project.sequences[_hi].sequenceID === _hh) { app.project.activeSequence = app.project.sequences[_hi]; return; } }
function rtModeleImport(_hj) {
var _hk = app.project.activeSequence, _hl = _hk.sequenceID, _hm = rtNomModele(_hk);
try {
var _hn = rtDossier(true);
app.project.importFiles([_hj], true, _hn, false);
function _ho(_hr) { for (var _hs = _hr.children.numItems - 1; _hs >= 0; _hs--) { var _ht = _hr.children[_hs]; if (_ht.type === 2) _ho(_ht); else if (_ht.isSequence() && _ht.name === "RED_TMP") { for (var _hu = app.project.sequences.numSequences - 1; _hu >= 0; _hu--) if (app.project.sequences[_hu].projectItem.nodeId === _ht.nodeId) { app.project.deleteSequence(app.project.sequences[_hu]); break; } } else if (_ht.name === _hm && _hr !== _hn) _ht.moveBin(_hn); } }
_ho(_hn);
var _hp = app.project.rootItem; for (var _hq = _hp.children.numItems - 1; _hq >= 0; _hq--) if (_hp.children[_hq].name === _hm) _hp.children[_hq].moveBin(_hn);
rtRetour(_hl);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_hv) { rtRetour(_hl); return "ERR:" + _hv.toString() + " (ligne " + _hv.line + ")"; }
}
function rtAutreCoupe(_hw, _hx, _hy, _hz) {
for (var _i0 = 0; _i0 < _hw.videoTracks.numTracks; _i0++) for (var _i1 = 0; _i1 < _hw.videoTracks[_i0].clips.numItems; _i1++) {
var _i2 = _hw.videoTracks[_i0].clips[_i1], _i3 = Number(_i2.start.ticks);
if (_i3 >= _hx - _hz / 2 && _i3 < _hy - _hz / 2 && _i2.name.indexOf("RED ") !== 0 && !rtAdj(_i2)) return true;
}
return false;
}
function rtEnleve(_i4, _i5) {
try {
var _i6 = app.project.activeSequence, _i7 = Number(_i6.timebase), _i8 = Number(_i4), _i9 = 0, _ia = null;
for (var _ib = 0; _ib < _i6.videoTracks.numTracks; _ib++) for (var _ic = _i6.videoTracks[_ib].clips.numItems - 1; _ic >= 0; _ic--) {
var _id = _i6.videoTracks[_ib].clips[_ic]; if (!rtEstRed(_id)) continue;
if (Number(_id.start.ticks) <= _i8 + _i7 / 2 && Number(_id.end.ticks) > _i8 + _i7 / 2) { if (_i5) { if (_i8 - Number(_id.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_i6, Number(_id.start.ticks), _i8, _i7)) { _id.remove(false, false); _i9++; } } else _ia = _id; }
}
var _ie = null, _if = 0, _ig = _i6.getSelection ? _i6.getSelection() : null; for (_ic = 0; !_i5 && _ig && _ic < _ig.length; _ic++) if (_ig[_ic] && rtEstRed(_ig[_ic])) { _ie = _ig[_ic]; _if++; } if (_if === 1) _ia = _ie;
if (_ia) { _ia.remove(false, false); _i9 = 1; }
return "OK:" + _i9;
} catch (_ih) { return "ERR:" + _ih.toString(); }
}
function rtSelection() {
try {
var _ii = app.project.activeSequence, _ij = _ii ? _ii.getSelection() : null, _ik = null, _il = 0, _im, _in, _io;
for (_im = 0; _ij && _im < _ij.length; _im++) if (_ij[_im] && rtEstRed(_ij[_im])) { _ik = _ij[_im]; _il++; }
if (_il !== 1) return rtJson({ n: _il, tout: _ij ? _ij.length : 0 });
for (_in = 0; _in < _ii.videoTracks.numTracks; _in++) for (_io = 0; _io < _ii.videoTracks[_in].clips.numItems; _io++) {
var _ip = _ii.videoTracks[_in].clips[_io];
if (_ip.nodeId === _ik.nodeId) return rtJson({ n: 1, id: _ii.sequenceID, nom: _ip.name, start: String(_ip.start.ticks), piste: _in, im: Number(_ii.timebase) });
}
return rtJson({ n: 0 });
} catch (_iq) { return rtJson({ n: 0, err: _iq.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_ir) {
try {
var _is = _ir.getMarkers(), _it = _is.getFirstMarker(); while (_it) { if (Math.abs(_it.start.seconds - RT_REPERE) < 0.001) return; _it = _is.getNextMarker(_it); }
_it = _is.createMarker(RT_REPERE); _it.name = "COUPE"; _it.setColorByIndex(4);
} catch (_iu) {}
}
function rtDebuts() {
try {
var _iv = app.project.activeSequence, _iw = [], _ix = {}, _iy, _iz, _j0, _j1; if (!_iv) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_iy = 0; _iy < _iv.videoTracks.numTracks; _iy++) { if (_iv.videoTracks[_iy].isMuted()) continue; for (_iz = 0; _iz < _iv.videoTracks[_iy].clips.numItems; _iz++) { _j0 = _iv.videoTracks[_iy].clips[_iz]; if (!_j0.isSelected() || !coFilme(_j0)) continue; _j1 = String(_j0.start.ticks); if (!_ix[_j1]) { _ix[_j1] = 1; _iw.push(_j1); } } }
_iw.sort(function (_j2, _j3) { return Number(_j2) - Number(_j3); });
return rtJson({ id: _iv.sequenceID, pos: String(_iv.getPlayerPosition().ticks), debuts: _iw });
} catch (_j4) { return rtJson({ err: _j4.toString() }); }
}
function rtEnleveSerie(_j5, _j6) {
try {
var _j7 = app.project.activeSequence, _j8 = 0, _j9, _ja, _jb; if (!_j7 || _j7.sequenceID !== _j5) return "ERR:Reviens sur la séquence de la série.";
for (_j9 = 0; _j9 < _j6.length; _j9++) { if (_j6[_j9][0] >= _j7.videoTracks.numTracks) continue; _jb = _j7.videoTracks[_j6[_j9][0]].clips; for (_ja = _jb.numItems - 1; _ja >= 0; _ja--) if (rtEstRed(_jb[_ja]) && String(_jb[_ja].start.ticks) === String(_j6[_j9][1])) { _jb[_ja].remove(false, false); _j8++; break; } }
return "OK:" + _j8;
} catch (_jc) { return "ERR:" + _jc.toString(); }
}
function rtPose(_jd) {
var _je = null;
try {
var _jf = app.project.activeSequence, _jg = Number(_jf.timebase), _jh = Number(_jd.cible), _ji, _jj, _jk;
if (_jd.seq && _jd.seq !== _jf.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _jl = rtModele(_jf); if (!_jl) return "ERR:Calque modèle absent.";
app.enableQE();
var _jm = qe.project.getVideoEffectList(), _jn = {}, _jo = [];
for (_ji = 0; _ji < _jm.length; _ji++) _jn[(typeof _jm[_ji] === "string") ? _jm[_ji] : _jm[_ji].name] = 1;
for (_ji = 0; _ji < _jd.effets.length; _ji++) {
var _jp = RT_FX[_jd.effets[_ji].n][1], _jq = null; for (_jj = 0; _jj < _jp.length && !_jq; _jj++) if (_jn[_jp[_jj]]) _jq = _jp[_jj];
if (!_jq) return "ERR:Effet absent de ce Premiere : " + _jp[0]; _jo.push(_jq);
}
var _jr = null;
if (_jd.ancien && _jf.videoTracks.numTracks > _jd.ancien.piste) { var _js = _jf.videoTracks[_jd.ancien.piste].clips; for (_ji = 0; _ji < _js.numItems; _ji++) if (String(_js[_ji].start.ticks) === String(_jd.ancien.start) && rtEstRed(_js[_ji])) _jr = _js[_ji]; }
if (_jr) _jr.remove(false, false);
var _jt = _jh + _jd.de * _jg, _ju = _jh + _jd.a * _jg, _jv = -1;
function _jw(_kj) { var _kk = _jf.videoTracks[_kj].clips; for (var _kl = 0; _kl < _kk.numItems; _kl++) if (Number(_kk[_kl].start.ticks) < _ju - _jg / 2 && Number(_kk[_kl].end.ticks) > _jt + _jg / 2) return true; return false; }
function _jx(_km) { var _kn = _jf.videoTracks[_km]; return !_kn.isLocked() && !_kn.isMuted(); }
if (_jr && _jd.ancien.piste > _jd.piste && _jd.ancien.piste < _jf.videoTracks.numTracks && _jx(_jd.ancien.piste) && !_jw(_jd.ancien.piste)) _jv = _jd.ancien.piste;
var _jy = _jd.piste, _jz = 0; for (_ji = _jd.piste + 1; _ji < _jf.videoTracks.numTracks; _ji++) for (_jj = 0; _jj < _jf.videoTracks[_ji].clips.numItems; _jj++) { var _k0 = _jf.videoTracks[_ji].clips[_jj]; if (Number(_k0.start.ticks) < _ju - _jg / 2 && Number(_k0.end.ticks) > _jt + _jg / 2 && rtEstRed(_k0)) { _jy = _ji; _jz++; } }
for (var _k1 = _jy + 1; _k1 < _jf.videoTracks.numTracks && _jv < 0; _k1++) if (_jx(_k1) && !_jw(_k1)) _jv = _k1;
if (_jv < 0) {
var _k2 = _jf.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _k2, 0);
if (_jf.videoTracks.numTracks <= _k2) return "ERR:Ajoute une piste vidéo libre au-dessus."; _jv = _k2;
}
rtRepere(_jl); _jl.setInPoint(RT_REPERE + (_jt - _jh) / RT_TICKS, 4); _jl.setOutPoint(RT_REPERE + (_ju - _jh) / RT_TICKS, 4);
var _k3 = _jf.videoTracks[_jv]; _k3.overwriteClip(_jl, rtT(_jt));
for (_jk = 0; _jk < _k3.clips.numItems; _jk++) if (Math.abs(Number(_k3.clips[_jk].start.ticks) - _jt) < _jg / 2) _je = _k3.clips[_jk];
if (!_je) return "ERR:Calque non posé.";
if (Math.abs(Number(_je.end.ticks) - _ju) > _jg / 2) _je.end = rtT(_ju);
_je.name = _jd.nom;
var _k4 = qe.project.getActiveSequence().getVideoTrackAt(_jv), _k5 = null;
for (_jk = 0; _jk < _k4.numItems; _jk++) { var _k6 = _k4.getItemAt(_jk); if (_k6 && _k6.type === "Clip" && String(_k6.start.ticks) === String(_je.start.ticks)) { _k5 = _k6; break; } }
if (!_k5) { _je.remove(false, false); return "ERR:Calque introuvable."; }
for (_ji = 0; _ji < _jo.length; _ji++) _k5.addVideoEffect(qe.project.getVideoEffectByName(_jo[_ji]));
var _k7 = _jo.length, _k8 = _je.inPoint.seconds, _k9 = 0;
for (_ji = 0; _ji < _k7; _ji++) {
var _ka = _jd.effets[_ji], _kb = _je.components[2 + _k7 - 1 - _ji];
if (!_kb || _kb.matchName !== RT_FX[_ka.n][0]) { _je.remove(false, false); return "ERR:Ordre des effets inattendu (" + _ka.n + ")."; }
for (_jj = 0; _jj < _ka.fixe.length; _jj++) { var _kc = _ka.fixe[_jj][1]; _kb.properties[_ka.fixe[_jj][0]].setValue(_kc === "oui" ? true : (_kc === "non" ? false : _kc), false); }
for (_jj = 0; _jj < _ka.anim.length; _jj++) {
var _kd = _kb.properties[_ka.anim[_jj][0]], _ke = _ka.anim[_jj][1];
if (_ke.length === 1) { _kd.setValue(_ke[0][1], false); continue; }
_kd.setTimeVarying(true);
for (_jk = 0; _jk < _ke.length; _jk++) { var _kf = new Time(); _kf.seconds = _k8 + (_ke[_jk][0] - _jd.de) / _jd.fps; _kd.addKey(_kf); _kd.setValueAtKey(_kf, _ke[_jk][1], false); _k9++; }
}
}
if (_jd.fondu) { var _kg = _je.components[0].properties[0]; _kg.setTimeVarying(true); for (_jk = 0; _jk < _jd.fondu.length; _jk++) { var _kh = new Time(); _kh.seconds = _k8 + (_jd.fondu[_jk][0] - _jd.de) / _jd.fps; _kg.addKey(_kh); _kg.setValueAtKey(_kh, _jd.fondu[_jk][1], false); } }
try { var _ki = _jf.getSelection(); for (_ji = 0; _ki && _ji < _ki.length; _ji++) _ki[_ji].setSelected(false, false); _je.setSelected(false, true); } catch (_ko) {}
return "OK:" + _k9 + "/" + _jv + "/" + _je.start.ticks + "/" + (_jr ? 0 : _jz);
} catch (_kp) { try { if (_je) _je.remove(false, false); } catch (_kq) {} return "ERR:" + _kp.toString() + " (ligne " + _kp.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_kr) {
var _ks = Number(_kr.frameSizeHorizontal), _kt = Number(_kr.frameSizeVertical), _ku = 960 / Math.max(_ks, _kt), _kv = Math.round(_ks * _ku / 2) * 2, _kw = Math.round(_kt * _ku / 2) * 2, _kx = "p" + _kv + "x" + _kw, _ky = rtPreset("jpg"), _kz, _l0, _l1; if (_ku >= 1 || !_ky) return _ky;
if (RT_SUITE[_kx] === null) return _ky; if (RT_SUITE[_kx] && new File(RT_SUITE[_kx]).exists) return RT_SUITE[_kx];
function _l2(_l3, _l4) { var _l5 = _l0.indexOf(">" + _l3 + "<"), _l6 = _l0.lastIndexOf("<ParamValue>", _l5), _l7 = _l0.lastIndexOf("<ExporterParam ", _l5); if (_l5 < 0 || _l6 < _l7) throw new Error(_l3); _l0 = _l0.substring(0, _l6 + 12) + _l4 + _l0.substring(_l0.indexOf("</ParamValue>", _l6)); }
try {
_kz = new File(_ky); _kz.encoding = "UTF-8"; _kz.open("r"); _l0 = _kz.read(); _kz.close(); if (_l0.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _l0 = _l0.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _l2("ADBEVideoWidth", _kv); _l2("ADBEVideoHeight", _kw);
_l1 = new File(Folder.temp.fsName + "/red-suite-" + _kv + "x" + _kw + ".epr"); _l1.encoding = "UTF-8"; _l1.open("w"); _l1.write(_l0); _l1.close(); return RT_SUITE[_kx] = _l1.exists && _l1.length > 1000 ? _l1.fsName : null;
} catch (_l8) { RT_SUITE[_kx] = null; return _ky; }
}
function rtPreset(_l9) {
if (RT_SUITE[_l9] !== undefined) return RT_SUITE[_l9];
var _la = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _lb = [_la + "/MediaIO", _la + "/Contents/MediaIO", _la.replace(/\/[^\/]*$/, "") + "/MediaIO", _la.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _lc = _l9 === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _ld, _le;
for (_ld = 0; _ld < _lb.length; _ld++) { _le = new File(_lb[_ld] + "/systempresets/" + _lc + " Sequence (Match Source).epr"); if (_le.exists) return RT_SUITE[_l9] = _le.fsName; }
return RT_SUITE[_l9] = rtCherche(_lb, _l9);
}
function rtCherche(_lf, _lg) {
var _lh, _li, _lj, _lk, _ll = _lg === "png" ? "PNG" : "JPEG";
for (_lh = 0; _lh < _lf.length; _lh++) try { _lj = new Folder(_lf[_lh] + "/systempresets"); if (!_lj.exists) continue; _lj = _lj.getFiles(); for (_li = 0; _li < _lj.length; _li++) { if (!(_lj[_li] instanceof Folder)) continue; _lk = _lj[_li].getFiles(_ll + " Sequence (Match Source)*.epr"); if (_lk.length) return _lk[0].fsName; } } catch (_lm) {}
return null;
}
function rtBilan() {
var _ln = app.project.activeSequence, _lo = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_ln) { _lo.push("petite suite " + rtPetit(_ln)); _lo.push("sequence " + _ln.frameSizeHorizontal + "x" + _ln.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_ln.timebase) * 100) / 100 + " ips, " + _ln.videoTracks.numTracks + " pistes"); }
return _lo.join("\n");
}
function rtPile(_lp) { return _lp > 0 ? (Math.round(_lp * RT_TICKS) + .5) / RT_TICKS : _lp; }
function rtSuite(_lq, _lr, _ls, _lt, _lu, _lv) {
var _lw = _lv ? rtPetit(_lq) : rtPreset(_lu), _lx = Number(_lq.timebase), _ly, _lz, _m0, _m1, _m2, _m3 = true, _m4, _m5; if (!_lw) return false;
for (_m0 = 0; _m0 < _lt.length && !_ly; _m0++) if (_lt[_m0]) _ly = new Folder(_lt[_m0] + "_s");
try {
if (!_ly.exists && !_ly.create()) return false; _m4 = Number(_lq.getInPoint()); _m5 = Number(_lq.getOutPoint());
try { _lq.setInPoint((_lr + _lx / 4) / RT_TICKS); _lq.setOutPoint((_lr + (_ls + .25) * _lx) / RT_TICKS);  _lq.exportAsMediaDirect(new File(_ly.fsName + "/im." + _lu).fsName, _lw, 1); } catch (_m6) { _m3 = false; }
try { _lq.setInPoint(rtPile(_m4)); _lq.setOutPoint(rtPile(_m5)); } catch (_m7) {}
_lz = _ly.getFiles("*." + _lu); _lz.sort(function (_m8, _m9) { return parseInt(_m8.name.replace(/\D/g, ""), 10) - parseInt(_m9.name.replace(/\D/g, ""), 10); });
if (_lv && !_lz.length && _lw !== rtPreset(_lu)) { for (_m0 in RT_SUITE) if (RT_SUITE[_m0] === _lw) RT_SUITE[_m0] = null; return rtSuite(_lq, _lr, _ls, _lt, _lu); }
if (_lz.length !== _ls) _m3 = false;
for (_m1 = 0; _m1 < _lz.length; _m1++) {
if (!_m3 || !_lt[_m1]) { _lz[_m1].remove(); continue; }
_m2 = new File(_lt[_m1] + "." + _lu); if (_m2.exists) _m2.remove(); if (!_lz[_m1].copy(_m2.fsName)) _m3 = false; _lz[_m1].remove();
}
_ly.remove(); return _m3;
} catch (_ma) { return false; }
}
function rtPhotoPng(_mb) {
var _mc = app.project.activeSequence; if (rtSuite(_mc, Number(_mc.getPlayerPosition().ticks), 1, [_mb], "png")) return;
var _md = new File(_mb).fsName, _me = new File(_md + ".png"), _mf = [_md, _md + ".png", _mb], _mg, _mh, _mi, _mj, _mk; if (_me.exists) _me.remove(); app.enableQE();
for (_mg = 0; _mg < _mf.length; _mg++) {
try { var _ml = qe.project.getActiveSequence(); _ml.exportFramePNG(_ml.CTI.timecode, _mf[_mg]); } catch (_mm) { if (_mg === _mf.length - 1) throw _mm; }
for (_mh = 0; _mh < 8; _mh++) {
if (_me.exists && _me.length > 0) return;
_mj = [_md, _md + ".png.png"]; for (_mi = 0; _mi < 2; _mi++) { _mk = new File(_mj[_mi]); if (_mk.exists && _mk.length > 0 && _mk.rename(_me.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _me.parent.fsName);
}
function rtImages(_mn) {
var _mo = app.project.activeSequence, _mp = null, _mq = [];
function _mr() { for (var _n0 = 0; _n0 < _mq.length; _n0++) _mq[_n0].disabled = false; if (_mp !== null) _mo.setPlayerPosition(String(_mp)); }
try {
var _ms = eval("(" + rtInfo() + ")"); if (_ms.err) return "ERR:" + _ms.err; if (!_ms.coupe) { if (_ms.sousPiste < 0) return "ERR:pas de plan"; _ms.coupe = _ms.pos; }
for (var _mt = 0; _mt < _mo.videoTracks.numTracks; _mt++) for (var _mu = 0; _mu < _mo.videoTracks[_mt].clips.numItems; _mu++) { var _mv = _mo.videoTracks[_mt].clips[_mu]; if (rtEstRed(_mv) && !_mv.disabled && Math.abs(Number(_mv.start.ticks) - Number(_ms.coupe)) < RT_TICKS * 20) { _mv.disabled = true; _mq.push(_mv); } }
app.enableQE(); _mp = _mo.getPlayerPosition().ticks;
var _mw = Number(_mo.timebase), _mx = Number(_ms.coupe);
var _my = [_mx - _mw * Math.max(1, Math.min(Math.round(_ms.fps * .28), _ms.avant - 1)), _mx + _mw * Math.max(0, Math.min(Math.round(_ms.fps * .8), _ms.apres - 2))];
if (_ms.avant < 1) _my[0] = _my[1];
for (var _mz = 0; _mz < 2; _mz++) { _mo.setPlayerPosition(String(Math.round(_my[_mz]))); rtPhotoPng(_mn + "/red-apercu-" + (_mz ? "b" : "a")); }
_mr();
return "OK";
} catch (_n1) { _mr(); return "ERR:" + _n1.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_n2) { return _n2.name.indexOf(CO_BASE) === 0 && rtAdj(_n2); }
function coEstStyle(_n3) { return _n3.name.indexOf(CO_NOM) === 0 && rtAdj(_n3); }
function coNotre(_n4) {
for (var _n5 = 0; _n5 < _n4.components.numItems; _n5++) { var _n6 = _n4.components[_n5]; if (_n6.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_n6.properties[113].getValue()) - CO_MARQUE) < 0.01) return _n6; } catch (_n7) {} }
return null;
}
function coPlan(_n8, _n9) { var _na = app.project.activeSequence.videoTracks[_n8]; if (!_na) return null; for (var _nb = 0; _nb < _na.clips.numItems; _nb++) if (String(_na.clips[_nb].start.ticks) === String(_n9)) return _na.clips[_nb]; return null; }
function coQe(_nc, _nd) { app.enableQE(); var _ne = qe.project.getActiveSequence().getVideoTrackAt(_nc); for (var _nf = 0; _nf < _ne.numItems; _nf++) { var _ng = _ne.getItemAt(_nf); if (_ng && _ng.type === "Clip" && String(_ng.start.ticks) === String(_nd)) return _ng; } return null; }
function coEffet(_nh) { app.enableQE(); var _ni = qe.project.getVideoEffectList(), _nj, _nk; for (_nk = 0; _nk < _nh.length; _nk++) for (_nj = 0; _nj < _ni.length; _nj++) if ((typeof _ni[_nj] === "string" ? _ni[_nj] : _ni[_nj].name) === _nh[_nk]) return _nh[_nk]; return null; }
function coFilme(_nl) {
if (rtAdj(_nl) || rtOff(_nl) || rtEstRed(_nl) || lumEst(_nl) || poEst(_nl)) return false;
try { var _nm = _nl.projectItem; if (!_nm) return false; return _nm.isSequence() || _nm.getMediaPath() !== ""; } catch (_nn) { return false; }
}
function coListe(_no) {
try {
var _np = app.project.activeSequence; if (!_np) return rtJson({ err: "Ouvre une séquence d'abord." });
var _nq = [], _nr, _ns, _nt = 0, _nu = null, _nv = null;
for (_nr = 0; _nr < _np.videoTracks.numTracks; _nr++) {
var _nw = _np.videoTracks[_nr];
for (_ns = 0; _ns < _nw.clips.numItems; _ns++) {
var _nx = _nw.clips[_ns]; if (coEstStyle(_nx)) { _nu = _nx.name; continue; } if (coEstBase(_nx)) { _nv = Math.round(_nx.components[0].properties[0].getValue()); continue; }
if (!coFilme(_nx)) continue; if (Number(_nx.end.ticks) > _nt) _nt = Number(_nx.end.ticks);
if (_nw.isMuted() || _nw.isLocked() || (_no && !_nx.isSelected())) continue;
_nq.push({ p: _nr, s: String(_nx.start.ticks), e: String(_nx.end.ticks), nom: _nx.name, m: _nx.projectItem.nodeId, fait: coNotre(_nx) ? true : false });
}
}
_nq.sort(function (_ny, _nz) { return Number(_ny.s) - Number(_nz.s) || _ny.p - _nz.p; });
return rtJson({ id: _np.sequenceID, nom: _np.name, w: Number(_np.frameSizeHorizontal), h: Number(_np.frameSizeVertical), pos: String(_np.getPlayerPosition().ticks), fin: String(_nt), style: _nu, base: _nv, modele: rtModele(_np) ? true : false, plans: _nq });
} catch (_o0) { return rtJson({ err: _o0.toString() + " (ligne " + _o0.line + ")" }); }
}
function coEcrit(_o1, _o2, _o3, _o4) {
var _o5 = coNotre(_o1), _o6;
if (!_o5) {
var _o7 = _o1.components.numItems, _o8 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _o9 = coQe(_o2, _o3);
if (!_o8 || !_o9) return "ERR:Effet Couleur Lumetri introuvable.";
_o9.addVideoEffect(qe.project.getVideoEffectByName(_o8));
if (_o1.components.numItems !== _o7 + 1 || _o1.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_o5 = _o1.components[2]; _o5.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_o1)) return "ERR:Effet non reconnu.";
}
for (_o6 = 0; _o6 < _o4.length; _o6++) _o5.properties[_o4[_o6][0]].setValue(_o4[_o6][1], false);
return "OK";
}
function coRegle(_oa, _ob, _oc, _od) {
try { var _oe = app.project.activeSequence; if (!_oe || _oe.sequenceID !== _oa) return "ERR:La séquence a changé."; var _of = coPlan(_ob, _oc); if (!_of) return "ERR:Plan introuvable."; return coEcrit(_of, _ob, _oc, _od); } catch (_og) { return "ERR:" + _og.toString(); }
}
function coRendu(_oh, _oi, _oj, _ok, _ol) {
var _om = app.project.activeSequence, _on = [], _oo = "OK";
try {
if (!_om || _om.sequenceID !== _oh) return "ERR:La séquence a changé."; var _op = coPlan(_oi, _oj); if (!_op) return "ERR:Plan introuvable.";
if (_ok) { _oo = coEcrit(_op, _oi, _oj, _ok); if (_oo !== "OK") return _oo; }
var _oq = Number(_om.timebase), _or = Number(_op.start.ticks) + Math.floor((Number(_op.end.ticks) - Number(_op.start.ticks)) / _oq / 2) * _oq;
for (var _os = _oi + 1; _os < _om.videoTracks.numTracks; _os++) for (var _ot = 0; _ot < _om.videoTracks[_os].clips.numItems; _ot++) { var _ou = _om.videoTracks[_os].clips[_ot]; if (Number(_ou.start.ticks) <= _or && Number(_ou.end.ticks) > _or && !rtOff(_ou) && !coEstBase(_ou)) { _ou.disabled = true; _on.push(_ou); } }
app.enableQE(); _om.setPlayerPosition(String(_or)); rtPhotoPng(_ol);
} catch (_ow) { _oo = "ERR:" + _ow.toString(); }
for (var _ov = 0; _ov < _on.length; _ov++) try { _on[_ov].disabled = false; } catch (_ox) {}
return _oo;
}
function coImage(_oy) {
var _oz = app.project.activeSequence, _p0 = [], _p1 = "OK", _p2, _p3; if (!_oz) return "ERR:Ouvre une séquence d'abord.";
try {
for (_p2 = 0; _p2 < _oz.videoTracks.numTracks; _p2++) for (_p3 = 0; _p3 < _oz.videoTracks[_p2].clips.numItems; _p3++) { var _p4 = _oz.videoTracks[_p2].clips[_p3]; if (coEstStyle(_p4) && !rtOff(_p4)) { _p4.disabled = true; _p0.push(_p4); } }
rtPhotoPng(_oy);
} catch (_p5) { _p1 = "ERR:" + _p5.toString(); }
for (_p3 = 0; _p3 < _p0.length; _p3++) try { _p0[_p3].disabled = false; } catch (_p6) {}
return _p1;
}
function coPos() { try { var _p7 = app.project.activeSequence; return _p7 ? "OK:" + _p7.sequenceID + "|" + _p7.getPlayerPosition().ticks : "NON"; } catch (_p8) { return "NON"; } }
function coVue(_p9) { try { var _pa = app.project.activeSequence; if (!_pa) return "NON"; app.enableQE(); lumPhoto(_p9); var _pb = coTrouveStyle(_pa); return "OK:" + (_pb && !rtOff(_pb.c) ? 1 : 0); } catch (_pc) { return "ERR:" + _pc.toString(); } }
function coVa(_pd) { try { app.project.activeSequence.setPlayerPosition(String(_pd)); return "OK"; } catch (_pe) { return "ERR:" + _pe.toString(); } }
function coEnleve(_pf) {
try {
var _pg = app.project.activeSequence, _ph = 0, _pi = 0, _pj, _pk, _pl; if (!_pg) return "ERR:Ouvre une séquence d'abord.";
for (_pj = 0; _pj < _pg.videoTracks.numTracks; _pj++) for (_pk = 0; _pk < _pg.videoTracks[_pj].clips.numItems; _pk++) {
var _pm = _pg.videoTracks[_pj].clips[_pk], _pn; if (rtAdj(_pm) || (_pf && !_pm.isSelected())) continue; _pn = coNotre(_pm); if (!_pn) continue;
var _po = -1; for (_pl = 0; _pl < _pm.components.numItems; _pl++) if (_pm.components[_pl].matchName === CO_LUM) { _po++; var _pp = _pm.components[_pl]; if (Math.abs(Number(_pp.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _pq = coQe(_pj, _pm.start.ticks), _pr = -1, _ps = _pm.components.numItems;
for (_pl = 0; _pq && _pl < _pq.numComponents; _pl++) { var _pt = _pq.getComponentAt(_pl); if (_pt && /Lumetri/.test(String(_pt.name))) { _pr++; if (_pr === _po) { try { _pt.remove(); } catch (_pv) {} break; } } }
if (_pm.components.numItems < _ps && !coNotre(_pm)) { _ph++; continue; }
_pn = coNotre(_pm); if (_pn) { var _pu = [14, 15, 19, 20, 21, 22, 24]; for (_pl = 0; _pl < _pu.length; _pl++) _pn.properties[_pu[_pl]].setValue(0, false); _pi++; }
}
return "OK:" + _ph + "/" + _pi;
} catch (_pw) { return "ERR:" + _pw.toString() + " (ligne " + _pw.line + ")"; }
}
function coVoir(_px) {
try { var _py = app.project.activeSequence, _pz = 0; for (var _q0 = 0; _q0 < _py.videoTracks.numTracks; _q0++) for (var _q1 = 0; _q1 < _py.videoTracks[_q0].clips.numItems; _q1++) { var _q2 = _py.videoTracks[_q0].clips[_q1]; if (coEstStyle(_q2)) { _q2.disabled = !_px; _pz++; } } return "OK:" + _pz; } catch (_q3) { return "ERR:" + _q3.toString(); }
}
function coLutCherche() { try { var _q4 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _q5, _q6; for (_q5 = 0; _q5 < _q4.length; _q5++) { var _q7 = new Folder(_q4[_q5]).getFiles("*.cube"), _q8 = null; for (_q6 = 0; _q7 && _q6 < _q7.length; _q6++) if (!/^\._/.test(_q7[_q6].name) && /v-?709/i.test(decodeURI(_q7[_q6].name)) && !_q8) _q8 = _q7[_q6]; if (_q8) return "OK:" + _q8.fsName; } return "OK:"; } catch (_q9) { return "OK:"; } }
function coBaseModele(_qa) { var _qb = rtDossier(false); if (!_qb) return null; for (var _qc = 0; _qc < _qb.children.numItems; _qc++) if (_qb.children[_qc].name === _qa) return _qb.children[_qc]; return null; }
function coBasePret(_qd) { return coBaseModele(_qd) ? "OK:1" : "OK:0"; }
function coBaseImport(_qe, _qf) {
var _qg = app.project.activeSequence.sequenceID;
try {
var _qh = rtDossier(true); app.project.importFiles([_qe], true, _qh, false);
function _qi(_ql) { for (var _qm = _ql.children.numItems - 1; _qm >= 0; _qm--) { var _qn = _ql.children[_qm]; if (_qn.type === 2) _qi(_qn); else if (_qn.isSequence() && _qn.name === "RED_TMP") { for (var _qo = app.project.sequences.numSequences - 1; _qo >= 0; _qo--) if (app.project.sequences[_qo].projectItem.nodeId === _qn.nodeId) { app.project.deleteSequence(app.project.sequences[_qo]); break; } } else if (_qn.name === _qf && _ql !== _qh) _qn.moveBin(_qh); } }
_qi(_qh); var _qj = app.project.rootItem; for (var _qk = _qj.children.numItems - 1; _qk >= 0; _qk--) if (_qj.children[_qk].name === _qf) _qj.children[_qk].moveBin(_qh);
rtRetour(_qg); return coBaseModele(_qf) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_qp) { rtRetour(_qg); return "ERR:" + _qp.toString() + " (ligne " + _qp.line + ")"; }
}
function coTrouveBase(_qq) { for (var _qr = 0; _qr < _qq.videoTracks.numTracks; _qr++) for (var _qs = 0; _qs < _qq.videoTracks[_qr].clips.numItems; _qs++) if (coEstBase(_qq.videoTracks[_qr].clips[_qs])) return { c: _qq.videoTracks[_qr].clips[_qs], p: _qr }; return null; }
function coBase(_qt) {
var _qu = null;
try {
var _qv = app.project.activeSequence, _qw, _qx, _qy; if (!_qv || _qv.sequenceID !== _qt.id) return "ERR:La séquence a changé."; var _qz = coTrouveBase(_qv), _r0 = _qz ? _qz.c : null, _r1 = Number(_qv.timebase), _r2 = Number(_qt.fin), _r3 = _qz ? _qz.p : -1;
if (_qt.nom && (!_r0 || _r0.projectItem.name !== _qt.nom)) {
var _r4 = coBaseModele(_qt.nom), _r5 = -1; if (!_r4) return "ERR:Calque 709 absent."; if (!(_r2 > 0)) return "ERR:La séquence est vide.";
if (_r0) { _r0.remove(false, false); _r0 = null; }
else {
for (_qx = 0; _qx < _qv.videoTracks.numTracks; _qx++) for (_qw = 0; _qw < _qv.videoTracks[_qx].clips.numItems; _qw++) { _qy = _qv.videoTracks[_qx].clips[_qw]; if (coFilme(_qy) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_qy.projectItem.getMediaPath())) _r5 = _qx; }
if (_r5 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _r3 = _r5 + 1;
if (_r3 >= _qv.videoTracks.numTracks || _qv.videoTracks[_r3].clips.numItems || _qv.videoTracks[_r3].isLocked() || _qv.videoTracks[_r3].isMuted()) { var _r6 = _qv.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _r3, 0); if (_qv.videoTracks.numTracks <= _r6 || _qv.videoTracks[_r3].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_r4.setInPoint(0, 4); _r4.setOutPoint(_r2 / RT_TICKS, 4); _qv.videoTracks[_r3].overwriteClip(_r4, rtT(0)); for (_qw = 0; _qw < _qv.videoTracks[_r3].clips.numItems; _qw++) if (_qv.videoTracks[_r3].clips[_qw].projectItem.name === _qt.nom) _r0 = _qv.videoTracks[_r3].clips[_qw]; if (!_r0) return "ERR:Calque non posé."; _qu = _r0; _r0.name = CO_BASE + " " + _qt.lut;
}
if (!_r0) return "ERR:Pose d'abord la base 709."; if (_r2 > 0 && Math.abs(Number(_r0.end.ticks) - _r2) > _r1 / 2) _r0.end = rtT(_r2);
_r0.components[0].properties[0].setValue(_qt.dose, true); if (rtOff(_r0)) _r0.disabled = false; return "OK:" + (_qu ? 1 : 0);
} catch (_r7) { try { if (_qu) _qu.remove(false, false); } catch (_r8) {} return "ERR:" + _r7.toString() + " (ligne " + _r7.line + ")"; }
}
function coBaseEnleve() { try { var _r9 = app.project.activeSequence, _ra = 0, _rb; while (_ra < 20 && (_rb = coTrouveBase(_r9))) { _rb.c.remove(false, false); _ra++; } return "OK:" + _ra; } catch (_rc) { return "ERR:" + _rc.toString(); } }
function coTrouveStyle(_rd) { for (var _re = _rd.videoTracks.numTracks - 1; _re >= 0; _re--) for (var _rf = 0; _rf < _rd.videoTracks[_re].clips.numItems; _rf++) if (coEstStyle(_rd.videoTracks[_re].clips[_rf])) return { c: _rd.videoTracks[_re].clips[_rf], p: _re }; return null; }
function coStyleEnleve() { try { var _rg = app.project.activeSequence, _rh = 0, _ri; while (_rh < 20 && (_ri = coTrouveStyle(_rg))) { _ri.c.remove(false, false); _rh++; } return "OK:" + _rh; } catch (_rj) { return "ERR:" + _rj.toString(); } }
function coTrouveFx(_rk, _rl) {
for (var _rm = 0; _rm < _rk.components.numItems; _rm++) { var _rn = _rk.components[_rm]; if (_rn.matchName !== _rl.m) continue; if (!_rl.sel || Math.abs(Number(_rn.properties[_rl.sel[0]].getValue()) - _rl.sel[1]) < 1) return { k: _rn, i: _rm }; }
return null;
}
function coPoseFx(_ro, _rp, _rq) {
var _rr = _ro.components.numItems, _rs = coQe(_rp, _ro.start.ticks); if (!_rs) return null; _rs.addVideoEffect(qe.project.getVideoEffectByName(_rq)); return _ro.components.numItems === _rr + 1 ? _ro.components[2] : null;
}
function coRegleFx(_rt, _ru) { var _rv; if (_ru.coul) _rt.properties[_ru.coul[0]].setColorValue(255, _ru.coul[1], _ru.coul[2], _ru.coul[3], false); for (_rv = 0; _rv < _ru.v.length; _rv++) _rt.properties[_ru.v[_rv][0]].setValue(_ru.v[_rv][1], false); }
function coStyle(_rw) {
var _rx = null, _ry = null;
try {
var _rz = app.project.activeSequence, _s0, _s1, _s2, _s3; if (!_rz || _rz.sequenceID !== _rw.id) return "ERR:La séquence a changé.";
_s0 = Number(_rz.timebase); var _s4 = coTrouveStyle(_rz), _s5 = _s4 ? _s4.c : null, _s6 = _rw.fx || [], _s7 = _s4 ? _s4.p : -1, _s8 = 0, _s9 = Number(_rw.fin), _sa = [], _sb, _sc;
if (_s5) {
var _sd = 1e9, _se = false;
for (_s1 = 0; _s1 < _s6.length; _s1++) { _sc = coTrouveFx(_s5, _s6[_s1]); if (_sc) { if (_sc.i > _sd) _se = true; _sd = _sc.i; } }
for (_s1 = 0; _s1 < _s6.length; _s1++) if (_s6[_s1].on && !coTrouveFx(_s5, _s6[_s1])) { if (_s6[_s1].avant) _se = true; for (_s2 = _s1 + 1; _s2 < _s6.length; _s2++) if (coTrouveFx(_s5, _s6[_s2])) _se = true; }
if (_se) { _ry = { d: Number(_s5.start.ticks), f: Number(_s5.end.ticks) }; if (_rz.videoTracks[_s7].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_s5 || _ry) {
var _sf = rtModele(_rz), _sg = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _sh = -1;
if (!_sf) return "ERR:Calque modèle absent."; if (!_sg[0] || !_sg[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_s9 > 0)) return "ERR:La séquence est vide.";
if (_ry) { _s8 = _ry.d; _s9 = _ry.f; _s5.remove(false, false); }
else {
for (_s3 = 0; _s3 < _rz.videoTracks.numTracks; _s3++) if (_rz.videoTracks[_s3].clips.numItems) _sh = _s3;
for (_s3 = _sh + 1; _s3 < _rz.videoTracks.numTracks && _s7 < 0; _s3++) if (!_rz.videoTracks[_s3].isLocked() && !_rz.videoTracks[_s3].isMuted()) _s7 = _s3;
if (_s7 < 0) { var _si = _rz.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _si, 0); if (_rz.videoTracks.numTracks <= _si) return "ERR:Ajoute une piste vidéo en haut."; _s7 = _si; }
}
_sf.setInPoint(0, 4); _sf.setOutPoint((_s9 - _s8) / RT_TICKS, 4); _rz.videoTracks[_s7].overwriteClip(_sf, rtT(_s8)); _s5 = null;
for (_s1 = 0; _s1 < _rz.videoTracks[_s7].clips.numItems; _s1++) if (Math.abs(Number(_rz.videoTracks[_s7].clips[_s1].start.ticks) - _s8) < _s0 / 2) _s5 = _rz.videoTracks[_s7].clips[_s1];
if (!_s5) return "ERR:Calque non posé."; _rx = _s5;
if (Math.abs(Number(_s5.end.ticks) - _s9) > _s0 / 2) _s5.end = rtT(_s9);
_s5.name = CO_NOM;
for (_s1 = 0; _s1 < _s6.length; _s1++) if (_s6[_s1].avant && _s6[_s1].on) { _sb = coEffet(_s6[_s1].noms); if (_sb) coPoseFx(_s5, _s7, _sb); }
if (!coPoseFx(_s5, _s7, _sg[0]) || !coPoseFx(_s5, _s7, _sg[1])) { _s5.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _sj = null, _sk = null; for (_s2 = 0; _s2 < _s5.components.numItems; _s2++) { if (_s5.components[_s2].matchName === CO_CDL) _sj = _s5.components[_s2]; if (_s5.components[_s2].matchName === CO_LUM) _sk = _s5.components[_s2]; }
if (!_sj || !_sk) { if (_rx) _rx.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_s1 = 0; _s1 < _rw.cdl.length; _s1++) _sj.properties[_s1].setValue(_rw.cdl[_s1], false);
for (_s1 = 0; _s1 < _rw.lum.length; _s1++) _sk.properties[_rw.lum[_s1][0]].setValue(_rw.lum[_s1][1], false);
for (_s1 = 0; _s1 < _s6.length; _s1++) {
_sc = coTrouveFx(_s5, _s6[_s1]); if (!_sc && !_s6[_s1].on) continue;
if (!_sc) { _sb = coEffet(_s6[_s1].noms); _s2 = _sb ? coPoseFx(_s5, _s7, _sb) : null; if (!_s2) { _sa.push(_s6[_s1].k); continue; } } else _s2 = _sc.k;
coRegleFx(_s2, _s6[_s1]);
}
_s5.components[0].properties[0].setValue(_rw.force, true); _s5.name = _rw.nom; if (rtOff(_s5)) _s5.disabled = false;
return "OK:" + Math.round(Number(_s5.end.ticks) / _s0) + "/" + Math.round(Number(_rw.fin) / _s0) + "/" + _sa.join(",");
} catch (_sl) { try { if (_rx) _rx.remove(false, false); } catch (_sm) {} return "ERR:" + _sl.toString() + " (ligne " + _sl.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_sn) {
var _so = app.project.rootItem, _sp = null, _sq, _sr = new File(_sn).fsName; for (_sq = 0; _sq < _so.children.numItems; _sq++) if (_so.children[_sq].name === "RED SFX" && _so.children[_sq].type === 2) _sp = _so.children[_sq];
if (!_sp) _sp = _so.createBin("RED SFX");
function _ss() { for (var _su = _sp.children.numItems - 1; _su >= 0; _su--) try { if (new File(_sp.children[_su].getMediaPath()).fsName === _sr) return _sp.children[_su]; } catch (_sv) {} return null; }
var _st = _ss(); if (_st) return _st; if (!new File(_sn).exists) return null; app.project.importFiles([_sr], true, _sp, false); return _ss();
}
function sfxTrouve(_sw, _sx, _sy) { if (_sx >= _sw.audioTracks.numTracks) return null; var _sz = _sw.audioTracks[_sx].clips; for (var _t0 = 0; _t0 < _sz.numItems; _t0++) if (String(_sz[_t0].start.ticks) === String(_sy) && _sz[_t0].name.indexOf(SFX_NOM) === 0) return _sz[_t0]; return null; }
function sfxPose(_t1) {
var _t2 = null;
try {
var _t3 = app.project.activeSequence, _t4, _t5; if (!_t3) return "ERR:Ouvre une séquence d'abord."; if (_t1.seq && _t1.seq !== _t3.sequenceID) return "ERR:La séquence a changé.";
var _t6 = sfxItem(_t1.f); if (!_t6) return "ERR:Son introuvable : " + _t1.nom;
var _t7 = Number(_t3.timebase), _t8 = RT_TICKS, _t9 = Number(_t1.cible), _ta = _t9 - _t1.pic / _t1.v * _t8, _tb = 0; if (_ta < 0) { _tb = -_ta / _t8 * _t1.v; _ta = 0; }
_ta = Math.round(_ta / _t7) * _t7; var _tc = _ta + (_t1.fin - _tb) / _t1.v * _t8, _td = _t7 * 4, _te = _ta + (_t1.duree - _tb) * _t8; if (_tc - _ta < _t7 * 2) return "ERR:Son trop court à cet endroit.";
var _tf = _t1.ancien ? sfxTrouve(_t3, _t1.ancien.piste, _t1.ancien.start) : null, _tg = _tf ? _t1.ancien.piste : -1; if (_tf) _tf.remove(false, false);
function _th(_tr) { var _ts = _t3.audioTracks[_tr]; try { if (_ts.isLocked() || _ts.isMuted()) return false; } catch (_tu) {} for (var _tt = 0; _tt < _ts.clips.numItems; _tt++) if (Number(_ts.clips[_tt].start.ticks) < Math.max(_tc, _te) + _td && Number(_ts.clips[_tt].end.ticks) > _ta - _td) return false; return true; }
var _ti = _tg >= 0 && _th(_tg) ? _tg : -1; for (_t5 = 1; _t5 < _t3.audioTracks.numTracks && _ti < 0; _t5++) if (_th(_t5)) _ti = _t5;
app.enableQE(); if (_ti < 0) { var _tj = _t3.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _tj); if (_t3.audioTracks.numTracks <= _tj) return "ERR:Ajoute une piste audio libre."; _ti = _tj; }
_t6.setInPoint(_tb, 4); _t6.setOutPoint(_t1.duree, 4); var _tk = _t3.audioTracks[_ti]; _tk.overwriteClip(_t6, rtT(_ta));
for (_t4 = 0; _t4 < _tk.clips.numItems; _t4++) if (Math.abs(Number(_tk.clips[_t4].start.ticks) - _ta) < _t7 / 2) _t2 = _tk.clips[_t4]; if (!_t2) return "ERR:Son non posé.";
_t2.name = SFX_NOM + _t1.nom; var _tl = 1;
if (Math.abs(_t1.v - 1) > 0.004) {
var _tm = qe.project.getActiveSequence().getAudioTrackAt(_ti), _tn = null; for (_t4 = 0; _t4 < _tm.numItems; _t4++) { var _to = _tm.getItemAt(_t4); if (_to && _to.type === "Clip" && String(_to.start.ticks) === String(_t2.start.ticks)) _tn = _to; }
if (_tn) _tn.setSpeed(_t1.v, "", false, _t1.ton === true, false);
for (_t4 = 0; _t4 < _tk.clips.numItems; _t4++) if (Math.abs(Number(_tk.clips[_t4].start.ticks) - _ta) < _t7 / 2) _t2 = _tk.clips[_t4];
_tl = Number(_t2.getSpeed()) || 1; if (Math.abs(_tl - 1) < 0.004 && _tn) _tl = _t1.v;
}
_t2.end = rtT(Number(_t2.start.ticks) + Math.max(_t7, Math.round((_t1.fin - _tb) / _tl * _t8 / _t7) * _t7));
var _tp = _t9 - (Number(_t2.start.ticks) + (_t1.pic - _tb) / _tl * _t8); if (!_tb && Math.abs(_tp) > _t7 / 2 && Math.abs(_tp) < _td) { var _tq = new Time(); _tq.ticks = String(Math.round(_tp / _t7) * _t7); _t2.move(_tq); }
_t2.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _t1.db) - 15) / 20), true);
return "OK:" + _ti + "/" + _t2.start.ticks + "/" + Math.round((Number(_t2.start.ticks) + (_t1.pic - _tb) / _tl * _t8 - _t9) / _t8 * 1000) + "/" + Math.round(_tl * 100);
} catch (_tv) { try { if (_t2) _t2.remove(false, false); } catch (_tw) {} return "ERR:" + _tv.toString() + " (ligne " + _tv.line + ")"; }
}
function sfxEnleve(_tx) {
try {
var _ty = app.project.activeSequence, _tz = 0, _u0, _u1, _u2; if (!_ty) return "ERR:Ouvre une séquence d'abord.";
if (_tx) { for (_u0 = 0; _u0 < _tx.length; _u0++) { _u2 = sfxTrouve(_ty, _tx[_u0][0], _tx[_u0][1]); if (_u2) { _u2.remove(false, false); _tz++; } } return "OK:" + _tz; }
var _u3 = Number(_ty.getPlayerPosition().ticks); for (_u1 = _ty.audioTracks.numTracks - 1; _u1 >= 0 && !_tz; _u1--) for (_u0 = 0; _u0 < _ty.audioTracks[_u1].clips.numItems; _u0++) { _u2 = _ty.audioTracks[_u1].clips[_u0]; if (_u2.name.indexOf(SFX_NOM) === 0 && Number(_u2.start.ticks) <= _u3 && Number(_u2.end.ticks) > _u3) { _u2.remove(false, false); _tz++; break; } }
return "OK:" + _tz;
} catch (_u4) { return "ERR:" + _u4.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_u5) { return _u5.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_u6, _u7) {
for (var _u8 = _u6.videoTracks.numTracks - 1; _u8 >= 0; _u8--) { var _u9 = _u6.videoTracks[_u8]; if (_u9.isMuted()) continue; for (var _ua = 0; _ua < _u9.clips.numItems; _ua++) { var _ub = _u9.clips[_ua]; if (Number(_ub.start.ticks) <= _u7 && Number(_ub.end.ticks) > _u7 && !lumEst(_ub) && coFilme(_ub)) return { c: _ub, p: _u8 }; } }
return null;
}
function lumFiche(_uc, _ud, _ue) { return { p: _ue, s: String(_ud.start.ticks), e: String(_ud.end.ticks), nom: _ud.name }; }
function lumPlan(_uf) {
try {
var _ug = app.project.activeSequence; if (!_ug) return rtJson({ err: "Ouvre une séquence d'abord." });
var _uh = Number(_ug.getPlayerPosition().ticks), _ui = [], _uj, _uk, _ul, _um = null, _un = 0, _uo;
for (_uj = 0; _uj < _ug.videoTracks.numTracks; _uj++) for (_uk = 0; _uk < _ug.videoTracks[_uj].clips.numItems; _uk++) { _ul = _ug.videoTracks[_uj].clips[_uk]; if (!_ul.isSelected()) continue; if (lumEst(_ul)) { _un++; _um = { piste: _uj, start: String(_ul.start.ticks), nom: _ul.name }; } else if (_uf && coFilme(_ul)) _ui.push(lumFiche(_ug, _ul, _uj)); }
if (!_uf) { _uo = lumDansPlan(_ug, _uh); if (_uo) _ui.push(lumFiche(_ug, _uo.c, _uo.p)); }
var _up = ""; try { _up = new File(app.project.path).parent.fsName; } catch (_uq) {}
return rtJson({ id: _ug.sequenceID, w: Number(_ug.frameSizeHorizontal), h: Number(_ug.frameSizeVertical), im: Number(_ug.timebase), fps: RT_TICKS / Number(_ug.timebase), pos: String(_uh), dossier: _up, lum: _un === 1 ? _um : null, plans: _ui });
} catch (_ur) { return rtJson({ err: _ur.toString() + " (ligne " + _ur.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_us, _ut) {
var _uu = app.project.activeSequence; if (rtSuite(_uu, Number(_uu.getPlayerPosition().ticks), 1, [_us], "jpg", !_ut)) return;
if (lumJpg) { try {
var _uv = new File(_us).fsName, _uw = new File(_uv + ".jpg"), _ux, _uy = new File(_uv), _uz = qe.project.getActiveSequence(); if (_uw.exists) _uw.remove(); _uz.exportFrameJPEG(_uz.CTI.timecode, _uv);
for (_ux = 0; _ux < 8; _ux++) { if (_uw.exists && _uw.length > 0) return; if (_uy.exists && _uy.length > 0 && _uy.rename(_uw.name)) return; $.sleep(40); }
} catch (_v0) {} lumJpg = false; }
rtPhotoPng(_us);
}
function lumPhotos(_v1, _v2, _v3, _v4, _v5) {
var _v6 = app.project.activeSequence, _v7 = [], _v8 = "OK", _v9, _va = null, _vb, _vc, _vd;
try {
if (!_v6 || _v6.sequenceID !== _v1) return "ERR:La séquence a changé."; var _ve = coPlan(_v2, _v3); if (!_ve) return "ERR:Le plan a bougé, recommence.";
var _vf = Number(_v6.timebase), _vg = Number(_ve.start.ticks), _vh = _vg + _v4[0] * _vf, _vi = _vg + (_v4[_v4.length - 1] + 1) * _vf; _va = _v6.getPlayerPosition().ticks;
for (_vb = _v2 + 1; _vb < _v6.videoTracks.numTracks; _vb++) for (_vc = 0; _vc < _v6.videoTracks[_vb].clips.numItems; _vc++) { _v9 = _v6.videoTracks[_vb].clips[_vc]; if (Number(_v9.start.ticks) < _vi && Number(_v9.end.ticks) > _vh && !rtOff(_v9) && !coEstBase(_v9)) { _v9.disabled = true; _v7.push(_v9); } }
app.enableQE(); var _vj = _v4[_v4.length - 1] - _v4[0] + 1, _vk = []; for (_vc = 0; _vc < _vj; _vc++) _vk.push(null); for (_vc = 0; _vc < _v4.length; _vc++) _vk[_v4[_vc] - _v4[0]] = _v5 + _v4[_vc];
if (_vj > 3 * _v4.length || !rtSuite(_v6, _vh, _vj, _vk, "jpg", true)) for (_vc = 0; _vc < _v4.length; _vc++) { _v6.setPlayerPosition(String(_vg + _v4[_vc] * _vf)); lumPhoto(_v5 + _v4[_vc]); }
} catch (_vl) { _v8 = "ERR:" + _vl.toString(); }
for (_vd = 0; _vd < _v7.length; _vd++) try { _v7[_vd].disabled = false; } catch (_vm) {}
if (_va !== null) try { _v6.setPlayerPosition(String(_va)); } catch (_vn) {}
return _v8;
}
function lumItem(_vo) {
var _vp = app.project.rootItem, _vq = null, _vr, _vs = new File(_vo).fsName; for (_vr = 0; _vr < _vp.children.numItems; _vr++) if (_vp.children[_vr].name === "RED LUMIÈRES" && _vp.children[_vr].type === 2) _vq = _vp.children[_vr];
if (!_vq) _vq = _vp.createBin("RED LUMIÈRES");
function _vt() { for (var _vv = _vq.children.numItems - 1; _vv >= 0; _vv--) try { if (new File(_vq.children[_vv].getMediaPath()).fsName === _vs) return _vq.children[_vv]; } catch (_vw) {} return null; }
var _vu = _vt(); if (_vu) return _vu; if (!new File(_vo).exists) return null; app.project.importFiles([_vs], true, _vq, false); return _vt();
}
function lumTrouve(_vx, _vy) { if (!_vy || _vy.piste >= _vx.videoTracks.numTracks) return null; var _vz = _vx.videoTracks[_vy.piste].clips; for (var _w0 = 0; _w0 < _vz.numItems; _w0++) if (String(_vz[_w0].start.ticks) === String(_vy.start) && lumEst(_vz[_w0])) return _vz[_w0]; return null; }
function lumPose(_w1) {
var _w2 = null;
try {
var _w3 = app.project.activeSequence, _w4, _w5, _w6; if (!_w3 || _w3.sequenceID !== _w1.id) return "ERR:La séquence a changé."; var _w7 = coPlan(_w1.p, _w1.s); if (!_w7) return "ERR:Le plan a bougé, recommence.";
var _w8 = _w1.suite ? poItem(_w1.f, true, RT_TICKS / Number(_w3.timebase)) : lumItem(_w1.f); if (!_w8) return "ERR:Image de lumière introuvable.";
var _w9 = Number(_w3.timebase), _wa = Number(_w7.start.ticks), _wb = Number(_w7.end.ticks), _wc = lumTrouve(_w3, _w1.ancien), _wd = _wc ? _w1.ancien.piste : -1; if (_wc) _wc.remove(false, false);
_w8.setInPoint(0, 4); _w8.setOutPoint((_wb - _wa - _w9 / 4) / RT_TICKS, 4); var _we = _wb;
function _wf(_wo) { var _wp = _w3.videoTracks[_wo]; if (_wp.isLocked() || _wp.isMuted()) return false; for (var _wq = 0; _wq < _wp.clips.numItems; _wq++) if (Number(_wp.clips[_wq].start.ticks) < Math.max(_wb, _we) - _w9 / 2 && Number(_wp.clips[_wq].end.ticks) > _wa + _w9 / 2) return false; return true; }
var _wg = _wd > _w1.p && _wf(_wd) ? _wd : -1; for (_w5 = _w1.p + 1; _w5 < _w3.videoTracks.numTracks && _wg < 0; _w5++) if (_wf(_w5)) _wg = _w5;
if (_wg < 0) { app.enableQE(); var _wh = _w3.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _wh, 0); if (_w3.videoTracks.numTracks <= _wh) return "ERR:Ajoute une piste vidéo libre au-dessus."; _wg = _wh; }
var _wi = _w3.videoTracks[_wg]; _wi.overwriteClip(_w8, rtT(_wa)); for (_w6 = 0; _w6 < _wi.clips.numItems; _w6++) if (Math.abs(Number(_wi.clips[_w6].start.ticks) - _wa) < _w9 / 2) _w2 = _wi.clips[_w6]; if (!_w2) return "ERR:Lumière non posée.";
_w2.end = rtT(_wb); if (Math.abs(Number(_w2.end.ticks) - _wb) > _w9) { _w2.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_w2.name = LUM_NOM + _w1.nom; var _wj = _w2.components[0], _wk = _w2.components[1], _wl = Number(_w2.inPoint.ticks);
_wj.properties[1].setValue(22, false); _wk.properties[1].setValue(_w1.ech, false); _wk.properties[4].setValue(_w1.rot, false);
function _wm(_wr, _ws, _wt) { if (_ws.length === 1) { _wr.setValue(_wt(_ws[0]), false); return; } _wr.setTimeVarying(true); for (var _wu = 0; _wu < _ws.length; _wu++) { var _wv = new Time(); _wv.ticks = String(Math.round(_wl + _ws[_wu][0] * _w9)); _wr.addKey(_wv); _wr.setValueAtKey(_wv, _wt(_ws[_wu]), _wu === _ws.length - 1); } }
_wm(_wj.properties[0], _w1.V, function (_ww) { return _ww[1]; }); _wm(_wk.properties[0], _w1.P, function (_wx) { return [_wx[1], _wx[2]]; });
try { var _wn = _w3.getSelection(); for (_w4 = 0; _wn && _w4 < _wn.length; _w4++) _wn[_w4].setSelected(false, false); _w2.setSelected(false, true); } catch (_wy) {}
return "OK:" + _wg + "/" + _w2.start.ticks;
} catch (_wz) { try { if (_w2) _w2.remove(false, false); } catch (_x0) {} return "ERR:" + _wz.toString() + " (ligne " + _wz.line + ")"; }
}
function lumEnleve() {
try {
var _x1 = app.project.activeSequence, _x2 = 0, _x3, _x4, _x5; if (!_x1) return "ERR:Ouvre une séquence d'abord."; var _x6 = Number(_x1.getPlayerPosition().ticks);
for (_x3 = _x1.videoTracks.numTracks - 1; _x3 >= 0; _x3--) for (_x4 = _x1.videoTracks[_x3].clips.numItems - 1; _x4 >= 0; _x4--) { _x5 = _x1.videoTracks[_x3].clips[_x4]; if (lumEst(_x5) && _x5.isSelected()) { _x5.remove(false, false); _x2++; } }
for (_x3 = _x1.videoTracks.numTracks - 1; _x3 >= 0 && !_x2; _x3--) for (_x4 = 0; _x4 < _x1.videoTracks[_x3].clips.numItems; _x4++) { _x5 = _x1.videoTracks[_x3].clips[_x4]; if (lumEst(_x5) && Number(_x5.start.ticks) <= _x6 && Number(_x5.end.ticks) > _x6) { _x5.remove(false, false); _x2++; break; } }
return "OK:" + _x2;
} catch (_x7) { return "ERR:" + _x7.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_x8) { return _x8.name.indexOf(D3_NOM) === 0 || _x8.name.indexOf(D3_FOND) === 0; }
function d3Sous(_x9) {
var _xa = Number(_x9.getPlayerPosition().ticks), _xb, _xc, _xd, _xe, _xf = null, _xg = null;
for (_xe = 0; _xe < 2 && !_xf; _xe++) for (_xb = _x9.videoTracks.numTracks - 1; _xb >= 0 && !_xf; _xb--) for (_xc = 0; _xc < _x9.videoTracks[_xb].clips.numItems; _xc++) { _xd = _x9.videoTracks[_xb].clips[_xc]; if (_xd.name.indexOf(D3_NOM) === 0 && (_xe ? Number(_xd.start.ticks) <= _xa && Number(_xd.end.ticks) > _xa : _xd.isSelected())) { _xf = { c: _xd, p: _xb }; break; } }
for (_xb = _x9.videoTracks.numTracks - 1, _xe = null; _xb >= 0 && !_xe; _xb--) for (_xc = 0; _xc < _x9.videoTracks[_xb].clips.numItems; _xc++) { _xd = _x9.videoTracks[_xb].clips[_xc]; if (_xd.name.indexOf(D3_FOND) === 0 && _xd.isSelected()) { _xe = _xd; break; } }
if (_xe && !(_xf && _xf.c.isSelected())) for (_xb = 0; _xb < _x9.videoTracks.numTracks; _xb++) for (_xc = 0; _xc < _x9.videoTracks[_xb].clips.numItems; _xc++) { _xd = _x9.videoTracks[_xb].clips[_xc]; if (_xd.name.indexOf(D3_NOM) === 0 && String(_xd.start.ticks) === String(_xe.start.ticks)) _xf = { c: _xd, p: _xb }; }
if (!_xf) return null;
var _xh = [_xf.c], _xi = /\((\d+)\/(\d+)\)$/.exec(_xf.c.name), _xj = true, _xk = _x9.videoTracks[_xf.p].clips, _xl;
while (_xi && _xj) { _xj = false; for (_xc = 0; _xc < _xk.numItems; _xc++) { _xd = _xk[_xc]; _xl = /\((\d+)\/(\d+)\)$/.exec(_xd.name); if (!_xl || _xl[2] !== _xi[2] || _xd.name.indexOf(D3_NOM) !== 0) continue; if (String(_xd.end.ticks) === String(_xh[0].start.ticks) && Number(_xl[1]) === Number(/\((\d+)\//.exec(_xh[0].name)[1]) - 1) { _xh.unshift(_xd); _xj = true; } else if (String(_xd.start.ticks) === String(_xh[_xh.length - 1].end.ticks) && Number(_xl[1]) === Number(/\((\d+)\//.exec(_xh[_xh.length - 1].name)[1]) + 1) { _xh.push(_xd); _xj = true; } } }
for (_xb = _xf.p - 1; _xb >= 0 && !_xg; _xb--) for (_xc = 0; _xc < _x9.videoTracks[_xb].clips.numItems; _xc++) { _xd = _x9.videoTracks[_xb].clips[_xc]; if (_xd.name.indexOf(D3_FOND) === 0 && String(_xd.start.ticks) === String(_xh[0].start.ticks)) { _xg = { c: _xd, p: _xb }; break; } }
return { o: { c: _xh[0], p: _xf.p }, f: _xg, S: _xh };
}
function d3Info() {
try {
var _xm = app.project.activeSequence; if (!_xm) return rtJson({ err: "Ouvre une séquence d'abord." }); var _xn = "", _xo = d3Sous(_xm); try { _xn = new File(app.project.path).parent.fsName; } catch (_xp) {}
return rtJson({ id: _xm.sequenceID, w: Number(_xm.frameSizeHorizontal), h: Number(_xm.frameSizeVertical), fps: RT_TICKS / Number(_xm.timebase), dossier: _xn, sur: _xo ? _xo.o.c.name : "", modele: !!rtModele(_xm) });
} catch (_xq) { return rtJson({ err: _xq.toString() + " (ligne " + _xq.line + ")" }); }
}
function d3Suit(_xr) {
try {
var _xs = app.project.activeSequence, _xt, _xu = null, _xv, _xw; if (!_xs) return "NON"; try { _xt = _xs.getSelection(); if (_xt && _xt.length) _xu = _xt[0]; } catch (_xx) {}
_xv = _xs.sequenceID + "|" + _xs.getPlayerPosition().ticks + "|" + (_xu ? _xu.nodeId + "|" + _xu.start.ticks + "|" + _xt.length : ""); if (_xv === _xr) return "=";
_xw = d3Sous(_xs); return rtJson({ cle: _xv, seq: _xs.sequenceID, pos: _xs.getPlayerPosition().seconds, im: Number(_xs.timebase) / RT_TICKS, sur: _xw ? { id: String(_xw.S[0].nodeId), nom: _xw.S[0].name, t0: _xw.S[0].start.seconds, choisi: !!(_xu && d3Est(_xu)) } : null });
} catch (_xy) { return "NON"; }
}
function d3Audio(_xz, _y0) {
try {
var _y1 = app.project.activeSequence, _y2 = [], _y3 = {}, _y4, _y5, _y6, _y7, _y8, _y9; for (_y4 = 0; _y4 < _y1.audioTracks.numTracks; _y4++) { if (_y1.audioTracks[_y4].isMuted()) continue;
for (_y5 = 0; _y5 < _y1.audioTracks[_y4].clips.numItems; _y5++) { _y6 = _y1.audioTracks[_y4].clips[_y5]; if (_y6.start.seconds >= _y0 || _y6.end.seconds <= _xz || rtOff(_y6)) continue; _y7 = ""; try { _y7 = String(_y6.projectItem.getMediaPath()); } catch (_ya) {} if (!_y7) continue; _y8 = _y7 + "|" + _y6.start.ticks; if (_y3[_y8]) continue; _y3[_y8] = 1; _y9 = 1; try { _y9 = Number(_y6.getSpeed()) || 1; } catch (_yb) {} _y2.push({ f: _y7, a: _y6.start.seconds, b: _y6.end.seconds, e: _y6.inPoint.seconds, v: _y9 }); } }
return rtJson({ L: _y2 });
} catch (_yc) { return "ERR:" + _yc.toString(); }
}
function d3Retire(_yd) { for (var _ye = _yd.S.length - 1; _ye >= 0; _ye--) _yd.S[_ye].remove(false, false); if (_yd.f) _yd.f.c.remove(false, false); }
function d3Item(_yf) {
var _yg = app.project.rootItem, _yh = null, _yi, _yj = new File(_yf).fsName; for (_yi = 0; _yi < _yg.children.numItems; _yi++) if (_yg.children[_yi].name === "RED 3D" && _yg.children[_yi].type === 2) _yh = _yg.children[_yi];
if (!_yh) _yh = _yg.createBin("RED 3D");
function _yk() { for (var _ym = _yh.children.numItems - 1; _ym >= 0; _ym--) try { if (new File(_yh.children[_ym].getMediaPath()).fsName === _yj) return _yh.children[_ym]; } catch (_yn) {} return null; }
var _yl = _yk(); if (_yl) return _yl; if (!new File(_yf).exists) return null; app.project.importFiles([_yj], true, _yh, false); return _yk();
}
function d3Vue(_yo) {
var _yp = app.project.activeSequence, _yq = null, _yr = "OK"; if (!_yp) return "ERR:Ouvre une séquence d'abord.";
try {
var _ys = Number(_yp.timebase), _yt = Number(_yp.getPlayerPosition().ticks), _yu, _yv, _yw, _yx = [], _yy, _yz, _z0, _z1;
for (_yu = 0; _yu < _yp.videoTracks.numTracks; _yu++) for (_yv = 0; _yv < _yp.videoTracks[_yu].clips.numItems; _yv++) { _yw = _yp.videoTracks[_yu].clips[_yv]; if (d3Est(_yw) && !rtOff(_yw)) _yx.push([Number(_yw.start.ticks), Number(_yw.end.ticks)]); }
function _z2(_z3) { for (var _z4 = 0; _z4 < _yx.length; _z4++) if (_yx[_z4][0] <= _z3 && _yx[_z4][1] > _z3) return _yx[_z4]; return null; }
for (_yz = 0; _yz < 2; _yz++) { _yy = _yt; _z0 = 0; while ((_z1 = _z2(_yy)) && _z0++ < 200) _yy = _yz ? _z1[1] : _z1[0] - _ys; if (_yy >= 0 && _yy < Number(_yp.end) && !_z2(_yy)) break; _yy = _yt; }
app.enableQE(); if (_yy !== _yt) { _yq = _yp.getPlayerPosition().ticks; _yp.setPlayerPosition(String(_yy)); }
lumPhoto(_yo);
} catch (_z5) { _yr = "ERR:" + _z5.toString(); }
if (_yq !== null) _yp.setPlayerPosition(_yq);
return _yr;
}
function d3Pistes(_z6, _z7, _z8, _z9) {
var _za = Number(_z6.timebase), _zb = -1, _zc = [], _zd, _ze, _zf;
for (_zd = 0; _zd < _z6.videoTracks.numTracks; _zd++) for (_ze = 0; _ze < _z6.videoTracks[_zd].clips.numItems; _ze++) { _zf = _z6.videoTracks[_zd].clips[_ze]; if (Number(_zf.start.ticks) < _z8 - _za / 2 && Number(_zf.end.ticks) > _z7 + _za / 2) _zb = _zd; }
for (_zd = _zb + 1; _zd < _z6.videoTracks.numTracks && _zc.length < _z9; _zd++) if (!_z6.videoTracks[_zd].isLocked() && !_z6.videoTracks[_zd].isMuted()) _zc.push(_zd);
while (_zc.length < _z9) { app.enableQE(); var _zg = _z6.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _zg, 0); if (_z6.videoTracks.numTracks <= _zg) return null; _zc.push(_zg); }
return _zc;
}
function d3Scene(_zh) {
var _zi = null, _zj;
try {
var _zk = app.project.activeSequence, _zl, _zm; if (!_zk || _zk.sequenceID !== _zh.id) return "ERR:La séquence a changé."; var _zn = d3Item(_zh.fo); if (!_zn) return "ERR:Fichier de la scène introuvable.";
var _zo = Number(_zk.timebase), _zp = Math.round(Number(_zk.getPlayerPosition().ticks) / _zo) - _zh.avance, _zq = _zp * _zo, _zr, _zs, _zt, _zu, _zv;
if (_zh.remplace) { _zm = d3Sous(_zk); if (!_zm) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _zq = Number(_zm.o.c.start.ticks); }
else if (_zp < 0) return "ERR:Il manque " + (-_zp) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_zm) d3Retire(_zm);
_zr = _zq + _zh.n * _zo; _zs = d3Pistes(_zk, _zq, _zr, 1); if (!_zs) return "ERR:Ajoute une piste vidéo libre au-dessus."; _zt = _zk.videoTracks[_zs[0]];
_zn.setInPoint(0, 4); _zn.setOutPoint((_zh.n * _zo - _zo / 4) / RT_TICKS, 4); _zt.overwriteClip(_zn, rtT(_zq)); for (_zj = 0; _zj < _zt.clips.numItems; _zj++) if (Math.abs(Number(_zt.clips[_zj].start.ticks) - _zq) < _zo / 2) _zi = _zt.clips[_zj];
if (!_zi) return "ERR:Scène non posée."; _zi.end = rtT(_zr); if (Math.abs(Number(_zi.end.ticks) - _zr) > _zo) throw new Error("Longueur refusée par Premiere."); _zi.name = D3_NOM + _zh.nom;
if (_zh.fondu > 0) { _zu = _zi.components[0].properties[0]; _zu.setTimeVarying(true); for (_zj = 0; _zj < 2; _zj++) { _zv = new Time(); _zv.ticks = String(Math.round(Number(_zi.inPoint.ticks) + (_zj ? _zh.n - 1 : Math.max(0, _zh.n - 1 - _zh.fondu)) * _zo)); _zu.addKey(_zv); _zu.setValueAtKey(_zv, _zj ? 0 : 100, false); } }
try { var _zw = _zk.getSelection(); for (_zl = 0; _zw && _zl < _zw.length; _zl++) _zw[_zl].setSelected(false, false); } catch (_zx) {} _zi.components[1].properties[1].setValue(_zh.ech, true);
return "OK:" + _zs[0];
} catch (_zy) { if (_zi) try { _zi.remove(false, false); } catch (_zz) {} return "ERR:" + _zy.toString() + " (ligne " + _zy.line + ")"; }
}
function d3Pose(_100) {
var _101 = [];
try {
var _102 = app.project.activeSequence, _103, _104, _105; if (!_102 || _102.sequenceID !== _100.id) return "ERR:La séquence a changé.";
var _106, _107, _108 = _100.ff ? d3Item(_100.ff) : (_100.deco ? rtModele(_102) : null); for (_103 = 0; _103 < _100.L.length; _103++) if (!(_100.L[_103].it = d3Item(_100.L[_103].fo))) return "ERR:Fichier de l'objet introuvable : " + _100.L[_103].nom; if (_100.ff && !_108) return "ERR:Fichier du fond introuvable."; if (_100.deco && !_108) return "ERR:Calque modèle absent."; if (_100.deco) rtRepere(_108);
var _109 = Number(_102.timebase), _10a = RT_TICKS, _10b = Math.round(Number(_102.getPlayerPosition().ticks) / _109) * _109, _10c = _100.n, _10d = null, _10e = [], _10f = [];
if (_100.remplace) { var _10g = d3Sous(_102); if (!_10g) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _10b = Number(_10g.o.c.start.ticks); try { _10d = _10g.o.c.components[1].properties[0].isTimeVarying() ? null : _10g.o.c.components[1].properties[0].getValue(); } catch (_111) {} d3Retire(_10g); }
var _10h = _10b + _10c * _109;
var _10i = _108 ? 2 : 1; _10e = d3Pistes(_102, _10b, _10h, _10i); if (!_10e) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _10j(_112, _113, _114, _115, _116, _117) {
var _118 = _10b + _116 * _109, _119; _119 = _118 + _117 * _109;
_112.setInPoint(_115, 4); _112.setOutPoint(_115 + (_117 * _109 - _109 / 4) / _10a, 4); var _11a = _102.videoTracks[_113], _11b = null, _11c; _11a.overwriteClip(_112, rtT(_118)); for (_11c = 0; _11c < _11a.clips.numItems; _11c++) if (Math.abs(Number(_11a.clips[_11c].start.ticks) - _118) < _109 / 2) _11b = _11a.clips[_11c];
if (!_11b) throw new Error("Objet non posé."); _101.push(_11b); _11b.end = rtT(_119); if (Math.abs(Number(_11b.end.ticks) - _119) > _109) throw new Error("Longueur refusée par Premiere."); _11b.name = _114; return _11b;
}
function _10k(_11d, _11e, _11f) { var _11g = coEffet(RT_FX[_11f][1]), _11h = _11g ? coPoseFx(_11d, _11e, _11g) : null; if (!_11h || _11h.matchName !== RT_FX[_11f][0]) { _10f.push(RT_FX[_11f][1][0]); return null; } return _11h; }
function _10l(_11i) { for (var _11j = 1; _11j < _107.length; _11j++) if (Math.abs(_107[_11j][_11i] - _107[0][_11i]) > 1e-3) return true; return false; }
function _10m(_11k, _11l, _11m, _11n) {
var _11o = Number(_11l.inPoint.ticks), _11p, _11q, _11r = false; for (_11p = 0; _11p < _11m.length; _11p++) if (_10l(_11m[_11p])) _11r = true; if (!_11r) { _11k.setValue(_11n(_107[0]), false); return; }
_11k.setTimeVarying(true); for (_11p = 0; _11p < _107.length; _11p++) { _11q = new Time(); _11q.ticks = String(Math.round(_11o + _107[_11p][0] * _109)); _11k.addKey(_11q); _11k.setValueAtKey(_11q, _11n(_107[_11p]), false); }
}
function _10n(_11s, _11t) { if (!_10l(6) && !(_107[0][6] > 0)) return; var _11u = _10k(_11s, _11t, "teinte"); if (!_11u) return; _11u.properties[0].setColorValue(255, 255, 255, 255, false); _11u.properties[1].setColorValue(255, 255, 255, 255, false); _10m(_11u.properties[2], _11s, [6], function (_11v) { return _11v[6]; }); }
if (_100.deco) {
var _10o = _10j(_108, _10e[0], D3_FOND, RT_REPERE, 0, _10c), _10p;
function _10q(_11w, _11x) { var _11y = Number(_10o.inPoint.ticks), _11z = _100.deco.K, _120, _121; if (_10c < 3) { _11w.setValue(_11x(1), false); return; } _11w.setTimeVarying(true); for (_120 = 0; _120 < _11z.length; _120++) { if (_120 && _120 < _11z.length - 1 && _11z[_120 - 1] === _11z[_120] && _11z[_120 + 1] === _11z[_120]) continue; _121 = new Time(); _121.ticks = String(Math.round(_11y + _120 * _109)); _11w.addKey(_121); _11w.setValueAtKey(_121, _11x(_11z[_120]), false); } }
if (_100.deco.sombre > 0 && (_10p = _10k(_10o, _10e[0], "niveaux"))) { _10q(_10p.properties[2], function (_122) { return 16 * _122 * _100.deco.sombre; }); _10q(_10p.properties[3], function (_123) { return 255 - 239 * _123 * _100.deco.sombre; }); }
if (_100.deco.flou > 0 && (_10p = _10k(_10o, _10e[0], "flou"))) { _10p.properties[2].setValue(true, false); _10q(_10p.properties[0], function (_124) { return _124 * _100.deco.flou; }); }
} else if (_108) { _107 = _100.K; var _10r = _10j(_108, _10e[0], D3_FOND, 0, 0, _10c), _10s = _10r.components[1].properties[1], _10t = Number(_10r.inPoint.ticks), _10u, _10v; _10n(_10r, _10e[0]); if (_10c < 3) _10s.setValue(_100.echF * 1.04, false); else { _10s.setTimeVarying(true); for (_10u = 0; _10u < 2; _10u++) { _10v = new Time(); _10v.ticks = String(Math.round(_10t + _10u * (_10c - 1) * _109)); _10s.addKey(_10v); _10s.setValueAtKey(_10v, _100.echF * (1.04 + _10u * 0.04 * _10c * _109 / _10a), false); } } }
var _10w = _10e[_10i - 1], _10x, _10y;
for (_106 = 0; _106 < _100.L.length; _106++) {
_107 = _100.L[_106].K; _10x = _10j(_100.L[_106].it, _10w, D3_NOM + _100.L[_106].nom, _100.deb || 0, _100.L[_106].d, _100.L[_106].n); _10x.components[1].properties[1].setValue(_100.ech, false); if (_10d) try { _10x.components[1].properties[0].setValue(_10d, false); } catch (_125) {}
if (_100.plein) { if (_10y = _10k(_10x, _10w, "teinte")) { _10y.properties[0].setColorValue(255, _100.plein[0], _100.plein[1], _100.plein[2], false); _10y.properties[1].setColorValue(255, _100.plein[0], _100.plein[1], _100.plein[2], false); _10y.properties[2].setValue(100, false); } }
else if (_100.reflet > 0 && (_10y = _10k(_10x, _10w, "teinte"))) { _10y.properties[0].setColorValue(255, 0, 0, 0, false); _10y.properties[1].setColorValue(255, _100.coul[0], _100.coul[1], _100.coul[2], false); _10y.properties[2].setValue(_100.reflet, false); }
_10n(_10x, _10w);
if (_10l(7) && (_10y = _10k(_10x, _10w, "flou"))) _10m(_10y.properties[0], _10x, [7], function (_126) { return _126[7]; });
if (_100.ombre > 0 && (_10y = _10k(_10x, _10w, "ombre"))) { _10y.properties[0].setColorValue(255, 0, 0, 0, false); _10y.properties[1].setValue(_100.ombre * 2.55, false); _10y.properties[2].setValue(180 - (_100.miroir ? -1 : 1) * (_100.angle || 0), false); _10y.properties[3].setValue(28, false); _10y.properties[4].setValue(60, false); }
if ((_10l(1) || _10l(2) || _10l(3) || _10l(4) || _10l(8) || Math.abs(_107[0][8] - 1) > 0.001 || Math.abs(_107[0][3] - 100) > 0.01 || Math.abs(_107[0][4]) > 0.01 || _107[0][1] || _107[0][2] || _100.miroir) && (_10y = _10k(_10x, _10w, "transfo"))) {
_10y.properties[0].setValue([0.5, 0.5], false); _10y.properties[2].setValue(false, false); _10y.properties[9].setValue(false, false); _10y.properties[10].setValue(200, false);
_10m(_10y.properties[1], _10x, [1, 2], function (_127) { return [0.5 + _127[1], 0.5 + _127[2]]; }); _10m(_10y.properties[3], _10x, [3], function (_128) { return Math.max(0.01, _128[3]); }); _10m(_10y.properties[4], _10x, [3, 8], function (_129) { var _12a = _129[3] * _129[8] * (_100.miroir ? -1 : 1); return Math.abs(_12a) < 0.01 ? 0.01 : _12a; }); _10m(_10y.properties[7], _10x, [4], function (_12b) { return _12b[4]; });
}
if (_10l(5)) _10m(_10x.components[0].properties[0], _10x, [5], function (_12c) { return _12c[5]; });
}
try { var _10z = _102.getSelection(); for (_103 = 0; _10z && _103 < _10z.length; _103++) _10z[_103].setSelected(false, false); } catch (_12d) {} _10x.components[1].properties[1].setValue(_100.ech, true);
for (_103 = _10f.length - 1; _103 > 0; _103--) for (_104 = 0; _104 < _103; _104++) if (_10f[_104] === _10f[_103]) { _10f.splice(_103, 1); break; } return "OK:" + _10w + "/" + _10f.join(", ");
} catch (_12e) { for (var _110 = 0; _110 < _101.length; _110++) try { _101[_110].remove(false, false); } catch (_12f) {} return "ERR:" + _12e.toString() + " (ligne " + _12e.line + ")"; }
}
function d3Enleve() {
try { var _12g = app.project.activeSequence; if (!_12g) return "ERR:Ouvre une séquence d'abord."; var _12h = d3Sous(_12g); if (!_12h) return "OK:0"; d3Retire(_12h); return "OK:" + _12h.S.length; } catch (_12i) { return "ERR:" + _12i.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_12j) { return _12j.name.indexOf(PO_NOM) === 0 || _12j.name.indexOf(PO_OVE) === 0; }
function poSous(_12k) {
var _12l = Number(_12k.getPlayerPosition().ticks), _12m = null, _12n, _12o, _12p, _12q, _12r, _12s, _12t = true;
for (_12n = 0; _12n < 2 && !_12m; _12n++) for (_12o = _12k.videoTracks.numTracks - 1; _12o >= 0 && !_12m; _12o--) for (_12p = 0; _12p < _12k.videoTracks[_12o].clips.numItems; _12p++) { _12q = _12k.videoTracks[_12o].clips[_12p]; if (poEst(_12q) && (_12n ? Number(_12q.start.ticks) <= _12l && Number(_12q.end.ticks) > _12l : _12q.isSelected())) { _12m = { c: _12q, p: _12o }; break; } }
if (!_12m) return null; _12s = [_12m.c]; _12r = _12k.videoTracks[_12m.p].clips;
while (_12t) { _12t = false; for (_12p = 0; _12p < _12r.numItems; _12p++) { _12q = _12r[_12p]; if (_12q.name !== _12m.c.name || _12q.projectItem.nodeId !== _12m.c.projectItem.nodeId) continue; if (String(_12q.end.ticks) === String(_12s[0].start.ticks)) { _12s.unshift(_12q); _12t = true; } else if (String(_12q.start.ticks) === String(_12s[_12s.length - 1].end.ticks)) { _12s.push(_12q); _12t = true; } } }
return { S: _12s, p: _12m.p };
}
function poIci() {
try { var _12u = app.project.activeSequence, _12v = Number(_12u.getPlayerPosition().ticks), _12w = "OK:", _12x, _12y, _12z; for (_12x = 0; _12x < _12u.videoTracks.numTracks; _12x++) for (_12y = 0; _12y < _12u.videoTracks[_12x].clips.numItems; _12y++) { _12z = _12u.videoTracks[_12x].clips[_12y]; if (Number(_12z.start.ticks) <= _12v && Number(_12z.end.ticks) > _12v && !rtOff(_12z)) { if (lumEst(_12z)) _12w += "L"; else if (poEst(_12z)) _12w += "P"; } } return _12w; } catch (_130) { return "OK:"; }
}
function poInfo() {
try {
var _131 = app.project.activeSequence, _132, _133 = ""; if (!_131) return "NON"; _132 = poSous(_131); if (!_132) return "RIEN"; try { _133 = new File(_132.S[0].projectItem.getMediaPath()).name; } catch (_134) {}
return rtJson({ nom: _132.S[0].name, f: decodeURIComponent(_133), s: String(_132.S[0].start.ticks), e: String(_132.S[_132.S.length - 1].end.ticks), op: Number(_132.S[0].components[0].properties[0].getValue()) });
} catch (_135) { return "NON"; }
}
function poItem(_136, _137, _138) {
var _139 = app.project.rootItem, _13a = null, _13b, _13c = new File(_136).fsName, _13d, _13e, _13f = _137 ? "RED PARTICULES" : "RED OVERLAYS"; for (_13b = 0; _13b < _139.children.numItems; _13b++) if (_139.children[_13b].name === _13f && _139.children[_13b].type === 2) _13a = _139.children[_13b];
if (!_13a) _13a = _139.createBin(_13f);
function _13g() { for (var _13h = _13a.children.numItems - 1; _13h >= 0; _13h--) try { if (new File(_13a.children[_13h].getMediaPath()).fsName === _13c) return _13a.children[_13h]; } catch (_13i) {} return null; }
_13d = _13g(); if (_13d) return _13d; if (!new File(_136).exists) return null; app.project.importFiles([_13c], true, _13a, !!_137); _13d = _13g(); if (!_13d) return null;
if (_137) { _13e = _13d.getFootageInterpretation(); if (Math.abs(_13e.frameRate - _138) > 0.0005) { _13e.frameRate = _138; _13d.setFootageInterpretation(_13e); } }
try { _13d.setScaleToFrameSize(); } catch (_13j) {}
return _13d;
}
function poPose(_13k) {
var _13l = [], _13m;
try {
var _13n = app.project.activeSequence, _13o, _13p, _13q, _13r, _13s, _13t, _13u, _13v, _13w, _13x, _13y, _13z; if (!_13n || _13n.sequenceID !== _13k.id) return "ERR:La séquence a changé."; _13p = Number(_13n.timebase);
_13x = poItem(_13k.f, _13k.suite, RT_TICKS / _13p); if (!_13x) return "ERR:Fichier introuvable."; _13q = Number(_13k.s); _13r = Number(_13k.e);
if (_13k.suite) _13t = _13k.n; else { try { _13x.clearInPoint(); _13x.clearOutPoint(); } catch (_141) {} _13t = Math.floor((_13x.getOutPoint().seconds - _13x.getInPoint().seconds) * RT_TICKS / _13p + 0.01); } if (!(_13t > 0)) return "ERR:Durée du fichier illisible.";
if ((_13r - _13q) / _13p / _13t > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_13k.remplace) { _13o = poSous(_13n); if (!_13o) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _13u = _13o.p; for (_13w = _13o.S.length - 1; _13w >= 0; _13w--) _13o.S[_13w].remove(false, false); }
else { _13u = d3Pistes(_13n, _13q, _13r, 1); if (!_13u) return "ERR:Ajoute une piste vidéo libre au-dessus."; _13u = _13u[0]; }
_13v = _13n.videoTracks[_13u]; try { var _140 = _13n.getSelection(); for (_13w = 0; _140 && _13w < _140.length; _13w++) _140[_13w].setSelected(false, false); } catch (_142) {}
for (_13s = _13q; _13s < _13r - _13p / 2; _13s += _13t * _13p) {
_13y = Math.min(_13r, _13s + _13t * _13p); _13x.setInPoint(0, 4); _13x.setOutPoint((_13y - _13s - _13p / 4) / RT_TICKS, 4); _13v.overwriteClip(_13x, rtT(_13s)); _13m = null; for (_13w = 0; _13w < _13v.clips.numItems; _13w++) if (Math.abs(Number(_13v.clips[_13w].start.ticks) - _13s) < _13p / 2) _13m = _13v.clips[_13w];
if (!_13m) throw new Error("Calque non posé."); _13l.push(_13m); _13m.end = rtT(_13y); if (Math.abs(Number(_13m.end.ticks) - _13y) > _13p) throw new Error("Longueur refusée par Premiere.");
_13m.name = (_13k.suite ? PO_NOM : PO_OVE) + _13k.nom; _13m.components[0].properties[1].setValue(_13k.fus, false); _13m.components[0].properties[0].setValue(_13k.op, false); _13m.components[1].properties[1].setValue(_13k.ech, _13y >= _13r - _13p / 2);
}
return "OK:" + _13u + "/" + _13l.length;
} catch (_143) { for (_13z = 0; _13z < _13l.length; _13z++) try { _13l[_13z].remove(false, false); } catch (_144) {} return "ERR:" + _143.toString() + " (ligne " + _143.line + ")"; }
}
function poEnleve() { try { var _145 = app.project.activeSequence, _146, _147; if (!_145) return "ERR:Ouvre une séquence d'abord."; _146 = poSous(_145); if (!_146) return "OK:0"; for (_147 = _146.S.length - 1; _147 >= 0; _147--) _146.S[_147].remove(false, false); return "OK:1"; } catch (_148) { return "ERR:" + _148.toString(); } }
function mirInfo() {
try {
var _149 = [], _14a = ""; try { _14a = new File(app.project.path).parent.fsName; } catch (_14c) {}
function _14b(_14d) { for (var _14e = 0; _14e < _14d.children.numItems; _14e++) { var _14f = _14d.children[_14e]; if (_14f.type === 2) _14b(_14f); else if (_14f.type === 1) try { var _14g = _14f.getMediaPath(); if (_14g && _149.length < 5000) _149.push(String(_14g)); } catch (_14h) {} } }
_14b(app.project.rootItem); return rtJson({ dossier: _14a, medias: _149 });
} catch (_14i) { return rtJson({ err: _14i.toString() }); }
}
function mirImporte(_14j) {
try {
var _14k = app.project.rootItem, _14l = null, _14m, _14n = {}, _14o = null, _14p = app.project.sequences, _14q = 0; for (_14m = 0; _14m < _14p.numSequences; _14m++) _14n[_14p[_14m].sequenceID] = 1;
for (_14m = 0; _14m < _14k.children.numItems; _14m++) if (_14k.children[_14m].name === "MIROIR" && _14k.children[_14m].type === 2) _14l = _14k.children[_14m]; if (!_14l) _14l = _14k.createBin("MIROIR");
app.project.importFiles([new File(_14j).fsName], true, _14l, false); _14p = app.project.sequences; for (_14m = 0; _14m < _14p.numSequences; _14m++) if (!_14n[_14p[_14m].sequenceID]) _14o = _14p[_14m];
if (!_14o) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_14o.sequenceID); var _14r = 0, _14s, _14t;
for (_14s = 0; _14s < _14o.videoTracks.numTracks; _14s++) for (_14t = 0; _14t < _14o.videoTracks[_14s].clips.numItems; _14t++) { _14r++; try { if (_14o.videoTracks[_14s].clips[_14t].projectItem.isOffline()) _14q++; } catch (_14u) {} }
return "OK:" + _14r + "/" + _14q + "/" + _14o.name;
} catch (_14v) { return "ERR:" + _14v.toString() + " (ligne " + _14v.line + ")"; }
}
function macInfos() {
try {
var _14w = app.project.activeSequence, _14x = [], _14y = [], _14z, _150, _151, _152, _153, _154, _155; if (!_14w) return "ERR:Ouvre d'abord une séquence.";
for (_153 = 0; _153 < 2; _153++) { _152 = _153 ? _14w.audioTracks : _14w.videoTracks; for (_14z = 0; _14z < _152.numTracks; _14z++) for (_150 = 0; _150 < _152[_14z].clips.numItems; _150++) { if (_14x.length >= 1500) break; _151 = _152[_14z].clips[_150]; _14x.push([(_153 ? "A" : "V") + (_14z + 1), _151.name, Math.round(_151.start.seconds * 1000) / 1000, Math.round(_151.end.seconds * 1000) / 1000, Math.round(_151.inPoint.seconds * 1000) / 1000]); } }
try { _154 = _14w.markers.getFirstMarker(); _155 = 0; while (_154 && _155++ < 300) { _14y.push([Math.round(_154.start.seconds * 1000) / 1000, _154.name, _154.comments]); _154 = _14w.markers.getNextMarker(_154); } } catch (_156) {}
return rtJson({ projet: app.project.name, sequence: _14w.name, id: _14w.sequenceID, l: Number(_14w.frameSizeHorizontal), h: Number(_14w.frameSizeVertical), fps: RT_TICKS / Number(_14w.timebase), tete: _14w.getPlayerPosition().seconds, fin: Number(_14w.end) / RT_TICKS, entree: Number(_14w.getInPoint()), sortie: Number(_14w.getOutPoint()), plans: _14x, marqueurs: _14y });
} catch (_157) { return "ERR:" + _157.toString() + " (ligne " + _157.line + ")"; }
}
function macImage(_158, _159) {
var _15a = app.project.activeSequence, _15b, _15c = "OK"; if (!_15a) return "ERR:Ouvre d'abord une séquence."; _15b = _15a.getPlayerPosition().ticks;
try { app.enableQE(); if (_158 >= 0) _15a.setPlayerPosition(String(Math.round(_158 * RT_TICKS / Number(_15a.timebase)) * Number(_15a.timebase))); lumPhoto(_159, true); } catch (_15d) { _15c = "ERR:" + _15d.toString(); }
if (_158 >= 0) _15a.setPlayerPosition(_15b);
return _15c;
}
function macVideo(_15e, _15f, _15g) {
var _15h = app.project.activeSequence, _15i = "ERR:Export impossible.", _15j = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _15k, _15l, _15m, _15n = null, _15o, _15p, _15q, _15r; if (!_15h) return "ERR:Ouvre d'abord une séquence.";
_15r = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _15k = [_15r + "/MediaIO", _15r + "/Contents/MediaIO", _15r.replace(/\/[^\/]*$/, "") + "/MediaIO", _15r.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_15l = 0; _15l < _15k.length && !_15n; _15l++) for (_15m = 0; _15m < _15j.length && !_15n; _15m++) { _15o = new File(_15k[_15l] + "/systempresets/4E49434B_48323634/" + _15j[_15m]); if (_15o.exists) _15n = _15o.fsName; }
if (!_15n) return "ERR:Préréglage d'export introuvable (" + _15r + ")";
_15p = Number(_15h.getInPoint()); _15q = Number(_15h.getOutPoint());
try { _15h.setInPoint(rtPile(_15e)); _15h.setOutPoint(rtPile(_15f)); _15o = new File(_15g); _15i = _15h.exportAsMediaDirect(_15o.fsName, _15n, 1); _15i = _15o.exists && _15o.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _15i; } catch (_15s) { _15i = "ERR:" + _15s.toString(); }
try { _15h.setInPoint(rtPile(_15p)); _15h.setOutPoint(rtPile(_15q)); } catch (_15t) {}
return _15i;
}
