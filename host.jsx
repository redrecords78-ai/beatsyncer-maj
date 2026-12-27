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
function bsPreviewSelectedShift(_2u) {
try {
var _2v = parseFloat(_2u);
if (isNaN(_2v)) return "ERR:bad_anchor";
var _2w = app.project.activeSequence;
if (!_2w) return "ERR:no_sequence";
var _2x = _2w.getSelection();
if (!_2x || _2x.length === 0) return "ERR:no_selection";
var _2y = [];
var _2z = 0;
for (var _30 = 0; _30 < _2x.length; _30++) {
var _31 = _2x[_30];
var _32 = null;
try { _32 = _31.projectItem.getMarkers(); } catch (_36) {}
if (!_32 || _32.numMarkers === 0) continue;
var _33 = _32.getFirstMarker().start.seconds;
var _34 = _31.start.seconds + (_33 - _31.inPoint.seconds);
var _35 = _2v - _34;
_2y.push(_31.name + " : " + (_35 >= 0 ? "+" : "") + (Math.round(_35 * 100) / 100) + "s");
_2z++;
}
if (_2z === 0) return "ERR:no_marked_selection";
return "OK:" + _2z + "::" + _2y.join("  |  ");
} catch (_37) { return "ERR:" + _37.toString(); }
}
function bsMoveSelectedToAnchor(_38) {
try {
var _39 = parseFloat(_38);
if (isNaN(_39)) return "ERR:bad_anchor";
var _3a = app.project.activeSequence;
if (!_3a) return "ERR:no_sequence";
var _3b = _3a.getSelection();
if (!_3b || _3b.length === 0) return "ERR:no_selection";
var _3c = 0, _3d = 0, _3e = 0;
for (var _3f = 0; _3f < _3b.length; _3f++) {
var _3g = _3b[_3f];
var _3h = null;
try { _3h = _3g.projectItem.getMarkers(); } catch (_3p) {}
if (!_3h || _3h.numMarkers === 0) continue;
var _3i = _3h.getFirstMarker().start.seconds;
var _3j = _3g.start.seconds + (_3i - _3g.inPoint.seconds);
var _3k = _39 - _3j;
var _3l = _3g.start.seconds + _3k;
if (Math.abs(_3k) < 0.0005) { _3c++; continue; }
if (_3l >= -0.0001) {
_3g.move(_3k);
_3c++;
} else {
var _3m = false;
try {
var _3n = _3i - _3g.inPoint.seconds - _39;
var _3o = new Time();
_3o.seconds = _3g.inPoint.seconds + _3n;
_3g.inPoint = _3o;
_3g.move(-_3g.start.seconds);
_3m = true;
} catch (_3q) { _3m = false; }
if (_3m) { _3d++; } else { _3e++; }
}
}
return "OK:" + _3c + " glisses / " + _3d + " rognes / " + _3e + " echoues";
} catch (_3r) { return "ERR:" + _3r.toString(); }
}
function bsSecToTC(_3s, _3t, _3u) {
var _3v = Math.round(_3s * _3t);
if (_3u) {
var _3w = Math.round(_3t) / 15, _3x = Math.round(_3t) * 60 - _3w, _3y = _3x * 10 + _3w, _3z = Math.floor(_3v / _3y), _40 = _3v % _3y;
_3v += 9 * _3w * _3z + (_40 > _3w ? _3w * Math.floor((_40 - _3w) / _3x) : 0);
}
var _41 = _3v % Math.round(_3t);
var _42 = Math.floor(_3v / Math.round(_3t));
var _43 = _42 % 60;
var _44 = Math.floor(_42 / 60) % 60;
var _45 = Math.floor(_42 / 3600);
function _46(_47) { return (_47 < 10 ? "0" : "") + _47; }
return _46(_45) + ":" + _46(_44) + ":" + _46(_43) + ":" + _46(_41);
}
function bsCutMeasures(_48, _49) {
try {
var _4a = app.project.activeSequence;
if (!_4a) return "ERR:no_sequence";
if (!_48) return "ERR:no_times";
app.enableQE();
var _4b = qe.project.getActiveSequence();
if (!_4b) return "ERR:qe_no_sequence";
var _4c = _4a.getSettings();
var _4d = 254016000000 / _4c.videoFrameRate.ticks;
var _4e = _48.split(",");
var _4f = _4b.numVideoTracks;
var _4g = _4b.numAudioTracks;
var _4h = 0, _4i = [];
for (var _4j = 0; _4j < _4a.videoTracks.numTracks; _4j++) {
_4i[_4j] = [];
for (var _4k = 0; _4k < _4a.videoTracks[_4j].clips.numItems; _4k++) {
var _4l = _4a.videoTracks[_4j].clips[_4k];
if (rtEstRed(_4l)) _4i[_4j].push([_4l.start.seconds, _4l.end.seconds]);
}
}
function _4m(_4u, _4v) {
var _4w = _4i[_4u] || [];
for (var _4x = 0; _4x < _4w.length; _4x++) if (_4v > _4w[_4x][0] && _4v < _4w[_4x][1]) return true;
return false;
}
for (var _4n = 0; _4n < _4e.length; _4n++) {
var _4o = parseFloat(_4e[_4n]);
if (isNaN(_4o) || _4o < 0) continue;
var _4p = bsSecToTC(_4o, _4d, _4a.videoDisplayFormat === 102 || _4a.videoDisplayFormat === 106);
for (var _4q = 0; _4q < _4f; _4q++) {
var _4r = _4b.getVideoTrackAt(_4q);
if (_4r && !_4m(_4q, _4o)) _4r.razor(_4p);
}
if (_49 === "1" || _49 === true) {
for (var _4s = 0; _4s < _4g; _4s++) {
var _4t = _4b.getAudioTrackAt(_4s);
if (_4t) _4t.razor(_4p);
}
}
_4h++;
}
if (_49 === "1" || _49 === true) try { bsRattache(_4a); } catch (_4y) {}
return "OK:" + _4h;
} catch (_4z) {
return "ERR:" + _4z.toString();
}
}
function bsDuplicateSequence() {
try {
var _50 = app.project.activeSequence;
if (!_50) return "ERR:no_sequence";
var _51 = app.project.sequences, _52 = {}, _53;
for (_53 = 0; _53 < _51.numSequences; _53++) _52[_51[_53].sequenceID] = 1;
_50.clone();
_51 = app.project.sequences;
var _54 = null;
for (_53 = 0; _53 < _51.numSequences; _53++) if (!_52[_51[_53].sequenceID]) _54 = _51[_53];
if (_54) {
app.project.openSequence(_54.sequenceID);
return "OK:" + _54.name;
}
return "OK:copie creee (ouvre-la dans le panneau Projet)";
} catch (_55) {
return "ERR:" + _55.toString();
}
}
function bsCutAtPlayhead(_56) {
try {
var _57 = app.project.activeSequence;
if (!_57) return "ERR:no_sequence";
var _58 = _57.getPlayerPosition();
return bsCutMeasures("" + _58.seconds, _56);
} catch (_59) {
return "ERR:" + _59.toString();
}
}
function bsGetProjectName() {
try {
if (!app.project) return "ERR:no_project";
return "OK:" + app.project.name;
} catch (_5a) {
return "ERR:" + _5a.toString();
}
}
function bsPing() {
try {
var _5b = app.project.activeSequence;
if (!_5b) return "ERR:no_sequence";
return "OK:" + _5b.name;
} catch (_5c) {
return "ERR:" + _5c.toString();
}
}
function bsGapTargetTracks(_5d) {
var _5e = _5d.getSelection();
var _5f = {}, _5g = false;
if (_5e && _5e.length) {
for (var _5h = 0; _5h < _5e.length; _5h++) {
if (_5e[_5h] && _5e[_5h].nodeId != null) { _5f[_5e[_5h].nodeId] = true; _5g = true; }
}
}
var _5i = [];
function _5j(_5k, _5l) {
for (var _5m = 0; _5m < _5k.numTracks; _5m++) {
var _5n = _5k[_5m];
if (!_5g) { _5i.push({ track: _5n, label: _5l + (_5m + 1) }); continue; }
for (var _5o = 0; _5o < _5n.clips.numItems; _5o++) {
if (_5n.clips[_5o] && _5f[_5n.clips[_5o].nodeId]) { _5i.push({ track: _5n, label: _5l + (_5m + 1) }); break; }
}
}
}
_5j(_5d.videoTracks, "V");
_5j(_5d.audioTracks, "A");
return { tracks: _5i, hasSel: _5g };
}
function bsGapPlanForTrack(_5p) {
var _5q = [];
for (var _5r = 0; _5r < _5p.clips.numItems; _5r++) {
var _5s = false; try { _5s = _5p.clips[_5r].isAdjustmentLayer(); } catch (_61) {}
if (_5p.clips[_5r].name.indexOf("RED ") === 0) _5s = true;
if (!_5s) _5q.push(_5p.clips[_5r]);
}
_5q.sort(function (_62, _63) { return _62.start.seconds - _63.start.seconds; });
var _5t = [], _5u = 0, _5v = 0, _5w = 0.0005;
if (_5q.length < 2) return { gaps: 0, recovered: 0, plan: _5t };
var _5x = _5q[0].end.seconds;
for (var _5y = 1; _5y < _5q.length; _5y++) {
var _5z = _5q[_5y];
var _60 = _5z.start.seconds - _5x;
if (_60 > _5w) { _5v += _60; _5u++; }
if (_5v > _5w) _5t.push({ item: _5z, shift: -_5v, d: _5z.start.seconds, f: _5z.end.seconds });
_5x = _5z.end.seconds;
}
return { gaps: _5u, recovered: _5v, plan: _5t };
}
function bsCle(_64, _65) { var _66 = ""; try { _66 = _64.projectItem.nodeId; } catch (_67) {} return _66 ? _66 + "|" + Math.round(_64.start.seconds / _65) + "|" + Math.round(_64.end.seconds / _65) : ""; }
function bsCarteSons(_68) {
var _69 = {}, _6a = Number(_68.timebase) / 254016000000;
for (var _6b = 0; _6b < _68.audioTracks.numTracks; _6b++) for (var _6c = 0; _6c < _68.audioTracks[_6b].clips.numItems; _6c++) {
var _6d = _68.audioTracks[_6b].clips[_6c], _6e = bsCle(_6d, _6a); if (_6e) (_69[_6e] = _69[_6e] || []).push(_6d);
}
return { M: _69, im: _6a };
}
function bsLies(_6f, _6g) {
var _6h = [], _6i = {}, _6j;
_6i[_6f.nodeId] = 1;
function _6k(_6n) { if (_6n && !_6i[_6n.nodeId]) { _6i[_6n.nodeId] = 1; _6h.push(_6n); } }
try { var _6l = _6f.getLinkedItems(); for (_6j = 0; _6l && _6j < _6l.numItems; _6j++) _6k(_6l[_6j]); } catch (_6o) {}
var _6m = _6g.M[bsCle(_6f, _6g.im)] || []; for (_6j = 0; _6j < _6m.length; _6j++) _6k(_6m[_6j]);
return _6h;
}
function bsRattache(_6p) {
if (typeof _6p.linkSelection !== "function") return 0;
var _6q = bsCarteSons(_6p), _6r = 0, _6s = [], _6t, _6u, _6v, _6w, _6x;
var _6y = []; for (_6t = 0; _6t < _6p.videoTracks.numTracks; _6t++) _6y.push(_6p.videoTracks[_6t]); for (_6t = 0; _6t < _6p.audioTracks.numTracks; _6t++) _6y.push(_6p.audioTracks[_6t]);
for (_6t = 0; _6t < _6y.length; _6t++) { _6w = _6y[_6t].clips; for (_6u = 0; _6u < _6w.numItems; _6u++) if (_6w[_6u].isSelected()) { _6s.push(_6w[_6u]); _6w[_6u].setSelected(false, false); } }
for (_6t = 0; _6t < _6p.videoTracks.numTracks; _6t++) {
_6w = _6p.videoTracks[_6t].clips;
for (_6u = 0; _6u < _6w.numItems; _6u++) {
_6x = _6w[_6u]; var _6z = null; try { _6z = _6x.getLinkedItems(); } catch (_71) {}
if (_6z && _6z.numItems > 1) continue;
var _70 = _6q.M[bsCle(_6x, _6q.im)]; if (!_70) continue;
_6x.setSelected(true, false); for (_6v = 0; _6v < _70.length; _6v++) _70[_6v].setSelected(true, false);
_6p.linkSelection(); _6r++;
_6x.setSelected(false, false); for (_6v = 0; _6v < _70.length; _6v++) _70[_6v].setSelected(false, false);
}
}
for (_6u = 0; _6u < _6s.length; _6u++) _6s[_6u].setSelected(true, false);
return _6r;
}
function bsGapPlans(_72, _73) {
var _74 = {}, _75 = [], _76, _77, _78, _79;
for (_76 = 0; _76 < _72.tracks.length; _76++) if (_72.tracks[_76].label.charAt(0) === "V") {
var _7a = _72.tracks[_76].track.clips;
for (_77 = 0; _77 < _7a.numItems; _77++) { _79 = bsLies(_7a[_77], _73); for (_78 = 0; _78 < _79.length; _78++) _74[_79[_78].nodeId] = 1; }
}
for (_76 = 0; _76 < _72.tracks.length; _76++) {
var _7b = _72.tracks[_76], _7c = false;
if (_7b.label.charAt(0) === "A") for (_77 = 0; _77 < _7b.track.clips.numItems && !_7c; _77++) if (_74[_7b.track.clips[_77].nodeId]) _7c = true;
if (!_7c) _75.push({ label: _7b.label, p: bsGapPlanForTrack(_7b.track) });
}
return _75;
}
function bsCloseGapsPreview() {
try {
var _7d = app.project.activeSequence;
if (!_7d) return "ERR:no_sequence";
var _7e = bsGapTargetTracks(_7d);
var _7f = [], _7g = 0;
var _7h = bsGapPlans(_7e, bsCarteSons(_7d));
for (var _7i = 0; _7i < _7h.length; _7i++) {
var _7j = _7h[_7i].p;
if (_7j.gaps > 0) {
_7g += _7j.gaps;
_7f.push(_7h[_7i].label + " : " + _7j.gaps + " vide(s), " + (Math.round(_7j.recovered * 100) / 100) + "s a recuperer");
}
}
if (_7g === 0) return "ERR:no_gaps";
var _7k = _7e.hasSel ? "pistes selectionnees" : "toutes les pistes";
return "OK:(" + _7k + ")  |  " + _7f.join("  |  ");
} catch (_7l) {
return "ERR:" + _7l.toString();
}
}
function bsCloseGaps() {
try {
var _7m = app.project.activeSequence;
if (!_7m) return "ERR:no_sequence";
var _7n = bsGapTargetTracks(_7m);
var _7o = 0, _7p = 0, _7q = 0;
var _7r = bsCarteSons(_7m), _7s = bsGapPlans(_7n, _7r), _7t = Number(_7m.timebase) / 254016000000, _7u, _7v, _7w, _7x = [], _7y = [];
for (_7u = 0; _7u < _7s.length; _7u++) if (_7s[_7u].label.charAt(0) === "V") _7y = _7y.concat(_7s[_7u].p.plan);
for (_7u = 0; _7u < _7m.videoTracks.numTracks; _7u++) for (_7v = 0; _7v < _7m.videoTracks[_7u].clips.numItems; _7v++) {
var _7z = _7m.videoTracks[_7u].clips[_7v]; if (!rtEstRed(_7z)) continue;
var _80 = _7z.start.seconds, _81 = _7z.end.seconds, _82 = null, _83 = null;
for (_7w = 0; _7w < _7y.length; _7w++) {
if (_7y[_7w].d >= _80 - _7t / 2 && _7y[_7w].d < Math.min(_81, _80 + 12.5 * _7t) && (!_82 || _7y[_7w].d < _82.d)) _82 = _7y[_7w];
if (_7y[_7w].d <= _80 && _7y[_7w].f > _80) _83 = _7y[_7w];
}
_82 = _82 || _83; if (_82) _7x.push({ item: _7z, y: _80, shift: _82.shift });
}
_7x.sort(function (_87, _88) { return _87.y - _88.y; });
for (_7u = 0; _7u < _7s.length; _7u++) if (_7s[_7u].label.charAt(0) === "V") for (_7v = 0; _7v < _7s[_7u].p.plan.length; _7v++) _7s[_7u].p.plan[_7v].sons = bsLies(_7s[_7u].p.plan[_7v].item, _7r);
for (_7u = 0; _7u < _7s.length; _7u++) {
var _84 = _7s[_7u].p;
if (_84.gaps === 0) continue;
for (_7v = 0; _7v < _84.plan.length; _7v++) {
var _85 = _84.plan[_7v], _86 = _85.sons || [];
_85.item.move(_85.shift);
for (_7w = 0; _7w < _86.length; _7w++) if (Math.abs(_86[_7w].start.seconds - _85.d) < _7t / 2) _86[_7w].move(_85.shift);
}
_7o += _84.gaps;
_7p += _84.recovered;
_7q++;
}
for (_7u = 0; _7u < _7x.length; _7u++) _7x[_7u].item.move(_7x[_7u].shift);
if (_7o === 0) return "ERR:no_gaps";
return "OK:" + _7o + " vide(s) ferme(s) sur " + _7q + " piste(s), " + (Math.round(_7p * 100) / 100) + "s recuperes";
} catch (_89) {
return "ERR:" + _89.toString();
}
}
var BS_DIR = (function () {
try { return File($.fileName).parent.fsName; } catch (_8a) { return ""; }
})();
function bsTrouveCadences() {
var _8b = [];
if (BS_DIR) _8b.push(BS_DIR + "/cadences.txt");
try {
_8b.push(Folder.userData.fsName + "/Adobe/CEP/extensions/ClaudePanel/cadences.txt");
} catch (_8e) {}
_8b.push("F:/CLAUDE/PREMIERE/ClaudePanel/cadences.txt");
for (var _8c = 0; _8c < _8b.length; _8c++) {
var _8d = new File(_8b[_8c]);
if (_8d.exists) return { file: _8d, tries: _8b.join(" | ") };
}
return { file: null, tries: _8b.join(" | ") };
}
function bsLisCadences() {
var _8f = bsTrouveCadences();
if (!_8f.file) return { table: null, n: 0, err: "ERR:no_cadences_file:" + _8f.tries };
_8f.file.encoding = "UTF-8";
_8f.file.open("r");
var _8g = _8f.file.read();
_8f.file.close();
var _8h = {}, _8i = 0, _8j = _8g.split(/[\r\n]+/);
for (var _8k = 0; _8k < _8j.length; _8k++) {
var _8l = _8j[_8k];
if (!_8l || _8l.charAt(0) === "#") continue;
var _8m = _8l.lastIndexOf("=");
if (_8m < 1) continue;
_8h[_8l.substring(0, _8m).toUpperCase()] = _8l.substring(_8m + 1);
_8i++;
}
if (_8i === 0) return { table: null, n: 0, err: "ERR:cadences_vide" };
return { table: _8h, n: _8i, err: null };
}
function bsCadencesDiag() {
try {
var _8n = bsTrouveCadences();
if (!_8n.file) return "OK:INTROUVABLE. Cherche dans : " + _8n.tries;
var _8o = bsLisCadences();
return "OK:Trouve -> " + _8n.file.fsName + " (" + _8o.n + " rushs)";
} catch (_8p) {
return "ERR:" + _8p.toString();
}
}
function bsListeMedias() {
try {
var _8q = app.project.activeSequence;
if (!_8q) return "ERR:no_sequence";
var _8r = {}, _8s = [];
for (var _8t = 0; _8t < _8q.videoTracks.numTracks; _8t++) {
var _8u = _8q.videoTracks[_8t];
for (var _8v = 0; _8v < _8u.clips.numItems; _8v++) {
var _8w = "";
try { var _8x = _8u.clips[_8v].projectItem; if (_8x) _8w = String(_8x.getMediaPath()); } catch (_8y) {}
if (_8w && !_8r[_8w]) { _8r[_8w] = true; _8s.push(_8w); }
}
}
return "OK:" + _8s.join("\n");
} catch (_8z) {
return "ERR:" + _8z.toString();
}
}
function bsColorByCadence(_90, _91) {
try {
var _92 = bsLisCadences();
if (_92.err) return _92.err;
var _93 = _92.table;
var _94 = parseInt(_90, 10), _95 = parseInt(_91, 10);
if (isNaN(_94) || isNaN(_95)) return "ERR:bad_color";
var _96 = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_96 = ProjectItemType.BIN;
}
var _97 = 0, _98 = 0, _99 = 0, _9a = 0;
function _9b(_9d) {
if (!_9d) return "";
var _9e = String(_9d).replace(/\\/g, "/");
_9e = _9e.substring(_9e.lastIndexOf("/") + 1);
var _9f = _9e.lastIndexOf(".");
if (_9f > 0) _9e = _9e.substring(0, _9f);
return _9e.toUpperCase();
}
function _9c(_9g) {
var _9h = _9g.children;
for (var _9i = 0; _9i < _9h.numItems; _9i++) {
var _9j = _9h[_9i];
if (_9j.type === _96) { _9c(_9j); continue; }
var _9k = _93[_9b(_9j.name)];
if (_9k === undefined) {
try { _9k = _93[_9b(_9j.getMediaPath())]; } catch (_9l) {}
}
if (_9k === undefined) { _99++; continue; }
if (typeof _9j.setColorLabel !== "function") { _9a++; continue; }
if (_9k === "50")      { _9j.setColorLabel(_94); _97++; }
else if (_9k === "25") { _9j.setColorLabel(_95); _98++; }
else                   { _99++; }
}
}
_9c(app.project.rootItem);
if (_9a > 0 && _97 + _98 === 0) return "ERR:no_setcolorlabel";
return "OK:" + _97 + "/" + _98 + "/" + _99;
} catch (_9m) {
return "ERR:" + _9m.toString();
}
}
function bsMembres(_9n, _9o) {
var _9p = [];
try {
var _9q = _9n.reflect;
var _9r = [_9q.properties, _9q.methods];
for (var _9s = 0; _9s < _9r.length; _9s++) {
var _9t = _9r[_9s];
if (!_9t) continue;
for (var _9u = 0; _9u < _9t.length; _9u++) {
var _9v = String(_9t[_9u].name);
if (!_9o || _9o.test(_9v)) _9p.push(_9v);
}
}
} catch (_9w) {}
return _9p;
}
function bsDiagLabelApi() {
try {
var _9x = app.project.activeSequence;
if (!_9x) return "ERR:no_sequence";
var _9y = null;
for (var _9z = 0; _9z < _9x.videoTracks.numTracks && !_9y; _9z++) {
var _a0 = _9x.videoTracks[_9z];
if (_a0.clips.numItems > 0) _9y = _a0.clips[0];
}
if (!_9y) return "ERR:no_clip";
var _a1 = [];
_a1.push("TrackItem « " + _9y.name + " » :");
_a1.push("  setColorLabel = " + (typeof _9y.setColorLabel)
+ " | getColorLabel = " + (typeof _9y.getColorLabel)
+ " | setSelected = " + (typeof _9y.setSelected));
var _a2 = bsMembres(_9y, /color|label|etiquette/i);
_a1.push("  membres couleur/label : " + (_a2.length ? _a2.join(", ") : "aucun"));
var _a3 = bsMembres(_9y, null);
_a1.push("  TOUS les membres (" + _a3.length + ") : " + (_a3.length ? _a3.join(", ") : "reflexion indisponible"));
try {
app.enableQE();
var _a4 = qe.project.getActiveSequence();
if (_a4) {
var _a5 = null;
for (var _a6 = 0; _a6 < _a4.numVideoTracks && !_a5; _a6++) {
var _a7 = _a4.getVideoTrackAt(_a6);
if (_a7 && _a7.numItems > 0) {
for (var _a8 = 0; _a8 < _a7.numItems && !_a5; _a8++) {
var _a9 = _a7.getItemAt(_a8);
if (_a9 && String(_a9.type) !== "Empty") _a5 = _a9;
}
}
}
if (_a5) {
_a1.push("QE item « " + _a5.name + " » (type " + _a5.type + ") :");
_a1.push("  setColorLabel = " + (typeof _a5.setColorLabel));
var _aa = bsMembres(_a5, /color|label|etiquette/i);
_a1.push("  membres couleur/label : " + (_aa.length ? _aa.join(", ") : "aucun"));
var _ab = bsMembres(_a5, null);
_a1.push("  TOUS les membres QE (" + _ab.length + ") : " + (_ab.length ? _ab.join(", ") : "reflexion indisponible"));
} else {
_a1.push("QE : aucun item trouve.");
}
} else {
_a1.push("QE : sequence inaccessible.");
}
} catch (_ac) {
_a1.push("QE : indisponible (" + _ac.toString() + ")");
}
return "OK:" + _a1.join("\n");
} catch (_ad) {
return "ERR:" + _ad.toString();
}
}
function bsColorTimeline(_ae, _af) {
try {
var _ag = app.project.activeSequence;
if (!_ag) return "ERR:no_sequence";
var _ah = bsLisCadences();
if (_ah.err) return _ah.err;
var _ai = _ah.table;
var _aj = parseInt(_ae, 10), _ak = parseInt(_af, 10);
if (isNaN(_aj) || isNaN(_ak)) return "ERR:bad_color";
function _al(_ba) {
if (!_ba) return "";
var _bb = String(_ba).replace(/\\/g, "/");
_bb = _bb.substring(_bb.lastIndexOf("/") + 1);
var _bc = _bb.lastIndexOf(".");
if (_bc > 0) _bb = _bb.substring(0, _bc);
return _bb.toUpperCase();
}
function _am(_bd) {
var _be;
try {
var _bf = _bd.projectItem;
if (_bf) {
_be = _ai[_al(_bf.name)];
if (_be === undefined) {
try { _be = _ai[_al(_bf.getMediaPath())]; } catch (_bg) {}
}
}
} catch (_bh) {}
if (_be === undefined) _be = _ai[_al(_bd.name)];
return _be;
}
var _an = 0, _ao = 0, _ap = 0, _aq = "aucune";
var _ar = false;
for (var _as = 0; _as < _ag.videoTracks.numTracks && !_ar; _as++) {
var _at = _ag.videoTracks[_as];
if (_at.clips.numItems > 0 && typeof _at.clips[0].setColorLabel === "function") _ar = true;
}
if (_ar) {
_aq = "TrackItem";
for (var _au = 0; _au < _ag.videoTracks.numTracks; _au++) {
var _av = _ag.videoTracks[_au];
for (var _aw = 0; _aw < _av.clips.numItems; _aw++) {
var _ax = _av.clips[_aw];
var _ay = _am(_ax);
if (_ay === "50")      { _ax.setColorLabel(_aj); _an++; }
else if (_ay === "25") { _ax.setColorLabel(_ak); _ao++; }
else                   { _ap++; }
}
}
return "OK:" + _an + "/" + _ao + "/" + _ap + "/" + _aq;
}
app.enableQE();
var _az = qe.project.getActiveSequence();
if (!_az) return "ERR:qe_no_sequence";
var _b0 = false;
for (var _b1 = 0; _b1 < _az.numVideoTracks && !_b0; _b1++) {
var _b2 = _az.getVideoTrackAt(_b1);
if (!_b2) continue;
for (var _b3 = 0; _b3 < _b2.numItems && !_b0; _b3++) {
var _b4 = _b2.getItemAt(_b3);
if (_b4 && typeof _b4.setColorLabel === "function") _b0 = true;
}
}
if (!_b0) return "ERR:no_timeline_label_api";
_aq = "QE";
for (var _b5 = 0; _b5 < _az.numVideoTracks; _b5++) {
var _b6 = _az.getVideoTrackAt(_b5);
if (!_b6) continue;
for (var _b7 = 0; _b7 < _b6.numItems; _b7++) {
var _b8 = _b6.getItemAt(_b7);
if (!_b8 || String(_b8.type) === "Empty") continue;
var _b9 = _ai[_al(_b8.name)];
if (_b9 === "50")      { _b8.setColorLabel(_aj); _an++; }
else if (_b9 === "25") { _b8.setColorLabel(_ak); _ao++; }
else                    { _ap++; }
}
}
return "OK:" + _an + "/" + _ao + "/" + _ap + "/" + _aq;
} catch (_bi) {
return "ERR:" + _bi.toString();
}
}
function bsSelectByCadence(_bj) {
try {
var _bk = app.project.activeSequence;
if (!_bk) return "ERR:no_sequence";
var _bl = (String(_bj) === "120" ||
String(_bj).toUpperCase() === "RALENTI");
var _bm = null;
if (!_bl) {
var _bn = bsLisCadences();
if (_bn.err) return _bn.err;
_bm = _bn.table;
}
function _bo(_c2) {
var _c3 = "";
try {
var _c4 = _c2.projectItem;
if (_c4) {
try { _c3 = String(_c4.getMediaPath()); } catch (_c5) {}
if (!_c3) _c3 = String(_c4.name);
}
} catch (_c6) {}
if (!_c3) _c3 = String(_c2.name);
return /\.mp4\s*$/i.test(_c3);
}
function _bp(_c7) {
if (!_c7) return "";
var _c8 = String(_c7).replace(/\\/g, "/");
_c8 = _c8.substring(_c8.lastIndexOf("/") + 1);
var _c9 = _c8.lastIndexOf(".");
if (_c9 > 0) _c8 = _c8.substring(0, _c9);
return _c8.toUpperCase();
}
function _bq(_ca) {
var _cb;
try {
var _cc = _ca.projectItem;
if (_cc) {
_cb = _bm[_bp(_cc.name)];
if (_cb === undefined) {
try { _cb = _bm[_bp(_cc.getMediaPath())]; } catch (_cd) {}
}
}
} catch (_ce) {}
if (_cb === undefined) _cb = _bm[_bp(_ca.name)];
return _cb;
}
var _br = null;
for (var _bs = 0; _bs < _bk.videoTracks.numTracks && !_br; _bs++) {
if (_bk.videoTracks[_bs].clips.numItems > 0) _br = _bk.videoTracks[_bs].clips[0];
}
if (!_br) return "ERR:no_clip";
if (typeof _br.setSelected !== "function") return "ERR:no_setselected";
var _bt = 0;
for (var _bu = 0; _bu < _bk.videoTracks.numTracks; _bu++) {
var _bv = _bk.videoTracks[_bu];
for (var _bw = 0; _bw < _bv.clips.numItems; _bw++) {
_bv.clips[_bw].setSelected(false, false);
}
}
for (var _bx = 0; _bx < _bk.videoTracks.numTracks; _bx++) {
var _by = _bk.videoTracks[_bx];
for (var _bz = 0; _bz < _by.clips.numItems; _bz++) {
var _c0 = _by.clips[_bz];
var _c1 = _bl ? _bo(_c0)
: (_bq(_c0) === String(_bj));
if (_c1) {
_c0.setSelected(true, true);
_bt++;
}
}
}
if (_bt === 0) return _bl ? "ERR:aucun_ralenti" : "ERR:aucun_clip_cadence";
return "OK:" + _bt;
} catch (_cf) {
return "ERR:" + _cf.toString();
}
}
function bsColorPreview() {
try {
var _cg = bsLisCadences();
if (_cg.err) return _cg.err;
var _ch = _cg.table, _ci = _cg.n;
var _cj = 2;
if (typeof ProjectItemType !== "undefined" && ProjectItemType.BIN !== undefined) {
_cj = ProjectItemType.BIN;
}
var _ck = 0, _cl = 0, _cm = 0;
function _cn(_cp) {
if (!_cp) return "";
var _cq = String(_cp).replace(/\\/g, "/");
_cq = _cq.substring(_cq.lastIndexOf("/") + 1);
var _cr = _cq.lastIndexOf(".");
if (_cr > 0) _cq = _cq.substring(0, _cr);
return _cq.toUpperCase();
}
function _co(_cs) {
var _ct = _cs.children;
for (var _cu = 0; _cu < _ct.numItems; _cu++) {
var _cv = _ct[_cu];
if (_cv.type === _cj) { _co(_cv); continue; }
var _cw = _ch[_cn(_cv.name)];
if (_cw === undefined) {
try { _cw = _ch[_cn(_cv.getMediaPath())]; } catch (_cx) {}
}
if (_cw === "50")      _ck++;
else if (_cw === "25") _cl++;
else                   _cm++;
}
}
_co(app.project.rootItem);
return "OK:" + _ck + "/" + _cl + "/" + _cm + "/" + _ci;
} catch (_cy) {
return "ERR:" + _cy.toString();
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
function rtJson(_cz) {
if (_cz === null || _cz === undefined) return "null";
if (typeof _cz === "number") return isFinite(_cz) ? String(_cz) : "null";
if (typeof _cz === "boolean") return _cz ? "true" : "false";
if (_cz instanceof Array) { var _d0 = []; for (var _d1 = 0; _d1 < _cz.length; _d1++) _d0.push(rtJson(_cz[_d1])); return "[" + _d0.join(",") + "]"; }
if (typeof _cz === "object") { var _d2 = []; for (var _d3 in _cz) if (_cz.hasOwnProperty(_d3)) _d2.push('"' + _d3 + '":' + rtJson(_cz[_d3])); return "{" + _d2.join(",") + "}"; }
return '"' + String(_cz).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
}
function rtEstRed(_d4) { return _d4.name.indexOf("RED ") === 0 && _d4.isAdjustmentLayer(); }
function rtFins() {
var _d5 = app.project.activeSequence, _d6 = [], _d7, _d8, _d9, _da; if (!_d5) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_d7 = 0; _d7 < _d5.videoTracks.numTracks; _d7++) for (_d8 = 0; _d8 < _d5.videoTracks[_d7].clips.numItems; _d8++) { _d9 = _d5.videoTracks[_d7].clips[_d8]; if (!rtEstRed(_d9)) continue; _da = _d9.components[0].properties[0]; _d6.push({ p: _d7, s: String(_d9.start.ticks), nom: _d9.name, deja: _da.isTimeVarying() ? 1 : 0, v: _d5.videoTracks[_d7].isLocked() ? 1 : 0 }); }
return rtJson({ id: _d5.sequenceID, fps: RT_TICKS / Number(_d5.timebase), L: _d6 });
}
function rtAdoucit(_db, _dc, _dd) {
var _de = app.project.activeSequence, _df = 0, _dg, _dh, _di, _dj, _dk, _dl, _dm, _dn, _do, _dp; if (!_de || _de.sequenceID !== _db) return "ERR:La séquence a changé, recommence."; _dl = Number(_de.timebase);
for (_dg = 0; _dg < _dc.length; _dg++) try {
_dj = null; for (_dh = 0; _dh < _de.videoTracks[_dc[_dg].p].clips.numItems; _dh++) if (String(_de.videoTracks[_dc[_dg].p].clips[_dh].start.ticks) === _dc[_dg].s) _dj = _de.videoTracks[_dc[_dg].p].clips[_dh];
if (!_dj || !rtEstRed(_dj)) continue; _dk = _dj.components[0].properties[0];
if (_dd) { _dk.setTimeVarying(false); _dk.setValue(100, true); _df++; continue; }
if (_dk.isTimeVarying() || Number(_dk.getValue()) < 99.9) continue; _dm = Math.round((Number(_dj.end.ticks) - Number(_dj.start.ticks)) / _dl); _dn = Math.min(_dc[_dg].n, _dm - 2); if (_dn < 2) continue;
_dk.setTimeVarying(true);
for (_di = 0; _di <= _dn; _di++) { _do = new Time(); _do.seconds = _dj.inPoint.seconds + (_dm - _dn + _di) * _dl / RT_TICKS; _dp = 1 - _di / _dn; _dk.addKey(_do); _dk.setValueAtKey(_do, 100 * _dp * _dp * (3 - 2 * _dp), _di === _dn); }
_df++;
} catch (_dq) { return "ERR:" + _dq.toString() + " (" + _df + " corrigées)"; }
return "OK:" + _df;
}
function rtT(_dr) { var _ds = new Time(); _ds.ticks = String(Math.round(_dr)); return _ds; }
function rtDossier(_dt) {
var _du = app.project.rootItem;
for (var _dv = 0; _dv < _du.children.numItems; _dv++) if (_du.children[_dv].name === RT_DOSSIER && _du.children[_dv].type === 2) return _du.children[_dv];
return _dt ? _du.createBin(RT_DOSSIER) : null;
}
function rtNomModele(_dw) { return "RED calque " + _dw.frameSizeHorizontal + "x" + _dw.frameSizeVertical; }
function rtModele(_dx) {
var _dy = rtDossier(false); if (!_dy) return null;
for (var _dz = 0; _dz < _dy.children.numItems; _dz++) if (_dy.children[_dz].name === rtNomModele(_dx) && _dy.children[_dz].isAdjustmentLayer()) return _dy.children[_dz];
return null;
}
function rtEtat() {
try {
var _e0 = app.project.activeSequence;
return rtJson({ projet: app.project.name, seq: _e0 ? _e0.name : null, w: _e0 ? Number(_e0.frameSizeHorizontal) : 0, h: _e0 ? Number(_e0.frameSizeVertical) : 0, fps: _e0 ? RT_TICKS / Number(_e0.timebase) : 0 });
} catch (_e1) { return rtJson({ err: _e1.toString() }); }
}
function rtAdj(_e2) { try { return _e2.isAdjustmentLayer(); } catch (_e3) { return false; } }
function rtOff(_e4) { try { return _e4.disabled === true; } catch (_e5) { return false; } }
function rtInfo(_e6) {
try {
var _e7 = app.project.activeSequence;
if (!_e7) return rtJson({ err: "Ouvre une séquence d'abord." });
var _e8 = Number(_e7.timebase), _e9 = RT_TICKS / _e8, _ea = _e6 ? Number(_e6) : Number(_e7.getPlayerPosition().ticks), _eb = _e8 * Math.round(_e9 * 0.5);
var _ec = null, _ed = [], _ee = -1, _ef = 0, _eg = 0, _eh, _ei, _ej, _ek, _el, _em;
for (_eh = _e7.videoTracks.numTracks - 1; _eh >= 0; _eh--) {
var _en = _e7.videoTracks[_eh]; if (_en.isMuted()) continue;
for (_ei = 0; _ei < _en.clips.numItems; _ei++) {
_ej = _en.clips[_ei]; _ek = Number(_ej.start.ticks); _el = Number(_ej.end.ticks); _em = Math.abs(_ek - _ea);
var _eo = _ea >= _ek && _ea < _el, _ep = Math.abs(_el - _ea) <= _eb;
if (_el > _eg && !rtEstRed(_ej)) _eg = _el;
if (!_eo && !_ep && _em > _eb) continue;
if (rtEstRed(_ej) || rtOff(_ej)) continue;
var _eq = rtAdj(_ej);
if (_eo) { if (_ee < 0) _ee = _eh; if (!_eq && !_ef) _ef = _el; }
if (_eq) continue;
if (_em <= _eb && (!_ec || _em < _ec.e - _e8 / 2)) _ec = { e: _em, piste: _eh, d: _ek, f: _el };
if (_ep) _ed.push({ e: Math.abs(_el - _ea), piste: _eh, f: _el });
}
}
if (!_ef) _ee = -1;
_ed.sort(function (_f0, _f1) { return _f0.e - _f1.e; });
for (var _er = 0; _er < _ed.length; _er++) {
var _es = _ed[_er]; if (_ec && !(_es.e < _e8 * 1.01 && _ec.e > _e8 * 1.01)) break;
var _et = null;
for (_eh = _es.piste - 1; _eh >= 0 && !_et; _eh--) {
if (_e7.videoTracks[_eh].isMuted()) continue;
for (_ei = 0; _ei < _e7.videoTracks[_eh].clips.numItems; _ei++) {
_ej = _e7.videoTracks[_eh].clips[_ei]; _ek = Number(_ej.start.ticks); _el = Number(_ej.end.ticks);
if (_ek < _es.f - _e8 / 2 && _el > _es.f + _e8 / 2 && !rtOff(_ej) && !rtAdj(_ej)) { _et = { e: _es.e, piste: _es.piste, d: _es.f, f: _el }; break; }
}
}
if (_et) { _ec = _et; break; }
}
var _eu = { fps: _e9, im: _e8, w: Number(_e7.frameSizeHorizontal), h: Number(_e7.frameSizeVertical), pos: String(_ea), sousPiste: _ee, apresIci: Math.round((_ef - _ea) / _e8), avant: 0, apres: 0, fin: String(_eg), modele: rtModele(_e7) ? true : false, sequence: _e7.name, id: _e7.sequenceID };
if (_ec) {
_eu.coupe = String(_ec.d); _eu.piste = _ec.piste; _eu.apres = Math.round((_ec.f - _ec.d) / _e8);
for (var _ev = _e7.videoTracks.numTracks - 1; _ev >= 0; _ev--) {
if (_e7.videoTracks[_ev].isMuted()) continue;
for (var _ew = 0; _ew < _e7.videoTracks[_ev].clips.numItems; _ew++) {
var _ex = _e7.videoTracks[_ev].clips[_ew], _ey = Number(_ex.start.ticks), _ez = Number(_ex.end.ticks);
if (_ey < _ec.d - _e8 / 2 && _ez >= _ec.d - _e8 / 2 && !rtEstRed(_ex) && !rtOff(_ex) && !rtAdj(_ex)) _eu.avant = Math.max(_eu.avant, Math.round((_ec.d - _ey) / _e8));
}
}
}
return rtJson(_eu);
} catch (_f2) { return rtJson({ err: _f2.toString() + " (ligne " + _f2.line + ")" }); }
}
function rtModeleExport(_f3) {
var _f4 = app.project.activeSequence, _f5 = _f4.sequenceID;
try {
app.enableQE();
var _f6 = app.project.rootItem, _f7 = {}, _f8;
for (_f8 = 0; _f8 < _f6.children.numItems; _f8++) _f7[_f6.children[_f8].nodeId] = 1;
qe.project.newTransparentVideo(Number(_f4.frameSizeHorizontal), Number(_f4.frameSizeVertical), Number(_f4.timebase), 1, 1);
var _f9 = null; for (_f8 = 0; _f8 < _f6.children.numItems; _f8++) if (!_f7[_f6.children[_f8].nodeId]) _f9 = _f6.children[_f8];
if (!_f9) return "ERR:Vidéo transparente non créée.";
_f9.name = rtNomModele(_f4);
app.project.createNewSequenceFromClips("RED_TMP", [_f9], app.project.rootItem);
var _fa = app.project.activeSequence; if (_fa.name !== "RED_TMP") return "ERR:Séquence temporaire non créée.";
_fa.exportAsProject(_f3);
app.project.deleteSequence(_fa);
var _fb = _f6.createBin("RED_TMP_BIN"); _f9.moveBin(_fb); _fb.deleteBin();
rtRetour(_f5);
return "OK:" + rtNomModele(app.project.activeSequence);
} catch (_fc) { rtRetour(_f5); return "ERR:" + _fc.toString() + " (ligne " + _fc.line + ")"; }
}
function rtRetour(_fd) { for (var _fe = 0; _fe < app.project.sequences.numSequences; _fe++) if (app.project.sequences[_fe].sequenceID === _fd) { app.project.activeSequence = app.project.sequences[_fe]; return; } }
function rtModeleImport(_ff) {
var _fg = app.project.activeSequence, _fh = _fg.sequenceID, _fi = rtNomModele(_fg);
try {
var _fj = rtDossier(true);
app.project.importFiles([_ff], true, _fj, false);
function _fk(_fn) { for (var _fo = _fn.children.numItems - 1; _fo >= 0; _fo--) { var _fp = _fn.children[_fo]; if (_fp.type === 2) _fk(_fp); else if (_fp.isSequence() && _fp.name === "RED_TMP") { for (var _fq = app.project.sequences.numSequences - 1; _fq >= 0; _fq--) if (app.project.sequences[_fq].projectItem.nodeId === _fp.nodeId) { app.project.deleteSequence(app.project.sequences[_fq]); break; } } else if (_fp.name === _fi && _fn !== _fj) _fp.moveBin(_fj); } }
_fk(_fj);
var _fl = app.project.rootItem; for (var _fm = _fl.children.numItems - 1; _fm >= 0; _fm--) if (_fl.children[_fm].name === _fi) _fl.children[_fm].moveBin(_fj);
rtRetour(_fh);
return rtModele(app.project.activeSequence) ? "OK" : "ERR:Calque modèle introuvable après import.";
} catch (_fr) { rtRetour(_fh); return "ERR:" + _fr.toString() + " (ligne " + _fr.line + ")"; }
}
function rtAutreCoupe(_fs, _ft, _fu, _fv) {
for (var _fw = 0; _fw < _fs.videoTracks.numTracks; _fw++) for (var _fx = 0; _fx < _fs.videoTracks[_fw].clips.numItems; _fx++) {
var _fy = _fs.videoTracks[_fw].clips[_fx], _fz = Number(_fy.start.ticks);
if (_fz >= _ft - _fv / 2 && _fz < _fu - _fv / 2 && _fy.name.indexOf("RED ") !== 0 && !rtAdj(_fy)) return true;
}
return false;
}
function rtEnleve(_g0, _g1) {
try {
var _g2 = app.project.activeSequence, _g3 = Number(_g2.timebase), _g4 = Number(_g0), _g5 = 0, _g6 = null;
for (var _g7 = 0; _g7 < _g2.videoTracks.numTracks; _g7++) for (var _g8 = _g2.videoTracks[_g7].clips.numItems - 1; _g8 >= 0; _g8--) {
var _g9 = _g2.videoTracks[_g7].clips[_g8]; if (!rtEstRed(_g9)) continue;
if (Number(_g9.start.ticks) <= _g4 + _g3 / 2 && Number(_g9.end.ticks) > _g4 + _g3 / 2) { if (_g1) { if (_g4 - Number(_g9.start.ticks) < RT_TICKS * 0.6 && !rtAutreCoupe(_g2, Number(_g9.start.ticks), _g4, _g3)) { _g9.remove(false, false); _g5++; } } else _g6 = _g9; }
}
var _ga = null, _gb = 0, _gc = _g2.getSelection ? _g2.getSelection() : null; for (_g8 = 0; !_g1 && _gc && _g8 < _gc.length; _g8++) if (_gc[_g8] && rtEstRed(_gc[_g8])) { _ga = _gc[_g8]; _gb++; } if (_gb === 1) _g6 = _ga;
if (_g6) { _g6.remove(false, false); _g5 = 1; }
return "OK:" + _g5;
} catch (_gd) { return "ERR:" + _gd.toString(); }
}
function rtSelection() {
try {
var _ge = app.project.activeSequence, _gf = _ge ? _ge.getSelection() : null, _gg = null, _gh = 0, _gi, _gj, _gk;
for (_gi = 0; _gf && _gi < _gf.length; _gi++) if (_gf[_gi] && rtEstRed(_gf[_gi])) { _gg = _gf[_gi]; _gh++; }
if (_gh !== 1) return rtJson({ n: _gh, tout: _gf ? _gf.length : 0 });
for (_gj = 0; _gj < _ge.videoTracks.numTracks; _gj++) for (_gk = 0; _gk < _ge.videoTracks[_gj].clips.numItems; _gk++) {
var _gl = _ge.videoTracks[_gj].clips[_gk];
if (_gl.nodeId === _gg.nodeId) return rtJson({ n: 1, id: _ge.sequenceID, nom: _gl.name, start: String(_gl.start.ticks), piste: _gj, im: Number(_ge.timebase) });
}
return rtJson({ n: 0 });
} catch (_gm) { return rtJson({ n: 0, err: _gm.toString() }); }
}
var RT_REPERE = 4004;
function rtRepere(_gn) {
try {
var _go = _gn.getMarkers(), _gp = _go.getFirstMarker(); while (_gp) { if (Math.abs(_gp.start.seconds - RT_REPERE) < 0.001) return; _gp = _go.getNextMarker(_gp); }
_gp = _go.createMarker(RT_REPERE); _gp.name = "COUPE"; _gp.setColorByIndex(4);
} catch (_gq) {}
}
function rtDebuts() {
try {
var _gr = app.project.activeSequence, _gs = [], _gt = {}, _gu, _gv, _gw, _gx; if (!_gr) return rtJson({ err: "Ouvre une séquence d'abord." });
for (_gu = 0; _gu < _gr.videoTracks.numTracks; _gu++) { if (_gr.videoTracks[_gu].isMuted()) continue; for (_gv = 0; _gv < _gr.videoTracks[_gu].clips.numItems; _gv++) { _gw = _gr.videoTracks[_gu].clips[_gv]; if (!_gw.isSelected() || !coFilme(_gw)) continue; _gx = String(_gw.start.ticks); if (!_gt[_gx]) { _gt[_gx] = 1; _gs.push(_gx); } } }
_gs.sort(function (_gy, _gz) { return Number(_gy) - Number(_gz); });
return rtJson({ id: _gr.sequenceID, pos: String(_gr.getPlayerPosition().ticks), debuts: _gs });
} catch (_h0) { return rtJson({ err: _h0.toString() }); }
}
function rtEnleveSerie(_h1, _h2) {
try {
var _h3 = app.project.activeSequence, _h4 = 0, _h5, _h6, _h7; if (!_h3 || _h3.sequenceID !== _h1) return "ERR:Reviens sur la séquence de la série.";
for (_h5 = 0; _h5 < _h2.length; _h5++) { if (_h2[_h5][0] >= _h3.videoTracks.numTracks) continue; _h7 = _h3.videoTracks[_h2[_h5][0]].clips; for (_h6 = _h7.numItems - 1; _h6 >= 0; _h6--) if (rtEstRed(_h7[_h6]) && String(_h7[_h6].start.ticks) === String(_h2[_h5][1])) { _h7[_h6].remove(false, false); _h4++; break; } }
return "OK:" + _h4;
} catch (_h8) { return "ERR:" + _h8.toString(); }
}
function rtPose(_h9) {
var _ha = null;
try {
var _hb = app.project.activeSequence, _hc = Number(_hb.timebase), _hd = Number(_h9.cible), _he, _hf, _hg;
if (_h9.seq && _h9.seq !== _hb.sequenceID) return "ERR:La séquence a changé : double-clique sur la transition.";
var _hh = rtModele(_hb); if (!_hh) return "ERR:Calque modèle absent.";
app.enableQE();
var _hi = qe.project.getVideoEffectList(), _hj = {}, _hk = [];
for (_he = 0; _he < _hi.length; _he++) _hj[(typeof _hi[_he] === "string") ? _hi[_he] : _hi[_he].name] = 1;
for (_he = 0; _he < _h9.effets.length; _he++) {
var _hl = RT_FX[_h9.effets[_he].n][1], _hm = null; for (_hf = 0; _hf < _hl.length && !_hm; _hf++) if (_hj[_hl[_hf]]) _hm = _hl[_hf];
if (!_hm) return "ERR:Effet absent de ce Premiere : " + _hl[0]; _hk.push(_hm);
}
var _hn = null;
if (_h9.ancien && _hb.videoTracks.numTracks > _h9.ancien.piste) { var _ho = _hb.videoTracks[_h9.ancien.piste].clips; for (_he = 0; _he < _ho.numItems; _he++) if (String(_ho[_he].start.ticks) === String(_h9.ancien.start) && rtEstRed(_ho[_he])) _hn = _ho[_he]; }
if (_hn) _hn.remove(false, false);
var _hp = _hd + _h9.de * _hc, _hq = _hd + _h9.a * _hc, _hr = -1;
function _hs(_if) { var _ig = _hb.videoTracks[_if].clips; for (var _ih = 0; _ih < _ig.numItems; _ih++) if (Number(_ig[_ih].start.ticks) < _hq - _hc / 2 && Number(_ig[_ih].end.ticks) > _hp + _hc / 2) return true; return false; }
function _ht(_ii) { var _ij = _hb.videoTracks[_ii]; return !_ij.isLocked() && !_ij.isMuted(); }
if (_hn && _h9.ancien.piste > _h9.piste && _h9.ancien.piste < _hb.videoTracks.numTracks && _ht(_h9.ancien.piste) && !_hs(_h9.ancien.piste)) _hr = _h9.ancien.piste;
var _hu = _h9.piste, _hv = 0; for (_he = _h9.piste + 1; _he < _hb.videoTracks.numTracks; _he++) for (_hf = 0; _hf < _hb.videoTracks[_he].clips.numItems; _hf++) { var _hw = _hb.videoTracks[_he].clips[_hf]; if (Number(_hw.start.ticks) < _hq - _hc / 2 && Number(_hw.end.ticks) > _hp + _hc / 2 && rtEstRed(_hw)) { _hu = _he; _hv++; } }
for (var _hx = _hu + 1; _hx < _hb.videoTracks.numTracks && _hr < 0; _hx++) if (_ht(_hx) && !_hs(_hx)) _hr = _hx;
if (_hr < 0) {
var _hy = _hb.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _hy, 0);
if (_hb.videoTracks.numTracks <= _hy) return "ERR:Ajoute une piste vidéo libre au-dessus."; _hr = _hy;
}
rtRepere(_hh); _hh.setInPoint(RT_REPERE + (_hp - _hd) / RT_TICKS, 4); _hh.setOutPoint(RT_REPERE + (_hq - _hd) / RT_TICKS, 4);
var _hz = _hb.videoTracks[_hr]; _hz.overwriteClip(_hh, rtT(_hp));
for (_hg = 0; _hg < _hz.clips.numItems; _hg++) if (Math.abs(Number(_hz.clips[_hg].start.ticks) - _hp) < _hc / 2) _ha = _hz.clips[_hg];
if (!_ha) return "ERR:Calque non posé.";
if (Math.abs(Number(_ha.end.ticks) - _hq) > _hc / 2) _ha.end = rtT(_hq);
_ha.name = _h9.nom;
var _i0 = qe.project.getActiveSequence().getVideoTrackAt(_hr), _i1 = null;
for (_hg = 0; _hg < _i0.numItems; _hg++) { var _i2 = _i0.getItemAt(_hg); if (_i2 && _i2.type === "Clip" && String(_i2.start.ticks) === String(_ha.start.ticks)) { _i1 = _i2; break; } }
if (!_i1) { _ha.remove(false, false); return "ERR:Calque introuvable."; }
for (_he = 0; _he < _hk.length; _he++) _i1.addVideoEffect(qe.project.getVideoEffectByName(_hk[_he]));
var _i3 = _hk.length, _i4 = _ha.inPoint.seconds, _i5 = 0;
for (_he = 0; _he < _i3; _he++) {
var _i6 = _h9.effets[_he], _i7 = _ha.components[2 + _i3 - 1 - _he];
if (!_i7 || _i7.matchName !== RT_FX[_i6.n][0]) { _ha.remove(false, false); return "ERR:Ordre des effets inattendu (" + _i6.n + ")."; }
for (_hf = 0; _hf < _i6.fixe.length; _hf++) { var _i8 = _i6.fixe[_hf][1]; _i7.properties[_i6.fixe[_hf][0]].setValue(_i8 === "oui" ? true : (_i8 === "non" ? false : _i8), false); }
for (_hf = 0; _hf < _i6.anim.length; _hf++) {
var _i9 = _i7.properties[_i6.anim[_hf][0]], _ia = _i6.anim[_hf][1];
if (_ia.length === 1) { _i9.setValue(_ia[0][1], false); continue; }
_i9.setTimeVarying(true);
for (_hg = 0; _hg < _ia.length; _hg++) { var _ib = new Time(); _ib.seconds = _i4 + (_ia[_hg][0] - _h9.de) / _h9.fps; _i9.addKey(_ib); _i9.setValueAtKey(_ib, _ia[_hg][1], false); _i5++; }
}
}
if (_h9.fondu) { var _ic = _ha.components[0].properties[0]; _ic.setTimeVarying(true); for (_hg = 0; _hg < _h9.fondu.length; _hg++) { var _id = new Time(); _id.seconds = _i4 + (_h9.fondu[_hg][0] - _h9.de) / _h9.fps; _ic.addKey(_id); _ic.setValueAtKey(_id, _h9.fondu[_hg][1], false); } }
try { var _ie = _hb.getSelection(); for (_he = 0; _ie && _he < _ie.length; _he++) _ie[_he].setSelected(false, false); _ha.setSelected(false, true); } catch (_ik) {}
return "OK:" + _i5 + "/" + _hr + "/" + _ha.start.ticks + "/" + (_hn ? 0 : _hv);
} catch (_il) { try { if (_ha) _ha.remove(false, false); } catch (_im) {} return "ERR:" + _il.toString() + " (ligne " + _il.line + ")"; }
}
var RT_SUITE = {};
function rtPetit(_in) {
var _io = Number(_in.frameSizeHorizontal), _ip = Number(_in.frameSizeVertical), _iq = 960 / Math.max(_io, _ip), _ir = Math.round(_io * _iq / 2) * 2, _is = Math.round(_ip * _iq / 2) * 2, _it = "p" + _ir + "x" + _is, _iu = rtPreset("jpg"), _iv, _iw, _ix; if (_iq >= 1 || !_iu) return _iu;
if (RT_SUITE[_it] === null) return _iu; if (RT_SUITE[_it] && new File(RT_SUITE[_it]).exists) return RT_SUITE[_it];
function _iy(_iz, _j0) { var _j1 = _iw.indexOf(">" + _iz + "<"), _j2 = _iw.lastIndexOf("<ParamValue>", _j1), _j3 = _iw.lastIndexOf("<ExporterParam ", _j1); if (_j1 < 0 || _j2 < _j3) throw new Error(_iz); _iw = _iw.substring(0, _j2 + 12) + _j0 + _iw.substring(_iw.indexOf("</ParamValue>", _j2)); }
try {
_iv = new File(_iu); _iv.encoding = "UTF-8"; _iv.open("r"); _iw = _iv.read(); _iv.close(); if (_iw.indexOf('Checksum="546147725">fwAAAA==<') < 0) throw new Error("format"); _iw = _iw.replace('Checksum="546147725">fwAAAA==<', 'Checksum="3062730125">fgAAAA==<'); _iy("ADBEVideoWidth", _ir); _iy("ADBEVideoHeight", _is);
_ix = new File(Folder.temp.fsName + "/red-suite-" + _ir + "x" + _is + ".epr"); _ix.encoding = "UTF-8"; _ix.open("w"); _ix.write(_iw); _ix.close(); return RT_SUITE[_it] = _ix.exists && _ix.length > 1000 ? _ix.fsName : null;
} catch (_j4) { RT_SUITE[_it] = null; return _iu; }
}
function rtPreset(_j5) {
if (RT_SUITE[_j5] !== undefined) return RT_SUITE[_j5];
var _j6 = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""), _j7 = [_j6 + "/MediaIO", _j6 + "/Contents/MediaIO", _j6.replace(/\/[^\/]*$/, "") + "/MediaIO", _j6.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"], _j8 = _j5 === "png" ? "3F3F3F3F_504E4720/PNG" : "3F3F3F3F_4A504547/JPEG", _j9, _ja;
for (_j9 = 0; _j9 < _j7.length; _j9++) { _ja = new File(_j7[_j9] + "/systempresets/" + _j8 + " Sequence (Match Source).epr"); if (_ja.exists) return RT_SUITE[_j5] = _ja.fsName; }
return RT_SUITE[_j5] = rtCherche(_j7, _j5);
}
function rtCherche(_jb, _jc) {
var _jd, _je, _jf, _jg, _jh = _jc === "png" ? "PNG" : "JPEG";
for (_jd = 0; _jd < _jb.length; _jd++) try { _jf = new Folder(_jb[_jd] + "/systempresets"); if (!_jf.exists) continue; _jf = _jf.getFiles(); for (_je = 0; _je < _jf.length; _je++) { if (!(_jf[_je] instanceof Folder)) continue; _jg = _jf[_je].getFiles(_jh + " Sequence (Match Source)*.epr"); if (_jg.length) return _jg[0].fsName; } } catch (_ji) {}
return null;
}
function rtBilan() {
var _jj = app.project.activeSequence, _jk = ["premiere " + app.version, "systeme " + $.os, "chemin " + app.path, "suite " + rtPreset("jpg")];
if (_jj) { _jk.push("petite suite " + rtPetit(_jj)); _jk.push("sequence " + _jj.frameSizeHorizontal + "x" + _jj.frameSizeVertical + " " + Math.round(RT_TICKS / Number(_jj.timebase) * 100) / 100 + " ips, " + _jj.videoTracks.numTracks + " pistes"); }
return _jk.join("\n");
}
function rtPile(_jl) { return _jl > 0 ? (Math.round(_jl * RT_TICKS) + .5) / RT_TICKS : _jl; }
function rtSuite(_jm, _jn, _jo, _jp, _jq, _jr) {
var _js = _jr ? rtPetit(_jm) : rtPreset(_jq), _jt = Number(_jm.timebase), _ju, _jv, _jw, _jx, _jy, _jz = true, _k0, _k1; if (!_js) return false;
for (_jw = 0; _jw < _jp.length && !_ju; _jw++) if (_jp[_jw]) _ju = new Folder(_jp[_jw] + "_s");
try {
if (!_ju.exists && !_ju.create()) return false; _k0 = Number(_jm.getInPoint()); _k1 = Number(_jm.getOutPoint());
try { _jm.setInPoint((_jn + _jt / 4) / RT_TICKS); _jm.setOutPoint((_jn + (_jo + .25) * _jt) / RT_TICKS);  _jm.exportAsMediaDirect(new File(_ju.fsName + "/im." + _jq).fsName, _js, 1); } catch (_k2) { _jz = false; }
try { _jm.setInPoint(rtPile(_k0)); _jm.setOutPoint(rtPile(_k1)); } catch (_k3) {}
_jv = _ju.getFiles("*." + _jq); _jv.sort(function (_k4, _k5) { return parseInt(_k4.name.replace(/\D/g, ""), 10) - parseInt(_k5.name.replace(/\D/g, ""), 10); });
if (_jr && !_jv.length && _js !== rtPreset(_jq)) { for (_jw in RT_SUITE) if (RT_SUITE[_jw] === _js) RT_SUITE[_jw] = null; return rtSuite(_jm, _jn, _jo, _jp, _jq); }
if (_jv.length !== _jo) _jz = false;
for (_jx = 0; _jx < _jv.length; _jx++) {
if (!_jz || !_jp[_jx]) { _jv[_jx].remove(); continue; }
_jy = new File(_jp[_jx] + "." + _jq); if (_jy.exists) _jy.remove(); if (!_jv[_jx].copy(_jy.fsName)) _jz = false; _jv[_jx].remove();
}
_ju.remove(); return _jz;
} catch (_k6) { return false; }
}
function rtPhotoPng(_k7) {
var _k8 = app.project.activeSequence; if (rtSuite(_k8, Number(_k8.getPlayerPosition().ticks), 1, [_k7], "png")) return;
var _k9 = new File(_k7).fsName, _ka = new File(_k9 + ".png"), _kb = [_k9, _k9 + ".png", _k7], _kc, _kd, _ke, _kf, _kg; if (_ka.exists) _ka.remove(); app.enableQE();
for (_kc = 0; _kc < _kb.length; _kc++) {
try { var _kh = qe.project.getActiveSequence(); _kh.exportFramePNG(_kh.CTI.timecode, _kb[_kc]); } catch (_ki) { if (_kc === _kb.length - 1) throw _ki; }
for (_kd = 0; _kd < 8; _kd++) {
if (_ka.exists && _ka.length > 0) return;
_kf = [_k9, _k9 + ".png.png"]; for (_ke = 0; _ke < 2; _ke++) { _kg = new File(_kf[_ke]); if (_kg.exists && _kg.length > 0 && _kg.rename(_ka.name)) return; }
$.sleep(60);
}
}
throw new Error("Premiere n'a pas écrit l'image dans " + _ka.parent.fsName);
}
function rtImages(_kj) {
var _kk = app.project.activeSequence, _kl = null, _km = [];
function _kn() { for (var _kw = 0; _kw < _km.length; _kw++) _km[_kw].disabled = false; if (_kl !== null) _kk.setPlayerPosition(String(_kl)); }
try {
var _ko = eval("(" + rtInfo() + ")"); if (_ko.err) return "ERR:" + _ko.err; if (!_ko.coupe) { if (_ko.sousPiste < 0) return "ERR:pas de plan"; _ko.coupe = _ko.pos; }
for (var _kp = 0; _kp < _kk.videoTracks.numTracks; _kp++) for (var _kq = 0; _kq < _kk.videoTracks[_kp].clips.numItems; _kq++) { var _kr = _kk.videoTracks[_kp].clips[_kq]; if (rtEstRed(_kr) && !_kr.disabled && Math.abs(Number(_kr.start.ticks) - Number(_ko.coupe)) < RT_TICKS * 20) { _kr.disabled = true; _km.push(_kr); } }
app.enableQE(); _kl = _kk.getPlayerPosition().ticks;
var _ks = Number(_kk.timebase), _kt = Number(_ko.coupe);
var _ku = [_kt - _ks * Math.max(1, Math.min(Math.round(_ko.fps * .28), _ko.avant - 1)), _kt + _ks * Math.max(0, Math.min(Math.round(_ko.fps * .8), _ko.apres - 2))];
if (_ko.avant < 1) _ku[0] = _ku[1];
for (var _kv = 0; _kv < 2; _kv++) { _kk.setPlayerPosition(String(Math.round(_ku[_kv]))); rtPhotoPng(_kj + "/red-apercu-" + (_kv ? "b" : "a")); }
_kn();
return "OK";
} catch (_kx) { _kn(); return "ERR:" + _kx.toString(); }
}
var CO_NOM = "COLORI RED", CO_LUM = "AE.ADBE Lumetri", CO_CDL = "AE.ADBE AEASCCDL";
var CO_MARQUE = 37;
var CO_BASE = "COLORI 709";
function coEstBase(_ky) { return _ky.name.indexOf(CO_BASE) === 0 && rtAdj(_ky); }
function coEstStyle(_kz) { return _kz.name.indexOf(CO_NOM) === 0 && rtAdj(_kz); }
function coNotre(_l0) {
for (var _l1 = 0; _l1 < _l0.components.numItems; _l1++) { var _l2 = _l0.components[_l1]; if (_l2.matchName !== CO_LUM) continue; try { if (Math.abs(Number(_l2.properties[113].getValue()) - CO_MARQUE) < 0.01) return _l2; } catch (_l3) {} }
return null;
}
function coPlan(_l4, _l5) { var _l6 = app.project.activeSequence.videoTracks[_l4]; if (!_l6) return null; for (var _l7 = 0; _l7 < _l6.clips.numItems; _l7++) if (String(_l6.clips[_l7].start.ticks) === String(_l5)) return _l6.clips[_l7]; return null; }
function coQe(_l8, _l9) { app.enableQE(); var _la = qe.project.getActiveSequence().getVideoTrackAt(_l8); for (var _lb = 0; _lb < _la.numItems; _lb++) { var _lc = _la.getItemAt(_lb); if (_lc && _lc.type === "Clip" && String(_lc.start.ticks) === String(_l9)) return _lc; } return null; }
function coEffet(_ld) { app.enableQE(); var _le = qe.project.getVideoEffectList(), _lf, _lg; for (_lg = 0; _lg < _ld.length; _lg++) for (_lf = 0; _lf < _le.length; _lf++) if ((typeof _le[_lf] === "string" ? _le[_lf] : _le[_lf].name) === _ld[_lg]) return _ld[_lg]; return null; }
function coFilme(_lh) {
if (rtAdj(_lh) || rtOff(_lh) || rtEstRed(_lh) || lumEst(_lh) || poEst(_lh)) return false;
try { var _li = _lh.projectItem; if (!_li) return false; return _li.isSequence() || _li.getMediaPath() !== ""; } catch (_lj) { return false; }
}
function coListe(_lk) {
try {
var _ll = app.project.activeSequence; if (!_ll) return rtJson({ err: "Ouvre une séquence d'abord." });
var _lm = [], _ln, _lo, _lp = 0, _lq = null, _lr = null;
for (_ln = 0; _ln < _ll.videoTracks.numTracks; _ln++) {
var _ls = _ll.videoTracks[_ln];
for (_lo = 0; _lo < _ls.clips.numItems; _lo++) {
var _lt = _ls.clips[_lo]; if (coEstStyle(_lt)) { _lq = _lt.name; continue; } if (coEstBase(_lt)) { _lr = Math.round(_lt.components[0].properties[0].getValue()); continue; }
if (!coFilme(_lt)) continue; if (Number(_lt.end.ticks) > _lp) _lp = Number(_lt.end.ticks);
if (_ls.isMuted() || _ls.isLocked() || (_lk && !_lt.isSelected())) continue;
_lm.push({ p: _ln, s: String(_lt.start.ticks), e: String(_lt.end.ticks), nom: _lt.name, m: _lt.projectItem.nodeId, fait: coNotre(_lt) ? true : false });
}
}
_lm.sort(function (_lu, _lv) { return Number(_lu.s) - Number(_lv.s) || _lu.p - _lv.p; });
return rtJson({ id: _ll.sequenceID, nom: _ll.name, w: Number(_ll.frameSizeHorizontal), h: Number(_ll.frameSizeVertical), pos: String(_ll.getPlayerPosition().ticks), fin: String(_lp), style: _lq, base: _lr, modele: rtModele(_ll) ? true : false, plans: _lm });
} catch (_lw) { return rtJson({ err: _lw.toString() + " (ligne " + _lw.line + ")" }); }
}
function coEcrit(_lx, _ly, _lz, _m0) {
var _m1 = coNotre(_lx), _m2;
if (!_m1) {
var _m3 = _lx.components.numItems, _m4 = coEffet(["Couleur Lumetri", "Lumetri Color"]), _m5 = coQe(_ly, _lz);
if (!_m4 || !_m5) return "ERR:Effet Couleur Lumetri introuvable.";
_m5.addVideoEffect(qe.project.getVideoEffectByName(_m4));
if (_lx.components.numItems !== _m3 + 1 || _lx.components[2].matchName !== CO_LUM) return "ERR:Effet non posé.";
_m1 = _lx.components[2]; _m1.properties[113].setValue(CO_MARQUE, false);
if (!coNotre(_lx)) return "ERR:Effet non reconnu.";
}
for (_m2 = 0; _m2 < _m0.length; _m2++) _m1.properties[_m0[_m2][0]].setValue(_m0[_m2][1], false);
return "OK";
}
function coRegle(_m6, _m7, _m8, _m9) {
try { var _ma = app.project.activeSequence; if (!_ma || _ma.sequenceID !== _m6) return "ERR:La séquence a changé."; var _mb = coPlan(_m7, _m8); if (!_mb) return "ERR:Plan introuvable."; return coEcrit(_mb, _m7, _m8, _m9); } catch (_mc) { return "ERR:" + _mc.toString(); }
}
function coRendu(_md, _me, _mf, _mg, _mh) {
var _mi = app.project.activeSequence, _mj = [], _mk = "OK";
try {
if (!_mi || _mi.sequenceID !== _md) return "ERR:La séquence a changé."; var _ml = coPlan(_me, _mf); if (!_ml) return "ERR:Plan introuvable.";
if (_mg) { _mk = coEcrit(_ml, _me, _mf, _mg); if (_mk !== "OK") return _mk; }
var _mm = Number(_mi.timebase), _mn = Number(_ml.start.ticks) + Math.floor((Number(_ml.end.ticks) - Number(_ml.start.ticks)) / _mm / 2) * _mm;
for (var _mo = _me + 1; _mo < _mi.videoTracks.numTracks; _mo++) for (var _mp = 0; _mp < _mi.videoTracks[_mo].clips.numItems; _mp++) { var _mq = _mi.videoTracks[_mo].clips[_mp]; if (Number(_mq.start.ticks) <= _mn && Number(_mq.end.ticks) > _mn && !rtOff(_mq) && !coEstBase(_mq)) { _mq.disabled = true; _mj.push(_mq); } }
app.enableQE(); _mi.setPlayerPosition(String(_mn)); rtPhotoPng(_mh);
} catch (_ms) { _mk = "ERR:" + _ms.toString(); }
for (var _mr = 0; _mr < _mj.length; _mr++) try { _mj[_mr].disabled = false; } catch (_mt) {}
return _mk;
}
function coImage(_mu) {
var _mv = app.project.activeSequence, _mw = [], _mx = "OK", _my, _mz; if (!_mv) return "ERR:Ouvre une séquence d'abord.";
try {
for (_my = 0; _my < _mv.videoTracks.numTracks; _my++) for (_mz = 0; _mz < _mv.videoTracks[_my].clips.numItems; _mz++) { var _n0 = _mv.videoTracks[_my].clips[_mz]; if (coEstStyle(_n0) && !rtOff(_n0)) { _n0.disabled = true; _mw.push(_n0); } }
rtPhotoPng(_mu);
} catch (_n1) { _mx = "ERR:" + _n1.toString(); }
for (_mz = 0; _mz < _mw.length; _mz++) try { _mw[_mz].disabled = false; } catch (_n2) {}
return _mx;
}
function coPos() { try { var _n3 = app.project.activeSequence; return _n3 ? "OK:" + _n3.sequenceID + "|" + _n3.getPlayerPosition().ticks : "NON"; } catch (_n4) { return "NON"; } }
function coVue(_n5) { try { var _n6 = app.project.activeSequence; if (!_n6) return "NON"; app.enableQE(); lumPhoto(_n5); var _n7 = coTrouveStyle(_n6); return "OK:" + (_n7 && !rtOff(_n7.c) ? 1 : 0); } catch (_n8) { return "ERR:" + _n8.toString(); } }
function coVa(_n9) { try { app.project.activeSequence.setPlayerPosition(String(_n9)); return "OK"; } catch (_na) { return "ERR:" + _na.toString(); } }
function coEnleve(_nb) {
try {
var _nc = app.project.activeSequence, _nd = 0, _ne = 0, _nf, _ng, _nh; if (!_nc) return "ERR:Ouvre une séquence d'abord.";
for (_nf = 0; _nf < _nc.videoTracks.numTracks; _nf++) for (_ng = 0; _ng < _nc.videoTracks[_nf].clips.numItems; _ng++) {
var _ni = _nc.videoTracks[_nf].clips[_ng], _nj; if (rtAdj(_ni) || (_nb && !_ni.isSelected())) continue; _nj = coNotre(_ni); if (!_nj) continue;
var _nk = -1; for (_nh = 0; _nh < _ni.components.numItems; _nh++) if (_ni.components[_nh].matchName === CO_LUM) { _nk++; var _nl = _ni.components[_nh]; if (Math.abs(Number(_nl.properties[113].getValue()) - CO_MARQUE) < 0.01) break; }
var _nm = coQe(_nf, _ni.start.ticks), _nn = -1, _no = _ni.components.numItems;
for (_nh = 0; _nm && _nh < _nm.numComponents; _nh++) { var _np = _nm.getComponentAt(_nh); if (_np && /Lumetri/.test(String(_np.name))) { _nn++; if (_nn === _nk) { try { _np.remove(); } catch (_nr) {} break; } } }
if (_ni.components.numItems < _no && !coNotre(_ni)) { _nd++; continue; }
_nj = coNotre(_ni); if (_nj) { var _nq = [14, 15, 19, 20, 21, 22, 24]; for (_nh = 0; _nh < _nq.length; _nh++) _nj.properties[_nq[_nh]].setValue(0, false); _ne++; }
}
return "OK:" + _nd + "/" + _ne;
} catch (_ns) { return "ERR:" + _ns.toString() + " (ligne " + _ns.line + ")"; }
}
function coVoir(_nt) {
try { var _nu = app.project.activeSequence, _nv = 0; for (var _nw = 0; _nw < _nu.videoTracks.numTracks; _nw++) for (var _nx = 0; _nx < _nu.videoTracks[_nw].clips.numItems; _nx++) { var _ny = _nu.videoTracks[_nw].clips[_nx]; if (coEstStyle(_ny)) { _ny.disabled = !_nt; _nv++; } } return "OK:" + _nv; } catch (_nz) { return "ERR:" + _nz.toString(); }
}
function coLutCherche() { try { var _o0 = [Folder.myDocuments.fsName + "/LUT RED", Folder.desktop.fsName + "/Ressources/LUT conversion panasonic"], _o1, _o2; for (_o1 = 0; _o1 < _o0.length; _o1++) { var _o3 = new Folder(_o0[_o1]).getFiles("*.cube"), _o4 = null; for (_o2 = 0; _o3 && _o2 < _o3.length; _o2++) if (!/^\._/.test(_o3[_o2].name) && /v-?709/i.test(decodeURI(_o3[_o2].name)) && !_o4) _o4 = _o3[_o2]; if (_o4) return "OK:" + _o4.fsName; } return "OK:"; } catch (_o5) { return "OK:"; } }
function coBaseModele(_o6) { var _o7 = rtDossier(false); if (!_o7) return null; for (var _o8 = 0; _o8 < _o7.children.numItems; _o8++) if (_o7.children[_o8].name === _o6) return _o7.children[_o8]; return null; }
function coBasePret(_o9) { return coBaseModele(_o9) ? "OK:1" : "OK:0"; }
function coBaseImport(_oa, _ob) {
var _oc = app.project.activeSequence.sequenceID;
try {
var _od = rtDossier(true); app.project.importFiles([_oa], true, _od, false);
function _oe(_oh) { for (var _oi = _oh.children.numItems - 1; _oi >= 0; _oi--) { var _oj = _oh.children[_oi]; if (_oj.type === 2) _oe(_oj); else if (_oj.isSequence() && _oj.name === "RED_TMP") { for (var _ok = app.project.sequences.numSequences - 1; _ok >= 0; _ok--) if (app.project.sequences[_ok].projectItem.nodeId === _oj.nodeId) { app.project.deleteSequence(app.project.sequences[_ok]); break; } } else if (_oj.name === _ob && _oh !== _od) _oj.moveBin(_od); } }
_oe(_od); var _of = app.project.rootItem; for (var _og = _of.children.numItems - 1; _og >= 0; _og--) if (_of.children[_og].name === _ob) _of.children[_og].moveBin(_od);
rtRetour(_oc); return coBaseModele(_ob) ? "OK" : "ERR:Calque 709 introuvable après import.";
} catch (_ol) { rtRetour(_oc); return "ERR:" + _ol.toString() + " (ligne " + _ol.line + ")"; }
}
function coTrouveBase(_om) { for (var _on = 0; _on < _om.videoTracks.numTracks; _on++) for (var _oo = 0; _oo < _om.videoTracks[_on].clips.numItems; _oo++) if (coEstBase(_om.videoTracks[_on].clips[_oo])) return { c: _om.videoTracks[_on].clips[_oo], p: _on }; return null; }
function coBase(_op) {
var _oq = null;
try {
var _or = app.project.activeSequence, _os, _ot, _ou; if (!_or || _or.sequenceID !== _op.id) return "ERR:La séquence a changé."; var _ov = coTrouveBase(_or), _ow = _ov ? _ov.c : null, _ox = Number(_or.timebase), _oy = Number(_op.fin), _oz = _ov ? _ov.p : -1;
if (_op.nom && (!_ow || _ow.projectItem.name !== _op.nom)) {
var _p0 = coBaseModele(_op.nom), _p1 = -1; if (!_p0) return "ERR:Calque 709 absent."; if (!(_oy > 0)) return "ERR:La séquence est vide.";
if (_ow) { _ow.remove(false, false); _ow = null; }
else {
for (_ot = 0; _ot < _or.videoTracks.numTracks; _ot++) for (_os = 0; _os < _or.videoTracks[_ot].clips.numItems; _os++) { _ou = _or.videoTracks[_ot].clips[_os]; if (coFilme(_ou) && !/\.(png|psd|ai|tif|tiff|jpg|jpeg|gif|mogrt)$/i.test(_ou.projectItem.getMediaPath())) _p1 = _ot; }
if (_p1 < 0) return "ERR:Aucun plan filmé dans cette séquence."; _oz = _p1 + 1;
if (_oz >= _or.videoTracks.numTracks || _or.videoTracks[_oz].clips.numItems || _or.videoTracks[_oz].isLocked() || _or.videoTracks[_oz].isMuted()) { var _p2 = _or.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _oz, 0); if (_or.videoTracks.numTracks <= _p2 || _or.videoTracks[_oz].clips.numItems) return "ERR:Libère la piste vidéo juste au-dessus de tes plans."; }
}
_p0.setInPoint(0, 4); _p0.setOutPoint(_oy / RT_TICKS, 4); _or.videoTracks[_oz].overwriteClip(_p0, rtT(0)); for (_os = 0; _os < _or.videoTracks[_oz].clips.numItems; _os++) if (_or.videoTracks[_oz].clips[_os].projectItem.name === _op.nom) _ow = _or.videoTracks[_oz].clips[_os]; if (!_ow) return "ERR:Calque non posé."; _oq = _ow; _ow.name = CO_BASE + " " + _op.lut;
}
if (!_ow) return "ERR:Pose d'abord la base 709."; if (_oy > 0 && Math.abs(Number(_ow.end.ticks) - _oy) > _ox / 2) _ow.end = rtT(_oy);
_ow.components[0].properties[0].setValue(_op.dose, true); if (rtOff(_ow)) _ow.disabled = false; return "OK:" + (_oq ? 1 : 0);
} catch (_p3) { try { if (_oq) _oq.remove(false, false); } catch (_p4) {} return "ERR:" + _p3.toString() + " (ligne " + _p3.line + ")"; }
}
function coBaseEnleve() { try { var _p5 = app.project.activeSequence, _p6 = 0, _p7; while (_p6 < 20 && (_p7 = coTrouveBase(_p5))) { _p7.c.remove(false, false); _p6++; } return "OK:" + _p6; } catch (_p8) { return "ERR:" + _p8.toString(); } }
function coTrouveStyle(_p9) { for (var _pa = _p9.videoTracks.numTracks - 1; _pa >= 0; _pa--) for (var _pb = 0; _pb < _p9.videoTracks[_pa].clips.numItems; _pb++) if (coEstStyle(_p9.videoTracks[_pa].clips[_pb])) return { c: _p9.videoTracks[_pa].clips[_pb], p: _pa }; return null; }
function coStyleEnleve() { try { var _pc = app.project.activeSequence, _pd = 0, _pe; while (_pd < 20 && (_pe = coTrouveStyle(_pc))) { _pe.c.remove(false, false); _pd++; } return "OK:" + _pd; } catch (_pf) { return "ERR:" + _pf.toString(); } }
function coTrouveFx(_pg, _ph) {
for (var _pi = 0; _pi < _pg.components.numItems; _pi++) { var _pj = _pg.components[_pi]; if (_pj.matchName !== _ph.m) continue; if (!_ph.sel || Math.abs(Number(_pj.properties[_ph.sel[0]].getValue()) - _ph.sel[1]) < 1) return { k: _pj, i: _pi }; }
return null;
}
function coPoseFx(_pk, _pl, _pm) {
var _pn = _pk.components.numItems, _po = coQe(_pl, _pk.start.ticks); if (!_po) return null; _po.addVideoEffect(qe.project.getVideoEffectByName(_pm)); return _pk.components.numItems === _pn + 1 ? _pk.components[2] : null;
}
function coRegleFx(_pp, _pq) { var _pr; if (_pq.coul) _pp.properties[_pq.coul[0]].setColorValue(255, _pq.coul[1], _pq.coul[2], _pq.coul[3], false); for (_pr = 0; _pr < _pq.v.length; _pr++) _pp.properties[_pq.v[_pr][0]].setValue(_pq.v[_pr][1], false); }
function coStyle(_ps) {
var _pt = null, _pu = null;
try {
var _pv = app.project.activeSequence, _pw, _px, _py, _pz; if (!_pv || _pv.sequenceID !== _ps.id) return "ERR:La séquence a changé.";
_pw = Number(_pv.timebase); var _q0 = coTrouveStyle(_pv), _q1 = _q0 ? _q0.c : null, _q2 = _ps.fx || [], _q3 = _q0 ? _q0.p : -1, _q4 = 0, _q5 = Number(_ps.fin), _q6 = [], _q7, _q8;
if (_q1) {
var _q9 = 1e9, _qa = false;
for (_px = 0; _px < _q2.length; _px++) { _q8 = coTrouveFx(_q1, _q2[_px]); if (_q8) { if (_q8.i > _q9) _qa = true; _q9 = _q8.i; } }
for (_px = 0; _px < _q2.length; _px++) if (_q2[_px].on && !coTrouveFx(_q1, _q2[_px])) { if (_q2[_px].avant) _qa = true; for (_py = _px + 1; _py < _q2.length; _py++) if (coTrouveFx(_q1, _q2[_py])) _qa = true; }
if (_qa) { _pu = { d: Number(_q1.start.ticks), f: Number(_q1.end.ticks) }; if (_pv.videoTracks[_q3].isLocked()) return "ERR:La piste du style est verrouillée."; }
}
if (!_q1 || _pu) {
var _qb = rtModele(_pv), _qc = [coEffet(["ASC CDL"]), coEffet(["Couleur Lumetri", "Lumetri Color"])], _qd = -1;
if (!_qb) return "ERR:Calque modèle absent."; if (!_qc[0] || !_qc[1]) return "ERR:Effet couleur introuvable dans ce Premiere."; if (!(_q5 > 0)) return "ERR:La séquence est vide.";
if (_pu) { _q4 = _pu.d; _q5 = _pu.f; _q1.remove(false, false); }
else {
for (_pz = 0; _pz < _pv.videoTracks.numTracks; _pz++) if (_pv.videoTracks[_pz].clips.numItems) _qd = _pz;
for (_pz = _qd + 1; _pz < _pv.videoTracks.numTracks && _q3 < 0; _pz++) if (!_pv.videoTracks[_pz].isLocked() && !_pv.videoTracks[_pz].isMuted()) _q3 = _pz;
if (_q3 < 0) { var _qe = _pv.videoTracks.numTracks; app.enableQE(); qe.project.getActiveSequence().addTracks(1, _qe, 0); if (_pv.videoTracks.numTracks <= _qe) return "ERR:Ajoute une piste vidéo en haut."; _q3 = _qe; }
}
_qb.setInPoint(0, 4); _qb.setOutPoint((_q5 - _q4) / RT_TICKS, 4); _pv.videoTracks[_q3].overwriteClip(_qb, rtT(_q4)); _q1 = null;
for (_px = 0; _px < _pv.videoTracks[_q3].clips.numItems; _px++) if (Math.abs(Number(_pv.videoTracks[_q3].clips[_px].start.ticks) - _q4) < _pw / 2) _q1 = _pv.videoTracks[_q3].clips[_px];
if (!_q1) return "ERR:Calque non posé."; _pt = _q1;
if (Math.abs(Number(_q1.end.ticks) - _q5) > _pw / 2) _q1.end = rtT(_q5);
_q1.name = CO_NOM;
for (_px = 0; _px < _q2.length; _px++) if (_q2[_px].avant && _q2[_px].on) { _q7 = coEffet(_q2[_px].noms); if (_q7) coPoseFx(_q1, _q3, _q7); }
if (!coPoseFx(_q1, _q3, _qc[0]) || !coPoseFx(_q1, _q3, _qc[1])) { _q1.remove(false, false); return "ERR:Effets du style non posés."; }
}
var _qf = null, _qg = null; for (_py = 0; _py < _q1.components.numItems; _py++) { if (_q1.components[_py].matchName === CO_CDL) _qf = _q1.components[_py]; if (_q1.components[_py].matchName === CO_LUM) _qg = _q1.components[_py]; }
if (!_qf || !_qg) { if (_pt) _pt.remove(false, false); return "ERR:Effets du style introuvables."; }
for (_px = 0; _px < _ps.cdl.length; _px++) _qf.properties[_px].setValue(_ps.cdl[_px], false);
for (_px = 0; _px < _ps.lum.length; _px++) _qg.properties[_ps.lum[_px][0]].setValue(_ps.lum[_px][1], false);
for (_px = 0; _px < _q2.length; _px++) {
_q8 = coTrouveFx(_q1, _q2[_px]); if (!_q8 && !_q2[_px].on) continue;
if (!_q8) { _q7 = coEffet(_q2[_px].noms); _py = _q7 ? coPoseFx(_q1, _q3, _q7) : null; if (!_py) { _q6.push(_q2[_px].k); continue; } } else _py = _q8.k;
coRegleFx(_py, _q2[_px]);
}
_q1.components[0].properties[0].setValue(_ps.force, true); _q1.name = _ps.nom; if (rtOff(_q1)) _q1.disabled = false;
return "OK:" + Math.round(Number(_q1.end.ticks) / _pw) + "/" + Math.round(Number(_ps.fin) / _pw) + "/" + _q6.join(",");
} catch (_qh) { try { if (_pt) _pt.remove(false, false); } catch (_qi) {} return "ERR:" + _qh.toString() + " (ligne " + _qh.line + ")"; }
}
var SFX_NOM = "SFX · ";
function sfxItem(_qj) {
var _qk = app.project.rootItem, _ql = null, _qm, _qn = new File(_qj).fsName; for (_qm = 0; _qm < _qk.children.numItems; _qm++) if (_qk.children[_qm].name === "RED SFX" && _qk.children[_qm].type === 2) _ql = _qk.children[_qm];
if (!_ql) _ql = _qk.createBin("RED SFX");
function _qo() { for (var _qq = _ql.children.numItems - 1; _qq >= 0; _qq--) try { if (new File(_ql.children[_qq].getMediaPath()).fsName === _qn) return _ql.children[_qq]; } catch (_qr) {} return null; }
var _qp = _qo(); if (_qp) return _qp; if (!new File(_qj).exists) return null; app.project.importFiles([_qn], true, _ql, false); return _qo();
}
function sfxTrouve(_qs, _qt, _qu) { if (_qt >= _qs.audioTracks.numTracks) return null; var _qv = _qs.audioTracks[_qt].clips; for (var _qw = 0; _qw < _qv.numItems; _qw++) if (String(_qv[_qw].start.ticks) === String(_qu) && _qv[_qw].name.indexOf(SFX_NOM) === 0) return _qv[_qw]; return null; }
function sfxPose(_qx) {
var _qy = null;
try {
var _qz = app.project.activeSequence, _r0, _r1; if (!_qz) return "ERR:Ouvre une séquence d'abord."; if (_qx.seq && _qx.seq !== _qz.sequenceID) return "ERR:La séquence a changé.";
var _r2 = sfxItem(_qx.f); if (!_r2) return "ERR:Son introuvable : " + _qx.nom;
var _r3 = Number(_qz.timebase), _r4 = RT_TICKS, _r5 = Number(_qx.cible), _r6 = _r5 - _qx.pic / _qx.v * _r4, _r7 = 0; if (_r6 < 0) { _r7 = -_r6 / _r4 * _qx.v; _r6 = 0; }
_r6 = Math.round(_r6 / _r3) * _r3; var _r8 = _r6 + (_qx.fin - _r7) / _qx.v * _r4, _r9 = _r3 * 4, _ra = _r6 + (_qx.duree - _r7) * _r4; if (_r8 - _r6 < _r3 * 2) return "ERR:Son trop court à cet endroit.";
var _rb = _qx.ancien ? sfxTrouve(_qz, _qx.ancien.piste, _qx.ancien.start) : null, _rc = _rb ? _qx.ancien.piste : -1; if (_rb) _rb.remove(false, false);
function _rd(_rn) { var _ro = _qz.audioTracks[_rn]; try { if (_ro.isLocked() || _ro.isMuted()) return false; } catch (_rq) {} for (var _rp = 0; _rp < _ro.clips.numItems; _rp++) if (Number(_ro.clips[_rp].start.ticks) < Math.max(_r8, _ra) + _r9 && Number(_ro.clips[_rp].end.ticks) > _r6 - _r9) return false; return true; }
var _re = _rc >= 0 && _rd(_rc) ? _rc : -1; for (_r1 = 1; _r1 < _qz.audioTracks.numTracks && _re < 0; _r1++) if (_rd(_r1)) _re = _r1;
app.enableQE(); if (_re < 0) { var _rf = _qz.audioTracks.numTracks; qe.project.getActiveSequence().addTracks(0, 0, 1, 1, _rf); if (_qz.audioTracks.numTracks <= _rf) return "ERR:Ajoute une piste audio libre."; _re = _rf; }
_r2.setInPoint(_r7, 4); _r2.setOutPoint(_qx.duree, 4); var _rg = _qz.audioTracks[_re]; _rg.overwriteClip(_r2, rtT(_r6));
for (_r0 = 0; _r0 < _rg.clips.numItems; _r0++) if (Math.abs(Number(_rg.clips[_r0].start.ticks) - _r6) < _r3 / 2) _qy = _rg.clips[_r0]; if (!_qy) return "ERR:Son non posé.";
_qy.name = SFX_NOM + _qx.nom; var _rh = 1;
if (Math.abs(_qx.v - 1) > 0.004) {
var _ri = qe.project.getActiveSequence().getAudioTrackAt(_re), _rj = null; for (_r0 = 0; _r0 < _ri.numItems; _r0++) { var _rk = _ri.getItemAt(_r0); if (_rk && _rk.type === "Clip" && String(_rk.start.ticks) === String(_qy.start.ticks)) _rj = _rk; }
if (_rj) _rj.setSpeed(_qx.v, "", false, _qx.ton === true, false);
_rh = Number(_qy.getSpeed()) || 1; if (Math.abs(_rh - 1) < 0.004 && _rj) _rh = _qx.v;
}
_qy.end = rtT(Number(_qy.start.ticks) + Math.max(_r3, Math.round((_qx.fin - _r7) / _rh * _r4 / _r3) * _r3));
var _rl = _r5 - (Number(_qy.start.ticks) + (_qx.pic - _r7) / _rh * _r4); if (!_r7 && Math.abs(_rl) > _r3 / 2 && Math.abs(_rl) < _r9) { var _rm = new Time(); _rm.ticks = String(Math.round(_rl / _r3) * _r3); _qy.move(_rm); }
_qy.components[0].properties[1].setValue(Math.pow(10, (Math.min(15, _qx.db) - 15) / 20), true);
return "OK:" + _re + "/" + _qy.start.ticks + "/" + Math.round((Number(_qy.start.ticks) + (_qx.pic - _r7) / _rh * _r4 - _r5) / _r4 * 1000) + "/" + Math.round(_rh * 100);
} catch (_rr) { try { if (_qy) _qy.remove(false, false); } catch (_rs) {} return "ERR:" + _rr.toString() + " (ligne " + _rr.line + ")"; }
}
function sfxEnleve(_rt) {
try {
var _ru = app.project.activeSequence, _rv = 0, _rw, _rx, _ry; if (!_ru) return "ERR:Ouvre une séquence d'abord.";
if (_rt) { for (_rw = 0; _rw < _rt.length; _rw++) { _ry = sfxTrouve(_ru, _rt[_rw][0], _rt[_rw][1]); if (_ry) { _ry.remove(false, false); _rv++; } } return "OK:" + _rv; }
var _rz = Number(_ru.getPlayerPosition().ticks); for (_rx = _ru.audioTracks.numTracks - 1; _rx >= 0 && !_rv; _rx--) for (_rw = 0; _rw < _ru.audioTracks[_rx].clips.numItems; _rw++) { _ry = _ru.audioTracks[_rx].clips[_rw]; if (_ry.name.indexOf(SFX_NOM) === 0 && Number(_ry.start.ticks) <= _rz && Number(_ry.end.ticks) > _rz) { _ry.remove(false, false); _rv++; break; } }
return "OK:" + _rv;
} catch (_s0) { return "ERR:" + _s0.toString(); }
}
var LUM_NOM = "LUMIÈRE ";
function lumEst(_s1) { return _s1.name.indexOf(LUM_NOM) === 0; }
function lumDansPlan(_s2, _s3) {
for (var _s4 = _s2.videoTracks.numTracks - 1; _s4 >= 0; _s4--) { var _s5 = _s2.videoTracks[_s4]; if (_s5.isMuted()) continue; for (var _s6 = 0; _s6 < _s5.clips.numItems; _s6++) { var _s7 = _s5.clips[_s6]; if (Number(_s7.start.ticks) <= _s3 && Number(_s7.end.ticks) > _s3 && !lumEst(_s7) && coFilme(_s7)) return { c: _s7, p: _s4 }; } }
return null;
}
function lumFiche(_s8, _s9, _sa) { return { p: _sa, s: String(_s9.start.ticks), e: String(_s9.end.ticks), nom: _s9.name }; }
function lumPlan(_sb) {
try {
var _sc = app.project.activeSequence; if (!_sc) return rtJson({ err: "Ouvre une séquence d'abord." });
var _sd = Number(_sc.getPlayerPosition().ticks), _se = [], _sf, _sg, _sh, _si = null, _sj = 0, _sk;
for (_sf = 0; _sf < _sc.videoTracks.numTracks; _sf++) for (_sg = 0; _sg < _sc.videoTracks[_sf].clips.numItems; _sg++) { _sh = _sc.videoTracks[_sf].clips[_sg]; if (!_sh.isSelected()) continue; if (lumEst(_sh)) { _sj++; _si = { piste: _sf, start: String(_sh.start.ticks), nom: _sh.name }; } else if (_sb && coFilme(_sh)) _se.push(lumFiche(_sc, _sh, _sf)); }
if (!_sb) { _sk = lumDansPlan(_sc, _sd); if (_sk) _se.push(lumFiche(_sc, _sk.c, _sk.p)); }
var _sl = ""; try { _sl = new File(app.project.path).parent.fsName; } catch (_sm) {}
return rtJson({ id: _sc.sequenceID, w: Number(_sc.frameSizeHorizontal), h: Number(_sc.frameSizeVertical), im: Number(_sc.timebase), fps: RT_TICKS / Number(_sc.timebase), pos: String(_sd), dossier: _sl, lum: _sj === 1 ? _si : null, plans: _se });
} catch (_sn) { return rtJson({ err: _sn.toString() + " (ligne " + _sn.line + ")" }); }
}
var lumJpg = true;
function lumPhoto(_so, _sp) {
var _sq = app.project.activeSequence; if (rtSuite(_sq, Number(_sq.getPlayerPosition().ticks), 1, [_so], "jpg", !_sp)) return;
if (lumJpg) { try {
var _sr = new File(_so).fsName, _ss = new File(_sr + ".jpg"), _st, _su = new File(_sr), _sv = qe.project.getActiveSequence(); if (_ss.exists) _ss.remove(); _sv.exportFrameJPEG(_sv.CTI.timecode, _sr);
for (_st = 0; _st < 8; _st++) { if (_ss.exists && _ss.length > 0) return; if (_su.exists && _su.length > 0 && _su.rename(_ss.name)) return; $.sleep(40); }
} catch (_sw) {} lumJpg = false; }
rtPhotoPng(_so);
}
function lumPhotos(_sx, _sy, _sz, _t0, _t1) {
var _t2 = app.project.activeSequence, _t3 = [], _t4 = "OK", _t5, _t6 = null, _t7, _t8, _t9;
try {
if (!_t2 || _t2.sequenceID !== _sx) return "ERR:La séquence a changé."; var _ta = coPlan(_sy, _sz); if (!_ta) return "ERR:Le plan a bougé, recommence.";
var _tb = Number(_t2.timebase), _tc = Number(_ta.start.ticks), _td = _tc + _t0[0] * _tb, _te = _tc + (_t0[_t0.length - 1] + 1) * _tb; _t6 = _t2.getPlayerPosition().ticks;
for (_t7 = _sy + 1; _t7 < _t2.videoTracks.numTracks; _t7++) for (_t8 = 0; _t8 < _t2.videoTracks[_t7].clips.numItems; _t8++) { _t5 = _t2.videoTracks[_t7].clips[_t8]; if (Number(_t5.start.ticks) < _te && Number(_t5.end.ticks) > _td && !rtOff(_t5) && !coEstBase(_t5)) { _t5.disabled = true; _t3.push(_t5); } }
app.enableQE(); var _tf = _t0[_t0.length - 1] - _t0[0] + 1, _tg = []; for (_t8 = 0; _t8 < _tf; _t8++) _tg.push(null); for (_t8 = 0; _t8 < _t0.length; _t8++) _tg[_t0[_t8] - _t0[0]] = _t1 + _t0[_t8];
if (_tf > 3 * _t0.length || !rtSuite(_t2, _td, _tf, _tg, "jpg", true)) for (_t8 = 0; _t8 < _t0.length; _t8++) { _t2.setPlayerPosition(String(_tc + _t0[_t8] * _tb)); lumPhoto(_t1 + _t0[_t8]); }
} catch (_th) { _t4 = "ERR:" + _th.toString(); }
for (_t9 = 0; _t9 < _t3.length; _t9++) try { _t3[_t9].disabled = false; } catch (_ti) {}
if (_t6 !== null) try { _t2.setPlayerPosition(String(_t6)); } catch (_tj) {}
return _t4;
}
function lumItem(_tk) {
var _tl = app.project.rootItem, _tm = null, _tn, _to = new File(_tk).fsName; for (_tn = 0; _tn < _tl.children.numItems; _tn++) if (_tl.children[_tn].name === "RED LUMIÈRES" && _tl.children[_tn].type === 2) _tm = _tl.children[_tn];
if (!_tm) _tm = _tl.createBin("RED LUMIÈRES");
function _tp() { for (var _tr = _tm.children.numItems - 1; _tr >= 0; _tr--) try { if (new File(_tm.children[_tr].getMediaPath()).fsName === _to) return _tm.children[_tr]; } catch (_ts) {} return null; }
var _tq = _tp(); if (_tq) return _tq; if (!new File(_tk).exists) return null; app.project.importFiles([_to], true, _tm, false); return _tp();
}
function lumTrouve(_tt, _tu) { if (!_tu || _tu.piste >= _tt.videoTracks.numTracks) return null; var _tv = _tt.videoTracks[_tu.piste].clips; for (var _tw = 0; _tw < _tv.numItems; _tw++) if (String(_tv[_tw].start.ticks) === String(_tu.start) && lumEst(_tv[_tw])) return _tv[_tw]; return null; }
function lumPose(_tx) {
var _ty = null;
try {
var _tz = app.project.activeSequence, _u0, _u1, _u2; if (!_tz || _tz.sequenceID !== _tx.id) return "ERR:La séquence a changé."; var _u3 = coPlan(_tx.p, _tx.s); if (!_u3) return "ERR:Le plan a bougé, recommence.";
var _u4 = _tx.suite ? poItem(_tx.f, true, RT_TICKS / Number(_tz.timebase)) : lumItem(_tx.f); if (!_u4) return "ERR:Image de lumière introuvable.";
var _u5 = Number(_tz.timebase), _u6 = Number(_u3.start.ticks), _u7 = Number(_u3.end.ticks), _u8 = lumTrouve(_tz, _tx.ancien), _u9 = _u8 ? _tx.ancien.piste : -1; if (_u8) _u8.remove(false, false);
_u4.setInPoint(0, 4); _u4.setOutPoint((_u7 - _u6 - _u5 / 4) / RT_TICKS, 4); var _ua = _u7;
function _ub(_uk) { var _ul = _tz.videoTracks[_uk]; if (_ul.isLocked() || _ul.isMuted()) return false; for (var _um = 0; _um < _ul.clips.numItems; _um++) if (Number(_ul.clips[_um].start.ticks) < Math.max(_u7, _ua) - _u5 / 2 && Number(_ul.clips[_um].end.ticks) > _u6 + _u5 / 2) return false; return true; }
var _uc = _u9 > _tx.p && _ub(_u9) ? _u9 : -1; for (_u1 = _tx.p + 1; _u1 < _tz.videoTracks.numTracks && _uc < 0; _u1++) if (_ub(_u1)) _uc = _u1;
if (_uc < 0) { app.enableQE(); var _ud = _tz.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _ud, 0); if (_tz.videoTracks.numTracks <= _ud) return "ERR:Ajoute une piste vidéo libre au-dessus."; _uc = _ud; }
var _ue = _tz.videoTracks[_uc]; _ue.overwriteClip(_u4, rtT(_u6)); for (_u2 = 0; _u2 < _ue.clips.numItems; _u2++) if (Math.abs(Number(_ue.clips[_u2].start.ticks) - _u6) < _u5 / 2) _ty = _ue.clips[_u2]; if (!_ty) return "ERR:Lumière non posée.";
_ty.end = rtT(_u7); if (Math.abs(Number(_ty.end.ticks) - _u7) > _u5) { _ty.remove(false, false); return "ERR:Longueur refusée par Premiere."; }
_ty.name = LUM_NOM + _tx.nom; var _uf = _ty.components[0], _ug = _ty.components[1], _uh = Number(_ty.inPoint.ticks);
_uf.properties[1].setValue(22, false); _ug.properties[1].setValue(_tx.ech, false); _ug.properties[4].setValue(_tx.rot, false);
function _ui(_un, _uo, _up) { if (_uo.length === 1) { _un.setValue(_up(_uo[0]), false); return; } _un.setTimeVarying(true); for (var _uq = 0; _uq < _uo.length; _uq++) { var _ur = new Time(); _ur.ticks = String(Math.round(_uh + _uo[_uq][0] * _u5)); _un.addKey(_ur); _un.setValueAtKey(_ur, _up(_uo[_uq]), _uq === _uo.length - 1); } }
_ui(_uf.properties[0], _tx.V, function (_us) { return _us[1]; }); _ui(_ug.properties[0], _tx.P, function (_ut) { return [_ut[1], _ut[2]]; });
try { var _uj = _tz.getSelection(); for (_u0 = 0; _uj && _u0 < _uj.length; _u0++) _uj[_u0].setSelected(false, false); _ty.setSelected(false, true); } catch (_uu) {}
return "OK:" + _uc + "/" + _ty.start.ticks;
} catch (_uv) { try { if (_ty) _ty.remove(false, false); } catch (_uw) {} return "ERR:" + _uv.toString() + " (ligne " + _uv.line + ")"; }
}
function lumEnleve() {
try {
var _ux = app.project.activeSequence, _uy = 0, _uz, _v0, _v1; if (!_ux) return "ERR:Ouvre une séquence d'abord."; var _v2 = Number(_ux.getPlayerPosition().ticks);
for (_uz = _ux.videoTracks.numTracks - 1; _uz >= 0; _uz--) for (_v0 = _ux.videoTracks[_uz].clips.numItems - 1; _v0 >= 0; _v0--) { _v1 = _ux.videoTracks[_uz].clips[_v0]; if (lumEst(_v1) && _v1.isSelected()) { _v1.remove(false, false); _uy++; } }
for (_uz = _ux.videoTracks.numTracks - 1; _uz >= 0 && !_uy; _uz--) for (_v0 = 0; _v0 < _ux.videoTracks[_uz].clips.numItems; _v0++) { _v1 = _ux.videoTracks[_uz].clips[_v0]; if (lumEst(_v1) && Number(_v1.start.ticks) <= _v2 && Number(_v1.end.ticks) > _v2) { _v1.remove(false, false); _uy++; break; } }
return "OK:" + _uy;
} catch (_v3) { return "ERR:" + _v3.toString(); }
}
var D3_NOM = "3D · ", D3_FOND = "3D FOND";
function d3Est(_v4) { return _v4.name.indexOf(D3_NOM) === 0 || _v4.name.indexOf(D3_FOND) === 0; }
function d3Sous(_v5) {
var _v6 = Number(_v5.getPlayerPosition().ticks), _v7, _v8, _v9, _va, _vb = null, _vc = null;
for (_va = 0; _va < 2 && !_vb; _va++) for (_v7 = _v5.videoTracks.numTracks - 1; _v7 >= 0 && !_vb; _v7--) for (_v8 = 0; _v8 < _v5.videoTracks[_v7].clips.numItems; _v8++) { _v9 = _v5.videoTracks[_v7].clips[_v8]; if (_v9.name.indexOf(D3_NOM) === 0 && (_va ? Number(_v9.start.ticks) <= _v6 && Number(_v9.end.ticks) > _v6 : _v9.isSelected())) { _vb = { c: _v9, p: _v7 }; break; } }
for (_v7 = _v5.videoTracks.numTracks - 1, _va = null; _v7 >= 0 && !_va; _v7--) for (_v8 = 0; _v8 < _v5.videoTracks[_v7].clips.numItems; _v8++) { _v9 = _v5.videoTracks[_v7].clips[_v8]; if (_v9.name.indexOf(D3_FOND) === 0 && _v9.isSelected()) { _va = _v9; break; } }
if (_va && !(_vb && _vb.c.isSelected())) for (_v7 = 0; _v7 < _v5.videoTracks.numTracks; _v7++) for (_v8 = 0; _v8 < _v5.videoTracks[_v7].clips.numItems; _v8++) { _v9 = _v5.videoTracks[_v7].clips[_v8]; if (_v9.name.indexOf(D3_NOM) === 0 && String(_v9.start.ticks) === String(_va.start.ticks)) _vb = { c: _v9, p: _v7 }; }
if (!_vb) return null;
var _vd = [_vb.c], _ve = /\((\d+)\/(\d+)\)$/.exec(_vb.c.name), _vf = true, _vg = _v5.videoTracks[_vb.p].clips, _vh;
while (_ve && _vf) { _vf = false; for (_v8 = 0; _v8 < _vg.numItems; _v8++) { _v9 = _vg[_v8]; _vh = /\((\d+)\/(\d+)\)$/.exec(_v9.name); if (!_vh || _vh[2] !== _ve[2] || _v9.name.indexOf(D3_NOM) !== 0) continue; if (String(_v9.end.ticks) === String(_vd[0].start.ticks) && Number(_vh[1]) === Number(/\((\d+)\//.exec(_vd[0].name)[1]) - 1) { _vd.unshift(_v9); _vf = true; } else if (String(_v9.start.ticks) === String(_vd[_vd.length - 1].end.ticks) && Number(_vh[1]) === Number(/\((\d+)\//.exec(_vd[_vd.length - 1].name)[1]) + 1) { _vd.push(_v9); _vf = true; } } }
for (_v7 = _vb.p - 1; _v7 >= 0 && !_vc; _v7--) for (_v8 = 0; _v8 < _v5.videoTracks[_v7].clips.numItems; _v8++) { _v9 = _v5.videoTracks[_v7].clips[_v8]; if (_v9.name.indexOf(D3_FOND) === 0 && String(_v9.start.ticks) === String(_vd[0].start.ticks)) { _vc = { c: _v9, p: _v7 }; break; } }
return { o: { c: _vd[0], p: _vb.p }, f: _vc, S: _vd };
}
function d3Info() {
try {
var _vi = app.project.activeSequence; if (!_vi) return rtJson({ err: "Ouvre une séquence d'abord." }); var _vj = "", _vk = d3Sous(_vi); try { _vj = new File(app.project.path).parent.fsName; } catch (_vl) {}
return rtJson({ id: _vi.sequenceID, w: Number(_vi.frameSizeHorizontal), h: Number(_vi.frameSizeVertical), fps: RT_TICKS / Number(_vi.timebase), dossier: _vj, sur: _vk ? _vk.o.c.name : "", modele: !!rtModele(_vi) });
} catch (_vm) { return rtJson({ err: _vm.toString() + " (ligne " + _vm.line + ")" }); }
}
function d3Suit(_vn) {
try {
var _vo = app.project.activeSequence, _vp, _vq = null, _vr, _vs; if (!_vo) return "NON"; try { _vp = _vo.getSelection(); if (_vp && _vp.length) _vq = _vp[0]; } catch (_vt) {}
_vr = _vo.sequenceID + "|" + _vo.getPlayerPosition().ticks + "|" + (_vq ? _vq.nodeId + "|" + _vq.start.ticks + "|" + _vp.length : ""); if (_vr === _vn) return "=";
_vs = d3Sous(_vo); return rtJson({ cle: _vr, seq: _vo.sequenceID, pos: _vo.getPlayerPosition().seconds, im: Number(_vo.timebase) / RT_TICKS, sur: _vs ? { id: String(_vs.S[0].nodeId), nom: _vs.S[0].name, t0: _vs.S[0].start.seconds, choisi: !!(_vq && d3Est(_vq)) } : null });
} catch (_vu) { return "NON"; }
}
function d3Audio(_vv, _vw) {
try {
var _vx = app.project.activeSequence, _vy = [], _vz = {}, _w0, _w1, _w2, _w3, _w4, _w5; for (_w0 = 0; _w0 < _vx.audioTracks.numTracks; _w0++) { if (_vx.audioTracks[_w0].isMuted()) continue;
for (_w1 = 0; _w1 < _vx.audioTracks[_w0].clips.numItems; _w1++) { _w2 = _vx.audioTracks[_w0].clips[_w1]; if (_w2.start.seconds >= _vw || _w2.end.seconds <= _vv || rtOff(_w2)) continue; _w3 = ""; try { _w3 = String(_w2.projectItem.getMediaPath()); } catch (_w6) {} if (!_w3) continue; _w4 = _w3 + "|" + _w2.start.ticks; if (_vz[_w4]) continue; _vz[_w4] = 1; _w5 = 1; try { _w5 = Number(_w2.getSpeed()) || 1; } catch (_w7) {} _vy.push({ f: _w3, a: _w2.start.seconds, b: _w2.end.seconds, e: _w2.inPoint.seconds, v: _w5 }); } }
return rtJson({ L: _vy });
} catch (_w8) { return "ERR:" + _w8.toString(); }
}
function d3Retire(_w9) { for (var _wa = _w9.S.length - 1; _wa >= 0; _wa--) _w9.S[_wa].remove(false, false); if (_w9.f) _w9.f.c.remove(false, false); }
function d3Item(_wb) {
var _wc = app.project.rootItem, _wd = null, _we, _wf = new File(_wb).fsName; for (_we = 0; _we < _wc.children.numItems; _we++) if (_wc.children[_we].name === "RED 3D" && _wc.children[_we].type === 2) _wd = _wc.children[_we];
if (!_wd) _wd = _wc.createBin("RED 3D");
function _wg() { for (var _wi = _wd.children.numItems - 1; _wi >= 0; _wi--) try { if (new File(_wd.children[_wi].getMediaPath()).fsName === _wf) return _wd.children[_wi]; } catch (_wj) {} return null; }
var _wh = _wg(); if (_wh) return _wh; if (!new File(_wb).exists) return null; app.project.importFiles([_wf], true, _wd, false); return _wg();
}
function d3Vue(_wk) {
var _wl = app.project.activeSequence, _wm = null, _wn = "OK"; if (!_wl) return "ERR:Ouvre une séquence d'abord.";
try {
var _wo = Number(_wl.timebase), _wp = Number(_wl.getPlayerPosition().ticks), _wq, _wr, _ws, _wt = [], _wu, _wv, _ww, _wx;
for (_wq = 0; _wq < _wl.videoTracks.numTracks; _wq++) for (_wr = 0; _wr < _wl.videoTracks[_wq].clips.numItems; _wr++) { _ws = _wl.videoTracks[_wq].clips[_wr]; if (d3Est(_ws) && !rtOff(_ws)) _wt.push([Number(_ws.start.ticks), Number(_ws.end.ticks)]); }
function _wy(_wz) { for (var _x0 = 0; _x0 < _wt.length; _x0++) if (_wt[_x0][0] <= _wz && _wt[_x0][1] > _wz) return _wt[_x0]; return null; }
for (_wv = 0; _wv < 2; _wv++) { _wu = _wp; _ww = 0; while ((_wx = _wy(_wu)) && _ww++ < 200) _wu = _wv ? _wx[1] : _wx[0] - _wo; if (_wu >= 0 && _wu < Number(_wl.end) && !_wy(_wu)) break; _wu = _wp; }
app.enableQE(); if (_wu !== _wp) { _wm = _wl.getPlayerPosition().ticks; _wl.setPlayerPosition(String(_wu)); }
lumPhoto(_wk);
} catch (_x1) { _wn = "ERR:" + _x1.toString(); }
if (_wm !== null) _wl.setPlayerPosition(_wm);
return _wn;
}
function d3Pistes(_x2, _x3, _x4, _x5) {
var _x6 = Number(_x2.timebase), _x7 = -1, _x8 = [], _x9, _xa, _xb;
for (_x9 = 0; _x9 < _x2.videoTracks.numTracks; _x9++) for (_xa = 0; _xa < _x2.videoTracks[_x9].clips.numItems; _xa++) { _xb = _x2.videoTracks[_x9].clips[_xa]; if (Number(_xb.start.ticks) < _x4 - _x6 / 2 && Number(_xb.end.ticks) > _x3 + _x6 / 2) _x7 = _x9; }
for (_x9 = _x7 + 1; _x9 < _x2.videoTracks.numTracks && _x8.length < _x5; _x9++) if (!_x2.videoTracks[_x9].isLocked() && !_x2.videoTracks[_x9].isMuted()) _x8.push(_x9);
while (_x8.length < _x5) { app.enableQE(); var _xc = _x2.videoTracks.numTracks; qe.project.getActiveSequence().addTracks(1, _xc, 0); if (_x2.videoTracks.numTracks <= _xc) return null; _x8.push(_xc); }
return _x8;
}
function d3Scene(_xd) {
var _xe = null, _xf;
try {
var _xg = app.project.activeSequence, _xh, _xi; if (!_xg || _xg.sequenceID !== _xd.id) return "ERR:La séquence a changé."; var _xj = d3Item(_xd.fo); if (!_xj) return "ERR:Fichier de la scène introuvable.";
var _xk = Number(_xg.timebase), _xl = Math.round(Number(_xg.getPlayerPosition().ticks) / _xk) - _xd.avance, _xm = _xl * _xk, _xn, _xo, _xp, _xq, _xr;
if (_xd.remplace) { _xi = d3Sous(_xg); if (!_xi) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _xm = Number(_xi.o.c.start.ticks); }
else if (_xl < 0) return "ERR:Il manque " + (-_xl) + " images avant la tête de lecture : décale ton montage, ou choisis « Début ici ».";
if (_xi) d3Retire(_xi);
_xn = _xm + _xd.n * _xk; _xo = d3Pistes(_xg, _xm, _xn, 1); if (!_xo) return "ERR:Ajoute une piste vidéo libre au-dessus."; _xp = _xg.videoTracks[_xo[0]];
_xj.setInPoint(0, 4); _xj.setOutPoint((_xd.n * _xk - _xk / 4) / RT_TICKS, 4); _xp.overwriteClip(_xj, rtT(_xm)); for (_xf = 0; _xf < _xp.clips.numItems; _xf++) if (Math.abs(Number(_xp.clips[_xf].start.ticks) - _xm) < _xk / 2) _xe = _xp.clips[_xf];
if (!_xe) return "ERR:Scène non posée."; _xe.end = rtT(_xn); if (Math.abs(Number(_xe.end.ticks) - _xn) > _xk) throw new Error("Longueur refusée par Premiere."); _xe.name = D3_NOM + _xd.nom;
if (_xd.fondu > 0) { _xq = _xe.components[0].properties[0]; _xq.setTimeVarying(true); for (_xf = 0; _xf < 2; _xf++) { _xr = new Time(); _xr.ticks = String(Math.round(Number(_xe.inPoint.ticks) + (_xf ? _xd.n - 1 : Math.max(0, _xd.n - 1 - _xd.fondu)) * _xk)); _xq.addKey(_xr); _xq.setValueAtKey(_xr, _xf ? 0 : 100, false); } }
try { var _xs = _xg.getSelection(); for (_xh = 0; _xs && _xh < _xs.length; _xh++) _xs[_xh].setSelected(false, false); } catch (_xt) {} _xe.components[1].properties[1].setValue(_xd.ech, true);
return "OK:" + _xo[0];
} catch (_xu) { if (_xe) try { _xe.remove(false, false); } catch (_xv) {} return "ERR:" + _xu.toString() + " (ligne " + _xu.line + ")"; }
}
function d3Pose(_xw) {
var _xx = [];
try {
var _xy = app.project.activeSequence, _xz, _y0, _y1; if (!_xy || _xy.sequenceID !== _xw.id) return "ERR:La séquence a changé.";
var _y2, _y3, _y4 = _xw.ff ? d3Item(_xw.ff) : (_xw.deco ? rtModele(_xy) : null); for (_xz = 0; _xz < _xw.L.length; _xz++) if (!(_xw.L[_xz].it = d3Item(_xw.L[_xz].fo))) return "ERR:Fichier de l'objet introuvable : " + _xw.L[_xz].nom; if (_xw.ff && !_y4) return "ERR:Fichier du fond introuvable."; if (_xw.deco && !_y4) return "ERR:Calque modèle absent."; if (_xw.deco) rtRepere(_y4);
var _y5 = Number(_xy.timebase), _y6 = RT_TICKS, _y7 = Math.round(Number(_xy.getPlayerPosition().ticks) / _y5) * _y5, _y8 = _xw.n, _y9 = null, _ya = [], _yb = [];
if (_xw.remplace) { var _yc = d3Sous(_xy); if (!_yc) return "ERR:Mets la tête de lecture sur un objet 3D déjà posé."; _y7 = Number(_yc.o.c.start.ticks); try { _y9 = _yc.o.c.components[1].properties[0].isTimeVarying() ? null : _yc.o.c.components[1].properties[0].getValue(); } catch (_yx) {} d3Retire(_yc); }
var _yd = _y7 + _y8 * _y5;
var _ye = _y4 ? 2 : 1; _ya = d3Pistes(_xy, _y7, _yd, _ye); if (!_ya) return "ERR:Ajoute une piste vidéo libre au-dessus.";
function _yf(_yy, _yz, _z0, _z1, _z2, _z3) {
var _z4 = _y7 + _z2 * _y5, _z5; _z5 = _z4 + _z3 * _y5;
_yy.setInPoint(_z1, 4); _yy.setOutPoint(_z1 + (_z3 * _y5 - _y5 / 4) / _y6, 4); var _z6 = _xy.videoTracks[_yz], _z7 = null, _z8; _z6.overwriteClip(_yy, rtT(_z4)); for (_z8 = 0; _z8 < _z6.clips.numItems; _z8++) if (Math.abs(Number(_z6.clips[_z8].start.ticks) - _z4) < _y5 / 2) _z7 = _z6.clips[_z8];
if (!_z7) throw new Error("Objet non posé."); _xx.push(_z7); _z7.end = rtT(_z5); if (Math.abs(Number(_z7.end.ticks) - _z5) > _y5) throw new Error("Longueur refusée par Premiere."); _z7.name = _z0; return _z7;
}
function _yg(_z9, _za, _zb) { var _zc = coEffet(RT_FX[_zb][1]), _zd = _zc ? coPoseFx(_z9, _za, _zc) : null; if (!_zd || _zd.matchName !== RT_FX[_zb][0]) { _yb.push(RT_FX[_zb][1][0]); return null; } return _zd; }
function _yh(_ze) { for (var _zf = 1; _zf < _y3.length; _zf++) if (Math.abs(_y3[_zf][_ze] - _y3[0][_ze]) > 1e-3) return true; return false; }
function _yi(_zg, _zh, _zi, _zj) {
var _zk = Number(_zh.inPoint.ticks), _zl, _zm, _zn = false; for (_zl = 0; _zl < _zi.length; _zl++) if (_yh(_zi[_zl])) _zn = true; if (!_zn) { _zg.setValue(_zj(_y3[0]), false); return; }
_zg.setTimeVarying(true); for (_zl = 0; _zl < _y3.length; _zl++) { _zm = new Time(); _zm.ticks = String(Math.round(_zk + _y3[_zl][0] * _y5)); _zg.addKey(_zm); _zg.setValueAtKey(_zm, _zj(_y3[_zl]), false); }
}
function _yj(_zo, _zp) { if (!_yh(6) && !(_y3[0][6] > 0)) return; var _zq = _yg(_zo, _zp, "teinte"); if (!_zq) return; _zq.properties[0].setColorValue(255, 255, 255, 255, false); _zq.properties[1].setColorValue(255, 255, 255, 255, false); _yi(_zq.properties[2], _zo, [6], function (_zr) { return _zr[6]; }); }
if (_xw.deco) {
var _yk = _yf(_y4, _ya[0], D3_FOND, RT_REPERE, 0, _y8), _yl;
function _ym(_zs, _zt) { var _zu = Number(_yk.inPoint.ticks), _zv = _xw.deco.K, _zw, _zx; if (_y8 < 3) { _zs.setValue(_zt(1), false); return; } _zs.setTimeVarying(true); for (_zw = 0; _zw < _zv.length; _zw++) { if (_zw && _zw < _zv.length - 1 && _zv[_zw - 1] === _zv[_zw] && _zv[_zw + 1] === _zv[_zw]) continue; _zx = new Time(); _zx.ticks = String(Math.round(_zu + _zw * _y5)); _zs.addKey(_zx); _zs.setValueAtKey(_zx, _zt(_zv[_zw]), false); } }
if (_xw.deco.sombre > 0 && (_yl = _yg(_yk, _ya[0], "niveaux"))) { _ym(_yl.properties[2], function (_zy) { return 16 * _zy * _xw.deco.sombre; }); _ym(_yl.properties[3], function (_zz) { return 255 - 239 * _zz * _xw.deco.sombre; }); }
if (_xw.deco.flou > 0 && (_yl = _yg(_yk, _ya[0], "flou"))) { _yl.properties[2].setValue(true, false); _ym(_yl.properties[0], function (_100) { return _100 * _xw.deco.flou; }); }
} else if (_y4) { _y3 = _xw.K; var _yn = _yf(_y4, _ya[0], D3_FOND, 0, 0, _y8), _yo = _yn.components[1].properties[1], _yp = Number(_yn.inPoint.ticks), _yq, _yr; _yj(_yn, _ya[0]); if (_y8 < 3) _yo.setValue(_xw.echF * 1.04, false); else { _yo.setTimeVarying(true); for (_yq = 0; _yq < 2; _yq++) { _yr = new Time(); _yr.ticks = String(Math.round(_yp + _yq * (_y8 - 1) * _y5)); _yo.addKey(_yr); _yo.setValueAtKey(_yr, _xw.echF * (1.04 + _yq * 0.04 * _y8 * _y5 / _y6), false); } } }
var _ys = _ya[_ye - 1], _yt, _yu;
for (_y2 = 0; _y2 < _xw.L.length; _y2++) {
_y3 = _xw.L[_y2].K; _yt = _yf(_xw.L[_y2].it, _ys, D3_NOM + _xw.L[_y2].nom, _xw.deb || 0, _xw.L[_y2].d, _xw.L[_y2].n); _yt.components[1].properties[1].setValue(_xw.ech, false); if (_y9) try { _yt.components[1].properties[0].setValue(_y9, false); } catch (_101) {}
if (_xw.plein) { if (_yu = _yg(_yt, _ys, "teinte")) { _yu.properties[0].setColorValue(255, _xw.plein[0], _xw.plein[1], _xw.plein[2], false); _yu.properties[1].setColorValue(255, _xw.plein[0], _xw.plein[1], _xw.plein[2], false); _yu.properties[2].setValue(100, false); } }
else if (_xw.reflet > 0 && (_yu = _yg(_yt, _ys, "teinte"))) { _yu.properties[0].setColorValue(255, 0, 0, 0, false); _yu.properties[1].setColorValue(255, _xw.coul[0], _xw.coul[1], _xw.coul[2], false); _yu.properties[2].setValue(_xw.reflet, false); }
_yj(_yt, _ys);
if (_yh(7) && (_yu = _yg(_yt, _ys, "flou"))) _yi(_yu.properties[0], _yt, [7], function (_102) { return _102[7]; });
if (_xw.ombre > 0 && (_yu = _yg(_yt, _ys, "ombre"))) { _yu.properties[0].setColorValue(255, 0, 0, 0, false); _yu.properties[1].setValue(_xw.ombre * 2.55, false); _yu.properties[2].setValue(180 - (_xw.miroir ? -1 : 1) * (_xw.angle || 0), false); _yu.properties[3].setValue(28, false); _yu.properties[4].setValue(60, false); }
if ((_yh(1) || _yh(2) || _yh(3) || _yh(4) || _yh(8) || Math.abs(_y3[0][8] - 1) > 0.001 || Math.abs(_y3[0][3] - 100) > 0.01 || Math.abs(_y3[0][4]) > 0.01 || _y3[0][1] || _y3[0][2] || _xw.miroir) && (_yu = _yg(_yt, _ys, "transfo"))) {
_yu.properties[0].setValue([0.5, 0.5], false); _yu.properties[2].setValue(false, false); _yu.properties[9].setValue(false, false); _yu.properties[10].setValue(200, false);
_yi(_yu.properties[1], _yt, [1, 2], function (_103) { return [0.5 + _103[1], 0.5 + _103[2]]; }); _yi(_yu.properties[3], _yt, [3], function (_104) { return Math.max(0.01, _104[3]); }); _yi(_yu.properties[4], _yt, [3, 8], function (_105) { var _106 = _105[3] * _105[8] * (_xw.miroir ? -1 : 1); return Math.abs(_106) < 0.01 ? 0.01 : _106; }); _yi(_yu.properties[7], _yt, [4], function (_107) { return _107[4]; });
}
if (_yh(5)) _yi(_yt.components[0].properties[0], _yt, [5], function (_108) { return _108[5]; });
}
try { var _yv = _xy.getSelection(); for (_xz = 0; _yv && _xz < _yv.length; _xz++) _yv[_xz].setSelected(false, false); } catch (_109) {} _yt.components[1].properties[1].setValue(_xw.ech, true);
for (_xz = _yb.length - 1; _xz > 0; _xz--) for (_y0 = 0; _y0 < _xz; _y0++) if (_yb[_y0] === _yb[_xz]) { _yb.splice(_xz, 1); break; } return "OK:" + _ys + "/" + _yb.join(", ");
} catch (_10a) { for (var _yw = 0; _yw < _xx.length; _yw++) try { _xx[_yw].remove(false, false); } catch (_10b) {} return "ERR:" + _10a.toString() + " (ligne " + _10a.line + ")"; }
}
function d3Enleve() {
try { var _10c = app.project.activeSequence; if (!_10c) return "ERR:Ouvre une séquence d'abord."; var _10d = d3Sous(_10c); if (!_10d) return "OK:0"; d3Retire(_10d); return "OK:" + _10d.S.length; } catch (_10e) { return "ERR:" + _10e.toString(); }
}
var PO_NOM = "PARTICULES · ", PO_OVE = "OVERLAY · ";
function poEst(_10f) { return _10f.name.indexOf(PO_NOM) === 0 || _10f.name.indexOf(PO_OVE) === 0; }
function poSous(_10g) {
var _10h = Number(_10g.getPlayerPosition().ticks), _10i = null, _10j, _10k, _10l, _10m, _10n, _10o, _10p = true;
for (_10j = 0; _10j < 2 && !_10i; _10j++) for (_10k = _10g.videoTracks.numTracks - 1; _10k >= 0 && !_10i; _10k--) for (_10l = 0; _10l < _10g.videoTracks[_10k].clips.numItems; _10l++) { _10m = _10g.videoTracks[_10k].clips[_10l]; if (poEst(_10m) && (_10j ? Number(_10m.start.ticks) <= _10h && Number(_10m.end.ticks) > _10h : _10m.isSelected())) { _10i = { c: _10m, p: _10k }; break; } }
if (!_10i) return null; _10o = [_10i.c]; _10n = _10g.videoTracks[_10i.p].clips;
while (_10p) { _10p = false; for (_10l = 0; _10l < _10n.numItems; _10l++) { _10m = _10n[_10l]; if (_10m.name !== _10i.c.name || _10m.projectItem.nodeId !== _10i.c.projectItem.nodeId) continue; if (String(_10m.end.ticks) === String(_10o[0].start.ticks)) { _10o.unshift(_10m); _10p = true; } else if (String(_10m.start.ticks) === String(_10o[_10o.length - 1].end.ticks)) { _10o.push(_10m); _10p = true; } } }
return { S: _10o, p: _10i.p };
}
function poIci() {
try { var _10q = app.project.activeSequence, _10r = Number(_10q.getPlayerPosition().ticks), _10s = "OK:", _10t, _10u, _10v; for (_10t = 0; _10t < _10q.videoTracks.numTracks; _10t++) for (_10u = 0; _10u < _10q.videoTracks[_10t].clips.numItems; _10u++) { _10v = _10q.videoTracks[_10t].clips[_10u]; if (Number(_10v.start.ticks) <= _10r && Number(_10v.end.ticks) > _10r && !rtOff(_10v)) { if (lumEst(_10v)) _10s += "L"; else if (poEst(_10v)) _10s += "P"; } } return _10s; } catch (_10w) { return "OK:"; }
}
function poInfo() {
try {
var _10x = app.project.activeSequence, _10y, _10z = ""; if (!_10x) return "NON"; _10y = poSous(_10x); if (!_10y) return "RIEN"; try { _10z = new File(_10y.S[0].projectItem.getMediaPath()).name; } catch (_110) {}
return rtJson({ nom: _10y.S[0].name, f: decodeURIComponent(_10z), s: String(_10y.S[0].start.ticks), e: String(_10y.S[_10y.S.length - 1].end.ticks), op: Number(_10y.S[0].components[0].properties[0].getValue()) });
} catch (_111) { return "NON"; }
}
function poItem(_112, _113, _114) {
var _115 = app.project.rootItem, _116 = null, _117, _118 = new File(_112).fsName, _119, _11a, _11b = _113 ? "RED PARTICULES" : "RED OVERLAYS"; for (_117 = 0; _117 < _115.children.numItems; _117++) if (_115.children[_117].name === _11b && _115.children[_117].type === 2) _116 = _115.children[_117];
if (!_116) _116 = _115.createBin(_11b);
function _11c() { for (var _11d = _116.children.numItems - 1; _11d >= 0; _11d--) try { if (new File(_116.children[_11d].getMediaPath()).fsName === _118) return _116.children[_11d]; } catch (_11e) {} return null; }
_119 = _11c(); if (_119) return _119; if (!new File(_112).exists) return null; app.project.importFiles([_118], true, _116, !!_113); _119 = _11c(); if (!_119) return null;
if (_113) { _11a = _119.getFootageInterpretation(); if (Math.abs(_11a.frameRate - _114) > 0.0005) { _11a.frameRate = _114; _119.setFootageInterpretation(_11a); } }
try { _119.setScaleToFrameSize(); } catch (_11f) {}
return _119;
}
function poPose(_11g) {
var _11h = [], _11i;
try {
var _11j = app.project.activeSequence, _11k, _11l, _11m, _11n, _11o, _11p, _11q, _11r, _11s, _11t, _11u, _11v; if (!_11j || _11j.sequenceID !== _11g.id) return "ERR:La séquence a changé."; _11l = Number(_11j.timebase);
_11t = poItem(_11g.f, _11g.suite, RT_TICKS / _11l); if (!_11t) return "ERR:Fichier introuvable."; _11m = Number(_11g.s); _11n = Number(_11g.e);
if (_11g.suite) _11p = _11g.n; else { try { _11t.clearInPoint(); _11t.clearOutPoint(); } catch (_11x) {} _11p = Math.floor((_11t.getOutPoint().seconds - _11t.getInPoint().seconds) * RT_TICKS / _11l + 0.01); } if (!(_11p > 0)) return "ERR:Durée du fichier illisible.";
if ((_11n - _11m) / _11l / _11p > 60) return "ERR:Trop long à remplir avec ce fichier : choisis un plan plus court.";
if (_11g.remplace) { _11k = poSous(_11j); if (!_11k) return "ERR:Mets la tête de lecture sur un calque déjà posé."; _11q = _11k.p; for (_11s = _11k.S.length - 1; _11s >= 0; _11s--) _11k.S[_11s].remove(false, false); }
else { _11q = d3Pistes(_11j, _11m, _11n, 1); if (!_11q) return "ERR:Ajoute une piste vidéo libre au-dessus."; _11q = _11q[0]; }
_11r = _11j.videoTracks[_11q]; try { var _11w = _11j.getSelection(); for (_11s = 0; _11w && _11s < _11w.length; _11s++) _11w[_11s].setSelected(false, false); } catch (_11y) {}
for (_11o = _11m; _11o < _11n - _11l / 2; _11o += _11p * _11l) {
_11u = Math.min(_11n, _11o + _11p * _11l); _11t.setInPoint(0, 4); _11t.setOutPoint((_11u - _11o - _11l / 4) / RT_TICKS, 4); _11r.overwriteClip(_11t, rtT(_11o)); _11i = null; for (_11s = 0; _11s < _11r.clips.numItems; _11s++) if (Math.abs(Number(_11r.clips[_11s].start.ticks) - _11o) < _11l / 2) _11i = _11r.clips[_11s];
if (!_11i) throw new Error("Calque non posé."); _11h.push(_11i); _11i.end = rtT(_11u); if (Math.abs(Number(_11i.end.ticks) - _11u) > _11l) throw new Error("Longueur refusée par Premiere.");
_11i.name = (_11g.suite ? PO_NOM : PO_OVE) + _11g.nom; _11i.components[0].properties[1].setValue(_11g.fus, false); _11i.components[0].properties[0].setValue(_11g.op, false); _11i.components[1].properties[1].setValue(_11g.ech, _11u >= _11n - _11l / 2);
}
return "OK:" + _11q + "/" + _11h.length;
} catch (_11z) { for (_11v = 0; _11v < _11h.length; _11v++) try { _11h[_11v].remove(false, false); } catch (_120) {} return "ERR:" + _11z.toString() + " (ligne " + _11z.line + ")"; }
}
function poEnleve() { try { var _121 = app.project.activeSequence, _122, _123; if (!_121) return "ERR:Ouvre une séquence d'abord."; _122 = poSous(_121); if (!_122) return "OK:0"; for (_123 = _122.S.length - 1; _123 >= 0; _123--) _122.S[_123].remove(false, false); return "OK:1"; } catch (_124) { return "ERR:" + _124.toString(); } }
function mirInfo() {
try {
var _125 = [], _126 = ""; try { _126 = new File(app.project.path).parent.fsName; } catch (_128) {}
function _127(_129) { for (var _12a = 0; _12a < _129.children.numItems; _12a++) { var _12b = _129.children[_12a]; if (_12b.type === 2) _127(_12b); else if (_12b.type === 1) try { var _12c = _12b.getMediaPath(); if (_12c && _125.length < 5000) _125.push(String(_12c)); } catch (_12d) {} } }
_127(app.project.rootItem); return rtJson({ dossier: _126, medias: _125 });
} catch (_12e) { return rtJson({ err: _12e.toString() }); }
}
function mirImporte(_12f) {
try {
var _12g = app.project.rootItem, _12h = null, _12i, _12j = {}, _12k = null, _12l = app.project.sequences, _12m = 0; for (_12i = 0; _12i < _12l.numSequences; _12i++) _12j[_12l[_12i].sequenceID] = 1;
for (_12i = 0; _12i < _12g.children.numItems; _12i++) if (_12g.children[_12i].name === "MIROIR" && _12g.children[_12i].type === 2) _12h = _12g.children[_12i]; if (!_12h) _12h = _12g.createBin("MIROIR");
app.project.importFiles([new File(_12f).fsName], true, _12h, false); _12l = app.project.sequences; for (_12i = 0; _12i < _12l.numSequences; _12i++) if (!_12j[_12l[_12i].sequenceID]) _12k = _12l[_12i];
if (!_12k) return "ERR:Premiere n'a pas créé la séquence."; app.project.openSequence(_12k.sequenceID); var _12n = 0, _12o, _12p;
for (_12o = 0; _12o < _12k.videoTracks.numTracks; _12o++) for (_12p = 0; _12p < _12k.videoTracks[_12o].clips.numItems; _12p++) { _12n++; try { if (_12k.videoTracks[_12o].clips[_12p].projectItem.isOffline()) _12m++; } catch (_12q) {} }
return "OK:" + _12n + "/" + _12m + "/" + _12k.name;
} catch (_12r) { return "ERR:" + _12r.toString() + " (ligne " + _12r.line + ")"; }
}
function macInfos() {
try {
var _12s = app.project.activeSequence, _12t = [], _12u = [], _12v, _12w, _12x, _12y, _12z, _130, _131; if (!_12s) return "ERR:Ouvre d'abord une séquence.";
for (_12z = 0; _12z < 2; _12z++) { _12y = _12z ? _12s.audioTracks : _12s.videoTracks; for (_12v = 0; _12v < _12y.numTracks; _12v++) for (_12w = 0; _12w < _12y[_12v].clips.numItems; _12w++) { if (_12t.length >= 1500) break; _12x = _12y[_12v].clips[_12w]; _12t.push([(_12z ? "A" : "V") + (_12v + 1), _12x.name, Math.round(_12x.start.seconds * 1000) / 1000, Math.round(_12x.end.seconds * 1000) / 1000, Math.round(_12x.inPoint.seconds * 1000) / 1000]); } }
try { _130 = _12s.markers.getFirstMarker(); _131 = 0; while (_130 && _131++ < 300) { _12u.push([Math.round(_130.start.seconds * 1000) / 1000, _130.name, _130.comments]); _130 = _12s.markers.getNextMarker(_130); } } catch (_132) {}
return rtJson({ projet: app.project.name, sequence: _12s.name, id: _12s.sequenceID, l: Number(_12s.frameSizeHorizontal), h: Number(_12s.frameSizeVertical), fps: RT_TICKS / Number(_12s.timebase), tete: _12s.getPlayerPosition().seconds, fin: Number(_12s.end) / RT_TICKS, entree: Number(_12s.getInPoint()), sortie: Number(_12s.getOutPoint()), plans: _12t, marqueurs: _12u });
} catch (_133) { return "ERR:" + _133.toString() + " (ligne " + _133.line + ")"; }
}
function macImage(_134, _135) {
var _136 = app.project.activeSequence, _137, _138 = "OK"; if (!_136) return "ERR:Ouvre d'abord une séquence."; _137 = _136.getPlayerPosition().ticks;
try { app.enableQE(); if (_134 >= 0) _136.setPlayerPosition(String(Math.round(_134 * RT_TICKS / Number(_136.timebase)) * Number(_136.timebase))); lumPhoto(_135, true); } catch (_139) { _138 = "ERR:" + _139.toString(); }
if (_134 >= 0) _136.setPlayerPosition(_137);
return _138;
}
function macVideo(_13a, _13b, _13c) {
var _13d = app.project.activeSequence, _13e = "ERR:Export impossible.", _13f = ["High Quality 720 HD.epr", "YouTube 720p HD.epr", "Vimeo 720p HD.epr", "02 - Match Source - Low bitrate.epr"], _13g, _13h, _13i, _13j = null, _13k, _13l, _13m, _13n; if (!_13d) return "ERR:Ouvre d'abord une séquence.";
_13n = String(app.path).replace(/\\/g, "/").replace(/\/$/, ""); _13g = [_13n + "/MediaIO", _13n + "/Contents/MediaIO", _13n.replace(/\/[^\/]*$/, "") + "/MediaIO", _13n.replace(/\/Contents\/.*$/, "/Contents") + "/MediaIO"];
for (_13h = 0; _13h < _13g.length && !_13j; _13h++) for (_13i = 0; _13i < _13f.length && !_13j; _13i++) { _13k = new File(_13g[_13h] + "/systempresets/4E49434B_48323634/" + _13f[_13i]); if (_13k.exists) _13j = _13k.fsName; }
if (!_13j) return "ERR:Préréglage d'export introuvable (" + _13n + ")";
_13l = Number(_13d.getInPoint()); _13m = Number(_13d.getOutPoint());
try { _13d.setInPoint(rtPile(_13a)); _13d.setOutPoint(rtPile(_13b)); _13k = new File(_13c); _13e = _13d.exportAsMediaDirect(_13k.fsName, _13j, 1); _13e = _13k.exists && _13k.length > 1000 ? "OK" : "ERR:Premiere n'a pas exporté le passage : " + _13e; } catch (_13o) { _13e = "ERR:" + _13o.toString(); }
try { _13d.setInPoint(rtPile(_13l)); _13d.setOutPoint(rtPile(_13m)); } catch (_13p) {}
return _13e;
}
