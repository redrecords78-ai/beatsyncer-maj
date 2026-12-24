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
if (rtAdj(_iv) || rtOff(_iv) || rtEstRed(_iv) || lumEst(_iv)) return false;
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
function coVa(_kh) { try { app.project.activeSequence.setPlayerPosition(String(_kh)); return "OK"; } catch (_ki) { return "ERR:" + _ki.toString(); } }
function coEnleve(_kj) {
try {
var _kk = app.project.activeSequence, _kl = 0, _km = 0, _kn, _ko, _kp; if (!_kk) return "ERR:Ouvre une séquence d'abord.";
for (_kn = 0; _kn < _kk.videoTracks.numTracks; _kn++) for (_ko = 0; _ko < _kk.videoTracks[_kn].clips.numItems; _ko++) {
var _kq = _kk.videoTracks[_kn].clips[_ko], _kr; if (rtAdj(_kq) || (_kj && !_kq.isSelected())) continue; _kr = coNotre(_kq); if (!_kr) continue;
var _ks = -1; for (_kp = 0; _kp < _kq.components.numItems; _kp++) if (_kq.components[_kp].matchName === CO_LUM) { _ks++; var _kt = _kq.components[_kp]; if (Math.abs(Number(_kt.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _ku = coQe(_kn, _kq.start.ticks), _kv = -1, _kw = _kq.components.numItems;
for (_kp = 0; _ku && _kp < _ku.numComponents; _kp++) { var _kx = _ku.getComponentAt(_kp); if (_kx && /Lumetri/.test(String(_kx.name))) { _kv++; if (_kv === _ks) { try { _kx.remove(); } catch (_kz) {} break; } } }
if (_kq.components.numItems < _kw && !coNotre(_kq)) { _kl++; continue; }
_kr = coNotre(_kq); if (_kr) { var _ky = [14, 15, 19, 20, 21, 22, 24]; for (_kp = 0; _kp < _ky.length; _kp++) _kr.properties[_ky[_kp]].setValue(0, false); _km++; }
}
return "OK:" + _kl + "/" + _km;
} catch (_l0) { return "ERR:" + _l0.toString() + " (ligne " + _l0.line + ")"; }
}
function coVoir(_l1) {
try { var _l2 = app.project.activeSequence, _l3 = 0; for (var _l4 = 0; _l4 < _l2.videoTracks.numTracks; _l4++) for (var _l5 = 0; _l5 < _l2.videoTracks[_l4].clips.numItems; _l5++) { var _l6 = _l2.videoTracks[_l4].clips[_l5]; if (coEstStyle(_l6)) { _l6.disabled = !_l1; _l3++; } } return "OK:" + _l3; } catch (_l7) { return "ERR:" + _l7.toString(); }
}
function coLutCherche() { try { var _l8 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _l9, _la; for (_l9 = 0; _l9 < _l8.length; _l9++) { var _lb = new Folder(_l8[_l9]).getFiles("*.cube"), _lc = null; for (_la = 0; _lb && _la < _lb.length; _la++) if (!/^\._/.test(_lb[_la].name) && /v-?709/i.test(decodeURI(_lb[_la].name)) && !_lc) _lc = _lb[_la]; if (_lc) return "OK:" + _lc.fsName; } return "OK:"; } catch (_ld) { return "OK:"; } }
function coBaseModele(_le) { var _lf = rtDossier(false); if (!_lf) return null; for (var _lg = 0; _lg < _lf.children.numItems; _lg++) if (_lf.children[_lg].name === _le) return _lf.children[_lg]; return null; }
function coBasePret(_lh) { return coBaseModele(_lh) ? "OK:1" : "OK:0"; }
function coBaseImport(_li, _lj) {
var _lk = app.project.activeSequence.sequenceID;
try {
var _ll = rtDossier(true); app.project.importFiles([_li], true, _ll, false);
function _lm(_lp) { for (var _lq = _lp.children.numItems - 1; _lq >= 0; _lq--) { var _lr = _lp.children[_lq]; if (_lr.type === 2) _lm(_lr); else if (_lr.isSequence() && _lr.name === "RED_TMP") { for (var _ls = app.project.sequences.numSequences - 1; _ls >= 0; _ls--) if (app.project.sequences[_ls].projectItem.nodeId === _lr.nodeId) { app.project.deleteSequence(app.project.sequences[_ls]); break; } } else if (_lr.name === _lj && _lp !== _ll) _lr.moveBin(_ll); } }
_lm(_ll); var _ln = app.project.rootItem; for (var _lo = _ln.children.numItems - 1; _lo >= 0; _lo--) if (_ln.children[_lo].name === _lj) _ln.children[_lo].moveBin(_ll);
rtRetour(_lk); return coBaseModele(_lj) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_lt) { rtRetour(_lk); return "ERR:" + _lt.toString() + " (ligne " + _lt.line + ")"; }
}
function coTrouveBase(_lu) { for (var _lv = 0; _lv < _lu.videoTracks.numTracks; _lv++) for (var _lw = 0; _lw < _lu.videoTracks[_lv].clips.numItems; _lw++) if (coEstBase(_lu.videoTracks[_lv].clips[_lw])) return { c: _lu.videoTracks[_lv].clips[_lw], p: _lv }; return null; }
function coBase(_lx) {
var _ly = null;
try {
var _lz = app.project.activeSequence, _m0, _m1, _m2; if (!_lz || _lz.sequenceID !== _lx.id) return "ERR:La séquence a changé."; var _m3 = coTrouveBase(_lz), _m4 = _m3 ? _m3.c : null, _m5 = Number(_lz.timebase), _m6 = Number(_lx.fin), _m7 = _m3 ? _m3.p : -1;
if (_lx.nom && (!_m4 || _m4.projectItem.name !== _lx.nom)) {
var _m8 = coBaseModele(_lx.nom), _m9 = -1; if (!_m8) return "ERR:Calque 709 absent."; if (!(_m6 > 0)) return "ERR:La séquence est vide.";
if (_m4) { _m4.remove(false, false); _m4 = null; }
else {
for (_m1 = 0; _m1 < _lz.videoTracks.numTracks; _m1++) for (_m0 = 0; _m0 < _lz.videoTracks[_m1].clips.numItems; _m0++) { _m2 = _lz.videoTracks[_m1].clips[_m0]; if (coFilme(_m2) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_m2.projectItem.getMediaPath())) _m9 = _m1; }
if (_m9 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _m7 = _m9 + 1;
if (_m7 >= _lz.videoTracks.numTracks || _lz.videoTracks[_m7].clips.numItems || _lz.videoTracks[_m7].isLocked() || _lz.videoTracks[_m7].isMuted()) { var _ma = _lz.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _m7, 0); if (_lz.videoTracks.numTracks <= _ma || _lz.videoTracks[_m7].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_m8.setInPoint(0, 4); _m8.setOutPoint(_m6 / RT_TICKS, 4); _lz.videoTracks[_m7].overwriteClip(_m8, rtT(0)); for (_m0 = 0; _m0 < _lz.videoTracks[_m7].clips.numItems; _m0++) if (_lz.videoTracks[_m7].clips[_m0].projectItem.name === _lx.nom) _m4 = _lz.videoTracks[_m7].clips[_m0]; if (!_m4) return "ERR:Calque non posé."; _ly = _m4; _m4.name = CO_BASE + " " + _lx.lut;
}
if (!_m4) return "ERR:Pose d'abord la base 709."; if (_m6 > 0 && Math.abs(Number(_m4.end.ticks) - _m6) > _m5 / 2) _m4.end = rtT(_m6);
_m4.components[0].properties[0].setValue(_lx.dose, true); if (rtOff(_m4)) _m4.disabled = false; return "OK:" + (_ly ? 1 : 0);
} catch (_mb) { try { if (_ly) _ly.remove(false, false); } catch (_mc) {} return "ERR:" + _mb.toString() + " (ligne " + _mb.line + ")"; }
}
function coBaseEnleve() { try { var _md = app.project.activeSequence, _me = 0, _mf; while (_me < 20 && (_mf = coTrouveBase(_md))) { _mf.c.remove(false, false); _me++; } return "OK:" + _me; } catch (_mg) { return "ERR:" + _mg.toString(); } }
function coTrouveStyle(_mh) { for (var _mi = _mh.videoTracks.numTracks - 1; _mi >= 0; _mi--) for (var _mj = 0; _mj < _mh.videoTracks[_mi].clips.numItems; _mj++) if (coEstStyle(_mh.videoTracks[_mi].clips[_mj])) return { c: _mh.videoTracks[_mi].clips[_mj], p: _mi }; return null; }
function coStyleEnleve() { try { var _mk = app.project.activeSequence, _ml = 0, _mm; while (_ml < 20 && (_mm = coTrouveStyle(_mk))) { _mm.c.remove(false, false); _ml++; } return "OK:" + _ml; } catch (_mn) { return "ERR:" + _mn.toString(); } }
function coTrouveFx(_mo, _mp) {
for (var _mq = 0; _mq < _mo.components.numItems; _mq++) { var _mr = _mo.components[_mq]; if (_mr.matchName !== _mp.m) continue; if (!_mp.sel || Math.abs(Number(_mr.properties[_mp.sel[0]].getValue()) - _mp.sel[1]) < 1) return { k: _mr, i: _mq }; }
return null;
}
function coPoseFx(_ms, _mt, _mu) {
var _mv = _ms.components.numItems, _mw = coQe(_mt, _ms.start.ticks); if (!_mw) return null; _mw.addVideoEffect(qe.project.getVideoEffectByName(_mu)); return _ms.components.numItems === _mv + 1 ? _ms.components[2] : null;
}
function coRegleFx(_mx, _my) { var _mz; if (_my.coul) _mx.properties[_my.coul[0]].setColorValue(255, _my.coul[1], _my.coul[2], _my.coul[3], false); for (_mz = 0; _mz < _my.v.length; _mz++) _mx.properties[_my.v[_mz][0]].setValue(_my.v[_mz][1], false); }
function coStyle(_n0) {
var _n1 = null, _n2 = null;
try {
var _n3 = app.project.activeSequence, _n4, _n5, _n6, _n7; if (!_n3 || _n3.sequenceID !== _n0.id) return "ERR:La séquence a changé.";
_n4 = Number(_n3.timebase); var _n8 = coTrouveStyle(_n3), _n9 = _n8 ? _n8.c : null, _na = _n0.fx || [], _nb = _n8 ? _n8.p : -1, _nc = 0, _nd = Number(_n0.fin), _ne = [], _nf, _ng;
if (_n9) {
var _nh = 1e9, _ni = false;
for (_n5 = 0; _n5 < _na.length; _n5++) { _ng = coTrouveFx(_n9, _na[_n5]); if (_ng) { if (_ng.i > _nh) _ni = true; _nh = _ng.i; } }
for (_n5 = 0; _n5 < _na.length; _n5++) if (_na[_n5].on && !coTrouveFx(_n9, _na[_n5])) { if (_na[_n5].avant) _ni = true; for (_n6 = _n5 + 1; _n6 < _na.length; _n6++) if (coTrouveFx(_n9, _na[_n6])) _ni = true; }
if (_ni) { _n2 = { d: Number(_n9.start.ticks), f: Number(_n9.end.ticks) }; if (_n3.videoTracks[_nb].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_n9 || _n2) {
var _nj = rtModele(_n3), _nk = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _nl = -1;
if (!_nj) return "ERR:Calque modèle absent."; if (!_nk[0] || !_nk[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_nd > 0)) return "ERR:La séquence est vide.";
if (_n2) { _nc = _n2.d; _nd = _n2.f; _n9.remove(false, false); }
else {
for (_n7 = 0; _n7 < _n3.videoTracks.numTracks; _n7++) if (_n3.videoTracks[_n7].clips.numItems) _nl = _n7;
for (_n7 = _nl + 1; _n7 < _n3.videoTracks.numTracks && _nb < 0; _n7++) if (!_n3.videoTracks[_n7].isLocked() && !_n3.videoTracks[_n7].isMuted()) _nb = _n7;
if (_nb < 0) { var _nm = _n3.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _nm, 0); if (_n3.videoTracks.numTracks <= _nm) return "ERR:Ajoute une piste vidéo en haut."; _nb = _nm; }
}
_nj.setInPoint(0, 4); _nj.setOutPoint((_nd - _nc) / RT_TICKS, 4); _n3.videoTracks[_nb].overwriteClip(_nj, rtT(_nc)); _n9 = null;
for (_n5 = 0; _n5 < _n3.videoTracks[_nb].clips.numItems; _n5++) if (Math.abs(Number(_n3.videoTracks[_nb].clips[_n5].start.ticks) - _nc) < _n4 / 2) _n9 = _n3.videoTracks[_nb].clips[_n5];
if (!_n9) return "ERR:Calque non posé."; _n1 = _n9;
if (Math.abs(Number(_n9.end.ticks) - _nd) > _n4 / 2) _n9.end = rtT(_nd);
_n9.name = CO_NOM;
for (_n5 = 0; _n5 < _na.length; _n5++) if (_na[_n5].avant && _na[_n5].on) { _nf = coEffet(_na[_n5].noms); if (_nf) coPoseFx(_n9, _nb, _nf); }
if (!coPoseFx(_n9, _nb, _nk[0]) || !coPoseFx(_n9, _nb, _nk[1])) { _n9.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _nn = null, _no = null; for (_n6 = 0; _n6 < _n9.components.numItems; _n6++) { if (_n9.components[_n6].matchName === CO_CDL) _nn = _n9.components[_n6]; if (_n9.components[_n6].matchName === CO_LUM) _no = _n9.components[_n6]; }
if (!_nn || !_no) { if (_n1) _n1.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_n5 = 0; _n5 < _n0.cdl.length; _n5++) _nn.properties[_n5].setValue(_n0.cdl[_n5], false);
for (_n5 = 0; _n5 < _n0.lum.length; _n5++) _no.properties[_n0.lum[_n5][0]].setValue(_n0.lum[_n5][1], false);
for (_n5 = 0; _n5 < _na.length; _n5++) {
_ng = coTrouveFx(_n9, _na[_n5]); if (!_ng && !_na[_n5].on) continue;
if (!_ng) { _nf = coEffet(_na[_n5].noms); _n6 = _nf ? coPoseFx(_n9, _nb, _nf) : null; if (!_n6) { _ne.push(_na[_n5].k); continue; } } else _n6 = _ng.k;
coRegleFx(_n6, _na[_n5]);
}
_n9.components[0].properties[0].setValue(_n0.force, true); _n9.name = _n0.nom; if (rtOff(_n9)) _n9.disabled = false;
return "OK:" + Math.round(Number(_n9.end.ticks) / _n4) + "/" + Math.round(Number(_n0.fin) / _n4) + "/" + _ne.join(",");
} catch (_np) { try { if (_n1) _n1.remove(false, false); } catch (_nq) {} return "ERR:" + _np.toString() + " (ligne " + _np.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_nr) {
var _ns = app.project.rootItem, _nt = null, _nu, _nv = new File(_nr).fsName; for (_nu = 0; _nu < _ns.children.numItems; _nu++) if (_ns.children[_nu].name === "RED SFX" && _ns.children[_nu].type === 2) _nt = _ns.children[_nu];
if (!_nt) _nt = _ns.createBin("RED SFX");
function _nw() { for (var _ny = _nt.children.numItems - 1; _ny >= 0; _ny--) try { if (new File(_nt.children[_ny].getMediaPath()).fsName === _nv) return _nt.children[_ny]; } catch (_nz) {} return null; }
var _nx = _nw(); if (_nx) return _nx; if (!new File(_nr).exists) return null; app.project.importFiles([_nv], true, _nt, false); return _nw();
}
function sfxTrouve(_o0, _o1, _o2) { if (_o1 >= _o0.audioTracks.numTracks) return null; var _o3 = _o0.audioTracks[_o1].clips; for (var _o4 = 0; _o4 < _o3.numItems; _o4++) if (String(_o3[_o4].start.ticks) === String(_o2) && _o3[_o4].name.indexOf(SFX_NOM) === 0) return _o3[_o4]; return null; }
function sfxPose(_o5) {
var _o6 = null;
try {
var _o7 = app.project.activeSequence, _o8, _o9; if (!_o7) return "ERR:Ouvre une séquence d'abord."; if (_o5.seq && _o5.seq !== _o7.sequenceID) return "ERR:La séquence a changé.";
var _oa = sfxItem(_o5.f); if (!_oa) return "ERR:Son introuvable : " + _o5.nom;
var _ob = Number(_o7.timebase), _oc = RT_TICKS, _od = Number(_o5.cible), _oe = _od - _o5.pic / _o5.v * _oc, _of = 0; if (_oe < 0) { _of = -_oe / _oc * _o5.v; _oe = 0; }
_oe = Math.round(_oe / _ob) * _ob; var _og = _oe + (_o5.fin - _of) / _o5.v * _oc, _oh = _ob * 4, _oi = _oe + (_o5.duree - _of) * _oc; if (_og - _oe < _ob * 2) return "ERR:Son trop court à cet endroit.";
var _oj = _o5.ancien ? sfxTrouve(_o7, _o5.ancien.piste, _o5.ancien.start) : null, _ok = _oj ? _o5.ancien.piste : -1; if (_oj) _oj.remove(false, false);
function _ol(_ov) { var _ow = _o7.audioTracks[_ov]; try { if (_ow.isLocked() || _ow.isMuted()) return false; } catch (_oy) {} for (var _ox = 0; _ox < _ow.clips.numItems; _ox++) if (Number(_ow.clips[_ox].start.ticks) < Math.max(_og, _oi) + _oh && Number(_ow.clips[_ox].end.ticks) > _oe - _oh) return false; return true; }
var _om = _ok >= 0 && _ol(_ok) ? _ok : -1; for (_o9 = 1; _o9 < _o7.audioTracks.numTracks && _om < 0; _o9++) if (_ol(_o9)) _om = _o9;
app.enableQE(); if (_om < 0) { var _on = _o7.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _on); if (_o7.audioTracks.numTracks <= _on) return "ERR:Ajoute une piste audio libre."; _om = _on; }
_oa.setInPoint(_of, 4); _oa.setOutPoint(_o5.duree, 4); var _oo = _o7.audioTracks[_om]; _oo.overwriteClip(_oa, rtT(_oe));
for (_o8 = 0; _o8 < _oo.clips.numItems; _o8++) if (Math.abs(Number(_oo.clips[_o8].start.ticks) - _oe) < _ob / 2) _o6 = _oo.clips[_o8]; if (!_o6) return "ERR:Son non posé.";
_o6.name = SFX_NOM + _o5.nom; var _op = 1;
if (Math.abs(_o5.v - 1) > 0.004) {
var _oq = qe.project.getActiveSequence().getAudioTrackAt(_om), _or = null; for (_o8 = 0; _o8 < _oq.numItems; _o8++) { var _os = _oq.getItemAt(_o8); if (_os && _os.type === "Clip" && String(_os.start.ticks) === String(_o6.start.ticks)) _or = _os; }
if (_or) _or.setSpeed(_o5.v, "", false, _o5.ton === true, false);
_op = Number(_o6.getSpeed()) || 1; if (Math.abs(_op - 1) < 0.004 && _or) _op = _o5.v;
}
_o6.end = rtT(Number(_o6.start.ticks) + Math.max(_ob, Math.round((_o5.fin - _of) / _op * _oc / _ob) * _ob));
var _ot = _od - (Number(_o6.start.ticks) + (_o5.pic - _of) / _op * _oc); if (!_of && Math.abs(_ot) > _ob / 2 && Math.abs(_ot) < _oh) { var _ou = new Time(); _ou.ticks = String(Math.round(_ot / _ob) * _ob); _o6.move(_ou); }
_o6.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _o5.db) - 15) / 20), true);
return "OK:" + _om + "/" + _o6.start.ticks + "/" + Math.round((Number(_o6.start.ticks) + (_o5.pic - _of) / _op * _oc - _od) / _oc * 1000) + "/" + Math.round(_op * 100);
} catch (_oz) { try { if (_o6) _o6.remove(false, false); } catch (_p0) {} return "ERR:" + _oz.toString() + " (ligne " + _oz.line + ")"; }
}
function sfxEnleve(_p1) {
try {
var _p2 = app.project.activeSequence, _p3 = 0, _p4, _p5, _p6; if (!_p2) return "ERR:Ouvre une séquence d'abord.";
if (_p1) { for (_p4 = 0; _p4 < _p1.length; _p4++) { _p6 = sfxTrouve(_p2, _p1[_p4][0], _p1[_p4][1]); if (_p6) { _p6.remove(false, false); _p3++; } } return "OK:" + _p3; }
var _p7 = Number(_p2.getPlayerPosition().ticks); for (_p5 = _p2.audioTracks.numTracks - 1; _p5 >= 0 && !_p3; _p5--) for (_p4 = 0; _p4 < _p2.audioTracks[_p5].clips.numItems; _p4++) { _p6 = _p2.audioTracks[_p5].clips[_p4]; if (_p6.name.indexOf(SFX_NOM) === 0 && Number(_p6.start.ticks) <= _p7 && Number(_p6.end.ticks) > _p7) { _p6.remove(false, false); _p3++; break; } }
return "OK:" + _p3;
} catch (_p8) { return "ERR:" + _p8.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_p9) { return _p9.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_pa, _pb) {
for (var _pc = _pa.videoTracks.numTracks - 1; _pc >= 0; _pc--) { var _pd = _pa.videoTracks[_pc]; if (_pd.isMuted()) continue; for (var _pe = 0; _pe < _pd.clips.numItems; _pe++) { var _pf = _pd.clips[_pe]; if (Number(_pf.start.ticks) <= _pb && Number(_pf.end.ticks) > _pb && !lumEst(_pf) && coFilme(_pf)) return { c: _pf, p: _pc }; } }
return null;
}
function lumFiche(_pg, _ph, _pi) { return { p: _pi, s: String(_ph.start.ticks), e: String(_ph.end.ticks), nom: _ph.name }; }
function lumPlan(_pj) {
try {
var _pk = app.project.activeSequence; if (!_pk) return rtJson({ err: "Ouvre une séquence d'abord." });
var _pl = Number(_pk.getPlayerPosition().ticks), _pm = [], _pn, _po, _pp, _pq = null, _pr = 0, _ps;
for (_pn = 0; _pn < _pk.videoTracks.numTracks; _pn++) for (_po = 0; _po < _pk.videoTracks[_pn].clips.numItems; _po++) { _pp = _pk.videoTracks[_pn].clips[_po]; if (!_pp.isSelected()) continue; if (lumEst(_pp)) { _pr++; _pq = { piste: _pn, start: String(_pp.start.ticks), nom: _pp.name }; } else if (_pj && coFilme(_pp)) _pm.push(lumFiche(_pk, _pp, _pn)); }
if (!_pj) { _ps = lumDansPlan(_pk, _pl); if (_ps) _pm.push(lumFiche(_pk, _ps.c, _ps.p)); }
var _pt = ""; try { _pt = new File(app.project.path).parent.fsName; } catch (_pu) {}
return rtJson({ id: _pk.sequenceID, w: Number(_pk.frameSizeHorizontal), h: Number(_pk.frameSizeVertical), im: Number(_pk.timebase), fps: RT_TICKS / Number(_pk.timebase), pos: String(_pl), dossier: _pt, lum: _pr === 1 ? _pq : null, plans: _pm });
} catch (_pv) { return rtJson({ err: _pv.toString() + " (ligne " + _pv.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_pw) {
if (lumJpg) { try {
var _px = new File(_pw).fsName, _py = new File(_px + ".jpg"), _pz, _q0 = new File(_px), _q1 = qe.project.getActiveSequence(); if (_py.exists) _py.remove(); _q1.exportFrameJPEG(_q1.CTI.timecode, _px);
for (_pz = 0; _pz < 8; _pz++) { if (_py.exists && _py.length > 0) return; if (_q0.exists && _q0.length > 0 && _q0.rename(_py.name)) return; $.sleep(40); }
} catch (_q2) {} lumJpg = false; }
rtPhotoPng(_pw);
}
function lumPhotos(_q3, _q4, _q5, _q6, _q7) {
var _q8 = app.project.activeSequence, _q9 = [], _qa = "OK", _qb, _qc = null, _qd, _qe, _qf;
try {
if (!_q8 || _q8.sequenceID !== _q3) return "ERR:La séquence a changé."; var _qg = coPlan(_q4, _q5); if (!_qg) return "ERR:Le plan a bougé, recommence.";
var _qh = Number(_q8.timebase), _qi = Number(_qg.start.ticks), _qj = _qi + _q6[0] * _qh, _qk = _qi + (_q6[_q6.length - 1] + 1) * _qh; _qc = _q8.getPlayerPosition().ticks;
for (_qd = _q4 + 1; _qd < _q8.videoTracks.numTracks; _qd++) for (_qe = 0; _qe < _q8.videoTracks[_qd].clips.numItems; _qe++) { _qb = _q8.videoTracks[_qd].clips[_qe]; if (Number(_qb.start.ticks) < _qk && Number(_qb.end.ticks) > _qj && !rtOff(_qb) && !coEstBase(_qb)) { _qb.disabled = true; _q9.push(_qb); } }
app.enableQE(); for (_qe = 0; _qe < _q6.length; _qe++) { _q8.setPlayerPosition(String(_qi + _q6[_qe] * _qh)); lumPhoto(_q7 + _q6[_qe]); }
} catch (_ql) { _qa = "ERR:" + _ql.toString(); }
for (_qf = 0; _qf < _q9.length; _qf++) try { _q9[_qf].disabled = false; } catch (_qm) {}
if (_qc !== null) try { _q8.setPlayerPosition(String(_qc)); } catch (_qn) {}
return _qa;
}
function lumItem(_qo) {
var _qp = app.project.rootItem, _qq = null, _qr, _qs = new File(_qo).fsName; for (_qr = 0; _qr < _qp.children.numItems; _qr++) if (_qp.children[_qr].name === "RED LUMIÈRES" && _qp.children[_qr].type === 2) _qq = _qp.children[_qr];
if (!_qq) _qq = _qp.createBin("RED LUMIÈRES");
function _qt() { for (var _qv = _qq.children.numItems - 1; _qv >= 0; _qv--) try { if (new File(_qq.children[_qv].getMediaPath()).fsName === _qs) return _qq.children[_qv]; } catch (_qw) {} return null; }
var _qu = _qt(); if (_qu) return _qu; if (!new File(_qo).exists) return null; app.project.importFiles([_qs], true, _qq, false); return _qt();
}
function lumTrouve(_qx, _qy) { if (!_qy || _qy.piste >= _qx.videoTracks.numTracks) return null; var _qz = _qx.videoTracks[_qy.piste].clips; for (var _r0 = 0; _r0 < _qz.numItems; _r0++) if (String(_qz[_r0].start.ticks) === String(_qy.start) && lumEst(_qz[_r0])) return _qz[_r0]; return null; }
function lumPose(_r1) {
var _r2 = null;
try {
var _r3 = app.project.activeSequence, _r4, _r5, _r6; if (!_r3 || _r3.sequenceID !== _r1.id) return "ERR:La séquence a changé."; var _r7 = coPlan(_r1.p, _r1.s); if (!_r7) return "ERR:Le plan a bougé, recommence.";
var _r8 = lumItem(_r1.f); if (!_r8) return "ERR:Image de lumière introuvable.";
var _r9 = Number(_r3.timebase), _ra = Number(_r7.start.ticks), _rb = Number(_r7.end.ticks), _rc = lumTrouve(_r3, _r1.ancien), _rd = _rc ? _r1.ancien.piste : -1; if (_rc) _rc.remove(false, false);
_r8.setInPoint(0, 4); _r8.setOutPoint((_rb - _ra - _r9 / 4) / RT_TICKS, 4); var _re = _rb;
function _rf(_ro) { var _rp = _r3.videoTracks[_ro]; if (_rp.isLocked() || _rp.isMuted()) return false; for (var _rq = 0; _rq < _rp.clips.numItems; _rq++) if (Number(_rp.clips[_rq].start.ticks) < Math.max(_rb, _re) - _r9 / 2 && Number(_rp.clips[_rq].end.ticks) > _ra + _r9 / 2) return false; return true; }
var _rg = _rd > _r1.p && _rf(_rd) ? _rd : -1; for (_r5 = _r1.p + 1; _r5 < _r3.videoTracks.numTracks && _rg < 0; _r5++) if (_rf(_r5)) _rg = _r5;
if (_rg < 0) { app.enableQE(); var _rh = _r3.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _rh, 0); if (_r3.videoTracks.numTracks <= _rh) return "ERR:Ajoute une piste vidéo libre au-dessus."; _rg = _rh; }
var _ri = _r3.videoTracks[_rg]; _ri.overwriteClip(_r8, rtT(_ra)); for (_r6 = 0; _r6 < _ri.clips.numItems; _r6++) if (Math.abs(Number(_ri.clips[_r6].start.ticks) - _ra) < _r9 / 2) _r2 = _ri.clips[_r6]; if (!_r2) return "ERR:Lumière non posée.";
_r2.end = rtT(_rb); if (Math.abs(Number(_r2.end.ticks) - _rb) > _r9) { _r2.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_r2.name = LUM_NOM + _r1.nom; var _rj = _r2.components[0], _rk = _r2.components[1], _rl = Number(_r2.inPoint.ticks);
_rj.properties[1].setValue(22, false); _rk.properties[1].setValue(_r1.ech, false); _rk.properties[4].setValue(_r1.rot, false);
function _rm(_rr, _rs, _rt) { if (_rs.length === 1) { _rr.setValue(_rt(_rs[0]), false); return; } _rr.setTimeVarying(true); for (var _ru = 0; _ru < _rs.length; _ru++) { var _rv = new Time(); _rv.ticks = String(Math.round(_rl + _rs[_ru][0] * _r9)); _rr.addKey(_rv); _rr.setValueAtKey(_rv, _rt(_rs[_ru]), _ru === _rs.length - 1); } }
_rm(_rj.properties[0], _r1.V, function (_rw) { return _rw[1]; }); _rm(_rk.properties[0], _r1.P, function (_rx) { return [_rx[1], _rx[2]]; });
try { var _rn = _r3.getSelection(); for (_r4 = 0; _rn && _r4 < _rn.length; _r4++) _rn[_r4].setSelected(false, false); _r2.setSelected(false, true); } catch (_ry) {}
return "OK:" + _rg + "/" + _r2.start.ticks;
} catch (_rz) { try { if (_r2) _r2.remove(false, false); } catch (_s0) {} return "ERR:" + _rz.toString() + " (ligne " + _rz.line + ")"; }
}
function lumEnleve() {
try {
var _s1 = app.project.activeSequence, _s2 = 0, _s3, _s4, _s5; if (!_s1) return "ERR:Ouvre une séquence d'abord."; var _s6 = Number(_s1.getPlayerPosition().ticks);
for (_s3 = _s1.videoTracks.numTracks - 1; _s3 >= 0; _s3--) for (_s4 = _s1.videoTracks[_s3].clips.numItems - 1; _s4 >= 0; _s4--) { _s5 = _s1.videoTracks[_s3].clips[_s4]; if (lumEst(_s5) && _s5.isSelected()) { _s5.remove(false, false); _s2++; } }
for (_s3 = _s1.videoTracks.numTracks - 1; _s3 >= 0 && !_s2; _s3--) for (_s4 = 0; _s4 < _s1.videoTracks[_s3].clips.numItems; _s4++) { _s5 = _s1.videoTracks[_s3].clips[_s4]; if (lumEst(_s5) && Number(_s5.start.ticks) <= _s6 && Number(_s5.end.ticks) > _s6) { _s5.remove(false, false); _s2++; break; } }
return "OK:" + _s2;
} catch (_s7) { return "ERR:" + _s7.toString(); }
}
