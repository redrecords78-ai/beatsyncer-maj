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
function rtFins() {
var _cs = app.project.activeSequence, _ct = [], _cu, _cv, _cw, _cx; if (!_cs) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_cu = 0; _cu < _cs.videoTracks.numTracks; _cu++) for (_cv = 0; _cv < _cs.videoTracks[_cu].clips.numItems; _cv++) { _cw = _cs.videoTracks[_cu].clips[_cv]; if (!rtEstRed(_cw)) continue; _cx = _cw.components[0].properties[0]; _ct.push({ p: _cu, s: String(_cw.start.ticks), nom: _cw.name, deja: _cx.isTimeVarying() ? 1 : 0, v: _cs.videoTracks[_cu].isLocked() ? 1 : 0 }); }
return rtJson({ id: _cs.sequenceID, fps: RT_TICKS / Number(_cs.timebase), L: _ct });
}
function rtAdoucit(_cy, _cz, _d0) {
var _d1 = app.project.activeSequence, _d2 = 0, _d3, _d4, _d5, _d6, _d7, _d8, _d9, _da, _db, _dc; if (!_d1 || _d1.sequenceID !== _cy) return "ERR:La séquence a changé, recommence."; _d8 = Number(_d1.timebase);
for (_d3 = 0; _d3 < _cz.length; _d3++) try {
_d6 = null; for (_d4 = 0; _d4 < _d1.videoTracks[_cz[_d3].p].clips.numItems; _d4++) if (String(_d1.videoTracks[_cz[_d3].p].clips[_d4].start.ticks) === _cz[_d3].s) _d6 = _d1.videoTracks[_cz[_d3].p].clips[_d4];
if (!_d6 || !rtEstRed(_d6)) continue; _d7 = _d6.components[0].properties[0];
if (_d0) { _d7.setTimeVarying(false); _d7.setValue(100, true); _d2++; continue; }
if (_d7.isTimeVarying() || Number(_d7.getValue()) < 99.9) continue; _d9 = Math.round((Number(_d6.end.ticks) - Number(_d6.start.ticks)) / _d8); _da = Math.min(_cz[_d3].n, _d9 - 2); if (_da < 2) continue;
_d7.setTimeVarying(true);
for (_d5 = 0; _d5 <= _da; _d5++) { _db = new Time(); _db.seconds = _d6.inPoint.seconds + (_d9 - _da + _d5) * _d8 / RT_TICKS; _dc = 1 - _d5 / _da; _d7.addKey(_db); _d7.setValueAtKey(_db, 100 * _dc * _dc * (3 - 2 * _dc), _d5 === _da); }
_d2++;
} catch (_dd) { return "ERR:" + _dd.toString() + " (" + _d2 + " corrigées)"; }
return "OK:" + _d2;
}
function rtT(_de) { var _df = new Time(); _df.ticks = String(Math.round(_de)); return _df; }
function rtDossier(_dg) {
var _dh = app.project.rootItem;
for (var _di = 0; _di < _dh.children.numItems; _di++) if (_dh.children[_di].name === RT_DOSSIER && _dh.children[_di].type === 2) return _dh.children[_di];
return _dg ? _dh.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_dj) { return "RED calque " + _dj.frameSizeHorizontal + "x" + _dj.frameSizeVertical; }
function rtModele(_dk) {
var _dl = rtDossier(false); if (!_dl) return null;
for (var _dm = 0; _dm < _dl.children.numItems; _dm++) if (_dl.children[_dm].name === rtNomModele(_dk) && _dl.children[_dm].isAdjustmentLayer()) return _dl.children[_dm];
return null;
}
function rtEtat() {
try {
var _dn = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _dn ? _dn.name : null, w: _dn ? Number(_dn.frameSizeHorizontal) : 0, h: _dn ? Number(_dn.frameSizeVertical) : 0, fps: _dn ? RT_TICKS / Number(_dn.timebase) : 0 });
} catch (_do) { return rtJson({ err: _do.toString() }); }
}
function rtAdj(_dp) { try { return _dp.isAdjustmentLayer(); } catch (_dq) { return false; } }
function rtOff(_dr) { try { return _dr.disabled === true; } catch (_ds) { return false; } }
function rtInfo(_dt) {
try {
var _du = app.project.activeSequence;
if (!_du) return rtJson({ err: "Ouvre une séquence d'abord." });
var _dv = Number(_du.timebase), _dw = RT_TICKS / _dv, _dx = _dt ? Number(_dt) : Number(_du.getPlayerPosition().ticks), _dy = _dv * Math.round(_dw * 0.5);
var _dz = null, _e0 = [], _e1 = -1, _e2 = 0, _e3 = 0, _e4, _e5, _e6, _e7, _e8, _e9;
for (_e4 = _du.videoTracks.numTracks - 1; _e4 >= 0; _e4--) {
var _ea = _du.videoTracks[_e4]; if (_ea.isMuted()) continue;
for (_e5 = 0; _e5 < _ea.clips.numItems; _e5++) {
_e6 = _ea.clips[_e5]; _e7 = Number(_e6.start.ticks); _e8 = Number(_e6.end.ticks); _e9 = Math.abs(_e7 - _dx);
var _eb = _dx >= _e7 && _dx < _e8, _ec = Math.abs(_e8 - _dx) <= _dy;
if (_e8 > _e3 && !rtEstRed(_e6)) _e3 = _e8;
if (!_eb && !_ec && _e9 > _dy) continue;
if (rtEstRed(_e6) || rtOff(_e6)) continue;
var _ed = rtAdj(_e6);
if (_eb) { if (_e1 < 0) _e1 = _e4; if (!_ed && !_e2) _e2 = _e8; }
if (_ed) continue;
if (_e9 <= _dy && (!_dz || _e9 < _dz.e - _dv / 2)) _dz = { e: _e9, piste: _e4, d: _e7, f: _e8 };
if (_ec) _e0.push({ e: Math.abs(_e8 - _dx), piste: _e4, f: _e8 });
}
}
if (!_e2) _e1 = -1;
_e0.sort(function (_en, _eo) { return _en.e - _eo.e; });
for (var _ee = 0; _ee < _e0.length; _ee++) {
var _ef = _e0[_ee]; if (_dz && !(_ef.e < _dv * 1.01 && _dz.e > _dv * 1.01)) break;
var _eg = null;
for (_e4 = _ef.piste - 1; _e4 >= 0 && !_eg; _e4--) {
if (_du.videoTracks[_e4].isMuted()) continue;
for (_e5 = 0; _e5 < _du.videoTracks[_e4].clips.numItems; _e5++) {
_e6 = _du.videoTracks[_e4].clips[_e5]; _e7 = Number(_e6.start.ticks); _e8 = Number(_e6.end.ticks);
if (_e7 < _ef.f - _dv / 2 && _e8 > _ef.f + _dv / 2 && !rtOff(_e6) && !rtAdj(_e6)) { _eg = { e: _ef.e, piste: _ef.piste, d: _ef.f, f: _e8 }; break; }
}
}
if (_eg) { _dz = _eg; break; }
}
var _eh = { fps: _dw, im: _dv, w: Number(_du.frameSizeHorizontal), h: Number(_du.frameSizeVertical), pos: String(_dx), sousPiste: _e1, apresIci: Math.round((_e2 - _dx) / _dv), avant: 0, apres: 0, fin: String(_e3), modele: rtModele(_du) ? true : false, sequence: _du.name, id: _du.sequenceID };
if (_dz) {
_eh.coupe = String(_dz.d); _eh.piste = _dz.piste; _eh.apres = Math.round((_dz.f - _dz.d) / _dv);
for (var _ei = _du.videoTracks.numTracks - 1; _ei >= 0; _ei--) {
if (_du.videoTracks[_ei].isMuted()) continue;
for (var _ej = 0; _ej < _du.videoTracks[_ei].clips.numItems; _ej++) {
var _ek = _du.videoTracks[_ei].clips[_ej], _el = Number(_ek.start.ticks), _em = Number(_ek.end.ticks);
if (_el < _dz.d - _dv / 2 && _em >= _dz.d - _dv / 2 && !rtEstRed(_ek) && !rtOff(_ek) && !rtAdj(_ek)) _eh.avant = Math.max(_eh.avant, Math.round((_dz.d - _el) / _dv));
}
}
}
return rtJson(_eh);
} catch (_ep) { return rtJson({ err: _ep.toString() + " (ligne " + _ep.line + ")" }); }
}
function rtModeleExport(_eq) {
var _er = app.project.activeSequence, _es = _er.sequenceID;
try {
app.enableQE();
var _et = app.project.rootItem, _eu = {}, _ev;
for (_ev = 0; _ev < _et.children.numItems; _ev++) _eu[_et.children[_ev].nodeId] = 1;
qe.project.newTransparentVideo(Number(_er.frameSizeHorizontal), Number(_er.frameSizeVertical), Number(_er.timebase), 1, 1);
var _ew = null; for (_ev = 0; _ev < _et.children.numItems; _ev++) if (!_eu[_et.children[_ev].nodeId]) _ew = _et.children[_ev];
if (!_ew) return "ERR:Vidéo transparente non créée.";
_ew.name = rtNomModele(_er);
app.project.createNewSequenceFromClips("RED_TMP", [_ew], app.project.rootItem);
var _ex = app.project.activeSequence; if (_ex.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_ex.exportAsProject(_eq);
app.project.deleteSequence(_ex);
var _ey = _et.createBin("RED_TMP_BIN"); _ew.moveBin(_ey); _ey.deleteBin();
rtRetour(_es);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_ez) { rtRetour(_es); return "ERR:" + _ez.toString() + " (ligne " + _ez.line + ")"; }
}
function rtRetour(_f0) { for (var _f1 = 0; _f1 < app.project.sequences.numSequences; _f1++) if (app.project.sequences[_f1].sequenceID === _f0) { app.project.activeSequence = app.project.sequences[_f1]; return; } }
function rtModeleImport(_f2) {
var _f3 = app.project.activeSequence, _f4 = _f3.sequenceID, _f5 = rtNomModele(_f3);
try {
var _f6 = rtDossier(true);
app.project.importFiles([_f2], true, _f6, false);
function _f7(_fa) { for (var _fb = _fa.children.numItems - 1; _fb >= 0; _fb--) { var _fc = _fa.children[_fb]; if (_fc.type === 2) _f7(_fc); else if (_fc.isSequence() && _fc.name === "RED_TMP") { for (var _fd = app.project.sequences.numSequences - 1; _fd >= 0; _fd--) if (app.project.sequences[_fd].projectItem.nodeId === _fc.nodeId) { app.project.deleteSequence(app.project.sequences[_fd]); break; } } else if (_fc.name === _f5 && _fa !== _f6) _fc.moveBin(_f6); } }
_f7(_f6);
var _f8 = app.project.rootItem; for (var _f9 = _f8.children.numItems - 1; _f9 >= 0; _f9--) if (_f8.children[_f9].name === _f5) _f8.children[_f9].moveBin(_f6);
rtRetour(_f4);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_fe) { rtRetour(_f4); return "ERR:" + _fe.toString() + " (ligne " + _fe.line + ")"; }
}
function rtAutreCoupe(_ff, _fg, _fh, _fi) {
for (var _fj = 0; _fj < _ff.videoTracks.numTracks; _fj++) for (var _fk = 0; _fk < _ff.videoTracks[_fj].clips.numItems; _fk++) {
var _fl = _ff.videoTracks[_fj].clips[_fk], _fm = Number(_fl.start.ticks);
if (_fm >= _fg - _fi / 2 && _fm < _fh - _fi / 2 && _fl.name.indexOf("RED ") !== 0 && !rtAdj(_fl)) return true;
}
return false;
}
function rtEnleve(_fn, _fo) {
try {
var _fp = app.project.activeSequence, _fq = Number(_fp.timebase), _fr = Number(_fn), _fs = 0, _ft = null;
for (var _fu = 0; _fu < _fp.videoTracks.numTracks; _fu++) for (var _fv = _fp.videoTracks[_fu].clips.numItems - 1; _fv >= 0; _fv--) {
var _fw = _fp.videoTracks[_fu].clips[_fv]; if (!rtEstRed(_fw)) continue;
if (Number(_fw.start.ticks) <= _fr + _fq / 2 && Number(_fw.end.ticks) > _fr + _fq / 2) { if (_fo) { if (_fr - Number(_fw.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_fp, Number(_fw.start.ticks), _fr, _fq)) { _fw.remove(false, false); _fs++; } } else _ft = _fw; }
}
var _fx = null, _fy = 0, _fz = _fp.getSelection ? _fp.getSelection() : null; for (_fv = 0; !_fo && _fz && _fv < _fz.length; _fv++) if (_fz[_fv] && rtEstRed(_fz[_fv])) { _fx = _fz[_fv]; _fy++; } if (_fy === 1) _ft = _fx;
if (_ft) { _ft.remove(false, false); _fs = 1; }
return "OK:" + _fs;
} catch (_g0) { return "ERR:" + _g0.toString(); }
}
function rtSelection() {
try {
var _g1 = app.project.activeSequence, _g2 = _g1 ? _g1.getSelection() : null, _g3 = null, _g4 = 0, _g5, _g6, _g7;
for (_g5 = 0; _g2 && _g5 < _g2.length; _g5++) if (_g2[_g5] && rtEstRed(_g2[_g5])) { _g3 = _g2[_g5]; _g4++; }
if (_g4 !== 1) return rtJson({ n: _g4, tout: _g2 ? _g2.length : 0 });
for (_g6 = 0; _g6 < _g1.videoTracks.numTracks; _g6++) for (_g7 = 0; _g7 < _g1.videoTracks[_g6].clips.numItems; _g7++) {
var _g8 = _g1.videoTracks[_g6].clips[_g7];
if (_g8.nodeId === _g3.nodeId) return rtJson({ n: 1, id: _g1.sequenceID, nom: _g8.name, start: String(_g8.start.ticks), piste: _g6, im: Number(_g1.timebase) });
}
return rtJson({ n: 0 });
} catch (_g9) { return rtJson({ n: 0, err: _g9.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_ga) {
try {
var _gb = _ga.getMarkers(), _gc = _gb.getFirstMarker(); while (_gc) { if (Math.abs(_gc.start.seconds - RT_REPERE) < 0.001) return; _gc = _gb.getNextMarker(_gc); }
_gc = _gb.createMarker(RT_REPERE); _gc.name = "COUPE"; _gc.setColorByIndex(4);
} catch (_gd) {}
}
function rtDebuts() {
try {
var _ge = app.project.activeSequence, _gf = [], _gg = {}, _gh, _gi, _gj, _gk; if (!_ge) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_gh = 0; _gh < _ge.videoTracks.numTracks; _gh++) { if (_ge.videoTracks[_gh].isMuted()) continue; for (_gi = 0; _gi < _ge.videoTracks[_gh].clips.numItems; _gi++) { _gj = _ge.videoTracks[_gh].clips[_gi]; if (!_gj.isSelected() || !coFilme(_gj)) continue; _gk = String(_gj.start.ticks); if (!_gg[_gk]) { _gg[_gk] = 1; _gf.push(_gk); } } }
_gf.sort(function (_gl, _gm) { return Number(_gl) - Number(_gm); });
return rtJson({ id: _ge.sequenceID, pos: String(_ge.getPlayerPosition().ticks), debuts: _gf });
} catch (_gn) { return rtJson({ err: _gn.toString() }); }
}
function rtEnleveSerie(_go, _gp) {
try {
var _gq = app.project.activeSequence, _gr = 0, _gs, _gt, _gu; if (!_gq || _gq.sequenceID !== _go) return "ERR:Reviens sur la séquence de la série.";
for (_gs = 0; _gs < _gp.length; _gs++) { if (_gp[_gs][0] >= _gq.videoTracks.numTracks) continue; _gu = _gq.videoTracks[_gp[_gs][0]].clips; for (_gt = _gu.numItems - 1; _gt >= 0; _gt--) if (rtEstRed(_gu[_gt]) && String(_gu[_gt].start.ticks) === String(_gp[_gs][1])) { _gu[_gt].remove(false, false); _gr++; break; } }
return "OK:" + _gr;
} catch (_gv) { return "ERR:" + _gv.toString(); }
}
function rtPose(_gw) {
var _gx = null;
try {
var _gy = app.project.activeSequence, _gz = Number(_gy.timebase), _h0 = Number(_gw.cible), _h1, _h2, _h3;
if (_gw.seq && _gw.seq !== _gy.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _h4 = rtModele(_gy); if (!_h4) return "ERR:Calque modèle absent.";
app.enableQE();
var _h5 = qe.project.getVideoEffectList(), _h6 = {}, _h7 = [];
for (_h1 = 0; _h1 < _h5.length; _h1++) _h6[(typeof _h5[_h1] === "string") ? _h5[_h1] : _h5[_h1].name] = 1;
for (_h1 = 0; _h1 < _gw.effets.length; _h1++) {
var _h8 = RT_FX[_gw.effets[_h1].n][1], _h9 = null; for (_h2 = 0; _h2 < _h8.length && !_h9; _h2++) if (_h6[_h8[_h2]]) _h9 = _h8[_h2];
if (!_h9) return "ERR:Effet absent de ce Premiere : " + _h8[0]; _h7.push(_h9);
}
var _ha = null;
if (_gw.ancien && _gy.videoTracks.numTracks > _gw.ancien.piste) { var _hb = _gy.videoTracks[_gw.ancien.piste].clips; for (_h1 = 0; _h1 < _hb.numItems; _h1++) if (String(_hb[_h1].start.ticks) === String(_gw.ancien.start) && rtEstRed(_hb[_h1])) _ha = _hb[_h1]; }
if (_ha) _ha.remove(false, false);
var _hc = _h0 + _gw.de * _gz, _hd = _h0 + _gw.a * _gz, _he = -1;
function _hf(_i2) { var _i3 = _gy.videoTracks[_i2].clips; for (var _i4 = 0; _i4 < _i3.numItems; _i4++) if (Number(_i3[_i4].start.ticks) < _hd - _gz / 2 && Number(_i3[_i4].end.ticks) > _hc + _gz / 2) return true; return false; }
function _hg(_i5) { var _i6 = _gy.videoTracks[_i5]; return !_i6.isLocked() && !_i6.isMuted(); }
if (_ha && _gw.ancien.piste > _gw.piste && _gw.ancien.piste < _gy.videoTracks.numTracks && _hg(_gw.ancien.piste) && !_hf(_gw.ancien.piste)) _he = _gw.ancien.piste;
var _hh = _gw.piste, _hi = 0; for (_h1 = _gw.piste + 1; _h1 < _gy.videoTracks.numTracks; _h1++) for (_h2 = 0; _h2 < _gy.videoTracks[_h1].clips.numItems; _h2++) { var _hj = _gy.videoTracks[_h1].clips[_h2]; if (Number(_hj.start.ticks) < _hd - _gz / 2 && Number(_hj.end.ticks) > _hc + _gz / 2 && rtEstRed(_hj)) { _hh = _h1; _hi++; } }
for (var _hk = _hh + 1; _hk < _gy.videoTracks.numTracks && _he < 0; _hk++) if (_hg(_hk) && !_hf(_hk)) _he = _hk;
if (_he < 0) {
var _hl = _gy.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _hl, 0);
if (_gy.videoTracks.numTracks <= _hl) return "ERR:Ajoute une piste vidéo libre au-dessus."; _he = _hl;
}
rtRepere(_h4); _h4.setInPoint(RT_REPERE + (_hc - _h0) / RT_TICKS, 4); _h4.setOutPoint(RT_REPERE + (_hd - _h0) / RT_TICKS, 4);
var _hm = _gy.videoTracks[_he]; _hm.overwriteClip(_h4, rtT(_hc));
for (_h3 = 0; _h3 < _hm.clips.numItems; _h3++) if (Math.abs(Number(_hm.clips[_h3].start.ticks) - _hc) < _gz / 2) _gx = _hm.clips[_h3];
if (!_gx) return "ERR:Calque non posé.";
if (Math.abs(Number(_gx.end.ticks) - _hd) > _gz / 2) _gx.end = rtT(_hd);
_gx.name = _gw.nom;
var _hn = qe.project.getActiveSequence().getVideoTrackAt(_he), _ho = null;
for (_h3 = 0; _h3 < _hn.numItems; _h3++) { var _hp = _hn.getItemAt(_h3); if (_hp && _hp.type === "Clip" && String(_hp.start.ticks) === String(_gx.start.ticks)) { _ho = _hp; break; } }
if (!_ho) { _gx.remove(false, false); return "ERR:Calque introuvable."; }
for (_h1 = 0; _h1 < _h7.length; _h1++) _ho.addVideoEffect(qe.project.getVideoEffectByName(_h7[_h1]));
var _hq = _h7.length, _hr = _gx.inPoint.seconds, _hs = 0;
for (_h1 = 0; _h1 < _hq; _h1++) {
var _ht = _gw.effets[_h1], _hu = _gx.components[2 + _hq - 1 - _h1];
if (!_hu || _hu.matchName !== RT_FX[_ht.n][0]) { _gx.remove(false, false); return "ERR:Ordre des effets inattendu (" + _ht.n + ")."; }
for (_h2 = 0; _h2 < _ht.fixe.length; _h2++) { var _hv = _ht.fixe[_h2][1]; _hu.properties[_ht.fixe[_h2][0]].setValue(_hv === "oui" ? true : (_hv === "non" ? false : _hv), false); }
for (_h2 = 0; _h2 < _ht.anim.length; _h2++) {
var _hw = _hu.properties[_ht.anim[_h2][0]], _hx = _ht.anim[_h2][1];
if (_hx.length === 1) { _hw.setValue(_hx[0][1], false); continue; }
_hw.setTimeVarying(true);
for (_h3 = 0; _h3 < _hx.length; _h3++) { var _hy = new Time(); _hy.seconds = _hr + (_hx[_h3][0] - _gw.de) / _gw.fps; _hw.addKey(_hy); _hw.setValueAtKey(_hy, _hx[_h3][1], false); _hs++; }
}
}
if (_gw.fondu) { var _hz = _gx.components[0].properties[0]; _hz.setTimeVarying(true); for (_h3 = 0; _h3 < _gw.fondu.length; _h3++) { var _i0 = new Time(); _i0.seconds = _hr + (_gw.fondu[_h3][0] - _gw.de) / _gw.fps; _hz.addKey(_i0); _hz.setValueAtKey(_i0, _gw.fondu[_h3][1], false); } }
try { var _i1 = _gy.getSelection(); for (_h1 = 0; _i1 && _h1 < _i1.length; _h1++) _i1[_h1].setSelected(false, false); _gx.setSelected(false, true); } catch (_i7) {}
return "OK:" + _hs + "/" + _he + "/" + _gx.start.ticks + "/" + (_ha ? 0 : _hi);
} catch (_i8) { try { if (_gx) _gx.remove(false, false); } catch (_i9) {} return "ERR:" + _i8.toString() + " (ligne " + _i8.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_ia) {
var _ib = Number(_ia.frameSizeHorizontal), _ic = Number(_ia.frameSizeVertical), _id = 960 / Math.max(_ib, _ic), _ie = Math.round(_ib * _id / 2) * 2, _if = Math.round(_ic * _id / 2) * 2, _ig = "p" + _ie + "x" + _if, _ih = rtPreset("jpg"), _ii, _ij, _ik; if (_id >= 1 || !_ih) return _ih;
if (RT_SUITE[_ig] === null) return _ih; if (RT_SUITE[_ig] && new File(RT_SUITE[_ig]).exists) return RT_SUITE[_ig];
function _il(_im, _in) { var _io = _ij.indexOf(">" + _im + "<"), _ip = _ij.lastIndexOf("<ParamValue>", _io), _iq = _ij.lastIndexOf("<ExporterParam ", _io); if (_io < 0 || _ip < _iq) throw new Error(_im); _ij = _ij.substring(0, _ip + 12) + _in + _ij.substring(_ij.indexOf("</ParamValue>", _ip)); }
try {
_ii = new File(_ih); _ii.encoding = "UTF-8"; _ii.open("r"); _ij = _ii.read(); _ii.close(); if (_ij.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _ij = _ij.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _il("ADBEVideoWidth", _ie); _il("ADBEVideoHeight", _if);
_ik = new File(Folder.temp.fsName + "/red-suite-" + _ie + "x" + _if + ".epr"); _ik.encoding = "UTF-8"; _ik.open("w"); _ik.write(_ij); _ik.close(); return RT_SUITE[_ig] = _ik.exists && _ik.length > 1000 ? _ik.fsName : null;
} catch (_ir) { RT_SUITE[_ig] = null; return _ih; }
}
function rtPreset(_is) {
if (RT_SUITE[_is] !== undefined) return RT_SUITE[_is];
var _it = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _iu = [_it + "/MediaIO", _it + "/Contents/MediaIO", _it.replace(/\/[^\/]*$/, "") + "/MediaIO", _it.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _iv = _is === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _iw, _ix;
for (_iw = 0; _iw < _iu.length; _iw++) { _ix = new File(_iu[_iw] + "/systempresets/" + _iv + " Sequence (Match Source).epr"); if (_ix.exists) return RT_SUITE[_is] = _ix.fsName; }
return RT_SUITE[_is] = rtCherche(_iu, _is);
}
function rtCherche(_iy, _iz) {
var _j0, _j1, _j2, _j3, _j4 = _iz === "png" ? "PNG" : "JPEG";
for (_j0 = 0; _j0 < _iy.length; _j0++) try { _j2 = new Folder(_iy[_j0] + "/systempresets"); if (!_j2.exists) continue; _j2 = _j2.getFiles(); for (_j1 = 0; _j1 < _j2.length; _j1++) { if (!(_j2[_j1] instanceof Folder)) continue; _j3 = _j2[_j1].getFiles(_j4 + " Sequence (Match Source)*.epr"); if (_j3.length) return _j3[0].fsName; } } catch (_j5) {}
return null;
}
function rtBilan() {
var _j6 = app.project.activeSequence, _j7 = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_j6) { _j7.push("petite suite " + rtPetit(_j6)); _j7.push("sequence " + _j6.frameSizeHorizontal + "x" + _j6.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_j6.timebase) * 100) / 100 + " ips, " + _j6.videoTracks.numTracks + " pistes"); }
return _j7.join("\n");
}
function rtPile(_j8) { return _j8 > 0 ? (Math.round(_j8 * RT_TICKS) + .5) / RT_TICKS : _j8; }
function rtSuite(_j9, _ja, _jb, _jc, _jd, _je) {
var _jf = _je ? rtPetit(_j9) : rtPreset(_jd), _jg = Number(_j9.timebase), _jh, _ji, _jj, _jk, _jl, _jm = true, _jn, _jo; if (!_jf) return false;
for (_jj = 0; _jj < _jc.length && !_jh; _jj++) if (_jc[_jj]) _jh = new Folder(_jc[_jj] + "_s");
try {
if (!_jh.exists && !_jh.create()) return false; _jn = Number(_j9.getInPoint()); _jo = Number(_j9.getOutPoint());
try { _j9.setInPoint((_ja + _jg / 4) / RT_TICKS); _j9.setOutPoint((_ja + (_jb + .25) * _jg) / RT_TICKS);  _j9.exportAsMediaDirect(new File(_jh.fsName + "/im." + _jd).fsName, _jf, 1); } catch (_jp) { _jm = false; }
try { _j9.setInPoint(rtPile(_jn)); _j9.setOutPoint(rtPile(_jo)); } catch (_jq) {}
_ji = _jh.getFiles("*." + _jd); _ji.sort(function (_jr, _js) { return parseInt(_jr.name.replace(/\D/g, ""), 10) - parseInt(_js.name.replace(/\D/g, ""), 10); });
if (_je && !_ji.length && _jf !== rtPreset(_jd)) { for (_jj in RT_SUITE) if (RT_SUITE[_jj] === _jf) RT_SUITE[_jj] = null; return rtSuite(_j9, _ja, _jb, _jc, _jd); }
if (_ji.length !== _jb) _jm = false;
for (_jk = 0; _jk < _ji.length; _jk++) {
if (!_jm || !_jc[_jk]) { _ji[_jk].remove(); continue; }
_jl = new File(_jc[_jk] + "." + _jd); if (_jl.exists) _jl.remove(); if (!_ji[_jk].copy(_jl.fsName)) _jm = false; _ji[_jk].remove();
}
_jh.remove(); return _jm;
} catch (_jt) { return false; }
}
function rtPhotoPng(_ju) {
var _jv = app.project.activeSequence; if (rtSuite(_jv, Number(_jv.getPlayerPosition().ticks), 1, [_ju], "png")) return;
var _jw = new File(_ju).fsName, _jx = new File(_jw + ".png"), _jy = [_jw, _jw + ".png", _ju], _jz, _k0, _k1, _k2, _k3; if (_jx.exists) _jx.remove(); app.enableQE();
for (_jz = 0; _jz < _jy.length; _jz++) {
try { var _k4 = qe.project.getActiveSequence(); _k4.exportFramePNG(_k4.CTI.timecode, _jy[_jz]); } catch (_k5) { if (_jz === _jy.length - 1) throw _k5; }
for (_k0 = 0; _k0 < 8; _k0++) {
if (_jx.exists && _jx.length > 0) return;
_k2 = [_jw, _jw + ".png.png"]; for (_k1 = 0; _k1 < 2; _k1++) { _k3 = new File(_k2[_k1]); if (_k3.exists && _k3.length > 0 && _k3.rename(_jx.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _jx.parent.fsName);
}
function rtImages(_k6) {
var _k7 = app.project.activeSequence, _k8 = null, _k9 = [];
function _ka() { for (var _kj = 0; _kj < _k9.length; _kj++) _k9[_kj].disabled = false; if (_k8 !== null) _k7.setPlayerPosition(String(_k8)); }
try {
var _kb = eval("(" + rtInfo() + ")"); if (_kb.err) return "ERR:" + _kb.err; if (!_kb.coupe) { if (_kb.sousPiste < 0) return "ERR:pas de plan"; _kb.coupe = _kb.pos; }
for (var _kc = 0; _kc < _k7.videoTracks.numTracks; _kc++) for (var _kd = 0; _kd < _k7.videoTracks[_kc].clips.numItems; _kd++) { var _ke = _k7.videoTracks[_kc].clips[_kd]; if (rtEstRed(_ke) && !_ke.disabled && Math.abs(Number(_ke.start.ticks) - Number(_kb.coupe)) < RT_TICKS * 20) { _ke.disabled = true; _k9.push(_ke); } }
app.enableQE(); _k8 = _k7.getPlayerPosition().ticks;
var _kf = Number(_k7.timebase), _kg = Number(_kb.coupe);
var _kh = [_kg - _kf * Math.max(1, Math.min(Math.round(_kb.fps * .28), _kb.avant - 1)), _kg + _kf * Math.max(0, Math.min(Math.round(_kb.fps * .8), _kb.apres - 2))];
if (_kb.avant < 1) _kh[0] = _kh[1];
for (var _ki = 0; _ki < 2; _ki++) { _k7.setPlayerPosition(String(Math.round(_kh[_ki]))); rtPhotoPng(_k6 + "/red-apercu-" + (_ki ? "b" : "a")); }
_ka();
return "OK";
} catch (_kk) { _ka(); return "ERR:" + _kk.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_kl) { return _kl.name.indexOf(CO_BASE) === 0 && rtAdj(_kl); }
function coEstStyle(_km) { return _km.name.indexOf(CO_NOM) === 0 && rtAdj(_km); }
function coNotre(_kn) {
for (var _ko = 0; _ko < _kn.components.numItems; _ko++) { var _kp = _kn.components[_ko]; if (_kp.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_kp.properties[113].getValue()) - CO_MARQUE) < 0.01) return _kp; } catch (_kq) {} }
return null;
}
function coPlan(_kr, _ks) { var _kt = app.project.activeSequence.videoTracks[_kr]; if (!_kt) return null; for (var _ku = 0; _ku < _kt.clips.numItems; _ku++) if (String(_kt.clips[_ku].start.ticks) === String(_ks)) return _kt.clips[_ku]; return null; }
function coQe(_kv, _kw) { app.enableQE(); var _kx = qe.project.getActiveSequence().getVideoTrackAt(_kv); for (var _ky = 0; _ky < _kx.numItems; _ky++) { var _kz = _kx.getItemAt(_ky); if (_kz && _kz.type === "Clip" && String(_kz.start.ticks) === String(_kw)) return _kz; } return null; }
function coEffet(_l0) { app.enableQE(); var _l1 = qe.project.getVideoEffectList(), _l2, _l3; for (_l3 = 0; _l3 < _l0.length; _l3++) for (_l2 = 0; _l2 < _l1.length; _l2++) if ((typeof _l1[_l2] === "string" ? _l1[_l2] : _l1[_l2].name) === _l0[_l3]) return _l0[_l3]; return null; }
function coFilme(_l4) {
if (rtAdj(_l4) || rtOff(_l4) || rtEstRed(_l4) || lumEst(_l4) || poEst(_l4)) return false;
try { var _l5 = _l4.projectItem; if (!_l5) return false; return _l5.isSequence() || _l5.getMediaPath() !== ""; } catch (_l6) { return false; }
}
function coListe(_l7) {
try {
var _l8 = app.project.activeSequence; if (!_l8) return rtJson({ err: "Ouvre une séquence d'abord." });
var _l9 = [], _la, _lb, _lc = 0, _ld = null, _le = null;
for (_la = 0; _la < _l8.videoTracks.numTracks; _la++) {
var _lf = _l8.videoTracks[_la];
for (_lb = 0; _lb < _lf.clips.numItems; _lb++) {
var _lg = _lf.clips[_lb]; if (coEstStyle(_lg)) { _ld = _lg.name; continue; } if (coEstBase(_lg)) { _le = Math.round(_lg.components[0].properties[0].getValue()); continue; }
if (!coFilme(_lg)) continue; if (Number(_lg.end.ticks) > _lc) _lc = Number(_lg.end.ticks);
if (_lf.isMuted() || _lf.isLocked() || (_l7 && !_lg.isSelected())) continue;
_l9.push({ p: _la, s: String(_lg.start.ticks), e: String(_lg.end.ticks), nom: _lg.name, m: _lg.projectItem.nodeId, fait: coNotre(_lg) ? true : false });
}
}
_l9.sort(function (_lh, _li) { return Number(_lh.s) - Number(_li.s) || _lh.p - _li.p; });
return rtJson({ id: _l8.sequenceID, nom: _l8.name, w: Number(_l8.frameSizeHorizontal), h: Number(_l8.frameSizeVertical), pos: String(_l8.getPlayerPosition().ticks), fin: String(_lc), style: _ld, base: _le, modele: rtModele(_l8) ? true : false, plans: _l9 });
} catch (_lj) { return rtJson({ err: _lj.toString() + " (ligne " + _lj.line + ")" }); }
}
function coEcrit(_lk, _ll, _lm, _ln) {
var _lo = coNotre(_lk), _lp;
if (!_lo) {
var _lq = _lk.components.numItems, _lr = coEffet(["Couleur Lumetri", "Lumetri Color"]), _ls = coQe(_ll, _lm);
if (!_lr || !_ls) return "ERR:Effet Couleur Lumetri introuvable.";
_ls.addVideoEffect(qe.project.getVideoEffectByName(_lr));
if (_lk.components.numItems !== _lq + 1 || _lk.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_lo = _lk.components[2]; _lo.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_lk)) return "ERR:Effet non reconnu.";
}
for (_lp = 0; _lp < _ln.length; _lp++) _lo.properties[_ln[_lp][0]].setValue(_ln[_lp][1], false);
return "OK";
}
function coRegle(_lt, _lu, _lv, _lw) {
try { var _lx = app.project.activeSequence; if (!_lx || _lx.sequenceID !== _lt) return "ERR:La séquence a changé."; var _ly = coPlan(_lu, _lv); if (!_ly) return "ERR:Plan introuvable."; return coEcrit(_ly, _lu, _lv, _lw); } catch (_lz) { return "ERR:" + _lz.toString(); }
}
function coRendu(_m0, _m1, _m2, _m3, _m4) {
var _m5 = app.project.activeSequence, _m6 = [], _m7 = "OK";
try {
if (!_m5 || _m5.sequenceID !== _m0) return "ERR:La séquence a changé."; var _m8 = coPlan(_m1, _m2); if (!_m8) return "ERR:Plan introuvable.";
if (_m3) { _m7 = coEcrit(_m8, _m1, _m2, _m3); if (_m7 !== "OK") return _m7; }
var _m9 = Number(_m5.timebase), _ma = Number(_m8.start.ticks) + Math.floor((Number(_m8.end.ticks) - Number(_m8.start.ticks)) / _m9 / 2) * _m9;
for (var _mb = _m1 + 1; _mb < _m5.videoTracks.numTracks; _mb++) for (var _mc = 0; _mc < _m5.videoTracks[_mb].clips.numItems; _mc++) { var _md = _m5.videoTracks[_mb].clips[_mc]; if (Number(_md.start.ticks) <= _ma && Number(_md.end.ticks) > _ma && !rtOff(_md) && !coEstBase(_md)) { _md.disabled = true; _m6.push(_md); } }
app.enableQE(); _m5.setPlayerPosition(String(_ma)); rtPhotoPng(_m4);
} catch (_mf) { _m7 = "ERR:" + _mf.toString(); }
for (var _me = 0; _me < _m6.length; _me++) try { _m6[_me].disabled = false; } catch (_mg) {}
return _m7;
}
function coImage(_mh) {
var _mi = app.project.activeSequence, _mj = [], _mk = "OK", _ml, _mm; if (!_mi) return "ERR:Ouvre une séquence d'abord.";
try {
for (_ml = 0; _ml < _mi.videoTracks.numTracks; _ml++) for (_mm = 0; _mm < _mi.videoTracks[_ml].clips.numItems; _mm++) { var _mn = _mi.videoTracks[_ml].clips[_mm]; if (coEstStyle(_mn) && !rtOff(_mn)) { _mn.disabled = true; _mj.push(_mn); } }
rtPhotoPng(_mh);
} catch (_mo) { _mk = "ERR:" + _mo.toString(); }
for (_mm = 0; _mm < _mj.length; _mm++) try { _mj[_mm].disabled = false; } catch (_mp) {}
return _mk;
}
function coPos() { try { var _mq = app.project.activeSequence; return _mq ? "OK:" + _mq.sequenceID + "|" + _mq.getPlayerPosition().ticks : "NON"; } catch (_mr) { return "NON"; } }
function coVue(_ms) { try { var _mt = app.project.activeSequence; if (!_mt) return "NON"; app.enableQE(); lumPhoto(_ms); var _mu = coTrouveStyle(_mt); return "OK:" + (_mu && !rtOff(_mu.c) ? 1 : 0); } catch (_mv) { return "ERR:" + _mv.toString(); } }
function coVa(_mw) { try { app.project.activeSequence.setPlayerPosition(String(_mw)); return "OK"; } catch (_mx) { return "ERR:" + _mx.toString(); } }
function coEnleve(_my) {
try {
var _mz = app.project.activeSequence, _n0 = 0, _n1 = 0, _n2, _n3, _n4; if (!_mz) return "ERR:Ouvre une séquence d'abord.";
for (_n2 = 0; _n2 < _mz.videoTracks.numTracks; _n2++) for (_n3 = 0; _n3 < _mz.videoTracks[_n2].clips.numItems; _n3++) {
var _n5 = _mz.videoTracks[_n2].clips[_n3], _n6; if (rtAdj(_n5) || (_my && !_n5.isSelected())) continue; _n6 = coNotre(_n5); if (!_n6) continue;
var _n7 = -1; for (_n4 = 0; _n4 < _n5.components.numItems; _n4++) if (_n5.components[_n4].matchName === CO_LUM) { _n7++; var _n8 = _n5.components[_n4]; if (Math.abs(Number(_n8.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _n9 = coQe(_n2, _n5.start.ticks), _na = -1, _nb = _n5.components.numItems;
for (_n4 = 0; _n9 && _n4 < _n9.numComponents; _n4++) { var _nc = _n9.getComponentAt(_n4); if (_nc && /Lumetri/.test(String(_nc.name))) { _na++; if (_na === _n7) { try { _nc.remove(); } catch (_ne) {} break; } } }
if (_n5.components.numItems < _nb && !coNotre(_n5)) { _n0++; continue; }
_n6 = coNotre(_n5); if (_n6) { var _nd = [14, 15, 19, 20, 21, 22, 24]; for (_n4 = 0; _n4 < _nd.length; _n4++) _n6.properties[_nd[_n4]].setValue(0, false); _n1++; }
}
return "OK:" + _n0 + "/" + _n1;
} catch (_nf) { return "ERR:" + _nf.toString() + " (ligne " + _nf.line + ")"; }
}
function coVoir(_ng) {
try { var _nh = app.project.activeSequence, _ni = 0; for (var _nj = 0; _nj < _nh.videoTracks.numTracks; _nj++) for (var _nk = 0; _nk < _nh.videoTracks[_nj].clips.numItems; _nk++) { var _nl = _nh.videoTracks[_nj].clips[_nk]; if (coEstStyle(_nl)) { _nl.disabled = !_ng; _ni++; } } return "OK:" + _ni; } catch (_nm) { return "ERR:" + _nm.toString(); }
}
function coLutCherche() { try { var _nn = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _no, _np; for (_no = 0; _no < _nn.length; _no++) { var _nq = new Folder(_nn[_no]).getFiles("*.cube"), _nr = null; for (_np = 0; _nq && _np < _nq.length; _np++) if (!/^\._/.test(_nq[_np].name) && /v-?709/i.test(decodeURI(_nq[_np].name)) && !_nr) _nr = _nq[_np]; if (_nr) return "OK:" + _nr.fsName; } return "OK:"; } catch (_ns) { return "OK:"; } }
function coBaseModele(_nt) { var _nu = rtDossier(false); if (!_nu) return null; for (var _nv = 0; _nv < _nu.children.numItems; _nv++) if (_nu.children[_nv].name === _nt) return _nu.children[_nv]; return null; }
function coBasePret(_nw) { return coBaseModele(_nw) ? "OK:1" : "OK:0"; }
function coBaseImport(_nx, _ny) {
var _nz = app.project.activeSequence.sequenceID;
try {
var _o0 = rtDossier(true); app.project.importFiles([_nx], true, _o0, false);
function _o1(_o4) { for (var _o5 = _o4.children.numItems - 1; _o5 >= 0; _o5--) { var _o6 = _o4.children[_o5]; if (_o6.type === 2) _o1(_o6); else if (_o6.isSequence() && _o6.name === "RED_TMP") { for (var _o7 = app.project.sequences.numSequences - 1; _o7 >= 0; _o7--) if (app.project.sequences[_o7].projectItem.nodeId === _o6.nodeId) { app.project.deleteSequence(app.project.sequences[_o7]); break; } } else if (_o6.name === _ny && _o4 !== _o0) _o6.moveBin(_o0); } }
_o1(_o0); var _o2 = app.project.rootItem; for (var _o3 = _o2.children.numItems - 1; _o3 >= 0; _o3--) if (_o2.children[_o3].name === _ny) _o2.children[_o3].moveBin(_o0);
rtRetour(_nz); return coBaseModele(_ny) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_o8) { rtRetour(_nz); return "ERR:" + _o8.toString() + " (ligne " + _o8.line + ")"; }
}
function coTrouveBase(_o9) { for (var _oa = 0; _oa < _o9.videoTracks.numTracks; _oa++) for (var _ob = 0; _ob < _o9.videoTracks[_oa].clips.numItems; _ob++) if (coEstBase(_o9.videoTracks[_oa].clips[_ob])) return { c: _o9.videoTracks[_oa].clips[_ob], p: _oa }; return null; }
function coBase(_oc) {
var _od = null;
try {
var _oe = app.project.activeSequence, _of, _og, _oh; if (!_oe || _oe.sequenceID !== _oc.id) return "ERR:La séquence a changé."; var _oi = coTrouveBase(_oe), _oj = _oi ? _oi.c : null, _ok = Number(_oe.timebase), _ol = Number(_oc.fin), _om = _oi ? _oi.p : -1;
if (_oc.nom && (!_oj || _oj.projectItem.name !== _oc.nom)) {
var _on = coBaseModele(_oc.nom), _oo = -1; if (!_on) return "ERR:Calque 709 absent."; if (!(_ol > 0)) return "ERR:La séquence est vide.";
if (_oj) { _oj.remove(false, false); _oj = null; }
else {
for (_og = 0; _og < _oe.videoTracks.numTracks; _og++) for (_of = 0; _of < _oe.videoTracks[_og].clips.numItems; _of++) { _oh = _oe.videoTracks[_og].clips[_of]; if (coFilme(_oh) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_oh.projectItem.getMediaPath())) _oo = _og; }
if (_oo < 0) return "ERR:Aucun plan filmé dans cette séquence."; _om = _oo + 1;
if (_om >= _oe.videoTracks.numTracks || _oe.videoTracks[_om].clips.numItems || _oe.videoTracks[_om].isLocked() || _oe.videoTracks[_om].isMuted()) { var _op = _oe.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _om, 0); if (_oe.videoTracks.numTracks <= _op || _oe.videoTracks[_om].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_on.setInPoint(0, 4); _on.setOutPoint(_ol / RT_TICKS, 4); _oe.videoTracks[_om].overwriteClip(_on, rtT(0)); for (_of = 0; _of < _oe.videoTracks[_om].clips.numItems; _of++) if (_oe.videoTracks[_om].clips[_of].projectItem.name === _oc.nom) _oj = _oe.videoTracks[_om].clips[_of]; if (!_oj) return "ERR:Calque non posé."; _od = _oj; _oj.name = CO_BASE + " " + _oc.lut;
}
if (!_oj) return "ERR:Pose d'abord la base 709."; if (_ol > 0 && Math.abs(Number(_oj.end.ticks) - _ol) > _ok / 2) _oj.end = rtT(_ol);
_oj.components[0].properties[0].setValue(_oc.dose, true); if (rtOff(_oj)) _oj.disabled = false; return "OK:" + (_od ? 1 : 0);
} catch (_oq) { try { if (_od) _od.remove(false, false); } catch (_or) {} return "ERR:" + _oq.toString() + " (ligne " + _oq.line + ")"; }
}
function coBaseEnleve() { try { var _os = app.project.activeSequence, _ot = 0, _ou; while (_ot < 20 && (_ou = coTrouveBase(_os))) { _ou.c.remove(false, false); _ot++; } return "OK:" + _ot; } catch (_ov) { return "ERR:" + _ov.toString(); } }
function coTrouveStyle(_ow) { for (var _ox = _ow.videoTracks.numTracks - 1; _ox >= 0; _ox--) for (var _oy = 0; _oy < _ow.videoTracks[_ox].clips.numItems; _oy++) if (coEstStyle(_ow.videoTracks[_ox].clips[_oy])) return { c: _ow.videoTracks[_ox].clips[_oy], p: _ox }; return null; }
function coStyleEnleve() { try { var _oz = app.project.activeSequence, _p0 = 0, _p1; while (_p0 < 20 && (_p1 = coTrouveStyle(_oz))) { _p1.c.remove(false, false); _p0++; } return "OK:" + _p0; } catch (_p2) { return "ERR:" + _p2.toString(); } }
function coTrouveFx(_p3, _p4) {
for (var _p5 = 0; _p5 < _p3.components.numItems; _p5++) { var _p6 = _p3.components[_p5]; if (_p6.matchName !== _p4.m) continue; if (!_p4.sel || Math.abs(Number(_p6.properties[_p4.sel[0]].getValue()) - _p4.sel[1]) < 1) return { k: _p6, i: _p5 }; }
return null;
}
function coPoseFx(_p7, _p8, _p9) {
var _pa = _p7.components.numItems, _pb = coQe(_p8, _p7.start.ticks); if (!_pb) return null; _pb.addVideoEffect(qe.project.getVideoEffectByName(_p9)); return _p7.components.numItems === _pa + 1 ? _p7.components[2] : null;
}
function coRegleFx(_pc, _pd) { var _pe; if (_pd.coul) _pc.properties[_pd.coul[0]].setColorValue(255, _pd.coul[1], _pd.coul[2], _pd.coul[3], false); for (_pe = 0; _pe < _pd.v.length; _pe++) _pc.properties[_pd.v[_pe][0]].setValue(_pd.v[_pe][1], false); }
function coStyle(_pf) {
var _pg = null, _ph = null;
try {
var _pi = app.project.activeSequence, _pj, _pk, _pl, _pm; if (!_pi || _pi.sequenceID !== _pf.id) return "ERR:La séquence a changé.";
_pj = Number(_pi.timebase); var _pn = coTrouveStyle(_pi), _po = _pn ? _pn.c : null, _pp = _pf.fx || [], _pq = _pn ? _pn.p : -1, _pr = 0, _ps = Number(_pf.fin), _pt = [], _pu, _pv;
if (_po) {
var _pw = 1e9, _px = false;
for (_pk = 0; _pk < _pp.length; _pk++) { _pv = coTrouveFx(_po, _pp[_pk]); if (_pv) { if (_pv.i > _pw) _px = true; _pw = _pv.i; } }
for (_pk = 0; _pk < _pp.length; _pk++) if (_pp[_pk].on && !coTrouveFx(_po, _pp[_pk])) { if (_pp[_pk].avant) _px = true; for (_pl = _pk + 1; _pl < _pp.length; _pl++) if (coTrouveFx(_po, _pp[_pl])) _px = true; }
if (_px) { _ph = { d: Number(_po.start.ticks), f: Number(_po.end.ticks) }; if (_pi.videoTracks[_pq].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_po || _ph) {
var _py = rtModele(_pi), _pz = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _q0 = -1;
if (!_py) return "ERR:Calque modèle absent."; if (!_pz[0] || !_pz[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_ps > 0)) return "ERR:La séquence est vide.";
if (_ph) { _pr = _ph.d; _ps = _ph.f; _po.remove(false, false); }
else {
for (_pm = 0; _pm < _pi.videoTracks.numTracks; _pm++) if (_pi.videoTracks[_pm].clips.numItems) _q0 = _pm;
for (_pm = _q0 + 1; _pm < _pi.videoTracks.numTracks && _pq < 0; _pm++) if (!_pi.videoTracks[_pm].isLocked() && !_pi.videoTracks[_pm].isMuted()) _pq = _pm;
if (_pq < 0) { var _q1 = _pi.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _q1, 0); if (_pi.videoTracks.numTracks <= _q1) return "ERR:Ajoute une piste vidéo en haut."; _pq = _q1; }
}
_py.setInPoint(0, 4); _py.setOutPoint((_ps - _pr) / RT_TICKS, 4); _pi.videoTracks[_pq].overwriteClip(_py, rtT(_pr)); _po = null;
for (_pk = 0; _pk < _pi.videoTracks[_pq].clips.numItems; _pk++) if (Math.abs(Number(_pi.videoTracks[_pq].clips[_pk].start.ticks) - _pr) < _pj / 2) _po = _pi.videoTracks[_pq].clips[_pk];
if (!_po) return "ERR:Calque non posé."; _pg = _po;
if (Math.abs(Number(_po.end.ticks) - _ps) > _pj / 2) _po.end = rtT(_ps);
_po.name = CO_NOM;
for (_pk = 0; _pk < _pp.length; _pk++) if (_pp[_pk].avant && _pp[_pk].on) { _pu = coEffet(_pp[_pk].noms); if (_pu) coPoseFx(_po, _pq, _pu); }
if (!coPoseFx(_po, _pq, _pz[0]) || !coPoseFx(_po, _pq, _pz[1])) { _po.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _q2 = null, _q3 = null; for (_pl = 0; _pl < _po.components.numItems; _pl++) { if (_po.components[_pl].matchName === CO_CDL) _q2 = _po.components[_pl]; if (_po.components[_pl].matchName === CO_LUM) _q3 = _po.components[_pl]; }
if (!_q2 || !_q3) { if (_pg) _pg.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_pk = 0; _pk < _pf.cdl.length; _pk++) _q2.properties[_pk].setValue(_pf.cdl[_pk], false);
for (_pk = 0; _pk < _pf.lum.length; _pk++) _q3.properties[_pf.lum[_pk][0]].setValue(_pf.lum[_pk][1], false);
for (_pk = 0; _pk < _pp.length; _pk++) {
_pv = coTrouveFx(_po, _pp[_pk]); if (!_pv && !_pp[_pk].on) continue;
if (!_pv) { _pu = coEffet(_pp[_pk].noms); _pl = _pu ? coPoseFx(_po, _pq, _pu) : null; if (!_pl) { _pt.push(_pp[_pk].k); continue; } } else _pl = _pv.k;
coRegleFx(_pl, _pp[_pk]);
}
_po.components[0].properties[0].setValue(_pf.force, true); _po.name = _pf.nom; if (rtOff(_po)) _po.disabled = false;
return "OK:" + Math.round(Number(_po.end.ticks) / _pj) + "/" + Math.round(Number(_pf.fin) / _pj) + "/" + _pt.join(",");
} catch (_q4) { try { if (_pg) _pg.remove(false, false); } catch (_q5) {} return "ERR:" + _q4.toString() + " (ligne " + _q4.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_q6) {
var _q7 = app.project.rootItem, _q8 = null, _q9, _qa = new File(_q6).fsName; for (_q9 = 0; _q9 < _q7.children.numItems; _q9++) if (_q7.children[_q9].name === "RED SFX" && _q7.children[_q9].type === 2) _q8 = _q7.children[_q9];
if (!_q8) _q8 = _q7.createBin("RED SFX");
function _qb() { for (var _qd = _q8.children.numItems - 1; _qd >= 0; _qd--) try { if (new File(_q8.children[_qd].getMediaPath()).fsName === _qa) return _q8.children[_qd]; } catch (_qe) {} return null; }
var _qc = _qb(); if (_qc) return _qc; if (!new File(_q6).exists) return null; app.project.importFiles([_qa], true, _q8, false); return _qb();
}
function sfxTrouve(_qf, _qg, _qh) { if (_qg >= _qf.audioTracks.numTracks) return null; var _qi = _qf.audioTracks[_qg].clips; for (var _qj = 0; _qj < _qi.numItems; _qj++) if (String(_qi[_qj].start.ticks) === String(_qh) && _qi[_qj].name.indexOf(SFX_NOM) === 0) return _qi[_qj]; return null; }
function sfxPose(_qk) {
var _ql = null;
try {
var _qm = app.project.activeSequence, _qn, _qo; if (!_qm) return "ERR:Ouvre une séquence d'abord."; if (_qk.seq && _qk.seq !== _qm.sequenceID) return "ERR:La séquence a changé.";
var _qp = sfxItem(_qk.f); if (!_qp) return "ERR:Son introuvable : " + _qk.nom;
var _qq = Number(_qm.timebase), _qr = RT_TICKS, _qs = Number(_qk.cible), _qt = _qs - _qk.pic / _qk.v * _qr, _qu = 0; if (_qt < 0) { _qu = -_qt / _qr * _qk.v; _qt = 0; }
_qt = Math.round(_qt / _qq) * _qq; var _qv = _qt + (_qk.fin - _qu) / _qk.v * _qr, _qw = _qq * 4, _qx = _qt + (_qk.duree - _qu) * _qr; if (_qv - _qt < _qq * 2) return "ERR:Son trop court à cet endroit.";
var _qy = _qk.ancien ? sfxTrouve(_qm, _qk.ancien.piste, _qk.ancien.start) : null, _qz = _qy ? _qk.ancien.piste : -1; if (_qy) _qy.remove(false, false);
function _r0(_ra) { var _rb = _qm.audioTracks[_ra]; try { if (_rb.isLocked() || _rb.isMuted()) return false; } catch (_rd) {} for (var _rc = 0; _rc < _rb.clips.numItems; _rc++) if (Number(_rb.clips[_rc].start.ticks) < Math.max(_qv, _qx) + _qw && Number(_rb.clips[_rc].end.ticks) > _qt - _qw) return false; return true; }
var _r1 = _qz >= 0 && _r0(_qz) ? _qz : -1; for (_qo = 1; _qo < _qm.audioTracks.numTracks && _r1 < 0; _qo++) if (_r0(_qo)) _r1 = _qo;
app.enableQE(); if (_r1 < 0) { var _r2 = _qm.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _r2); if (_qm.audioTracks.numTracks <= _r2) return "ERR:Ajoute une piste audio libre."; _r1 = _r2; }
_qp.setInPoint(_qu, 4); _qp.setOutPoint(_qk.duree, 4); var _r3 = _qm.audioTracks[_r1]; _r3.overwriteClip(_qp, rtT(_qt));
for (_qn = 0; _qn < _r3.clips.numItems; _qn++) if (Math.abs(Number(_r3.clips[_qn].start.ticks) - _qt) < _qq / 2) _ql = _r3.clips[_qn]; if (!_ql) return "ERR:Son non posé.";
_ql.name = SFX_NOM + _qk.nom; var _r4 = 1;
if (Math.abs(_qk.v - 1) > 0.004) {
var _r5 = qe.project.getActiveSequence().getAudioTrackAt(_r1), _r6 = null; for (_qn = 0; _qn < _r5.numItems; _qn++) { var _r7 = _r5.getItemAt(_qn); if (_r7 && _r7.type === "Clip" && String(_r7.start.ticks) === String(_ql.start.ticks)) _r6 = _r7; }
if (_r6) _r6.setSpeed(_qk.v, "", false, _qk.ton === true, false);
_r4 = Number(_ql.getSpeed()) || 1; if (Math.abs(_r4 - 1) < 0.004 && _r6) _r4 = _qk.v;
}
_ql.end = rtT(Number(_ql.start.ticks) + Math.max(_qq, Math.round((_qk.fin - _qu) / _r4 * _qr / _qq) * _qq));
var _r8 = _qs - (Number(_ql.start.ticks) + (_qk.pic - _qu) / _r4 * _qr); if (!_qu && Math.abs(_r8) > _qq / 2 && Math.abs(_r8) < _qw) { var _r9 = new Time(); _r9.ticks = String(Math.round(_r8 / _qq) * _qq); _ql.move(_r9); }
_ql.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _qk.db) - 15) / 20), true);
return "OK:" + _r1 + "/" + _ql.start.ticks + "/" + Math.round((Number(_ql.start.ticks) + (_qk.pic - _qu) / _r4 * _qr - _qs) / _qr * 1000) + "/" + Math.round(_r4 * 100);
} catch (_re) { try { if (_ql) _ql.remove(false, false); } catch (_rf) {} return "ERR:" + _re.toString() + " (ligne " + _re.line + ")"; }
}
function sfxEnleve(_rg) {
try {
var _rh = app.project.activeSequence, _ri = 0, _rj, _rk, _rl; if (!_rh) return "ERR:Ouvre une séquence d'abord.";
if (_rg) { for (_rj = 0; _rj < _rg.length; _rj++) { _rl = sfxTrouve(_rh, _rg[_rj][0], _rg[_rj][1]); if (_rl) { _rl.remove(false, false); _ri++; } } return "OK:" + _ri; }
var _rm = Number(_rh.getPlayerPosition().ticks); for (_rk = _rh.audioTracks.numTracks - 1; _rk >= 0 && !_ri; _rk--) for (_rj = 0; _rj < _rh.audioTracks[_rk].clips.numItems; _rj++) { _rl = _rh.audioTracks[_rk].clips[_rj]; if (_rl.name.indexOf(SFX_NOM) === 0 && Number(_rl.start.ticks) <= _rm && Number(_rl.end.ticks) > _rm) { _rl.remove(false, false); _ri++; break; } }
return "OK:" + _ri;
} catch (_rn) { return "ERR:" + _rn.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_ro) { return _ro.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_rp, _rq) {
for (var _rr = _rp.videoTracks.numTracks - 1; _rr >= 0; _rr--) { var _rs = _rp.videoTracks[_rr]; if (_rs.isMuted()) continue; for (var _rt = 0; _rt < _rs.clips.numItems; _rt++) { var _ru = _rs.clips[_rt]; if (Number(_ru.start.ticks) <= _rq && Number(_ru.end.ticks) > _rq && !lumEst(_ru) && coFilme(_ru)) return { c: _ru, p: _rr }; } }
return null;
}
function lumFiche(_rv, _rw, _rx) { return { p: _rx, s: String(_rw.start.ticks), e: String(_rw.end.ticks), nom: _rw.name }; }
function lumPlan(_ry) {
try {
var _rz = app.project.activeSequence; if (!_rz) return rtJson({ err: "Ouvre une séquence d'abord." });
var _s0 = Number(_rz.getPlayerPosition().ticks), _s1 = [], _s2, _s3, _s4, _s5 = null, _s6 = 0, _s7;
for (_s2 = 0; _s2 < _rz.videoTracks.numTracks; _s2++) for (_s3 = 0; _s3 < _rz.videoTracks[_s2].clips.numItems; _s3++) { _s4 = _rz.videoTracks[_s2].clips[_s3]; if (!_s4.isSelected()) continue; if (lumEst(_s4)) { _s6++; _s5 = { piste: _s2, start: String(_s4.start.ticks), nom: _s4.name }; } else if (_ry && coFilme(_s4)) _s1.push(lumFiche(_rz, _s4, _s2)); }
if (!_ry) { _s7 = lumDansPlan(_rz, _s0); if (_s7) _s1.push(lumFiche(_rz, _s7.c, _s7.p)); }
var _s8 = ""; try { _s8 = new File(app.project.path).parent.fsName; } catch (_s9) {}
return rtJson({ id: _rz.sequenceID, w: Number(_rz.frameSizeHorizontal), h: Number(_rz.frameSizeVertical), im: Number(_rz.timebase), fps: RT_TICKS / Number(_rz.timebase), pos: String(_s0), dossier: _s8, lum: _s6 === 1 ? _s5 : null, plans: _s1 });
} catch (_sa) { return rtJson({ err: _sa.toString() + " (ligne " + _sa.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_sb, _sc) {
var _sd = app.project.activeSequence; if (rtSuite(_sd, Number(_sd.getPlayerPosition().ticks), 1, [_sb], "jpg", !_sc)) return;
if (lumJpg) { try {
var _se = new File(_sb).fsName, _sf = new File(_se + ".jpg"), _sg, _sh = new File(_se), _si = qe.project.getActiveSequence(); if (_sf.exists) _sf.remove(); _si.exportFrameJPEG(_si.CTI.timecode, _se);
for (_sg = 0; _sg < 8; _sg++) { if (_sf.exists && _sf.length > 0) return; if (_sh.exists && _sh.length > 0 && _sh.rename(_sf.name)) return; $.sleep(40); }
} catch (_sj) {} lumJpg = false; }
rtPhotoPng(_sb);
}
function lumPhotos(_sk, _sl, _sm, _sn, _so) {
var _sp = app.project.activeSequence, _sq = [], _sr = "OK", _ss, _st = null, _su, _sv, _sw;
try {
if (!_sp || _sp.sequenceID !== _sk) return "ERR:La séquence a changé."; var _sx = coPlan(_sl, _sm); if (!_sx) return "ERR:Le plan a bougé, recommence.";
var _sy = Number(_sp.timebase), _sz = Number(_sx.start.ticks), _t0 = _sz + _sn[0] * _sy, _t1 = _sz + (_sn[_sn.length - 1] + 1) * _sy; _st = _sp.getPlayerPosition().ticks;
for (_su = _sl + 1; _su < _sp.videoTracks.numTracks; _su++) for (_sv = 0; _sv < _sp.videoTracks[_su].clips.numItems; _sv++) { _ss = _sp.videoTracks[_su].clips[_sv]; if (Number(_ss.start.ticks) < _t1 && Number(_ss.end.ticks) > _t0 && !rtOff(_ss) && !coEstBase(_ss)) { _ss.disabled = true; _sq.push(_ss); } }
app.enableQE(); var _t2 = _sn[_sn.length - 1] - _sn[0] + 1, _t3 = []; for (_sv = 0; _sv < _t2; _sv++) _t3.push(null); for (_sv = 0; _sv < _sn.length; _sv++) _t3[_sn[_sv] - _sn[0]] = _so + _sn[_sv];
if (_t2 > 3 * _sn.length || !rtSuite(_sp, _t0, _t2, _t3, "jpg", true)) for (_sv = 0; _sv < _sn.length; _sv++) { _sp.setPlayerPosition(String(_sz + _sn[_sv] * _sy)); lumPhoto(_so + _sn[_sv]); }
} catch (_t4) { _sr = "ERR:" + _t4.toString(); }
for (_sw = 0; _sw < _sq.length; _sw++) try { _sq[_sw].disabled = false; } catch (_t5) {}
if (_st !== null) try { _sp.setPlayerPosition(String(_st)); } catch (_t6) {}
return _sr;
}
function lumItem(_t7) {
var _t8 = app.project.rootItem, _t9 = null, _ta, _tb = new File(_t7).fsName; for (_ta = 0; _ta < _t8.children.numItems; _ta++) if (_t8.children[_ta].name === "RED LUMIÈRES" && _t8.children[_ta].type === 2) _t9 = _t8.children[_ta];
if (!_t9) _t9 = _t8.createBin("RED LUMIÈRES");
function _tc() { for (var _te = _t9.children.numItems - 1; _te >= 0; _te--) try { if (new File(_t9.children[_te].getMediaPath()).fsName === _tb) return _t9.children[_te]; } catch (_tf) {} return null; }
var _td = _tc(); if (_td) return _td; if (!new File(_t7).exists) return null; app.project.importFiles([_tb], true, _t9, false); return _tc();
}
function lumTrouve(_tg, _th) { if (!_th || _th.piste >= _tg.videoTracks.numTracks) return null; var _ti = _tg.videoTracks[_th.piste].clips; for (var _tj = 0; _tj < _ti.numItems; _tj++) if (String(_ti[_tj].start.ticks) === String(_th.start) && lumEst(_ti[_tj])) return _ti[_tj]; return null; }
function lumPose(_tk) {
var _tl = null;
try {
var _tm = app.project.activeSequence, _tn, _to, _tp; if (!_tm || _tm.sequenceID !== _tk.id) return "ERR:La séquence a changé."; var _tq = coPlan(_tk.p, _tk.s); if (!_tq) return "ERR:Le plan a bougé, recommence.";
var _tr = _tk.suite ? poItem(_tk.f, true, RT_TICKS / Number(_tm.timebase)) : lumItem(_tk.f); if (!_tr) return "ERR:Image de lumière introuvable.";
var _ts = Number(_tm.timebase), _tt = Number(_tq.start.ticks), _tu = Number(_tq.end.ticks), _tv = lumTrouve(_tm, _tk.ancien), _tw = _tv ? _tk.ancien.piste : -1; if (_tv) _tv.remove(false, false);
_tr.setInPoint(0, 4); _tr.setOutPoint((_tu - _tt - _ts / 4) / RT_TICKS, 4); var _tx = _tu;
function _ty(_u7) { var _u8 = _tm.videoTracks[_u7]; if (_u8.isLocked() || _u8.isMuted()) return false; for (var _u9 = 0; _u9 < _u8.clips.numItems; _u9++) if (Number(_u8.clips[_u9].start.ticks) < Math.max(_tu, _tx) - _ts / 2 && Number(_u8.clips[_u9].end.ticks) > _tt + _ts / 2) return false; return true; }
var _tz = _tw > _tk.p && _ty(_tw) ? _tw : -1; for (_to = _tk.p + 1; _to < _tm.videoTracks.numTracks && _tz < 0; _to++) if (_ty(_to)) _tz = _to;
if (_tz < 0) { app.enableQE(); var _u0 = _tm.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _u0, 0); if (_tm.videoTracks.numTracks <= _u0) return "ERR:Ajoute une piste vidéo libre au-dessus."; _tz = _u0; }
var _u1 = _tm.videoTracks[_tz]; _u1.overwriteClip(_tr, rtT(_tt)); for (_tp = 0; _tp < _u1.clips.numItems; _tp++) if (Math.abs(Number(_u1.clips[_tp].start.ticks) - _tt) < _ts / 2) _tl = _u1.clips[_tp]; if (!_tl) return "ERR:Lumière non posée.";
_tl.end = rtT(_tu); if (Math.abs(Number(_tl.end.ticks) - _tu) > _ts) { _tl.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_tl.name = LUM_NOM + _tk.nom; var _u2 = _tl.components[0], _u3 = _tl.components[1], _u4 = Number(_tl.inPoint.ticks);
_u2.properties[1].setValue(22, false); _u3.properties[1].setValue(_tk.ech, false); _u3.properties[4].setValue(_tk.rot, false);
function _u5(_ua, _ub, _uc) { if (_ub.length === 1) { _ua.setValue(_uc(_ub[0]), false); return; } _ua.setTimeVarying(true); for (var _ud = 0; _ud < _ub.length; _ud++) { var _ue = new Time(); _ue.ticks = String(Math.round(_u4 + _ub[_ud][0] * _ts)); _ua.addKey(_ue); _ua.setValueAtKey(_ue, _uc(_ub[_ud]), _ud === _ub.length - 1); } }
_u5(_u2.properties[0], _tk.V, function (_uf) { return _uf[1]; }); _u5(_u3.properties[0], _tk.P, function (_ug) { return [_ug[1], _ug[2]]; });
try { var _u6 = _tm.getSelection(); for (_tn = 0; _u6 && _tn < _u6.length; _tn++) _u6[_tn].setSelected(false, false); _tl.setSelected(false, true); } catch (_uh) {}
return "OK:" + _tz + "/" + _tl.start.ticks;
} catch (_ui) { try { if (_tl) _tl.remove(false, false); } catch (_uj) {} return "ERR:" + _ui.toString() + " (ligne " + _ui.line + ")"; }
}
function lumEnleve() {
try {
var _uk = app.project.activeSequence, _ul = 0, _um, _un, _uo; if (!_uk) return "ERR:Ouvre une séquence d'abord."; var _up = Number(_uk.getPlayerPosition().ticks);
for (_um = _uk.videoTracks.numTracks - 1; _um >= 0; _um--) for (_un = _uk.videoTracks[_um].clips.numItems - 1; _un >= 0; _un--) { _uo = _uk.videoTracks[_um].clips[_un]; if (lumEst(_uo) && _uo.isSelected()) { _uo.remove(false, false); _ul++; } }
for (_um = _uk.videoTracks.numTracks - 1; _um >= 0 && !_ul; _um--) for (_un = 0; _un < _uk.videoTracks[_um].clips.numItems; _un++) { _uo = _uk.videoTracks[_um].clips[_un]; if (lumEst(_uo) && Number(_uo.start.ticks) <= _up && Number(_uo.end.ticks) > _up) { _uo.remove(false, false); _ul++; break; } }
return "OK:" + _ul;
} catch (_uq) { return "ERR:" + _uq.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_ur) { return _ur.name.indexOf(D3_NOM) === 0 || _ur.name.indexOf(D3_FOND) === 0; }
function d3Sous(_us) {
var _ut = Number(_us.getPlayerPosition().ticks), _uu, _uv, _uw, _ux, _uy = null, _uz = null;
for (_ux = 0; _ux < 2 && !_uy; _ux++) for (_uu = _us.videoTracks.numTracks - 1; _uu >= 0 && !_uy; _uu--) for (_uv = 0; _uv < _us.videoTracks[_uu].clips.numItems; _uv++) { _uw = _us.videoTracks[_uu].clips[_uv]; if (_uw.name.indexOf(D3_NOM) === 0 && (_ux ? Number(_uw.start.ticks) <= _ut && Number(_uw.end.ticks) > _ut : _uw.isSelected())) { _uy = { c: _uw, p: _uu }; break; } }
for (_uu = _us.videoTracks.numTracks - 1, _ux = null; _uu >= 0 && !_ux; _uu--) for (_uv = 0; _uv < _us.videoTracks[_uu].clips.numItems; _uv++) { _uw = _us.videoTracks[_uu].clips[_uv]; if (_uw.name.indexOf(D3_FOND) === 0 && _uw.isSelected()) { _ux = _uw; break; } }
if (_ux && !(_uy && _uy.c.isSelected())) for (_uu = 0; _uu < _us.videoTracks.numTracks; _uu++) for (_uv = 0; _uv < _us.videoTracks[_uu].clips.numItems; _uv++) { _uw = _us.videoTracks[_uu].clips[_uv]; if (_uw.name.indexOf(D3_NOM) === 0 && String(_uw.start.ticks) === String(_ux.start.ticks)) _uy = { c: _uw, p: _uu }; }
if (!_uy) return null;
var _v0 = [_uy.c], _v1 = /\((\d+)\/(\d+)\)$/.exec(_uy.c.name), _v2 = true, _v3 = _us.videoTracks[_uy.p].clips, _v4;
while (_v1 && _v2) { _v2 = false; for (_uv = 0; _uv < _v3.numItems; _uv++) { _uw = _v3[_uv]; _v4 = /\((\d+)\/(\d+)\)$/.exec(_uw.name); if (!_v4 || _v4[2] !== _v1[2] || _uw.name.indexOf(D3_NOM) !== 0) continue; if (String(_uw.end.ticks) === String(_v0[0].start.ticks) && Number(_v4[1]) === Number(/\((\d+)\//.exec(_v0[0].name)[1]) - 1) { _v0.unshift(_uw); _v2 = true; } else if (String(_uw.start.ticks) === String(_v0[_v0.length - 1].end.ticks) && Number(_v4[1]) === Number(/\((\d+)\//.exec(_v0[_v0.length - 1].name)[1]) + 1) { _v0.push(_uw); _v2 = true; } } }
for (_uu = _uy.p - 1; _uu >= 0 && !_uz; _uu--) for (_uv = 0; _uv < _us.videoTracks[_uu].clips.numItems; _uv++) { _uw = _us.videoTracks[_uu].clips[_uv]; if (_uw.name.indexOf(D3_FOND) === 0 && String(_uw.start.ticks) === String(_v0[0].start.ticks)) { _uz = { c: _uw, p: _uu }; break; } }
return { o: { c: _v0[0], p: _uy.p }, f: _uz, S: _v0 };
}
function d3Info() {
try {
var _v5 = app.project.activeSequence; if (!_v5) return rtJson({ err: "Ouvre une séquence d'abord." }); var _v6 = "", _v7 = d3Sous(_v5); try { _v6 = new File(app.project.path).parent.fsName; } catch (_v8) {}
return rtJson({ id: _v5.sequenceID, w: Number(_v5.frameSizeHorizontal), h: Number(_v5.frameSizeVertical), fps: RT_TICKS / Number(_v5.timebase), dossier: _v6, sur: _v7 ? _v7.o.c.name : "", modele: !!rtModele(_v5) });
} catch (_v9) { return rtJson({ err: _v9.toString() + " (ligne " + _v9.line + ")" }); }
}
function d3Suit(_va) {
try {
var _vb = app.project.activeSequence, _vc, _vd = null, _ve, _vf; if (!_vb) return "NON"; try { _vc = _vb.getSelection(); if (_vc && _vc.length) _vd = _vc[0]; } catch (_vg) {}
_ve = _vb.sequenceID + "|" + _vb.getPlayerPosition().ticks + "|" + (_vd ? _vd.nodeId + "|" + _vd.start.ticks + "|" + _vc.length : ""); if (_ve === _va) return "=";
_vf = d3Sous(_vb); return rtJson({ cle: _ve, seq: _vb.sequenceID, pos: _vb.getPlayerPosition().seconds, im: Number(_vb.timebase) / RT_TICKS, sur: _vf ? { id: String(_vf.S[0].nodeId), nom: _vf.S[0].name, t0: _vf.S[0].start.seconds, choisi: !!(_vd && d3Est(_vd)) } : null });
} catch (_vh) { return "NON"; }
}
function d3Audio(_vi, _vj) {
try {
var _vk = app.project.activeSequence, _vl = [], _vm = {}, _vn, _vo, _vp, _vq, _vr, _vs; for (_vn = 0; _vn < _vk.audioTracks.numTracks; _vn++) { if (_vk.audioTracks[_vn].isMuted()) continue;
for (_vo = 0; _vo < _vk.audioTracks[_vn].clips.numItems; _vo++) { _vp = _vk.audioTracks[_vn].clips[_vo]; if (_vp.start.seconds >= _vj || _vp.end.seconds <= _vi || rtOff(_vp)) continue; _vq = ""; try { _vq = String(_vp.projectItem.getMediaPath()); } catch (_vt) {} if (!_vq) continue; _vr = _vq + "|" + _vp.start.ticks; if (_vm[_vr]) continue; _vm[_vr] = 1; _vs = 1; try { _vs = Number(_vp.getSpeed()) || 1; } catch (_vu) {} _vl.push({ f: _vq, a: _vp.start.seconds, b: _vp.end.seconds, e: _vp.inPoint.seconds, v: _vs }); } }
return rtJson({ L: _vl });
} catch (_vv) { return "ERR:" + _vv.toString(); }
}
function d3Retire(_vw) { for (var _vx = _vw.S.length - 1; _vx >= 0; _vx--) _vw.S[_vx].remove(false, false); if (_vw.f) _vw.f.c.remove(false, false); }
function d3Item(_vy) {
var _vz = app.project.rootItem, _w0 = null, _w1, _w2 = new File(_vy).fsName; for (_w1 = 0; _w1 < _vz.children.numItems; _w1++) if (_vz.children[_w1].name === "RED 3D" && _vz.children[_w1].type === 2) _w0 = _vz.children[_w1];
if (!_w0) _w0 = _vz.createBin("RED 3D");
function _w3() { for (var _w5 = _w0.children.numItems - 1; _w5 >= 0; _w5--) try { if (new File(_w0.children[_w5].getMediaPath()).fsName === _w2) return _w0.children[_w5]; } catch (_w6) {} return null; }
var _w4 = _w3(); if (_w4) return _w4; if (!new File(_vy).exists) return null; app.project.importFiles([_w2], true, _w0, false); return _w3();
}
function d3Vue(_w7) {
var _w8 = app.project.activeSequence, _w9 = null, _wa = "OK"; if (!_w8) return "ERR:Ouvre une séquence d'abord.";
try {
var _wb = Number(_w8.timebase), _wc = Number(_w8.getPlayerPosition().ticks), _wd, _we, _wf, _wg = [], _wh, _wi, _wj, _wk;
for (_wd = 0; _wd < _w8.videoTracks.numTracks; _wd++) for (_we = 0; _we < _w8.videoTracks[_wd].clips.numItems; _we++) { _wf = _w8.videoTracks[_wd].clips[_we]; if (d3Est(_wf) && !rtOff(_wf)) _wg.push([Number(_wf.start.ticks), Number(_wf.end.ticks)]); }
function _wl(_wm) { for (var _wn = 0; _wn < _wg.length; _wn++) if (_wg[_wn][0] <= _wm && _wg[_wn][1] > _wm) return _wg[_wn]; return null; }
for (_wi = 0; _wi < 2; _wi++) { _wh = _wc; _wj = 0; while ((_wk = _wl(_wh)) && _wj++ < 200) _wh = _wi ? _wk[1] : _wk[0] - _wb; if (_wh >= 0 && _wh < Number(_w8.end) && !_wl(_wh)) break; _wh = _wc; }
app.enableQE(); if (_wh !== _wc) { _w9 = _w8.getPlayerPosition().ticks; _w8.setPlayerPosition(String(_wh)); }
lumPhoto(_w7);
} catch (_wo) { _wa = "ERR:" + _wo.toString(); }
if (_w9 !== null) _w8.setPlayerPosition(_w9);
return _wa;
}
function d3Pistes(_wp, _wq, _wr, _ws) {
var _wt = Number(_wp.timebase), _wu = -1, _wv = [], _ww, _wx, _wy;
for (_ww = 0; _ww < _wp.videoTracks.numTracks; _ww++) for (_wx = 0; _wx < _wp.videoTracks[_ww].clips.numItems; _wx++) { _wy = _wp.videoTracks[_ww].clips[_wx]; if (Number(_wy.start.ticks) < _wr - _wt / 2 && Number(_wy.end.ticks) > _wq + _wt / 2) _wu = _ww; }
for (_ww = _wu + 1; _ww < _wp.videoTracks.numTracks && _wv.length < _ws; _ww++) if (!_wp.videoTracks[_ww].isLocked() && !_wp.videoTracks[_ww].isMuted()) _wv.push(_ww);
while (_wv.length < _ws) { app.enableQE(); var _wz = _wp.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _wz, 0); if (_wp.videoTracks.numTracks <= _wz) return null; _wv.push(_wz); }
return _wv;
}
function d3Scene(_x0) {
var _x1 = null, _x2;
try {
var _x3 = app.project.activeSequence, _x4, _x5; if (!_x3 || _x3.sequenceID !== _x0.id) return "ERR:La séquence a changé."; var _x6 = d3Item(_x0.fo); if (!_x6) return "ERR:Fichier de la scène introuvable.";
var _x7 = Number(_x3.timebase), _x8 = Math.round(Number(_x3.getPlayerPosition().ticks) / _x7) - _x0.avance, _x9 = _x8 * _x7, _xa, _xb, _xc, _xd, _xe;
if (_x0.remplace) { _x5 = d3Sous(_x3); if (!_x5) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _x9 = Number(_x5.o.c.start.ticks); }
else if (_x8 < 0) return "ERR:Il manque " + (-_x8) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_x5) d3Retire(_x5);
_xa = _x9 + _x0.n * _x7; _xb = d3Pistes(_x3, _x9, _xa, 1); if (!_xb) return "ERR:Ajoute une piste vidéo libre au-dessus."; _xc = _x3.videoTracks[_xb[0]];
_x6.setInPoint(0, 4); _x6.setOutPoint((_x0.n * _x7 - _x7 / 4) / RT_TICKS, 4); _xc.overwriteClip(_x6, rtT(_x9)); for (_x2 = 0; _x2 < _xc.clips.numItems; _x2++) if (Math.abs(Number(_xc.clips[_x2].start.ticks) - _x9) < _x7 / 2) _x1 = _xc.clips[_x2];
if (!_x1) return "ERR:Scène non posée."; _x1.end = rtT(_xa); if (Math.abs(Number(_x1.end.ticks) - _xa) > _x7) throw new Error("Longueur refusée par Premiere."); _x1.name = D3_NOM + _x0.nom;
if (_x0.fondu > 0) { _xd = _x1.components[0].properties[0]; _xd.setTimeVarying(true); for (_x2 = 0; _x2 < 2; _x2++) { _xe = new Time(); _xe.ticks = String(Math.round(Number(_x1.inPoint.ticks) + (_x2 ? _x0.n - 1 : Math.max(0, _x0.n - 1 - _x0.fondu)) * _x7)); _xd.addKey(_xe); _xd.setValueAtKey(_xe, _x2 ? 0 : 100, false); } }
try { var _xf = _x3.getSelection(); for (_x4 = 0; _xf && _x4 < _xf.length; _x4++) _xf[_x4].setSelected(false, false); } catch (_xg) {} _x1.components[1].properties[1].setValue(_x0.ech, true);
return "OK:" + _xb[0];
} catch (_xh) { if (_x1) try { _x1.remove(false, false); } catch (_xi) {} return "ERR:" + _xh.toString() + " (ligne " + _xh.line + ")"; }
}
function d3Pose(_xj) {
var _xk = [];
try {
var _xl = app.project.activeSequence, _xm, _xn, _xo; if (!_xl || _xl.sequenceID !== _xj.id) return "ERR:La séquence a changé.";
var _xp, _xq, _xr = _xj.ff ? d3Item(_xj.ff) : (_xj.deco ? rtModele(_xl) : null); for (_xm = 0; _xm < _xj.L.length; _xm++) if (!(_xj.L[_xm].it = d3Item(_xj.L[_xm].fo))) return "ERR:Fichier de l'objet introuvable : " + _xj.L[_xm].nom; if (_xj.ff && !_xr) return "ERR:Fichier du fond introuvable."; if (_xj.deco && !_xr) return "ERR:Calque modèle absent."; if (_xj.deco) rtRepere(_xr);
var _xs = Number(_xl.timebase), _xt = RT_TICKS, _xu = Math.round(Number(_xl.getPlayerPosition().ticks) / _xs) * _xs, _xv = _xj.n, _xw = null, _xx = [], _xy = [];
if (_xj.remplace) { var _xz = d3Sous(_xl); if (!_xz) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _xu = Number(_xz.o.c.start.ticks); try { _xw = _xz.o.c.components[1].properties[0].isTimeVarying() ? null : _xz.o.c.components[1].properties[0].getValue(); } catch (_yk) {} d3Retire(_xz); }
var _y0 = _xu + _xv * _xs;
var _y1 = _xr ? 2 : 1; _xx = d3Pistes(_xl, _xu, _y0, _y1); if (!_xx) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _y2(_yl, _ym, _yn, _yo, _yp, _yq) {
var _yr = _xu + _yp * _xs, _ys; _ys = _yr + _yq * _xs;
_yl.setInPoint(_yo, 4); _yl.setOutPoint(_yo + (_yq * _xs - _xs / 4) / _xt, 4); var _yt = _xl.videoTracks[_ym], _yu = null, _yv; _yt.overwriteClip(_yl, rtT(_yr)); for (_yv = 0; _yv < _yt.clips.numItems; _yv++) if (Math.abs(Number(_yt.clips[_yv].start.ticks) - _yr) < _xs / 2) _yu = _yt.clips[_yv];
if (!_yu) throw new Error("Objet non posé."); _xk.push(_yu); _yu.end = rtT(_ys); if (Math.abs(Number(_yu.end.ticks) - _ys) > _xs) throw new Error("Longueur refusée par Premiere."); _yu.name = _yn; return _yu;
}
function _y3(_yw, _yx, _yy) { var _yz = coEffet(RT_FX[_yy][1]), _z0 = _yz ? coPoseFx(_yw, _yx, _yz) : null; if (!_z0 || _z0.matchName !== RT_FX[_yy][0]) { _xy.push(RT_FX[_yy][1][0]); return null; } return _z0; }
function _y4(_z1) { for (var _z2 = 1; _z2 < _xq.length; _z2++) if (Math.abs(_xq[_z2][_z1] - _xq[0][_z1]) > 1e-3) return true; return false; }
function _y5(_z3, _z4, _z5, _z6) {
var _z7 = Number(_z4.inPoint.ticks), _z8, _z9, _za = false; for (_z8 = 0; _z8 < _z5.length; _z8++) if (_y4(_z5[_z8])) _za = true; if (!_za) { _z3.setValue(_z6(_xq[0]), false); return; }
_z3.setTimeVarying(true); for (_z8 = 0; _z8 < _xq.length; _z8++) { _z9 = new Time(); _z9.ticks = String(Math.round(_z7 + _xq[_z8][0] * _xs)); _z3.addKey(_z9); _z3.setValueAtKey(_z9, _z6(_xq[_z8]), false); }
}
function _y6(_zb, _zc) { if (!_y4(6) && !(_xq[0][6] > 0)) return; var _zd = _y3(_zb, _zc, "teinte"); if (!_zd) return; _zd.properties[0].setColorValue(255, 255, 255, 255, false); _zd.properties[1].setColorValue(255, 255, 255, 255, false); _y5(_zd.properties[2], _zb, [6], function (_ze) { return _ze[6]; }); }
if (_xj.deco) {
var _y7 = _y2(_xr, _xx[0], D3_FOND, RT_REPERE, 0, _xv), _y8;
function _y9(_zf, _zg) { var _zh = Number(_y7.inPoint.ticks), _zi = _xj.deco.K, _zj, _zk; if (_xv < 3) { _zf.setValue(_zg(1), false); return; } _zf.setTimeVarying(true); for (_zj = 0; _zj < _zi.length; _zj++) { if (_zj && _zj < _zi.length - 1 && _zi[_zj - 1] === _zi[_zj] && _zi[_zj + 1] === _zi[_zj]) continue; _zk = new Time(); _zk.ticks = String(Math.round(_zh + _zj * _xs)); _zf.addKey(_zk); _zf.setValueAtKey(_zk, _zg(_zi[_zj]), false); } }
if (_xj.deco.sombre > 0 && (_y8 = _y3(_y7, _xx[0], "niveaux"))) { _y9(_y8.properties[2], function (_zl) { return 16 * _zl * _xj.deco.sombre; }); _y9(_y8.properties[3], function (_zm) { return 255 - 239 * _zm * _xj.deco.sombre; }); }
if (_xj.deco.flou > 0 && (_y8 = _y3(_y7, _xx[0], "flou"))) { _y8.properties[2].setValue(true, false); _y9(_y8.properties[0], function (_zn) { return _zn * _xj.deco.flou; }); }
} else if (_xr) { _xq = _xj.K; var _ya = _y2(_xr, _xx[0], D3_FOND, 0, 0, _xv), _yb = _ya.components[1].properties[1], _yc = Number(_ya.inPoint.ticks), _yd, _ye; _y6(_ya, _xx[0]); if (_xv < 3) _yb.setValue(_xj.echF * 1.04, false); else { _yb.setTimeVarying(true); for (_yd = 0; _yd < 2; _yd++) { _ye = new Time(); _ye.ticks = String(Math.round(_yc + _yd * (_xv - 1) * _xs)); _yb.addKey(_ye); _yb.setValueAtKey(_ye, _xj.echF * (1.04 + _yd * 0.04 * _xv * _xs / _xt), false); } } }
var _yf = _xx[_y1 - 1], _yg, _yh;
for (_xp = 0; _xp < _xj.L.length; _xp++) {
_xq = _xj.L[_xp].K; _yg = _y2(_xj.L[_xp].it, _yf, D3_NOM + _xj.L[_xp].nom, _xj.deb || 0, _xj.L[_xp].d, _xj.L[_xp].n); _yg.components[1].properties[1].setValue(_xj.ech, false); if (_xw) try { _yg.components[1].properties[0].setValue(_xw, false); } catch (_zo) {}
if (_xj.plein) { if (_yh = _y3(_yg, _yf, "teinte")) { _yh.properties[0].setColorValue(255, _xj.plein[0], _xj.plein[1], _xj.plein[2], false); _yh.properties[1].setColorValue(255, _xj.plein[0], _xj.plein[1], _xj.plein[2], false); _yh.properties[2].setValue(100, false); } }
else if (_xj.reflet > 0 && (_yh = _y3(_yg, _yf, "teinte"))) { _yh.properties[0].setColorValue(255, 0, 0, 0, false); _yh.properties[1].setColorValue(255, _xj.coul[0], _xj.coul[1], _xj.coul[2], false); _yh.properties[2].setValue(_xj.reflet, false); }
_y6(_yg, _yf);
if (_y4(7) && (_yh = _y3(_yg, _yf, "flou"))) _y5(_yh.properties[0], _yg, [7], function (_zp) { return _zp[7]; });
if (_xj.ombre > 0 && (_yh = _y3(_yg, _yf, "ombre"))) { _yh.properties[0].setColorValue(255, 0, 0, 0, false); _yh.properties[1].setValue(_xj.ombre * 2.55, false); _yh.properties[2].setValue(180 - (_xj.miroir ? -1 : 1) * (_xj.angle || 0), false); _yh.properties[3].setValue(28, false); _yh.properties[4].setValue(60, false); }
if ((_y4(1) || _y4(2) || _y4(3) || _y4(4) || _y4(8) || Math.abs(_xq[0][8] - 1) > 0.001 || Math.abs(_xq[0][3] - 100) > 0.01 || Math.abs(_xq[0][4]) > 0.01 || _xq[0][1] || _xq[0][2] || _xj.miroir) && (_yh = _y3(_yg, _yf, "transfo"))) {
_yh.properties[0].setValue([0.5, 0.5], false); _yh.properties[2].setValue(false, false); _yh.properties[9].setValue(false, false); _yh.properties[10].setValue(200, false);
_y5(_yh.properties[1], _yg, [1, 2], function (_zq) { return [0.5 + _zq[1], 0.5 + _zq[2]]; }); _y5(_yh.properties[3], _yg, [3], function (_zr) { return Math.max(0.01, _zr[3]); }); _y5(_yh.properties[4], _yg, [3, 8], function (_zs) { var _zt = _zs[3] * _zs[8] * (_xj.miroir ? -1 : 1); return Math.abs(_zt) < 0.01 ? 0.01 : _zt; }); _y5(_yh.properties[7], _yg, [4], function (_zu) { return _zu[4]; });
}
if (_y4(5)) _y5(_yg.components[0].properties[0], _yg, [5], function (_zv) { return _zv[5]; });
}
try { var _yi = _xl.getSelection(); for (_xm = 0; _yi && _xm < _yi.length; _xm++) _yi[_xm].setSelected(false, false); } catch (_zw) {} _yg.components[1].properties[1].setValue(_xj.ech, true);
for (_xm = _xy.length - 1; _xm > 0; _xm--) for (_xn = 0; _xn < _xm; _xn++) if (_xy[_xn] === _xy[_xm]) { _xy.splice(_xm, 1); break; } return "OK:" + _yf + "/" + _xy.join(", ");
} catch (_zx) { for (var _yj = 0; _yj < _xk.length; _yj++) try { _xk[_yj].remove(false, false); } catch (_zy) {} return "ERR:" + _zx.toString() + " (ligne " + _zx.line + ")"; }
}
function d3Enleve() {
try { var _zz = app.project.activeSequence; if (!_zz) return "ERR:Ouvre une séquence d'abord."; var _100 = d3Sous(_zz); if (!_100) return "OK:0"; d3Retire(_100); return "OK:" + _100.S.length; } catch (_101) { return "ERR:" + _101.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_102) { return _102.name.indexOf(PO_NOM) === 0 || _102.name.indexOf(PO_OVE) === 0; }
function poSous(_103) {
var _104 = Number(_103.getPlayerPosition().ticks), _105 = null, _106, _107, _108, _109, _10a, _10b, _10c = true;
for (_106 = 0; _106 < 2 && !_105; _106++) for (_107 = _103.videoTracks.numTracks - 1; _107 >= 0 && !_105; _107--) for (_108 = 0; _108 < _103.videoTracks[_107].clips.numItems; _108++) { _109 = _103.videoTracks[_107].clips[_108]; if (poEst(_109) && (_106 ? Number(_109.start.ticks) <= _104 && Number(_109.end.ticks) > _104 : _109.isSelected())) { _105 = { c: _109, p: _107 }; break; } }
if (!_105) return null; _10b = [_105.c]; _10a = _103.videoTracks[_105.p].clips;
while (_10c) { _10c = false; for (_108 = 0; _108 < _10a.numItems; _108++) { _109 = _10a[_108]; if (_109.name !== _105.c.name || _109.projectItem.nodeId !== _105.c.projectItem.nodeId) continue; if (String(_109.end.ticks) === String(_10b[0].start.ticks)) { _10b.unshift(_109); _10c = true; } else if (String(_109.start.ticks) === String(_10b[_10b.length - 1].end.ticks)) { _10b.push(_109); _10c = true; } } }
return { S: _10b, p: _105.p };
}
function poIci() {
try { var _10d = app.project.activeSequence, _10e = Number(_10d.getPlayerPosition().ticks), _10f = "OK:", _10g, _10h, _10i; for (_10g = 0; _10g < _10d.videoTracks.numTracks; _10g++) for (_10h = 0; _10h < _10d.videoTracks[_10g].clips.numItems; _10h++) { _10i = _10d.videoTracks[_10g].clips[_10h]; if (Number(_10i.start.ticks) <= _10e && Number(_10i.end.ticks) > _10e && !rtOff(_10i)) { if (lumEst(_10i)) _10f += "L"; else if (poEst(_10i)) _10f += "P"; } } return _10f; } catch (_10j) { return "OK:"; }
}
function poInfo() {
try {
var _10k = app.project.activeSequence, _10l, _10m = ""; if (!_10k) return "NON"; _10l = poSous(_10k); if (!_10l) return "RIEN"; try { _10m = new File(_10l.S[0].projectItem.getMediaPath()).name; } catch (_10n) {}
return rtJson({ nom: _10l.S[0].name, f: decodeURIComponent(_10m), s: String(_10l.S[0].start.ticks), e: String(_10l.S[_10l.S.length - 1].end.ticks), op: Number(_10l.S[0].components[0].properties[0].getValue()) });
} catch (_10o) { return "NON"; }
}
function poItem(_10p, _10q, _10r) {
var _10s = app.project.rootItem, _10t = null, _10u, _10v = new File(_10p).fsName, _10w, _10x, _10y = _10q ? "RED PARTICULES" : "RED OVERLAYS"; for (_10u = 0; _10u < _10s.children.numItems; _10u++) if (_10s.children[_10u].name === _10y && _10s.children[_10u].type === 2) _10t = _10s.children[_10u];
if (!_10t) _10t = _10s.createBin(_10y);
function _10z() { for (var _110 = _10t.children.numItems - 1; _110 >= 0; _110--) try { if (new File(_10t.children[_110].getMediaPath()).fsName === _10v) return _10t.children[_110]; } catch (_111) {} return null; }
_10w = _10z(); if (_10w) return _10w; if (!new File(_10p).exists) return null; app.project.importFiles([_10v], true, _10t, !!_10q); _10w = _10z(); if (!_10w) return null;
if (_10q) { _10x = _10w.getFootageInterpretation(); if (Math.abs(_10x.frameRate - _10r) > 0.0005) { _10x.frameRate = _10r; _10w.setFootageInterpretation(_10x); } }
try { _10w.setScaleToFrameSize(); } catch (_112) {}
return _10w;
}
function poPose(_113) {
var _114 = [], _115;
try {
var _116 = app.project.activeSequence, _117, _118, _119, _11a, _11b, _11c, _11d, _11e, _11f, _11g, _11h, _11i; if (!_116 || _116.sequenceID !== _113.id) return "ERR:La séquence a changé."; _118 = Number(_116.timebase);
_11g = poItem(_113.f, _113.suite, RT_TICKS / _118); if (!_11g) return "ERR:Fichier introuvable."; _119 = Number(_113.s); _11a = Number(_113.e);
if (_113.suite) _11c = _113.n; else { try { _11g.clearInPoint(); _11g.clearOutPoint(); } catch (_11k) {} _11c = Math.floor((_11g.getOutPoint().seconds - _11g.getInPoint().seconds) * RT_TICKS / _118 + 0.01); } if (!(_11c > 0)) return "ERR:Durée du fichier illisible.";
if ((_11a - _119) / _118 / _11c > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_113.remplace) { _117 = poSous(_116); if (!_117) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _11d = _117.p; for (_11f = _117.S.length - 1; _11f >= 0; _11f--) _117.S[_11f].remove(false, false); }
else { _11d = d3Pistes(_116, _119, _11a, 1); if (!_11d) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11d = _11d[0]; }
_11e = _116.videoTracks[_11d]; try { var _11j = _116.getSelection(); for (_11f = 0; _11j && _11f < _11j.length; _11f++) _11j[_11f].setSelected(false, false); } catch (_11l) {}
for (_11b = _119; _11b < _11a - _118 / 2; _11b += _11c * _118) {
_11h = Math.min(_11a, _11b + _11c * _118); _11g.setInPoint(0, 4); _11g.setOutPoint((_11h - _11b - _118 / 4) / RT_TICKS, 4); _11e.overwriteClip(_11g, rtT(_11b)); _115 = null; for (_11f = 0; _11f < _11e.clips.numItems; _11f++) if (Math.abs(Number(_11e.clips[_11f].start.ticks) - _11b) < _118 / 2) _115 = _11e.clips[_11f];
if (!_115) throw new Error("Calque non posé."); _114.push(_115); _115.end = rtT(_11h); if (Math.abs(Number(_115.end.ticks) - _11h) > _118) throw new Error("Longueur refusée par Premiere.");
_115.name = (_113.suite ? PO_NOM : PO_OVE) + _113.nom; _115.components[0].properties[1].setValue(_113.fus, false); _115.components[0].properties[0].setValue(_113.op, false); _115.components[1].properties[1].setValue(_113.ech, _11h >= _11a - _118 / 2);
}
return "OK:" + _11d + "/" + _114.length;
} catch (_11m) { for (_11i = 0; _11i < _114.length; _11i++) try { _114[_11i].remove(false, false); } catch (_11n) {} return "ERR:" + _11m.toString() + " (ligne " + _11m.line + ")"; }
}
function poEnleve() { try { var _11o = app.project.activeSequence, _11p, _11q; if (!_11o) return "ERR:Ouvre une séquence d'abord."; _11p = poSous(_11o); if (!_11p) return "OK:0"; for (_11q = _11p.S.length - 1; _11q >= 0; _11q--) _11p.S[_11q].remove(false, false); return "OK:1"; } catch (_11r) { return "ERR:" + _11r.toString(); } }
function mirInfo() {
try {
var _11s = [], _11t = ""; try { _11t = new File(app.project.path).parent.fsName; } catch (_11v) {}
function _11u(_11w) { for (var _11x = 0; _11x < _11w.children.numItems; _11x++) { var _11y = _11w.children[_11x]; if (_11y.type === 2) _11u(_11y); else if (_11y.type === 1) try { var _11z = _11y.getMediaPath(); if (_11z && _11s.length < 5000) _11s.push(String(_11z)); } catch (_120) {} } }
_11u(app.project.rootItem); return rtJson({ dossier: _11t, medias: _11s });
} catch (_121) { return rtJson({ err: _121.toString() }); }
}
function mirImporte(_122) {
try {
var _123 = app.project.rootItem, _124 = null, _125, _126 = {}, _127 = null, _128 = app.project.sequences, _129 = 0; for (_125 = 0; _125 < _128.numSequences; _125++) _126[_128[_125].sequenceID] = 1;
for (_125 = 0; _125 < _123.children.numItems; _125++) if (_123.children[_125].name === "MIROIR" && _123.children[_125].type === 2) _124 = _123.children[_125]; if (!_124) _124 = _123.createBin("MIROIR");
app.project.importFiles([new File(_122).fsName], true, _124, false); _128 = app.project.sequences; for (_125 = 0; _125 < _128.numSequences; _125++) if (!_126[_128[_125].sequenceID]) _127 = _128[_125];
if (!_127) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_127.sequenceID); var _12a = 0, _12b, _12c;
for (_12b = 0; _12b < _127.videoTracks.numTracks; _12b++) for (_12c = 0; _12c < _127.videoTracks[_12b].clips.numItems; _12c++) { _12a++; try { if (_127.videoTracks[_12b].clips[_12c].projectItem.isOffline()) _129++; } catch (_12d) {} }
return "OK:" + _12a + "/" + _129 + "/" + _127.name;
} catch (_12e) { return "ERR:" + _12e.toString() + " (ligne " + _12e.line + ")"; }
}
function macInfos() {
try {
var _12f = app.project.activeSequence, _12g = [], _12h = [], _12i, _12j, _12k, _12l, _12m, _12n, _12o; if (!_12f) return "ERR:Ouvre d'abord une séquence.";
for (_12m = 0; _12m < 2; _12m++) { _12l = _12m ? _12f.audioTracks : _12f.videoTracks; for (_12i = 0; _12i < _12l.numTracks; _12i++) for (_12j = 0; _12j < _12l[_12i].clips.numItems; _12j++) { if (_12g.length >= 1500) break; _12k = _12l[_12i].clips[_12j]; _12g.push([(_12m ? "A" : "V") + (_12i + 1), _12k.name, Math.round(_12k.start.seconds * 1000) / 1000, Math.round(_12k.end.seconds * 1000) / 1000, Math.round(_12k.inPoint.seconds * 1000) / 1000]); } }
try { _12n = _12f.markers.getFirstMarker(); _12o = 0; while (_12n && _12o++ < 300) { _12h.push([Math.round(_12n.start.seconds * 1000) / 1000, _12n.name, _12n.comments]); _12n = _12f.markers.getNextMarker(_12n); } } catch (_12p) {}
return rtJson({ projet: app.project.name, sequence: _12f.name, id: _12f.sequenceID, l: Number(_12f.frameSizeHorizontal), h: Number(_12f.frameSizeVertical), fps: RT_TICKS / Number(_12f.timebase), tete: _12f.getPlayerPosition().seconds, fin: Number(_12f.end) / RT_TICKS, entree: Number(_12f.getInPoint()), sortie: Number(_12f.getOutPoint()), plans: _12g, marqueurs: _12h });
} catch (_12q) { return "ERR:" + _12q.toString() + " (ligne " + _12q.line + ")"; }
}
function macImage(_12r, _12s) {
var _12t = app.project.activeSequence, _12u, _12v = "OK"; if (!_12t) return "ERR:Ouvre d'abord une séquence."; _12u = _12t.getPlayerPosition().ticks;
try { app.enableQE(); if (_12r >= 0) _12t.setPlayerPosition(String(Math.round(_12r * RT_TICKS / Number(_12t.timebase)) * Number(_12t.timebase))); lumPhoto(_12s, true); } catch (_12w) { _12v = "ERR:" + _12w.toString(); }
if (_12r >= 0) _12t.setPlayerPosition(_12u);
return _12v;
}
function macVideo(_12x, _12y, _12z) {
var _130 = app.project.activeSequence, _131 = "ERR:Export impossible.", _132 = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _133, _134, _135, _136 = null, _137, _138, _139, _13a; if (!_130) return "ERR:Ouvre d'abord une séquence.";
_13a = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _133 = [_13a + "/MediaIO", _13a + "/Contents/MediaIO", _13a.replace(/\/[^\/]*$/, "") + "/MediaIO", _13a.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_134 = 0; _134 < _133.length && !_136; _134++) for (_135 = 0; _135 < _132.length && !_136; _135++) { _137 = new File(_133[_134] + "/systempresets/4E49434B_48323634/" + _132[_135]); if (_137.exists) _136 = _137.fsName; }
if (!_136) return "ERR:Préréglage d'export introuvable (" + _13a + ")";
_138 = Number(_130.getInPoint()); _139 = Number(_130.getOutPoint());
try { _130.setInPoint(rtPile(_12x)); _130.setOutPoint(rtPile(_12y)); _137 = new File(_12z); _131 = _130.exportAsMediaDirect(_137.fsName, _136, 1); _131 = _137.exists && _137.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _131; } catch (_13b) { _131 = "ERR:" + _13b.toString(); }
try { _130.setInPoint(rtPile(_138)); _130.setOutPoint(rtPile(_139)); } catch (_13c) {}
return _131;
}
