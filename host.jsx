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
function bsAddMarkersColored(_y, _z, _10) {
try {
var _11 = app.project.activeSequence;
if (!_11) return "ERR:no_sequence";
if (!_y) return "OK:0";
var _12 = parseInt(_z, 10);
if (isNaN(_12)) _12 = 1;
var _13 = _y.split(",");
var _14 = _11.markers;
var _15 = 0, _16 = Number(_11.timebase) / 254016000000, _17 = {};
for (var _18 = _14.getFirstMarker(); _18; _18 = _14.getNextMarker(_18)) if (bsEstNotre(_18)) _17[Math.round(_18.start.seconds / _16)] = 1;
for (var _19 = 0; _19 < _13.length; _19++) {
var _1a = parseFloat(_13[_19]);
if (isNaN(_1a) || _1a < 0 || _17[Math.round(_1a / _16)]) continue;
var _1b = _14.createMarker(_1a);
if (_10 === ".") { _1b.name = "."; }
else { _1b.name = _10 + " " + (_19 + 1); }
try { _1b.setColorByIndex(_12); } catch (_1c) {}
_15++;
}
return "OK:" + _15;
} catch (_1d) {
return "ERR:" + _1d.toString();
}
}
function bsDiagTimeline() {
try {
var _1e = app.project.activeSequence;
if (!_1e) return "ERR:no_sequence";
var _1f = [];
_1f.push("Pistes: V=" + _1e.videoTracks.numTracks + " A=" + _1e.audioTracks.numTracks);
for (var _1g = 0; _1g < _1e.videoTracks.numTracks; _1g++) {
var _1h = _1e.videoTracks[_1g];
for (var _1i = 0; _1i < _1h.clips.numItems; _1i++) {
var _1j = _1h.clips[_1i];
var _1k = "?";
try { _1k = _1j.projectItem.getMarkers().numMarkers; } catch (_1m) { _1k = "non"; }
_1f.push("V" + (_1g + 1) + " [" + _1j.name + "] start="
+ (Math.round(_1j.start.seconds * 100) / 100) + "s in="
+ (Math.round(_1j.inPoint.seconds * 100) / 100) + "s marqueurs(master)=" + _1k);
}
}
var _1l = 0;
try { _1l = _1e.markers.numMarkers; } catch (_1n) {}
_1f.push("Marqueurs de sequence=" + _1l);
return "OK:" + _1f.join("  ||  ");
} catch (_1o) {
return "ERR:" + _1o.toString();
}
}
function bsGetPlayhead() {
try {
var _1p = app.project.activeSequence;
if (!_1p) return "ERR:no_sequence";
var _1q = _1p.getPlayerPosition();
return "OK:" + _1q.seconds;
} catch (_1r) {
return "ERR:" + _1r.toString();
}
}
function bsCollectMarkedClips() {
var _1s = [];
function _1t(_1u) {
if (!_1u || !_1u.children) return;
for (var _1v = 0; _1v < _1u.children.numItems; _1v++) {
var _1w = _1u.children[_1v];
if (_1w.type === 2) { _1t(_1w); continue; }
try {
if (_1w.isSequence && _1w.isSequence()) continue;
var _1x = _1w.getMarkers();
if (_1x && _1x.numMarkers > 0) {
var _1y = _1x.getFirstMarker();
_1s.push({ item: _1w, offset: _1y.start.seconds, name: _1w.name });
}
} catch (_1z) {}
}
}
_1t(app.project.rootItem);
return _1s;
}
function bsPreviewRushes(_20) {
try {
var _21 = parseFloat(_20);
if (isNaN(_21)) return "ERR:bad_anchor";
var _22 = bsCollectMarkedClips();
if (!_22.length) return "ERR:no_marked_clips";
var _23 = [];
for (var _24 = 0; _24 < _22.length; _24++) {
var _25 = _21 - _22[_24].offset;
if (_25 < 0) {
_23.push(_22[_24].name + " -> 0s (tete coupee de " + (Math.round(-_25 * 100) / 100) + "s)");
} else {
_23.push(_22[_24].name + " -> " + (Math.round(_25 * 100) / 100) + "s");
}
}
return "OK:" + _22.length + "::" + _23.join("  |  ");
} catch (_26) {
return "ERR:" + _26.toString();
}
}
function bsSetClipIn(_27, _28) {
try { _27.setInPoint(_28, 4); return true; } catch (_29) {}
try { _27.setInPoint(_28, 1); return true; } catch (_2a) {}
try { _27.setInPoint(_28); return true; } catch (_2b) {}
return false;
}
function bsPlaceRushesOnAnchor(_2c) {
try {
var _2d = parseFloat(_2c);
if (isNaN(_2d)) return "ERR:bad_anchor";
var _2e = app.project.activeSequence;
if (!_2e) return "ERR:no_sequence";
var _2f = bsCollectMarkedClips();
if (!_2f.length) return "ERR:no_marked_clips";
if (_2e.videoTracks.numTracks < _2f.length) {
app.enableQE();
var _2g = _2f.length - _2e.videoTracks.numTracks;
qe.project.getActiveSequence().addTracks(_2g, _2e.videoTracks.numTracks, 0, 0);
}
var _2h = 0;
for (var _2i = 0; _2i < _2f.length; _2i++) {
var _2j = _2d - _2f[_2i].offset;
var _2k = 0;
if (_2j < 0) { _2k = -_2j; _2j = 0; }
bsSetClipIn(_2f[_2i].item, _2k);
var _2l = _2e.videoTracks[_2i];
_2l.overwriteClip(_2f[_2i].item, _2j);
_2h++;
}
return "OK:" + _2h;
} catch (_2m) {
return "ERR:" + _2m.toString();
}
}
function bsPreviewSelectedShift(_2n) {
try {
var _2o = parseFloat(_2n);
if (isNaN(_2o)) return "ERR:bad_anchor";
var _2p = app.project.activeSequence;
if (!_2p) return "ERR:no_sequence";
var _2q = _2p.getSelection();
if (!_2q || _2q.length === 0) return "ERR:no_selection";
var _2r = [];
var _2s = 0;
for (var _2t = 0; _2t < _2q.length; _2t++) {
var _2u = _2q[_2t];
var _2v = null;
try { _2v = _2u.projectItem.getMarkers(); } catch (_2z) {}
if (!_2v || _2v.numMarkers === 0) continue;
var _2w = _2v.getFirstMarker().start.seconds;
var _2x = _2u.start.seconds + (_2w - _2u.inPoint.seconds);
var _2y = _2o - _2x;
_2r.push(_2u.name + " : " + (_2y >= 0 ? "+" : "") + (Math.round(_2y * 100) / 100) + "s");
_2s++;
}
if (_2s === 0) return "ERR:no_marked_selection";
return "OK:" + _2s + "::" + _2r.join("  |  ");
} catch (_30) { return "ERR:" + _30.toString(); }
}
function bsMoveSelectedToAnchor(_31) {
try {
var _32 = parseFloat(_31);
if (isNaN(_32)) return "ERR:bad_anchor";
var _33 = app.project.activeSequence;
if (!_33) return "ERR:no_sequence";
var _34 = _33.getSelection();
if (!_34 || _34.length === 0) return "ERR:no_selection";
var _35 = 0, _36 = 0, _37 = 0;
for (var _38 = 0; _38 < _34.length; _38++) {
var _39 = _34[_38];
var _3a = null;
try { _3a = _39.projectItem.getMarkers(); } catch (_3i) {}
if (!_3a || _3a.numMarkers === 0) continue;
var _3b = _3a.getFirstMarker().start.seconds;
var _3c = _39.start.seconds + (_3b - _39.inPoint.seconds);
var _3d = _32 - _3c;
var _3e = _39.start.seconds + _3d;
if (Math.abs(_3d) < 0.0005) { _35++; continue; }
if (_3e >= -0.0001) {
_39.move(_3d);
_35++;
} else {
var _3f = false;
try {
var _3g = _3b - _39.inPoint.seconds - _32;
var _3h = new Time();
_3h.seconds = _39.inPoint.seconds + _3g;
_39.inPoint = _3h;
_39.move(-_39.start.seconds);
_3f = true;
} catch (_3j) { _3f = false; }
if (_3f) { _36++; } else { _37++; }
}
}
return "OK:" + _35 + " glisses / " + _36 + " rognes / " + _37 + " echoues";
} catch (_3k) { return "ERR:" + _3k.toString(); }
}
function bsSecToTC(_3l, _3m) {
var _3n = Math.round(_3l * _3m);
var _3o = _3n % Math.round(_3m);
var _3p = Math.floor(_3n / Math.round(_3m));
var _3q = _3p % 60;
var _3r = Math.floor(_3p / 60) % 60;
var _3s = Math.floor(_3p / 3600);
function _3t(_3u) { return (_3u < 10 ? "0" : "") + _3u; }
return _3t(_3s) + ":" + _3t(_3r) + ":" + _3t(_3q) + ":" + _3t(_3o);
}
function bsCutMeasures(_3v, _3w) {
try {
var _3x = app.project.activeSequence;
if (!_3x) return "ERR:no_sequence";
if (!_3v) return "ERR:no_times";
app.enableQE();
var _3y = qe.project.getActiveSequence();
if (!_3y) return "ERR:qe_no_sequence";
var _3z = _3x.getSettings();
var _40 = 254016000000 / _3z.videoFrameRate.ticks;
var _41 = _3v.split(",");
var _42 = _3y.numVideoTracks;
var _43 = _3y.numAudioTracks;
var _44 = 0, _45 = [];
for (var _46 = 0; _46 < _3x.videoTracks.numTracks; _46++) {
_45[_46] = [];
for (var _47 = 0; _47 < _3x.videoTracks[_46].clips.numItems; _47++) {
var _48 = _3x.videoTracks[_46].clips[_47];
if (rtEstRed(_48)) _45[_46].push([_48.start.seconds, _48.end.seconds]);
}
}
function _49(_4h, _4i) {
var _4j = _45[_4h] || [];
for (var _4k = 0; _4k < _4j.length; _4k++) if (_4i > _4j[_4k][0] && _4i < _4j[_4k][1]) return true;
return false;
}
for (var _4a = 0; _4a < _41.length; _4a++) {
var _4b = parseFloat(_41[_4a]);
if (isNaN(_4b) || _4b < 0) continue;
var _4c = bsSecToTC(_4b, _40);
for (var _4d = 0; _4d < _42; _4d++) {
var _4e = _3y.getVideoTrackAt(_4d);
if (_4e && !_49(_4d, _4b)) _4e.razor(_4c);
}
if (_3w === "1" || _3w === true) {
for (var _4f = 0; _4f < _43; _4f++) {
var _4g = _3y.getAudioTrackAt(_4f);
if (_4g) _4g.razor(_4c);
}
}
_44++;
}
if (_3w === "1" || _3w === true) try { bsRattache(_3x); } catch (_4l) {}
return "OK:" + _44;
} catch (_4m) {
return "ERR:" + _4m.toString();
}
}
function bsDuplicateSequence() {
try {
var _4n = app.project.activeSequence;
if (!_4n) return "ERR:no_sequence";
var _4o = app.project.sequences, _4p = {}, _4q;
for (_4q = 0; _4q < _4o.numSequences; _4q++) _4p[_4o[_4q].sequenceID] = 1;
_4n.clone();
_4o = app.project.sequences;
var _4r = null;
for (_4q = 0; _4q < _4o.numSequences; _4q++) if (!_4p[_4o[_4q].sequenceID]) _4r = _4o[_4q];
if (_4r) {
app.project.openSequence(_4r.sequenceID);
return "OK:" + _4r.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_4s) {
return "ERR:" + _4s.toString();
}
}
function bsCutAtPlayhead(_4t) {
try {
var _4u = app.project.activeSequence;
if (!_4u) return "ERR:no_sequence";
var _4v = _4u.getPlayerPosition();
return bsCutMeasures("" + _4v.seconds, _4t);
} catch (_4w) {
return "ERR:" + _4w.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_4x) {
return "ERR:" + _4x.toString();
}
}
function bsPing() {
try {
var _4y = app.project.activeSequence;
if (!_4y) return "ERR:no_sequence";
return "OK:" + _4y.name;
} catch (_4z) {
return "ERR:" + _4z.toString();
}
}
function bsGapTargetTracks(_50) {
var _51 = _50.getSelection();
var _52 = {}, _53 = false;
if (_51 && _51.length) {
for (var _54 = 0; _54 < _51.length; _54++) {
if (_51[_54] && _51[_54].nodeId != null) { _52[_51[_54].nodeId] = true; _53 = true; }
}
}
var _55 = [];
function _56(_57, _58) {
for (var _59 = 0; _59 < _57.numTracks; _59++) {
var _5a = _57[_59];
if (!_53) { _55.push({ track: _5a, label: _58 + (_59 + 1) }); continue; }
for (var _5b = 0; _5b < _5a.clips.numItems; _5b++) {
if (_5a.clips[_5b] && _52[_5a.clips[_5b].nodeId]) { _55.push({ track: _5a, label: _58 + (_59 + 1) }); break; }
}
}
}
_56(_50.videoTracks, "V");
_56(_50.audioTracks, "A");
return { tracks: _55, hasSel: _53 };
}
function bsGapPlanForTrack(_5c) {
var _5d = [];
for (var _5e = 0; _5e < _5c.clips.numItems; _5e++) {
var _5f = false; try { _5f = _5c.clips[_5e].isAdjustmentLayer(); } catch (_5o) {}
if (_5c.clips[_5e].name.indexOf("RED ") === 0) _5f = true;
if (!_5f) _5d.push(_5c.clips[_5e]);
}
_5d.sort(function (_5p, _5q) { return _5p.start.seconds - _5q.start.seconds; });
var _5g = [], _5h = 0, _5i = 0, _5j = 0.0005;
if (_5d.length < 2) return { gaps: 0, recovered: 0, plan: _5g };
var _5k = _5d[0].end.seconds;
for (var _5l = 1; _5l < _5d.length; _5l++) {
var _5m = _5d[_5l];
var _5n = _5m.start.seconds - _5k;
if (_5n > _5j) { _5i += _5n; _5h++; }
if (_5i > _5j) _5g.push({ item: _5m, shift: -_5i, d: _5m.start.seconds, f: _5m.end.seconds });
_5k = _5m.end.seconds;
}
return { gaps: _5h, recovered: _5i, plan: _5g };
}
function bsCle(_5r, _5s) { var _5t = ""; try { _5t = _5r.projectItem.nodeId; } catch (_5u) {} return _5t ? _5t + "|" + Math.round(_5r.start.seconds / _5s) + "|" + Math.round(_5r.end.seconds / _5s) : ""; }
function bsCarteSons(_5v) {
var _5w = {}, _5x = Number(_5v.timebase) / 254016000000;
for (var _5y = 0; _5y < _5v.audioTracks.numTracks; _5y++) for (var _5z = 0; _5z < _5v.audioTracks[_5y].clips.numItems; _5z++) {
var _60 = _5v.audioTracks[_5y].clips[_5z], _61 = bsCle(_60, _5x); if (_61) (_5w[_61] = _5w[_61] || []).push(_60);
}
return { M: _5w, im: _5x };
}
function bsLies(_62, _63) {
var _64 = [], _65 = {}, _66;
_65[_62.nodeId] = 1;
function _67(_6a) { if (_6a && !_65[_6a.nodeId]) { _65[_6a.nodeId] = 1; _64.push(_6a); } }
try { var _68 = _62.getLinkedItems(); for (_66 = 0; _68 && _66 < _68.numItems; _66++) _67(_68[_66]); } catch (_6b) {}
var _69 = _63.M[bsCle(_62, _63.im)] || []; for (_66 = 0; _66 < _69.length; _66++) _67(_69[_66]);
return _64;
}
function bsRattache(_6c) {
if (typeof _6c.linkSelection !== "function") return 0;
var _6d = bsCarteSons(_6c), _6e = 0, _6f = [], _6g, _6h, _6i, _6j, _6k;
var _6l = []; for (_6g = 0; _6g < _6c.videoTracks.numTracks; _6g++) _6l.push(_6c.videoTracks[_6g]); for (_6g = 0; _6g < _6c.audioTracks.numTracks; _6g++) _6l.push(_6c.audioTracks[_6g]);
for (_6g = 0; _6g < _6l.length; _6g++) { _6j = _6l[_6g].clips; for (_6h = 0; _6h < _6j.numItems; _6h++) if (_6j[_6h].isSelected()) { _6f.push(_6j[_6h]); _6j[_6h].setSelected(false, false); } }
for (_6g = 0; _6g < _6c.videoTracks.numTracks; _6g++) {
_6j = _6c.videoTracks[_6g].clips;
for (_6h = 0; _6h < _6j.numItems; _6h++) {
_6k = _6j[_6h]; var _6m = null; try { _6m = _6k.getLinkedItems(); } catch (_6o) {}
if (_6m && _6m.numItems > 1) continue;
var _6n = _6d.M[bsCle(_6k, _6d.im)]; if (!_6n) continue;
_6k.setSelected(true, false); for (_6i = 0; _6i < _6n.length; _6i++) _6n[_6i].setSelected(true, false);
_6c.linkSelection(); _6e++;
_6k.setSelected(false, false); for (_6i = 0; _6i < _6n.length; _6i++) _6n[_6i].setSelected(false, false);
}
}
for (_6h = 0; _6h < _6f.length; _6h++) _6f[_6h].setSelected(true, false);
return _6e;
}
function bsGapPlans(_6p, _6q) {
var _6r = {}, _6s = [], _6t, _6u, _6v, _6w;
for (_6t = 0; _6t < _6p.tracks.length; _6t++) if (_6p.tracks[_6t].label.charAt(0) === "V") {
var _6x = _6p.tracks[_6t].track.clips;
for (_6u = 0; _6u < _6x.numItems; _6u++) { _6w = bsLies(_6x[_6u], _6q); for (_6v = 0; _6v < _6w.length; _6v++) _6r[_6w[_6v].nodeId] = 1; }
}
for (_6t = 0; _6t < _6p.tracks.length; _6t++) {
var _6y = _6p.tracks[_6t], _6z = false;
if (_6y.label.charAt(0) === "A") for (_6u = 0; _6u < _6y.track.clips.numItems && !_6z; _6u++) if (_6r[_6y.track.clips[_6u].nodeId]) _6z = true;
if (!_6z) _6s.push({ label: _6y.label, p: bsGapPlanForTrack(_6y.track) });
}
return _6s;
}
function bsCloseGapsPreview() {
try {
var _70 = app.project.activeSequence;
if (!_70) return "ERR:no_sequence";
var _71 = bsGapTargetTracks(_70);
var _72 = [], _73 = 0;
var _74 = bsGapPlans(_71, bsCarteSons(_70));
for (var _75 = 0; _75 < _74.length; _75++) {
var _76 = _74[_75].p;
if (_76.gaps > 0) {
_73 += _76.gaps;
_72.push(_74[_75].label + " : " + _76.gaps + " vide(s), " + (Math.round(_76.recovered * 100) / 100) + "s a recuperer");
}
}
if (_73 === 0) return "ERR:no_gaps";
var _77 = _71.hasSel ? "pistes selectionnees" : "toutes les pistes";
return "OK:(" + _77 + ")  |  " + _72.join("  |  ");
} catch (_78) {
return "ERR:" + _78.toString();
}
}
function bsCloseGaps() {
try {
var _79 = app.project.activeSequence;
if (!_79) return "ERR:no_sequence";
var _7a = bsGapTargetTracks(_79);
var _7b = 0, _7c = 0, _7d = 0;
var _7e = bsCarteSons(_79), _7f = bsGapPlans(_7a, _7e), _7g = Number(_79.timebase) / 254016000000, _7h, _7i, _7j, _7k = [], _7l = [];
for (_7h = 0; _7h < _7f.length; _7h++) if (_7f[_7h].label.charAt(0) === "V") _7l = _7l.concat(_7f[_7h].p.plan);
for (_7h = 0; _7h < _79.videoTracks.numTracks; _7h++) for (_7i = 0; _7i < _79.videoTracks[_7h].clips.numItems; _7i++) {
var _7m = _79.videoTracks[_7h].clips[_7i]; if (!rtEstRed(_7m)) continue;
var _7n = _7m.start.seconds, _7o = _7m.end.seconds, _7p = null, _7q = null;
for (_7j = 0; _7j < _7l.length; _7j++) {
if (_7l[_7j].d >= _7n - _7g / 2 && _7l[_7j].d < Math.min(_7o, _7n + 12.5 * _7g) && (!_7p || _7l[_7j].d < _7p.d)) _7p = _7l[_7j];
if (_7l[_7j].d <= _7n && _7l[_7j].f > _7n) _7q = _7l[_7j];
}
_7p = _7p || _7q; if (_7p) _7k.push({ item: _7m, y: _7n, shift: _7p.shift });
}
_7k.sort(function (_7u, _7v) { return _7u.y - _7v.y; });
for (_7h = 0; _7h < _7f.length; _7h++) if (_7f[_7h].label.charAt(0) === "V") for (_7i = 0; _7i < _7f[_7h].p.plan.length; _7i++) _7f[_7h].p.plan[_7i].sons = bsLies(_7f[_7h].p.plan[_7i].item, _7e);
for (_7h = 0; _7h < _7f.length; _7h++) {
var _7r = _7f[_7h].p;
if (_7r.gaps === 0) continue;
for (_7i = 0; _7i < _7r.plan.length; _7i++) {
var _7s = _7r.plan[_7i], _7t = _7s.sons || [];
_7s.item.move(_7s.shift);
for (_7j = 0; _7j < _7t.length; _7j++) if (Math.abs(_7t[_7j].start.seconds - _7s.d) < _7g / 2) _7t[_7j].move(_7s.shift);
}
_7b += _7r.gaps;
_7c += _7r.recovered;
_7d++;
}
for (_7h = 0; _7h < _7k.length; _7h++) _7k[_7h].item.move(_7k[_7h].shift);
if (_7b === 0) return "ERR:no_gaps";
return "OK:" + _7b + " vide(s) ferme(s) sur " + _7d + " piste(s), " + (Math.round(_7c * 100) / 100) + "s recuperes";
} catch (_7w) {
return "ERR:" + _7w.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_7x) { return ""; }
})();
function bsTrouveCadences() {
var _7y = [];
if (BS_DIR) _7y.push(BS_DIR + "/cadences.txt");
try {
_7y.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_81) {}
_7y.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _7z = 0; _7z < _7y.length; _7z++) {
var _80 = new File(_7y[_7z]);
if (_80.exists) return { file: _80, tries: _7y.join(" | ") };
}
return { file: null, tries: _7y.join(" | ") };
}
function bsLisCadences() {
var _82 = bsTrouveCadences();
if (!_82.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _82.tries };
_82.file.encoding = "UTF-8";
_82.file.open("r");
var _83 = _82.file.read();
_82.file.close();
var _84 = {}, _85 = 0, _86 = _83.split(/[\r\n]+/);
for (var _87 = 0; _87 < _86.length; _87++) {
var _88 = _86[_87];
if (!_88 || _88.charAt(0) === "#") continue;
var _89 = _88.lastIndexOf("=");
if (_89 < 1) continue;
_84[_88.substring(0, _89).toUpperCase()] = _88.substring(_89 + 1);
_85++;
}
if (_85 === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _84, n: _85, err: null };
}
function bsCadencesDiag() {
try {
var _8a = bsTrouveCadences();
if (!_8a.file) return "OK:INTROUVABLE. Cherche dans : " + _8a.tries;
var _8b = bsLisCadences();
return "OK:Trouve -> " + _8a.file.fsName + " (" + _8b.n + " rushs)";
} catch (_8c) {
return "ERR:" + _8c.toString();
}
}
function bsListeMedias() {
try {
var _8d = app.project.activeSequence;
if (!_8d) return "ERR:no_sequence";
var _8e = {}, _8f = [];
for (var _8g = 0; _8g < _8d.videoTracks.numTracks; _8g++) {
var _8h = _8d.videoTracks[_8g];
for (var _8i = 0; _8i < _8h.clips.numItems; _8i++) {
var _8j = "";
try { var _8k = _8h.clips[_8i].projectItem; if (_8k) _8j = String(_8k.getMediaPath()); } catch (_8l) {}
if (_8j && !_8e[_8j]) { _8e[_8j] = true; _8f.push(_8j); }
}
}
return "OK:" + _8f.join("\n");
} catch (_8m) {
return "ERR:" + _8m.toString();
}
}
function bsColorByCadence(_8n, _8o) {
try {
var _8p = bsLisCadences();
if (_8p.err) return _8p.err;
var _8q = _8p.table;
var _8r = parseInt(_8n, 10), _8s = parseInt(_8o, 10);
if (isNaN(_8r) || isNaN(_8s)) return "ERR:bad_color";
var _8t = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_8t = ProjectItemType.BIN;
}
var _8u = 0, _8v = 0, _8w = 0, _8x = 0;
function _8y(_90) {
if (!_90) return "";
var _91 = String(_90).replace(/\\/g, "/");
_91 = _91.substring(_91.lastIndexOf("/") + 1);
var _92 = _91.lastIndexOf(".");
if (_92 > 0) _91 = _91.substring(0, _92);
return _91.toUpperCase();
}
function _8z(_93) {
var _94 = _93.children;
for (var _95 = 0; _95 < _94.numItems; _95++) {
var _96 = _94[_95];
if (_96.type === _8t) { _8z(_96); continue; }
var _97 = _8q[_8y(_96.name)];
if (_97 === undefined) {
try { _97 = _8q[_8y(_96.getMediaPath())]; } catch (_98) {}
}
if (_97 === undefined) { _8w++; continue; }
if (typeof _96.setColorLabel !== "function") { _8x++; continue; }
if (_97 === "50")      { _96.setColorLabel(_8r); _8u++; }
else if (_97 === "25") { _96.setColorLabel(_8s); _8v++; }
else                   { _8w++; }
}
}
_8z(app.project.rootItem);
if (_8x > 0 && _8u + _8v === 0) return "ERR:no_setcolorlabel";
return "OK:" + _8u + "/" + _8v + "/" + _8w;
} catch (_99) {
return "ERR:" + _99.toString();
}
}
function bsMembres(_9a, _9b) {
var _9c = [];
try {
var _9d = _9a.reflect;
var _9e = [_9d.properties, _9d.methods];
for (var _9f = 0; _9f < _9e.length; _9f++) {
var _9g = _9e[_9f];
if (!_9g) continue;
for (var _9h = 0; _9h < _9g.length; _9h++) {
var _9i = String(_9g[_9h].name);
if (!_9b || _9b.test(_9i)) _9c.push(_9i);
}
}
} catch (_9j) {}
return _9c;
}
function bsDiagLabelApi() {
try {
var _9k = app.project.activeSequence;
if (!_9k) return "ERR:no_sequence";
var _9l = null;
for (var _9m = 0; _9m < _9k.videoTracks.numTracks && !_9l; _9m++) {
var _9n = _9k.videoTracks[_9m];
if (_9n.clips.numItems > 0) _9l = _9n.clips[0];
}
if (!_9l) return "ERR:no_clip";
var _9o = [];
_9o.push("TrackItem « " + _9l.name + " » :");
_9o.push("  setColorLabel = " + (typeof _9l.setColorLabel)
+ " | getColorLabel = " + (typeof _9l.getColorLabel)
+ " | setSelected = " + (typeof _9l.setSelected));
var _9p = bsMembres(_9l, /color|label|etiquette/i);
_9o.push("  membres couleur/label : " + (_9p.length ? _9p.join(", ") : "aucun"));
var _9q = bsMembres(_9l, null);
_9o.push("  TOUS les membres (" + _9q.length + ") : " + (_9q.length ? _9q.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _9r = qe.project.getActiveSequence();
if (_9r) {
var _9s = null;
for (var _9t = 0; _9t < _9r.numVideoTracks && !_9s; _9t++) {
var _9u = _9r.getVideoTrackAt(_9t);
if (_9u && _9u.numItems > 0) {
for (var _9v = 0; _9v < _9u.numItems && !_9s; _9v++) {
var _9w = _9u.getItemAt(_9v);
if (_9w && String(_9w.type) !== "Empty") _9s = _9w;
}
}
}
if (_9s) {
_9o.push("QE item « " + _9s.name + " » (type " + _9s.type + ") :");
_9o.push("  setColorLabel = " + (typeof _9s.setColorLabel));
var _9x = bsMembres(_9s, /color|label|etiquette/i);
_9o.push("  membres couleur/label : " + (_9x.length ? _9x.join(", ") : "aucun"));
var _9y = bsMembres(_9s, null);
_9o.push("  TOUS les membres QE (" + _9y.length + ") : " + (_9y.length ? _9y.join(", ") : "reflexion indisponible"));
} else {
_9o.push("QE : aucun item trouve.");
}
} else {
_9o.push("QE : sequence inaccessible.");
}
} catch (_9z) {
_9o.push("QE : indisponible (" + _9z.toString() + ")");
}
return "OK:" + _9o.join("\n");
} catch (_a0) {
return "ERR:" + _a0.toString();
}
}
function bsColorTimeline(_a1, _a2) {
try {
var _a3 = app.project.activeSequence;
if (!_a3) return "ERR:no_sequence";
var _a4 = bsLisCadences();
if (_a4.err) return _a4.err;
var _a5 = _a4.table;
var _a6 = parseInt(_a1, 10), _a7 = parseInt(_a2, 10);
if (isNaN(_a6) || isNaN(_a7)) return "ERR:bad_color";
function _a8(_ax) {
if (!_ax) return "";
var _ay = String(_ax).replace(/\\/g, "/");
_ay = _ay.substring(_ay.lastIndexOf("/") + 1);
var _az = _ay.lastIndexOf(".");
if (_az > 0) _ay = _ay.substring(0, _az);
return _ay.toUpperCase();
}
function _a9(_b0) {
var _b1;
try {
var _b2 = _b0.projectItem;
if (_b2) {
_b1 = _a5[_a8(_b2.name)];
if (_b1 === undefined) {
try { _b1 = _a5[_a8(_b2.getMediaPath())]; } catch (_b3) {}
}
}
} catch (_b4) {}
if (_b1 === undefined) _b1 = _a5[_a8(_b0.name)];
return _b1;
}
var _aa = 0, _ab = 0, _ac = 0, _ad = "aucune";
var _ae = false;
for (var _af = 0; _af < _a3.videoTracks.numTracks && !_ae; _af++) {
var _ag = _a3.videoTracks[_af];
if (_ag.clips.numItems > 0 && typeof _ag.clips[0].setColorLabel === "function") _ae = true;
}
if (_ae) {
_ad = "TrackItem";
for (var _ah = 0; _ah < _a3.videoTracks.numTracks; _ah++) {
var _ai = _a3.videoTracks[_ah];
for (var _aj = 0; _aj < _ai.clips.numItems; _aj++) {
var _ak = _ai.clips[_aj];
var _al = _a9(_ak);
if (_al === "50")      { _ak.setColorLabel(_a6); _aa++; }
else if (_al === "25") { _ak.setColorLabel(_a7); _ab++; }
else                   { _ac++; }
}
}
return "OK:" + _aa + "/" + _ab + "/" + _ac + "/" + _ad;
}
app.enableQE();
var _am = qe.project.getActiveSequence();
if (!_am) return "ERR:qe_no_sequence";
var _an = false;
for (var _ao = 0; _ao < _am.numVideoTracks && !_an; _ao++) {
var _ap = _am.getVideoTrackAt(_ao);
if (!_ap) continue;
for (var _aq = 0; _aq < _ap.numItems && !_an; _aq++) {
var _ar = _ap.getItemAt(_aq);
if (_ar && typeof _ar.setColorLabel === "function") _an = true;
}
}
if (!_an) return "ERR:no_timeline_label_api";
_ad = "QE";
for (var _as = 0; _as < _am.numVideoTracks; _as++) {
var _at = _am.getVideoTrackAt(_as);
if (!_at) continue;
for (var _au = 0; _au < _at.numItems; _au++) {
var _av = _at.getItemAt(_au);
if (!_av || String(_av.type) === "Empty") continue;
var _aw = _a5[_a8(_av.name)];
if (_aw === "50")      { _av.setColorLabel(_a6); _aa++; }
else if (_aw === "25") { _av.setColorLabel(_a7); _ab++; }
else                    { _ac++; }
}
}
return "OK:" + _aa + "/" + _ab + "/" + _ac + "/" + _ad;
} catch (_b5) {
return "ERR:" + _b5.toString();
}
}
function bsSelectByCadence(_b6) {
try {
var _b7 = app.project.activeSequence;
if (!_b7) return "ERR:no_sequence";
var _b8 = (String(_b6) === "120" ||
String(_b6).toUpperCase() === "RALENTI");
var _b9 = null;
if (!_b8) {
var _ba = bsLisCadences();
if (_ba.err) return _ba.err;
_b9 = _ba.table;
}
function _bb(_bp) {
var _bq = "";
try {
var _br = _bp.projectItem;
if (_br) {
try { _bq = String(_br.getMediaPath()); } catch (_bs) {}
if (!_bq) _bq = String(_br.name);
}
} catch (_bt) {}
if (!_bq) _bq = String(_bp.name);
return /\.mp4\s*$/i.test(_bq);
}
function _bc(_bu) {
if (!_bu) return "";
var _bv = String(_bu).replace(/\\/g, "/");
_bv = _bv.substring(_bv.lastIndexOf("/") + 1);
var _bw = _bv.lastIndexOf(".");
if (_bw > 0) _bv = _bv.substring(0, _bw);
return _bv.toUpperCase();
}
function _bd(_bx) {
var _by;
try {
var _bz = _bx.projectItem;
if (_bz) {
_by = _b9[_bc(_bz.name)];
if (_by === undefined) {
try { _by = _b9[_bc(_bz.getMediaPath())]; } catch (_c0) {}
}
}
} catch (_c1) {}
if (_by === undefined) _by = _b9[_bc(_bx.name)];
return _by;
}
var _be = null;
for (var _bf = 0; _bf < _b7.videoTracks.numTracks && !_be; _bf++) {
if (_b7.videoTracks[_bf].clips.numItems > 0) _be = _b7.videoTracks[_bf].clips[0];
}
if (!_be) return "ERR:no_clip";
if (typeof _be.setSelected !== "function") return "ERR:no_setselected";
var _bg = 0;
for (var _bh = 0; _bh < _b7.videoTracks.numTracks; _bh++) {
var _bi = _b7.videoTracks[_bh];
for (var _bj = 0; _bj < _bi.clips.numItems; _bj++) {
_bi.clips[_bj].setSelected(false, false);
}
}
for (var _bk = 0; _bk < _b7.videoTracks.numTracks; _bk++) {
var _bl = _b7.videoTracks[_bk];
for (var _bm = 0; _bm < _bl.clips.numItems; _bm++) {
var _bn = _bl.clips[_bm];
var _bo = _b8 ? _bb(_bn)
: (_bd(_bn) === String(_b6));
if (_bo) {
_bn.setSelected(true, true);
_bg++;
}
}
}
if (_bg === 0) return _b8 ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _bg;
} catch (_c2) {
return "ERR:" + _c2.toString();
}
}
function bsColorPreview() {
try {
var _c3 = bsLisCadences();
if (_c3.err) return _c3.err;
var _c4 = _c3.table, _c5 = _c3.n;
var _c6 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_c6 = ProjectItemType.BIN;
}
var _c7 = 0, _c8 = 0, _c9 = 0;
function _ca(_cc) {
if (!_cc) return "";
var _cd = String(_cc).replace(/\\/g, "/");
_cd = _cd.substring(_cd.lastIndexOf("/") + 1);
var _ce = _cd.lastIndexOf(".");
if (_ce > 0) _cd = _cd.substring(0, _ce);
return _cd.toUpperCase();
}
function _cb(_cf) {
var _cg = _cf.children;
for (var _ch = 0; _ch < _cg.numItems; _ch++) {
var _ci = _cg[_ch];
if (_ci.type === _c6) { _cb(_ci); continue; }
var _cj = _c4[_ca(_ci.name)];
if (_cj === undefined) {
try { _cj = _c4[_ca(_ci.getMediaPath())]; } catch (_ck) {}
}
if (_cj === "50")      _c7++;
else if (_cj === "25") _c8++;
else                   _c9++;
}
}
_cb(app.project.rootItem);
return "OK:" + _c7 + "/" + _c8 + "/" + _c9 + "/" + _c5;
} catch (_cl) {
return "ERR:" + _cl.toString();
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
function rtJson(_cm) {
if (_cm === null || _cm === undefined) return "null";
if (typeof _cm === "number") return isFinite(_cm) ? String(_cm) : "null";
if (typeof _cm === "boolean") return _cm ? "true" : "false";
if (_cm instanceof Array) { var _cn = []; for (var _co = 0; _co < _cm.length; _co++) _cn.push(rtJson(_cm[_co])); return "[" + _cn.join(",") + "]"; }
if (typeof _cm === "object") { var _cp = []; for (var _cq in _cm) if (_cm.hasOwnProperty(_cq)) _cp.push('"' + _cq + '":' + rtJson(_cm[_cq])); return "{" + _cp.join(",") + "}"; }
return '"' + String(_cm).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_cr) { return _cr.name.indexOf("RED ") === 0 && _cr.isAdjustmentLayer(); }
function rtT(_cs) { var _ct = new Time(); _ct.ticks = String(Math.round(_cs)); return _ct; }
function rtDossier(_cu) {
var _cv = app.project.rootItem;
for (var _cw = 0; _cw < _cv.children.numItems; _cw++) if (_cv.children[_cw].name === RT_DOSSIER && _cv.children[_cw].type === 2) return _cv.children[_cw];
return _cu ? _cv.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_cx) { return "RED calque " + _cx.frameSizeHorizontal + "x" + _cx.frameSizeVertical; }
function rtModele(_cy) {
var _cz = rtDossier(false); if (!_cz) return null;
for (var _d0 = 0; _d0 < _cz.children.numItems; _d0++) if (_cz.children[_d0].name === rtNomModele(_cy) && _cz.children[_d0].isAdjustmentLayer()) return _cz.children[_d0];
return null;
}
function rtEtat() {
try {
var _d1 = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _d1 ? _d1.name : null, w: _d1 ? Number(_d1.frameSizeHorizontal) : 0, h: _d1 ? Number(_d1.frameSizeVertical) : 0, fps: _d1 ? RT_TICKS / Number(_d1.timebase) : 0 });
} catch (_d2) { return rtJson({ err: _d2.toString() }); }
}
function rtAdj(_d3) { try { return _d3.isAdjustmentLayer(); } catch (_d4) { return false; } }
function rtOff(_d5) { try { return _d5.disabled === true; } catch (_d6) { return false; } }
function rtInfo(_d7) {
try {
var _d8 = app.project.activeSequence;
if (!_d8) return rtJson({ err: "Ouvre une séquence d'abord." });
var _d9 = Number(_d8.timebase), _da = RT_TICKS / _d9, _db = _d7 ? Number(_d7) : Number(_d8.getPlayerPosition().ticks), _dc = _d9 * Math.round(_da * 0.5);
var _dd = null, _de = [], _df = -1, _dg = 0, _dh = 0, _di, _dj, _dk, _dl, _dm, _dn;
for (_di = _d8.videoTracks.numTracks - 1; _di >= 0; _di--) {
var _do = _d8.videoTracks[_di]; if (_do.isMuted()) continue;
for (_dj = 0; _dj < _do.clips.numItems; _dj++) {
_dk = _do.clips[_dj]; _dl = Number(_dk.start.ticks); _dm = Number(_dk.end.ticks); _dn = Math.abs(_dl - _db);
var _dp = _db >= _dl && _db < _dm, _dq = Math.abs(_dm - _db) <= _dc;
if (_dm > _dh && !rtEstRed(_dk)) _dh = _dm;
if (!_dp && !_dq && _dn > _dc) continue;
if (rtEstRed(_dk) || rtOff(_dk)) continue;
var _dr = rtAdj(_dk);
if (_dp) { if (_df < 0) _df = _di; if (!_dr && !_dg) _dg = _dm; }
if (_dr) continue;
if (_dn <= _dc && (!_dd || _dn < _dd.e - _d9 / 2)) _dd = { e: _dn, piste: _di, d: _dl, f: _dm };
if (_dq) _de.push({ e: Math.abs(_dm - _db), piste: _di, f: _dm });
}
}
if (!_dg) _df = -1;
_de.sort(function (_e1, _e2) { return _e1.e - _e2.e; });
for (var _ds = 0; _ds < _de.length; _ds++) {
var _dt = _de[_ds]; if (_dd && !(_dt.e < _d9 * 1.01 && _dd.e > _d9 * 1.01)) break;
var _du = null;
for (_di = _dt.piste - 1; _di >= 0 && !_du; _di--) {
if (_d8.videoTracks[_di].isMuted()) continue;
for (_dj = 0; _dj < _d8.videoTracks[_di].clips.numItems; _dj++) {
_dk = _d8.videoTracks[_di].clips[_dj]; _dl = Number(_dk.start.ticks); _dm = Number(_dk.end.ticks);
if (_dl < _dt.f - _d9 / 2 && _dm > _dt.f + _d9 / 2 && !rtOff(_dk) && !rtAdj(_dk)) { _du = { e: _dt.e, piste: _dt.piste, d: _dt.f, f: _dm }; break; }
}
}
if (_du) { _dd = _du; break; }
}
var _dv = { fps: _da, im: _d9, w: Number(_d8.frameSizeHorizontal), h: Number(_d8.frameSizeVertical), pos: String(_db), sousPiste: _df, apresIci: Math.round((_dg - _db) / _d9), avant: 0, apres: 0, fin: String(_dh), modele: rtModele(_d8) ? true : false, sequence: _d8.name, id: _d8.sequenceID };
if (_dd) {
_dv.coupe = String(_dd.d); _dv.piste = _dd.piste; _dv.apres = Math.round((_dd.f - _dd.d) / _d9);
for (var _dw = _d8.videoTracks.numTracks - 1; _dw >= 0; _dw--) {
if (_d8.videoTracks[_dw].isMuted()) continue;
for (var _dx = 0; _dx < _d8.videoTracks[_dw].clips.numItems; _dx++) {
var _dy = _d8.videoTracks[_dw].clips[_dx], _dz = Number(_dy.start.ticks), _e0 = Number(_dy.end.ticks);
if (_dz < _dd.d - _d9 / 2 && _e0 >= _dd.d - _d9 / 2 && !rtEstRed(_dy) && !rtOff(_dy) && !rtAdj(_dy)) _dv.avant = Math.max(_dv.avant, Math.round((_dd.d - _dz) / _d9));
}
}
}
return rtJson(_dv);
} catch (_e3) { return rtJson({ err: _e3.toString() + " (ligne " + _e3.line + ")" }); }
}
function rtModeleExport(_e4) {
var _e5 = app.project.activeSequence, _e6 = _e5.sequenceID;
try {
app.enableQE();
var _e7 = app.project.rootItem, _e8 = {}, _e9;
for (_e9 = 0; _e9 < _e7.children.numItems; _e9++) _e8[_e7.children[_e9].nodeId] = 1;
qe.project.newTransparentVideo(Number(_e5.frameSizeHorizontal), Number(_e5.frameSizeVertical), Number(_e5.timebase), 1, 1);
var _ea = null; for (_e9 = 0; _e9 < _e7.children.numItems; _e9++) if (!_e8[_e7.children[_e9].nodeId]) _ea = _e7.children[_e9];
if (!_ea) return "ERR:Vidéo transparente non créée.";
_ea.name = rtNomModele(_e5);
app.project.createNewSequenceFromClips("RED_TMP", [_ea], app.project.rootItem);
var _eb = app.project.activeSequence; if (_eb.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_eb.exportAsProject(_e4);
app.project.deleteSequence(_eb);
var _ec = _e7.createBin("RED_TMP_BIN"); _ea.moveBin(_ec); _ec.deleteBin();
rtRetour(_e6);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_ed) { rtRetour(_e6); return "ERR:" + _ed.toString() + " (ligne " + _ed.line + ")"; }
}
function rtRetour(_ee) { for (var _ef = 0; _ef < app.project.sequences.numSequences; _ef++) if (app.project.sequences[_ef].sequenceID === _ee) { app.project.activeSequence = app.project.sequences[_ef]; return; } }
function rtModeleImport(_eg) {
var _eh = app.project.activeSequence, _ei = _eh.sequenceID, _ej = rtNomModele(_eh);
try {
var _ek = rtDossier(true);
app.project.importFiles([_eg], true, _ek, false);
function _el(_eo) { for (var _ep = _eo.children.numItems - 1; _ep >= 0; _ep--) { var _eq = _eo.children[_ep]; if (_eq.type === 2) _el(_eq); else if (_eq.isSequence() && _eq.name === "RED_TMP") { for (var _er = app.project.sequences.numSequences - 1; _er >= 0; _er--) if (app.project.sequences[_er].projectItem.nodeId === _eq.nodeId) { app.project.deleteSequence(app.project.sequences[_er]); break; } } else if (_eq.name === _ej && _eo !== _ek) _eq.moveBin(_ek); } }
_el(_ek);
var _em = app.project.rootItem; for (var _en = _em.children.numItems - 1; _en >= 0; _en--) if (_em.children[_en].name === _ej) _em.children[_en].moveBin(_ek);
rtRetour(_ei);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_es) { rtRetour(_ei); return "ERR:" + _es.toString() + " (ligne " + _es.line + ")"; }
}
function rtAutreCoupe(_et, _eu, _ev, _ew) {
for (var _ex = 0; _ex < _et.videoTracks.numTracks; _ex++) for (var _ey = 0; _ey < _et.videoTracks[_ex].clips.numItems; _ey++) {
var _ez = _et.videoTracks[_ex].clips[_ey], _f0 = Number(_ez.start.ticks);
if (_f0 >= _eu - _ew / 2 && _f0 < _ev - _ew / 2 && _ez.name.indexOf("RED ") !== 0 && !rtAdj(_ez)) return true;
}
return false;
}
function rtEnleve(_f1, _f2) {
try {
var _f3 = app.project.activeSequence, _f4 = Number(_f3.timebase), _f5 = Number(_f1), _f6 = 0, _f7 = null;
for (var _f8 = 0; _f8 < _f3.videoTracks.numTracks; _f8++) for (var _f9 = _f3.videoTracks[_f8].clips.numItems - 1; _f9 >= 0; _f9--) {
var _fa = _f3.videoTracks[_f8].clips[_f9]; if (!rtEstRed(_fa)) continue;
if (Number(_fa.start.ticks) <= _f5 + _f4 / 2 && Number(_fa.end.ticks) > _f5 + _f4 / 2) { if (_f2) { if (_f5 - Number(_fa.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_f3, Number(_fa.start.ticks), _f5, _f4)) { _fa.remove(false, false); _f6++; } } else _f7 = _fa; }
}
var _fb = null, _fc = 0, _fd = _f3.getSelection ? _f3.getSelection() : null; for (_f9 = 0; !_f2 && _fd && _f9 < _fd.length; _f9++) if (_fd[_f9] && rtEstRed(_fd[_f9])) { _fb = _fd[_f9]; _fc++; } if (_fc === 1) _f7 = _fb;
if (_f7) { _f7.remove(false, false); _f6 = 1; }
return "OK:" + _f6;
} catch (_fe) { return "ERR:" + _fe.toString(); }
}
function rtSelection() {
try {
var _ff = app.project.activeSequence, _fg = _ff ? _ff.getSelection() : null, _fh = null, _fi = 0, _fj, _fk, _fl;
for (_fj = 0; _fg && _fj < _fg.length; _fj++) if (_fg[_fj] && rtEstRed(_fg[_fj])) { _fh = _fg[_fj]; _fi++; }
if (_fi !== 1) return rtJson({ n: _fi, tout: _fg ? _fg.length : 0 });
for (_fk = 0; _fk < _ff.videoTracks.numTracks; _fk++) for (_fl = 0; _fl < _ff.videoTracks[_fk].clips.numItems; _fl++) {
var _fm = _ff.videoTracks[_fk].clips[_fl];
if (_fm.nodeId === _fh.nodeId) return rtJson({ n: 1, id: _ff.sequenceID, nom: _fm.name, start: String(_fm.start.ticks), piste: _fk, im: Number(_ff.timebase) });
}
return rtJson({ n: 0 });
} catch (_fn) { return rtJson({ n: 0, err: _fn.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_fo) {
try {
var _fp = _fo.getMarkers(), _fq = _fp.getFirstMarker(); while (_fq) { if (Math.abs(_fq.start.seconds - RT_REPERE) < 0.001) return; _fq = _fp.getNextMarker(_fq); }
_fq = _fp.createMarker(RT_REPERE); _fq.name = "COUPE"; _fq.setColorByIndex(4);
} catch (_fr) {}
}
function rtDebuts() {
try {
var _fs = app.project.activeSequence, _ft = [], _fu = {}, _fv, _fw, _fx, _fy; if (!_fs) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_fv = 0; _fv < _fs.videoTracks.numTracks; _fv++) { if (_fs.videoTracks[_fv].isMuted()) continue; for (_fw = 0; _fw < _fs.videoTracks[_fv].clips.numItems; _fw++) { _fx = _fs.videoTracks[_fv].clips[_fw]; if (!_fx.isSelected() || !coFilme(_fx)) continue; _fy = String(_fx.start.ticks); if (!_fu[_fy]) { _fu[_fy] = 1; _ft.push(_fy); } } }
_ft.sort(function (_fz, _g0) { return Number(_fz) - Number(_g0); });
return rtJson({ id: _fs.sequenceID, pos: String(_fs.getPlayerPosition().ticks), debuts: _ft });
} catch (_g1) { return rtJson({ err: _g1.toString() }); }
}
function rtEnleveSerie(_g2, _g3) {
try {
var _g4 = app.project.activeSequence, _g5 = 0, _g6, _g7, _g8; if (!_g4 || _g4.sequenceID !== _g2) return "ERR:Reviens sur la séquence de la série.";
for (_g6 = 0; _g6 < _g3.length; _g6++) { if (_g3[_g6][0] >= _g4.videoTracks.numTracks) continue; _g8 = _g4.videoTracks[_g3[_g6][0]].clips; for (_g7 = _g8.numItems - 1; _g7 >= 0; _g7--) if (rtEstRed(_g8[_g7]) && String(_g8[_g7].start.ticks) === String(_g3[_g6][1])) { _g8[_g7].remove(false, false); _g5++; break; } }
return "OK:" + _g5;
} catch (_g9) { return "ERR:" + _g9.toString(); }
}
function rtPose(_ga) {
var _gb = null;
try {
var _gc = app.project.activeSequence, _gd = Number(_gc.timebase), _ge = Number(_ga.cible), _gf, _gg, _gh;
if (_ga.seq && _ga.seq !== _gc.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _gi = rtModele(_gc); if (!_gi) return "ERR:Calque modèle absent.";
app.enableQE();
var _gj = qe.project.getVideoEffectList(), _gk = {}, _gl = [];
for (_gf = 0; _gf < _gj.length; _gf++) _gk[(typeof _gj[_gf] === "string") ? _gj[_gf] : _gj[_gf].name] = 1;
for (_gf = 0; _gf < _ga.effets.length; _gf++) {
var _gm = RT_FX[_ga.effets[_gf].n][1], _gn = null; for (_gg = 0; _gg < _gm.length && !_gn; _gg++) if (_gk[_gm[_gg]]) _gn = _gm[_gg];
if (!_gn) return "ERR:Effet absent de ce Premiere : " + _gm[0]; _gl.push(_gn);
}
var _go = null;
if (_ga.ancien && _gc.videoTracks.numTracks > _ga.ancien.piste) { var _gp = _gc.videoTracks[_ga.ancien.piste].clips; for (_gf = 0; _gf < _gp.numItems; _gf++) if (String(_gp[_gf].start.ticks) === String(_ga.ancien.start) && rtEstRed(_gp[_gf])) _go = _gp[_gf]; }
if (_go) _go.remove(false, false);
var _gq = _ge + _ga.de * _gd, _gr = _ge + _ga.a * _gd, _gs = -1;
function _gt(_he) { var _hf = _gc.videoTracks[_he].clips; for (var _hg = 0; _hg < _hf.numItems; _hg++) if (Number(_hf[_hg].start.ticks) < _gr - _gd / 2 && Number(_hf[_hg].end.ticks) > _gq + _gd / 2) return true; return false; }
function _gu(_hh) { var _hi = _gc.videoTracks[_hh]; return !_hi.isLocked() && !_hi.isMuted(); }
if (_go && _ga.ancien.piste > _ga.piste && _ga.ancien.piste < _gc.videoTracks.numTracks && _gu(_ga.ancien.piste) && !_gt(_ga.ancien.piste)) _gs = _ga.ancien.piste;
var _gv = _ga.piste, _gw = 0; for (_gf = _ga.piste + 1; _gf < _gc.videoTracks.numTracks; _gf++) for (_gg = 0; _gg < _gc.videoTracks[_gf].clips.numItems; _gg++) { var _gx = _gc.videoTracks[_gf].clips[_gg]; if (Number(_gx.start.ticks) < _gr - _gd / 2 && Number(_gx.end.ticks) > _gq + _gd / 2 && rtEstRed(_gx)) { _gv = _gf; _gw++; } }
for (var _gy = _gv + 1; _gy < _gc.videoTracks.numTracks && _gs < 0; _gy++) if (_gu(_gy) && !_gt(_gy)) _gs = _gy;
if (_gs < 0) {
var _gz = _gc.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _gz, 0);
if (_gc.videoTracks.numTracks <= _gz) return "ERR:Ajoute une piste vidéo libre au-dessus."; _gs = _gz;
}
rtRepere(_gi); _gi.setInPoint(RT_REPERE + (_gq - _ge) / RT_TICKS, 4); _gi.setOutPoint(RT_REPERE + (_gr - _ge) / RT_TICKS, 4);
var _h0 = _gc.videoTracks[_gs]; _h0.overwriteClip(_gi, rtT(_gq));
for (_gh = 0; _gh < _h0.clips.numItems; _gh++) if (Math.abs(Number(_h0.clips[_gh].start.ticks) - _gq) < _gd / 2) _gb = _h0.clips[_gh];
if (!_gb) return "ERR:Calque non posé.";
if (Math.abs(Number(_gb.end.ticks) - _gr) > _gd / 2) _gb.end = rtT(_gr);
_gb.name = _ga.nom;
var _h1 = qe.project.getActiveSequence().getVideoTrackAt(_gs), _h2 = null;
for (_gh = 0; _gh < _h1.numItems; _gh++) { var _h3 = _h1.getItemAt(_gh); if (_h3 && _h3.type === "Clip" && String(_h3.start.ticks) === String(_gb.start.ticks)) { _h2 = _h3; break; } }
if (!_h2) { _gb.remove(false, false); return "ERR:Calque introuvable."; }
for (_gf = 0; _gf < _gl.length; _gf++) _h2.addVideoEffect(qe.project.getVideoEffectByName(_gl[_gf]));
var _h4 = _gl.length, _h5 = _gb.inPoint.seconds, _h6 = 0;
for (_gf = 0; _gf < _h4; _gf++) {
var _h7 = _ga.effets[_gf], _h8 = _gb.components[2 + _h4 - 1 - _gf];
if (!_h8 || _h8.matchName !== RT_FX[_h7.n][0]) { _gb.remove(false, false); return "ERR:Ordre des effets inattendu (" + _h7.n + ")."; }
for (_gg = 0; _gg < _h7.fixe.length; _gg++) { var _h9 = _h7.fixe[_gg][1]; _h8.properties[_h7.fixe[_gg][0]].setValue(_h9 === "oui" ? true : (_h9 === "non" ? false : _h9), false); }
for (_gg = 0; _gg < _h7.anim.length; _gg++) {
var _ha = _h8.properties[_h7.anim[_gg][0]], _hb = _h7.anim[_gg][1];
if (_hb.length === 1) { _ha.setValue(_hb[0][1], false); continue; }
_ha.setTimeVarying(true);
for (_gh = 0; _gh < _hb.length; _gh++) { var _hc = new Time(); _hc.seconds = _h5 + (_hb[_gh][0] - _ga.de) / _ga.fps; _ha.addKey(_hc); _ha.setValueAtKey(_hc, _hb[_gh][1], false); _h6++; }
}
}
try { var _hd = _gc.getSelection(); for (_gf = 0; _hd && _gf < _hd.length; _gf++) _hd[_gf].setSelected(false, false); _gb.setSelected(false, true); } catch (_hj) {}
return "OK:" + _h6 + "/" + _gs + "/" + _gb.start.ticks + "/" + (_go ? 0 : _gw);
} catch (_hk) { try { if (_gb) _gb.remove(false, false); } catch (_hl) {} return "ERR:" + _hk.toString() + " (ligne " + _hk.line + ")"; }
}
function rtPhotoPng(_hm) {
var _hn = new File(_hm).fsName, _ho = new File(_hn + ".png"), _hp = [_hn, _hn + ".png", _hm], _hq, _hr, _hs, _ht, _hu; if (_ho.exists) _ho.remove(); app.enableQE();
for (_hq = 0; _hq < _hp.length; _hq++) {
try { var _hv = qe.project.getActiveSequence(); _hv.exportFramePNG(_hv.CTI.timecode, _hp[_hq]); } catch (_hw) { if (_hq === _hp.length - 1) throw _hw; }
for (_hr = 0; _hr < 8; _hr++) {
if (_ho.exists && _ho.length > 0) return;
_ht = [_hn, _hn + ".png.png"]; for (_hs = 0; _hs < 2; _hs++) { _hu = new File(_ht[_hs]); if (_hu.exists && _hu.length > 0 && _hu.rename(_ho.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _ho.parent.fsName);
}
function rtImages(_hx) {
var _hy = app.project.activeSequence, _hz = null, _i0 = [];
function _i1() { for (var _ia = 0; _ia < _i0.length; _ia++) _i0[_ia].disabled = false; if (_hz !== null) _hy.setPlayerPosition(String(_hz)); }
try {
var _i2 = eval("(" + rtInfo() + ")"); if (_i2.err) return "ERR:" + _i2.err; if (!_i2.coupe) { if (_i2.sousPiste < 0) return "ERR:pas de plan"; _i2.coupe = _i2.pos; }
for (var _i3 = 0; _i3 < _hy.videoTracks.numTracks; _i3++) for (var _i4 = 0; _i4 < _hy.videoTracks[_i3].clips.numItems; _i4++) { var _i5 = _hy.videoTracks[_i3].clips[_i4]; if (rtEstRed(_i5) && !_i5.disabled && Math.abs(Number(_i5.start.ticks) - Number(_i2.coupe)) < RT_TICKS * 20) { _i5.disabled = true; _i0.push(_i5); } }
app.enableQE(); _hz = _hy.getPlayerPosition().ticks;
var _i6 = Number(_hy.timebase), _i7 = Number(_i2.coupe);
var _i8 = [_i7 - _i6 * Math.max(1, Math.min(Math.round(_i2.fps * .28), _i2.avant - 1)), _i7 + _i6 * Math.max(0, Math.min(Math.round(_i2.fps * .8), _i2.apres - 2))];
if (_i2.avant < 1) _i8[0] = _i8[1];
for (var _i9 = 0; _i9 < 2; _i9++) { _hy.setPlayerPosition(String(Math.round(_i8[_i9]))); rtPhotoPng(_hx + "/red-apercu-" + (_i9 ? "b" : "a")); }
_i1();
return "OK";
} catch (_ib) { _i1(); return "ERR:" + _ib.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_ic) { return _ic.name.indexOf(CO_BASE) === 0 && rtAdj(_ic); }
function coEstStyle(_id) { return _id.name.indexOf(CO_NOM) === 0 && rtAdj(_id); }
function coNotre(_ie) {
for (var _if = 0; _if < _ie.components.numItems; _if++) { var _ig = _ie.components[_if]; if (_ig.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_ig.properties[113].getValue()) - CO_MARQUE) < 0.01) return _ig; } catch (_ih) {} }
return null;
}
function coPlan(_ii, _ij) { var _ik = app.project.activeSequence.videoTracks[_ii]; if (!_ik) return null; for (var _il = 0; _il < _ik.clips.numItems; _il++) if (String(_ik.clips[_il].start.ticks) === String(_ij)) return _ik.clips[_il]; return null; }
function coQe(_im, _in) { app.enableQE(); var _io = qe.project.getActiveSequence().getVideoTrackAt(_im); for (var _ip = 0; _ip < _io.numItems; _ip++) { var _iq = _io.getItemAt(_ip); if (_iq && _iq.type === "Clip" && String(_iq.start.ticks) === String(_in)) return _iq; } return null; }
function coEffet(_ir) { app.enableQE(); var _is = qe.project.getVideoEffectList(), _it, _iu; for (_iu = 0; _iu < _ir.length; _iu++) for (_it = 0; _it < _is.length; _it++) if ((typeof _is[_it] === "string" ? _is[_it] : _is[_it].name) === _ir[_iu]) return _ir[_iu]; return null; }
function coFilme(_iv) {
if (rtAdj(_iv) || rtOff(_iv) || rtEstRed(_iv) || lumEst(_iv) || poEst(_iv)) return false;
try { var _iw = _iv.projectItem; if (!_iw) return false; return _iw.isSequence() || _iw.getMediaPath() !== ""; } catch (_ix) { return false; }
}
function coListe(_iy) {
try {
var _iz = app.project.activeSequence; if (!_iz) return rtJson({ err: "Ouvre une séquence d'abord." });
var _j0 = [], _j1, _j2, _j3 = 0, _j4 = null, _j5 = null;
for (_j1 = 0; _j1 < _iz.videoTracks.numTracks; _j1++) {
var _j6 = _iz.videoTracks[_j1];
for (_j2 = 0; _j2 < _j6.clips.numItems; _j2++) {
var _j7 = _j6.clips[_j2]; if (coEstStyle(_j7)) { _j4 = _j7.name; continue; } if (coEstBase(_j7)) { _j5 = Math.round(_j7.components[0].properties[0].getValue()); continue; }
if (!coFilme(_j7)) continue; if (Number(_j7.end.ticks) > _j3) _j3 = Number(_j7.end.ticks);
if (_j6.isMuted() || _j6.isLocked() || (_iy && !_j7.isSelected())) continue;
_j0.push({ p: _j1, s: String(_j7.start.ticks), e: String(_j7.end.ticks), nom: _j7.name, m: _j7.projectItem.nodeId, fait: coNotre(_j7) ? true : false });
}
}
_j0.sort(function (_j8, _j9) { return Number(_j8.s) - Number(_j9.s) || _j8.p - _j9.p; });
return rtJson({ id: _iz.sequenceID, nom: _iz.name, w: Number(_iz.frameSizeHorizontal), h: Number(_iz.frameSizeVertical), pos: String(_iz.getPlayerPosition().ticks), fin: String(_j3), style: _j4, base: _j5, modele: rtModele(_iz) ? true : false, plans: _j0 });
} catch (_ja) { return rtJson({ err: _ja.toString() + " (ligne " + _ja.line + ")" }); }
}
function coEcrit(_jb, _jc, _jd, _je) {
var _jf = coNotre(_jb), _jg;
if (!_jf) {
var _jh = _jb.components.numItems, _ji = coEffet(["Couleur Lumetri", "Lumetri Color"]), _jj = coQe(_jc, _jd);
if (!_ji || !_jj) return "ERR:Effet Couleur Lumetri introuvable.";
_jj.addVideoEffect(qe.project.getVideoEffectByName(_ji));
if (_jb.components.numItems !== _jh + 1 || _jb.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_jf = _jb.components[2]; _jf.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_jb)) return "ERR:Effet non reconnu.";
}
for (_jg = 0; _jg < _je.length; _jg++) _jf.properties[_je[_jg][0]].setValue(_je[_jg][1], false);
return "OK";
}
function coRegle(_jk, _jl, _jm, _jn) {
try { var _jo = app.project.activeSequence; if (!_jo || _jo.sequenceID !== _jk) return "ERR:La séquence a changé."; var _jp = coPlan(_jl, _jm); if (!_jp) return "ERR:Plan introuvable."; return coEcrit(_jp, _jl, _jm, _jn); } catch (_jq) { return "ERR:" + _jq.toString(); }
}
function coRendu(_jr, _js, _jt, _ju, _jv) {
var _jw = app.project.activeSequence, _jx = [], _jy = "OK";
try {
if (!_jw || _jw.sequenceID !== _jr) return "ERR:La séquence a changé."; var _jz = coPlan(_js, _jt); if (!_jz) return "ERR:Plan introuvable.";
if (_ju) { _jy = coEcrit(_jz, _js, _jt, _ju); if (_jy !== "OK") return _jy; }
var _k0 = Number(_jw.timebase), _k1 = Number(_jz.start.ticks) + Math.floor((Number(_jz.end.ticks) - Number(_jz.start.ticks)) / _k0 / 2) * _k0;
for (var _k2 = _js + 1; _k2 < _jw.videoTracks.numTracks; _k2++) for (var _k3 = 0; _k3 < _jw.videoTracks[_k2].clips.numItems; _k3++) { var _k4 = _jw.videoTracks[_k2].clips[_k3]; if (Number(_k4.start.ticks) <= _k1 && Number(_k4.end.ticks) > _k1 && !rtOff(_k4) && !coEstBase(_k4)) { _k4.disabled = true; _jx.push(_k4); } }
app.enableQE(); _jw.setPlayerPosition(String(_k1)); rtPhotoPng(_jv);
} catch (_k6) { _jy = "ERR:" + _k6.toString(); }
for (var _k5 = 0; _k5 < _jx.length; _k5++) try { _jx[_k5].disabled = false; } catch (_k7) {}
return _jy;
}
function coImage(_k8) {
var _k9 = app.project.activeSequence, _ka = [], _kb = "OK", _kc, _kd; if (!_k9) return "ERR:Ouvre une séquence d'abord.";
try {
for (_kc = 0; _kc < _k9.videoTracks.numTracks; _kc++) for (_kd = 0; _kd < _k9.videoTracks[_kc].clips.numItems; _kd++) { var _ke = _k9.videoTracks[_kc].clips[_kd]; if (coEstStyle(_ke) && !rtOff(_ke)) { _ke.disabled = true; _ka.push(_ke); } }
rtPhotoPng(_k8);
} catch (_kf) { _kb = "ERR:" + _kf.toString(); }
for (_kd = 0; _kd < _ka.length; _kd++) try { _ka[_kd].disabled = false; } catch (_kg) {}
return _kb;
}
function coPos() { try { var _kh = app.project.activeSequence; return _kh ? "OK:" + _kh.sequenceID + "|" + _kh.getPlayerPosition().ticks : "NON"; } catch (_ki) { return "NON"; } }
function coVue(_kj) { try { var _kk = app.project.activeSequence; if (!_kk) return "NON"; app.enableQE(); lumPhoto(_kj); var _kl = coTrouveStyle(_kk); return "OK:" + (_kl && !rtOff(_kl.c) ? 1 : 0); } catch (_km) { return "ERR:" + _km.toString(); } }
function coVa(_kn) { try { app.project.activeSequence.setPlayerPosition(String(_kn)); return "OK"; } catch (_ko) { return "ERR:" + _ko.toString(); } }
function coEnleve(_kp) {
try {
var _kq = app.project.activeSequence, _kr = 0, _ks = 0, _kt, _ku, _kv; if (!_kq) return "ERR:Ouvre une séquence d'abord.";
for (_kt = 0; _kt < _kq.videoTracks.numTracks; _kt++) for (_ku = 0; _ku < _kq.videoTracks[_kt].clips.numItems; _ku++) {
var _kw = _kq.videoTracks[_kt].clips[_ku], _kx; if (rtAdj(_kw) || (_kp && !_kw.isSelected())) continue; _kx = coNotre(_kw); if (!_kx) continue;
var _ky = -1; for (_kv = 0; _kv < _kw.components.numItems; _kv++) if (_kw.components[_kv].matchName === CO_LUM) { _ky++; var _kz = _kw.components[_kv]; if (Math.abs(Number(_kz.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _l0 = coQe(_kt, _kw.start.ticks), _l1 = -1, _l2 = _kw.components.numItems;
for (_kv = 0; _l0 && _kv < _l0.numComponents; _kv++) { var _l3 = _l0.getComponentAt(_kv); if (_l3 && /Lumetri/.test(String(_l3.name))) { _l1++; if (_l1 === _ky) { try { _l3.remove(); } catch (_l5) {} break; } } }
if (_kw.components.numItems < _l2 && !coNotre(_kw)) { _kr++; continue; }
_kx = coNotre(_kw); if (_kx) { var _l4 = [14, 15, 19, 20, 21, 22, 24]; for (_kv = 0; _kv < _l4.length; _kv++) _kx.properties[_l4[_kv]].setValue(0, false); _ks++; }
}
return "OK:" + _kr + "/" + _ks;
} catch (_l6) { return "ERR:" + _l6.toString() + " (ligne " + _l6.line + ")"; }
}
function coVoir(_l7) {
try { var _l8 = app.project.activeSequence, _l9 = 0; for (var _la = 0; _la < _l8.videoTracks.numTracks; _la++) for (var _lb = 0; _lb < _l8.videoTracks[_la].clips.numItems; _lb++) { var _lc = _l8.videoTracks[_la].clips[_lb]; if (coEstStyle(_lc)) { _lc.disabled = !_l7; _l9++; } } return "OK:" + _l9; } catch (_ld) { return "ERR:" + _ld.toString(); }
}
function coLutCherche() { try { var _le = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _lf, _lg; for (_lf = 0; _lf < _le.length; _lf++) { var _lh = new Folder(_le[_lf]).getFiles("*.cube"), _li = null; for (_lg = 0; _lh && _lg < _lh.length; _lg++) if (!/^\._/.test(_lh[_lg].name) && /v-?709/i.test(decodeURI(_lh[_lg].name)) && !_li) _li = _lh[_lg]; if (_li) return "OK:" + _li.fsName; } return "OK:"; } catch (_lj) { return "OK:"; } }
function coBaseModele(_lk) { var _ll = rtDossier(false); if (!_ll) return null; for (var _lm = 0; _lm < _ll.children.numItems; _lm++) if (_ll.children[_lm].name === _lk) return _ll.children[_lm]; return null; }
function coBasePret(_ln) { return coBaseModele(_ln) ? "OK:1" : "OK:0"; }
function coBaseImport(_lo, _lp) {
var _lq = app.project.activeSequence.sequenceID;
try {
var _lr = rtDossier(true); app.project.importFiles([_lo], true, _lr, false);
function _ls(_lv) { for (var _lw = _lv.children.numItems - 1; _lw >= 0; _lw--) { var _lx = _lv.children[_lw]; if (_lx.type === 2) _ls(_lx); else if (_lx.isSequence() && _lx.name === "RED_TMP") { for (var _ly = app.project.sequences.numSequences - 1; _ly >= 0; _ly--) if (app.project.sequences[_ly].projectItem.nodeId === _lx.nodeId) { app.project.deleteSequence(app.project.sequences[_ly]); break; } } else if (_lx.name === _lp && _lv !== _lr) _lx.moveBin(_lr); } }
_ls(_lr); var _lt = app.project.rootItem; for (var _lu = _lt.children.numItems - 1; _lu >= 0; _lu--) if (_lt.children[_lu].name === _lp) _lt.children[_lu].moveBin(_lr);
rtRetour(_lq); return coBaseModele(_lp) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_lz) { rtRetour(_lq); return "ERR:" + _lz.toString() + " (ligne " + _lz.line + ")"; }
}
function coTrouveBase(_m0) { for (var _m1 = 0; _m1 < _m0.videoTracks.numTracks; _m1++) for (var _m2 = 0; _m2 < _m0.videoTracks[_m1].clips.numItems; _m2++) if (coEstBase(_m0.videoTracks[_m1].clips[_m2])) return { c: _m0.videoTracks[_m1].clips[_m2], p: _m1 }; return null; }
function coBase(_m3) {
var _m4 = null;
try {
var _m5 = app.project.activeSequence, _m6, _m7, _m8; if (!_m5 || _m5.sequenceID !== _m3.id) return "ERR:La séquence a changé."; var _m9 = coTrouveBase(_m5), _ma = _m9 ? _m9.c : null, _mb = Number(_m5.timebase), _mc = Number(_m3.fin), _md = _m9 ? _m9.p : -1;
if (_m3.nom && (!_ma || _ma.projectItem.name !== _m3.nom)) {
var _me = coBaseModele(_m3.nom), _mf = -1; if (!_me) return "ERR:Calque 709 absent."; if (!(_mc > 0)) return "ERR:La séquence est vide.";
if (_ma) { _ma.remove(false, false); _ma = null; }
else {
for (_m7 = 0; _m7 < _m5.videoTracks.numTracks; _m7++) for (_m6 = 0; _m6 < _m5.videoTracks[_m7].clips.numItems; _m6++) { _m8 = _m5.videoTracks[_m7].clips[_m6]; if (coFilme(_m8) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_m8.projectItem.getMediaPath())) _mf = _m7; }
if (_mf < 0) return "ERR:Aucun plan filmé dans cette séquence."; _md = _mf + 1;
if (_md >= _m5.videoTracks.numTracks || _m5.videoTracks[_md].clips.numItems || _m5.videoTracks[_md].isLocked() || _m5.videoTracks[_md].isMuted()) { var _mg = _m5.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _md, 0); if (_m5.videoTracks.numTracks <= _mg || _m5.videoTracks[_md].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_me.setInPoint(0, 4); _me.setOutPoint(_mc / RT_TICKS, 4); _m5.videoTracks[_md].overwriteClip(_me, rtT(0)); for (_m6 = 0; _m6 < _m5.videoTracks[_md].clips.numItems; _m6++) if (_m5.videoTracks[_md].clips[_m6].projectItem.name === _m3.nom) _ma = _m5.videoTracks[_md].clips[_m6]; if (!_ma) return "ERR:Calque non posé."; _m4 = _ma; _ma.name = CO_BASE + " " + _m3.lut;
}
if (!_ma) return "ERR:Pose d'abord la base 709."; if (_mc > 0 && Math.abs(Number(_ma.end.ticks) - _mc) > _mb / 2) _ma.end = rtT(_mc);
_ma.components[0].properties[0].setValue(_m3.dose, true); if (rtOff(_ma)) _ma.disabled = false; return "OK:" + (_m4 ? 1 : 0);
} catch (_mh) { try { if (_m4) _m4.remove(false, false); } catch (_mi) {} return "ERR:" + _mh.toString() + " (ligne " + _mh.line + ")"; }
}
function coBaseEnleve() { try { var _mj = app.project.activeSequence, _mk = 0, _ml; while (_mk < 20 && (_ml = coTrouveBase(_mj))) { _ml.c.remove(false, false); _mk++; } return "OK:" + _mk; } catch (_mm) { return "ERR:" + _mm.toString(); } }
function coTrouveStyle(_mn) { for (var _mo = _mn.videoTracks.numTracks - 1; _mo >= 0; _mo--) for (var _mp = 0; _mp < _mn.videoTracks[_mo].clips.numItems; _mp++) if (coEstStyle(_mn.videoTracks[_mo].clips[_mp])) return { c: _mn.videoTracks[_mo].clips[_mp], p: _mo }; return null; }
function coStyleEnleve() { try { var _mq = app.project.activeSequence, _mr = 0, _ms; while (_mr < 20 && (_ms = coTrouveStyle(_mq))) { _ms.c.remove(false, false); _mr++; } return "OK:" + _mr; } catch (_mt) { return "ERR:" + _mt.toString(); } }
function coTrouveFx(_mu, _mv) {
for (var _mw = 0; _mw < _mu.components.numItems; _mw++) { var _mx = _mu.components[_mw]; if (_mx.matchName !== _mv.m) continue; if (!_mv.sel || Math.abs(Number(_mx.properties[_mv.sel[0]].getValue()) - _mv.sel[1]) < 1) return { k: _mx, i: _mw }; }
return null;
}
function coPoseFx(_my, _mz, _n0) {
var _n1 = _my.components.numItems, _n2 = coQe(_mz, _my.start.ticks); if (!_n2) return null; _n2.addVideoEffect(qe.project.getVideoEffectByName(_n0)); return _my.components.numItems === _n1 + 1 ? _my.components[2] : null;
}
function coRegleFx(_n3, _n4) { var _n5; if (_n4.coul) _n3.properties[_n4.coul[0]].setColorValue(255, _n4.coul[1], _n4.coul[2], _n4.coul[3], false); for (_n5 = 0; _n5 < _n4.v.length; _n5++) _n3.properties[_n4.v[_n5][0]].setValue(_n4.v[_n5][1], false); }
function coStyle(_n6) {
var _n7 = null, _n8 = null;
try {
var _n9 = app.project.activeSequence, _na, _nb, _nc, _nd; if (!_n9 || _n9.sequenceID !== _n6.id) return "ERR:La séquence a changé.";
_na = Number(_n9.timebase); var _ne = coTrouveStyle(_n9), _nf = _ne ? _ne.c : null, _ng = _n6.fx || [], _nh = _ne ? _ne.p : -1, _ni = 0, _nj = Number(_n6.fin), _nk = [], _nl, _nm;
if (_nf) {
var _nn = 1e9, _no = false;
for (_nb = 0; _nb < _ng.length; _nb++) { _nm = coTrouveFx(_nf, _ng[_nb]); if (_nm) { if (_nm.i > _nn) _no = true; _nn = _nm.i; } }
for (_nb = 0; _nb < _ng.length; _nb++) if (_ng[_nb].on && !coTrouveFx(_nf, _ng[_nb])) { if (_ng[_nb].avant) _no = true; for (_nc = _nb + 1; _nc < _ng.length; _nc++) if (coTrouveFx(_nf, _ng[_nc])) _no = true; }
if (_no) { _n8 = { d: Number(_nf.start.ticks), f: Number(_nf.end.ticks) }; if (_n9.videoTracks[_nh].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_nf || _n8) {
var _np = rtModele(_n9), _nq = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _nr = -1;
if (!_np) return "ERR:Calque modèle absent."; if (!_nq[0] || !_nq[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_nj > 0)) return "ERR:La séquence est vide.";
if (_n8) { _ni = _n8.d; _nj = _n8.f; _nf.remove(false, false); }
else {
for (_nd = 0; _nd < _n9.videoTracks.numTracks; _nd++) if (_n9.videoTracks[_nd].clips.numItems) _nr = _nd;
for (_nd = _nr + 1; _nd < _n9.videoTracks.numTracks && _nh < 0; _nd++) if (!_n9.videoTracks[_nd].isLocked() && !_n9.videoTracks[_nd].isMuted()) _nh = _nd;
if (_nh < 0) { var _ns = _n9.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _ns, 0); if (_n9.videoTracks.numTracks <= _ns) return "ERR:Ajoute une piste vidéo en haut."; _nh = _ns; }
}
_np.setInPoint(0, 4); _np.setOutPoint((_nj - _ni) / RT_TICKS, 4); _n9.videoTracks[_nh].overwriteClip(_np, rtT(_ni)); _nf = null;
for (_nb = 0; _nb < _n9.videoTracks[_nh].clips.numItems; _nb++) if (Math.abs(Number(_n9.videoTracks[_nh].clips[_nb].start.ticks) - _ni) < _na / 2) _nf = _n9.videoTracks[_nh].clips[_nb];
if (!_nf) return "ERR:Calque non posé."; _n7 = _nf;
if (Math.abs(Number(_nf.end.ticks) - _nj) > _na / 2) _nf.end = rtT(_nj);
_nf.name = CO_NOM;
for (_nb = 0; _nb < _ng.length; _nb++) if (_ng[_nb].avant && _ng[_nb].on) { _nl = coEffet(_ng[_nb].noms); if (_nl) coPoseFx(_nf, _nh, _nl); }
if (!coPoseFx(_nf, _nh, _nq[0]) || !coPoseFx(_nf, _nh, _nq[1])) { _nf.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _nt = null, _nu = null; for (_nc = 0; _nc < _nf.components.numItems; _nc++) { if (_nf.components[_nc].matchName === CO_CDL) _nt = _nf.components[_nc]; if (_nf.components[_nc].matchName === CO_LUM) _nu = _nf.components[_nc]; }
if (!_nt || !_nu) { if (_n7) _n7.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_nb = 0; _nb < _n6.cdl.length; _nb++) _nt.properties[_nb].setValue(_n6.cdl[_nb], false);
for (_nb = 0; _nb < _n6.lum.length; _nb++) _nu.properties[_n6.lum[_nb][0]].setValue(_n6.lum[_nb][1], false);
for (_nb = 0; _nb < _ng.length; _nb++) {
_nm = coTrouveFx(_nf, _ng[_nb]); if (!_nm && !_ng[_nb].on) continue;
if (!_nm) { _nl = coEffet(_ng[_nb].noms); _nc = _nl ? coPoseFx(_nf, _nh, _nl) : null; if (!_nc) { _nk.push(_ng[_nb].k); continue; } } else _nc = _nm.k;
coRegleFx(_nc, _ng[_nb]);
}
_nf.components[0].properties[0].setValue(_n6.force, true); _nf.name = _n6.nom; if (rtOff(_nf)) _nf.disabled = false;
return "OK:" + Math.round(Number(_nf.end.ticks) / _na) + "/" + Math.round(Number(_n6.fin) / _na) + "/" + _nk.join(",");
} catch (_nv) { try { if (_n7) _n7.remove(false, false); } catch (_nw) {} return "ERR:" + _nv.toString() + " (ligne " + _nv.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_nx) {
var _ny = app.project.rootItem, _nz = null, _o0, _o1 = new File(_nx).fsName; for (_o0 = 0; _o0 < _ny.children.numItems; _o0++) if (_ny.children[_o0].name === "RED SFX" && _ny.children[_o0].type === 2) _nz = _ny.children[_o0];
if (!_nz) _nz = _ny.createBin("RED SFX");
function _o2() { for (var _o4 = _nz.children.numItems - 1; _o4 >= 0; _o4--) try { if (new File(_nz.children[_o4].getMediaPath()).fsName === _o1) return _nz.children[_o4]; } catch (_o5) {} return null; }
var _o3 = _o2(); if (_o3) return _o3; if (!new File(_nx).exists) return null; app.project.importFiles([_o1], true, _nz, false); return _o2();
}
function sfxTrouve(_o6, _o7, _o8) { if (_o7 >= _o6.audioTracks.numTracks) return null; var _o9 = _o6.audioTracks[_o7].clips; for (var _oa = 0; _oa < _o9.numItems; _oa++) if (String(_o9[_oa].start.ticks) === String(_o8) && _o9[_oa].name.indexOf(SFX_NOM) === 0) return _o9[_oa]; return null; }
function sfxPose(_ob) {
var _oc = null;
try {
var _od = app.project.activeSequence, _oe, _of; if (!_od) return "ERR:Ouvre une séquence d'abord."; if (_ob.seq && _ob.seq !== _od.sequenceID) return "ERR:La séquence a changé.";
var _og = sfxItem(_ob.f); if (!_og) return "ERR:Son introuvable : " + _ob.nom;
var _oh = Number(_od.timebase), _oi = RT_TICKS, _oj = Number(_ob.cible), _ok = _oj - _ob.pic / _ob.v * _oi, _ol = 0; if (_ok < 0) { _ol = -_ok / _oi * _ob.v; _ok = 0; }
_ok = Math.round(_ok / _oh) * _oh; var _om = _ok + (_ob.fin - _ol) / _ob.v * _oi, _on = _oh * 4, _oo = _ok + (_ob.duree - _ol) * _oi; if (_om - _ok < _oh * 2) return "ERR:Son trop court à cet endroit.";
var _op = _ob.ancien ? sfxTrouve(_od, _ob.ancien.piste, _ob.ancien.start) : null, _oq = _op ? _ob.ancien.piste : -1; if (_op) _op.remove(false, false);
function _or(_p1) { var _p2 = _od.audioTracks[_p1]; try { if (_p2.isLocked() || _p2.isMuted()) return false; } catch (_p4) {} for (var _p3 = 0; _p3 < _p2.clips.numItems; _p3++) if (Number(_p2.clips[_p3].start.ticks) < Math.max(_om, _oo) + _on && Number(_p2.clips[_p3].end.ticks) > _ok - _on) return false; return true; }
var _os = _oq >= 0 && _or(_oq) ? _oq : -1; for (_of = 1; _of < _od.audioTracks.numTracks && _os < 0; _of++) if (_or(_of)) _os = _of;
app.enableQE(); if (_os < 0) { var _ot = _od.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _ot); if (_od.audioTracks.numTracks <= _ot) return "ERR:Ajoute une piste audio libre."; _os = _ot; }
_og.setInPoint(_ol, 4); _og.setOutPoint(_ob.duree, 4); var _ou = _od.audioTracks[_os]; _ou.overwriteClip(_og, rtT(_ok));
for (_oe = 0; _oe < _ou.clips.numItems; _oe++) if (Math.abs(Number(_ou.clips[_oe].start.ticks) - _ok) < _oh / 2) _oc = _ou.clips[_oe]; if (!_oc) return "ERR:Son non posé.";
_oc.name = SFX_NOM + _ob.nom; var _ov = 1;
if (Math.abs(_ob.v - 1) > 0.004) {
var _ow = qe.project.getActiveSequence().getAudioTrackAt(_os), _ox = null; for (_oe = 0; _oe < _ow.numItems; _oe++) { var _oy = _ow.getItemAt(_oe); if (_oy && _oy.type === "Clip" && String(_oy.start.ticks) === String(_oc.start.ticks)) _ox = _oy; }
if (_ox) _ox.setSpeed(_ob.v, "", false, _ob.ton === true, false);
_ov = Number(_oc.getSpeed()) || 1; if (Math.abs(_ov - 1) < 0.004 && _ox) _ov = _ob.v;
}
_oc.end = rtT(Number(_oc.start.ticks) + Math.max(_oh, Math.round((_ob.fin - _ol) / _ov * _oi / _oh) * _oh));
var _oz = _oj - (Number(_oc.start.ticks) + (_ob.pic - _ol) / _ov * _oi); if (!_ol && Math.abs(_oz) > _oh / 2 && Math.abs(_oz) < _on) { var _p0 = new Time(); _p0.ticks = String(Math.round(_oz / _oh) * _oh); _oc.move(_p0); }
_oc.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _ob.db) - 15) / 20), true);
return "OK:" + _os + "/" + _oc.start.ticks + "/" + Math.round((Number(_oc.start.ticks) + (_ob.pic - _ol) / _ov * _oi - _oj) / _oi * 1000) + "/" + Math.round(_ov * 100);
} catch (_p5) { try { if (_oc) _oc.remove(false, false); } catch (_p6) {} return "ERR:" + _p5.toString() + " (ligne " + _p5.line + ")"; }
}
function sfxEnleve(_p7) {
try {
var _p8 = app.project.activeSequence, _p9 = 0, _pa, _pb, _pc; if (!_p8) return "ERR:Ouvre une séquence d'abord.";
if (_p7) { for (_pa = 0; _pa < _p7.length; _pa++) { _pc = sfxTrouve(_p8, _p7[_pa][0], _p7[_pa][1]); if (_pc) { _pc.remove(false, false); _p9++; } } return "OK:" + _p9; }
var _pd = Number(_p8.getPlayerPosition().ticks); for (_pb = _p8.audioTracks.numTracks - 1; _pb >= 0 && !_p9; _pb--) for (_pa = 0; _pa < _p8.audioTracks[_pb].clips.numItems; _pa++) { _pc = _p8.audioTracks[_pb].clips[_pa]; if (_pc.name.indexOf(SFX_NOM) === 0 && Number(_pc.start.ticks) <= _pd && Number(_pc.end.ticks) > _pd) { _pc.remove(false, false); _p9++; break; } }
return "OK:" + _p9;
} catch (_pe) { return "ERR:" + _pe.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_pf) { return _pf.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_pg, _ph) {
for (var _pi = _pg.videoTracks.numTracks - 1; _pi >= 0; _pi--) { var _pj = _pg.videoTracks[_pi]; if (_pj.isMuted()) continue; for (var _pk = 0; _pk < _pj.clips.numItems; _pk++) { var _pl = _pj.clips[_pk]; if (Number(_pl.start.ticks) <= _ph && Number(_pl.end.ticks) > _ph && !lumEst(_pl) && coFilme(_pl)) return { c: _pl, p: _pi }; } }
return null;
}
function lumFiche(_pm, _pn, _po) { return { p: _po, s: String(_pn.start.ticks), e: String(_pn.end.ticks), nom: _pn.name }; }
function lumPlan(_pp) {
try {
var _pq = app.project.activeSequence; if (!_pq) return rtJson({ err: "Ouvre une séquence d'abord." });
var _pr = Number(_pq.getPlayerPosition().ticks), _ps = [], _pt, _pu, _pv, _pw = null, _px = 0, _py;
for (_pt = 0; _pt < _pq.videoTracks.numTracks; _pt++) for (_pu = 0; _pu < _pq.videoTracks[_pt].clips.numItems; _pu++) { _pv = _pq.videoTracks[_pt].clips[_pu]; if (!_pv.isSelected()) continue; if (lumEst(_pv)) { _px++; _pw = { piste: _pt, start: String(_pv.start.ticks), nom: _pv.name }; } else if (_pp && coFilme(_pv)) _ps.push(lumFiche(_pq, _pv, _pt)); }
if (!_pp) { _py = lumDansPlan(_pq, _pr); if (_py) _ps.push(lumFiche(_pq, _py.c, _py.p)); }
var _pz = ""; try { _pz = new File(app.project.path).parent.fsName; } catch (_q0) {}
return rtJson({ id: _pq.sequenceID, w: Number(_pq.frameSizeHorizontal), h: Number(_pq.frameSizeVertical), im: Number(_pq.timebase), fps: RT_TICKS / Number(_pq.timebase), pos: String(_pr), dossier: _pz, lum: _px === 1 ? _pw : null, plans: _ps });
} catch (_q1) { return rtJson({ err: _q1.toString() + " (ligne " + _q1.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_q2) {
if (lumJpg) { try {
var _q3 = new File(_q2).fsName, _q4 = new File(_q3 + ".jpg"), _q5, _q6 = new File(_q3), _q7 = qe.project.getActiveSequence(); if (_q4.exists) _q4.remove(); _q7.exportFrameJPEG(_q7.CTI.timecode, _q3);
for (_q5 = 0; _q5 < 8; _q5++) { if (_q4.exists && _q4.length > 0) return; if (_q6.exists && _q6.length > 0 && _q6.rename(_q4.name)) return; $.sleep(40); }
} catch (_q8) {} lumJpg = false; }
rtPhotoPng(_q2);
}
function lumPhotos(_q9, _qa, _qb, _qc, _qd) {
var _qe = app.project.activeSequence, _qf = [], _qg = "OK", _qh, _qi = null, _qj, _qk, _ql;
try {
if (!_qe || _qe.sequenceID !== _q9) return "ERR:La séquence a changé."; var _qm = coPlan(_qa, _qb); if (!_qm) return "ERR:Le plan a bougé, recommence.";
var _qn = Number(_qe.timebase), _qo = Number(_qm.start.ticks), _qp = _qo + _qc[0] * _qn, _qq = _qo + (_qc[_qc.length - 1] + 1) * _qn; _qi = _qe.getPlayerPosition().ticks;
for (_qj = _qa + 1; _qj < _qe.videoTracks.numTracks; _qj++) for (_qk = 0; _qk < _qe.videoTracks[_qj].clips.numItems; _qk++) { _qh = _qe.videoTracks[_qj].clips[_qk]; if (Number(_qh.start.ticks) < _qq && Number(_qh.end.ticks) > _qp && !rtOff(_qh) && !coEstBase(_qh)) { _qh.disabled = true; _qf.push(_qh); } }
app.enableQE(); for (_qk = 0; _qk < _qc.length; _qk++) { _qe.setPlayerPosition(String(_qo + _qc[_qk] * _qn)); lumPhoto(_qd + _qc[_qk]); }
} catch (_qr) { _qg = "ERR:" + _qr.toString(); }
for (_ql = 0; _ql < _qf.length; _ql++) try { _qf[_ql].disabled = false; } catch (_qs) {}
if (_qi !== null) try { _qe.setPlayerPosition(String(_qi)); } catch (_qt) {}
return _qg;
}
function lumItem(_qu) {
var _qv = app.project.rootItem, _qw = null, _qx, _qy = new File(_qu).fsName; for (_qx = 0; _qx < _qv.children.numItems; _qx++) if (_qv.children[_qx].name === "RED LUMIÈRES" && _qv.children[_qx].type === 2) _qw = _qv.children[_qx];
if (!_qw) _qw = _qv.createBin("RED LUMIÈRES");
function _qz() { for (var _r1 = _qw.children.numItems - 1; _r1 >= 0; _r1--) try { if (new File(_qw.children[_r1].getMediaPath()).fsName === _qy) return _qw.children[_r1]; } catch (_r2) {} return null; }
var _r0 = _qz(); if (_r0) return _r0; if (!new File(_qu).exists) return null; app.project.importFiles([_qy], true, _qw, false); return _qz();
}
function lumTrouve(_r3, _r4) { if (!_r4 || _r4.piste >= _r3.videoTracks.numTracks) return null; var _r5 = _r3.videoTracks[_r4.piste].clips; for (var _r6 = 0; _r6 < _r5.numItems; _r6++) if (String(_r5[_r6].start.ticks) === String(_r4.start) && lumEst(_r5[_r6])) return _r5[_r6]; return null; }
function lumPose(_r7) {
var _r8 = null;
try {
var _r9 = app.project.activeSequence, _ra, _rb, _rc; if (!_r9 || _r9.sequenceID !== _r7.id) return "ERR:La séquence a changé."; var _rd = coPlan(_r7.p, _r7.s); if (!_rd) return "ERR:Le plan a bougé, recommence.";
var _re = lumItem(_r7.f); if (!_re) return "ERR:Image de lumière introuvable.";
var _rf = Number(_r9.timebase), _rg = Number(_rd.start.ticks), _rh = Number(_rd.end.ticks), _ri = lumTrouve(_r9, _r7.ancien), _rj = _ri ? _r7.ancien.piste : -1; if (_ri) _ri.remove(false, false);
_re.setInPoint(0, 4); _re.setOutPoint((_rh - _rg - _rf / 4) / RT_TICKS, 4); var _rk = _rh;
function _rl(_ru) { var _rv = _r9.videoTracks[_ru]; if (_rv.isLocked() || _rv.isMuted()) return false; for (var _rw = 0; _rw < _rv.clips.numItems; _rw++) if (Number(_rv.clips[_rw].start.ticks) < Math.max(_rh, _rk) - _rf / 2 && Number(_rv.clips[_rw].end.ticks) > _rg + _rf / 2) return false; return true; }
var _rm = _rj > _r7.p && _rl(_rj) ? _rj : -1; for (_rb = _r7.p + 1; _rb < _r9.videoTracks.numTracks && _rm < 0; _rb++) if (_rl(_rb)) _rm = _rb;
if (_rm < 0) { app.enableQE(); var _rn = _r9.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _rn, 0); if (_r9.videoTracks.numTracks <= _rn) return "ERR:Ajoute une piste vidéo libre au-dessus."; _rm = _rn; }
var _ro = _r9.videoTracks[_rm]; _ro.overwriteClip(_re, rtT(_rg)); for (_rc = 0; _rc < _ro.clips.numItems; _rc++) if (Math.abs(Number(_ro.clips[_rc].start.ticks) - _rg) < _rf / 2) _r8 = _ro.clips[_rc]; if (!_r8) return "ERR:Lumière non posée.";
_r8.end = rtT(_rh); if (Math.abs(Number(_r8.end.ticks) - _rh) > _rf) { _r8.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_r8.name = LUM_NOM + _r7.nom; var _rp = _r8.components[0], _rq = _r8.components[1], _rr = Number(_r8.inPoint.ticks);
_rp.properties[1].setValue(22, false); _rq.properties[1].setValue(_r7.ech, false); _rq.properties[4].setValue(_r7.rot, false);
function _rs(_rx, _ry, _rz) { if (_ry.length === 1) { _rx.setValue(_rz(_ry[0]), false); return; } _rx.setTimeVarying(true); for (var _s0 = 0; _s0 < _ry.length; _s0++) { var _s1 = new Time(); _s1.ticks = String(Math.round(_rr + _ry[_s0][0] * _rf)); _rx.addKey(_s1); _rx.setValueAtKey(_s1, _rz(_ry[_s0]), _s0 === _ry.length - 1); } }
_rs(_rp.properties[0], _r7.V, function (_s2) { return _s2[1]; }); _rs(_rq.properties[0], _r7.P, function (_s3) { return [_s3[1], _s3[2]]; });
try { var _rt = _r9.getSelection(); for (_ra = 0; _rt && _ra < _rt.length; _ra++) _rt[_ra].setSelected(false, false); _r8.setSelected(false, true); } catch (_s4) {}
return "OK:" + _rm + "/" + _r8.start.ticks;
} catch (_s5) { try { if (_r8) _r8.remove(false, false); } catch (_s6) {} return "ERR:" + _s5.toString() + " (ligne " + _s5.line + ")"; }
}
function lumEnleve() {
try {
var _s7 = app.project.activeSequence, _s8 = 0, _s9, _sa, _sb; if (!_s7) return "ERR:Ouvre une séquence d'abord."; var _sc = Number(_s7.getPlayerPosition().ticks);
for (_s9 = _s7.videoTracks.numTracks - 1; _s9 >= 0; _s9--) for (_sa = _s7.videoTracks[_s9].clips.numItems - 1; _sa >= 0; _sa--) { _sb = _s7.videoTracks[_s9].clips[_sa]; if (lumEst(_sb) && _sb.isSelected()) { _sb.remove(false, false); _s8++; } }
for (_s9 = _s7.videoTracks.numTracks - 1; _s9 >= 0 && !_s8; _s9--) for (_sa = 0; _sa < _s7.videoTracks[_s9].clips.numItems; _sa++) { _sb = _s7.videoTracks[_s9].clips[_sa]; if (lumEst(_sb) && Number(_sb.start.ticks) <= _sc && Number(_sb.end.ticks) > _sc) { _sb.remove(false, false); _s8++; break; } }
return "OK:" + _s8;
} catch (_sd) { return "ERR:" + _sd.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_se) { return _se.name.indexOf(D3_NOM) === 0 || _se.name.indexOf(D3_FOND) === 0; }
function d3Sous(_sf) {
var _sg = Number(_sf.getPlayerPosition().ticks), _sh, _si, _sj, _sk, _sl = null, _sm = null;
for (_sk = 0; _sk < 2 && !_sl; _sk++) for (_sh = _sf.videoTracks.numTracks - 1; _sh >= 0 && !_sl; _sh--) for (_si = 0; _si < _sf.videoTracks[_sh].clips.numItems; _si++) { _sj = _sf.videoTracks[_sh].clips[_si]; if (_sj.name.indexOf(D3_NOM) === 0 && (_sk ? Number(_sj.start.ticks) <= _sg && Number(_sj.end.ticks) > _sg : _sj.isSelected())) { _sl = { c: _sj, p: _sh }; break; } }
for (_sh = _sf.videoTracks.numTracks - 1, _sk = null; _sh >= 0 && !_sk; _sh--) for (_si = 0; _si < _sf.videoTracks[_sh].clips.numItems; _si++) { _sj = _sf.videoTracks[_sh].clips[_si]; if (_sj.name.indexOf(D3_FOND) === 0 && _sj.isSelected()) { _sk = _sj; break; } }
if (_sk && !(_sl && _sl.c.isSelected())) for (_sh = 0; _sh < _sf.videoTracks.numTracks; _sh++) for (_si = 0; _si < _sf.videoTracks[_sh].clips.numItems; _si++) { _sj = _sf.videoTracks[_sh].clips[_si]; if (_sj.name.indexOf(D3_NOM) === 0 && String(_sj.start.ticks) === String(_sk.start.ticks)) _sl = { c: _sj, p: _sh }; }
if (!_sl) return null;
var _sn = [_sl.c], _so = /\((\d+)\/(\d+)\)$/.exec(_sl.c.name), _sp = true, _sq = _sf.videoTracks[_sl.p].clips, _sr;
while (_so && _sp) { _sp = false; for (_si = 0; _si < _sq.numItems; _si++) { _sj = _sq[_si]; _sr = /\((\d+)\/(\d+)\)$/.exec(_sj.name); if (!_sr || _sr[2] !== _so[2] || _sj.name.indexOf(D3_NOM) !== 0) continue; if (String(_sj.end.ticks) === String(_sn[0].start.ticks) && Number(_sr[1]) === Number(/\((\d+)\//.exec(_sn[0].name)[1]) - 1) { _sn.unshift(_sj); _sp = true; } else if (String(_sj.start.ticks) === String(_sn[_sn.length - 1].end.ticks) && Number(_sr[1]) === Number(/\((\d+)\//.exec(_sn[_sn.length - 1].name)[1]) + 1) { _sn.push(_sj); _sp = true; } } }
for (_sh = _sl.p - 1; _sh >= 0 && !_sm; _sh--) for (_si = 0; _si < _sf.videoTracks[_sh].clips.numItems; _si++) { _sj = _sf.videoTracks[_sh].clips[_si]; if (_sj.name.indexOf(D3_FOND) === 0 && String(_sj.start.ticks) === String(_sn[0].start.ticks)) { _sm = { c: _sj, p: _sh }; break; } }
return { o: { c: _sn[0], p: _sl.p }, f: _sm, S: _sn };
}
function d3Info() {
try {
var _ss = app.project.activeSequence; if (!_ss) return rtJson({ err: "Ouvre une séquence d'abord." }); var _st = "", _su = d3Sous(_ss); try { _st = new File(app.project.path).parent.fsName; } catch (_sv) {}
return rtJson({ id: _ss.sequenceID, w: Number(_ss.frameSizeHorizontal), h: Number(_ss.frameSizeVertical), fps: RT_TICKS / Number(_ss.timebase), dossier: _st, sur: _su ? _su.o.c.name : "", modele: !!rtModele(_ss) });
} catch (_sw) { return rtJson({ err: _sw.toString() + " (ligne " + _sw.line + ")" }); }
}
function d3Suit(_sx) {
try {
var _sy = app.project.activeSequence, _sz, _t0 = null, _t1, _t2; if (!_sy) return "NON"; try { _sz = _sy.getSelection(); if (_sz && _sz.length) _t0 = _sz[0]; } catch (_t3) {}
_t1 = _sy.sequenceID + "|" + _sy.getPlayerPosition().ticks + "|" + (_t0 ? _t0.nodeId + "|" + _t0.start.ticks + "|" + _sz.length : ""); if (_t1 === _sx) return "=";
_t2 = d3Sous(_sy); return rtJson({ cle: _t1, seq: _sy.sequenceID, pos: _sy.getPlayerPosition().seconds, im: Number(_sy.timebase) / RT_TICKS, sur: _t2 ? { id: String(_t2.S[0].nodeId), nom: _t2.S[0].name, t0: _t2.S[0].start.seconds, choisi: !!(_t0 && d3Est(_t0)) } : null });
} catch (_t4) { return "NON"; }
}
function d3Audio(_t5, _t6) {
try {
var _t7 = app.project.activeSequence, _t8 = [], _t9 = {}, _ta, _tb, _tc, _td, _te, _tf; for (_ta = 0; _ta < _t7.audioTracks.numTracks; _ta++) { if (_t7.audioTracks[_ta].isMuted()) continue;
for (_tb = 0; _tb < _t7.audioTracks[_ta].clips.numItems; _tb++) { _tc = _t7.audioTracks[_ta].clips[_tb]; if (_tc.start.seconds >= _t6 || _tc.end.seconds <= _t5 || rtOff(_tc)) continue; _td = ""; try { _td = String(_tc.projectItem.getMediaPath()); } catch (_tg) {} if (!_td) continue; _te = _td + "|" + _tc.start.ticks; if (_t9[_te]) continue; _t9[_te] = 1; _tf = 1; try { _tf = Number(_tc.getSpeed()) || 1; } catch (_th) {} _t8.push({ f: _td, a: _tc.start.seconds, b: _tc.end.seconds, e: _tc.inPoint.seconds, v: _tf }); } }
return rtJson({ L: _t8 });
} catch (_ti) { return "ERR:" + _ti.toString(); }
}
function d3Retire(_tj) { for (var _tk = _tj.S.length - 1; _tk >= 0; _tk--) _tj.S[_tk].remove(false, false); if (_tj.f) _tj.f.c.remove(false, false); }
function d3Item(_tl) {
var _tm = app.project.rootItem, _tn = null, _to, _tp = new File(_tl).fsName; for (_to = 0; _to < _tm.children.numItems; _to++) if (_tm.children[_to].name === "RED 3D" && _tm.children[_to].type === 2) _tn = _tm.children[_to];
if (!_tn) _tn = _tm.createBin("RED 3D");
function _tq() { for (var _ts = _tn.children.numItems - 1; _ts >= 0; _ts--) try { if (new File(_tn.children[_ts].getMediaPath()).fsName === _tp) return _tn.children[_ts]; } catch (_tt) {} return null; }
var _tr = _tq(); if (_tr) return _tr; if (!new File(_tl).exists) return null; app.project.importFiles([_tp], true, _tn, false); return _tq();
}
function d3Vue(_tu) {
var _tv = app.project.activeSequence, _tw = null, _tx = "OK"; if (!_tv) return "ERR:Ouvre une séquence d'abord.";
try {
var _ty = Number(_tv.timebase), _tz = Number(_tv.getPlayerPosition().ticks), _u0, _u1, _u2, _u3 = [], _u4, _u5, _u6, _u7;
for (_u0 = 0; _u0 < _tv.videoTracks.numTracks; _u0++) for (_u1 = 0; _u1 < _tv.videoTracks[_u0].clips.numItems; _u1++) { _u2 = _tv.videoTracks[_u0].clips[_u1]; if (d3Est(_u2) && !rtOff(_u2)) _u3.push([Number(_u2.start.ticks), Number(_u2.end.ticks)]); }
function _u8(_u9) { for (var _ua = 0; _ua < _u3.length; _ua++) if (_u3[_ua][0] <= _u9 && _u3[_ua][1] > _u9) return _u3[_ua]; return null; }
for (_u5 = 0; _u5 < 2; _u5++) { _u4 = _tz; _u6 = 0; while ((_u7 = _u8(_u4)) && _u6++ < 200) _u4 = _u5 ? _u7[1] : _u7[0] - _ty; if (_u4 >= 0 && _u4 < Number(_tv.end) && !_u8(_u4)) break; _u4 = _tz; }
app.enableQE(); if (_u4 !== _tz) { _tw = _tv.getPlayerPosition().ticks; _tv.setPlayerPosition(String(_u4)); }
lumPhoto(_tu);
} catch (_ub) { _tx = "ERR:" + _ub.toString(); }
if (_tw !== null) _tv.setPlayerPosition(_tw);
return _tx;
}
function d3Pistes(_uc, _ud, _ue, _uf) {
var _ug = Number(_uc.timebase), _uh = -1, _ui = [], _uj, _uk, _ul;
for (_uj = 0; _uj < _uc.videoTracks.numTracks; _uj++) for (_uk = 0; _uk < _uc.videoTracks[_uj].clips.numItems; _uk++) { _ul = _uc.videoTracks[_uj].clips[_uk]; if (Number(_ul.start.ticks) < _ue - _ug / 2 && Number(_ul.end.ticks) > _ud + _ug / 2) _uh = _uj; }
for (_uj = _uh + 1; _uj < _uc.videoTracks.numTracks && _ui.length < _uf; _uj++) if (!_uc.videoTracks[_uj].isLocked() && !_uc.videoTracks[_uj].isMuted()) _ui.push(_uj);
while (_ui.length < _uf) { app.enableQE(); var _um = _uc.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _um, 0); if (_uc.videoTracks.numTracks <= _um) return null; _ui.push(_um); }
return _ui;
}
function d3Scene(_un) {
var _uo = null, _up;
try {
var _uq = app.project.activeSequence, _ur, _us; if (!_uq || _uq.sequenceID !== _un.id) return "ERR:La séquence a changé."; var _ut = d3Item(_un.fo); if (!_ut) return "ERR:Fichier de la scène introuvable.";
var _uu = Number(_uq.timebase), _uv = Math.round(Number(_uq.getPlayerPosition().ticks) / _uu) - _un.avance, _uw = _uv * _uu, _ux, _uy, _uz, _v0, _v1;
if (_un.remplace) { _us = d3Sous(_uq); if (!_us) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _uw = Number(_us.o.c.start.ticks); }
else if (_uv < 0) return "ERR:Il manque " + (-_uv) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_us) d3Retire(_us);
_ux = _uw + _un.n * _uu; _uy = d3Pistes(_uq, _uw, _ux, 1); if (!_uy) return "ERR:Ajoute une piste vidéo libre au-dessus."; _uz = _uq.videoTracks[_uy[0]];
_ut.setInPoint(0, 4); _ut.setOutPoint((_un.n * _uu - _uu / 4) / RT_TICKS, 4); _uz.overwriteClip(_ut, rtT(_uw)); for (_up = 0; _up < _uz.clips.numItems; _up++) if (Math.abs(Number(_uz.clips[_up].start.ticks) - _uw) < _uu / 2) _uo = _uz.clips[_up];
if (!_uo) return "ERR:Scène non posée."; _uo.end = rtT(_ux); if (Math.abs(Number(_uo.end.ticks) - _ux) > _uu) throw new Error("Longueur refusée par Premiere."); _uo.name = D3_NOM + _un.nom;
if (_un.fondu > 0) { _v0 = _uo.components[0].properties[0]; _v0.setTimeVarying(true); for (_up = 0; _up < 2; _up++) { _v1 = new Time(); _v1.ticks = String(Math.round(Number(_uo.inPoint.ticks) + (_up ? _un.n - 1 : Math.max(0, _un.n - 1 - _un.fondu)) * _uu)); _v0.addKey(_v1); _v0.setValueAtKey(_v1, _up ? 0 : 100, false); } }
try { var _v2 = _uq.getSelection(); for (_ur = 0; _v2 && _ur < _v2.length; _ur++) _v2[_ur].setSelected(false, false); } catch (_v3) {} _uo.components[1].properties[1].setValue(_un.ech, true);
return "OK:" + _uy[0];
} catch (_v4) { if (_uo) try { _uo.remove(false, false); } catch (_v5) {} return "ERR:" + _v4.toString() + " (ligne " + _v4.line + ")"; }
}
function d3Pose(_v6) {
var _v7 = [];
try {
var _v8 = app.project.activeSequence, _v9, _va, _vb; if (!_v8 || _v8.sequenceID !== _v6.id) return "ERR:La séquence a changé.";
var _vc, _vd, _ve = _v6.ff ? d3Item(_v6.ff) : (_v6.deco ? rtModele(_v8) : null); for (_v9 = 0; _v9 < _v6.L.length; _v9++) if (!(_v6.L[_v9].it = d3Item(_v6.L[_v9].fo))) return "ERR:Fichier de l'objet introuvable : " + _v6.L[_v9].nom; if (_v6.ff && !_ve) return "ERR:Fichier du fond introuvable."; if (_v6.deco && !_ve) return "ERR:Calque modèle absent."; if (_v6.deco) rtRepere(_ve);
var _vf = Number(_v8.timebase), _vg = RT_TICKS, _vh = Math.round(Number(_v8.getPlayerPosition().ticks) / _vf) * _vf, _vi = _v6.n, _vj = null, _vk = [], _vl = [];
if (_v6.remplace) { var _vm = d3Sous(_v8); if (!_vm) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _vh = Number(_vm.o.c.start.ticks); try { _vj = _vm.o.c.components[1].properties[0].isTimeVarying() ? null : _vm.o.c.components[1].properties[0].getValue(); } catch (_w7) {} d3Retire(_vm); }
var _vn = _vh + _vi * _vf;
var _vo = _ve ? 2 : 1; _vk = d3Pistes(_v8, _vh, _vn, _vo); if (!_vk) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _vp(_w8, _w9, _wa, _wb, _wc, _wd) {
var _we = _vh + _wc * _vf, _wf; _wf = _we + _wd * _vf;
_w8.setInPoint(_wb, 4); _w8.setOutPoint(_wb + (_wd * _vf - _vf / 4) / _vg, 4); var _wg = _v8.videoTracks[_w9], _wh = null, _wi; _wg.overwriteClip(_w8, rtT(_we)); for (_wi = 0; _wi < _wg.clips.numItems; _wi++) if (Math.abs(Number(_wg.clips[_wi].start.ticks) - _we) < _vf / 2) _wh = _wg.clips[_wi];
if (!_wh) throw new Error("Objet non posé."); _v7.push(_wh); _wh.end = rtT(_wf); if (Math.abs(Number(_wh.end.ticks) - _wf) > _vf) throw new Error("Longueur refusée par Premiere."); _wh.name = _wa; return _wh;
}
function _vq(_wj, _wk, _wl) { var _wm = coEffet(RT_FX[_wl][1]), _wn = _wm ? coPoseFx(_wj, _wk, _wm) : null; if (!_wn || _wn.matchName !== RT_FX[_wl][0]) { _vl.push(RT_FX[_wl][1][0]); return null; } return _wn; }
function _vr(_wo) { for (var _wp = 1; _wp < _vd.length; _wp++) if (Math.abs(_vd[_wp][_wo] - _vd[0][_wo]) > 1e-3) return true; return false; }
function _vs(_wq, _wr, _ws, _wt) {
var _wu = Number(_wr.inPoint.ticks), _wv, _ww, _wx = false; for (_wv = 0; _wv < _ws.length; _wv++) if (_vr(_ws[_wv])) _wx = true; if (!_wx) { _wq.setValue(_wt(_vd[0]), false); return; }
_wq.setTimeVarying(true); for (_wv = 0; _wv < _vd.length; _wv++) { _ww = new Time(); _ww.ticks = String(Math.round(_wu + _vd[_wv][0] * _vf)); _wq.addKey(_ww); _wq.setValueAtKey(_ww, _wt(_vd[_wv]), false); }
}
function _vt(_wy, _wz) { if (!_vr(6) && !(_vd[0][6] > 0)) return; var _x0 = _vq(_wy, _wz, "teinte"); if (!_x0) return; _x0.properties[0].setColorValue(255, 255, 255, 255, false); _x0.properties[1].setColorValue(255, 255, 255, 255, false); _vs(_x0.properties[2], _wy, [6], function (_x1) { return _x1[6]; }); }
if (_v6.deco) {
var _vu = _vp(_ve, _vk[0], D3_FOND, RT_REPERE, 0, _vi), _vv;
function _vw(_x2, _x3) { var _x4 = Number(_vu.inPoint.ticks), _x5 = _v6.deco.K, _x6, _x7; if (_vi < 3) { _x2.setValue(_x3(1), false); return; } _x2.setTimeVarying(true); for (_x6 = 0; _x6 < _x5.length; _x6++) { if (_x6 && _x6 < _x5.length - 1 && _x5[_x6 - 1] === _x5[_x6] && _x5[_x6 + 1] === _x5[_x6]) continue; _x7 = new Time(); _x7.ticks = String(Math.round(_x4 + _x6 * _vf)); _x2.addKey(_x7); _x2.setValueAtKey(_x7, _x3(_x5[_x6]), false); } }
if (_v6.deco.sombre > 0 && (_vv = _vq(_vu, _vk[0], "niveaux"))) _vw(_vv.properties[3], function (_x8) { return 255 * (1 - _x8 * _v6.deco.sombre); });
if (_v6.deco.flou > 0 && (_vv = _vq(_vu, _vk[0], "flou"))) { _vv.properties[2].setValue(true, false); _vw(_vv.properties[0], function (_x9) { return _x9 * _v6.deco.flou; }); }
} else if (_ve) { _vd = _v6.K; var _vx = _vp(_ve, _vk[0], D3_FOND, 0, 0, _vi), _vy = _vx.components[1].properties[1], _vz = Number(_vx.inPoint.ticks), _w0, _w1; _vt(_vx, _vk[0]); if (_vi < 3) _vy.setValue(_v6.echF * 1.04, false); else { _vy.setTimeVarying(true); for (_w0 = 0; _w0 < 2; _w0++) { _w1 = new Time(); _w1.ticks = String(Math.round(_vz + _w0 * (_vi - 1) * _vf)); _vy.addKey(_w1); _vy.setValueAtKey(_w1, _v6.echF * (1.04 + _w0 * 0.04 * _vi * _vf / _vg), false); } } }
var _w2 = _vk[_vo - 1], _w3, _w4;
for (_vc = 0; _vc < _v6.L.length; _vc++) {
_vd = _v6.L[_vc].K; _w3 = _vp(_v6.L[_vc].it, _w2, D3_NOM + _v6.L[_vc].nom, _v6.deb || 0, _v6.L[_vc].d, _v6.L[_vc].n); _w3.components[1].properties[1].setValue(_v6.ech, false); if (_vj) try { _w3.components[1].properties[0].setValue(_vj, false); } catch (_xa) {}
if (_v6.plein) { if (_w4 = _vq(_w3, _w2, "teinte")) { _w4.properties[0].setColorValue(255, _v6.plein[0], _v6.plein[1], _v6.plein[2], false); _w4.properties[1].setColorValue(255, _v6.plein[0], _v6.plein[1], _v6.plein[2], false); _w4.properties[2].setValue(100, false); } }
else if (_v6.reflet > 0 && (_w4 = _vq(_w3, _w2, "teinte"))) { _w4.properties[0].setColorValue(255, 0, 0, 0, false); _w4.properties[1].setColorValue(255, _v6.coul[0], _v6.coul[1], _v6.coul[2], false); _w4.properties[2].setValue(_v6.reflet, false); }
_vt(_w3, _w2);
if (_vr(7) && (_w4 = _vq(_w3, _w2, "flou"))) _vs(_w4.properties[0], _w3, [7], function (_xb) { return _xb[7]; });
if (_v6.ombre > 0 && (_w4 = _vq(_w3, _w2, "ombre"))) { _w4.properties[0].setColorValue(255, 0, 0, 0, false); _w4.properties[1].setValue(_v6.ombre * 2.55, false); _w4.properties[2].setValue(180 - (_v6.miroir ? -1 : 1) * (_v6.angle || 0), false); _w4.properties[3].setValue(28, false); _w4.properties[4].setValue(60, false); }
if ((_vr(1) || _vr(2) || _vr(3) || _vr(4) || _vr(8) || Math.abs(_vd[0][8] - 1) > 0.001 || Math.abs(_vd[0][3] - 100) > 0.01 || Math.abs(_vd[0][4]) > 0.01 || _vd[0][1] || _vd[0][2] || _v6.miroir) && (_w4 = _vq(_w3, _w2, "transfo"))) {
_w4.properties[0].setValue([0.5, 0.5], false); _w4.properties[2].setValue(false, false); _w4.properties[9].setValue(false, false); _w4.properties[10].setValue(200, false);
_vs(_w4.properties[1], _w3, [1, 2], function (_xc) { return [0.5 + _xc[1], 0.5 + _xc[2]]; }); _vs(_w4.properties[3], _w3, [3], function (_xd) { return Math.max(0.01, _xd[3]); }); _vs(_w4.properties[4], _w3, [3, 8], function (_xe) { var _xf = _xe[3] * _xe[8] * (_v6.miroir ? -1 : 1); return Math.abs(_xf) < 0.01 ? 0.01 : _xf; }); _vs(_w4.properties[7], _w3, [4], function (_xg) { return _xg[4]; });
}
if (_vr(5)) _vs(_w3.components[0].properties[0], _w3, [5], function (_xh) { return _xh[5]; });
}
try { var _w5 = _v8.getSelection(); for (_v9 = 0; _w5 && _v9 < _w5.length; _v9++) _w5[_v9].setSelected(false, false); } catch (_xi) {} _w3.components[1].properties[1].setValue(_v6.ech, true);
for (_v9 = _vl.length - 1; _v9 > 0; _v9--) for (_va = 0; _va < _v9; _va++) if (_vl[_va] === _vl[_v9]) { _vl.splice(_v9, 1); break; } return "OK:" + _w2 + "/" + _vl.join(", ");
} catch (_xj) { for (var _w6 = 0; _w6 < _v7.length; _w6++) try { _v7[_w6].remove(false, false); } catch (_xk) {} return "ERR:" + _xj.toString() + " (ligne " + _xj.line + ")"; }
}
function d3Enleve() {
try { var _xl = app.project.activeSequence; if (!_xl) return "ERR:Ouvre une séquence d'abord."; var _xm = d3Sous(_xl); if (!_xm) return "OK:0"; d3Retire(_xm); return "OK:" + _xm.S.length; } catch (_xn) { return "ERR:" + _xn.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_xo) { return _xo.name.indexOf(PO_NOM) === 0 || _xo.name.indexOf(PO_OVE) === 0; }
function poSous(_xp) {
var _xq = Number(_xp.getPlayerPosition().ticks), _xr = null, _xs, _xt, _xu, _xv, _xw, _xx, _xy = true;
for (_xs = 0; _xs < 2 && !_xr; _xs++) for (_xt = _xp.videoTracks.numTracks - 1; _xt >= 0 && !_xr; _xt--) for (_xu = 0; _xu < _xp.videoTracks[_xt].clips.numItems; _xu++) { _xv = _xp.videoTracks[_xt].clips[_xu]; if (poEst(_xv) && (_xs ? Number(_xv.start.ticks) <= _xq && Number(_xv.end.ticks) > _xq : _xv.isSelected())) { _xr = { c: _xv, p: _xt }; break; } }
if (!_xr) return null; _xx = [_xr.c]; _xw = _xp.videoTracks[_xr.p].clips;
while (_xy) { _xy = false; for (_xu = 0; _xu < _xw.numItems; _xu++) { _xv = _xw[_xu]; if (_xv.name !== _xr.c.name || _xv.projectItem.nodeId !== _xr.c.projectItem.nodeId) continue; if (String(_xv.end.ticks) === String(_xx[0].start.ticks)) { _xx.unshift(_xv); _xy = true; } else if (String(_xv.start.ticks) === String(_xx[_xx.length - 1].end.ticks)) { _xx.push(_xv); _xy = true; } } }
return { S: _xx, p: _xr.p };
}
function poIci() {
try { var _xz = app.project.activeSequence, _y0 = Number(_xz.getPlayerPosition().ticks), _y1 = "OK:", _y2, _y3, _y4; for (_y2 = 0; _y2 < _xz.videoTracks.numTracks; _y2++) for (_y3 = 0; _y3 < _xz.videoTracks[_y2].clips.numItems; _y3++) { _y4 = _xz.videoTracks[_y2].clips[_y3]; if (Number(_y4.start.ticks) <= _y0 && Number(_y4.end.ticks) > _y0 && !rtOff(_y4)) { if (lumEst(_y4)) _y1 += "L"; else if (poEst(_y4)) _y1 += "P"; } } return _y1; } catch (_y5) { return "OK:"; }
}
function poInfo() {
try {
var _y6 = app.project.activeSequence, _y7, _y8 = ""; if (!_y6) return "NON"; _y7 = poSous(_y6); if (!_y7) return "RIEN"; try { _y8 = new File(_y7.S[0].projectItem.getMediaPath()).name; } catch (_y9) {}
return rtJson({ nom: _y7.S[0].name, f: decodeURIComponent(_y8), s: String(_y7.S[0].start.ticks), e: String(_y7.S[_y7.S.length - 1].end.ticks), op: Number(_y7.S[0].components[0].properties[0].getValue()) });
} catch (_ya) { return "NON"; }
}
function poItem(_yb, _yc, _yd) {
var _ye = app.project.rootItem, _yf = null, _yg, _yh = new File(_yb).fsName, _yi, _yj, _yk = _yc ? "RED PARTICULES" : "RED OVERLAYS"; for (_yg = 0; _yg < _ye.children.numItems; _yg++) if (_ye.children[_yg].name === _yk && _ye.children[_yg].type === 2) _yf = _ye.children[_yg];
if (!_yf) _yf = _ye.createBin(_yk);
function _yl() { for (var _ym = _yf.children.numItems - 1; _ym >= 0; _ym--) try { if (new File(_yf.children[_ym].getMediaPath()).fsName === _yh) return _yf.children[_ym]; } catch (_yn) {} return null; }
_yi = _yl(); if (_yi) return _yi; if (!new File(_yb).exists) return null; app.project.importFiles([_yh], true, _yf, !!_yc); _yi = _yl(); if (!_yi) return null;
if (_yc) { _yj = _yi.getFootageInterpretation(); if (Math.abs(_yj.frameRate - _yd) > 0.0005) { _yj.frameRate = _yd; _yi.setFootageInterpretation(_yj); } }
try { _yi.setScaleToFrameSize(); } catch (_yo) {}
return _yi;
}
function poPose(_yp) {
var _yq = [], _yr;
try {
var _ys = app.project.activeSequence, _yt, _yu, _yv, _yw, _yx, _yy, _yz, _z0, _z1, _z2, _z3, _z4; if (!_ys || _ys.sequenceID !== _yp.id) return "ERR:La séquence a changé."; _yu = Number(_ys.timebase);
_z2 = poItem(_yp.f, _yp.suite, RT_TICKS / _yu); if (!_z2) return "ERR:Fichier introuvable."; _yv = Number(_yp.s); _yw = Number(_yp.e);
if (_yp.suite) _yy = _yp.n; else { try { _z2.clearInPoint(); _z2.clearOutPoint(); } catch (_z6) {} _yy = Math.floor((_z2.getOutPoint().seconds - _z2.getInPoint().seconds) * RT_TICKS / _yu + 0.01); } if (!(_yy > 0)) return "ERR:Durée du fichier illisible.";
if ((_yw - _yv) / _yu / _yy > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_yp.remplace) { _yt = poSous(_ys); if (!_yt) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _yz = _yt.p; for (_z1 = _yt.S.length - 1; _z1 >= 0; _z1--) _yt.S[_z1].remove(false, false); }
else { _yz = d3Pistes(_ys, _yv, _yw, 1); if (!_yz) return "ERR:Ajoute une piste vidéo libre au-dessus."; _yz = _yz[0]; }
_z0 = _ys.videoTracks[_yz]; try { var _z5 = _ys.getSelection(); for (_z1 = 0; _z5 && _z1 < _z5.length; _z1++) _z5[_z1].setSelected(false, false); } catch (_z7) {}
for (_yx = _yv; _yx < _yw - _yu / 2; _yx += _yy * _yu) {
_z3 = Math.min(_yw, _yx + _yy * _yu); _z2.setInPoint(0, 4); _z2.setOutPoint((_z3 - _yx - _yu / 4) / RT_TICKS, 4); _z0.overwriteClip(_z2, rtT(_yx)); _yr = null; for (_z1 = 0; _z1 < _z0.clips.numItems; _z1++) if (Math.abs(Number(_z0.clips[_z1].start.ticks) - _yx) < _yu / 2) _yr = _z0.clips[_z1];
if (!_yr) throw new Error("Calque non posé."); _yq.push(_yr); _yr.end = rtT(_z3); if (Math.abs(Number(_yr.end.ticks) - _z3) > _yu) throw new Error("Longueur refusée par Premiere.");
_yr.name = (_yp.suite ? PO_NOM : PO_OVE) + _yp.nom; _yr.components[0].properties[1].setValue(_yp.fus, false); _yr.components[0].properties[0].setValue(_yp.op, false); _yr.components[1].properties[1].setValue(_yp.ech, _z3 >= _yw - _yu / 2);
}
return "OK:" + _yz + "/" + _yq.length;
} catch (_z8) { for (_z4 = 0; _z4 < _yq.length; _z4++) try { _yq[_z4].remove(false, false); } catch (_z9) {} return "ERR:" + _z8.toString() + " (ligne " + _z8.line + ")"; }
}
function poEnleve() { try { var _za = app.project.activeSequence, _zb, _zc; if (!_za) return "ERR:Ouvre une séquence d'abord."; _zb = poSous(_za); if (!_zb) return "OK:0"; for (_zc = _zb.S.length - 1; _zc >= 0; _zc--) _zb.S[_zc].remove(false, false); return "OK:1"; } catch (_zd) { return "ERR:" + _zd.toString(); } }
function mirInfo() {
try {
var _ze = [], _zf = ""; try { _zf = new File(app.project.path).parent.fsName; } catch (_zh) {}
function _zg(_zi) { for (var _zj = 0; _zj < _zi.children.numItems; _zj++) { var _zk = _zi.children[_zj]; if (_zk.type === 2) _zg(_zk); else if (_zk.type === 1) try { var _zl = _zk.getMediaPath(); if (_zl && _ze.length < 5000) _ze.push(String(_zl)); } catch (_zm) {} } }
_zg(app.project.rootItem); return rtJson({ dossier: _zf, medias: _ze });
} catch (_zn) { return rtJson({ err: _zn.toString() }); }
}
function mirImporte(_zo) {
try {
var _zp = app.project.rootItem, _zq = null, _zr, _zs = {}, _zt = null, _zu = app.project.sequences, _zv = 0; for (_zr = 0; _zr < _zu.numSequences; _zr++) _zs[_zu[_zr].sequenceID] = 1;
for (_zr = 0; _zr < _zp.children.numItems; _zr++) if (_zp.children[_zr].name === "MIROIR" && _zp.children[_zr].type === 2) _zq = _zp.children[_zr]; if (!_zq) _zq = _zp.createBin("MIROIR");
app.project.importFiles([new File(_zo).fsName], true, _zq, false); _zu = app.project.sequences; for (_zr = 0; _zr < _zu.numSequences; _zr++) if (!_zs[_zu[_zr].sequenceID]) _zt = _zu[_zr];
if (!_zt) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_zt.sequenceID); var _zw = 0, _zx, _zy;
for (_zx = 0; _zx < _zt.videoTracks.numTracks; _zx++) for (_zy = 0; _zy < _zt.videoTracks[_zx].clips.numItems; _zy++) { _zw++; try { if (_zt.videoTracks[_zx].clips[_zy].projectItem.isOffline()) _zv++; } catch (_zz) {} }
return "OK:" + _zw + "/" + _zv + "/" + _zt.name;
} catch (_100) { return "ERR:" + _100.toString() + " (ligne " + _100.line + ")"; }
}
function macInfos() {
try {
var _101 = app.project.activeSequence, _102 = [], _103 = [], _104, _105, _106, _107, _108, _109, _10a; if (!_101) return "ERR:Ouvre d'abord une séquence.";
for (_108 = 0; _108 < 2; _108++) { _107 = _108 ? _101.audioTracks : _101.videoTracks; for (_104 = 0; _104 < _107.numTracks; _104++) for (_105 = 0; _105 < _107[_104].clips.numItems; _105++) { if (_102.length >= 1500) break; _106 = _107[_104].clips[_105]; _102.push([(_108 ? "A" : "V") + (_104 + 1), _106.name, Math.round(_106.start.seconds * 1000) / 1000, Math.round(_106.end.seconds * 1000) / 1000, Math.round(_106.inPoint.seconds * 1000) / 1000]); } }
try { _109 = _101.markers.getFirstMarker(); _10a = 0; while (_109 && _10a++ < 300) { _103.push([Math.round(_109.start.seconds * 1000) / 1000, _109.name, _109.comments]); _109 = _101.markers.getNextMarker(_109); } } catch (_10b) {}
return rtJson({ projet: app.project.name, sequence: _101.name, id: _101.sequenceID, l: Number(_101.frameSizeHorizontal), h: Number(_101.frameSizeVertical), fps: RT_TICKS / Number(_101.timebase), tete: _101.getPlayerPosition().seconds, fin: Number(_101.end) / RT_TICKS, entree: Number(_101.getInPoint()), sortie: Number(_101.getOutPoint()), plans: _102, marqueurs: _103 });
} catch (_10c) { return "ERR:" + _10c.toString() + " (ligne " + _10c.line + ")"; }
}
function macImage(_10d, _10e) {
var _10f = app.project.activeSequence, _10g, _10h = "OK"; if (!_10f) return "ERR:Ouvre d'abord une séquence."; _10g = _10f.getPlayerPosition().ticks;
try { app.enableQE(); if (_10d >= 0) _10f.setPlayerPosition(String(Math.round(_10d * RT_TICKS / Number(_10f.timebase)) * Number(_10f.timebase))); lumPhoto(_10e); } catch (_10i) { _10h = "ERR:" + _10i.toString(); }
if (_10d >= 0) _10f.setPlayerPosition(_10g);
return _10h;
}
function macVideo(_10j, _10k, _10l) {
var _10m = app.project.activeSequence, _10n = "ERR:Export impossible.", _10o = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _10p, _10q, _10r, _10s = null, _10t, _10u, _10v, _10w; if (!_10m) return "ERR:Ouvre d'abord une séquence.";
_10w = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _10p = [_10w + "/MediaIO", _10w + "/Contents/MediaIO", _10w.replace(/\/[^\/]*$/, "") + "/MediaIO", _10w.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_10q = 0; _10q < _10p.length && !_10s; _10q++) for (_10r = 0; _10r < _10o.length && !_10s; _10r++) { _10t = new File(_10p[_10q] + "/systempresets/4E49434B_48323634/" + _10o[_10r]); if (_10t.exists) _10s = _10t.fsName; }
if (!_10s) return "ERR:Préréglage d'export introuvable (" + _10w + ")";
_10u = Number(_10m.getInPoint()); _10v = Number(_10m.getOutPoint());
try { _10m.setInPoint(_10j); _10m.setOutPoint(_10k); _10t = new File(_10l); _10n = _10m.exportAsMediaDirect(_10t.fsName, _10s, 1); _10n = _10t.exists && _10t.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _10n; } catch (_10x) { _10n = "ERR:" + _10x.toString(); }
try { _10m.setInPoint(_10u); _10m.setOutPoint(_10v); } catch (_10y) {}
return _10n;
}
