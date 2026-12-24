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
if (Number(_fa.start.ticks) <= _f5 + _f4 / 2 && Number(_fa.end.ticks) > _f5 + _f4 / 2) { if (_f2) { if (_f5 - Number(_fa.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_f3, Number(_fa.start.ticks), _f5, _f4)) { _fa.remove(false, false); _f6++; } } else if (!_f7 || Number(_fa.start.ticks) > Number(_f7.start.ticks)) _f7 = _fa; }
}
if (_f7) { _f7.remove(false, false); _f6 = 1; }
return "OK:" + _f6;
} catch (_fb) { return "ERR:" + _fb.toString(); }
}
function rtSelection() {
try {
var _fc = app.project.activeSequence, _fd = _fc ? _fc.getSelection() : null, _fe = null, _ff = 0, _fg, _fh, _fi;
for (_fg = 0; _fd && _fg < _fd.length; _fg++) if (_fd[_fg] && rtEstRed(_fd[_fg])) { _fe = _fd[_fg]; _ff++; }
if (_ff !== 1) return rtJson({ n: _ff });
for (_fh = 0; _fh < _fc.videoTracks.numTracks; _fh++) for (_fi = 0; _fi < _fc.videoTracks[_fh].clips.numItems; _fi++) {
var _fj = _fc.videoTracks[_fh].clips[_fi];
if (_fj.nodeId === _fe.nodeId) return rtJson({ n: 1, id: _fc.sequenceID, nom: _fj.name, start: String(_fj.start.ticks), piste: _fh, im: Number(_fc.timebase) });
}
return rtJson({ n: 0 });
} catch (_fk) { return rtJson({ n: 0, err: _fk.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_fl) {
try {
var _fm = _fl.getMarkers(), _fn = _fm.getFirstMarker(); while (_fn) { if (Math.abs(_fn.start.seconds - RT_REPERE) < 0.001) return; _fn = _fm.getNextMarker(_fn); }
_fn = _fm.createMarker(RT_REPERE); _fn.name = "COUPE"; _fn.setColorByIndex(4);
} catch (_fo) {}
}
function rtDebuts() {
try {
var _fp = app.project.activeSequence, _fq = [], _fr = {}, _fs, _ft, _fu, _fv; if (!_fp) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_fs = 0; _fs < _fp.videoTracks.numTracks; _fs++) { if (_fp.videoTracks[_fs].isMuted()) continue; for (_ft = 0; _ft < _fp.videoTracks[_fs].clips.numItems; _ft++) { _fu = _fp.videoTracks[_fs].clips[_ft]; if (!_fu.isSelected() || !coFilme(_fu)) continue; _fv = String(_fu.start.ticks); if (!_fr[_fv]) { _fr[_fv] = 1; _fq.push(_fv); } } }
_fq.sort(function (_fw, _fx) { return Number(_fw) - Number(_fx); });
return rtJson({ id: _fp.sequenceID, pos: String(_fp.getPlayerPosition().ticks), debuts: _fq });
} catch (_fy) { return rtJson({ err: _fy.toString() }); }
}
function rtEnleveSerie(_fz, _g0) {
try {
var _g1 = app.project.activeSequence, _g2 = 0, _g3, _g4, _g5; if (!_g1 || _g1.sequenceID !== _fz) return "ERR:Reviens sur la séquence de la série.";
for (_g3 = 0; _g3 < _g0.length; _g3++) { if (_g0[_g3][0] >= _g1.videoTracks.numTracks) continue; _g5 = _g1.videoTracks[_g0[_g3][0]].clips; for (_g4 = _g5.numItems - 1; _g4 >= 0; _g4--) if (rtEstRed(_g5[_g4]) && String(_g5[_g4].start.ticks) === String(_g0[_g3][1])) { _g5[_g4].remove(false, false); _g2++; break; } }
return "OK:" + _g2;
} catch (_g6) { return "ERR:" + _g6.toString(); }
}
function rtPose(_g7) {
var _g8 = null;
try {
var _g9 = app.project.activeSequence, _ga = Number(_g9.timebase), _gb = Number(_g7.cible), _gc, _gd, _ge;
if (_g7.seq && _g7.seq !== _g9.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _gf = rtModele(_g9); if (!_gf) return "ERR:Calque modèle absent.";
app.enableQE();
var _gg = qe.project.getVideoEffectList(), _gh = {}, _gi = [];
for (_gc = 0; _gc < _gg.length; _gc++) _gh[(typeof _gg[_gc] === "string") ? _gg[_gc] : _gg[_gc].name] = 1;
for (_gc = 0; _gc < _g7.effets.length; _gc++) {
var _gj = RT_FX[_g7.effets[_gc].n][1], _gk = null; for (_gd = 0; _gd < _gj.length && !_gk; _gd++) if (_gh[_gj[_gd]]) _gk = _gj[_gd];
if (!_gk) return "ERR:Effet absent de ce Premiere : " + _gj[0]; _gi.push(_gk);
}
var _gl = null;
if (_g7.ancien && _g9.videoTracks.numTracks > _g7.ancien.piste) { var _gm = _g9.videoTracks[_g7.ancien.piste].clips; for (_gc = 0; _gc < _gm.numItems; _gc++) if (String(_gm[_gc].start.ticks) === String(_g7.ancien.start) && rtEstRed(_gm[_gc])) _gl = _gm[_gc]; }
if (_gl) _gl.remove(false, false); else rtEnleve(_g7.cible, true);
var _gn = _gb + _g7.de * _ga, _go = _gb + _g7.a * _ga, _gp = -1;
function _gq(_h8) { var _h9 = _g9.videoTracks[_h8].clips; for (var _ha = 0; _ha < _h9.numItems; _ha++) if (Number(_h9[_ha].start.ticks) < _go - _ga / 2 && Number(_h9[_ha].end.ticks) > _gn + _ga / 2) return true; return false; }
function _gr(_hb) { var _hc = _g9.videoTracks[_hb]; return !_hc.isLocked() && !_hc.isMuted(); }
if (_gl && _g7.ancien.piste > _g7.piste && _g7.ancien.piste < _g9.videoTracks.numTracks && _gr(_g7.ancien.piste) && !_gq(_g7.ancien.piste)) _gp = _g7.ancien.piste;
for (var _gs = _g7.piste + 1; _gs < _g9.videoTracks.numTracks && _gp < 0; _gs++) if (_gr(_gs) && !_gq(_gs)) _gp = _gs;
if (_gp < 0) {
var _gt = _g9.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _gt, 0);
if (_g9.videoTracks.numTracks <= _gt) return "ERR:Ajoute une piste vidéo libre au-dessus."; _gp = _gt;
}
rtRepere(_gf); _gf.setInPoint(RT_REPERE + (_gn - _gb) / RT_TICKS, 4); _gf.setOutPoint(RT_REPERE + (_go - _gb) / RT_TICKS, 4);
var _gu = _g9.videoTracks[_gp]; _gu.overwriteClip(_gf, rtT(_gn));
for (_ge = 0; _ge < _gu.clips.numItems; _ge++) if (Math.abs(Number(_gu.clips[_ge].start.ticks) - _gn) < _ga / 2) _g8 = _gu.clips[_ge];
if (!_g8) return "ERR:Calque non posé.";
if (Math.abs(Number(_g8.end.ticks) - _go) > _ga / 2) _g8.end = rtT(_go);
_g8.name = _g7.nom;
var _gv = qe.project.getActiveSequence().getVideoTrackAt(_gp), _gw = null;
for (_ge = 0; _ge < _gv.numItems; _ge++) { var _gx = _gv.getItemAt(_ge); if (_gx && _gx.type === "Clip" && String(_gx.start.ticks) === String(_g8.start.ticks)) { _gw = _gx; break; } }
if (!_gw) { _g8.remove(false, false); return "ERR:Calque introuvable."; }
for (_gc = 0; _gc < _gi.length; _gc++) _gw.addVideoEffect(qe.project.getVideoEffectByName(_gi[_gc]));
var _gy = _gi.length, _gz = _g8.inPoint.seconds, _h0 = 0;
for (_gc = 0; _gc < _gy; _gc++) {
var _h1 = _g7.effets[_gc], _h2 = _g8.components[2 + _gy - 1 - _gc];
if (!_h2 || _h2.matchName !== RT_FX[_h1.n][0]) { _g8.remove(false, false); return "ERR:Ordre des effets inattendu (" + _h1.n + ")."; }
for (_gd = 0; _gd < _h1.fixe.length; _gd++) { var _h3 = _h1.fixe[_gd][1]; _h2.properties[_h1.fixe[_gd][0]].setValue(_h3 === "oui" ? true : (_h3 === "non" ? false : _h3), false); }
for (_gd = 0; _gd < _h1.anim.length; _gd++) {
var _h4 = _h2.properties[_h1.anim[_gd][0]], _h5 = _h1.anim[_gd][1];
if (_h5.length === 1) { _h4.setValue(_h5[0][1], false); continue; }
_h4.setTimeVarying(true);
for (_ge = 0; _ge < _h5.length; _ge++) { var _h6 = new Time(); _h6.seconds = _gz + (_h5[_ge][0] - _g7.de) / _g7.fps; _h4.addKey(_h6); _h4.setValueAtKey(_h6, _h5[_ge][1], false); _h0++; }
}
}
try { var _h7 = _g9.getSelection(); for (_gc = 0; _h7 && _gc < _h7.length; _gc++) _h7[_gc].setSelected(false, false); _g8.setSelected(true, true); } catch (_hd) {}
return "OK:" + _h0 + "/" + _gp + "/" + _g8.start.ticks;
} catch (_he) { try { if (_g8) _g8.remove(false, false); } catch (_hf) {} return "ERR:" + _he.toString() + " (ligne " + _he.line + ")"; }
}
function rtPhotoPng(_hg) {
var _hh = new File(_hg).fsName, _hi = new File(_hh + ".png"), _hj = [_hh, _hh + ".png", _hg], _hk, _hl, _hm, _hn, _ho; if (_hi.exists) _hi.remove(); app.enableQE();
for (_hk = 0; _hk < _hj.length; _hk++) {
try { var _hp = qe.project.getActiveSequence(); _hp.exportFramePNG(_hp.CTI.timecode, _hj[_hk]); } catch (_hq) { if (_hk === _hj.length - 1) throw _hq; }
for (_hl = 0; _hl < 8; _hl++) {
if (_hi.exists && _hi.length > 0) return;
_hn = [_hh, _hh + ".png.png"]; for (_hm = 0; _hm < 2; _hm++) { _ho = new File(_hn[_hm]); if (_ho.exists && _ho.length > 0 && _ho.rename(_hi.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _hi.parent.fsName);
}
function rtImages(_hr) {
var _hs = app.project.activeSequence, _ht = null, _hu = [];
function _hv() { for (var _i4 = 0; _i4 < _hu.length; _i4++) _hu[_i4].disabled = false; if (_ht !== null) _hs.setPlayerPosition(String(_ht)); }
try {
var _hw = eval("(" + rtInfo() + ")"); if (_hw.err) return "ERR:" + _hw.err; if (!_hw.coupe) { if (_hw.sousPiste < 0) return "ERR:pas de plan"; _hw.coupe = _hw.pos; }
for (var _hx = 0; _hx < _hs.videoTracks.numTracks; _hx++) for (var _hy = 0; _hy < _hs.videoTracks[_hx].clips.numItems; _hy++) { var _hz = _hs.videoTracks[_hx].clips[_hy]; if (rtEstRed(_hz) && !_hz.disabled && Math.abs(Number(_hz.start.ticks) - Number(_hw.coupe)) < RT_TICKS * 20) { _hz.disabled = true; _hu.push(_hz); } }
app.enableQE(); _ht = _hs.getPlayerPosition().ticks;
var _i0 = Number(_hs.timebase), _i1 = Number(_hw.coupe);
var _i2 = [_i1 - _i0 * Math.max(1, Math.min(Math.round(_hw.fps * .28), _hw.avant - 1)), _i1 + _i0 * Math.max(0, Math.min(Math.round(_hw.fps * .8), _hw.apres - 2))];
if (_hw.avant < 1) _i2[0] = _i2[1];
for (var _i3 = 0; _i3 < 2; _i3++) { _hs.setPlayerPosition(String(Math.round(_i2[_i3]))); rtPhotoPng(_hr + "/red-apercu-" + (_i3 ? "b" : "a")); }
_hv();
return "OK";
} catch (_i5) { _hv(); return "ERR:" + _i5.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
function coEstStyle(_i6) { return _i6.name.indexOf(CO_NOM) === 0 && rtAdj(_i6); }
function coNotre(_i7) {
for (var _i8 = 0; _i8 < _i7.components.numItems; _i8++) { var _i9 = _i7.components[_i8]; if (_i9.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_i9.properties[113].getValue()) - CO_MARQUE) < 0.01) return _i9; } catch (_ia) {} }
return null;
}
function coPlan(_ib, _ic) { var _id = app.project.activeSequence.videoTracks[_ib]; if (!_id) return null; for (var _ie = 0; _ie < _id.clips.numItems; _ie++) if (String(_id.clips[_ie].start.ticks) === String(_ic)) return _id.clips[_ie]; return null; }
function coQe(_if, _ig) { app.enableQE(); var _ih = qe.project.getActiveSequence().getVideoTrackAt(_if); for (var _ii = 0; _ii < _ih.numItems; _ii++) { var _ij = _ih.getItemAt(_ii); if (_ij && _ij.type === "Clip" && String(_ij.start.ticks) === String(_ig)) return _ij; } return null; }
function coEffet(_ik) { app.enableQE(); var _il = qe.project.getVideoEffectList(), _im, _in; for (_in = 0; _in < _ik.length; _in++) for (_im = 0; _im < _il.length; _im++) if ((typeof _il[_im] === "string" ? _il[_im] : _il[_im].name) === _ik[_in]) return _ik[_in]; return null; }
function coFilme(_io) {
if (rtAdj(_io) || rtOff(_io) || rtEstRed(_io)) return false;
try { var _ip = _io.projectItem; if (!_ip) return false; return _ip.isSequence() || _ip.getMediaPath() !== ""; } catch (_iq) { return false; }
}
function coListe(_ir) {
try {
var _is = app.project.activeSequence; if (!_is) return rtJson({ err: "Ouvre une séquence d'abord." });
var _it = [], _iu, _iv, _iw = 0, _ix = null;
for (_iu = 0; _iu < _is.videoTracks.numTracks; _iu++) {
var _iy = _is.videoTracks[_iu];
for (_iv = 0; _iv < _iy.clips.numItems; _iv++) {
var _iz = _iy.clips[_iv]; if (coEstStyle(_iz)) { _ix = _iz.name; continue; }
if (!coFilme(_iz)) continue; if (Number(_iz.end.ticks) > _iw) _iw = Number(_iz.end.ticks);
if (_iy.isMuted() || _iy.isLocked() || (_ir && !_iz.isSelected())) continue;
_it.push({ p: _iu, s: String(_iz.start.ticks), e: String(_iz.end.ticks), nom: _iz.name, m: _iz.projectItem.nodeId, fait: coNotre(_iz) ? true : false });
}
}
_it.sort(function (_j0, _j1) { return Number(_j0.s) - Number(_j1.s) || _j0.p - _j1.p; });
return rtJson({ id: _is.sequenceID, nom: _is.name, w: Number(_is.frameSizeHorizontal), h: Number(_is.frameSizeVertical), pos: String(_is.getPlayerPosition().ticks), fin: String(_iw), style: _ix, modele: rtModele(_is) ? true : false, plans: _it });
} catch (_j2) { return rtJson({ err: _j2.toString() + " (ligne " + _j2.line + ")" }); }
}
function coEcrit(_j3, _j4, _j5, _j6) {
var _j7 = coNotre(_j3), _j8;
if (!_j7) {
var _j9 = _j3.components.numItems, _ja = coEffet(["Couleur Lumetri", "Lumetri Color"]), _jb = coQe(_j4, _j5);
if (!_ja || !_jb) return "ERR:Effet Couleur Lumetri introuvable.";
_jb.addVideoEffect(qe.project.getVideoEffectByName(_ja));
if (_j3.components.numItems !== _j9 + 1 || _j3.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_j7 = _j3.components[2]; _j7.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_j3)) return "ERR:Effet non reconnu.";
}
for (_j8 = 0; _j8 < _j6.length; _j8++) _j7.properties[_j6[_j8][0]].setValue(_j6[_j8][1], false);
return "OK";
}
function coRegle(_jc, _jd, _je, _jf) {
try { var _jg = app.project.activeSequence; if (!_jg || _jg.sequenceID !== _jc) return "ERR:La séquence a changé."; var _jh = coPlan(_jd, _je); if (!_jh) return "ERR:Plan introuvable."; return coEcrit(_jh, _jd, _je, _jf); } catch (_ji) { return "ERR:" + _ji.toString(); }
}
function coRendu(_jj, _jk, _jl, _jm, _jn) {
var _jo = app.project.activeSequence, _jp = [], _jq = "OK";
try {
if (!_jo || _jo.sequenceID !== _jj) return "ERR:La séquence a changé."; var _jr = coPlan(_jk, _jl); if (!_jr) return "ERR:Plan introuvable.";
if (_jm) { _jq = coEcrit(_jr, _jk, _jl, _jm); if (_jq !== "OK") return _jq; }
var _js = Number(_jo.timebase), _jt = Number(_jr.start.ticks) + Math.floor((Number(_jr.end.ticks) - Number(_jr.start.ticks)) / _js / 2) * _js;
for (var _ju = _jk + 1; _ju < _jo.videoTracks.numTracks; _ju++) for (var _jv = 0; _jv < _jo.videoTracks[_ju].clips.numItems; _jv++) { var _jw = _jo.videoTracks[_ju].clips[_jv]; if (Number(_jw.start.ticks) <= _jt && Number(_jw.end.ticks) > _jt && !rtOff(_jw)) { _jw.disabled = true; _jp.push(_jw); } }
app.enableQE(); _jo.setPlayerPosition(String(_jt)); rtPhotoPng(_jn);
} catch (_jy) { _jq = "ERR:" + _jy.toString(); }
for (var _jx = 0; _jx < _jp.length; _jx++) try { _jp[_jx].disabled = false; } catch (_jz) {}
return _jq;
}
function coImage(_k0) {
var _k1 = app.project.activeSequence, _k2 = [], _k3 = "OK", _k4, _k5; if (!_k1) return "ERR:Ouvre une séquence d'abord.";
try {
for (_k4 = 0; _k4 < _k1.videoTracks.numTracks; _k4++) for (_k5 = 0; _k5 < _k1.videoTracks[_k4].clips.numItems; _k5++) { var _k6 = _k1.videoTracks[_k4].clips[_k5]; if (coEstStyle(_k6) && !rtOff(_k6)) { _k6.disabled = true; _k2.push(_k6); } }
rtPhotoPng(_k0);
} catch (_k7) { _k3 = "ERR:" + _k7.toString(); }
for (_k5 = 0; _k5 < _k2.length; _k5++) try { _k2[_k5].disabled = false; } catch (_k8) {}
return _k3;
}
function coVa(_k9) { try { app.project.activeSequence.setPlayerPosition(String(_k9)); return "OK"; } catch (_ka) { return "ERR:" + _ka.toString(); } }
function coEnleve(_kb) {
try {
var _kc = app.project.activeSequence, _kd = 0, _ke = 0, _kf, _kg, _kh; if (!_kc) return "ERR:Ouvre une séquence d'abord.";
for (_kf = 0; _kf < _kc.videoTracks.numTracks; _kf++) for (_kg = 0; _kg < _kc.videoTracks[_kf].clips.numItems; _kg++) {
var _ki = _kc.videoTracks[_kf].clips[_kg], _kj; if (rtAdj(_ki) || (_kb && !_ki.isSelected())) continue; _kj = coNotre(_ki); if (!_kj) continue;
var _kk = -1; for (_kh = 0; _kh < _ki.components.numItems; _kh++) if (_ki.components[_kh].matchName === CO_LUM) { _kk++; var _kl = _ki.components[_kh]; if (Math.abs(Number(_kl.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _km = coQe(_kf, _ki.start.ticks), _kn = -1, _ko = _ki.components.numItems;
for (_kh = 0; _km && _kh < _km.numComponents; _kh++) { var _kp = _km.getComponentAt(_kh); if (_kp && /Lumetri/.test(String(_kp.name))) { _kn++; if (_kn === _kk) { try { _kp.remove(); } catch (_kr) {} break; } } }
if (_ki.components.numItems < _ko && !coNotre(_ki)) { _kd++; continue; }
_kj = coNotre(_ki); if (_kj) { var _kq = [14, 15, 19, 20, 21, 22, 24]; for (_kh = 0; _kh < _kq.length; _kh++) _kj.properties[_kq[_kh]].setValue(0, false); _ke++; }
}
return "OK:" + _kd + "/" + _ke;
} catch (_ks) { return "ERR:" + _ks.toString() + " (ligne " + _ks.line + ")"; }
}
function coVoir(_kt) {
try { var _ku = app.project.activeSequence, _kv = 0; for (var _kw = 0; _kw < _ku.videoTracks.numTracks; _kw++) for (var _kx = 0; _kx < _ku.videoTracks[_kw].clips.numItems; _kx++) { var _ky = _ku.videoTracks[_kw].clips[_kx]; if (coEstStyle(_ky)) { _ky.disabled = !_kt; _kv++; } } return "OK:" + _kv; } catch (_kz) { return "ERR:" + _kz.toString(); }
}
function coTrouveStyle(_l0) { for (var _l1 = _l0.videoTracks.numTracks - 1; _l1 >= 0; _l1--) for (var _l2 = 0; _l2 < _l0.videoTracks[_l1].clips.numItems; _l2++) if (coEstStyle(_l0.videoTracks[_l1].clips[_l2])) return { c: _l0.videoTracks[_l1].clips[_l2], p: _l1 }; return null; }
function coStyleEnleve() { try { var _l3 = app.project.activeSequence, _l4 = 0, _l5; while (_l4 < 20 && (_l5 = coTrouveStyle(_l3))) { _l5.c.remove(false, false); _l4++; } return "OK:" + _l4; } catch (_l6) { return "ERR:" + _l6.toString(); } }
function coTrouveFx(_l7, _l8) {
for (var _l9 = 0; _l9 < _l7.components.numItems; _l9++) { var _la = _l7.components[_l9]; if (_la.matchName !== _l8.m) continue; if (!_l8.sel || Math.abs(Number(_la.properties[_l8.sel[0]].getValue()) - _l8.sel[1]) < 1) return { k: _la, i: _l9 }; }
return null;
}
function coPoseFx(_lb, _lc, _ld) {
var _le = _lb.components.numItems, _lf = coQe(_lc, _lb.start.ticks); if (!_lf) return null; _lf.addVideoEffect(qe.project.getVideoEffectByName(_ld)); return _lb.components.numItems === _le + 1 ? _lb.components[2] : null;
}
function coRegleFx(_lg, _lh) { var _li; if (_lh.coul) _lg.properties[_lh.coul[0]].setColorValue(255, _lh.coul[1], _lh.coul[2], _lh.coul[3], false); for (_li = 0; _li < _lh.v.length; _li++) _lg.properties[_lh.v[_li][0]].setValue(_lh.v[_li][1], false); }
function coStyle(_lj) {
var _lk = null, _ll = null;
try {
var _lm = app.project.activeSequence, _ln, _lo, _lp, _lq; if (!_lm || _lm.sequenceID !== _lj.id) return "ERR:La séquence a changé.";
_ln = Number(_lm.timebase); var _lr = coTrouveStyle(_lm), _ls = _lr ? _lr.c : null, _lt = _lj.fx || [], _lu = _lr ? _lr.p : -1, _lv = 0, _lw = Number(_lj.fin), _lx = [], _ly, _lz;
if (_ls) {
var _m0 = 1e9, _m1 = false;
for (_lo = 0; _lo < _lt.length; _lo++) { _lz = coTrouveFx(_ls, _lt[_lo]); if (_lz) { if (_lz.i > _m0) _m1 = true; _m0 = _lz.i; } }
for (_lo = 0; _lo < _lt.length; _lo++) if (_lt[_lo].on && !coTrouveFx(_ls, _lt[_lo])) { if (_lt[_lo].avant) _m1 = true; for (_lp = _lo + 1; _lp < _lt.length; _lp++) if (coTrouveFx(_ls, _lt[_lp])) _m1 = true; }
if (_m1) { _ll = { d: Number(_ls.start.ticks), f: Number(_ls.end.ticks) }; if (_lm.videoTracks[_lu].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_ls || _ll) {
var _m2 = rtModele(_lm), _m3 = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _m4 = -1;
if (!_m2) return "ERR:Calque modèle absent."; if (!_m3[0] || !_m3[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_lw > 0)) return "ERR:La séquence est vide.";
if (_ll) { _lv = _ll.d; _lw = _ll.f; _ls.remove(false, false); }
else {
for (_lq = 0; _lq < _lm.videoTracks.numTracks; _lq++) if (_lm.videoTracks[_lq].clips.numItems) _m4 = _lq;
for (_lq = _m4 + 1; _lq < _lm.videoTracks.numTracks && _lu < 0; _lq++) if (!_lm.videoTracks[_lq].isLocked() && !_lm.videoTracks[_lq].isMuted()) _lu = _lq;
if (_lu < 0) { var _m5 = _lm.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _m5, 0); if (_lm.videoTracks.numTracks <= _m5) return "ERR:Ajoute une piste vidéo en haut."; _lu = _m5; }
}
_m2.setInPoint(0, 4); _m2.setOutPoint((_lw - _lv) / RT_TICKS, 4); _lm.videoTracks[_lu].overwriteClip(_m2, rtT(_lv)); _ls = null;
for (_lo = 0; _lo < _lm.videoTracks[_lu].clips.numItems; _lo++) if (Math.abs(Number(_lm.videoTracks[_lu].clips[_lo].start.ticks) - _lv) < _ln / 2) _ls = _lm.videoTracks[_lu].clips[_lo];
if (!_ls) return "ERR:Calque non posé."; _lk = _ls;
if (Math.abs(Number(_ls.end.ticks) - _lw) > _ln / 2) _ls.end = rtT(_lw);
_ls.name = CO_NOM;
for (_lo = 0; _lo < _lt.length; _lo++) if (_lt[_lo].avant && _lt[_lo].on) { _ly = coEffet(_lt[_lo].noms); if (_ly) coPoseFx(_ls, _lu, _ly); }
if (!coPoseFx(_ls, _lu, _m3[0]) || !coPoseFx(_ls, _lu, _m3[1])) { _ls.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _m6 = null, _m7 = null; for (_lp = 0; _lp < _ls.components.numItems; _lp++) { if (_ls.components[_lp].matchName === CO_CDL) _m6 = _ls.components[_lp]; if (_ls.components[_lp].matchName === CO_LUM) _m7 = _ls.components[_lp]; }
if (!_m6 || !_m7) { if (_lk) _lk.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_lo = 0; _lo < _lj.cdl.length; _lo++) _m6.properties[_lo].setValue(_lj.cdl[_lo], false);
for (_lo = 0; _lo < _lj.lum.length; _lo++) _m7.properties[_lj.lum[_lo][0]].setValue(_lj.lum[_lo][1], false);
for (_lo = 0; _lo < _lt.length; _lo++) {
_lz = coTrouveFx(_ls, _lt[_lo]); if (!_lz && !_lt[_lo].on) continue;
if (!_lz) { _ly = coEffet(_lt[_lo].noms); _lp = _ly ? coPoseFx(_ls, _lu, _ly) : null; if (!_lp) { _lx.push(_lt[_lo].k); continue; } } else _lp = _lz.k;
coRegleFx(_lp, _lt[_lo]);
}
_ls.components[0].properties[0].setValue(_lj.force, true); _ls.name = _lj.nom; if (rtOff(_ls)) _ls.disabled = false;
return "OK:" + Math.round(Number(_ls.end.ticks) / _ln) + "/" + Math.round(Number(_lj.fin) / _ln) + "/" + _lx.join(",");
} catch (_m8) { try { if (_lk) _lk.remove(false, false); } catch (_m9) {} return "ERR:" + _m8.toString() + " (ligne " + _m8.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_ma) {
var _mb = app.project.rootItem, _mc = null, _md, _me = new File(_ma).fsName; for (_md = 0; _md < _mb.children.numItems; _md++) if (_mb.children[_md].name === "RED SFX" && _mb.children[_md].type === 2) _mc = _mb.children[_md];
if (!_mc) _mc = _mb.createBin("RED SFX");
function _mf() { for (var _mh = _mc.children.numItems - 1; _mh >= 0; _mh--) try { if (new File(_mc.children[_mh].getMediaPath()).fsName === _me) return _mc.children[_mh]; } catch (_mi) {} return null; }
var _mg = _mf(); if (_mg) return _mg; if (!new File(_ma).exists) return null; app.project.importFiles([_me], true, _mc, false); return _mf();
}
function sfxTrouve(_mj, _mk, _ml) { if (_mk >= _mj.audioTracks.numTracks) return null; var _mm = _mj.audioTracks[_mk].clips; for (var _mn = 0; _mn < _mm.numItems; _mn++) if (String(_mm[_mn].start.ticks) === String(_ml) && _mm[_mn].name.indexOf(SFX_NOM) === 0) return _mm[_mn]; return null; }
function sfxPose(_mo) {
var _mp = null;
try {
var _mq = app.project.activeSequence, _mr, _ms; if (!_mq) return "ERR:Ouvre une séquence d'abord."; if (_mo.seq && _mo.seq !== _mq.sequenceID) return "ERR:La séquence a changé.";
var _mt = sfxItem(_mo.f); if (!_mt) return "ERR:Son introuvable : " + _mo.nom;
var _mu = Number(_mq.timebase), _mv = RT_TICKS, _mw = Number(_mo.cible), _mx = _mw - _mo.pic / _mo.v * _mv, _my = 0; if (_mx < 0) { _my = -_mx / _mv * _mo.v; _mx = 0; }
_mx = Math.round(_mx / _mu) * _mu; var _mz = _mx + (_mo.fin - _my) / _mo.v * _mv, _n0 = _mu * 4, _n1 = _mx + (_mo.duree - _my) * _mv; if (_mz - _mx < _mu * 2) return "ERR:Son trop court à cet endroit.";
var _n2 = _mo.ancien ? sfxTrouve(_mq, _mo.ancien.piste, _mo.ancien.start) : null, _n3 = _n2 ? _mo.ancien.piste : -1; if (_n2) _n2.remove(false, false);
function _n4(_ne) { var _nf = _mq.audioTracks[_ne]; try { if (_nf.isLocked() || _nf.isMuted()) return false; } catch (_nh) {} for (var _ng = 0; _ng < _nf.clips.numItems; _ng++) if (Number(_nf.clips[_ng].start.ticks) < Math.max(_mz, _n1) + _n0 && Number(_nf.clips[_ng].end.ticks) > _mx - _n0) return false; return true; }
var _n5 = _n3 >= 0 && _n4(_n3) ? _n3 : -1; for (_ms = 1; _ms < _mq.audioTracks.numTracks && _n5 < 0; _ms++) if (_n4(_ms)) _n5 = _ms;
app.enableQE(); if (_n5 < 0) { var _n6 = _mq.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _n6); if (_mq.audioTracks.numTracks <= _n6) return "ERR:Ajoute une piste audio libre."; _n5 = _n6; }
_mt.setInPoint(_my, 4); _mt.setOutPoint(_mo.duree, 4); var _n7 = _mq.audioTracks[_n5]; _n7.overwriteClip(_mt, rtT(_mx));
for (_mr = 0; _mr < _n7.clips.numItems; _mr++) if (Math.abs(Number(_n7.clips[_mr].start.ticks) - _mx) < _mu / 2) _mp = _n7.clips[_mr]; if (!_mp) return "ERR:Son non posé.";
_mp.name = SFX_NOM + _mo.nom; var _n8 = 1;
if (Math.abs(_mo.v - 1) > 0.004) {
var _n9 = qe.project.getActiveSequence().getAudioTrackAt(_n5), _na = null; for (_mr = 0; _mr < _n9.numItems; _mr++) { var _nb = _n9.getItemAt(_mr); if (_nb && _nb.type === "Clip" && String(_nb.start.ticks) === String(_mp.start.ticks)) _na = _nb; }
if (_na) _na.setSpeed(_mo.v, "", false, false, false); _n8 = Number(_mp.getSpeed()) || 1;
}
_mp.end = rtT(Number(_mp.start.ticks) + Math.max(_mu, Math.round((_mo.fin - _my) / _n8 * _mv / _mu) * _mu));
var _nc = _mw - (Number(_mp.start.ticks) + (_mo.pic - _my) / _n8 * _mv); if (!_my && Math.abs(_nc) > _mu / 2 && Math.abs(_nc) < _n0) { var _nd = new Time(); _nd.ticks = String(Math.round(_nc / _mu) * _mu); _mp.move(_nd); }
_mp.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _mo.db) - 15) / 20), true);
return "OK:" + _n5 + "/" + _mp.start.ticks + "/" + Math.round((Number(_mp.start.ticks) + (_mo.pic - _my) / _n8 * _mv - _mw) / _mv * 1000) + "/" + Math.round(_n8 * 100);
} catch (_ni) { try { if (_mp) _mp.remove(false, false); } catch (_nj) {} return "ERR:" + _ni.toString() + " (ligne " + _ni.line + ")"; }
}
function sfxEnleve(_nk) {
try {
var _nl = app.project.activeSequence, _nm = 0, _nn, _no, _np; if (!_nl) return "ERR:Ouvre une séquence d'abord.";
if (_nk) { for (_nn = 0; _nn < _nk.length; _nn++) { _np = sfxTrouve(_nl, _nk[_nn][0], _nk[_nn][1]); if (_np) { _np.remove(false, false); _nm++; } } return "OK:" + _nm; }
var _nq = Number(_nl.getPlayerPosition().ticks); for (_no = _nl.audioTracks.numTracks - 1; _no >= 0 && !_nm; _no--) for (_nn = 0; _nn < _nl.audioTracks[_no].clips.numItems; _nn++) { _np = _nl.audioTracks[_no].clips[_nn]; if (_np.name.indexOf(SFX_NOM) === 0 && Number(_np.start.ticks) <= _nq && Number(_np.end.ticks) > _nq) { _np.remove(false, false); _nm++; break; } }
return "OK:" + _nm;
} catch (_nr) { return "ERR:" + _nr.toString(); }
}
