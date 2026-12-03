(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.volumeLine__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AkMAUIAAgnIIZAAIAAAng");
	this.shape.setTransform(26.925,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.volumeLine__vol_bar, new cjs.Rectangle(0,-2,53.9,4), null);


(lib.volumeBall__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgzA0QgWgVAAgfQAAgeAWgVQAVgWAeAAQAfAAAVAWQAVAVAAAeQAAAfgVAVQgVAVgfAAQgeAAgVgVg");
	this.shape.setTransform(-0.0001,-0.0001,1.0884,1.0884);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.volumeBall__vol_bar, new cjs.Rectangle(-8,-8,16,16), null);


(lib.timerclock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AApBWQgDgBgCgDIgFgIQgOAGgRAAQgPAAgOgGIgFAIQgCADgEABQgEAAgDgCQgDgCgBgEQgBgEACgDIAFgHIgHgGQgWgXAAgfQAAgfAWgVQAVgWAegBIAAgEIgKAAIAAgKIAZAAIAAAKIgJAAIAAAEQAdACAUAVQAWAVAAAfQAAAfgWAXIgHAGIAFAHQABADAAAEQgBAEgDACQgDACgDAAIgCAAgAgngjQgRARAAAWQAAAYARAQIAMAKIAAAAQANAHAOAAQAQAAANgHQAGgEAGgGQAQgQAAgYQAAgWgQgRQgRgRgYAAQgWAAgRARgAgDAQIgCgCQgCgCAAgEIgdgcQAAgBgBAAQAAAAAAgBQAAAAgBgBQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAAAgBQABAAAAgBQABAAAAgBQAAAAABAAQAAAAABgBQAAAAABAAQAAAAABAAQABABAAAAQABAAAAAAQABABAAAAIAcAcIAAAAIACAAIAOgNQABgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABABAAQAAAAABABIABADIgBAEIgQAPIgDAFIgBACIgFABIgDgBgAhLg9QABgKAIgFIAGgEQAIgGAJACQAKABAFAIIAAAAIgsAfQgFgIACgJgAAdhLQAFgIAKgCQAJgBAIAFIAGAEQAIAGABAKQACAJgGAHIAAABg");
	this.shape.setTransform(15.3467,17.1762,2,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclock, new cjs.Rectangle(0,0,30.7,34.4), null);


(lib.timdf = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("ABbC7QgJgCgEgHIgLgQQgeANgkAAQgiAAgegNIgLAQQgFAHgJACQgIABgHgEQgHgFgCgJQgBgIAEgHIAKgOIgQgOQgwgxAAhFQAAhDAwgwQAvgvBBgCIAAgJIgVAAIAAgWIA2AAIAAAWIgSAAIAAAJQA9AEAtAtQAwAwAABDQAABFgwAxIgQAOIAKAOQAFAHgCAIQgCAJgHAFQgFADgGAAIgEAAgAhVhNQglAkAAAyQAAA0AlAkQALAMAOAJIABAAQAbAQAhAAQAiAAAcgQIAAAAQAOgJAMgMQAkgkAAg0QAAgygkgkQglglgzAAQgyAAgkAlgAgHAiIgEgDQgFgFAAgIIg/g+QgEgEAAgFQAAgFAEgDQADgEAFAAQAFAAAEAEIA+A9IABAAIAEAAIAfgeQADgEAFAAQAFAAAEAEQAEADAAAFQAAAFgEAEIghAhQgBAGgFAFIgDADQgFADgFAAQgEAAgEgDgAiliGQADgVARgMIANgJQARgMAVAEQAVADAMARIAAAAIhgBEQgMgRAEgVgAA/ilQAMgRAUgDQAVgEARAMIANAJQARAMADAVQAFAVgNARIAAAAg");
	this.shape.setTransform(24.1346,28.6792);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DFE2F8").s().p("AjKEXQgzAAAAgzIAAnHQAAgzAzAAIGWAAQAxAAAAAzIAAHHQAAAzgxAAgABBC7QAFAGAJACQAIABAHgEQAHgFACgIQABgIgEgIIgKgOIAQgOQAwgxAAhEQAAhEgwgwQgtgtg9gDIAAgKIARAAIAAgWIg1AAIAAAWIAUAAIAAAJQhAACgvAvQgwAwAABEQAABEAwAxIAQAOIgKAOQgEAIABAIQACAIAGAFQAIAEAIgBQAJgCAEgGIAMgQQAeAMAjAAQAjAAAdgMgAiQioIgNAJQgRAMgEAWQgEAUAMARIBhhDIAAgBQgMgRgWgDIgKgBQgPAAgMAJgABTixQgVADgLARIBfBEIAAAAQAMgRgEgUQgDgWgRgMIgNgJQgNgJgQAAIgJABgAhHB+IgBAAQgOgJgMgLQglglAAgzQAAgzAlgkQAlglAzAAQAyAAAlAlQAkAkAAAzQAAAzgkAlQgNALgNAJIAAAAQgcAQghAAQgiAAgbgQgAhbg1QgEAEAAAFQAAAEAEAEIA/A/QAAAHAFAFIAEAEQAEACAFAAQAFAAAEgCIADgEQAFgFABgGIAhghQADgDAAgGQAAgFgDgDQgEgEgFAAQgFAAgDAEIgfAeIgDAAIgCAAIg+g9QgEgEgFAAQgFAAgDAEg");
	this.shape_1.setTransform(25.35,27.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timdf, new cjs.Rectangle(0,0,50.7,55.7), null);


(lib.tick = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AhWAAIAjgiIAjAiIBEhEIAjAiIhoBng");
	this.shape.setTransform(8.4775,7.0133,0.9798,1.0108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tick, new cjs.Rectangle(0,0,17,14), null);


(lib.an_TextInput = function(options) {
	this.initialize();
	this._element = new $.an.TextInput(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.an_TextArea = function(options) {
	this.initialize();
	this._element = new $.an.TextArea(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.Symbol47111 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgwEtQhygDgkhPIgPAAIgCAAIgiAAIAAgeIAiAAIACAAIAZAAQAFAAAEADQAEADACAEQAYA8BOAKQgLglAVgjQACgEAEgCQADgCAEAAICNAAQB8gDADh9IAAjFQAAiDiDgDIgEAAIlOAAIAAgeIFWAAQCZAEAECZIAADNQgDCbieACIgEAAIh8AAQgMAdAQAeQADAFgBAGQgBAFgFADQgEAEgFAAIAAAAg");
	this.shape.setTransform(25,30.0753);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AihDzIgVgiQgMgJgTgBIgaAAIAAnfIFOAAIAEAAQCNACAACOIAADGQgDCFiGAEIh3AAQgKABgLALIgOAOIAIA3IhBABg");
	this.shape_1.setTransform(24,30.1);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol47111, new cjs.Rectangle(0,0,50,60.2), null);


(lib.Symbol46111 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhFEEIAAgeICLAAIAAAegAhFjlIAAgeICLAAIAAAeg");
	this.shape.setTransform(7,26);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhFDwIAAnfICLAAIAAHfg");
	this.shape_1.setTransform(7,25.975);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol46111, new cjs.Rectangle(0,0,14,52), null);


(lib.Symbol45111 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABREEQiigCgDibIAAjNQADiZCfgEIAHAAIAAAeIgEAAQiGADAACDIAADFQADB8CAAEIAHAAIAAAeIgEAAg");
	this.shape.setTransform(8.5,26);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ABCDwQiKgDgDiHIAAjFQAAiOCRgCIAEAAIACAAIAAHfg");
	this.shape_1.setTransform(9.425,25.95);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol45111, new cjs.Rectangle(0,0,17,52), null);


(lib.Symbol128 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("A1oIwQiWAAAAiWIAAszQAAiWCWAAMArRAAAQCWAAAACWIAAMzQAACWiWAAg");
	this.shape.setTransform(153.5,56);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol128, new cjs.Rectangle(0,0,307,112), null);


(lib.Symbol127 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABhGKQgYgWi1h3Ql1j0BXkDQBmjdEGASQFFA1BRETQBQDlhjDcQg6CDhRAAQg3AAhCg9gAjDiqQgxCUDUCJQBnBEA3A3QBxBwAwi9QABiCgtiCQguidi6geIgVAAQiDAAg2B0g");
	this.shape.setTransform(41.1777,45.5031);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol127, new cjs.Rectangle(0,0,82.4,91), null);


(lib.Symbol126 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ACDDaQgxgEgrgOQg9gTg3glQgwghgsguQhFhIg4hsICVhoQArBTA2A6QAdAfAfAYQAmAcArASQAkAQAnAIQA8AMBDgFIgoCgIgZAEQgcACgaAAQgXAAgWgCg");
	this.shape.setTransform(29.5,21.9941);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol126, new cjs.Rectangle(0,0,59,44), null);


(lib.Symbol125 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#020202").s().p("AnwkBQBJhtDQASQCYFAINCLQBLBlhUCLQqii/kTmhg");
	this.shape.setTransform(49.7244,35.1163);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol125, new cjs.Rectangle(0,0,99.5,70.3), null);


(lib.Symbol124 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ApcpzQBQhsB8AjQljMzVsHHQAFCEieAEQ0JnuDNtLg");
	this.shape.setTransform(63.3257,70.9982);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol124, new cjs.Rectangle(0,0,126.7,142), null);


(lib.Symbol123 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AjohlICBiBQCGDMDKAnIgTDZQkLgfizksg");
	this.shape.setTransform(23.3,23.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol123, new cjs.Rectangle(0,0,46.6,46.1), null);


(lib.Symbol122 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("Aj2gPQgOgJgDgQQgDgRAJgNQAJgOARgDQAQgEAOAKQDECDDbg7QAQgFAOAJQAOAHAFAQQAEAQgIAOQgIAOgQAFQhQAWhOAAQinAAichog");
	this.shape.setTransform(26.4589,8.904);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol122, new cjs.Rectangle(0,0,52.9,17.8), null);


(lib.Symbol117 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape.setTransform(2.4,26.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#916432").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape_1.setTransform(11.2,26.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#916432").s().p("AgQARQgHgHAAgKQAAgJAHgHQAHgHAJAAQAKAAAHAHQAHAHAAAJQAAAKgHAHQgHAHgKAAQgJAAgHgHg");
	this.shape_2.setTransform(6.4,18.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgBA7Qg4gBgsgYQgwgagBgiQAAgjAhgcQAfgcBAgMQA+gNA2AiQA1AgADAsQADApgrAZQgLAGgMAFQgiAegTA7QAMg2gvgVg");
	this.shape_3.setTransform(24.8598,13.3952);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol117, new cjs.Rectangle(0,0,39.9,28.8), null);


(lib.Symbol116 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC6B8").s().p("AhNB3Qh+gZgiiCQgPg7AOgjQBegEBSAKQCtAUB7BRIgRgCIglgBQg0ABgpALQg1AOgBAZQgBAZAyAVQA1AVBLAFIASABIASAAIgfAJIhAAPQgxAKg1AAQg8AAhCgNg");
	this.shape.setTransform(24.5996,13.1806);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol116, new cjs.Rectangle(0,0,49.2,26.4), null);


(lib.Symbol115 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC8474").s().p("AghBXIgRgaQgLgPgIgUQgkhMABghQAEgFAHgBQApgGArCCIAIAmQABAJAAAJIgbADIgGgHgABPAyIgOgWQgJgNgHgPQgeg+AAgcQAEgCAFgBQAjgGAkBsQACARAFAPIAAALIgXADQAAgCgEgDg");
	this.shape.setTransform(132.0487,35.4118);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A3695C").s().p("AgEBUIgIgmQgriCgpAGQgHABgEAFQABgVARgDQApgGAqCDIAIAlIABAbQAAAEgBAEIgEABQAAgJgCgJgABnA0QgFgPgCgRQgkhsgjAGQgFABgEACQAAgTAPgCQAjgGAjBtQADARAEAOIAAAWIAAAHIgFAAIAAgLg");
	this.shape_1.setTransform(132.325,34.3368);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFC6B8").s().p("AsHFUQhEkbCDhuQCxgjEYkLQEVkNDsgKQDsgLCZDSQBFBeAlBVQAuBoAABaQgBCigmB4IgHAUQgtBuisCEQi8CQoOAKIgcAAQn0AAhFkog");
	this.shape_2.setTransform(79.9026,63.5842);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol115, new cjs.Rectangle(0,0,159.8,127.2), null);


(lib.Symbol114 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AgGATQgKggAZgF");
	this.shape.setTransform(18.75,13.85,1.3425,1.3425,30.9682,0,0,0.8,-0.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("ADCA4QghhAhMA0QhNA0hUgCQhWgDgfi4");
	this.shape_1.setTransform(40.4212,24.2772,1.1456,1.1456);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AgXBSQgagIgMgdQgLgeAJghQAKghAagTQAagSAZAHQAaAIALAdQAMAegKAgQgJAigbATQgRANgSAAQgHAAgIgCg");
	this.shape_2.setTransform(13.7572,52.225);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6600").s().p("AhuCmQgPgUADgdQACgcAXgSQAXgSASgFQASgFAPATQAPAUgDATQgCAWgRAeQgSAegYABIgDAAQgVAAgOgSgAANCTQgNgZgDgWQgDgVAPgXQAQgXARgBQARgBAYAPQAXAQAAAcQAAAdgRAXQgRAXgXAEIgFAAQgUAAgLgWgAiLAWQgGgQABgQQABgKADgKQADgJAEgJQAJgPANgKQAWgQAYAOQAYAPAIARQAHARgIAbQgJAcgRAIQgSAIgZABIgBAAQgZAAgKgYgAAuASQgOgKgBgbQgBgcAOgQQAOgQAZgOQAYgOASAPQASAQACAcQACAdgQAXQgPAZgcAAIgDAAQgaAAgNgLgAgagzQgNgOgKgcQgKgbANgZQAOgaAXgJQAWgJATAOQATAOgBAjQgBAjgKASQgIAUgXAIQgIADgGAAQgMAAgIgJg");
	this.shape_3.setTransform(14.6724,51.4504);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#66CC00").s().p("Ag7BJIgDgDQgXg9AegrQAegsAnAGQAmAFAVgCQgUAOgMAAQgyABgXAiQgTAeAMAoIABADIgBADIgKAPIgEADIgCAAIgEgBg");
	this.shape_4.setTransform(24.9213,41.7184);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FCA491").s().p("AhLBMQgfggAAgsQAAgrAfggQAggfArAAQAsAAAfAfQAgAgAAArQAAAsggAgQgfAfgsAAQgrAAgggfg");
	this.shape_5.setTransform(11.9,12.25,1.1456,1.1456,0,0,0,-0.3,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol114, new cjs.Rectangle(0,0,63.7,69.9), null);


(lib.Symbol112 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#722F24").s().p("AgVBHQgXgUgKgkQgKgjAKgeQAJgdAXgGQAWgHAXAVQAXAVAJAkQAKAjgJAdQgKAegWAGIgLACQgQAAgSgRg");
	this.shape.setTransform(6.0439,8.7648);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol112, new cjs.Rectangle(0,0,12.1,17.6), null);


(lib.Symbol111 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape.setTransform(5.3788,7.7366,0.6,0.6,0,-15.2372,164.7628);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag4BZQgXglAAg0QAAgzAXglQAYgkAgAAQAhAAAYAkQAXAlAAAzQAAA0gXAlQgYAkghAAQggAAgYgkg");
	this.shape_1.setTransform(5.029,7.3655,0.6,0.6,0,-15.2372,164.7628);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol111, new cjs.Rectangle(0,0,10.1,14.7), null);


(lib.Symbol110 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape.setTransform(13.6991,17.4964,1.0736,1.0736,0,-9.6847,170.3153);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgrBoQgfgjgJg3QgKg2ASgqQASgrAjgGQAjgGAfAiQAfAiAJA3QAKA2gSAsQgTAqgjAGIgKABQgcAAgbgdg");
	this.shape_1.setTransform(13.15,16.7756);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#916432").s().p("AgyB7QgmgogMhBQgLhCAWgzQAWgzApgHQApgHAmAqQAlAoALBCQALBAgWAzQgWAzgpAIIgLABQgiAAgggkg");
	this.shape_2.setTransform(10.35,16.4,1,1,0,0,0,-0.1,-0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape_3.setTransform(29.4725,12.884,0.9841,0.9841,0,-9.722,170.278);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("Ag4BZQgXglAAg0QAAgzAXglQAYgkAgAAQAhAAAYAkQAXAlAAAzQAAA0gXAlQgYAkghAAQggAAgYgkg");
	this.shape_4.setTransform(28.9599,12.223,0.9841,0.9841,0,-9.722,170.278);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol110, new cjs.Rectangle(0,0,37.1,32.4), null);


(lib.Symbol109 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC6B8").s().p("AsCBNQAfgkA0gfQCChKC3AAQCNAABtAtIAHADIAIADIAKAFIAMAGIgBABQgjgIgoAAQhXAAg/AjQgZAPgPASQA5AcBMABQhyAziVAAQilAAh6g+gAEABjQBIgaAsguQgUgMgdgFQhHgMhSAcQgmANgfATIgBAAIAKgKIAIgIIAGgGIAFgFQBZhOCEguQCsg9CUAbQA8AMApAXQheBiicA3Qh2AqhqAAQgVAAgUgCg");
	this.shape.setTransform(77.075,13.8477);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol109, new cjs.Rectangle(0,0,154.2,27.7), null);


(lib.Symbol108 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3C4A43").s().p("AknimQBlhvCBAbQCXAgB5ChQBnCigPA1QgIBZh+AJQiEmBlEglg");
	this.shape.setTransform(32.096,41.0426,1,1,-10.0125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3C4A43").s().p("AknimQBlhvCBAbQCXAgB5ChQBnCigPA1QgIBZh+AJQiEmBlEglg");
	this.shape_1.setTransform(76.4753,29.794,1,1,23.2085);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol108, new cjs.Rectangle(0,0,99.2,63.5), null);


(lib.Symbol107 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape.setTransform(11.2515,20.0098,1.2533,1.2533,0,-17.4239,162.5761);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgnBfQgdgfgJgzQgJgxARgoQARgnAggFQAfgGAdAgQAdAfAJAzQAIAxgRAoQgQAnggAFIgKABQgZAAgZgbg");
	this.shape_1.setTransform(10.7034,19.3967,1.2736,1.2736,-7.7018);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape_2.setTransform(30.5347,15.0024,1.161,1.161,0,-11.9556,168.0444);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgnBfQgdgfgJgzQgJgxARgoQARgnAggFQAfgGAdAgQAdAfAJAzQAIAxgRAoQgQAnggAFIgKABQgZAAgZgbg");
	this.shape_3.setTransform(30.0533,14.3715,1.1798,1.1798,-2.237);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol107, new cjs.Rectangle(0,0,39.7,34.7), null);


(lib.Symbol105 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCA491").s().p("AhZBZQglglAAg0QAAg0AlglQAmglAzAAQA0AAAlAlQAlAlAAA0QAAA0glAlQglAlg0AAQgzAAgmglg");
	this.shape.setTransform(12.65,12.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol105, new cjs.Rectangle(0,0,25.3,25.3), null);


(lib.Symbol104 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ADCA4QghhAhMA0QhNA0hUgCQhWgDgfi4");
	this.shape.setTransform(26.2074,13.602,1.1796,1.1796);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AgGATQgKggAZgF");
	this.shape_1.setTransform(6.3,4,1.3823,1.3823,30.9546,0,0,3.4,-0.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol104, new cjs.Rectangle(-1,-1,51.1,26.7), null);


(lib.Symbol103 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape.setTransform(18.4225,21.284,0.9841,0.9841,0,-9.722,170.278);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgnBfQgdgfgJgzQgJgxARgoQARgnAggFQAfgGAdAgQAdAfAJAzQAIAxgRAoQgQAnggAFIgKABQgZAAgZgbg");
	this.shape_1.setTransform(17.9109,20.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#3C4A43").s().p("AAQAuQgqAUgvAMIgBgGQAlgaAxgJQgqADgwgNIAAgGQAvgGAsAMQgqgRgtgmIAAgFQA1ASAnAiQglgxgihCIACgDQAxA0AdA9QgOhFgBhFIADABQATBDADBEQAGg2Ahg4IAEADQgKAugTAyQgNAhgQAVIABgCQgWAdgsAmIgLAFQAfgvAnggg");
	this.shape_2.setTransform(12.3523,10.6431,0.984,0.984,43.9665);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol103, new cjs.Rectangle(0,0,26,32.9), null);


(lib.Symbol102 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#898782").s().p("AgRBBQAAgCgBgEIgCgWQgBgOACgPQAEg6AMgVQADAAAEACQAdAKgUBgQgGAOgCAMIgFAJg");
	this.shape.setTransform(2.1207,8.27);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#ADAAA4").s().p("AgOBMIAFgIQACgNAGgNQAThggcgLQgEgCgEABQAJgPALAFQAcALgUBgQgGAOgCAMIgJARIgDAFg");
	this.shape_1.setTransform(3.6038,7.8467);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol102, new cjs.Rectangle(0,0,5.5,15.7), null);


(lib.Symbol101 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#898782").s().p("AgCBSIgDgHIgHgZQgGgQgCgSQgLhIAJgbQAFgDAGABQAiAEAEB3IgDAhQAAAIgCAHg");
	this.shape.setTransform(2.7225,9.9357);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#ADAAA4").s().p("AAPBdQADgIAAgIIADggQgEh3gigEQgGgBgGACQAHgQAOABQAjAFACB2IgBAhQgDAMgDAKIgCAHg");
	this.shape_1.setTransform(3.35,9.2688);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol101, new cjs.Rectangle(0,0,6.3,18.6), null);


(lib.Symbol100 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AieDwQAUAkgXgoQgnhJAjg2QA/hBAngzQAvg8AWhLQARg3ABg1QAAgcASgSQASgTARASQAfAiAYAoQBRCKgxCgQgYBRg0BAQg/BMhBAKIgQABQg8AAgqhDg");
	this.shape.setTransform(18.2513,30.6824);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol100, new cjs.Rectangle(0,0,36.5,61.4), null);


(lib.Symbol99 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AAWDhQhNgdg/g4Qh8hxgCifQgBguAKgtQAGgZAZAHQAYAHAPAYQAcAtAqAmQA7A0BGAcQA9AYBXAXQA6AbAEBTQABAugCgoQgBBZhCAbQgbALggAAQgqAAg1gSg");
	this.shape.setTransform(24.4524,24.3403);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol99, new cjs.Rectangle(0,0,48.9,48.7), null);


(lib.Symbol98 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E8E5DD").s().p("AA2BcIAPgJQAtgcAAgjQAAgyhcgkQhPgfh5gVIAYAEQCWAWBbAkQBcAkAAAyQAAAjgtAcIgQAKQgOAHgRAGIgHADQgMgOgOgNg");
	this.shape.setTransform(17.925,11.875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol98, new cjs.Rectangle(0,0,35.9,23.8), null);


(lib.Symbol97 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AC3A7IgRgMQh7hQisgUQhTgJheAEIAHgLQAUghA2gFQBogKCGASQB5AVBQAfQBcAkAAAyQAAAjgtAcIgPAJQgegdghgXg");
	this.shape.setTransform(30.65,11.1214);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol97, new cjs.Rectangle(0,0,61.3,22.3), null);


(lib.Symbol96 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E8E5DD").s().p("AlBHFQgzguAAg+QAAgcAcg+QAbg/AAhHQAAgdgKhQIgKhOQAAihBkh+QBziQC3AAQB6AABaBbQBkBkAACZQAACjiFCAQgqAnhDAuQhKA1gKAIQgiAegcAsIgqBFQgwBHheAAQhHAAgzgtg");
	this.shape.setTransform(37.3,49.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol96, new cjs.Rectangle(0,0,74.6,99.5), null);


(lib.Symbol95 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AjEK0IgbgBQlwgGivhdQgggRgZgSQimh/gbmuQgdmuDDhqQDChrBQgWQBPgXAfgCQAggCCbABQCcABBGCPIAEAHQAeAZAGArIAbAxIAFAJQAbArAUAXQARATASAIQBEAgBYh2QBfiCCAgOQAjACAhAIQgggIgigCQASgCAVABQCZAEBlBeQBlBdBNCgQATAnAOAlQAqBxgIBbQgGBCgcBGQgTAtgbAuIgSAcQhfCPk1BvQjHBIj7AWQhzAKh+AAIgXAAg");
	this.shape.setTransform(102.1441,69.201);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol95, new cjs.Rectangle(0,0,204.3,138.4), null);


(lib.Symbol94 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("ABKC5QhqgmhhhoQhihngfhtQgFgRgDgPQAhA5C8AVQEOAfAfBqQAeBug1AyQgeAcgvAAQgkAAgugRg");
	this.shape.setTransform(26.7037,20.1672);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol94, new cjs.Rectangle(0,0,53.4,40.4), null);


(lib.Symbol93 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AgDDUQjHgMlGh0QHXBmDziJQFUjBACg1QABg2AACEQAACDioBqQiWBgiwAAIgmgCg");
	this.shape.setTransform(52.9,21.3645);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol93, new cjs.Rectangle(0,0,105.8,42.7), null);


(lib.Symbol92 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AgCCQIgEgEQgSAFgUAAQg6AAgpgrQgpgqAAg8QAAg7ApgqQAgghAqgIIADgDQAcgdAmAAQAnAAAcAdQAcAdAAAqQAAASgFAQIABAHQAkAFAaAYQAgAfAAArQAAArggAfQggAfguAAQgtAAgggfg");
	this.shape.setTransform(18.5,17.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol92, new cjs.Rectangle(0,0,37,35), null);


(lib.Symbol91 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AgjDAQgdgbAAgoQAAgIACgIQhEgDgygsQg2gxAAhDQAAhEA2gxQA2gwBNAAQBLAAA3AwQAWAUAOAYQArAHAhAdQAqAmAAA1QAAA2gqAmQgaAXggAJIAAABQAAAogeAbQgdAcgpAAQgpAAgdgcg");
	this.shape.setTransform(23.5,22);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol91, new cjs.Rectangle(0,0,47,44), null);


(lib.Symbol90 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AiCCPQgsgrAAg8QAAg7AsgrQAsgqA+AAQAKAAALACQADggAVgWQAbgcAlAAQAmAAAZAcQAbAcAAAnQAAAngbAcQgNAOgQAIQAGASAAAWQAAA8gsArQgsAqg9AAQg+AAgsgqg");
	this.shape.setTransform(17.5,18.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol90, new cjs.Rectangle(0,0,35,37), null);


(lib.Symbol89 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AuIKUQldjfg4nrQg5nsFyifQFxigJNBHQFOAoEBhUIAOgFIAGAFQAgAYAhAXIAOAKQAeAUAfATQEyC9EQgXIATgBIAFBXQAhK+l8EWQmUEoowAxQhkAJhdAAQmtAAkei4g");
	this.shape.setTransform(131.7784,84.3582);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol89, new cjs.Rectangle(0,0,263.6,168.7), null);


(lib.Symbol88 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E8E5DD").s().p("AjhBtQgfgTgdgUIgOgKQghgXgggYIgGgFIAygSIAtgTQCBg8BrhhQFFkmBMKPIAJBgIAAABIAAACIgTABQgdADgdAAQj2AAkRipg");
	this.shape.setTransform(37.125,27.7597);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol88, new cjs.Rectangle(0,0,74.3,55.6), null);


(lib.Symbol87 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E8E5DD").s().p("Ah1FxQgtgZgUgrQgIgRAAgaQAAgggBgSIgYkjQgDgegBgBQgBgBgDg9QgEg9BFhPQBEhNBZAAQBgAABABNQBBBOAAB3QAABKgnBNQgoBOAABOQAAANAJAvQACAughAhQgoAngeAOQgfAOgsAAQg0AAgrgZg");
	this.shape.setTransform(22.414,39.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol87, new cjs.Rectangle(0,0,44.9,78.8), null);


(lib.Symbol86 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E8E5DD").s().p("AjBEsIABhHIAmlDIgDgLIAHAAIAAgHQAAhHArgyIAHgHQAyg0BNgGQBPgGA2BFQAuA5gQBJQgDAPgGAPQgMAggMAXIhhD+QgFAegBAkg");
	this.shape.setTransform(19.4178,29.947);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol86, new cjs.Rectangle(0,0,38.9,59.9), null);


(lib.Symbol85 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#878480").s().p("AhuBTQgQgQAAg8IAChwID3AAIABAzQAEBMgBAKQgDAngaARQgdAShGAAQhXAAgWgXg");
	this.shape.setTransform(12.7278,10.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol85, new cjs.Rectangle(0,0,25.5,21.3), null);


(lib.Symbol84 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E8E5DD").s().p("Ag1EsQgBgkgGgeIhhj+QgLgXgMggQgGgPgDgPQgRhJAug5QA2hFBPAGQBOAGAyA0IAGAHQAsAyAABHIAAAHIAGAAIgCALIAmFDIABBHg");
	this.shape.setTransform(19.4572,29.947);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol84, new cjs.Rectangle(0,0,38.9,59.9), null);


(lib.Symbol83 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#878480").s().p("AhhBYQgagRgDgnQgBgKAEhMIABgzID3AAIACBwQAAA8gQAQQgWAXhXAAQhGAAgdgSg");
	this.shape.setTransform(12.7222,10.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol83, new cjs.Rectangle(0,0,25.5,21.3), null);


(lib.Symbol82 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AlBHFQgzguAAg+QAAgcAcg+QAbg/AAhHQAAgdgKhQIgKhOQAAihBkh+QBziQC3AAQB6AABaBbQBkBkAACZQAACjiFCAQgqAnhDAuQhKA1gKAIQgiAegcAsIgqBFQgwBHheAAQhHAAgzgtg");
	this.shape.setTransform(37.3,49.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol82, new cjs.Rectangle(0,0,74.6,99.5), null);


(lib.Symbol81 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("Ag1EsQgBgkgGgeIhhj+QgLgXgMggQgGgPgDgPQgRhJAug5QA2hFBPAGQBOAGAyA0IAGAHQAsAyAABHIAAAHIAGAAIgCALIAmFDIABBHg");
	this.shape.setTransform(19.4572,29.947);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol81, new cjs.Rectangle(0,0,38.9,59.9), null);


(lib.Symbol80 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AhhBYQgagRgDgnQgBgKAEhMIABgzID3AAIACBwQAAA8gQAQQgWAXhXAAQhGAAgdgSg");
	this.shape.setTransform(12.7222,10.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol80, new cjs.Rectangle(0,0,25.5,21.3), null);


(lib.Symbol79 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AjBEsIABhHIAmlDIgDgLIAHAAIAAgHQAAhHArgyIAHgHQAyg0BNgGQBPgGA2BFQAuA5gQBJQgDAPgGAPQgMAggMAXIhhD+QgFAegBAkg");
	this.shape.setTransform(19.4178,29.947);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol79, new cjs.Rectangle(0,0,38.9,59.9), null);


(lib.Symbol78 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AhuBTQgQgQAAg8IAChwID3AAIABAzQAEBMgBAKQgDAngaARQgdAShGAAQhXAAgWgXg");
	this.shape.setTransform(12.7278,10.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol78, new cjs.Rectangle(0,0,25.5,21.3), null);


(lib.Symbol77 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("Ah1FxQgtgZgUgrQgIgRAAgaQAAgggBgSIgYkjQgDgegBgBQgBgBgDg9QgEg9BFhPQBEhNBZAAQBgAABABNQBBBOAAB3QAABKgnBNQgoBOAABOQAAANAJAvQACAughAhQgoAngeAOQgfAOgsAAQg0AAgrgZg");
	this.shape.setTransform(22.414,39.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol77, new cjs.Rectangle(0,0,44.9,78.8), null);


(lib.Symbol76 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A5A39D").s().p("AguBxQgjglgKg8QgLg8AVguQAUgwAmgFQAlgHAiAmQAiAlAKA8QALA7gUAvQgUAugmAHIgLABQgfAAgdggg");
	this.shape.setTransform(9.5779,14.518);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol76, new cjs.Rectangle(0,0,19.2,29.1), null);


(lib.Symbol75 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BCB9B3").s().p("AG1HLQAkhXAVh0QAwkEitilQgjgigrgbQiviTlugQQimgIh6gXQAfgIAYgYIAEgFQCEAdC7AJQGHARCtCnQCtClgwEEQgVB0gkBXQgRAngTAiIABgDg");
	this.shape.setTransform(53.9378,46.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol75, new cjs.Rectangle(0,0,107.9,92.4), null);


(lib.Symbol74 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#8C8984").s().p("AipFZIgJgEQglgTgNgoQgMgnASglIECn7QATglAngNQAngMAlASIAJAFQAlATANAnQANAogTAlIkCH6QgSAlgoANQgQAGgQAAQgWAAgWgMg");
	this.shape.setTransform(23.378,35.6534);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol74, new cjs.Rectangle(0,0,46.8,71.3), null);


(lib.Symbol73 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#54514E").s().p("Ah1ByIAAhvQAAgnAXgeIALgMQAjgkAwAAQAxAAAiAkIAMANQAXAeAAAmIAABvg");
	this.shape.setTransform(11.775,11.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol73, new cjs.Rectangle(0,0,23.6,22.9), null);


(lib.Symbol72 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666460").s().p("ABTGtQgigjgxAAQgwAAgjAjIgLANIAAsVQAAgnAcgcQAcgcAmAAQAnAAAcAcQAcAcAAAnIAAMWIgMgOg");
	this.shape.setTransform(9.5,44.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol72, new cjs.Rectangle(0,0,19,88.6), null);


(lib.Symbol71 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#706D69").s().p("Ah1ByIAAhvQAAgnAXgeIALgMQAjgkAwAAQAxAAAiAkIAMANQAXAeAAAmIAABvg");
	this.shape.setTransform(11.775,11.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol71, new cjs.Rectangle(0,0,23.6,22.9), null);


(lib.Symbol70 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#8C8984").s().p("ABTGtQgigjgxAAQgwAAgjAjIgLANIAAsVQAAgnAcgcQAcgcAmAAQAnAAAcAcQAcAcAAAnIAAMWIgMgOg");
	this.shape.setTransform(9.5,44.2875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol70, new cjs.Rectangle(0,0,19,88.6), null);


(lib.Symbol69 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EFBAAC").s().p("AhTCRICIgzQgEiRgfh1IAPAfIADAFQAQAjAMAnQARBWADBlIiGAoQgSgMgPgMg");
	this.shape.setTransform(8.35,16.925);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol69, new cjs.Rectangle(0,0,16.7,33.9), null);


(lib.Symbol68 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDDCF").s().p("AiCA3IDTifIADAFQAeBLARBaQgMgngRgiIgCgFIgQggIgDgFIjNCaQgEgYgCgag");
	this.shape.setTransform(13.1,10.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol68, new cjs.Rectangle(0,0,26.2,21), null);


(lib.Symbol67 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC6B8").s().p("AhNCLQgOgTgLgUQgHgKgFgLIgKgUQgZg7gGhHIDUigQASAhAOAlQAfBMAQBZQARBXADBlIiHAoQg7gqgngzg");
	this.shape.setTransform(15.55,23.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol67, new cjs.Rectangle(0,0,31.1,46.4), null);


(lib.Symbol66 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC6B8").s().p("AgdEuQgpgOgag1QgwhdgQh1QgRhNgGhAQgIhOAMgfQAQgoA/gWQAygTA7ACQA7gCAvAYQA4AbAMAlQAKAegNBHQgLA7gTBJQgLA8gNAvIgPA/IgEAXQgKAggjAoQgWAXgfACIgMAAQgNAAgNgDg");
	this.shape.setTransform(18.7156,30.5334);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol66, new cjs.Rectangle(0,0,37.5,61.1), null);


(lib.Symbol65 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AglDeIgIAtIgegjIgCAZIgXgjIgMAZIgHgfIAAAAIAAgBIgDgNIgjAgQAkg4AEg4IAAgLIAajdIAAADIAEgaQAAgyAfgkIAFgFQAjglA3gEQA4gFAnAxQAhApgMA1QgCAKgEALQgJAWgIARIhFC1QgDAPgBASIAAAAIAPBkIgWgZIgKAUIgPgPIgKAeIgWgXIgFAhg");
	this.shape.setTransform(15.81,26.6771);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol65, new cjs.Rectangle(0,0,31.6,53.4), null);


(lib.Symbol64 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EDE9E1").s().p("AgSF8IAGADQgqg5ghg5QiFjdALinQAJiYB9hnQAVgRBGhVQA/ApA/AoQgpCGAACeQAAAygCAsIBwFZIhug7Ig8DIg");
	this.shape.setTransform(21.1115,47.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol64, new cjs.Rectangle(0,0,42.2,95.3), null);


(lib.Symbol63 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AnTIJQgygfgugoQjzgKgpg7QgxhIgIlqQgChSABg/QgMhRAAhQQAAh7BUg3QBAgqBnAAQBuAAFdBIQFbBHDjAAQDQAACOipQBIAzBIAwIA5AmQhHBVgVARQh8BngKCXQgKCnCEDdQAiA5AqA5IgGgDIAGALQglArgyAfQh6BLjuAfQjeAcmYAAQiPAAiJhVg");
	this.shape.setTransform(91.825,60.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol63, new cjs.Rectangle(0,0,183.7,121.3), null);


(lib.Symbol61 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E89785").s().p("AgMlYIAGgEIBMIgQAFBqhgAuIgCABQhilIBtltg");
	this.shape.setTransform(7.0332,34.875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol61, new cjs.Rectangle(0,0,14.1,69.8), null);


(lib.Symbol60 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCA491").s().p("AgNFFQkxlqHGk/QhtFtBiFIQgrAUggAAQgoAAgXggg");
	this.shape.setTransform(13.621,35.6553);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol60, new cjs.Rectangle(0,0,27.3,71.3), null);


(lib.Symbol59 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCA491").s().p("AAyFOQi8gogbjFQgJhAALg5IgIgIQgXgYgOggQgehEAfhDIAAAAQAYg0ArgeIAAAAQBCgxBfASQAIACAFAHQAFAHgCAIQgBAIgHAEQgHAFgIgBQhNgPg2AnIAAAAQgjAYgTAqIAAAAQgXAzAWAzQAJAUANAQIAJgXQAxhtB3ghIgDADQAmgPAcgBQAogCAaAiIABAAQAeAgg5BYIAAAAQgxBMhCAZIgBAAQg9AYg4gVQAAASADATQAQB1CXAeIBnAVQAwAQAFAkQAGArg2AUQgdAMgkAAQgcAAgggIgAAbi8IABAAQgVAKgRAMIgBAAQgaARgZAVIgDACQgOAZgJAYQgJAXgDAXIAAAAIABAAIADACIABAAQAtATAygTIAAAAQA3gWAqhBIAAAAQAkg4gIgRIAAAAQgNgRgUAAIgBAAQgaACgmAQg");
	this.shape.setTransform(20.3885,32.1583);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol59, new cjs.Rectangle(-2,-2,44.8,68.4), null);


(lib.Symbol58 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDDCF").s().p("Ah4B4QgxgxAAhHQAAhFAxgzQAzgxBFAAQBHAAAxAxQAyAzAABFQAABHgyAxQgxAyhHAAQhFAAgzgyg");
	this.shape.setTransform(17,17);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol58, new cjs.Rectangle(0,0,34,34), null);


(lib.Symbol57 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F9B6AB").s().p("AoAC7Qj3g8i8huQibhbhjh0QBGA0BWAuQDPBtEQA8QEQA7ErAAIBlgGQLehsDkikQBKg1A8gyQhVBiiRBzQjPCkqbBsIhcAGQkPAAj3g7g");
	this.shape.setTransform(120.175,24.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol57, new cjs.Rectangle(0,0,240.4,49.2), null);


(lib.Symbol56 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC6B8").s().p("ApOM5QkQg8jPhuQhWguhGg0QgYgdgVgfQhvijAAi/QAAl5D1i0QDXifFVAdQB+ALAugHQAlgFCTgwQCqg3CBg/QAegOCQhNQBQgrA+gQQBSgVD5gBQD4gBDEEJQDEEJAQCqQAPCqgjCZQgiCbhVCAQgZAmgkAqQg8AyhKA2QjkClreBrIhkAGQksAAkQg7g");
	this.shape.setTransform(138.2273,88.3998);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol56, new cjs.Rectangle(0,0,276.5,176.8), null);


(lib.Symbol55 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6D2D23").s().p("AiECIQg2hegBiDQABgmAEgiQC2iJC3CJQAFAiAAAmQAACDg4BeQg2BfhOAAQhMAAg4hfg");
	this.shape.setTransform(18.75,23.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol55, new cjs.Rectangle(0,0,37.5,46.2), null);


(lib.Symbol54 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#973F31").s().p("AiECIQg2hegBiDQABgmAEgiQC2iJC3CJQAFAiAAAmQAACDg4BeQg2BfhOAAQhMAAg4hfg");
	this.shape.setTransform(18.75,23.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol54, new cjs.Rectangle(0,0,37.5,46.2), null);


(lib.Symbol53 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CE5542").s().p("ABDCQQgMgJAQggQAFgMAIgMQAMgTASgUQAeghAfgQQAfgQAKAKQALALgOAdQgIAQgMARQgLAPgOAOQgfAjgdAQQgTALgLAAQgHAAgEgFgAhZCFQgLgNAVgcQAHgJAIgIQAQgUAYgSQAjgcAigKQAggKAJAMQAJANgVAaQgRAagfAYIgHAFQgRANgPAJQgSALgRAFQgQAGgKAAQgLAAgEgGgADTB5QgMgHAJghQAFgUALgVQAGgOAJgQQAZglAcgWQAbgVAMAJQAMAJgIAfQgGAVgLAVQgHAOgKAOQgYAngbAVQgSAPgMAAQgFAAgEgDgAj3BLQgGgOAbgWQAYgTAigQIAJgEQAqgOAjgCQAigBAFAOQAFAOgaAUQgSAOgWAMIgcAMQgrAQghACIgIAAQgbAAgEgMgAFkA9QgPgFAAgiIACgWQACgaAKgcQANgrAVgcQAVgbANAFQAPAFAAAhQgBAjgOApIgGASQgMAfgQAVQgRAZgMAAIgEgBgAlLAJQgjgFgCgOQgCgPAfgQQAegPAsgHIAMgCQAlgEAdAFQAiAHACAPQACAPgeAOIgIADQgbAMgoAGQgZAEgVAAQgRAAgOgDgAmRhKQgigIgBgPQgCgPAggOQAagKAhgFIAQgCQAtgEAiAIQAhAIACAOQAAAPgfAOIgXAIQgYAGgcADQgSACgPAAQgZAAgUgFg");
	this.shape.setTransform(43.7442,14.8589);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol53, new cjs.Rectangle(0,0,87.5,29.8), null);


(lib.Symbol52 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B24A39").s().p("AAgD0QgLgKARgfIAHgLIgdgFIgPgCIgDADIgHAEQgSAMgRAJQgSAJgRAFQgiAJgIgMQgJgOAWgaQAHgJAJgIIAFgEIgugPIgOAEQgsAOghAAQgjAAgEgOQgFgOAcgUIAOgJQgXgLgWgNQgqAEgegHQgigIgCgPQgBgNAbgNQgVgTgLgOIgXgFQgigKAAgPQgBgPAhgMQATgHAWgDIARgQQCdhzDTgnQDTgnCXBjQBSA2gWChIAAABQgDAjgQAoIgHASQgOAfgRAUQgVAbgOgGQgPgFADgiIABgMQgZAMgZAJQgbAlgbATQgbAUgNgKQgMgIALggIACgFQgeAEgeAAQgfAcgcANQgRAJgLAAQgIAAgFgFg");
	this.shape.setTransform(44.2562,24.9316);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol52, new cjs.Rectangle(0,0,88.5,49.9), null);


(lib.Symbol51 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#973F31").s().p("AiaJNIANAIQnchuhMlbQgigtgRgnQgTgtAOgLQAMgIAeASIAAgJQgWgfgMgcQgTgtAOgLQAMgKAhAXIACgQQgWgggNgdQgTgtAOgLQAOgLAnAdIAEAEIADgMQgYgigNgeQgTgtAOgLQAOgLAmAdIAOALIAFgPQgagtgNglQgOguAPgKQAOgJAkAhQAcAZAdApQB0B+B6A0QAkAGAoALQDHA0B1idIACAAIBeh8QAIgMB+h/QB9iABRB/QBRB+AUA3QAlBiAUA7IAUA8IAAgFIAKAWQANAeARAgQC7FtnWDgQjVBmi2AAQhdAAhWgbg");
	this.shape.setTransform(75.5913,61.6521);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol51, new cjs.Rectangle(0,0,151.2,123.3), null);


(lib.Symbol49 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CE5542").s().p("AAkCRIgFgDIgLgMIgPAMIgFACQgYAWgWgFQgXgFgOgdQgbAOgWgJQgVgKgIgeIgBgFIgFgQIgTACIgEgBQggAGgRgPQgSgPABgfQgegCgOgRQgOgTAKgfIAAgEIAEgSIgLgEIgGgDIgDgBQgNgFgJgGQAdgfAcgqIAKAEIADACIAGACIAKAEIgEAQIAAAEQgJAdANARQAMARAdABQgCAdAQAOQAQAOAegGIAEABIARgCIAEAPIABAEQAIAbATAKQAUAHAZgMQANAaAWAFQAUAEAVgTIAFgDIAOgKIAKAKIAEAEQAVAVAUgCQAWgCAPgZQAZARAUgHQAUgHAKgcIACgEIAHgPIAQADIAEABQAcAIASgMQAOgLAEgYIAAgFIABAAQATAnAZAnQgQALgZgBIAAAGQgDAagQAMQgUAOgegJIgFgBIgQgEQgFAIgDAKIgCAEQgLAfgWAHQgWAHgbgSQgRAbgWACIgEABQgVAAgUgWg");
	this.shape.setTransform(34.3,16.658);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol49, new cjs.Rectangle(0,0,68.6,33.3), null);


(lib.Symbol48 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B54B3A").s().p("AAuGsIgEgEIgKgKIgOAKIgFADQgWATgUgEQgVgFgNgaQgZAMgUgHQgUgKgHgcIgBgEIgFgPIgRACIgDgBQgeAGgQgOQgQgOABgdQgcgBgMgRQgNgRAIgdIABgEIAEgQIgLgEIgFgCIgDgCIgKgEQAUgfATgkQAagzAXg+IAJgmQAgiTAqhiQAohdAxgxQBKhKBgAcQB/AmAWBiQAKAxgPA/QgJAlgRAqQggBKgGBSQgDAmACAoQATBmA3BuIAAAAIgBAFQgDAYgOALQgSANgcgIIgEgCIgQgDIgHAQIgCAEQgKAcgUAHQgVAHgYgRQgPAZgWACIgDAAQgTAAgTgTg");
	this.shape.setTransform(29.225,44.6894);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol48, new cjs.Rectangle(0,0,58.5,89.4), null);


(lib.Symbol47 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#973F31").s().p("AAfBFIgDgCIgHgFQgQgLgLgBQgHAAgJAEIgQAIIgFADIgDACQgWANgNgSIgCgEQgJgPgHgpIgBgGQgKgqAFgOQAFgOAYgCIA2gBIAdAAIA+AFQAfADAGAZQAFAVgNAhIgCAGQgNAggJAOIgEAFQgJALgLAAQgJAAgKgJg");
	this.shape.setTransform(10.77,7.7639);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol47, new cjs.Rectangle(0,0,21.6,15.6), null);


(lib.Symbol46 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#722F25").s().p("AAfBFIgDgCIgHgFQgQgLgLgBQgHAAgJAEQgHADgJAFIgFADIgDACQgWANgNgSIgCgEQgJgPgHgpIgBgGQgKgqAFgOQAFgOAYgCIA2gBIAdAAIA+AFQAfADAGAZQAFAVgNAhIgCAGQgNAggJAOIgEAFQgJALgLAAQgJAAgKgJg");
	this.shape.setTransform(10.77,7.7639);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol46, new cjs.Rectangle(0,0,21.6,15.6), null);


(lib.Symbol45 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F9B6AB").s().p("AgdEuQgpgOgag1QgwhdgQh1QgRhNgGhAQgIhOAMgfQAQgoA/gWQAygTA7ACQA7gCAvAYQA4AbAMAlQAKAegNBHQgLA7gTBJQgLA8gNAvIgPA/IgEAXQgKAggjAoQgWAXgfACIgMAAQgNAAgNgDg");
	this.shape.setTransform(18.7156,30.5334);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol45, new cjs.Rectangle(0,0,37.5,61.1), null);


(lib.Symbol44 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B07A3D").s().p("ADzKLQgGAAgugQQgogSgKgBQg2gHgsAQQgrAPgfgEQhygPhshbQhohVhNiJQhPiKgiieQgkikAUibQAZi5B3hfQAtgkA0gQQArgPAhAEQDFAaA/ChQARArARBWQAQBMANAaIF9EzQAwA2AWAhQAzBOgJBAQgKBLiDCMQh+CFg3AAIgFgBg");
	this.shape.setTransform(57.1426,65.1648);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol44, new cjs.Rectangle(0,0,114.3,130.4), null);


(lib.Symbol42 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("AjPC6QgthKBFhgQBEhegXhbQgYhbBNAAQBMAAA2BMIAHAKQATgoAjgFQAmgGAiAmQAiAkAKA9QALA8gUAuQgUAugmAHQgfAFgcgYQgKBNgpA5Qg2BNhMAAQhNAAgthLg");
	this.shape.setTransform(22.5887,26.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol42, new cjs.Rectangle(0,0,45.2,52.2), null);


(lib.Symbol40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#755028").s().p("AkWChIBDlPQAVhWBPBGQBvDQDdBMQB8A2iMAdQjOALh0hbIg8BhQgpAcgYAAQgkAAAAg9g");
	this.shape.setTransform(27.8997,22.2507);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol40, new cjs.Rectangle(0,0,55.8,44.5), null);


(lib.Symbol38 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("AkJDGQDcifA0kMQBAhoA1BZIC5FdQAOAsgNAVQgphtiSjGQAlB0g4B0QhiCGjiA3QgVACgRAAQhvAABohYg");
	this.shape.setTransform(31.6235,28.5699);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol38, new cjs.Rectangle(0,0,63.3,57.2), null);


(lib.Symbol37 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("ACiJgQgwgNi9hEQi+hDkgm4QiVjQggihIAMAAQAwAAAhgiQAigiAAgwQAAgOgDgOQAcAUAkAAQAwAAAhgjQAighAAgwQAAgKgCgJIAaAIQAuANA2ALQB6AYCmAIQFuAPCvCTQArAcAjAhQCtCmgwEDQgVB0gkBXIgBADQgiA4gqAoQh4ByhyA4IgUAIQgbAKggAGQguAJg5AAIgNgBg");
	this.shape.setTransform(73.5378,60.855);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol37, new cjs.Rectangle(0,0,147.1,121.7), null);


(lib.Symbol35 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#ADAAA4").s().p("AFkKAQiZgZjTioQgkgdglggQhThIhbhcQi2i6g0icQguiJA0h0QALgaARgZQA5hYA7g2QAmgjAmgVQBGgnBIAIQBPA4CPAfIgFAFQgYAYgfAIQg1gLgtgNIgJgIQgVgWgIgbIgIAAQAQAWAEAbQABAJAAAJQAAAwghAiQgiAigwAAQgkAAgcgTQADANAAAPQAAAwghAhQgiAjgwAAIgMgBQAgChCVDRQEgG3C+BEQC+BDAwAOQhGgChWgNg");
	this.shape.setTransform(51.1829,65.5062);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol35, new cjs.Rectangle(0,0,102.4,131), null);


(lib.Symbol34 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AhdEIQh9gSgzhSQgzhSA0hjQA0hjB0hJQBzhIBwgDQBwgDArBFQArBFhdAYQhcAYg2C0QgyCmhrAAIgWgBgACEiyQglAHgrAbQgrAbgWAeQgXAfALATQAMATAogCQApgDAdg1QAcg1AggMQAigMgKgRQgHgLgUAAQgKAAgMADg");
	this.shape.setTransform(29.5377,26.5224);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E89785").s().p("AhlA/QgMgTAXgeQAXgdArgbQAqgbAmgIQAmgHAKAQQAKAQghAMQggAMgdA1QgcA0goADIgJAAQgiAAgKgRg");
	this.shape_1.setTransform(37.1983,16.3945);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol34, new cjs.Rectangle(0,0,59.1,53.1), null);


(lib.Symbol33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#ADAAA4").s().p("Aj/CmQglg9AvhXQAuhWBng+QBmg/BigCQBjgBAsBIQAsBJgjBpQgkBpikgdQijgeg3A/QgcAhgYAAQgXAAgSgeg");
	this.shape.setTransform(27.2056,19.5744);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol33, new cjs.Rectangle(0,0,54.4,39.2), null);


(lib.Symbol32 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("ACYF+QhcgBh4iCQh5iCgJiVQgHiVAdhkQAehlB3gDQB1gEgPCDQgPCCgiCKQgiCLB6B0QB5BxhYAAIgDAAg");
	this.shape.setTransform(19.2214,38.2208);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol32, new cjs.Rectangle(0,0,38.5,76.5), null);


(lib.Symbol30 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AklGtIgHAAQgwAAgigjQghghAAgwQAAgnAWgeQgmgFgbgcQgigiAAgwQAAgvAigjQAdgdAogEQgOgYAAgfQAAgvAhgjQAighAwAAIAMAAQgQgIgNgOQgighAAgwQAAgwAigiQAhgiAwAAQAwAAAiAiQAVAWAIAbQAGgLAJgJQAighAwAAIADAAQADgqAdgfQAighAwAAQAwAAAhAhQAhAiABAvIABACQAJAJAHALQASgHAVAAQAMAAALADQAcgUAlAAQAwAAAiAhQAhAjAAAvQAAARgEAQQAWAdAAAnQAAAwgiAhQghAjgwAAQgwAAgigjQgVgVgIgbIgIgBQAVAeAAAmQAAAvghAhQgiAjgwAAQgkAAgcgUQADAOAAAOQAAAwghAiQgiAigvAAQgOAAgOgDIAAAFQAAAwghAiQgRARgVAJIAAAKQAAAwghAiQgiAigwAAQgoAAgdgXg");
	this.shape.setTransform(49.275,45.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol30, new cjs.Rectangle(0,0,98.6,90.5), null);


(lib.Symbol29 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B97534").s().p("AB0LGIomgtQmthJgCn1QASmYFiCSQGWCAEVg6QFhg8CEoXQBRhXBFCLQBFCKgvA5Ig6LhQiLG7luAAQhPAAhZgVg");
	this.shape.setTransform(86.5933,73.055);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol29, new cjs.Rectangle(0,0,173.2,146.1), null);


(lib.Symbol28 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("AjABnQhPhJAAhlQAAg5AYgvQEkBKDagiQAJAeAAAiQAABlhQBJQhPBJhxAAQhvAAhRhJg");
	this.shape.setTransform(27.2,17.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol28, new cjs.Rectangle(0,0,54.4,35.2), null);


(lib.Symbol27 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("AAoGTQhtgBgJhJQgJhJhKjxIhIjhQA0hjBFg3QCJhwBTDWIgdIaQBogpAkA0QAdArgcAdQgMgggjgVQAaApAEAZIAAAAIAAAAQgJAGgJAEQgyAVhWAAIgJAAg");
	this.shape.setTransform(23.3893,40.3523);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol27, new cjs.Rectangle(0,0,46.8,80.7), null);


(lib.Symbol26 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("Ai/DyQg8gzARhqQARhqBUhkQBUhkBlgiQBmgjA4AtQA2AtguBHQgwBHgwCMQgxCNhmAjQgpAOgjAAQgyAAgkgeg");
	this.shape.setTransform(23.8925,27.1468);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol26, new cjs.Rectangle(0,0,47.8,54.3), null);


(lib.Symbol25 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2EFE7").s().p("AkdPZQgigjgHgtQgXgIgSgTQgMgNgIgOQgIAMgLAMQgrArg+AAQg9AAgrgrQgbgcgKgjIgEAAQgvAAgigiIgJgKQgZAKgeAAQg9AAgrgrQgfgggJgpIgKAAQgwAAgigiQghgigBgwQABgvAhgjIALgKIgKgNQgLAYgUAUQgrArg8AAQg+AAgrgrQgrgsAAg9QAAg9ArgsQANgNAOgJQgDgNAAgOQABgPADgOQgPgJgNgOQgrgrAAg9QAAg9ArgrQAQgQATgKIgBgNQABgnAWgfQgOgJgNgNQgrgrAAg9QAAg9ArgsQArgrA9AAQAOAAAMACQgFgSgBgUQAAgwAigiQAigiAvAAQAsAAAgAcIASgPQgGgVAAgWQAAg9ArgsQAlgmA0gFQgCgLAAgLQAAg9ArgsQArgrA+AAQA0AAAnAgQAIgQAOgOQAhgiAwAAIAHAAIAOgPQArgrA9AAQA7AAAqAoQAHgNAMgMQAhghAwAAQAwAAAiAhQAWAYAHAdIANgPQArgrA9AAQA5AAApAkQAIgMAKgLQAsgrA9AAQA9AAArArQAaAaAKAgIAUgBQA+AAArArQAqAsABA9IgBALQAZgJAdAAQAyAAAnAdIAGgGQArgrA+AAQA8AAArArQAsAsgBA9QABArgWAiQAWAJASASQAXAXAHAdQAdgOAkAAQA8AAArArQAsAsgBA9QABA9gsArQgUAVgZALQAMAhAIAhQAhAHAZAZQAhAiAAAwQAAAvghAhQgTATgXAJIgDAlQAHAFAIAHQAhAjAAAvQAAAwghAiQgiAigwAAIgCAFQAOAdAAAiQAAA9grAsQgcAcgjAKQgJATgQAQQghAigwAAQgRAAgPgEIgGAFIAAAHQAAA9grAsQgrArg9AAIgVgBQgIARgOAOIAAAMQAAA9grAsQgrArg9AAQg9AAgsgrQgbgcgKgjIgEABQgIAZgUAUQgiAigwAAQgvAAgigiIgGgHIgbAEQgKAhgbAbQgrArg8AAQg6AAgpgmQgQgEgPgIQgKAfgaAaQgrArg8AAQg+AAgrgrg");
	this.shape.setTransform(131.9,102.825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol25, new cjs.Rectangle(0,0,263.8,205.7), null);


(lib.Symbol24 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B97534").s().p("AAtGWQhqgGgJhJQgJhKhKjxIhIjhQA0hjBFg3QCJhwBTDWIgdIaQBEgaAwAvQAqAqgiAgQgMgiglgVQAcArADAaQgqAZhOAAIgcgBg");
	this.shape.setTransform(22.5734,40.6996);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol24, new cjs.Rectangle(0,0,45.2,81.4), null);


(lib.Symbol23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("Ag1A5QgWgYAAghQAAggAWgYQAXgXAeAAQAgAAAWAXQAWAYAAAgQAAAhgWAYQgWAXggAAQgeAAgXgXg");
	this.shape.setTransform(7.6,8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol23, new cjs.Rectangle(0,0,15.2,16), null);


(lib.Symbol22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B97534").s().p("AhwGZQgwgrgnjYQgmjYALhNQALhPAPgVQARgVCbhjQCnhrAlAwQAlAvAMBAQANBAgXAVQgPBoiPA7IgsAbQgoAhABA9QAAA+AtCcQAzADAkASQAjATgEAvQgBAOgJAMQgJgogpgYQAiA2gDAaQgaAQgvAKQggAHgbAAQg3AAghgdg");
	this.shape.setTransform(22.9814,43.8263);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol22, new cjs.Rectangle(0,0,46,87.7), null);


(lib.Symbol21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#916432").s().p("AhwGZQgwgrgnjYQgmjYALhNQALhPAPgVQARgVCbhjQCnhrAlAwQAlAvAMBAQANBAgXAVQgPBoiPA7IgsAbQgoAhABA9QAAA+AtCcQA4gNAgAgQAhAggDApQgBAMgJAKIAAgBQgJgogpgYQAiA2gDAaIgBABQgZAPgvAKQggAHgbAAQg3AAghgdg");
	this.shape.setTransform(22.9814,43.8263);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol21, new cjs.Rectangle(0,0,46,87.7), null);


(lib.Symbol20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AhgERQghgTgPggQgGgMAAgUIAAgkIgSjWIgDgXQgBgCgDgsQgCgtAzg7QAyg4BBAAQBGAAA+AbQA9AbgHBWQgHBWgkBIQgkBIAAA6QAAAJAHAiQACAjgZAYQgdAdgWAKQgXAKggAAQgnAAgfgRg");
	this.shape.setTransform(17.5799,29.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol20, new cjs.Rectangle(0,0,35.2,58.1), null);


(lib.Symbol19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#96938E").s().p("AiMHvQgwgggNhAQgGgcAIhHQAIhIgPhJQgGgdgYhPQgLglgPg3QgnjdBeiCQBdiCCaANQCbANAjBNQAVAwAMA8QAPBIgGBIQgHBfgrBeQgYA0gpBCQguBJgFAMQgUAngNA1IgSBSQgWBWhHAaQgUAIgUAAQggAAgegUg");
	this.shape.setTransform(27.4014,51.4624);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol19, new cjs.Rectangle(0,0,54.8,103), null);


(lib.Symbol18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AiMHvQgwgggNhAQgGgcAIhHQAIhIgPhJQgGgdgYhPQgLglgPg3QgnjdBeiCQBdiCCaANQCbANAjBNQAVAwAMA8QAPBIgGBIQgHBfgrBeQgYA0gpBCQguBJgFAMQgUAngNA1IgSBSQgWBWhHAaQgUAIgUAAQggAAgegUg");
	this.shape.setTransform(27.4014,51.4624);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol18, new cjs.Rectangle(0,0,54.8,103), null);


(lib.Symbol17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AA/gQQh9hSjKgFIgIgKQBtABA6gLQBYgOBjAmQBkAnA3BEQAcAjAIAhQgcAegeAVQgbg/h9hQg");
	this.shape.setTransform(27.325,12.7517);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(0,0,54.7,25.5), null);


(lib.Symbol16 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EDE9E1").s().p("AhNBsIBegoIgCgBQh0AGhog+IBbgiQgNAEgbgSQgcgSg5hHQDKAFB9BSQB+BQAaA/IgBABQghAVhRABg");
	this.shape.setTransform(24,12.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol16, new cjs.Rectangle(0,0,48,25.4), null);


(lib.Symbol15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A5A39D").s().p("AiDCsQgxgpgYhKQgYhKASg+QASg/AvgOQAugPAyAqQAYAUARAbQADgcAIgZQAWg5AsgIQAtgKAqArQAqAqAOBHQAQBFgWA5QgVA3gtAKQgsAJgqgrQgKgKgIgLQgCAVgFATQgSA+guAPQgMAEgNAAQgjAAgkgfg");
	this.shape.setTransform(21.8843,20.2703);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol15, new cjs.Rectangle(0,0,43.8,40.6), null);


(lib.Symbol14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AhEBkIgDAAQhhBCh5gBIA9hMQgKAKghgBQghgChVgfQAngWAmgRQg0gdgggkQAggkA0ggQCChLC2AAQApAAAnAEQCEANBkA6QA1AgAfAkIgBAAIgLgGIgKgEIgIgEIgHgDQhugtiMAAQi2AAiCBMQgTALgSANQBdgeBUADQCUAFA4AoIgBABQgRAjhFAqIi3BYg");
	this.shape.setTransform(39.65,18.325);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol14, new cjs.Rectangle(0,0,79.3,36.7), null);


(lib.Symbol13__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AgUhUQAdAlAAAwQAAAxgcAkAg9g1QATAYAAAdQAAAfgTAXAAWh1QAoAyAABDQAABEgpAy");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AgUCRQhPgQgbgcIgBgBQAmg5CKg1QBBgaBOgGIgKgCQiTgbisA9QiEAthYBPIgGAFIgGAGIgIAIIgJAKIgBAAQASgtAngwQBLhXB4g4QAkgRAmgOQCsg9CTAcQA8AMApAYQgPAnghAqQAlADAoAHQhGA4gfANQgeAMgMgHIBSA1QhyAohxgdIgDABIBVA6g");
	this.shape.setTransform(38.775,16.6727);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13, new cjs.Rectangle(0,0,77.6,33.4), null);


(lib.Symbol12__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("Agjg1QATAXAAAeQAAAfgTAXAAFhVQAfAlAAAxQAAAwgdAl");
	this.shape.setTransform(3.55,11.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AgTh1QAnAyAABDQAABEgoAy");
	this.shape_1.setTransform(10.3,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AAXKiQjWhzimkTQimkUiIkRQhtjcDJh2QAygdBFgXQFah0B/CDQCACCDWCqQDWCrBdDvQBcDtkCDtIgFAFQizCiicAAQhLAAhGglg");
	this.shape.setTransform(69.8709,71.0473);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12, new cjs.Rectangle(0,0,139.7,142.1), null);


(lib.Symbol11__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AgIg1QARAYAAAdQAAAfgRAX");
	this.shape.setTransform(0.925,11.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AgohUQAeAlAAAwQAAAxgdAkAABh1QAoAyAABDQAABEgpAy");
	this.shape_1.setTransform(8.225,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C9C7BF").s().p("AhyBkQBQhgCQi4QAFASAAASQAAA9gWA+IgyBzQgSAqgOAsQg+gng/gpg");
	this.shape.setTransform(11.5,18.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11, new cjs.Rectangle(0,0,23,36.1), null);


(lib.Symbol10__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AgUhUQAdAlAAAwQAAAxgcAkAAWh1QAoAyAABDQAABEgpAyAg9g1QATAYAAAdQAAAfgTAX");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


(lib.Symbol10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AAA8A2").s().p("AhECwQhIgwhIgzQAXgcAVghQAng4A4hlQAuhIAoAAQBSAABAA/QApAqANAqQiRC3hPBhIg5gmg");
	this.shape.setTransform(21.3,21.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10, new cjs.Rectangle(0,0,42.6,42.8), null);


(lib.Symbol9__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AqiDXIAAmtIVFAAIAAGtg");
	this.shape.setTransform(67.5,21.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9__vol_bar, new cjs.Rectangle(0,0,135,43), null);


(lib.Symbol9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#96938E").s().p("AhWERQghgTgPggQgFgMAAgUIgBgkIgSjWIgCgXQgCgCgCgsQgDgtAzg7QAyg4BCAAQBGAAAwA4QAwA6AABYQAAA2gdA5QgeA5AAA6QAAAJAHAiQACAjgZAYQgdAdgXAKQgWAKggAAQgnAAgggRg");
	this.shape.setTransform(16.5442,29.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9, new cjs.Rectangle(0,0,33.1,58.1), null);


(lib.Symbol8__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAgDIhbBaIgqgpICFiFIApArIAAAAIBdBaIgrApg");
	this.shape.setTransform(13.35,8.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8__vol_bar, new cjs.Rectangle(0,0,26.7,17.5), null);


(lib.Symbol8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#96938E").s().p("AgmDiIgHAtIgegjIgDAZIgWgjIgNAZIgKgtIgjAgQAng6ABg7IACAAIAAgPIAbjmIgCgIIAFAAIAAgFQAAgzAfgkIAFgFQAjgkA3gFQA4gFAnAyQAhAogMA1QgCAKgEALQgJAXgIAQIhFC1QgEAVgBAZIAPBgIgXgZIgKAUIgPgPIgKAeIgVgXIgFAhg");
	this.shape.setTransform(15.885,27.1021);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8, new cjs.Rectangle(0,0,31.8,54.2), null);


(lib.Symbol7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCA491").s().p("AgkBGQgQgdAAgpQAAgpAQgdQAQgdAUAAQAWAAAPAdQAQAdAAApQAAApgQAdQgPAegWAAQgUAAgQgeg");
	this.shape.setTransform(5.25,10);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,0,10.5,20), null);


(lib.Symbol6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#96938E").s().p("AAwD+IgHAtIgegjIgDAZIgVgjIgNAZIgKgtIgjAgQASgcAHgbIAAgYQgBgdgEgZIhPjNQgJgTgKgaQgFgMgCgMQgNg7AlguQAsg4BAAFQA+AFApAqIAFAFQAjApAAA6IAAAFIAFAAIgCAJIAfEGIAICVIgXgZIgKAUIgPgPIgKAeIgWgXIgFAhg");
	this.shape.setTransform(16.081,29.8795);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(0,0,32.2,59.8), null);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5B2AC").s().p("AAwD+IgHAtIgegjIgDAZIgVgjIgNAZIgKgtIgjAgQAWghAFggIgCAAIAAgOQgBgdgEgZIhPjNQgJgTgKgaQgFgMgCgMQgNg7AlguQAsg4BAAFQA+AFApAqIAFAFQAjApAAA6IAAAFIAFAAIgCAJIAfEGIAICVIgXgZIgKAUIgPgPIgKAeIgWgXIgFAhg");
	this.shape.setTransform(16.081,29.8795);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,32.2,59.8), null);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCA491").s().p("AgiAkQgPgPgBgVQABgUAPgPQAPgOATAAQAVAAAPAOQAPAPgBAUQABAVgPAPQgPAOgVAAQgTAAgPgOg");
	this.shape.setTransform(5.05,5.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,10.1,10.1), null);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCA491").s().p("AiqB6QgagaAAgkQAAglAagZQAVgUAegFQgHgPAAgRQAAgkAbgbQAbgZAmAAQAlAAAaAZIAGAHIAHgHQAagZAmAAQAmAAAbAZQAaAbAAAkQAAAlgaAYQgVAVgdAFIgPABQgmAAgagbIgHgFIgGAFQgVAVgbAFQAFAPAAARQAAAkgbAaQgaAagmAAQgmAAgbgag");
	this.shape.setTransform(19.725,14.825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,39.5,29.7), null);


(lib.something2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#DADADA").ss(3,1,1).p("AAAjHIAAGP");
	this.shape.setTransform(437.15,30.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(4,1,1).p("EArpgErQB3ADBVBVQBYBYAAB7QAAB8hYBYQhVBWh3ACMhXRAAAQh3gChVhWQhYhYAAh8QAAh7BYhYQBVhVB3gDg");
	this.shape_1.setTransform(308.525,30);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("EgroAEsQh3gDhVhVQhYhYAAh8QAAh7BYhYQBVhVB3gDMBXRAAAQB3ADBVBVQBYBYAAB7QAAB8hYBYQhVBVh3ADg");
	this.shape_2.setTransform(308.525,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.something2, new cjs.Rectangle(-2,-2,621.1,64), null);


(lib.shuffle_button_graphic = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(2.5,0,1).p("ABkg3IgZAAIgJAAQAAAAgBAAQgBAAgCAAQgIABgHACQgJADgIAHQgIAIgJANQgDAFgEAFQgCAEgDAFQgBABAAABABkA4IgZAAIgJAAQAAAAgBAAQgBAAgCgBQgIAAgHgCQgJgDgIgHQgIgIgJgNQgDgFgEgGQgCgEgDgEQgBgCAAgBQAAAAAAgBQgHgKgFgIQgJgOgIgHQgJgHgIgDQgHgDgIAAQgCAAgBAAIgjAAAhjA2IAjAAQABAAACAAQAIAAAHgDQAIgDAJgHQAIgHAJgOQAFgIAHgLQAAAAAAgB");
	this.shape.setTransform(9.95,8.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#FFFFFF").ss(2,1,1).p("AAZg3IgxAdIAAgdIAAgdgAAZA4IgxgdIAAAdIAAAdg");
	this.shape_1.setTransform(19.95,8.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgYA4IAYAAIgYAAIAAgdIAxAdIgxAdgAgYA4gAgYg3IAAgdIAxAdIgxAdgAAAg3IgYAAg");
	this.shape_2.setTransform(19.95,8.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shuffle_button_graphic, new cjs.Rectangle(-1.2,-1,24.7,19), null);


(lib.otherbg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,1,1).p("Ac8krQB2ADBWBVQBYBYAAB7QAAB8hYBYQhWBWh2ACMg52AAAQh3gChWhWQhYhYAAh8QAAh7BYhYQBWhVB3gDg");
	this.shape.setTransform(214.35,30);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("A86EsQh3gDhVhVQhZhYAAh8QAAh7BZhYQBVhVB3gDMA52AAAQB2ADBWBVQBXBYAAB7QAAB8hXBYQhWBVh2ADg");
	this.shape_1.setTransform(214.35,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.otherbg, new cjs.Rectangle(-2,-2,432.7,64), null);


(lib.os_Symbol58__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#868686").s().p("ADXDhIAAnBIAUAAIAAHBgAjqDhIAAnBIAUAAIAAHBg");
	this.shape.setTransform(67.5,22.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ADrDhIAAnBIG4AAIAAHBgAjWDhIAAnBIGtAAIAAHBgAqiDhIAAnBIG4AAIAAHBg");
	this.shape_1.setTransform(67.5,22.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol58__vol_bar, new cjs.Rectangle(0,0,135,45), null);


(lib.os_Symbol57__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.988)").s().p("AgQCeIgDAAIgEgFQgFgHgMgfIgNgFQglARgGAAIgCAAIgbgaIgCgEQgBgCACgDQACgJANgeIgFgNQgfgLgIgEQgEgCgBgCIgBgDIAAghIABgEIAFgDQAHgFAfgMIAGgNQgOgdgDgIIAAgHIACgCIAagaIADAAQAGAAAlAPIAOgFQALgeAFgIIAEgFIADgBIAhAAIADABIAFAFQAEAIAMAeIAOAFQAkgQAGAAIADAAIAbAZIACAEQAAABgBAEQgCAJgOAeIAGAMQAfAMAIAEIAFAEIABAEIAAAgIgBAEIgFADQgIAFgfAMIgFANQAOAdACAJIABAFIgCAEIgaAZIgEABQgGAAglgQIgNAFQgMAegEAIIgEAFIgEAAgAgngmQgRAQAAAWQAAAXARAQQARARAWAAQAXAAARgRQAQgQAAgXQAAgWgQgQQgRgQgXgBQgWABgRAQg");
	this.shape.setTransform(16.175,15.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol57__vol_bar, new cjs.Rectangle(0,0,32.4,31.7), null);


(lib.os_Symbol56__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAAUIgtAuIgUgUIAtguIgtgtIAUgUIAtAtIAtgtIAVAUIguAtIAuAuIgVAUg");
	this.shape.setTransform(6.625,6.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol56__vol_bar, new cjs.Rectangle(0,0,13.3,13.2), null);


(lib.os_Symbol54__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgYBrQgHgHgCgJIBCAAQgCAJgHAHQgKAKgOAAQgNAAgLgKgABABSIh+AAQgLABgHgGIgFgEQgFgLAJgPQATgeAAglQAAgSAOgTIAJgKIAIgFIAAgNQAAgMAJgKQAKgJAMAAQANAAAJAJQAJAJABANIgBAMIAJAGQAFAFAEAFQAOATAAASQAAAlAUAeQAJAPgGALIgEAEQgHAFgKAAIgBAAgAARhOIAAgEIAAgCIAAgBQAAgGgFgFQgFgFgHAAQgGAAgFAFQgFAFAAAHIAAAGQAIgCAIAAQAJAAAIACg");
	this.shape.setTransform(8.7907,11.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol54__vol_bar, new cjs.Rectangle(0,0,17.6,23.5), null);


(lib.os_Symbol53__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAAUIgtAuIgUgUIAtguIgtgtIAUgUIAtAtIAtgtIAVAUIguAtIAuAuIgVAUg");
	this.shape.setTransform(6.625,6.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol53__vol_bar, new cjs.Rectangle(0,0,13.3,13.2), null);


(lib.os_Symbol51__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAiBdQgMgJAAgNQAAgNAMgJQALgKARAAQAJAAAIAEIAAhgIhkAAIAAB8QAAANgMAJQgLAKgRAAQgQAAgMgKQgMgJAAgNQAAgNAMgJQAMgKAQAAQAJAAAIAEIAAiRICSAAIAACtQAAANgMAJQgMAKgQAAQgRAAgLgKgAgVhAIBkAAIAAgSIhkAAg");
	this.shape.setTransform(10.2,10.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol51__vol_bar, new cjs.Rectangle(0,0,20.4,20.6), null);


(lib.os_Symbol50 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,0,1).p("AlhlOILEAAQCRAAAACSIAAADIAAD4QAACSiRAAIjmAAIgyAyIhLBMIhKhMIgygyIjlAAQh4AAgWhjQgEgVAAgaIAAj7QAAiSCSAAg");
	this.shape.setTransform(50,33.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhKEDIgygyIjlAAQh4ABgWhkQgEgVAAgaIAAj7QAAiRCSgBILDAAQCSABAACRIAAADIAAD4QAACSiSAAIjlAAIgyAyIhLBLg");
	this.shape_1.setTransform(50,33.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("ABHDfIAxgyIDmAAQCRAAAAiSIAAj5QAFAWAAAZIAAD8QAACSiSAAgAlhDfQiSAAAAiSIAAgDQAVBjB4AAIDmAAIAxAyg");
	this.shape_2.setTransform(50.45,37.0875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol50, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.os_Symbol49 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol49, new cjs.Rectangle(0,0,50,50), null);


(lib.os_Symbol44 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,0,1).p("AL88jMgX3A5H");
	this.shape.setTransform(-2.65,-0.2,1,1,0,0,0,-79,-183);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol44, new cjs.Rectangle(-2.5,-2.5,157.8,370.6), null);


(lib.os_Symbol6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.os_Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AnaCbIAAk1IO1AAIAAE1g");
	this.shape.setTransform(47.5,15.5);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,95,31);


(lib.os_slowWarning = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgbBKIAAgaIAnAAIAAAagAgZAjIAAghIANgDQAFgBAGgFQAGgEACgFQAEgFAAgHQAAgKgHgEQgFgEgLAAQgHAAgJADQgJADgHAFIgEAAIAAgeIATgFQANgDANAAQAXAAAOAKQAPALAAARQAAAKgDAIQgDAHgFAGQgFAFgIAEQgHAEgJAEIAAAWg");
	this.shape.setTransform(16.3,15.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhKBLQgggfAAgsQAAgrAggfQAfgfArAAQAsAAAfAfQAfAfAAArQAAAsgfAfQgfAggsgBQgrABgfggg");
	this.shape_1.setTransform(15.9,16.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.info = new cjs.Text("Running Slow?", "22px 'Verdana'", "#FFFFFF");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 29;
	this.info.lineWidth = 204;
	this.info.parent = this;
	this.info.setTransform(124.3,2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AvZCWQg9gBgqgrQgsgsAAg+QAAg9AsgsQAqgqA9gCIe0AAQA8ACAqAqQAsAsAAA9QAAA+gsAsQgqArg8ABg");
	this.shape_2.setTransform(113.3,16.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.info}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_slowWarning, new cjs.Rectangle(0,0,228.1,31.4), null);


(lib.os_siteLogo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAcg1QgEAAgCADQgDADAAADIAJA5IgRAAQgDAAgCADQgDACAAAFQAAADADACIApA1QADAEAEAAQAFAAACgEIArg1QABgCAAgDQAAgFgCgCQgCgDgDAAIgRAAIAIg5QAAgDgDgDQgBgDgEAAgAgaA2QADAAACgDQADgCAAgFIgJg4IARAAQADAAACgCQADgDAAgEQAAgDgCgDIgqg2QgDgDgFAAQgEAAgCADIgrA2QgBADAAADQAAAEACADQACACADAAIARAAIgIA4QAAAFACACQADADADAAg");
	this.shape.setTransform(10.5,8.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3EFC64").s().p("AgaBFQgDAAgCgDQgDgCAAgEIAJg6IgRAAQgDAAgCgCQgDgCAAgEQAAgCACgDIAqg2QADgDADgBQAEABADADIAqA2QACADAAACQAAAEgDACQgCACgCAAIgRAAIAIA6QAAAEgDACQgCADgDAAg");
	this.shape_1.setTransform(5.075,6.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FE3535").s().p("AgGBCIgqg1QgCgDAAgDQAAgEADgDQACgBADAAIAQAAIgIg6QAAgDADgDQACgDADgBIA1AAQADABACADQADADAAADIgIA6IAQAAQADAAADABQACADAAAEQAAADgCADIgqA1QgCADgFABQgDgBgDgDg");
	this.shape_2.setTransform(15.925,10.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_siteLogo, new cjs.Rectangle(-1,-1,23,19), null);


(lib.os_showWinners = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhqDLQgGAAgFgFQgFgFAAgHIAAgNQAAgIAFgEQAFgFAGAAIAUAAQAYAAALgNQARgRgCgcQgigJgbgbQgbgcgKgiQgjgBgZgZQgbgaAAgmIAAhAQAAgHAGgEQAFgGAGAAIBCAAIAAgOQAAgGAEgFQAGgGAHAAID0AAQAHAAAGAGQAEAFAAAGIAAAOIBBAAQAHAAAEAGQAGAEAAAHIAABAQgBAmgaAaQgZAZgiABQgKAigbAcQgbAbgjAJQgBAcARARQALANAYAAIATAAQAIAAAEAFQAFAEAAAIIAAANQAAAHgFAFQgEAFgIAAgAA4ARIgUhBIA3grIhFgBIgWhCIgXBCIhGABIA3ArIgTBBIA5gmgACMglQARgCANgNQAPgPABgXIAAgsIguAAgAi4haQABAXAOAPQAOANARACIAAhhIguAAg");
	this.shape.setTransform(38.925,41.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(5,1,1).p("AGBAAQAACghxBxQhwBwigAAQifAAhxhwQhwhxAAigQAAifBwhxQBxhwCfAAQCgAABwBwQBxBxAACfg");
	this.shape_1.setTransform(38.525,38.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AkQERQhwhxAAigQAAifBwhxQBxhwCfAAQCgAABwBwQBxBxAACfQAACghxBxQhwBwigAAQifAAhxhwg");
	this.shape_2.setTransform(38.525,38.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_3
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AkQEQQhwhwAAigQAAieBwhxQBxhxCfAAQCgAABwBxQBxBxAACeQAACghxBwQhwBxigAAQifAAhxhxg");
	this.shape_3.setTransform(42.275,44.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_showWinners, new cjs.Rectangle(-2.5,-2.5,83.3,85.1), null);


(lib.os_showWinnerPopup = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("ASezjMAAAAv7QAACWiWAAMggPAAAQiWAAAAiWMAAAg4vQAAiWCWAAMAgPAAAQAuAAAgAOQBIAgAABoIAAIc");
	this.shape.setTransform(165.55,198.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AwHeuQiWAAAAiWMAAAg4vQAAiWCWAAMAgPAAAQAuAAAgAPQBIAfAABoIAAIdIAAAYMAAAAv6QAACWiWAAg");
	this.shape_1.setTransform(165.55,198.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("AwHeuQiWAAAAiWMAAAg4vQAAiWCWAAMAgPAAAQAuAAAgAPQBIAfAABoMAAAA4vQAACWiWAAg");
	this.shape_2.setTransform(171.15,204.2);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_showWinnerPopup, new cjs.Rectangle(44.9,-0.9,244.49999999999997,401.7), null);


(lib.os_showNos = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AraZBICSlhQgqAUg+ASQhAAUgwAKIAXg2QBXgWBJgfQBGgeAkgdIA8AAIi6HDgAorKIQAGgUAVgSQAgggA3gcQA3gdBggnQCVg8A7gjIAJgEQA0ghAMgeQANgggdgVQgWgTgsgEQgOgBgOAAQhDgBg0AZQgyAXgSArIhegGQAmg/BOghQBOgiBtAAIABAAQBrgBAwAlQAwAjgWA2QgMAagdAbQgfAbg2AbIgZANQg3AbhiAoQhmApgeAQQgeAOgXAPIF1AAIgXA1gAiJjyQgwgiAUg4IBigIQgIAvAaAVQAcAUA2AAQBCAAA9gaQA6gbAWgnQAUgogdgXQgcgahBAAQgagBgqAIIAkgxIAOAAQA8ABA5gTQA6gSAUgmQAQgfgYgTQgYgVg3AAQg2ABgvAUQgvAUghAoIhXgJQAug4BOgeQBMgfBaAAQA+AAAsAQQAsAQAOAbQANAbgRAfQgPAegoAXQgnAXg7APQA+AJAWAdQAWAdgXAsQggA5hfApQheAphuAAQhkABgugkgAH8x/IAwhqIlJAAIAVg0IHdkjIBMAAIiCEjIBmAAIgVA0IhmAAIgxBqgAFU0dIDuAAIBbjJg");
	this.shape.setTransform(84.075,198.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AqqYNICRlhQgqAUg+ATQhAATgvAKIAWg1QBXgXBJgfQBHgeAjgdIA9AAIi7HDgAmLEWQAGgUAVgSQAfgfA4gcQA3geBfgnQCVg8A7gjIAIgEQA1ggALgeQAPgfgfgWQgVgTgsgEQgOgBgPAAQhBAAg0AYQgzAYgRAqIhegGQAmg/BOghQBNgiBsAAIABAAQBsAAAxAkQAwAjgWA2QgMAageAaQgfAbg2AbIgZANQg4AbhgAoQhmAqgeAPQgeAOgXAPIF0AAIgXA1gADDxlQgwgiAVg4IBhgIQgIAuAbAWQAcAUA3AAQBBAAA9gbQA7gaAWgoQAUgngdgYQgdgahAAAQgbAAgqAHIAlgwIAOAAQA8AAA5gSQA5gSAVgnQAQgegYgTQgYgVg3AAQg3AAguAVQgvATgiApIhXgKQAug3BOgeQBNgfBZAAQA/AAAsAPQAsARANAbQAOAagRAfQgQAegnAYQgnAXg8APQA/AJAWAdQAVAcgXAtQggA5heApQheAphvAAQhkAAgvgjg");
	this.shape_1.setTransform(91.6738,192.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("An4P9ICSlhQgqATg+ATQhAATgwAKIAXg1QBXgXBJgfQBGgeAkgdIA8AAIi6HEgAhIo4QAGgUAVgSQAfgfA3gdQA3geBfgmQCWg9A7giIAIgEQA1ghALgeQAPgggfgVQgVgTgsgEQgOgBgPgBQhCABg0AYQgzAYgRAqIhegGQAmg/BOghQBNgiBtgBIABAAQBsAAAxAkQAwAkgWA1QgMAbgeAbQgfAag2AcIgZANQg4AbhhAoQhmAqgeAPQgeAOgXAPIF1AAIgXA1g");
	this.shape_2.setTransform(97.4707,185.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4,37.4,163,321.20000000000005);


(lib.os_mn4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("AHeCvIAAldQAAgygyAAItXAAQgyAAAAAyIAAFdQAAAyAyAAINXAAQAyAAAAgyg");
	this.shape.setTransform(47.8,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_1.setTransform(47.8,22.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#303030").ss(3,1,1).p("AndCvIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAItXAAQgyAAAAgyg");
	this.shape_2.setTransform(47.8,22.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#60C000").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_3.setTransform(47.8,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,98.6,48.1);


(lib.os_mn3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("AHeCvIAAldQAAgygyAAItXAAQgyAAAAAyIAAFdQAAAyAyAAINXAAQAyAAAAgyg");
	this.shape.setTransform(47.8,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B6B6B6").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_1.setTransform(47.8,22.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A9A9A9").s().p("AmrDhQgyAAAAgyIAAldQAAgyAyAAINXAAQAyAAAAAyIAAFdQAAAygyAAg");
	this.shape_2.setTransform(47.8,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_2},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,98.6,48.1);


(lib.os_mn2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("AkkjgIJJAAQA5AAAAA5IAAFPQAAA5g5AAIpJAAQg5AAAAg5IAAlPQAAg5A5AAg");
	this.shape.setTransform(34.95,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("AkkDhQg5AAAAg5IAAlPQAAg5A5AAIJJAAQA5AAAAA5IAAFPQAAA5g5AAg");
	this.shape_1.setTransform(34.95,22.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#60C000").s().p("AkkDhQg5AAAAg5IAAlPQAAg5A5AAIJJAAQA5AAAAA5IAAFPQAAA5g5AAg");
	this.shape_2.setTransform(34.95,22.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape,p:{y:22.525}}]}).to({state:[{t:this.shape_2},{t:this.shape,p:{y:22.5}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,73,48.1);


(lib.os_dragBarBG3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("Az1AyQgUAAgPgPQgPgOAAgVQAAgUAPgOQAPgPAUAAMAnrAAAQAUAAAPAPQAPAOAAAUQAAAVgPAOQgPAPgUAAg");
	this.shape.setTransform(131.975,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarBG3, new cjs.Rectangle(0,-5,264,10), null);


(lib.os_dragBarBG2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("At5AyIAAhjIbCAAQAUAAAPAPQAOAOAAAUQAAAVgOAOQgPAPgUAAg");
	this.shape.setTransform(172.9,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B3B3B3").s().p("Ap9AyQgVAAgOgPQgPgOAAgVQAAgUAPgOQAOgPAVAAIUtAAIAABjg");
	this.shape_1.setTransform(68.8,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarBG2, new cjs.Rectangle(0,-5,262,10), null);


(lib.os_crossLine = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AIg8jMgX3A5HIG4AAMAX3g5Hg");
	this.shape.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AsGckICAkzIjWAAIgFgCIB1kYIACABIDZAAIh1EZIDcAAIiAEzgAoRTYIB1kYIjcAAIBqj9IDcAAIBqj+IDbAAIhpD+IjcAAIhqD9IDcAAIh1EYgAoRTYgAmkHFIBqj9IDcAAIhqD9gAheDIIBpj8IjcAAIBqj+IAOAAIDNAAIBqj+IDcAAIhqD+IjcAAIhpD+IDbAAIhpD8gAheDIgAACowIBqj9IDcAAIhqD9gAFIstIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstgAIc0oIBqj9IjcAAIBqj+IDcAAIhqD+IDcAAIhqD9gAIc0og");
	this.shape_1.setTransform(99.5375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AvXckMAX3g5HIG4AAMgX3A5Hg");
	this.shape_2.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_crossLine, new cjs.Rectangle(-1.5,-1.5,199.8,368.6), null);


(lib.os_additional_controls = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("ABUGaIAHgHQAjgjAAgwQAAgxgjgiIgJgIIAQgTIAMAKQAqAqAAA7QAAA7gqAqIgJAIgAhYGkQgHgHgCgJIBDAAQgCAJgHAHQgKAKgOAAQgOAAgLgKgAAAGLIh+AAQgLABgHgGIgFgEQgFgLAJgPQATgeAAgmQAAgSAOgTIAJgKIAIgFIAAgNQAAgMAJgKQAKgJANAAQANAAAJAJQAJAJABANIgBAMIAJAGQAFAFAEAFQAOATAAASQAAAmATAeQAJAPgGALIgEAEQgHAFgJAAIgCAAgAguDqIAAgEIAAgCIAAgBQAAgGgFgFQgFgFgHAAQgHAAgFAFQgFAFAAAHIAAAGQAIgCAJAAQAJAAAIACgAAzFxIADgDQAUgUAAgbQAAgcgUgTIgEgEIAQgUIAHAGQAaAbAAAmQAAAmgaAbIgGAFgAAahyQgGgEgEgFQgDgGAAgGQAAgDACgCQACgCADAAQADAAACACIADAFIAEAHIAFAEQAEACAFAAQAIAAAFgEQAFgDAAgGQAAgEgDgDQgCgCgFgCIgLgDQgJgCgGgDQgGgDgEgFQgEgFAAgHQAAgHAEgGQAEgFAHgDQAIgDAKAAQAHAAAGACQAGACAEADQAEADABAEQACADAAAEQAAADgCACQgCADgEAAQAAAAgBAAQgBAAAAgBQgBAAAAAAQgBAAAAgBIgDgEQgDgFgDgDQgDgDgIAAQgGAAgEADQgFADAAAEQAAABAAAAQAAABABABQAAAAAAABQAAAAABABIAEADIAFACIAIACIANAEQAGACAEADQAEADADAFQACAEAAAGQAAAIgEAGQgEAHgIADQgIAEgKAAQgNAAgIgFgAg1hyQgGgEgEgFQgDgGAAgGQAAgDACgCQACgCADAAQADAAACACIADAFIAEAHIAFAEQAEACAFAAQAIAAAFgEQAFgDAAgGQAAgEgDgDQgCgCgFgCIgLgDQgJgCgGgDQgGgDgEgFQgEgFAAgHQAAgHAEgGQAEgFAHgDQAIgDAKAAQAHAAAGACQAGACAEADQAEADABAEQACADAAAEQAAADgCACQgCADgEAAQAAAAgBAAQgBAAAAgBQgBAAAAAAQgBAAAAgBIgDgEQgDgFgDgDQgDgDgIAAQgGAAgEADQgFADAAAEQAAABAAAAQAAABABABQAAAAAAABQAAAAABABIAEADIAFACIAIACIANAEQAGACAEADQAEADADAFQABAEAAAGQAAAIgDAGQgEAHgIADQgIAEgKAAQgNAAgIgFgABUjiQgCgCAAgFIAAg7IgOA2IgCAIIgDAFQgDACgEAAQgDAAgCgCIgDgDIgCgEIgBgGIgOg2IAAA7QAAAFgCACQgDADgDAAQgEAAgCgDQgCgCAAgFIAAhEQAAgGADgCQADgCAFAAIAFAAIAHABIADADIADAIIAMAvIANgvIACgIIADgDIAHgBIAGAAQAFAAADACQADACAAAGIAABEQAAAFgCACQgDADgDAAQgEAAgCgDgAgPjiQgCgCAAgFIAAg7IgOA2IgCAIIgDAFQgDACgEAAQgDAAgCgCIgDgDIgCgEIgBgGIgOg2IAAA7QAAAFgCACQgDADgDAAQgEAAgCgDQgCgCAAgFIAAhEQAAgGADgCQADgCAFAAIAFAAIAHABIADADIADAIIAMAvIANgvIACgIIADgDIAHgBIAGAAQAFAAADACQADACAAAGIAABEQAAAFgCACQgDADgDAAQgEAAgCgDgABJlXQgCgDAAgFIAAgdIgmAAIAAAdQAAAFgCADQgDADgEAAQgEAAgCgDQgCgDAAgFIAAhEQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAAAZIAmAAIAAgZQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAABEQAAAFgCADQgDADgEAAQgEAAgCgDgAgRlXQgCgDAAgFIAAgdIgmAAIAAAdQAAAFgCADQgDADgEAAQgEAAgCgDQgCgDAAgFIAAhEQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAAAZIAmAAIAAgZQAAgFACgCQACgDAEAAQAEAAADADQACACAAAFIAABEQAAAFgCADQgDADgEAAQgEAAgCgDg");
	this.shape.setTransform(25.8207,54.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// additonal_opts
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DFE2F8").s().p("AjKI7QgzAAAAgyIAAnJQAAgyAzAAIGWAAQAxAAAAAyIAAHJQAAAygxAAgAjKgNQgzAAAAgyIAAnJQAAgyAzAAIGWAAQAxAAAAAyIAAHJQAAAygxAAg");
	this.shape_1.setTransform(25.35,57.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_additional_controls, new cjs.Rectangle(0,0,50.7,114.2), null);


(lib.no_hit_button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F4FF").s().p("EgthAJPIAAydMBbCAAAIAASdg");
	this.shape.setTransform(291.35,59.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.no_hit_button, new cjs.Rectangle(0,0,582.7,118.2), null);


(lib.nextRaceButton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,2,0,3).p("AJRizIyhAAQgqAAgeAeQgeAeAAArIAACZQAAArAeAeQAeAeAqAAIShAAAJRizQAqAAAeAeQAeAeAAArIAACZQAAArgeAeQgeAegqAA");
	this.shape.setTransform(69.525,15.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("ApQCzQgqAAgegeQgegdAAgrIAAiZQAAgrAegdQAegeAqAAIShAAQAqAAAeAeQAeAdAAArIAACZQAAArgeAdQgeAegqAAg");
	this.shape_1.setTransform(69.525,15.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nextRaceButton, new cjs.Rectangle(-1.5,-4.1,142.1,38.9), null);


(lib.farmrc68 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D12900").s().p("AAJhZIAWgCQAQBfhQBYQA5hYgPhdg");
	this.shape.setTransform(11.2076,15.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3300").s().p("AhPCnQg3gFAGhXQAJhEgciPQgDgRABgOQBABCA5gBQAPBeg6BXQBQhWgPhgQBIgIBTg4QgBAMACASQAGCFhBBXQhSBVhTAAIgFgBg");
	this.shape_1.setTransform(15.038,16.755);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc68, new cjs.Rectangle(0,0,30.1,33.5), null);


(lib.farmrc60 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AmBBRQifgiAAgvQAAgvCfgiQCgghDhAAQDiAACgAhQCfAiAAAvQAAAvifAiQigAijiAAQjhAAiggig");
	this.shape.setTransform(54.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc60, new cjs.Rectangle(0,0,109,23), null);


(lib.farmrc57 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ADCA4QghhAhMA0QhNA0hUgCQhWgDgfi4");
	this.shape.setTransform(35.275,21.2057);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AgGATQgKggAZgF");
	this.shape_1.setTransform(16.1,12.35,1.1719,1.1719,30.9679,0,0,0.7,-0.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FCA491").s().p("AhLBMQgfggAAgsQAAgrAfggQAggfArAAQAsAAAfAfQAgAgAAArQAAAsggAgQgfAfgsAAQgrAAgggfg");
	this.shape_2.setTransform(10.725,10.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc57, new cjs.Rectangle(0,0,55.7,31.6), null);


(lib.farmrc51 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape.setTransform(13.1313,15.2783,1,1,0,-15.2373,164.7627);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag4BZQgXglAAg0QAAgzAXglQAYgkAgAAQAhAAAYAkQAXAlAAAzQAAA0gXAlQgYAkghAAQggAAgYgkg");
	this.shape_1.setTransform(12.5482,14.6598,1,1,0,-15.2373,164.7627);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FCA491").s().p("AgeBkQghgdgOgyQgNgxANgqQANgpAggJQAggJAfAeQAgAdAOAyQAOAxgNApQgOAqgfAJQgHACgHAAQgYAAgZgXg");
	this.shape_2.setTransform(9.75,14.5,1.1899,1.1899,0,0,0,-0.2,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc51, new cjs.Rectangle(0,0,21,29.2), null);


(lib.farmrc15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgrA2QgHgIgEgKIA5gdIg8gfQAEgQAKgOQARgXAaABQAYgBARAXQARAXABAfQgBAggRAWQgRAXgYAAQgaAAgRgXg");
	this.shape.setTransform(13.1313,15.2783,1,1,0,-15.2373,164.7627);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag4BZQgXglAAg0QAAgzAXglQAYgkAgAAQAhAAAYAkQAXAlAAAzQAAA0gXAlQgYAkghAAQggAAgYgkg");
	this.shape_1.setTransform(12.5482,14.6598,1,1,0,-15.2373,164.7627);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D6D3CC").s().p("AgkB3QgmgigRg8QgQg7AQgxQAPgyAmgKQAmgKAmAjQAmAiAQA8QAQA7gPAxQgQAxgmALQgIACgJAAQgcAAgegbg");
	this.shape_2.setTransform(9.8,14.5,1,1,0,0,0,-0.2,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc15, new cjs.Rectangle(-5.3,-7.4,26.3,36.6), null);


(lib.farmbgi6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E1D074").s().p("Ag3G8IABj6IgBAAIABkrIgBAAIABkhIA0gxIA4A4IABEhIAAAAIAAErIAAAAIAADzg");
	this.shape.setTransform(5.55,45.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C9BA67").s().p("AAYHBIAAjzIAAAAIAAksIAAAAIgBkhIg4g4IAIgIIA6A5IACEhIgBAAIABD5IgBAAIABAzIgBAAIABD6g");
	this.shape_1.setTransform(8.65,44.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmbgi6, new cjs.Rectangle(0,0,12.1,89.7), null);


(lib.farmbgi5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#99BA01").s().p("AhSAcIgFgFQANgEARgCQAygHAYgxQAZgyAOA+QALAuAVAUQgiAXgtAAQg1AAgmgig");
	this.shape.setTransform(16.0871,17.4593,1,1,0,38.9644,-141.0356);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A5C901").s().p("AAzASQgPg8gZAxQgYAygxAGQgSADgMAEQggggALgSQALgUAygGQAxgGAYgyQAZgyAPA9QAOA9AeAPQAdAPgmAiIgOALQgUgTgLgwg");
	this.shape_1.setTransform(18.59,13.471,1,1,0,38.9644,-141.0356);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#99BA01").s().p("AAqBrQhkgMg0haQgfg0gJg8QAWgCADAkQACAlBHgPQBGgPAHAmQAFAlBJAgQAsATAEAcQgeAUg1AAIgagBg");
	this.shape_2.setTransform(27.3622,27.7162,1,1,-45.9812);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A5C901").s().p("ABWBRQhIgggGgmQgGglhGAPQhIAOgCgkQgCgkgXACIgBgKQgFgoAmgKQAagEACAmQACAlBIgPQBGgPAGAmQAGAmBIAfQBHAfghA0QgKAOgPAKQgEgcgsgTg");
	this.shape_3.setTransform(25.6421,23.7518,1,1,-45.9812);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#99BA01").s().p("AhSAcIgFgFQANgEARgCQAygHAYgxQAZgyAOA+QALAuAVAUQgiAXgtAAQg1AAgmgig");
	this.shape_4.setTransform(20.9855,6.3738,1,1,0,174.2612,-5.7388);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A5C901").s().p("AAzASQgPg8gZAxQgYAygxAGQgSADgMAEQggggALgSQALgUAygGQAxgGAYgyQAZgyAPA9QAOA9AeAPQAdAPgmAiIgOALQgUgTgLgwg");
	this.shape_5.setTransform(22.0121,10.969,1,1,0,174.2612,-5.7388);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#99BA01").s().p("AAqBrQhkgMg0haQgfg0gJg8QAWgCADAkQACAlBHgPQBGgPAHAmQAFAlBJAgQAsATAEAcQgeAUg1AAIgagBg");
	this.shape_6.setTransform(15.1552,28.5391,1,1,0.7029);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A5C901").s().p("ABWBRQhIgggGgmQgGglhGAPQhIAOgCgkQgCgkgXACIgBgKQgFgoAmgKQAagEACAmQACAlBIgPQBGgPAGAmQAGAmBIAfQBHAfghA0QgKAOgPAKQgEgcgsgTg");
	this.shape_7.setTransform(16.8597,24.5678,1,1,0.7029);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A5C901").s().p("AgjA8QgOgPAAgUIAAgxQAAgUAOgPQAPgPAUAAQAUAAAPAPQAPAPAAAUIAAAxQAAAUgPAPQgPAPgUAAQgUAAgPgPg");
	this.shape_8.setTransform(22.55,39.05);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#6D8400").s().p("AhdAqQgngRABgZQgBgYAngSQAngRA2AAQA3AAAnARQAnASAAAYQAAAZgnARQgnASg3AAQg2AAgngSg");
	this.shape_9.setTransform(22.5,45.85,0.6357,0.72,0,0,0,0,-0.2);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#99BA01").s().p("AhSAcIgFgFQANgEARgCQAygHAYgxQAZgyAOA+QALAuAVAUQgiAXgtAAQg1AAgmgig");
	this.shape_10.setTransform(29.0129,16.9593,1,1,-38.9644);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A5C901").s().p("AAzASQgPg8gZAxQgYAygxAGQgSADgMAEQggggALgSQALgUAygGQAxgGAYgyQAZgyAPA9QAOA9AeAPQAdAPgmAiIgOALQgUgTgLgwg");
	this.shape_11.setTransform(26.51,12.971,1,1,-38.9644);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmbgi5, new cjs.Rectangle(0,0,44.4,50.4), null);


(lib.farmbgi4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF6600").s().p("AgGCUQgQg8AAhYQAAhWAQg/IAGgWQAEAJADANQAPA/AABWQAABYgPA8QgDANgEALIgGgYg");
	this.shape.setTransform(24.3734,30.3943,0.7098,0.7098);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6600").s().p("AgFB8QgdgngDhSQgDhSAggqQAggqAOgOQgaBYAABQIgDAUQABBqAcA9QgOgOgdgog");
	this.shape_1.setTransform(9.6888,29.7909,0.7098,0.7098);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("AgIALIgDgUQAAhQgahYQAOAOAgAqQAgAqgDBSQgDBSgdAnQgdAogOAOQAcg9ABhqg");
	this.shape_2.setTransform(38.4191,29.7909,0.7098,0.7098);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9900").s().p("ABaEIQgWAGgXAAQgXAAgWgGQgVAGgXAAQgXAAgWgGQgWAGgXAAQhVAAg8hPQg8hPAAhwQAAhvA8hPQA8hPBVAAQAXAAAWAGQAWgGAXAAQAXAAAVAGQAWgGAXAAQAXAAAWAGQAWgGAXAAQBVAAA7BPQA9BPAABvQAABwg9BPQg7BPhVAAQgXAAgWgGg");
	this.shape_3.setTransform(24.0717,30.6427,0.7098,0.7098);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6D8400").s().p("AglBVQArhfgXhIIAlgCQgEBbAVBOg");
	this.shape_4.setTransform(24.0185,6.0118,0.7098,0.7098);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmbgi4, new cjs.Rectangle(0,0,48.2,49.8), null);


(lib.farmbgi3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6D8400").s().p("AgpBAQgGgIAAgYQABgXAOgaQAPgaASgOQAUgNANAHQAOAHAAAYQgBAYgkAbQgjAbgFANQgEAIgDAAQgDAAgCgDg");
	this.shape.setTransform(17.7239,13.9336);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6D8400").s().p("AAeA7QgFgNgjgbQgkgbgBgYQAAgYAOgHQANgHAUANQASAOAPAaQAOAaABAXQAAAYgGAIQgCADgDAAQgDAAgEgIg");
	this.shape_1.setTransform(9.7761,13.9336);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#6D8400").s().p("AgEBAQABgOgSgpQgTgoALgWQALgVAQAAQAOAAALAVQALAWAAAeQAAAdgLAVQgLAVgJAEIgDABQgFAAABgLg");
	this.shape_2.setTransform(12.0949,7.486);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#990000").s().p("AiKA9IgBgPQAAg/ApguQApgtA5AAQA6AAApAtQApAuAAA/IAAAPQhGAwhGAAQhFAAhFgwg");
	this.shape_3.setTransform(13.4875,25.4594,0.75,0.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6D8400").s().p("AhdAqQgngRABgZQgBgYAngSQAngRA2AAQA3AAAnARQAnASAAAYQAAAZgnARQgnASg3AAQg2AAgngSg");
	this.shape_4.setTransform(13.25,31.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmbgi3, new cjs.Rectangle(0,0,26.5,37.1), null);


(lib.farmbgi2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C44E00").s().p("AgWAAQgLgSADACIA+ACIgqAgIgMgSg");
	this.shape.setTransform(9.6429,51.4942);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C44E00").s().p("AgWAAQgLgSADACIA+ACIgqAgIgMgSg");
	this.shape_1.setTransform(12.6429,44.2442);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C44E00").s().p("AgWAAQgLgSADACIA+ACIgqAgIgMgSg");
	this.shape_2.setTransform(7.3929,36.9942);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6600").s().p("AgsCIIgjjbQAAghAXgYQAYgXAgAAQAhAAAYAXQAXAYAAAhIgUDlQgbASgYAAQgdAAgYgcg");
	this.shape_3.setTransform(9.8958,42.4977,1,1,5.6991);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#6D8400").ss(2,1,1).p("AgogbIAoA3AApgbIgoA3");
	this.shape_4.setTransform(12.0819,23.808,0.9998,0.9998,0,-18.9106,161.0894);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#6D8400").ss(2,1,1).p("AgogbIAoA3AApgbIgoA3");
	this.shape_5.setTransform(9.6819,16.708,0.9998,0.9998,0,-18.9106,161.0894);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#6D8400").ss(2,1,1).p("AgogbIAoA3AApgbIgoA3");
	this.shape_6.setTransform(7.1819,9.808,0.9998,0.9998,0,-18.9106,161.0894);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#6D8400").ss(2,1,1).p("AAAiLIABEX");
	this.shape_7.setTransform(9.1349,15.5291,1,1,0,-18.911,161.089);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#6D8400").ss(2,1,1).p("AgogbIAoA3AApgbIgoA3");
	this.shape_8.setTransform(12.9622,21.8624,0.9998,0.9998,18.912);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("#6D8400").ss(2,1,1).p("AgogbIAoA3AApgbIgoA3");
	this.shape_9.setTransform(15.5622,14.8624,0.9998,0.9998,18.912);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#6D8400").ss(2,1,1).p("AgogbIAoA3AApgbIgoA3");
	this.shape_10.setTransform(18.0622,7.5624,0.9998,0.9998,18.912);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#6D8400").ss(2,1,1).p("AAAiLIABEX");
	this.shape_11.setTransform(16.1151,13.2791,1,1,18.911);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#6D8400").s().p("Ag/AXQgagJAAgOQAAgMAagKQAbgJAkAAQAlAAAaAJQAbAKAAAMQAAAOgbAJQgaAJglAAQgkAAgbgJg");
	this.shape_12.setTransform(10.012,57.7,1.1111,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmbgi2, new cjs.Rectangle(0,-1,23.9,62), null);


(lib.dsd = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("Ah4AAICgigIBQBQIhQBQIBQBQIhQBQg");
	this.shape.setTransform(23.75,27.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DFE2F8").s().p("AjKEXQgzAAAAgzIAAnHQAAgzAzAAIGWAAQAxAAAAAzIAAHHQAAAzgxAAg");
	this.shape_1.setTransform(25.35,27.85);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dsd, new cjs.Rectangle(0,0,50.7,55.7), null);


(lib.dot2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dot2, new cjs.Rectangle(0,0,50,50), null);


(lib.dot1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dot1, new cjs.Rectangle(0,0,50,50), null);


(lib.an_Div = function(options) {
	this.initialize();
	this._element = new $.an.Div(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.cross = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CA0000").s().p("AAAA1Ig0A0Ig0g0IA0g1Ig0g0IA0g0IA0A0IA1g0IA0A0Ig0A0IA0A0Ig0A1g");
	this.shape.setTransform(7.9997,7.9997,0.7601,0.7601);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cross, new cjs.Rectangle(0,0,16,16), null);


(lib.an_ComboBox = function(options) {
	this.initialize();
	this._element = new $.an.ComboBox(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.clr5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC6600").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape.setTransform(49.95,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3A015").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_1.setTransform(83.25,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#7E6A47").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_2.setTransform(116.55,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E6A77E").s().p("AilCmIAAlMIFLAAIAAFMg");
	this.shape_3.setTransform(149.85,16.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#973F31").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_4.setTransform(16.65,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clr5, new cjs.Rectangle(0,0,166.5,33.3), null);


(lib.clr4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC6B8").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape.setTransform(16.65,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFE6D8").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_1.setTransform(183.15,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFB3B6").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_2.setTransform(149.85,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFD6E4").s().p("AilCmIAAlMIFLAAIAAFMg");
	this.shape_3.setTransform(116.55,16.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFE4DA").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_4.setTransform(83.25,16.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFCC99").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_5.setTransform(49.95,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clr4, new cjs.Rectangle(0,0,199.8,33.3), null);


(lib.clr3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#944A00").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape.setTransform(183.15,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCC0A4").s().p("AilCmIAAlMIFLAAIAAFMg");
	this.shape_1.setTransform(116.55,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCA52E").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_2.setTransform(83.25,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D7D4CD").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_3.setTransform(49.95,16.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F2EFE7").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_4.setTransform(16.65,16.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#663300").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_5.setTransform(149.85,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clr3, new cjs.Rectangle(0,0,199.8,33.3), null);


(lib.clr2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9E8B60").s().p("AilCmIAAlMIFLAAIAAFMg");
	this.shape.setTransform(116.55,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F2F2F2").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_1.setTransform(149.85,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B5B2AC").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_2.setTransform(16.65,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#666666").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_3.setTransform(49.95,16.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CCCCCC").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_4.setTransform(83.25,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clr2, new cjs.Rectangle(0,0,166.5,33.3), null);


(lib.clr1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D3A800").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape.setTransform(149.85,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D96C00").s().p("AilCmIAAlMIFLAAIAAFMg");
	this.shape_1.setTransform(116.55,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EEEEEE").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_2.setTransform(49.95,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#804000").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_3.setTransform(16.65,16.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_4.setTransform(83.25,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clr1, new cjs.Rectangle(0,0,166.5,33.3), null);


(lib.clr0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFF4E9").s().p("AilCmIAAlMIFLAAIAAFMg");
	this.shape.setTransform(116.55,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DEDEDE").s().p("AimCmIAAlMIFNAAIAAFMg");
	this.shape_1.setTransform(83.25,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D7D7D7").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_2.setTransform(49.95,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F2EFE7").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_3.setTransform(16.65,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clr0, new cjs.Rectangle(0,0,133.2,33.3), null);


(lib.clockset = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgDBlQgIgEgDgIQgEgHAAgXIAAhZIgTAAIAAgVIATAAIAAgmIAagQIAAA2IAaAAIAAAVIgaAAIAABaQAAALABADQABAEAEACQADABAGAAIALAAIAEAXQgLACgJAAQgOAAgHgFg");
	this.shape.setTransform(105.675,30.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgzA8QgUgVAAgmQAAgmAUgWQAVgVAfAAQAfAAAUAVQAUAVAAAmIgBAHIhzAAQACAZANAOQANAOATAAQAOAAAKgIQALgIAGgQIAbADQgHAYgRANQgSANgbAAQghAAgUgVgAgcguQgNAMgBAUIBWAAQgCgUgIgJQgNgQgUAAQgRAAgMANg");
	this.shape_1.setTransform(92.925,32.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgqBnQgUgJgKgRQgMgRgBgWIAbgCQACAQAHAKQAHALAPAGQAOAGARABQARAAANgFQAMgFAGgIQAGgJAAgKQAAgKgGgHQgFgIgOgFQgJgDgdgIQgdgGgMgGQgPgIgIgMQgHgMgBgPQAAgQAKgOQAJgPASgGQARgIAXAAQAWAAASAIQATAIAJAOQAKAQABASIgbACQgDgUgMgKQgNgLgYAAQgZAAgMAKQgMAJAAANQAAAMAIAHQAIAIAiAIQAjAHANAHQATAHAIANQAJAOAAARQAAARgKAPQgJAQgTAIQgSAIgXAAQgcAAgUgIg");
	this.shape_2.setTransform(74.55,29.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#66CC00").s().p("ApLDwQhfgChEhEQhGhHAAhjQAAhiBGhGQBEhEBegDISYAAQBfADBEBEQBGBGAABiQAABjhGBHIgDADQhCBBhdACg");
	this.shape_3.setTransform(88.15,30);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(4,1,1).p("AJNkrQB4ADBVBVQBYBYAAB7QAAB8hYBYQhVBWh4ACIyZAAQh3gChWhWQhYhYAAh8QAAh7BYhYQBWhVB3gDg");
	this.shape_4.setTransform(88.15,30);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("ApMEsQh3gDhVhVQhZhYAAh8QAAh7BZhYQBVhVB3gDISZAAQB4ADBUBVQBZBYAAB7QAAB8hZBYQhUBVh4ADg");
	this.shape_5.setTransform(88.15,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockset, new cjs.Rectangle(-2,-2,180.3,64), null);


(lib.clockicon = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9FA0B0").s().p("AA6B3QgFgBgDgFIgHgKQgTAIgXAAQgWAAgTgIIgHAKQgDAFgFABQgGABgEgDQgFgDgBgGQgBgFADgEIAHgJIgLgJQgeggAAgrQAAgrAegeQAegeApgCIAAgFIgNAAIAAgOIAiAAIAAAOIgLAAIAAAGQAnACAcAdQAfAeAAArQAAArgfAgIgKAJIAHAJQACAEgBAFQgBAGgEADQgEACgEAAIgCAAgAg2gxQgXAXAAAgQAAAhAXAXQAIAHAIAGIABAAQARAKAVAAQAVAAASgKQAJgGAIgHQAXgXAAghQAAgggXgXQgYgXggAAQggAAgXAXgAgEAWIgCgCQgEgEAAgEIgogoQgCgCAAgDQAAgDACgDQACgCADAAQAEAAACACIAnAnIABAAIACAAIAUgTQACgCADAAQADAAADACQACACAAADQAAAEgCACIgVAVQgBADgDAEIgCACQgDABgDAAIgFgBgAhphVQACgOALgHIAIgGQALgIANADQAOACAHALIAAAAIg9ArQgHgLACgNgAAohpQAIgKANgDQANgCALAIIAIAGQALAHACAOQADANgIAKIAAABg");
	this.shape.setTransform(10.6347,11.9164);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockicon, new cjs.Rectangle(0,0,21.3,23.8), null);


(lib.carrace_42 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B3B3B3").s().p("A+dAyQgVAAgOgPQgPgOAAgVQAAgUAPgOQAOgPAVAAMA87AAAQAUAAAPAPQAPAOAAAUQAAAVgPAOQgPAPgUAAg");
	this.shape.setTransform(200,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_42, new cjs.Rectangle(0,-5,400,10), null);


(lib.carrace_40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#999999").s().p("AhUAAIAhgiIAjAiIBDhFIAiAjIhmBog");
	this.shape.setTransform(8.5,7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_40, new cjs.Rectangle(0,0,17,14), null);


(lib.carrace_39 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AhWAAIAjgiIAjAiIBEhEIAjAiIhoBng");
	this.shape.setTransform(8.4775,7.0133,0.9798,1.0108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_39, new cjs.Rectangle(0,0,17,14), null);


(lib.carrace_38 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CA0000").s().p("AAAA1Ig0A0Ig0g0IA0g1Ig0g0IA0g0IA0A0IA1g0IA0A0Ig0A0IA0A0Ig0A1g");
	this.shape.setTransform(7.9997,7.9997,0.7601,0.7601);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_38, new cjs.Rectangle(0,0,16,16), null);


(lib.carrace_35 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.info = new cjs.Text("Premium Users Only!", "17px 'Arial'", "#FFFFFF");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 21;
	this.info.lineWidth = 254;
	this.info.parent = this;
	this.info.setTransform(128.85,15.65);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Ag0BSQgDAAgDgDQgCgCAAgEIAAhIQAAgCACgDQADgDADAAIAHAAIAAgfQABgRANgNQAOgNARAAQATAAANANQAMANABARIAAAfIAHAAQAFAAACADQACADAAACIAABIQAAAEgCACQgCADgFAAgAgIAVQgEAEAAAFQAAAGAEADIACACIAAAAIABAAIAAACIAAAAIgDAPIAAABIABACIACABIAKAAIADgBIAAgCIAAgBIgDgPIAAAAIABgCIAAAAIADgCQADgDABgGQgBgFgDgEQgEgEgFAAQgFAAgDAEgAgSg2QgIAHAAALIAAAdIA0AAIAAgaIAAgCIAAgDQAAgJgHgHQgIgIgLAAQgKAAgIAIg");
	this.shape.setTransform(19.7,23.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.info}]}).wait(1));

	// Layer_4
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7FCC37").s().p("Aw6CWQg8gBgqgrQgsgsAAg+QAAg9AsgsQAqgqA8gCMAh2AAAQA7ACAqAqQAsAsAAA9QAAA+gsAsQgqArg7ABg");
	this.shape_1.setTransform(126.9,24.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_35, new cjs.Rectangle(0,9.5,257.7,30), null);


(lib.carrace_34 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyQHGQh/AAgDh8IAAi4IrJAAQh3gDhVhVQhYhXAAh8QAAh8BYhYQBVhVB3gDMA+3AAAQB3ADBVBVQBYBYAAB8QAAB8hYBXQhVBVh3ADIrQAAIAACyQAACCiCAAg");
	this.shape.setTransform(230.425,45.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_34, new cjs.Rectangle(0,0,460.9,90.8), null);


(lib.carrace_33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,1,1).p("AxXsmQAAhkBkAAIfuAAQBdADAABhIAAZNQAABhhdADI/uAAQhkAAAAhkg");
	this.shape.setTransform(111.225,90.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AvzOLQhkAAAAhkIAA5NQAAhkBkAAIfuAAQBdADAABhIAAZNQAABhhdADg");
	this.shape_1.setTransform(111.225,90.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("AvzOLQhkAAAAhkIAA5NQAAhkBkAAIfuAAQBdADAABhIAAZNQAABhhdADg");
	this.shape_2.setTransform(116.725,95.775);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_33, new cjs.Rectangle(-2,-2,230,188.5), null);


(lib.carrace_32 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.carrace_30 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,1,1).p("EAi9AAAQAABohKBJQAAABgBAAQhGBGhjACMg+RAAAQhigChHhGQgBAAgBgBQhJhJAAhoQAAhaA4hDQAIgKAJgJQBIhHBkgCMA+QAAAQBkACBGBHQAKAJAIAKQA4BDAABag");
	this.shape.setTransform(223.675,25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CC00").s().p("A/ID6QhigChHhGIgCgBQhJhKAAhnQAAhaA4hDIARgTQBIhHBkgCMA+QAAAQBkACBGBHIASATQA4BDAABaQAABnhKBKIgBABQhGBGhjACg");
	this.shape_1.setTransform(223.675,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_30, new cjs.Rectangle(-1.5,-1.5,450.4,53), null);


(lib.carrace_29 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC3B3B").s().p("AkyC7QgcAAgZgLQghgNgagfQgRgTgLgWQgVgoAAgzQAAgxAVgpQALgWARgTQAvg1BBgCIMFAAIAAF1g");
	this.shape.setTransform(44.7,19.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_29, new cjs.Rectangle(-2,1,93.5,37.5), null);


(lib.carrace_28 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7FCC37").s().p("ArtC7IAAl1IU6AAIANABQA6AHAqAvQAQATAMAXQAUAoAAAxQAAAzgUAoQgMAWgQATQgbAfghANQgYALgdAAg");
	this.shape.setTransform(75,18.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_28, new cjs.Rectangle(0,-0.1,150,37.5), null);


(lib.carrace_27 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7FCC37").s().p("Ar7C7IAAl1IX3AAIAAF1g");
	this.shape.setTransform(76.425,18.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_27, new cjs.Rectangle(0,0,152.9,37.4), null);


(lib.carrace_26 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,0,1).p("AlhlOILEAAQCRAAAACSIAAADIAAD4QAACSiRAAIjmAAIgyAyIhLBMIhKhMIgygyIjlAAQh4AAgWhjQgEgVAAgaIAAj7QAAiSCSAAg");
	this.shape.setTransform(50,33.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhKEDIgygyIjlAAQh4ABgWhkQgEgVAAgaIAAj7QAAiRCSgBILDAAQCSABAACRIAAADIAAD4QAACSiSAAIjlAAIgyAyIhLBLg");
	this.shape_1.setTransform(50,33.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("ABHDfIAxgyIDmAAQCRAAAAiSIAAj5QAFAWAAAZIAAD8QAACSiSAAgAlhDfQiSAAAAiSIAAgDQAVBjB4AAIDmAAIAxAyg");
	this.shape_2.setTransform(50.45,37.0875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_26, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.carrace_24 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("AiuCyIgCgBQhJhKAAhnQAAhaA4hDIARgTQBKhJBmAAQBnAABKBJIARATQA4BDAABaQAABnhJBKIgCABQhJBIhmAAQhmAAhIhIg");
	this.shape.setTransform(25,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_24, new cjs.Rectangle(0,0,50,50), null);


(lib.carrace_22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhOB6QgEAAgEgEQgEgDAAgGIAAhrQAAgEAEgFQAEgDAEAAIAMAAIAAguQABgaATgTQAUgUAaAAQAcAAAUAUQASATACAaIAAAuIAKAAQAGAAADADQAEAFAAAEIAABrQAAAGgEADQgDAEgGAAgAgMAgQgGAFAAAIQAAAIAGAEIACADIABAAIAAABIABACIAAABIgEAWIAAACIABADQAAAAABAAQAAABAAAAQAAAAABAAQAAAAAAAAIARAAQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAIABgDIAAgCIgFgWIAAgBIABgCIABgBIADgDQAGgEAAgIQAAgIgGgFQgGgGgHAAQgIAAgEAGgAgahRQgNALAAAQIAAAsIBOAAIAAgoIAAgDIAAgDQAAgPgLgKQgLgMgRAAQgPAAgLAMg");
	this.shape.setTransform(9.125,12.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_22, new cjs.Rectangle(0,0,18.3,24.5), null);


(lib.carrace_19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.988)").s().p("AhqAAICOiOIBHBIIhHBGIBHBHIhHBIg");
	this.shape.setTransform(19.9441,22.6305,1.1539,1.1539);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AjbDhIAAnBIG3AAIAAHBg");
	this.shape_1.setTransform(22,22.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_19, new cjs.Rectangle(0,0,44,45), null);


(lib.carrace_18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("EA1FgH6QAsABAoAIQCVAbBwBxQCVCUAADRQAADRiVCVQiQCQjJAEMhqJAAAQjJgEiQiQQiViVAAjRQAAgUACgUQAMi3CHiGQCQiQDJgFg");
	this.shape.setTransform(459.4,260.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Eg1EAH6QjJgEiQiQQiUiVAAjRQAAgUABgTQANi4CGiGQCQiQDJgEMBqJAAAQAsABAoAHQCVAbBwBxQCUCUAADRQAADRiUCVQiPCQjKAEg");
	this.shape_1.setTransform(459.4,260.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("Eg1EAH6QjJgEiQiQQiUiUAAjSQgBgTACgVQAMi3CHiGQCQiQDJgEMBqKAAAQAqABApAHQCUAbBxBxQCUCVAADQQAADSiUCUQiQCQjIAEg");
	this.shape_2.setTransform(462.2,270.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.698)").s().p("EhKSAqMMAAAhUXMCUlAAAMAAABUXg");
	this.shape_3.setTransform(471.5,266);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_18, new cjs.Rectangle(-4,-4,951,540), null);


(lib.carrace_17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCCC").s().p("Eg2rADWIAAmrMBtXAAAIAAGrg");
	this.shape.setTransform(350,21.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_17, new cjs.Rectangle(0,0,700,42.8), null);


(lib.carrace_16 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CC00").s().p("Eg2rADWIAAmrMBtXAAAIAAGrg");
	this.shape.setTransform(350,21.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_16, new cjs.Rectangle(0,0,700,42.8), null);


(lib.carrace_15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgzbAGBQifAAhwhwQhzh0ABibIAAgCIAAAAIAAAAQAAiaBshuIAEgEIADgDIAFgEQBuhtCbABMBm3AAAIABAAQCegBByByIABABIAAABQBuBvABCdIAAAAIAAABQABCahuByIAAAAIgIAHIAAABQhwBricABgEg1bgCCIgDADQg2A1AABKQAABMA3A3QA2A2BMAAMBm3AAAQBMAAA2g1IACgCQA1g3AAhLQAAhKg1g2IgBAAQg3g4hMABMhm3AAAIgCgBQhKAAg0A2g");
	this.shape.setTransform(367.675,38.4495);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_15, new cjs.Rectangle(0,0,735.4,76.9), null);


(lib.carrace_12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(249,249,249,0.949)").s().p("EhKTAqUMAAAhUnMCUnAAAMAAABUng");
	this.shape.setTransform(475.6,270.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,951.2,541.5);


(lib.carrace_11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF3333").s().p("ApfEQQivAAgBivIAAjBQABivCvAAITAAAQAgAAAaAGQB0AaAACPIAADBQAACPh0AaQgaAGggAAgABHCPIBIhIIhIhHIBIhHIhHhHIhIBHIhGhHIhIBIIBHBGIhHBHIBHBIIBHhIg");
	this.shape.setTransform(91.15,230.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CC66").s().p("ApiEQQgfAAgZgFQh3gaAAiQIAAjBQAAiQB3gaQAZgFAfAAITFAAQCvAAAACvIAADBQAACvivAAgAiKAAICOCOIDVjVIhHhHIiOCOIhGhHg");
	this.shape_1.setTransform(258.025,230.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AtCREIhIBIIhHhIIBHhHIhHhHIBIhIIBHBHIBIhHIBHBHIhIBIIBIBHIhIBIgAK3P8IBHhHIBHBHICOiOIBHBHIjVDWgAyNpqIhQAAIjGAAQivAAAAivIAAjDQAAivCvAAIDGAAIAAABIBQgBMAoxAAAQCvAAAACvIAADDQAACvivAAg");
	this.shape_2.setTransform(174.7,128.225);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCCCCC").s().p("A3yVHQjdAAAAjdMAAAgjTQAAjdDdAAMAvmAAAQDcAAAADdMAAAAjTQAADdjcAAgACpKuQh3AZAACQIAADDQAACQB3AZQAZAGAfAAITGAAQCvAAAAivIAAjDQAAivivAAIzGAAQgfAAgZAGgA5PNXIAADDQAACvCvAAITBAAQAgAAAbgGQB0gbAAiOIAAjDQAAiOh0gbQgbgGggAAIzBAAQivAAAACvgA5PwgIAADCQAACvCvAAIDGAAIBQAAMAoxAAAQCvAAAAivIAAjCQAAivivAAMgoxAAAIhQAAIAAAAIjGAAQivAAAACvg");
	this.shape_3.setTransform(174.425,135.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_11, new cjs.Rectangle(0,0,348.9,270.2), null);


(lib.carrace_10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AxKF6IAArzMAiUAAAIAALzg");
	this.shape.setTransform(109.85,37.775);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,219.7,75.6);


(lib.carrace_9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("ACBB6IgMAAIjpAAIgIAAIgEAAQgzAAgkgkQgjgkAAgyQAAgyAjgkQAhggAtgCIAFgBIECAAIADAAQAyAAAkAjQAkAkAAAyQAAAygkAkQggAhgsADIgKAAg");
	this.shape.setTransform(25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_9, new cjs.Rectangle(0,0,50.2,24.4), null);


(lib.carrace_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#00CC00").s().p("AhJBKQgegfgBgrQABgrAegeQAegeArgBQArABAfAeQAfAegBArQABArgfAfQgfAfgrgBQgrABgegfg");
	this.shape.setTransform(10.45,10.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_8, new cjs.Rectangle(0,0,20.9,20.9), null);


(lib.carrace_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAWBNQgFgBgBgFQgBgEADgDQADgEADgBQAEAAAEACQAFAEAGAAQAHAAAEgFIAEgDQABgEAAgEQAAgGgDgEIgCgCIAAAAQgEgFgHAAQgFAAgDACIgBAAIgDAEIgxAqIgBAAQgIAFgLAAIgBAAQgKAAgJgFIgGgGQgIgJgBgMIgBgEQABgJADgHQACgGAEgFIAGgEQAIgGALAAIABAAQALAAAMAHQACACABAEQABADgCAEQgCAEgFABQgDABgEgDQgGgDgFAAIAAAAQgHAAgEAFIgBACQgEAEAAAGQAAAEADAEIACADQAEAFAHAAQAFAAADgCIAvgpIAGgEIABAAQAIgGALAAQAPAAAKAKIABAAIAHAIQAEAJAAAKIAAABQAAAOgLAKIgBAAQgKALgPAAQgLAAgKgIgAhZAoQgRgQAAgXIABgGQABgTAPgOQAPgQAVgBIAAAAIADAAIAaAAIgMgNQgCgDAAgEQAAgEADgCQAEgDADABQAEAAADADIAXAcQACACAAADIAAABIAAADIgEAEIgVAbQgDADgEAAQgEAAgDgCQgDgDAAgDQAAgEACgCIAMgOIgbAAQgPABgKALIAAgBQgKAKgBANIAAAAIgBAEQAAAQAMALIAAAAQgDAEgCAFQgCAEgBAFIgFgGgABUAcIgDgEQAIgKAAgNQAAgOgKgLIgCgCQgKgKgOgBIgCAAIAAAAIgBAAIgLAAIAAAWIgSAAIAAg+IASAAIAAAWIALAAIABAAIAAAAIACAAIACAAQAUABAOAPIABABQARAQAAAXQAAAXgRAQIgCADQgBgIgDgHg");
	this.shape.setTransform(10.7,8.4458);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_7, new cjs.Rectangle(0,0,21.4,16.9), null);


(lib.carrace_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAABPIAAgqQgGAGgIACIAAgKQAFgCAFgEQAEgEACgFIAJAAIAAA7gAA2A+IgBAAIgOAAIAAgSIAOAAQAJAAAIgEIAAgBIAHgGQAMgLAAgQQAAgOgKgLIgCgBQgKgKgOgCIgCAAIAAAAIgBAAIgLAAIAAAWIgSAAIAAg9IASAAIAAAVIALAAIABAAIAAAAIACAAIACAAQAUACAOAOIABABQARARAAAWQAAAYgRAQQgFAGgGADIAAAAQgLAGgNABgAg3A+QgNgBgKgGQgGgDgFgGQgRgQAAgYIABgGQABgTAPgOQAPgPAVgCIAAAAIADAAIAaAAIgMgNQgCgDAAgDIAAgBQABgEACgCQAEgCADAAQAEAAADAEIAXAcQACACAAADIAAABIAAACIgEAEIgVAcQgDACgEAAQgEABgDgDQgDgCAAgEQAAgEACgCIAMgOIgbAAQgPACgKAKIAAAAQgKAJgBAMIAAABIgBAEQAAAQAMALIAIAHIAAgBQAGAFALAAIASAAIAAASg");
	this.shape.setTransform(10.7,7.8958);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_6, new cjs.Rectangle(0,0,21.4,15.8), null);


(lib.carrace_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhGBHIAAiNICNAAIAACNg");
	this.shape.setTransform(19.975,20.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#588F26").s().p("AjHDIIAAmPIGPAAIAAGPgAhGBMICNAAIAAiNIiNAAg");
	this.shape_1.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_4, new cjs.Rectangle(0,0,40,40), null);


(lib.carrace_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhjhnIDHBnIjHBog");
	this.shape.setTransform(21.925,20.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7FCC37").s().p("AjHDIIAAmPIGPAAIAAGPgAhQBsIDIhpIjIhmg");
	this.shape_1.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_3, new cjs.Rectangle(0,0,40,40), null);


(lib.btns__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF93FC").s().p("AkMDKIAAmTIIZAAIAAGTg");
	this.shape.setTransform(26.925,20.2);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,53.9,40.4);


(lib.btn__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AxKF6IAArzMAiUAAAIAALzg");
	this.shape.setTransform(109.85,37.775);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,219.7,75.6);


(lib.btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AxKF6IAArzMAiUAAAIAALzg");
	this.shape.setTransform(109.85,37.775);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,219.7,75.6);


(lib.bgforclockm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4,1,1).p("EAyKgMkIAAWzQAACWiWAAMhfnAAAQiWAAAAiWIAA2z");
	this.shape.setTransform(320.975,80.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F4FF").s().p("EgvzAMlQiWAAAAiWIAA2zMBkTAAAIAAWzQAACWiWAAg");
	this.shape_1.setTransform(320.975,80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bgforclockm, new cjs.Rectangle(-2,-2,646,165), null);


(lib.base = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#020202").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape.setTransform(594.3,16.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CD00CD").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_1.setTransform(20.475,16.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D30000").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_2.setTransform(430.35,16.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6633FF").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_3.setTransform(225.375,16.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A9813F").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_4.setTransform(553.3,16.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#0033CC").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_5.setTransform(102.45,16.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#73C253").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_6.setTransform(512.3,16.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF0000").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_7.setTransform(61.45,16.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#00CC00").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_8.setTransform(143.45,16.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FA6190").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_9.setTransform(184.425,16.5);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FC8A1A").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_10.setTransform(307.4,16.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#0BAD91").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_11.setTransform(348.375,16.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#5493D0").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_12.setTransform(389.35,16.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#A687CC").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_13.setTransform(471.325,16.5);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#A82900").s().p("AjMClIAAlJIGZAAIAAFJg");
	this.shape_14.setTransform(266.375,16.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.base, new cjs.Rectangle(0,0,614.8,33), null);


(lib.timerclockbgNoStop = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgEAgIAAgJIAIAAIAAAJgAgBAQIgDghIAAgOIAJAAIAAAOIgDAhg");
	this.shape.setTransform(85.8,29.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgNAdQgFgDAAgIIAHABQABAEADABQADADAEAAQAFAAADgDQADgCABgEIABgKQgFAGgIAAQgJAAgFgHQgGgHAAgIQABgHACgGQACgFAFgDQAEgDAGAAQAIAAAFAGIAAgFIAIAAIAAAnQAAALgCAEQgDAFgEADQgGACgGAAQgIAAgFgEgAgIgWQgDAFgBAIQABAJADADQAEAFAFAAQAFAAAEgEQADgEAAgJQAAgIgDgFQgFgEgFAAQgEAAgEAEg");
	this.shape_1.setTransform(81.9,31.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AALAYIAAgcIgBgHIgDgEQgDgBgDAAQgEAAgDADQgEADAAAJIAAAZIgIAAIAAguIAHAAIAAAHQAFgIAJAAQAEAAAEACQADABACADIADAFIAAAIIAAAcg");
	this.shape_2.setTransform(77.05,30.725);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgDAgIAAgtIAHAAIAAAtgAgDgWIAAgJIAHAAIAAAJg");
	this.shape_3.setTransform(73.55,29.875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AALAYIAAgcIgBgHIgDgEQgCgBgEAAQgEAAgEADQgDADAAAJIAAAZIgIAAIAAguIAHAAIAAAHQAFgIAJAAQAEAAADACQAEABACADIADAFIAAAIIAAAcg");
	this.shape_4.setTransform(70.05,30.725);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgLAYIAAguIAHAAIAAAHQACgFACgBIAFgCQADAAAFADIgDAHIgGgCQgBAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAABQgCABAAADIgBAJIAAAYg");
	this.shape_5.setTransform(66.4,30.725);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgQAVQgEgEAAgGIABgGQACgDACgCQADgBADAAIAHgCIANgCIAAgCQAAgFgCgCQgDgDgGAAQgFAAgCACQgDACgBAFIgIgBQABgFACgDQADgDAEgCQAFgBAFAAIAKABIAFADIADAGIAAAHIAAAKQAAALABADQAAADABACIgIAAQgBgCAAgEQgFAEgEACQgDABgFAAQgHAAgEgDgAgBADIgHABIgDADIgBAEQAAADACACQADACAEAAQAEAAADgCQAEgCACgDIABgIIAAgDQgEACgIABg");
	this.shape_6.setTransform(62.025,30.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AAQAgIgOgwIgCgHIgBAHIgOAwIgJAAIgRg/IAJAAIAKApIADANIADgMIAMgqIAKAAIAJAfQADANABAKIAEgOIAKgoIAJAAIgSA/g");
	this.shape_7.setTransform(55.3,29.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgPASQgFgGAAgMQAAgKAFgHQAHgGAIAAQAJAAAHAGQAFAGABALIAAACIgiAAQAAAIAEAEQAEAEAEAAQAFAAADgCQADgDACgFIAIABQgCAHgFAEQgFAEgJAAQgJAAgGgGgAgIgNQgEADAAAGIAZAAQgBgFgCgDQgEgFgGAAQgFAAgDAEg");
	this.shape_8.setTransform(46.05,30.775);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AAAAfIgDgEQgCgCAAgHIAAgaIgFAAIAAgGIAFAAIAAgMIAHgFIAAARIAIAAIAAAGIgIAAIAAAaIAAAEIACACIADAAIADAAIABAHIgFABIgGgBg");
	this.shape_9.setTransform(42.35,29.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgKAWQgDgBgCgDIgDgGIAAgHIAAgcIAIAAIAAAZIAAAIQABADADACQACACAEAAQACAAADgCQADgCACgDIABgJIAAgYIAIAAIAAAuIgHAAIAAgHQgGAIgIAAQgEAAgEgCg");
	this.shape_10.setTransform(38.525,30.825);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AALAYIAAgcIgBgHIgDgEQgDgBgDAAQgEAAgEADQgDADAAAJIAAAZIgIAAIAAguIAHAAIAAAHQAFgIAJAAQAEAAADACQAEABACADIACAFIABAIIAAAcg");
	this.shape_11.setTransform(33.55,30.725);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgDAgIAAgtIAHAAIAAAtgAgDgWIAAgJIAHAAIAAAJg");
	this.shape_12.setTransform(30.05,29.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AAXAgIAAg1IgTA1IgHAAIgSg2IAAA2IgJAAIAAg/IANAAIAQAsIACAKIADgKIAPgsIAMAAIAAA/g");
	this.shape_13.setTransform(25.275,29.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AAEAgIAAgxQgDADgEACIgIAEIAAgHQAHgDAEgFQAFgEACgEIAFAAIAAA/g");
	this.shape_14.setTransform(16.225,29.875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AgFAfIAAgMIALAAIAAAMgAgFgSIAAgMIALAAIAAAMg");
	this.shape_15.setTransform(90.7,13.15);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AANArIgUggIgHAHIAAAZIgLAAIAAhVIALAAIAAAwIAYgYIANAAIgXAWIAaAng");
	this.shape_16.setTransform(86.375,11.95);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AgSAYQgIgJAAgPQAAgJADgHQAEgIAGgEQAHgDAHgBQAKAAAHAGQAGAEACAKIgKABQgCgFgDgEQgEgDgFAAQgHAAgFAGQgFAGAAALQAAANAFAFQAEAGAHgBQAGABAEgEQAFgEABgIIAKACQgCAKgHAHQgHAFgKAAQgMAAgHgIg");
	this.shape_17.setTransform(80.175,13.15);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AgUAYQgIgJAAgPQAAgRAJgHQAIgIALAAQANABAIAIQAIAIAAAPQAAALgEAHQgDAHgHAEQgHADgIAAQgMAAgIgIgAgMgRQgFAGAAALQAAAMAFAGQAFAGAHgBQAIABAFgGQAFgGAAgMQAAgLgFgGQgFgGgIAAQgHAAgFAGg");
	this.shape_18.setTransform(73.675,13.15);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AgEArIAAhVIAJAAIAABVg");
	this.shape_19.setTransform(68.975,11.95);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgTAnQgJgGgEgKQgFgMAAgLQAAgNAFgKQAFgKAJgFQAKgGALAAQANAAAIAHQAJAHAEALIgMADQgCgJgHgEQgFgEgIgBQgJAAgHAFQgHAFgCAIQgDAIAAAIQAAALADAHQADAIAHAFQAGADAIAAQAJAAAGgFQAHgFACgLIAMADQgEAOgJAHQgJAHgNAAQgOABgIgGg");
	this.shape_20.setTransform(63.45,11.95);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AAfAgIAAgmIgBgKQAAgCgDgCQgDgCgEAAQgGAAgEAFQgFAEAAAKIAAAjIgJAAIAAgoQAAgHgCgDQgDgEgGAAQgFAAgEADQgDACgCAEQgCAFAAAIIAAAgIgKAAIAAg9IAJAAIAAAIQADgEAFgDQAFgDAGAAQAHAAAFADQADADACAFQAHgLAMAAQAKAAAEAFQAFAFAAALIAAAqg");
	this.shape_21.setTransform(50.7,13.075);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgQAgIAAg9IAKAAIAAAJQADgHADgCQACgCAEAAQAFAAAGAEIgEAJQgEgCgEAAQgDAAgCACQgCACgCAEQgBAFAAAHIAAAgg");
	this.shape_22.setTransform(44.175,13.075);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#000000").s().p("AgWAcQgGgGAAgIQABgEACgEQACgEADgCIAHgDIAKgBQAMgCAFgBIAAgDQAAgGgCgEQgEgDgIAAQgGAAgFACQgDADgBAHIgLgCQABgGAEgEQADgEAGgDQAGgCAHAAQAIABAFABQAFACACADQADADABAEIAAAKIAAANIABASQABAFACADIgLAAIgDgIQgGAGgFABQgEACgGAAQgLAAgFgEgAgCAEQgGABgDABQgDABgBADQgBACAAACQgBAFAEADQADACAGAAQAFAAAFgCQAEgDADgFQACgEgBgGIAAgEIgQAEg");
	this.shape_23.setTransform(38.35,13.15);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AgEArIAAhVIAJAAIAABVg");
	this.shape_24.setTransform(33.675,11.95);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#000000").s().p("AAbArIgKgaIgjAAIgJAaIgMAAIAhhVIALAAIAjBVgAgFgRIgKAYIAdAAIgJgWIgFgSQgCAJgDAHg");
	this.shape_25.setTransform(28.4,11.95);

	this.instance = new lib.timerclock();
	this.instance.setTransform(4.15,3.7,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#000000").ss(3,1,1).p("An8BsIAAjUQAChiBiAAIMxAAQBiAAACBiAH9hmIAADPQAAADAAADQgFBchfAAIsxAAQhfAAgEhcQAAgCgBgBAn8BvIAAgD");
	this.shape_26.setTransform(50.85,20.275);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FF4E4E").s().p("AmYDLQhfAAgEhcIgBgDIAAjUQAChiBiAAIMxAAQBiAAABBiIAAACIAADPIAAAGQgEBchfAAg");
	this.shape_27.setTransform(50.85,20.275);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#E6E9FF").s().p("AAAACIAAgCIAAACg");
	this.shape_28.setTransform(0.025,31.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_28},{t:this.shape_27},{t:this.shape_26}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbgNoStop, new cjs.Rectangle(-1.5,-1.5,104.7,43.6), null);


(lib.Symbol121 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.inner = new lib.Symbol122();
	this.inner.name = "inner";
	this.inner.setTransform(22.4,4.9,1,1,0,0,0,26.4,8.9);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AjdgNQgNgJgCgOQgDgPAIgMQAIgNAPgCQAOgDANAIQCxB2DEg1QAPgEANAHQAMAHAEAOQAEAOgHANQgHANgPAEQhIAUhFAAQiXAAiMhdg");
	this.shape.setTransform(22.4586,7.9256);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol121, new cjs.Rectangle(-4,-4,52.9,20), null);


(lib.Symbol120 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.inner = new lib.Symbol124();
	this.inner.name = "inner";
	this.inner.setTransform(63.3,71,1,1,0,0,0,63.3,71);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.678)").s().p("ApMpiQBPhqB4AjQlZMcVGG6QAECCiZAEQzmnhDHs0g");
	this.shape.setTransform(57.7691,72.6999);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol120, new cjs.Rectangle(-3.8,0,130.5,142), null);


(lib.Symbol119 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.inner = new lib.Symbol127();
	this.inner.name = "inner";
	this.inner.setTransform(41.1,45.5,1,1,0,0,0,41.1,45.5);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("ABhGKQgYgWi1h3Ql1j0BXkDQBmjdEGASQFFA1BRETQBQDlhjDcQg6CDhRAAQg3AAhCg9gAjDiqQgxCUDUCJQBnBEA3A3QBxBwAwi9QABiCgtiCQguidi6geIgVAAQiDAAg2B0g");
	this.shape.setTransform(37.6277,47.9531);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol119, new cjs.Rectangle(-3.5,0,85.9,93.5), null);


(lib.Symbol118 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.inner = new lib.Symbol126();
	this.inner.name = "inner";
	this.inner.setTransform(29.5,22,1,1,0,0,0,29.5,22);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("ACCDaQgvgEgsgOQg9gTg3glQgwghgrguQhFhIg5hsICVhoQArBTA1A6QAdAfAgAYQAmAcArASQAkAQAnAIQA8AMBDgFIgoCgIgaAEQgbACgaAAQgXAAgXgCg");
	this.shape.setTransform(27.1,25.4441);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol118, new cjs.Rectangle(-2.4,0,61.4,47.5), null);


(lib.Symbol62 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// main_less_120
	this.main_less_120 = new lib.Symbol64();
	this.main_less_120.name = "main_less_120";
	this.main_less_120.setTransform(182.05,90.35,1,1,0,0,0,21.1,47.6);

	this.timeline.addTween(cjs.Tween.get(this.main_less_120).wait(1));

	// main_less_30
	this.main_less_30 = new lib.Symbol11();
	this.main_less_30.name = "main_less_30";
	this.main_less_30.setTransform(195.15,32.75,1,1,0,0,0,11.5,18.1);

	this.timeline.addTween(cjs.Tween.get(this.main_less_30).wait(1));

	// main_more_20
	this.main_more_20 = new lib.Symbol10();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(184.85,21.4,1,1,0,0,0,21.3,21.4);

	this.timeline.addTween(cjs.Tween.get(this.main_more_20).wait(1));

	// main
	this.main = new lib.Symbol63();
	this.main.name = "main";
	this.main.setTransform(91.8,89.65,1,1,0,0,0,91.8,60.6);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol62, new cjs.Rectangle(0,0,206.7,150.3), null);


(lib.Symbol50 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_less_102 = new lib.Symbol7();
	this.main_less_102.name = "main_less_102";
	this.main_less_102.setTransform(46.25,46,1,1,0,0,0,5.2,10);

	this.main_less_101 = new lib.Symbol2();
	this.main_less_101.name = "main_less_101";
	this.main_less_101.setTransform(33.25,37.8,1,1,0,0,0,5,5);

	this.main_less_110 = new lib.Symbol1();
	this.main_less_110.name = "main_less_110";
	this.main_less_110.setTransform(19.7,14.8,1,1,0,0,0,19.7,14.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.main_less_110},{t:this.main_less_101},{t:this.main_less_102}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol50, new cjs.Rectangle(0,0,51.6,56), null);


(lib.Symbol43 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main = new lib.Symbol44();
	this.main.name = "main";
	this.main.setTransform(57.1,65.2,1,1,0,0,0,57.1,65.2);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol43, new cjs.Rectangle(0,0,114.3,130.4), null);


(lib.Symbol41 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_50 = new lib.Symbol42();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(22.6,26.1,1,1,0,0,0,22.6,26.1);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol41, new cjs.Rectangle(0,0,45.2,52.2), null);


(lib.Symbol39 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_60 = new lib.Symbol40();
	this.main_more_60.name = "main_more_60";
	this.main_more_60.setTransform(27.9,22.2,1,1,0,0,0,27.9,22.2);

	this.timeline.addTween(cjs.Tween.get(this.main_more_60).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol39, new cjs.Rectangle(0,0,55.8,44.5), null);


(lib.Symbol36 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AACCWIhjhWIgFAHQA4h0glh0QCRDGApBtQgKAQgdAAQgYAAgmgMg");
	this.shape.setTransform(52.35,30.9981);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.main_more_50 = new lib.Symbol38();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(31.6,28.6,1,1,0,0,0,31.6,28.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol36, new cjs.Rectangle(0,0,63.3,57.2), null);


(lib.Symbol31 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.inner = new lib.Symbol123();
	this.inner.name = "inner";
	this.inner.setTransform(23.3,23.1,1,1,0,0,0,23.3,23.1);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AjqhuICFh2QCGDMDKAnIgYDWQkGgdi3k2g");
	this.shape.setTransform(21.775,26.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol31, new cjs.Rectangle(-1.7,0,48.300000000000004,49.5), null);


(lib.Symbol5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.inner = new lib.Symbol125();
	this.inner.name = "inner";
	this.inner.setTransform(49.7,35.1,1,1,0,0,0,49.7,35.1);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(2,2,2,0.498)").s().p("AnwkBQBJhtDQASQCYFAINCLQBLBlhUCLQqii/kTmhg");
	this.shape.setTransform(46.9244,37.2163);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(-2.8,0,102.3,72.4), null);


(lib.shuffle_button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.shuffle_button_graphic();
	this.instance.setTransform(12.45,10.55,0.6258,0.6258,0,0,0,11.1,8.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.text = new cjs.Text("Shuffle Characters", "12px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 15;
	this.text.lineWidth = 111;
	this.text.parent = this;
	this.text.setTransform(77.5003,3.9);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("ApXBnQhJgCgChIIAAg5QAChIBJgDISvAAQBJADACBIIAAA5QgCBIhJACg");
	this.shape.setTransform(67.5,10.35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shuffle_button, new cjs.Rectangle(0,0,135,20.7), null);


(lib.os_Symbol52__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_3 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3).call(this.frame_3).wait(1));

	// Layer_10
	this.instance = new lib.Symbol11__vol_bar();
	this.instance.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer_11
	this.instance_1 = new lib.Symbol12__vol_bar();
	this.instance_1.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_7
	this.instance_2 = new lib.Symbol13__vol_bar();
	this.instance_2.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-2.5,15.8,26.6);


(lib.os_stopwatchLogo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgdA5IAAhYIAMAAIAAAHQAEgEAGgCQAFgDAFAAQAMAAAGAJQAHAJAAAPQAAAIgDAGQgBAHgFAEQgDAFgGACQgFADgFAAQgFAAgEgCQgEAAgEgDIAAAbgAgIgUIgJAFIAAAkIAHADIAIABQAIAAAGgGQAEgGAAgMQAAgMgDgFQgEgHgJAAQgDABgFACgAH+AaQgJgJAAgQQAAgPAJgJQAIgKAOAAQANAAAJAKQAIAJAAAPQAAAQgIAJQgJAKgNAAQgOAAgIgKgAIGgRQgFAGAAAMQAAAMAFAHQAFAGAJAAQAIAAAGgGQAFgHAAgMQAAgMgFgGQgFgGgJAAQgJAAgFAGgACRAeQgHgHAAgJQABgHADgEQADgEAGgDQAGgDAIAAIASgBIAAgDIgBgFIgEgFIgFgCIgIAAIgJABIgLADIAAAAIAAgLIAJgCIALAAIANAAQAFACADACQAFADACAEQABAFAAAGIAAArIgLAAIAAgGIgDADIgGACIgGACIgJACQgIgBgGgFgACsAAIgMACQgEABgDADQgDADAAAFQAAAFAEADQADADAHAAQAGAAAEgCIAJgFIAAgSIgLAAgAhiAaQgJgJABgQQgBgPAJgJQAIgKAOAAQANAAAJAKQAIAJAAAPQAAAQgIAJQgJAKgNAAQgOAAgIgKgAhagRQgFAGAAAMQAAAMAFAHQAFAGAJAAQAIAAAGgGQAFgHAAgMQAAgMgFgGQgFgGgJAAQgJAAgFAGgAqKAgQgHgDgGgGQgFgFgDgJQgDgJAAgJQAAgLADgIQADgJAGgFQAEgHAIgCQAHgDAJgBQAKABAHADQAIACAFAHQAGAFACAIQAEAJAAALQAAAJgEAJQgCAJgGAFQgFAHgIACQgHADgKABQgJgBgHgDgAqOgjQgHAJgBARQABAQAHAJQAIAKANgBQANABAHgKQAIgJAAgQQAAgRgIgJQgHgJgNAAQgNAAgIAJgAHLAhQgGgCgFgEQgEgFgCgGQgDgHAAgIQABgPAIgJQAJgKAPABQAFgBAGACIAJAEIAAAMIAAAAIgKgGQgGgCgEAAQgKAAgGAHQgFAFAAAMQAAAMAFAGQAGAHAKgBIAGgBIAGgCIAFgCIADgCIAAAAIAAAMIgKADQgEACgGAAQgHAAgGgCgAEVAhQgGgCgEgEQgEgFgCgGQgDgHAAgIQAAgPAJgJQAJgKAPABQAFgBAFACIAKAEIAAAMIgBAAIgKgGQgFgCgFAAQgJAAgGAHQgGAFABAMQgBAMAGAGQAFAHAKgBIAHgBIAGgCIAFgCIACgCIABAAIAAAMIgKADQgFACgFAAQgIAAgGgCgADdAeQgGgGABgMIAAgiIgIAAIAAgJIAIAAIAAgTIALAAIAAATIAWAAIAAAJIgWAAIAAAdIAAAIQAAADABADIAEADIAHABIAGgBIADgBIABAAIAAAKIgGABIgHABQgKAAgFgFgAiPAeQgGgGAAgMIAAgiIgIAAIAAgJIAIAAIAAgTIALAAIAAATIAXAAIAAAJIgXAAIAAAdIAAAIQABADABADIAEADIAHABIAFgBIAEgBIABAAIAAAKIgHABIgHABQgKAAgEgFgAjbAhIgPgFIAAgPIABAAQAGAGAJADQAJADAHAAQALAAAGgEQAGgEAAgHQAAgFgDgDQgCgCgHgCIgJgCIgLgBQgMgDgFgGQgGgGABgKQAAgLAJgHQAJgGAOgBQAJABAIACQAHABAHADIAAAOIgBAAQgFgFgJgCQgIgDgIAAQgJAAgGAEQgFAEAAAFQAAAGACADQADADAHACIALACIAMACQAKADAEAFQAFAFAAAJQAAAEgCAGQgCAFgFADQgEAEgHACQgGACgJAAQgKAAgHgCgAlhAaQgJgJAAgQQAAgPAJgJQAIgKAPAAQAOAAAGAIQAIAIAAAOIAAAFIgwAAQAAAGABAEQACAFADADQADADAEABQAEABAFAAQAIAAAGgCIAKgFIABAAIAAAMIgMADIgMACQgRAAgJgJgAlZgTQgFAFAAAJIAlAAQAAgJgFgFQgEgEgIAAQgJAAgGAEgAKYAhIAAgkIgBgIIgBgGIgEgEQgDgBgEgBQgFABgEACIgKAGIABADIAAAEIAAAoIgLAAIAAgkIgBgIQAAgEgCgCQgBgDgDgBQgCgBgFgBQgEABgFACIgJAGIAAAvIgLAAIAAhAIALAAIAAAIQAGgFAEgDQAGgCAGAAQAGAAAFADQAFADACAFQAHgGAFgCQAFgDAHAAQALAAAFAHQAFAHAAALIAAApgAGVAhIAAgQIAOAAIAAAQgAFxAhIAAgkIgBgIIgCgGQgBgDgDgBQgDgBgFgBQgEABgFACQgEACgFAEIAAAvIgLAAIAAhaIALAAIAAAiQAFgFAFgDQAGgCAGAAQAKAAAGAHQAFAGABAMIAAApgABlAhIgRgxIgRAxIgKAAIgShAIAMAAIAMAyIAQgyIAJAAIARAyIAMgyIALAAIgRBAgAmGAhIAAgkIAAgIIgCgGQgCgDgCgBQgDgBgEgBQgFABgEACQgGACgEAEIAAAvIgLAAIAAhAIALAAIAAAIQAFgFAGgDQAFgCAGAAQAKAAAGAHQAGAGgBAMIAAApgAnSAhIAAhAIALAAIAABAgAnzAhIAAhaIALAAIAABagAoUAhIAAgkIAAgIIgCgGQgCgDgCgBQgDgBgEgBQgFABgEACQgFACgFAEIAAAvIgLAAIAAhAIALAAIAAAIQAFgFAGgDQAFgCAGAAQALAAAFAHQAGAGAAAMIAAApgAkfABIAAgKIAkAAIAAAKgAnSgqIAAgLIALAAIAAALg");
	this.shape.setTransform(94.15,12.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_4
	this.instance = new lib.os_siteLogo();
	this.instance.setTransform(11.5,11.5,1,1,0,0,0,10.5,8.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_stopwatchLogo, new cjs.Rectangle(0.5,2,164.2,18.5), null);


(lib.os_startLine = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// numbers
	this.showNos = new lib.os_showNos();
	this.showNos.name = "showNos";
	this.showNos.setTransform(162.05,182.9,1,1,0,0,0,90.5,182.9);
	this.showNos.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.showNos).wait(1));

	// checker
	this.crossline = new lib.os_crossLine();
	this.crossline.name = "crossline";

	this.timeline.addTween(cjs.Tween.get(this.crossline).wait(1));

	// mainline
	this.mainLine = new lib.os_Symbol44();
	this.mainLine.name = "mainLine";

	this.timeline.addTween(cjs.Tween.get(this.mainLine).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_startLine, new cjs.Rectangle(-2.5,-2.5,238.2,370.6), null);


(lib.os_showWinOrder = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// button
	this.clicker = new lib.os_showWinners();
	this.clicker.name = "clicker";
	this.clicker.setTransform(34.9,21.25);

	this.timeline.addTween(cjs.Tween.get(this.clicker).wait(1));

	// Layer_8
	this.popup = new lib.os_showWinnerPopup();
	this.popup.name = "popup";
	this.popup.setTransform(-50.15,-181.8,1,1,0,0,0,121,201.3);
	this.popup.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.popup).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_showWinOrder, new cjs.Rectangle(-126.3,-384,244.5,487.8), null);


(lib.os_hasMusicShow__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// Layer_6
	this.volumeBall = new lib.volumeBall__vol_bar();
	this.volumeBall.name = "volumeBall";
	this.volumeBall.setTransform(31.55,53.95);
	this.volumeBall._off = true;

	this.timeline.addTween(cjs.Tween.get(this.volumeBall).wait(2).to({_off:false},0).wait(1));

	// Layer_5
	this.volumeLine = new lib.volumeLine__vol_bar();
	this.volumeLine.name = "volumeLine";
	this.volumeLine.setTransform(-22.95,53.95);

	this.showVolume = new cjs.Text("100", "14px 'Arial'", "#FFFFFF");
	this.showVolume.name = "showVolume";
	this.showVolume.textAlign = "center";
	this.showVolume.lineHeight = 18;
	this.showVolume.lineWidth = 29;
	this.showVolume.parent = this;
	this.showVolume.setTransform(66.85,47.25);

	this.vol1_mc = new lib.os_Symbol52__vol_bar();
	this.vol1_mc.name = "vol1_mc";
	this.vol1_mc.setTransform(44.5,54.3,0.5917,0.5917,0,0,0,5,11.1);

	this.instance = new lib.os_Symbol53__vol_bar();
	this.instance.setTransform(-40.5,54.5,0.6202,0.6202,0,0,0,6.9,7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance},{t:this.vol1_mc},{t:this.showVolume},{t:this.volumeLine}]},2).wait(1));

	// Layer_12
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("Ak/AAIJ/AA");
	this.shape.setTransform(3.625,53.95);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2).to({_off:false},0).wait(1));

	// Layer_11
	this.jump_pos = new lib.btns__vol_bar();
	this.jump_pos.name = "jump_pos";
	this.jump_pos.setTransform(-31.05,34.9,1.3062,1,0,0,0,-0.2,-0.2);
	new cjs.ButtonHelper(this.jump_pos, 0, 1, 2, false, new lib.btns__vol_bar(), 3);

	this.jump_up = new lib.btn__vol_bar();
	this.jump_up.name = "jump_up";
	this.jump_up.setTransform(42.55,35,0.196,0.5419,0,0,0,0.5,-0.2);
	new cjs.ButtonHelper(this.jump_up, 0, 1, 2, false, new lib.btn__vol_bar(), 3);

	this.jump_down = new lib.btn__vol_bar();
	this.jump_down.name = "jump_down";
	this.jump_down.setTransform(-49.45,34.95,0.0786,0.542,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.jump_down, 0, 1, 2, false, new lib.btn__vol_bar(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.jump_down},{t:this.jump_up},{t:this.jump_pos}]},2).wait(1));

	// Layer_15
	this.instance_1 = new lib.Symbol8__vol_bar();
	this.instance_1.setTransform(18.45,10.95,1,1,0,0,0,13.3,8.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).wait(1));

	// Layer_14
	this.instance_2 = new lib.os_Symbol53__vol_bar();
	this.instance_2.setTransform(29.65,10.85,1,1,0,0,0,6.6,6.6);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_2
	this.vol0_mc = new lib.os_Symbol52__vol_bar();
	this.vol0_mc.name = "vol0_mc";
	this.vol0_mc.setTransform(26.4,11,1,1,0,0,0,5,11);

	this.timeline.addTween(cjs.Tween.get(this.vol0_mc).to({_off:true},1).wait(2));

	// Layer_3
	this.instance_3 = new lib.os_Symbol51__vol_bar();
	this.instance_3.setTransform(8.8,10.3,1,1,0,0,0,10.2,10.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},2).wait(1));

	// Layer_4
	this.instance_4 = new lib.Symbol9__vol_bar();
	this.instance_4.setTransform(18.05,54.5,1,1,0,0,0,67.5,21.4);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-49.4,0,135,76.1);


(lib.os_hasAlarmShow__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_6
	this.instance = new lib.Symbol10__vol_bar();
	this.instance.setTransform(28.55,11.95,1,1,0,0,0,6.2,11.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

	// Layer_2
	this.instance_1 = new lib.os_Symbol56__vol_bar();
	this.instance_1.setTransform(27.9,11.8,1,1,0,0,0,6.6,6.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1));

	// Layer_4
	this.instance_2 = new lib.os_Symbol54__vol_bar();
	this.instance_2.setTransform(8.8,11.7,1,1,0,0,0,8.8,11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-1.3,36.2,26.6);


(lib.os_cogandeye__vol_bar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.sfx = new lib.os_hasAlarmShow__vol_bar();
	this.sfx.name = "sfx";
	this.sfx.setTransform(96.55,10.6);

	this.music = new lib.os_hasMusicShow__vol_bar();
	this.music.name = "music";
	this.music.setTransform(49.45,11.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.music},{t:this.sfx}]}).wait(1));

	// Layer_2
	this.instance = new lib.os_Symbol57__vol_bar();
	this.instance.setTransform(22.35,22.55,1,1,0,0,0,16.1,15.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_3
	this.instance_1 = new lib.os_Symbol58__vol_bar();
	this.instance_1.setTransform(67.5,22.5,1,1,0,0,0,67.5,22.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_cogandeye__vol_bar, new cjs.Rectangle(0,0,135,45), null);


(lib.os_bigDragShow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// txt
	this.txt = new cjs.Text("", "45px 'Arial'");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 52;
	this.txt.lineWidth = 92;
	this.txt.parent = this;
	this.txt.setTransform(49.8,2);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// bubble
	this.bubble = new lib.os_Symbol50();
	this.bubble.name = "bubble";
	this.bubble.setTransform(50,33.5,1,1,0,0,0,50,33.5);

	this.timeline.addTween(cjs.Tween.get(this.bubble).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_bigDragShow, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.old = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.timdf();
	this.instance.setTransform(28.4,101.35,1,1,0,0,0,25.4,27.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.txt_clear = new cjs.Text("Clear", "22px 'Arial'");
	this.txt_clear.name = "txt_clear";
	this.txt_clear.textAlign = "center";
	this.txt_clear.lineHeight = 25;
	this.txt_clear.lineWidth = 87;
	this.txt_clear.parent = this;
	this.txt_clear.setTransform(580.2,230.45,1.2769,1.2769);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AAYCJIAAhBIh2AAIAAggIB8iwIAcAAIAACwIAlAAIAAAgIglAAIAABBgAg9AoIBVAAIAAh6g");
	this.shape.setTransform(461.475,246.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag9B3QgYgWgEgiIAigFQAGAdAOANQAOAMAUAAQAWAAARgQQAQgRAAgYQAAgXgPgPQgPgPgYAAQgIAAgOADIADgcIAGAAQAUAAASgLQARgLAAgYQAAgSgNgMQgMgMgTAAQgUAAgNAMQgNAMgEAZIghgGQAGgiAWgSQAWgTAgAAQAWAAATAKQASAJALARQAJAQAAATQAAASgJAPQgKAOgSAJQAYAFANARQAOASAAAaQAAAkgaAZQgaAZgoAAQgkAAgXgVg");
	this.shape_1.setTransform(357.125,246.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhaCKQAAgMAEgMQAHgSAQgSQAPgSAcgYQAsgkAQgVQAQgVAAgTQAAgUgPgOQgOgOgXAAQgXAAgPAPQgPAOAAAaIgigDQADgnAXgUQAYgVAmAAQAnAAAXAWQAXAWAAAhQAAAQgHAQQgGAQgQAQQgPASglAfQgdAZgJAJQgIAJgGAJICGAAIAAAhg");
	this.shape_2.setTransform(253.0225,246.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AARCKIAAjWQgMAMgTALQgTAMgQAGIAAghQAcgNAVgTQAUgTAJgSIAWAAIAAETg");
	this.shape_3.setTransform(146.95,246.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("Ag9BwQgbgjAAhNQAAgvAKgeQAKgdATgQQAUgRAdAAQAWAAARAJQAQAJALARQALAQAGAYQAGAYAAAoQAAAxgJAdQgKAegUAQQgUAQgeAAQgnAAgWgcgAgkhcQgSAaAABCQAABEAQAWQAQAXAWAAQAXAAAQgXQAQgXAAhDQAAhDgQgWQgQgWgXAAQgXAAgNATg");
	this.shape_4.setTransform(44.175,246.5);

	this.txt_set = new cjs.Text("Set", "30px 'Arial'");
	this.txt_set.name = "txt_set";
	this.txt_set.textAlign = "center";
	this.txt_set.lineHeight = 34;
	this.txt_set.lineWidth = 87;
	this.txt_set.parent = this;
	this.txt_set.setTransform(580.2,154.45,1.2769,1.2769);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ag8B6QgUgRgEghIAggDQAEAXAMAKQALAKATAAQAPABALgIQAMgGAHgNQAHgMAGgTQAEgVAAgVIAAgHQgKARgRAJQgSAKgTAAQgiAAgXgYQgYgYAAgoQAAgqAZgZQAYgaAlAAQAaAAAWAPQAWAOAMAaQALAcAAAyQAAAzgLAfQgMAggWAQQgWAQgeAAQggAAgVgSgAgmhdQgQATAAAdQgBAaARAQQAPAQAXAAQAXAAAPgQQAPgQAAgdQAAgdgQgRQgPgRgWAAQgVAAgRASg");
	this.shape_5.setTransform(462.1,177.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AhAB0QgZgYAAgkQAAgbANgSQAOgQAZgHQgVgIgKgOQgKgPAAgTQAAgeAVgVQAWgUAjAAQAjAAAWAVQAWAVAAAeQAAATgKAOQgKAOgUAIQAZAIANARQANATAAAZQAAAjgYAYQgZAYgpAAQgnAAgZgYgAgnARQgQAQAAAXQAAAPAHANQAHANANAIQAOAHAOAAQAZAAAPgPQAQgPAAgZQAAgYgQgPQgQgRgYABQgXAAgQAPgAgfhjQgNAMAAASQAAATANAMQAMANATAAQAUAAAMgNQANgLAAgTQAAgSgNgMQgNgNgTAAQgSAAgNAMg");
	this.shape_6.setTransform(357.875,177.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgxCHQAAggAMguQANguAWgpQAWgrAagdIiGAAIAAggICxAAIAAAaQgaAcgaAuQgaAtgNAxQgKAigDApg");
	this.shape_7.setTransform(252.625,177.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("Ag/BuQgagfAAhIQAAhPAdgjQAZggArAAQAgAAAVASQAVATADAgIghACQgEgUgJgIQgNgPgVAAQgPAAgMAJQgPALgKAXQgIAWgBApQAMgTASgJQARgJATAAQAhAAAYAaQAXAXABAoQgBAagKAVQgMAXgUALQgSAMgaAAQgpAAgagegAgjAEQgQAQAAAbQAAARAIAQQAHAQANAIQAOAJANgBQAVABAPgSQAQgRAAgeQAAgcgPgQQgPgQgXAAQgWAAgQAQg");
	this.shape_8.setTransform(148.25,177.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("Ag/B0QgXgUgEgjIAjgDQAEAaAPANQAOANAUAAQAYAAAQgSQARgTAAgeQAAgdgQgQQgQgQgZAAQgRAAgNAHQgNAHgHALIgggDIAbiNICHAAIAAAhIhsAAIgPBJQAZgRAaAAQAkAAAYAZQAZAYAAAnQAAAlgWAbQgaAigtAAQglAAgYgWg");
	this.shape_9.setTransform(43.875,177.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.txt_set},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.txt_clear}]}).wait(1));

	// Layer_1
	this.display = new cjs.Text("00:00:00", "90px 'Arial'");
	this.display.name = "display";
	this.display.textAlign = "center";
	this.display.lineHeight = 101;
	this.display.lineWidth = 495;
	this.display.parent = this;
	this.display.setTransform(321.2296,2.55,1.2769,1.2769);

	this.btnset = new lib.os_mn4();
	this.btnset.name = "btnset";
	this.btnset.setTransform(519.8,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btnset, 0, 1, 1);

	this.btnclear = new lib.os_mn3();
	this.btnclear.name = "btnclear";
	this.btnclear.setTransform(519.8,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btnclear, 0, 1, 1);

	this.btn4 = new lib.os_mn2();
	this.btn4.name = "btn4";
	this.btn4.setTransform(417.3,218.05,1.2769,1.2769,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.btn4, 0, 1, 1);

	this.btn3 = new lib.os_mn2();
	this.btn3.name = "btn3";
	this.btn3.setTransform(312.85,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn3, 0, 1, 1);

	this.btn2 = new lib.os_mn2();
	this.btn2.name = "btn2";
	this.btn2.setTransform(208.6,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn2, 0, 1, 1);

	this.btn1 = new lib.os_mn2();
	this.btn1.name = "btn1";
	this.btn1.setTransform(104.35,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn1, 0, 1, 1);

	this.btn0 = new lib.os_mn2();
	this.btn0.name = "btn0";
	this.btn0.setTransform(0.05,218.05,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn0, 0, 1, 1);

	this.btn9 = new lib.os_mn2();
	this.btn9.name = "btn9";
	this.btn9.setTransform(417.3,147.75,1.2769,1.2769,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.btn9, 0, 1, 1);

	this.btn8 = new lib.os_mn2();
	this.btn8.name = "btn8";
	this.btn8.setTransform(312.85,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn8, 0, 1, 1);

	this.btn7 = new lib.os_mn2();
	this.btn7.name = "btn7";
	this.btn7.setTransform(208.6,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn7, 0, 1, 1);

	this.btn6 = new lib.os_mn2();
	this.btn6.name = "btn6";
	this.btn6.setTransform(104.35,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn6, 0, 1, 1);

	this.btn5 = new lib.os_mn2();
	this.btn5.name = "btn5";
	this.btn5.setTransform(0.05,147.75,1.2769,1.2769);
	new cjs.ButtonHelper(this.btn5, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn5},{t:this.btn6},{t:this.btn7},{t:this.btn8},{t:this.btn9},{t:this.btn0},{t:this.btn1},{t:this.btn2},{t:this.btn3},{t:this.btn4},{t:this.btnclear},{t:this.btnset},{t:this.display}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.old, new cjs.Rectangle(-1.9,0,645.6999999999999,277.5), null);


(lib.numnumnum = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.txt = new cjs.Text("1y", "40px 'Arial'");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 47;
	this.txt.lineWidth = 77;
	this.txt.parent = this;
	this.txt.setTransform(40.4,1.8);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// Layer_5
	this.center = new lib.Symbol46111();
	this.center.name = "center";
	this.center.setTransform(18,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.center).wait(1));

	// Layer_2
	this.left = new lib.Symbol45111();
	this.left.name = "left";
	this.left.setTransform(2,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.left).wait(1));

	// Layer_3
	this.instance = new lib.Symbol47111();
	this.instance.setTransform(31,26.5,1,1,0,0,0,0,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.numnumnum, new cjs.Rectangle(-0.2,-0.2,81.2,64.8), null);


(lib.nextRace = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// txt
	this.raceAgain = new cjs.Text("Race Again?", "20px 'Arial'", "#FFFFFF");
	this.raceAgain.name = "raceAgain";
	this.raceAgain.textAlign = "center";
	this.raceAgain.lineHeight = 24;
	this.raceAgain.lineWidth = 125;
	this.raceAgain.parent = this;
	this.raceAgain.setTransform(76.95,60.5);

	this.timeline.addTween(cjs.Tween.get(this.raceAgain).wait(1));

	// Layer_7
	this.removeWinner = new lib.btn();
	this.removeWinner.name = "removeWinner";
	this.removeWinner.setTransform(-0.45,-0.05,0.703,0.5416,0,0,0,-0.1,-0.1);
	new cjs.ButtonHelper(this.removeWinner, 0, 1, 2, false, new lib.btn(), 3);

	this.race = new lib.btn();
	this.race.name = "race";
	this.race.setTransform(-0.5,47.6,0.703,0.6534,0,0,0,-0.1,0.1);
	new cjs.ButtonHelper(this.race, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.race},{t:this.removeWinner}]}).wait(1));

	// Layer_6
	this.cross = new lib.cross();
	this.cross.name = "cross";
	this.cross.setTransform(132.2,23.7,1,1,0,0,0,8.1,8.1);

	this.timeline.addTween(cjs.Tween.get(this.cross).wait(1));

	// Layer_3
	this.removeOrNot = new cjs.Text("Remove Winner from next race?", "13px 'Arial'");
	this.removeOrNot.name = "removeOrNot";
	this.removeOrNot.lineHeight = 17;
	this.removeOrNot.lineWidth = 102;
	this.removeOrNot.parent = this;
	this.removeOrNot.setTransform(7.6,7.7);

	this.timeline.addTween(cjs.Tween.get(this.removeOrNot).wait(1));

	// Layer_4
	this.tick = new lib.tick();
	this.tick.name = "tick";
	this.tick.setTransform(133.65,25.3,1,1,0,0,0,9.8,8.2);
	this.tick.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.tick).wait(1));

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,0,0,3).p("ACbAAQAABAgtAtQguAuhAAAQg/AAgtguQgugtAAhAQAAg/AuguQAtgtA/AAQBAAAAuAtQAtAuAAA/g");
	this.shape.setTransform(131.85,23.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.raceAgain_1 = new lib.nextRaceButton();
	this.raceAgain_1.name = "raceAgain_1";
	this.raceAgain_1.setTransform(107.25,76.1,1,1,0,0,0,99.7,19.6);

	this.timeline.addTween(cjs.Tween.get(this.raceAgain_1).wait(1));

	// Layer_8
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#E8E8E8").ss(3,1,0,3).p("Aq5AAIVzAA");
	this.shape_1.setTransform(76.975,45.95);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(3,0,0,3).p("AMCEuIAAsNI4DAAIAAMNQAABKA0A0QA0A0BJAAIShAAQBJAAA0g0QA0g0AAhKg");
	this.shape_2.setTransform(77.025,48.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("ApQHgQhJAAg0g0Qg0g0AAhKIAAsNIYDAAIAAMNQAABKg0A0Qg0A0hJAAg");
	this.shape_3.setTransform(77.025,48.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nextRace, new cjs.Rectangle(-1.5,-0.5,157.1,98.9), null);


(lib.farmrc69 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.tongue = new lib.farmrc68();
	this.tongue.name = "tongue";
	this.tongue.setTransform(14.2,6.8,1,1,0,0,0,14.2,6.8);

	this.timeline.addTween(cjs.Tween.get(this.tongue).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc69, new cjs.Rectangle(0,0,30.1,33.5), null);


(lib.farmrc67 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_less_115 = new lib.Symbol26();
	this.main_less_115.name = "main_less_115";
	this.main_less_115.setTransform(23.9,27.2,1,1,0,0,0,23.9,27.2);

	this.timeline.addTween(cjs.Tween.get(this.main_less_115).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc67, new cjs.Rectangle(0,0,47.8,54.3), null);


(lib.farmrc66 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_110 = new lib.Symbol71();
	this.main_more_110.name = "main_more_110";
	this.main_more_110.setTransform(9.5,95.2,1,1,0,0,0,11.8,11.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_110).wait(1));

	// Layer_1
	this.main_more_70 = new lib.Symbol70();
	this.main_more_70.name = "main_more_70";
	this.main_more_70.setTransform(9.5,44.3,1,1,0,0,0,9.5,44.3);

	this.timeline.addTween(cjs.Tween.get(this.main_more_70).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc66, new cjs.Rectangle(-2.3,0,23.6,106.6), null);


(lib.farmrc65 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_150 = new lib.Symbol73();
	this.main_more_150.name = "main_more_150";
	this.main_more_150.setTransform(11.8,95.2,1,1,0,0,0,11.8,11.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_150).wait(1));

	// Layer_2
	this.main_more_90 = new lib.Symbol72();
	this.main_more_90.name = "main_more_90";
	this.main_more_90.setTransform(11.8,44.3,1,1,0,0,0,9.5,44.3);

	this.timeline.addTween(cjs.Tween.get(this.main_more_90).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc65, new cjs.Rectangle(0,0,23.6,106.6), null);


(lib.farmrc63 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Symbol103();
	this.instance.setTransform(11.9,18.25,1,1,0,0,0,13,16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.main_more_30 = new lib.Symbol76();
	this.main_more_30.name = "main_more_30";
	this.main_more_30.setTransform(14.4,22.2,1,1,0,0,0,9.6,14.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_30).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc63, new cjs.Rectangle(-1.1,1.9,26,34.9), null);


(lib.farmrc62 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.collar = new lib.Symbol119();
	this.collar.name = "collar";
	this.collar.setTransform(236.35,93.85,1,1,0,0,0,41.1,45.5);

	this.timeline.addTween(cjs.Tween.get(this.collar).wait(1));

	// Layer_1
	this.main_less_115 = new lib.Symbol25();
	this.main_less_115.name = "main_less_115";
	this.main_less_115.setTransform(131.9,102.8,1,1,0,0,0,131.9,102.8);

	this.timeline.addTween(cjs.Tween.get(this.main_less_115).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc62, new cjs.Rectangle(0,0,277.6,205.7), null);


(lib.farmrc58 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_20 = new lib.Symbol59();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(20.4,32.1,1,1,0,0,0,20.4,32.1);

	this.timeline.addTween(cjs.Tween.get(this.main_more_20).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc58, new cjs.Rectangle(-2,-2,44.8,68.4), null);


(lib.farmrc55 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC8474").s().p("AgKAxIgGgPIgHgTQgMgrAAgSQABgDADAAQAOgEAPBJIACAVIAAAKIgIACIgCgEgAAbAcIgFgMIgFgQQgKgiAAgQIADgCQAMgDAMA8IACASIAAAGIgHACIgCgDg");
	this.shape.setTransform(26.0993,20.668);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A3695C").s().p("AgBAvIgCgVQgPhJgOAEQgDABgBACQAAgMAGgBQAOgEAOBJIADAVIAAAPIAAAEIgBABIgBgKgAAjAdIgDgSQgMg8gMADIgDACQAAgLAGgBQALgDAMA8IADASIAAAMIAAAEIgCAAIAAgGg");
	this.shape_1.setTransform(26.2,20.0555);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFB6A0").s().p("AgVB7QgihrgEhRQgDhSAdgIQAegJAmBJQAOAaALAdIgPgeQgnhJgdAJQgdAIADBSQAEBRAiBrIADAJQgIgRgFgRg");
	this.shape_2.setTransform(25.3335,17.2304,0.7521,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_5
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FCA491").s().p("AgYBlQgIgRgFgRQgihqgEhSQgDhSAdgIQAegJAmBJQAPAaAKAdQATAzAHA7QAMBegNBZIgbAMQgrg8gXg0g");
	this.shape_3.setTransform(26.4039,21.3049);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_4
	this.main_more_80 = new lib.Symbol69();
	this.main_more_80.name = "main_more_80";
	this.main_more_80.setTransform(22.7,29.65,1,1,0,0,0,8.3,16.9);

	this.timeline.addTween(cjs.Tween.get(this.main_more_80).wait(1));

	// Layer_3
	this.main_less_50 = new lib.Symbol68();
	this.main_less_50.name = "main_less_50";
	this.main_less_50.setTransform(16.1,17.2,1,1,0,0,0,13.1,10.5);

	this.timeline.addTween(cjs.Tween.get(this.main_less_50).wait(1));

	// Layer_2
	this.main_more_5 = new lib.Symbol67();
	this.main_more_5.name = "main_more_5";
	this.main_more_5.setTransform(15.6,23.4,1,1,0,0,0,15.6,23.2);

	this.timeline.addTween(cjs.Tween.get(this.main_more_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc55, new cjs.Rectangle(0,0,34,46.6), null);


(lib.farmrc54 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_100 = new lib.Symbol47();
	this.main_more_100.name = "main_more_100";
	this.main_more_100.setTransform(18.05,58.85,1,1,0,0,0,10.8,7.8);

	this.timeline.addTween(cjs.Tween.get(this.main_more_100).wait(1));

	// Layer_1
	this.main = new lib.Symbol66();
	this.main.name = "main";
	this.main.setTransform(18.7,30.6,1,1,0,0,0,18.7,30.6);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc54, new cjs.Rectangle(0,0,37.5,66.6), null);


(lib.farmrc53 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_100 = new lib.Symbol46();
	this.main_more_100.name = "main_more_100";
	this.main_more_100.setTransform(18.05,58.85,1,1,0,0,0,10.8,7.8);

	this.timeline.addTween(cjs.Tween.get(this.main_more_100).wait(1));

	// Layer_2
	this.main_more_40 = new lib.Symbol45();
	this.main_more_40.name = "main_more_40";
	this.main_more_40.setTransform(18.7,30.6,1,1,0,0,0,18.7,30.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_40).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc53, new cjs.Rectangle(0,0,37.5,66.6), null);


(lib.farmrc50 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_20 = new lib.Symbol60();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(13.6,36,1,1,0,0,0,13.6,35.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_20).wait(1));

	// Layer_1
	this.main_more_50 = new lib.Symbol61();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(28.5,34.9,1,1,0,0,0,7,34.9);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc50, new cjs.Rectangle(0,0,35.6,71.7), null);


(lib.farmrc49 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.collar = new lib.Symbol120();
	this.collar.name = "collar";
	this.collar.setTransform(188.6,86.5,1,1,0,0,0,63.3,71);

	this.timeline.addTween(cjs.Tween.get(this.collar).wait(1));

	// Layer_3
	this.main_more_50 = new lib.Symbol57();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(136.25,162.45,1,1,0,0,0,120.2,24.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	// Layer_2
	this.main_less_60 = new lib.Symbol58();
	this.main_less_60.name = "main_less_60";
	this.main_less_60.setTransform(53,92.05,1,1,0,0,0,17,17);

	this.timeline.addTween(cjs.Tween.get(this.main_less_60).wait(1));

	// Layer_1
	this.main = new lib.Symbol56();
	this.main.name = "main";
	this.main.setTransform(138.2,88.4,1,1,0,0,0,138.2,88.4);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc49, new cjs.Rectangle(0,0,276.5,187.1), null);


(lib.farmrc47 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_80 = new lib.Symbol17();
	this.main_more_80.name = "main_more_80";
	this.main_more_80.setTransform(27.3,12.8,1,1,0,0,0,27.3,12.8);

	this.timeline.addTween(cjs.Tween.get(this.main_more_80).wait(1));

	// Layer_1
	this.main_less_120 = new lib.Symbol16();
	this.main_less_120.name = "main_less_120";
	this.main_less_120.setTransform(24.8,15.05,1,1,0,0,0,24,12.7);

	this.timeline.addTween(cjs.Tween.get(this.main_less_120).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc47, new cjs.Rectangle(0,0,54.7,27.8), null);


(lib.farmrc46 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main = new lib.Symbol20();
	this.main.name = "main";
	this.main.setTransform(17.6,29,1,1,0,0,0,17.6,29);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc46, new cjs.Rectangle(0,0,35.2,58.1), null);


(lib.farmrc45 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_50 = new lib.Symbol9();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(16.6,29,1,1,0,0,0,16.6,29);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc45, new cjs.Rectangle(0,0,33.1,58.1), null);


(lib.farmrc44 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main = new lib.Symbol18();
	this.main.name = "main";
	this.main.setTransform(27.4,51.5,1,1,0,0,0,27.4,51.5);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc44, new cjs.Rectangle(0,0,54.8,103), null);


(lib.farmrc43 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_40 = new lib.Symbol19();
	this.main_more_40.name = "main_more_40";
	this.main_more_40.setTransform(26.6,76.3,1,1,0,0,0,27.4,51.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_40).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc43, new cjs.Rectangle(-0.8,24.8,54.8,103), null);


(lib.farmrc42 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main = new lib.Symbol65();
	this.main.name = "main";
	this.main.setTransform(13.45,26.7,1,1,0,0,0,15.8,26.7);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3C4A43").s().p("AhPAkQgLgMAAgqIAAgZICzgIIACAzQgCAbgTAMQgUANgzAAQg+AAgQgQg");
	this.shape.setTransform(10.5,52.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc42, new cjs.Rectangle(-2.3,0,31.6,58), null);


(lib.farmrc41 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_50 = new lib.Symbol8();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(11.9,27.1,1,1,0,0,0,15.8,27.1);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3C4A43").s().p("AhPArQgLgMAAgqIABgvICxAAIAAADIADA9QgDAcgSAMQgVANgyABQg+AAgQgRg");
	this.shape.setTransform(9.1,52);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc41, new cjs.Rectangle(-3.9,0,31.799999999999997,58), null);


(lib.farmrc40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.main = new lib.Symbol3();
	this.main.name = "main";
	this.main.setTransform(16.1,29.9,1,1,0,0,0,16.1,29.9);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3C4A43").s().p("AhOBEQgVgOgDgfQAAgJADg9IABgbIDIgIIABBVQAAAvgMAOQgTAShGABQg5AAgXgPg");
	this.shape.setTransform(21.3469,57.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc40, new cjs.Rectangle(0,0,32.2,65.8), null);


(lib.farmrc39 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_40 = new lib.Symbol6();
	this.main_more_40.name = "main_more_40";
	this.main_more_40.setTransform(16.1,29.9,1,1,0,0,0,16.1,29.9);

	this.timeline.addTween(cjs.Tween.get(this.main_more_40).wait(1));

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3C4A43").s().p("AhOA0QgVgOgDgfQAAgIADg+IAAgBIDJgBIABA1QAAAugMAOQgTAShGABQg5AAgXgPg");
	this.shape.setTransform(21.3469,59.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc39, new cjs.Rectangle(0,0,32.2,65.8), null);


(lib.farmrc38 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Symbol108();
	this.instance.setTransform(67.45,31.8,1,1,0,0,0,49.6,31.8);

	this.instance_1 = new lib.Symbol107();
	this.instance_1.setTransform(120.45,75.95,1,1,0,0,0,19.8,17.3);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#898782").s().p("AgRBBQAAgCgBgEIgCgWQgBgOACgPQAEg6AMgVQADAAAEACQAdAKgUBgQgGAOgCAMIgFAJg");
	this.shape.setTransform(163.3233,141.6116,0.9997,0.9997,-7.4417);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#ADAAA4").s().p("AgOBMIAFgIQACgNAGgNQAThggcgLQgEgCgEABQAJgPALAFQAcALgUBgQgGAOgCAMIgJARIgDAFg");
	this.shape_1.setTransform(164.7386,141,0.9997,0.9997,-7.4417);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#ADAAA4").s().p("AAPBdQACgIABgIIADggQgEh3gjgEQgGgBgFACQAHgQAOABQAjAFADB2IgCAhQgCAMgEAKIgCAHg");
	this.shape_2.setTransform(152.7592,144.2503,0.9997,0.9997,-7.4417);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#898782").s().p("AgCBSIgDgHIgHgZQgGgQgCgSQgLhIAJgbQAFgDAGABQAiAEAEB3IgDAhQAAAIgCAHg");
	this.shape_3.setTransform(152.2236,144.9927,0.9997,0.9997,-7.4417);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2,1,1).p("ADCA4QghhAhMA0QhNA0hUgCQhWgDgfi4");
	this.shape_4.setTransform(112.0443,146.4465,1.1793,1.1793,14.5332);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2,1,1).p("AgGATQgKggAZgF");
	this.shape_5.setTransform(94.55,132.5,1.382,1.382,45.5041,0,0,3.2,0);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FCA491").s().p("AhLBMQgfggAAgsQAAgrAfggQAggfArAAQAsAAAfAfQAgAgAAArQAAAsggAgQgfAfgsAAQgrAAgggfg");
	this.shape_6.setTransform(88.8,129.45,1.1793,1.1793,14.5332,0,0,1.9,1.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_7
	this.main_more_15 = new lib.Symbol15();
	this.main_more_15.name = "main_more_15";
	this.main_more_15.setTransform(117.4,75.95,1,1,0,0,0,21.9,20.2);

	this.timeline.addTween(cjs.Tween.get(this.main_more_15).wait(1));

	// Layer_4
	this.instance_2 = new lib.Symbol109();
	this.instance_2.setTransform(87.95,59.5,1,1,0,0,0,77,13.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#E8B3A6").s().p("AgiAnQg7gLgpgWQAegSAmgOQBSgdBHANQAdAGATAMQgsAshHAbQgbgDgbgFg");
	this.shape_7.setTransform(111.675,64.7738);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.instance_2}]}).wait(1));

	// Layer_5
	this.main_more_2 = new lib.Symbol13();
	this.main_more_2.name = "main_more_2";
	this.main_more_2.setTransform(136.8,50.95,1,1,0,0,0,38.8,16.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_2).wait(1));

	// Layer_3
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E8B3A6").s().p("AiEAUQAPgSAZgOQA/gkBWAAQApAAAiAIQgfAig0AdQgYAPgZALQhLgBg5gcg");
	this.shape_8.setTransform(65.9,63.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_8).wait(1));

	// Layer_6
	this.main_more_2_1 = new lib.Symbol14();
	this.main_more_2_1.name = "main_more_2_1";
	this.main_more_2_1.setTransform(39.6,63.15,1,1,0,0,0,39.6,18.3);

	this.timeline.addTween(cjs.Tween.get(this.main_more_2_1).wait(1));

	// Layer_2
	this.main_more_2_2 = new lib.Symbol12();
	this.main_more_2_2.name = "main_more_2_2";
	this.main_more_2_2.setTransform(111.25,114.4,1,1,0,0,0,69.9,71);

	this.timeline.addTween(cjs.Tween.get(this.main_more_2_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc38, new cjs.Rectangle(0,0,181.1,185.5), null);


(lib.farmrc37 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EAC941").s().p("AgBAMIgYABQAFgKAEgOIAPgBIAQABQAGAPAFAJIgbgBg");
	this.shape.setTransform(191.3625,89.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFDB47").s().p("AgaALQgLgLALgSIABgDIAYgBIAbABIAEAFQAHAKgJAOQgKAPgQAAQgQAAgMgMg");
	this.shape_1.setTransform(191.3466,92.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFA71E").s().p("AgVAbIAJg4IAiACIAAA5QgWgBgVgCg");
	this.shape_2.setTransform(187.4375,95.55);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#ED8D00").s().p("AgRAWIAHgrIAcgBIgBAtIgigBg");
	this.shape_3.setTransform(187.925,90.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D17D00").s().p("AgTAXIAAgtIAVgBIAlABQAdACAZAFQATADARAFIAVAHIgYAIIgRAFIgFABQgYAFgcADIgXABIgeABIgSgBgAiAAIIgRgFIgEgCIAYgIIAYgGQAZgFAdgDIgHArQgpgEghgKg");
	this.shape_4.setTransform(191.65,90.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AgVApIABg5IASAAIAdAAIAYgCQAbgCAZgFIAEgBIARgFIAZgJQALAEALAGQAJAIAAAMQAAACgFALIgMAHQgNAJgXAHQg1APhKAAIgVAAgAh/AaQgXgIgNgHIgLgIIgFgNQAAgMAKgIIADgBIAPgIIAFADIARAFQAgAKAqADIgKA4QgigEgcgIg");
	this.shape_5.setTransform(191.8,94.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFDB47").s().p("ACxAZQAAgMgIgIQgLgFgMgEIgWgIQgQgEgTgEQgZgEgdgCIglgBIgVAAIgcACQgdACgZAGIgYAFIgZAJIgPAHIgDABQgKAIAAAMIAFAOQgLgJAAgNIABgHQACgJAHgFQALgHAMgEIARgHIAFgBIAGgCQAjgJArgDIAagBIAXgBIAgABQAbACAXADQAYADAUAGIAFABIATAGQAOAFAOAHQAIAGADAMQACANgTANQAFgMAAgCg");
	this.shape_6.setTransform(192.0598,90.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AiUByQAMgUAOgcQANgeAPgmQAmhkAqgPQAWAgAKBTQAGA3ALAuIghgBIgWAAIgaACQgrADgiAJIgHACIgEABIgSAGIAEgHgACHByIgGgBQgUgGgYgDIgIgRQgTgugRg4QgXhLgYgdIADgBQAwgFAnBrQAQAvAUAmQAQAdARAYIgSgGg");
	this.shape_7.setTransform(191.75,77.0866);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFD738").s().p("AAABrQgKgugGg4QgKhSgXggIAHgCQAaAdAWBLQARA4ATAuIAIARQgYgEgagBg");
	this.shape_8.setTransform(195.2875,76.2625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.collar = new lib.Symbol118();
	this.collar.name = "collar";
	this.collar.setTransform(168.65,53.65,1,1,0,0,0,29.5,22);

	this.timeline.addTween(cjs.Tween.get(this.collar).wait(1));

	// Layer_4
	this.main = new lib.Symbol62();
	this.main.name = "main";
	this.main.setTransform(103.3,75.2,1,1,0,0,0,103.3,75.2);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc37, new cjs.Rectangle(0,0,211,150.3), null);


(lib.farmrc33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_30 = new lib.Symbol32();
	this.main_more_30.name = "main_more_30";
	this.main_more_30.setTransform(19.2,38.2,1,1,0,0,0,19.2,38.2);

	this.timeline.addTween(cjs.Tween.get(this.main_more_30).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc33, new cjs.Rectangle(0,0,38.5,76.5), null);


(lib.farmrc32 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9B6029").s().p("AgXgiQAkAWALAhIgJAIIgIAFQgEgZgagrg");
	this.shape.setTransform(41.2125,75.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.main_less_10 = new lib.Symbol24();
	this.main_less_10.name = "main_less_10";
	this.main_less_10.setTransform(22.6,40.6,1,1,0,0,0,22.6,40.6);

	this.timeline.addTween(cjs.Tween.get(this.main_less_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc32, new cjs.Rectangle(0,0,45.2,81.4), null);


(lib.farmrc31 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7A542A").s().p("AAHAhQgFgZgZgoQAjAUAMAgQgHAHgKAGg");
	this.shape.setTransform(43.025,74.2625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.main_more_20 = new lib.Symbol27();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(23.4,40.4,1,1,0,0,0,23.4,40.4);

	this.timeline.addTween(cjs.Tween.get(this.main_more_20).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc31, new cjs.Rectangle(0,0,46.8,80.7), null);


(lib.farmrc30 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_20 = new lib.Symbol23();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(28.65,16.35,1,1,0,0,0,7.6,8);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#8C5827").s().p("AgYgnQAoAYAJAnQgHAJgMAHQADgaghg1g");
	this.shape.setTransform(33.1625,80.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.main_more_20}]}).wait(1));

	// Layer_2
	this.main_less_10 = new lib.Symbol22();
	this.main_less_10.name = "main_less_10";
	this.main_less_10.setTransform(22.9,43.8,1,1,0,0,0,22.9,43.8);

	this.timeline.addTween(cjs.Tween.get(this.main_less_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc30, new cjs.Rectangle(0,0,46,87.7), null);


(lib.farmrc29 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_20 = new lib.Symbol21();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(22.9,43.8,1,1,0,0,0,22.9,43.8);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#704D26").s().p("AAGAoQADgaghg2QAoAYAJAnIAAACQgHAIgNAIIABgBg");
	this.shape.setTransform(33.175,80.3875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.main_more_20}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc29, new cjs.Rectangle(0,0,46,87.7), null);


(lib.farmrc28 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.Symbol110();
	this.instance.setTransform(92.35,71.3,1,1,0,0,0,18.5,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// face
	this.instance_1 = new lib.Symbol117();
	this.instance_1.setTransform(137.85,115.4,1,1,0,0,0,19.9,14.4);

	this.instance_2 = new lib.Symbol41();
	this.instance_2.setTransform(87.4,74.6,1,1,0,0,0,22.6,26.1);

	this.instance_3 = new lib.farmrc57();
	this.instance_3.setTransform(92.75,127,1.1456,1.1456,0,0,0,27.9,15.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// tongueMoving
	this.tongueMoving = new lib.farmrc69();
	this.tongueMoving.name = "tongueMoving";
	this.tongueMoving.setTransform(97.25,154.25,1,1,0,0,0,15,16.8);

	this.timeline.addTween(cjs.Tween.get(this.tongueMoving).wait(1));

	// ear_right
	this.instance_4 = new lib.Symbol36();
	this.instance_4.setTransform(31.6,44,1,1,0,0,0,31.6,28.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// head
	this.instance_5 = new lib.Symbol43();
	this.instance_5.setTransform(96.4,96.05,1,1,0,0,0,57.1,65.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// ear_left
	this.instance_6 = new lib.Symbol39();
	this.instance_6.setTransform(105.75,22.2,1,1,0,0,0,27.9,22.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc28, new cjs.Rectangle(0,0,157.9,171), null);


(lib.farmrc27 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.collar = new lib.Symbol31();
	this.collar.name = "collar";
	this.collar.setTransform(146.65,64.4,1,1,0,0,0,23.3,23.1);

	this.timeline.addTween(cjs.Tween.get(this.collar).wait(1));

	// Layer_2
	this.main_more_30 = new lib.Symbol28();
	this.main_more_30.name = "main_more_30";
	this.main_more_30.setTransform(75.05,77.2,1,1,0,0,0,27.2,17.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_30).wait(1));

	// Layer_1
	this.main_less_10 = new lib.Symbol29();
	this.main_less_10.name = "main_less_10";
	this.main_less_10.setTransform(86.6,73,1,1,0,0,0,86.6,73);

	this.timeline.addTween(cjs.Tween.get(this.main_less_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc27, new cjs.Rectangle(0,0,173.2,146.1), null);


(lib.farmrc25 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_110 = new lib.Symbol94();
	this.main_more_110.name = "main_more_110";
	this.main_more_110.setTransform(26.7,27.1,1,1,0,0,0,26.7,20.2);

	this.timeline.addTween(cjs.Tween.get(this.main_more_110).wait(1));

	// Layer_3
	this.main_more_4 = new lib.Symbol93();
	this.main_more_4.name = "main_more_4";
	this.main_more_4.setTransform(74.7,21.4,1,1,0,0,0,52.9,21.4);

	this.timeline.addTween(cjs.Tween.get(this.main_more_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc25, new cjs.Rectangle(0,0,127.6,47.3), null);


(lib.farmrc24 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main = new lib.Symbol77();
	this.main.name = "main";
	this.main.setTransform(22.4,39.4,1,1,0,0,0,22.4,39.4);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc24, new cjs.Rectangle(0,0,44.9,78.8), null);


(lib.farmrc23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_10 = new lib.Symbol87();
	this.main_more_10.name = "main_more_10";
	this.main_more_10.setTransform(22.4,39.4,1,1,0,0,0,22.4,39.4);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc23, new cjs.Rectangle(0,0,44.9,78.8), null);


(lib.farmrc22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main = new lib.Symbol82();
	this.main.name = "main";
	this.main.setTransform(37.3,49.8,1,1,0,0,0,37.3,49.8);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc22, new cjs.Rectangle(0,0,74.6,99.5), null);


(lib.farmrc21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main_more_10 = new lib.Symbol96();
	this.main_more_10.name = "main_more_10";
	this.main_more_10.setTransform(37.3,49.8,1,1,0,0,0,37.3,49.8);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc21, new cjs.Rectangle(0,0,74.6,99.5), null);


(lib.farmrc20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_120 = new lib.Symbol78();
	this.main_more_120.name = "main_more_120";
	this.main_more_120.setTransform(12.7,70.5,1,1,0,0,0,12.7,10.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_120).wait(1));

	// Layer_1
	this.main = new lib.Symbol79();
	this.main.name = "main";
	this.main.setTransform(19.65,29.9,1,1,0,0,0,19.4,29.9);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc20, new cjs.Rectangle(0,0,39.1,81.2), null);


(lib.farmrc19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_120 = new lib.Symbol85();
	this.main_more_120.name = "main_more_120";
	this.main_more_120.setTransform(12.7,70.5,1,1,0,0,0,12.7,10.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_120).wait(1));

	// Layer_1
	this.main_more_10 = new lib.Symbol86();
	this.main_more_10.name = "main_more_10";
	this.main_more_10.setTransform(19.65,29.9,1,1,0,0,0,19.4,29.9);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc19, new cjs.Rectangle(0,0,39.1,81.2), null);


(lib.farmrc18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_120 = new lib.Symbol80();
	this.main_more_120.name = "main_more_120";
	this.main_more_120.setTransform(26.35,70.5,1,1,0,0,0,12.7,10.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_120).wait(1));

	// Layer_1
	this.main = new lib.Symbol81();
	this.main.name = "main";
	this.main.setTransform(19.4,29.9,1,1,0,0,0,19.4,29.9);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc18, new cjs.Rectangle(0,0,39.1,81.2), null);


(lib.farmrc17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_120 = new lib.Symbol83();
	this.main_more_120.name = "main_more_120";
	this.main_more_120.setTransform(26.35,70.5,1,1,0,0,0,12.7,10.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_120).wait(1));

	// Layer_1
	this.main_more_10 = new lib.Symbol84();
	this.main_more_10.name = "main_more_10";
	this.main_more_10.setTransform(19.4,29.9,1,1,0,0,0,19.4,29.9);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc17, new cjs.Rectangle(0,0,39.1,81.2), null);


(lib.farmrc16 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_90 = new lib.Symbol99();
	this.main_more_90.name = "main_more_90";
	this.main_more_90.setTransform(24.4,47.25,1,1,0,0,0,24.4,24.4);

	this.timeline.addTween(cjs.Tween.get(this.main_more_90).wait(1));

	// farmrc15
	this.instance = new lib.farmrc15();
	this.instance.setTransform(91.55,71.25,1.0736,1.0736,5.5519,0,0,10.7,14.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// farmrc15
	this.instance_1 = new lib.farmrc15();
	this.instance_1.setTransform(107.65,66.7,0.9841,0.9841,5.5147,0,0,10.8,14.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer_3
	this.instance_2 = new lib.Symbol114();
	this.instance_2.setTransform(112.7,159.65,1,1,0,0,0,31.8,34.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer_5
	this.instance_3 = new lib.Symbol115();
	this.instance_3.setTransform(139.05,118.2,1,1,0,0,0,79.9,63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Layer_9
	this.main = new lib.Symbol95();
	this.main.name = "main";
	this.main.setTransform(115.8,108.85,1,1,0,0,0,102.1,69.2);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	// Layer_10
	this.main_more_90_1 = new lib.Symbol100();
	this.main_more_90_1.name = "main_more_90_1";
	this.main_more_90_1.setTransform(94.4,30.7,1,1,0,0,0,18.2,30.7);

	this.timeline.addTween(cjs.Tween.get(this.main_more_90_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc16, new cjs.Rectangle(0,0,219,194.6), null);


(lib.farmrc14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main = new lib.Symbol97();
	this.main.name = "main";
	this.main.setTransform(31.4,11.1,1,1,0,0,0,30.7,11.1);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	// Layer_3
	this.main_more_20 = new lib.Symbol98();
	this.main_more_20.name = "main_more_20";
	this.main_more_20.setTransform(50.55,12.95,1,1,0,0,0,17.9,11.8);

	this.timeline.addTween(cjs.Tween.get(this.main_more_20).wait(1));

	// Layer_1
	this.instance = new lib.Symbol116();
	this.instance.setTransform(24.6,18.3,1,1,0,0,0,24.6,13.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EAB6A9").s().p("AAqA+IgTgBQhKgFg0gVQgzgVABgYQACgZA1gPQAogLA1gBIAjABIARACIARAMQAiAXAeAcQANANANAOQguARgwAOIgSAAg");
	this.shape.setTransform(43.224,21.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc14, new cjs.Rectangle(0,0,68.5,31.5), null);


(lib.farmrc13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_8
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EAC941").s().p("AgBAMIgYABQAFgKAEgOIAPgBIAQABQAFAPAGAJIgbgBg");
	this.shape.setTransform(263.3875,113.2964,1,1,-6.4582);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFDB47").s().p("AgaALQgLgLALgSIACgDIAXgBIAbABIAEAFQAHAKgJAOQgKAPgQAAQgQAAgMgMg");
	this.shape_1.setTransform(263.7528,116.7772,1,1,-6.4582);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFA71E").s().p("AgVAaIAJg3IAiACIAAA5QgWgBgVgDg");
	this.shape_2.setTransform(260.2668,119.8598,1,1,-6.4582);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#ED8D00").s().p("AgRAWIAHgrIAcgBIgBAtIgigBg");
	this.shape_3.setTransform(260.1624,114.7142,1,1,-6.4582);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D17D00").s().p("AgTAYIAAguIAVgBIAlABQAdACAZAFQATADARAFIAVAHIgYAIIgRAFIgFABQgYAFgcADIgXABIgeABIgSAAgAiAAIIgRgFIgEgCIAYgIIAYgGQAagFAcgDIgHArQgpgEghgKg");
	this.shape_4.setTransform(263.8607,114.2704,1,1,-6.4582);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AgUApIAAg5IASAAIAdAAIAYgBQAcgDAYgFIAEgBIARgFIAZgJQALAEALAGQAJAIAAAMQAAACgFALIgMAHQgNAJgXAHQg1APhKAAIgUAAgAh/AaQgXgIgNgHIgLgIIgFgNQAAgMAKgIIADgBIAPgIIAFADIARAFQAgAJAqAFIgKA3QgigFgcgHg");
	this.shape_5.setTransform(264.4625,118.2528,1,1,-6.4582);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFDB47").s().p("ACxAZQAAgMgIgIQgLgFgMgEIgWgIQgRgEgSgDQgZgFgdgCIglgBIgVABIgcABQgdADgZAFIgYAFIgZAJIgPAHIgDABQgKAIAAAMIAFAOQgLgJAAgNIABgHQABgJAIgFQALgHAMgEIARgHIAFgBIAGgCQAjgJArgCIAagCIAXgBIAgACQAbAAAXAEQAYADAUAGIAFABIATAGQAOAFAOAHQAIAGADAMQACANgTANQAFgMAAgCg");
	this.shape_6.setTransform(264.3157,114.6466,1,1,-6.4582);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AiUByQAMgTAOgdQANgeAPgmQAnhkApgPQAWAgAKBTQAGA3AMAuIgigBIgWABIgaABQgrADgiAJIgHACIgEABIgSAGIAEgHgACHByIgGgBQgUgGgYgDIgIgRQgTgugRg4QgXhLgYgdIADgBQAwgFAnBrQAQAvAUAmQAQAdARAYIgSgGg");
	this.shape_7.setTransform(262.4599,101.006,1,1,-6.4582);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFD738").s().p("AAABrQgKgugHg4QgKhSgWggIAHgCQAaAdAWBLQARA4ATAuIAIARQgYgEgagBg");
	this.shape_8.setTransform(265.8959,99.8003,1,1,-6.4582);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_7
	this.collar = new lib.Symbol5();
	this.collar.name = "collar";
	this.collar.setTransform(217.8,60.55,1,1,0,0,0,49.7,35.1);

	this.timeline.addTween(cjs.Tween.get(this.collar).wait(1));

	// Layer_2
	this.main_more_110 = new lib.Symbol92();
	this.main_more_110.name = "main_more_110";
	this.main_more_110.setTransform(169.95,71.3,1,1,0,0,0,18.5,17.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_110).wait(1));

	// Layer_3
	this.main_more_110_1 = new lib.Symbol91();
	this.main_more_110_1.name = "main_more_110_1";
	this.main_more_110_1.setTransform(114.95,137.8,1,1,0,0,0,23.5,22);

	this.timeline.addTween(cjs.Tween.get(this.main_more_110_1).wait(1));

	// Layer_4
	this.main_more_110_2 = new lib.Symbol90();
	this.main_more_110_2.name = "main_more_110_2";
	this.main_more_110_2.setTransform(41.95,98.3,1,1,0,0,0,17.5,18.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_110_2).wait(1));

	// Layer_6
	this.main_more_10 = new lib.Symbol88();
	this.main_more_10.name = "main_more_10";
	this.main_more_10.setTransform(225.6,27.8,1,1,0,0,0,37.1,27.8);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10).wait(1));

	// Layer_5
	this.main = new lib.Symbol89();
	this.main.name = "main";
	this.main.setTransform(131.8,113,1,1,0,0,0,131.8,84.4);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc13, new cjs.Rectangle(0,0,283.3,197.3), null);


(lib.farmrc11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_less_20 = new lib.Symbol52();
	this.main_less_20.name = "main_less_20";
	this.main_less_20.setTransform(35.3,19.85,1,1,0,0,0,44.2,24.9);

	this.timeline.addTween(cjs.Tween.get(this.main_less_20).wait(1));

	// Layer_3
	this.main_less_80 = new lib.Symbol53();
	this.main_less_80.name = "main_less_80";
	this.main_less_80.setTransform(35.9,32.6,1,1,0,0,0,43.8,14.8);

	this.timeline.addTween(cjs.Tween.get(this.main_less_80).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc11, new cjs.Rectangle(-8.9,-5,88.5,52.6), null);


(lib.farmrc10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main = new lib.Symbol54();
	this.main.name = "main";
	this.main.setTransform(52,23.1,1,1,0,0,0,18.8,23.1);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F9B503").s().p("AhDA0QgCgCALgHQALgIAQgKIAGgDIgFACQgSAEgNACQgNACgBgDQAAgCAMgGIAcgLIAHgCIgHAAQgTAAgNgCQgOgBAAgDQABgCAMgBQANgDATAAIAcABIgMguQAGABAHgCIAGgCIANA0IAZgGIAfgHQANgBABACQAAADgMAFQgMAEgSAFQgRAEgMACIgKAJIgaARIgdANQgIADgDAAIgCgBg");
	this.shape.setTransform(51.35,51.65,2.4299,2.4299,0,-14.9818,165.0182,-0.2,-0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc10, new cjs.Rectangle(31.5,0,39.7,62.4), null);


(lib.farmrc9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.main_more_50 = new lib.Symbol55();
	this.main_more_50.name = "main_more_50";
	this.main_more_50.setTransform(20.5,23.1,1,1,0,0,0,18.8,23.1);

	this.timeline.addTween(cjs.Tween.get(this.main_more_50).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CE9602").s().p("ACiBqQghgEgsgJQgrgLgegLQgXgLgFgFQgeAEgqAAQgtABgfgGQghgDAAgHQgBgGAhgFQAggDAtgBIA+ACIgBiFIARACQAPgBAOgFIABByQAbgIAmgKQAtgMAggDQAegCADAFQACAGgfAMQgdAMgtAKIgRAFIARAAIBKAKQAgAEAAAHQAAAGgfAEQggAEgtABIgOAAQAJADAHAAQAtAMAeAMQAeALgCAGQgCAEgRAAIgOgBg");
	this.shape.setTransform(20,53.25,1,1,0,0,0,0.2,1.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc9, new cjs.Rectangle(0,0,39.7,62.4), null);


(lib.farmrc8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_5
	this.collar = new lib.Symbol121();
	this.collar.name = "collar";
	this.collar.setTransform(34.8,71.85,1,1,0,0,0,22.4,4.9);

	this.timeline.addTween(cjs.Tween.get(this.collar).wait(1));

	// Layer_3
	this.instance = new lib.Symbol50();
	this.instance.setTransform(41.35,28.4,1,1,0,0,0,25.8,28);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_4
	this.instance_1 = new lib.Symbol111();
	this.instance_1.setTransform(57.85,26.45,1,1,0,0,0,5,7.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer_1
	this.main_more_24 = new lib.Symbol112();
	this.main_more_24.name = "main_more_24";
	this.main_more_24.setTransform(56.35,26.45,1,1,0,0,0,6,8.8);

	this.main_less_50 = new lib.Symbol49();
	this.main_less_50.name = "main_less_50";
	this.main_less_50.setTransform(34.3,96.3,1,1,0,0,0,34.3,16.6);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AhDA6QAHgTgQgvQgPgwAhACQAhACBrgFQgrAmg3AHIgMAEQAfAaBCgKQg9AyhAAAIgLAAg");
	this.shape.setTransform(68.7,31.85,1,1,0,180,0,0,-0.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.main_less_50},{t:this.main_more_24}]}).wait(1));

	// Layer_2
	this.main_less_10 = new lib.Symbol48();
	this.main_less_10.name = "main_less_10";
	this.main_less_10.setTransform(34.9,58.3,1,1,0,0,0,29.2,44.6);

	this.timeline.addTween(cjs.Tween.get(this.main_less_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc8, new cjs.Rectangle(0,0.4,76.9,112.6), null);


(lib.farmrc7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.main = new lib.Symbol51();
	this.main.name = "main";
	this.main.setTransform(75.6,61.65,1,1,0,0,0,75.6,61.6);

	this.timeline.addTween(cjs.Tween.get(this.main).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc7, new cjs.Rectangle(0,0.1,151.2,123.30000000000001), null);


(lib.farmbgi1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// details
	this.instance = new lib.farmbgi4();
	this.instance.setTransform(527.7,265.1,0.6333,0.6333,0,0,0,24.2,24.9);

	this.instance_1 = new lib.farmbgi5();
	this.instance_1.setTransform(858.7,265.5,0.7621,0.7621,0,0,0,22.2,19.8);

	this.instance_2 = new lib.farmbgi5();
	this.instance_2.setTransform(821.65,265.5,0.7621,0.7621,0,0,0,22.2,19.8);

	this.instance_3 = new lib.farmbgi5();
	this.instance_3.setTransform(781.3,264.45,0.7621,0.7621,0,0,0,22.2,19.8);

	this.instance_4 = new lib.farmbgi4();
	this.instance_4.setTransform(632.45,263.8,0.6333,0.6333,0,0,0,24.2,24.9);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AifBuIAAjbIE/AAIAADbgAhxA8IDjAAIAAh2IjjAAg");
	this.shape.setTransform(577.6805,231.7076,0.4698,0.4698);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EABB00").s().p("AKeFjIiSmVIncijIg5gMIAAgCIoDCxIiSGVIiFAAIC0nzIJkjSIAAACIBEANII3DDIC0Hzg");
	this.shape_1.setTransform(577.8195,228.83,0.4698,0.4698);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AjHG5IAAtwIGPAAIAANwgAhlGEIDMAAIhnk8gAibFrIB2lrIh2lrgAAnABIB0FkIAArJgAAAhHIBnk8IjMAAg");
	this.shape_2.setTransform(567.6458,258.2806,0.3851,0.3851);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AjHG5IAAtwIGPAAIAANwgAhlGEIDMAAIhnk8gAibFrIB2lrIh2lrgAAnABIB0FkIAArJgAAAhHIBnk8IjMAAg");
	this.shape_3.setTransform(587.7458,258.2806,0.3851,0.3851);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FB0000").s().p("AIoKwIAAwzIB2FJIAALqgAF3KwIAAzYIB1AoIAASwgADFKwIAA0VIB2AoIAATtgAAVKwIAA1SIB2ApIAAUpgAiJKwIAA09IBjgiIAAACIAAVdgAk7KwIAA0AIB2goIAAUogAnrKwIAAzDIB2gpIAATsgAqcKwIAAuJIBmkhIAPgFIAASvg");
	this.shape_4.setTransform(579.1584,246.7647,0.4698,0.4698);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#C10200").s().p("AJFKvIAAyvIAQAFIArB3IAAQzgAGUKvIAAzsIA7AUIAATYgADjKvIAA0pIA7AUIAAUVgAAyKvIAA1dIA7AMIAAVRgAhsKvIAA0oIA7gUIAAU8gAkdKvIAAzrIA7gVIAAUAgAnOKvIAAyvIA7gUIAATDgAp/KvIAArnIA7iiIAAOJg");
	this.shape_5.setTransform(575.0007,246.8,0.4698,0.4698);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E8B900").s().p("AkNEHQhKhKgfhbQgDhEAShCQAWhUA1hGQA2hIBPguQA/gkBHgKQBEgIBEASQBEASA3AqQA6ArAlA/QAdAyAHA6QAHA3gOA1QgPA3ghAsQgiAugzAdQhSAwhbgYQhbgYgwhTQgmhBAThJQAThJBCgmQA0gfA6AQQA7AQAfA0QAYAqgMAuQgNAvgqAYQghAUgmgKQgmgKgTgiQgQgaAIgfQAHgZAVgPQgOARAAAWQAAAaASATQAXAYAhAAQAhAAAYgXQAdgdAAgoQABgqgdgdQglgkgzgBQg0AAgjAkQguAuAAA/QAABAAtAuQA3A5BRAAQBQABA5g5QAjgiATguQASgrAAgvQAAgvgRgsQgSgugjgjQgsgsg4gXQg3gWg7gBQg6AAg3AWQg5AXgsArQg3A2gdBHQgcBEAABJQAABLAbBEQAcBHA3A3QAWAXAYATQhLghg/g+g");
	this.shape_6.setTransform(708.9074,249.3396,0.3376,0.3376);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AisGWQgZgTgWgWQg3g3gchHQgbhFAAhKQABhLAchDQAdhGA3g3QArgrA5gWQA3gXA8AAQA5ABA3AXQA4AXAsArQAjAkASAtQARAsAAAvQAAAvgSAsQgSAtgkAjQg4A4hRAAQhPgBg5g5QgtguAAhAQAAg/AuguQAlgkAyAAQAzABAlAkQAdAdAAApQgBApgdAdQgXAXgiAAQggAAgXgXQgSgUAAgZQABgYAOgRQgVAPgIAbQgHAeAPAaQAUAjAlAJQAlAKAigTQAqgZAMgvQANgugZgqQgfg0g7gQQg5gQg1AfQhCAngSBIQgUBJAmBCQAwBSBbAYQBbAYBSgwQAzgcAjgvQAggsAPg2QAPg3gIg2QgGg5gegzQgkg/g7grQg3gqhDgSQhEgShEAIQhIAKg/AkQhPAug2BIQg1BGgWBUQgRBCADBEQgYhEAAhOQAAi2CBiAQCAiBC2AAQC3AACACBQCBCAAAC2QAAC2iBCBQiACBi3AAQhdAAhPgig");
	this.shape_7.setTransform(710.3103,247.706,0.3376,0.3376);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E8B900").s().p("AkNEHQhKhKgfhbQgDhEAShCQAWhUA1hGQA2hIBPguQA/gkBHgKQBEgIBEASQBEASA3AqQA6ArAlA/QAdAyAHA6QAHA3gOA1QgPA3ghAsQgiAugzAdQhSAwhbgYQhbgYgwhTQgmhBAThJQAThJBCgmQA0gfA6AQQA7AQAfA0QAYAqgMAuQgNAvgqAYQghAUgmgKQgmgKgTgiQgQgaAIgfQAHgZAVgPQgOARAAAWQAAAaASATQAXAYAhAAQAhAAAYgXQAdgdAAgoQABgqgdgdQglgkgzgBQg0AAgjAkQguAuAAA/QAABAAtAuQA3A5BRAAQBQABA5g5QAjgiATguQASgrAAgvQAAgvgRgsQgSgugjgjQgsgsg4gXQg3gWg7gBQg6AAg3AWQg5AXgsArQg3A2gdBHQgcBEAABJQAABLAbBEQAcBHA3A3QAWAXAYATQhLghg/g+g");
	this.shape_8.setTransform(693.5074,272.4396,0.3376,0.3376);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("AisGWQgZgTgWgWQg3g3gchHQgbhFAAhKQABhLAchDQAdhGA3g3QArgrA5gWQA3gXA8AAQA5ABA3AXQA4AXAsArQAjAkASAtQARAsAAAvQAAAvgSAsQgSAtgkAjQg4A4hRAAQhPgBg5g5QgtguAAhAQAAg/AuguQAlgkAyAAQAzABAlAkQAdAdAAApQgBApgdAdQgXAXgiAAQggAAgXgXQgSgUAAgZQABgYAOgRQgVAPgIAbQgHAeAPAaQAUAjAlAJQAlAKAigTQAqgZAMgvQANgugZgqQgfg0g7gQQg5gQg1AfQhCAngSBIQgUBJAmBCQAwBSBbAYQBbAYBSgwQAzgcAjgvQAggsAPg2QAPg3gIg2QgGg5gegzQgkg/g7grQg3gqhDgSQhEgShEAIQhIAKg/AkQhPAug2BIQg1BGgWBUQgRBCADBEQgYhEAAhOQAAi2CBiAQCAiBC2AAQC3AACACBQCBCAAAC2QAAC2iBCBQiACBi3AAQhdAAhPgig");
	this.shape_9.setTransform(694.9103,270.806,0.3376,0.3376);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#E8B900").s().p("AkNEHQhKhKgfhbQgDhEAShCQAWhUA1hGQA2hIBPguQA/gkBHgKQBEgIBEASQBEASA3AqQA6ArAlA/QAdAyAHA6QAHA3gOA1QgPA3ghAsQgiAugzAdQhSAwhbgYQhbgYgwhTQgmhBAThJQAThJBCgmQA0gfA6AQQA7AQAfA0QAYAqgMAuQgNAvgqAYQghAUgmgKQgmgKgTgiQgQgaAIgfQAHgZAVgPQgOARAAAWQAAAaASATQAXAYAhAAQAhAAAYgXQAdgdAAgoQABgqgdgdQglgkgzgBQg0AAgjAkQguAuAAA/QAABAAtAuQA3A5BRAAQBQABA5g5QAjgiATguQASgrAAgvQAAgvgRgsQgSgugjgjQgsgsg4gXQg3gWg7gBQg6AAg3AWQg5AXgsArQg3A2gdBHQgcBEAABJQAABLAbBEQAcBHA3A3QAWAXAYATQhLghg/g+g");
	this.shape_10.setTransform(722.5074,272.4396,0.3376,0.3376);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFCC00").s().p("AisGWQgZgTgWgWQg3g3gchHQgbhFAAhKQABhLAchDQAdhGA3g3QArgrA5gWQA3gXA8AAQA5ABA3AXQA4AXAsArQAjAkASAtQARAsAAAvQAAAvgSAsQgSAtgkAjQg4A4hRAAQhPgBg5g5QgtguAAhAQAAg/AuguQAlgkAyAAQAzABAlAkQAdAdAAApQgBApgdAdQgXAXgiAAQggAAgXgXQgSgUAAgZQABgYAOgRQgVAPgIAbQgHAeAPAaQAUAjAlAJQAlAKAigTQAqgZAMgvQANgugZgqQgfg0g7gQQg5gQg1AfQhCAngSBIQgUBJAmBCQAwBSBbAYQBbAYBSgwQAzgcAjgvQAggsAPg2QAPg3gIg2QgGg5gegzQgkg/g7grQg3gqhDgSQhEgShEAIQhIAKg/AkQhPAug2BIQg1BGgWBUQgRBCADBEQgYhEAAhOQAAi2CBiAQCAiBC2AAQC3AACACBQCBCAAAC2QAAC2iBCBQiACBi3AAQhdAAhPgig");
	this.shape_11.setTransform(723.9103,270.806,0.3376,0.3376);

	this.instance_5 = new lib.farmbgi3();
	this.instance_5.setTransform(380.85,269,0.7081,0.7081,0,0,0,13.2,18.6);

	this.instance_6 = new lib.farmbgi3();
	this.instance_6.setTransform(362.1,261.3,0.7081,0.7081,0,0,0,13.2,18.7);

	this.instance_7 = new lib.farmbgi3();
	this.instance_7.setTransform(340.1,275.75,0.7081,0.7081,0,0,0,13.2,18.6);

	this.instance_8 = new lib.farmbgi3();
	this.instance_8.setTransform(316,266.9,0.7081,0.7081,0,0,0,13.2,18.6);

	this.instance_9 = new lib.farmbgi3();
	this.instance_9.setTransform(287.7,271.5,0.7081,0.7081,0,0,0,13.2,18.6);

	this.instance_10 = new lib.farmbgi2();
	this.instance_10.setTransform(107.25,259.2,0.6421,0.6421,0,0,0,11.9,30.2);

	this.instance_11 = new lib.farmbgi2();
	this.instance_11.setTransform(79.65,265.3,0.6421,0.6421,0,0,0,12,30.2);

	this.instance_12 = new lib.farmbgi2();
	this.instance_12.setTransform(58.75,257.95,0.6421,0.6421,0,0,0,12,30.3);

	this.instance_13 = new lib.farmbgi2();
	this.instance_13.setTransform(34.35,261.45,0.6421,0.6421,0,0,0,12,30.2);

	this.instance_14 = new lib.farmbgi2();
	this.instance_14.setTransform(10.6,255.7,0.6421,0.6421,0,0,0,11.8,30.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// grass
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_12.setTransform(510.8077,268.2181,1.0999,1.0999);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_13.setTransform(902.611,268.0882,1.0999,1.0999);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_14.setTransform(864.0643,255.6765,1.0999,1.0999);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_15.setTransform(959.426,257.3334,1.0999,1.0999);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_16.setTransform(830.726,258.4334,1.0999,1.0999);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_17.setTransform(664.8577,279.2181,1.0999,1.0999);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_18.setTransform(720.511,273.5882,1.0999,1.0999);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_19.setTransform(682.0143,258.9765,1.0999,1.0999);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_20.setTransform(784.526,270.7834,1.0999,1.0999);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_21.setTransform(541.6577,272.6181,1.0999,1.0999);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_22.setTransform(606.111,270.2882,1.0999,1.0999);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_23.setTransform(574.7643,262.2765,1.0999,1.0999);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_24.setTransform(653.076,268.0334,1.0999,1.0999);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_25.setTransform(365.5577,273.7181,1.0999,1.0999);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_26.setTransform(428.911,271.3882,1.0999,1.0999);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_27.setTransform(393.7143,262.8265,1.0999,1.0999);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_28.setTransform(476.976,269.1334,1.0999,1.0999);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_29.setTransform(235.7577,282.3681,1.0999,1.0999);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_30.setTransform(298.561,270.8382,1.0999,1.0999);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_31.setTransform(269.4143,267.7765,1.0999,1.0999);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_32.setTransform(353.776,262.5334,1.0999,1.0999);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_33.setTransform(83.8577,271.5181,1.0999,1.0999);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_34.setTransform(148.311,269.1882,1.0999,1.0999);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_35.setTransform(116.9643,261.1765,1.0999,1.0999);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_36.setTransform(195.276,266.9334,1.0999,1.0999);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#8AA701").s().p("AgECjIi+h4IB4AeIgUjlIA8BQIBPhaIgeCWICMg8IhuCfICWgyIhgBNQhNA5gUAAQgFAAgBgEg");
	this.shape_37.setTransform(-23.1423,264.9181,1.0999,1.0999);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#8AA701").s().p("AAZCCIhFBQIAAg8IhkBQIAUhuIiMBQIBBhLIhOhzIgbgTIBuAJIgejvIAoCWIBGhaIAACCIBGiCIAKBkIBZhkIgoBkIBkhQIAeBaIBagyIgKBuIBQgoIhQCBIhGBkIhGgyIgoBug");
	this.shape_38.setTransform(25.461,262.7382,1.0999,1.0999);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#8AA701").s().p("AgnDhQgogyAAgMIg8haIBQAyQAAhxAChoQACjSAGAmQAKA8AnENIA8h3IAACfIBQgUIiMC+QgTgXgUgZg");
	this.shape_39.setTransform(-5.8857,254.7265,1.0999,1.0999);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#8AA701").s().p("AgoDkQhmgGgHgMIg8kNIBkB3IA8khIAoCgIB3iCIgUDHIB4AKIiWDcQgyAAgygCg");
	this.shape_40.setTransform(72.426,260.4834,1.0999,1.0999);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]}).wait(1));

	// hills
	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#8AA701").s().p("EhJlAezMAAAg9lQCUAEBeA0QBdA0BkAvQBiAvDQhiQDQhiCLABQCLABCTB4QCTB3C1g7QC0g8CsgqQCqgqCKBHQCKBGCVgFQCUgGCeg8QCcg8ETA+QERA9B4gLQB3gMCVgwQCVgxBSAfQBRAfDaAtQDaAsCHhNQCGhNCxBFQCxBEAmAWQAmAWDjhmQDihmChBWQCiBWCphKQCnhLAxgBIClgDQBzgCDPBbQDPBbCRgmQCSgmBXg7QBWg8CTgDQCSgCCMAcQCMAdCKAiQCKAjChhIQCfhICSgEIEjgIMAAAA9lg");
	this.shape_41.setTransform(473.5,259.8,1.1,1.2911,0,0,0,2.6,-189.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_41).wait(1));

	// fence
	this.instance_15 = new lib.farmbgi6();
	this.instance_15.setTransform(980.75,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_16 = new lib.farmbgi6();
	this.instance_16.setTransform(970.25,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_17 = new lib.farmbgi6();
	this.instance_17.setTransform(959.9,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_18 = new lib.farmbgi6();
	this.instance_18.setTransform(949.25,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_19 = new lib.farmbgi6();
	this.instance_19.setTransform(938.6,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_20 = new lib.farmbgi6();
	this.instance_20.setTransform(928.1,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_21 = new lib.farmbgi6();
	this.instance_21.setTransform(917.5,260.25,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_22 = new lib.farmbgi6();
	this.instance_22.setTransform(906.85,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_23 = new lib.farmbgi6();
	this.instance_23.setTransform(896.1,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_24 = new lib.farmbgi6();
	this.instance_24.setTransform(885.5,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_25 = new lib.farmbgi6();
	this.instance_25.setTransform(874.85,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_26 = new lib.farmbgi6();
	this.instance_26.setTransform(864.2,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_27 = new lib.farmbgi6();
	this.instance_27.setTransform(853.7,260.25,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_28 = new lib.farmbgi6();
	this.instance_28.setTransform(842.95,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_29 = new lib.farmbgi6();
	this.instance_29.setTransform(832.3,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_30 = new lib.farmbgi6();
	this.instance_30.setTransform(821.65,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_31 = new lib.farmbgi6();
	this.instance_31.setTransform(811.15,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_32 = new lib.farmbgi6();
	this.instance_32.setTransform(800.55,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_33 = new lib.farmbgi6();
	this.instance_33.setTransform(789.8,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_34 = new lib.farmbgi6();
	this.instance_34.setTransform(779.15,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_35 = new lib.farmbgi6();
	this.instance_35.setTransform(768.55,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_36 = new lib.farmbgi6();
	this.instance_36.setTransform(757.9,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_37 = new lib.farmbgi6();
	this.instance_37.setTransform(747.25,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_38 = new lib.farmbgi6();
	this.instance_38.setTransform(736.75,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_39 = new lib.farmbgi6();
	this.instance_39.setTransform(726,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_40 = new lib.farmbgi6();
	this.instance_40.setTransform(715.35,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_41 = new lib.farmbgi6();
	this.instance_41.setTransform(704.75,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_42 = new lib.farmbgi6();
	this.instance_42.setTransform(694.2,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_43 = new lib.farmbgi6();
	this.instance_43.setTransform(683.6,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_44 = new lib.farmbgi6();
	this.instance_44.setTransform(672.85,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_45 = new lib.farmbgi6();
	this.instance_45.setTransform(662.25,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_46 = new lib.farmbgi6();
	this.instance_46.setTransform(651.6,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_47 = new lib.farmbgi6();
	this.instance_47.setTransform(640.95,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_48 = new lib.farmbgi6();
	this.instance_48.setTransform(630.3,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_49 = new lib.farmbgi6();
	this.instance_49.setTransform(619.8,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_50 = new lib.farmbgi6();
	this.instance_50.setTransform(609.05,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_51 = new lib.farmbgi6();
	this.instance_51.setTransform(598.55,260.25,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_52 = new lib.farmbgi6();
	this.instance_52.setTransform(587.8,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_53 = new lib.farmbgi6();
	this.instance_53.setTransform(577.25,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_54 = new lib.farmbgi6();
	this.instance_54.setTransform(566.55,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_55 = new lib.farmbgi6();
	this.instance_55.setTransform(555.9,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_56 = new lib.farmbgi6();
	this.instance_56.setTransform(545.3,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_57 = new lib.farmbgi6();
	this.instance_57.setTransform(534.65,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_58 = new lib.farmbgi6();
	this.instance_58.setTransform(524,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_59 = new lib.farmbgi6();
	this.instance_59.setTransform(513.35,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_60 = new lib.farmbgi6();
	this.instance_60.setTransform(502.85,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_61 = new lib.farmbgi6();
	this.instance_61.setTransform(492.15,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_62 = new lib.farmbgi6();
	this.instance_62.setTransform(481.55,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_63 = new lib.farmbgi6();
	this.instance_63.setTransform(470.9,254.8,0.5438,0.5438,0,0,0,6,45.1);

	this.instance_64 = new lib.farmbgi6();
	this.instance_64.setTransform(460.25,249.4,0.5438,0.5438,0,0,0,6,45.1);

	this.instance_65 = new lib.farmbgi6();
	this.instance_65.setTransform(459.1,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_66 = new lib.farmbgi6();
	this.instance_66.setTransform(448.45,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_67 = new lib.farmbgi6();
	this.instance_67.setTransform(437.8,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_68 = new lib.farmbgi6();
	this.instance_68.setTransform(427.3,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_69 = new lib.farmbgi6();
	this.instance_69.setTransform(416.7,260.25,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_70 = new lib.farmbgi6();
	this.instance_70.setTransform(406.05,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_71 = new lib.farmbgi6();
	this.instance_71.setTransform(395.3,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_72 = new lib.farmbgi6();
	this.instance_72.setTransform(384.7,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_73 = new lib.farmbgi6();
	this.instance_73.setTransform(374.05,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_74 = new lib.farmbgi6();
	this.instance_74.setTransform(363.4,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_75 = new lib.farmbgi6();
	this.instance_75.setTransform(352.9,260.25,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_76 = new lib.farmbgi6();
	this.instance_76.setTransform(342.15,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_77 = new lib.farmbgi6();
	this.instance_77.setTransform(331.5,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_78 = new lib.farmbgi6();
	this.instance_78.setTransform(320.85,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_79 = new lib.farmbgi6();
	this.instance_79.setTransform(310.35,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_80 = new lib.farmbgi6();
	this.instance_80.setTransform(299.75,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_81 = new lib.farmbgi6();
	this.instance_81.setTransform(289,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_82 = new lib.farmbgi6();
	this.instance_82.setTransform(278.35,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_83 = new lib.farmbgi6();
	this.instance_83.setTransform(267.75,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_84 = new lib.farmbgi6();
	this.instance_84.setTransform(257.1,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_85 = new lib.farmbgi6();
	this.instance_85.setTransform(246.45,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_86 = new lib.farmbgi6();
	this.instance_86.setTransform(235.95,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_87 = new lib.farmbgi6();
	this.instance_87.setTransform(225.2,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_88 = new lib.farmbgi6();
	this.instance_88.setTransform(214.55,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_89 = new lib.farmbgi6();
	this.instance_89.setTransform(203.95,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_90 = new lib.farmbgi6();
	this.instance_90.setTransform(193.4,254.8,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_91 = new lib.farmbgi6();
	this.instance_91.setTransform(182.8,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_92 = new lib.farmbgi6();
	this.instance_92.setTransform(172.05,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_93 = new lib.farmbgi6();
	this.instance_93.setTransform(161.45,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_94 = new lib.farmbgi6();
	this.instance_94.setTransform(150.8,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_95 = new lib.farmbgi6();
	this.instance_95.setTransform(140.15,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_96 = new lib.farmbgi6();
	this.instance_96.setTransform(129.5,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_97 = new lib.farmbgi6();
	this.instance_97.setTransform(119,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_98 = new lib.farmbgi6();
	this.instance_98.setTransform(108.25,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_99 = new lib.farmbgi6();
	this.instance_99.setTransform(97.75,260.25,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_100 = new lib.farmbgi6();
	this.instance_100.setTransform(87,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_101 = new lib.farmbgi6();
	this.instance_101.setTransform(76.45,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_102 = new lib.farmbgi6();
	this.instance_102.setTransform(65.75,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_103 = new lib.farmbgi6();
	this.instance_103.setTransform(55.1,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_104 = new lib.farmbgi6();
	this.instance_104.setTransform(44.5,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_105 = new lib.farmbgi6();
	this.instance_105.setTransform(33.85,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_106 = new lib.farmbgi6();
	this.instance_106.setTransform(23.2,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_107 = new lib.farmbgi6();
	this.instance_107.setTransform(12.55,249.4,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_108 = new lib.farmbgi6();
	this.instance_108.setTransform(2.05,249.4,0.5438,0.5438,0,0,0,6.4,45.1);

	this.instance_109 = new lib.farmbgi6();
	this.instance_109.setTransform(-8.65,254.8,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_110 = new lib.farmbgi6();
	this.instance_110.setTransform(-19.25,260.25,0.5438,0.5438,0,0,0,6.2,45.1);

	this.instance_111 = new lib.farmbgi6();
	this.instance_111.setTransform(-29.9,254.8,0.5438,0.5438,0,0,0,6,45.1);

	this.instance_112 = new lib.farmbgi6();
	this.instance_112.setTransform(-40.55,249.4,0.5438,0.5438,0,0,0,6,45.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_112},{t:this.instance_111},{t:this.instance_110},{t:this.instance_109},{t:this.instance_108},{t:this.instance_107},{t:this.instance_106},{t:this.instance_105},{t:this.instance_104},{t:this.instance_103},{t:this.instance_102},{t:this.instance_101},{t:this.instance_100},{t:this.instance_99},{t:this.instance_98},{t:this.instance_97},{t:this.instance_96},{t:this.instance_95},{t:this.instance_94},{t:this.instance_93},{t:this.instance_92},{t:this.instance_91},{t:this.instance_90},{t:this.instance_89},{t:this.instance_88},{t:this.instance_87},{t:this.instance_86},{t:this.instance_85},{t:this.instance_84},{t:this.instance_83},{t:this.instance_82},{t:this.instance_81},{t:this.instance_80},{t:this.instance_79},{t:this.instance_78},{t:this.instance_77},{t:this.instance_76},{t:this.instance_75},{t:this.instance_74},{t:this.instance_73},{t:this.instance_72},{t:this.instance_71},{t:this.instance_70},{t:this.instance_69},{t:this.instance_68},{t:this.instance_67},{t:this.instance_66},{t:this.instance_65},{t:this.instance_64},{t:this.instance_63},{t:this.instance_62},{t:this.instance_61},{t:this.instance_60},{t:this.instance_59},{t:this.instance_58},{t:this.instance_57},{t:this.instance_56},{t:this.instance_55},{t:this.instance_54},{t:this.instance_53},{t:this.instance_52},{t:this.instance_51},{t:this.instance_50},{t:this.instance_49},{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

	// sky
	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#E2F4FD").s().p("Aj5D6QiiAAhyhCQhyhCAAhdQAAhcByhCQByhCCiAAIAmABQBhgzCGAAQCNAABkA4QBjA4AABOQAAAmgXAfQBcAMBLAbQCIAzAABGQAABGifAFQieAFjNgDQjMgChSgEQhSgEAOANIgNAAg");
	this.shape_42.setTransform(894,203.25,0.5498,0.5498,0,0,0,0.8,0.9);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#E2F4FD").s().p("Aj5D6QiiAAhyhCQhyhCAAhdQAAhcByhCQByhCCiAAIAmABQBhgzCGAAQCNAABkA4QBjA4AABOQAAAmgXAfQBcAMBLAbQCIAzAABGQAABGifAFQieAFjNgDQjMgChSgEQhSgEAOANIgNAAg");
	this.shape_43.setTransform(426.4,205.45,0.5498,0.5498,0,0,0,0.7,0.9);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#E2F4FD").s().p("Al2CaQibgeAAgsQAAgpCOgfQgCgGAAgGQAAglA8gbQA8gaBVAAIACAAQARgaAigVQBFgrBhAAQBhAABFArQBFAqAAA8QAAAPgEAOQA6AGAyAJQCcAfAAAsQAAAsicAeQibAfjbAAQjbAAibgfg");
	this.shape_44.setTransform(725.2416,161.0951,1.0998,1.0998);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#E2F4FD").s().p("Al2CaQibgeAAgsQAAgpCOgfQgCgGAAgGQAAglA8gbQA8gaBVAAIACAAQARgaAigVQBFgrBhAAQBhAABFArQBFAqAAA8QAAAPgEAOQA6AGAyAJQCcAfAAAsQAAAsicAeQibAfjbAAQjbAAibgfg");
	this.shape_45.setTransform(290.3416,171.6951,1.0998,1.0998);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#E2F4FD").s().p("Aj5D6QiiAAhyhCQhyhCAAhdQAAhcByhCQByhCCiAAIAmABQBhgzCGAAQCNAABkA4QBjA4AABOQAAAmgXAfQBcAMBLAbQCIAzAABGQAABGifAFQieAFjNgDQjMgChSgEQhSgEAOANIgNAAg");
	this.shape_46.setTransform(68.95,177.95,0.5498,0.5498,0,0,0,0.8,0.9);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#9AEBFF").s().p("EhJlApfMAAAhS9MCTLAAAMAAABS9g");
	this.shape_47.setTransform(470.6454,326.5516,1.0999,1.0999);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmbgi1, new cjs.Rectangle(-47.4,34.6,1036.2,724.6999999999999), null);


(lib.dotForClock = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_2
	this.instance = new lib.dot2();
	this.instance.setTransform(25,25,1,1,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Layer_1
	this.instance_1 = new lib.dot1();
	this.instance_1.setTransform(25,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,50,50);


(lib.Cow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {waiting:0,run:15,win:58,lose:86};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_14 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_57 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_85 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_96 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(43).call(this.frame_57).wait(28).call(this.frame_85).wait(11).call(this.frame_96).wait(1));

	// numno
	this.no = new lib.numnumnum();
	this.no.name = "no";
	this.no.setTransform(-252.85,-310.4,1,1,0,0,0,41.6,32.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(97));

	// cowLegLowerFrontkRight
	this.cowLegLowerFrontkRight = new lib.farmrc20();
	this.cowLegLowerFrontkRight.name = "cowLegLowerFrontkRight";
	this.cowLegLowerFrontkRight.setTransform(-89.15,-73.1,1,1,0,0,0,21.6,12.6);

	this.timeline.addTween(cjs.Tween.get(this.cowLegLowerFrontkRight).wait(15).to({rotation:-12.7689,x:-36.75,y:-131.95},7).to({regY:12.7,scaleX:0.9999,scaleY:0.9999,rotation:-63.7345,x:-45.6,y:-112},6).to({regY:12.6,scaleX:1,scaleY:1,rotation:0,x:-89.15,y:-73.1},8).to({y:-83.1},7).to({rotation:14.7441,y:-83.05},7).to({rotation:0,y:-73.1},7).wait(1).to({rotation:43.7326,x:-124.1,y:-115.3},7).to({rotation:0,x:-89.15,y:-73.1},7).to({rotation:-14.514,x:-36.9,y:-154.55},7).to({rotation:0,x:-89.15,y:-73.1},6).wait(1).to({rotation:-83.9677,x:-30.1,y:-38.9},10).wait(1));

	// cowLegUpperFrontkRight
	this.cowLegUpperFrontkRight = new lib.farmrc24();
	this.cowLegUpperFrontkRight.name = "cowLegUpperFrontkRight";
	this.cowLegUpperFrontkRight.setTransform(-85.55,-122.55,1,1,0,0,0,23.4,16.4);

	this.timeline.addTween(cjs.Tween.get(this.cowLegUpperFrontkRight).wait(15).to({rotation:-82.2248,x:-85.4,y:-142.35},7).to({regY:16.5,rotation:-56.7537,x:-85,y:-142.15},6).to({regY:16.4,rotation:0,x:-85.55,y:-122.55},8).to({y:-132.55},7).wait(7).to({y:-122.55},7).wait(1).to({rotation:43.7326,x:-87.35,y:-148.5},7).to({rotation:0,x:-85.55,y:-122.55},7).to({rotation:-84.2463,x:-85.7,y:-163.15},7).to({rotation:0,x:-85.55,y:-122.55},6).wait(1).to({rotation:-83.9677,x:-78.95,y:-47.65},10).wait(1));

	// cowLegLowerBackRight
	this.cowLegLowerBackRight = new lib.farmrc18();
	this.cowLegLowerBackRight.name = "cowLegLowerBackRight";
	this.cowLegLowerBackRight.setTransform(-252.95,-73.1,1,1,0,0,0,19.6,12.6);

	this.timeline.addTween(cjs.Tween.get(this.cowLegLowerBackRight).wait(15).to({regY:12.7,rotation:15.2442,x:-265.3,y:-87.65},7).to({rotation:31.7411,x:-279.6,y:-97.2},6).to({regY:12.6,rotation:0,x:-252.95,y:-73.1},8).to({rotation:-14.9856,x:-237.9,y:-80.75},7).to({rotation:-29.4447,y:-80.8},7).to({rotation:0,x:-252.95,y:-73.1},7).wait(1).to({regY:12.5,rotation:-6.8244,x:-289.6,y:-142.2},7).to({regY:12.6,rotation:0,x:-252.95,y:-73.1},7).to({rotation:-47.7131,x:-201.2,y:-107.85},7).to({rotation:0,x:-252.95,y:-73.1},6).wait(1).to({rotation:63.4635,x:-299.65,y:-63.4},10).wait(1));

	// cowLegUpperBackRight
	this.cowLegUpperBackRight = new lib.farmrc22();
	this.cowLegUpperBackRight.name = "cowLegUpperBackRight";
	this.cowLegUpperBackRight.setTransform(-225.5,-130.6,1,1,0,0,0,49.3,24.8);

	this.timeline.addTween(cjs.Tween.get(this.cowLegUpperBackRight).wait(15).to({rotation:15.2442,x:-223.65,y:-136},7).to({regY:24.9,rotation:31.7411,x:-226,y:-131.7},6).to({regY:24.8,rotation:0,x:-225.5,y:-130.6},8).to({rotation:-14.9856,x:-226.3,y:-143.4},7).wait(7).to({rotation:0,x:-225.5,y:-130.6},7).wait(1).to({regX:49.4,rotation:54.6344,x:-226.75,y:-152.95},7).to({regX:49.3,rotation:0,x:-225.5,y:-130.6},7).to({regX:49.2,rotation:-47.7131,x:-225.35,y:-166.8},7).to({regX:49.3,rotation:0,x:-225.5,y:-130.6},6).wait(1).to({rotation:63.4635,x:-236,y:-64.55},10).wait(1));

	// cowTail
	this.cowTail = new lib.farmrc25();
	this.cowTail.name = "cowTail";
	this.cowTail.setTransform(-263.25,-192.65,1,1,0,0,0,117.8,22.6);

	this.timeline.addTween(cjs.Tween.get(this.cowTail).to({regX:117.9,regY:22.7,rotation:-28.7391,x:-263.1},4).to({regY:22.6,rotation:21.4991,x:-263.2,y:-192.6},5).to({regX:117.8,rotation:0,x:-263.25,y:-192.65},5).wait(1).to({rotation:-18.2359,x:-263.2,y:-202.65},7).to({rotation:0,x:-263.25},6).to({regY:22.7,rotation:-18.7004,x:-263.1,y:-192.55},8).to({regY:22.6,rotation:0,x:-263.25,y:-202.65},7).to({regX:117.9,rotation:11.2203,x:-263.15,y:-202.6},7).to({regX:117.8,rotation:0,x:-263.25,y:-192.65},7).wait(1).to({rotation:-19.9809,x:-263.2,y:-222.65},7).to({rotation:0,x:-263.25,y:-192.65},7).to({rotation:-20.9862,x:-263.2,y:-222.6},7).to({rotation:0,x:-263.25,y:-192.65},6).wait(1).to({regY:22.7,rotation:-7.7195,x:-263.15,y:-122.5},10).wait(1));

	// cowEarRight
	this.cowEarRight = new lib.farmrc14();
	this.cowEarRight.name = "cowEarRight";
	this.cowEarRight.setTransform(-66.25,-342.65,1,1,0,0,0,57.2,20.8);

	this.timeline.addTween(cjs.Tween.get(this.cowEarRight).to({regX:57.4,rotation:-13.0052,x:-41.4,y:-347.05},7).to({regX:57.2,rotation:0,x:-66.25,y:-342.65},7).wait(1).to({regX:57.4,regY:20.9,rotation:-3.7849,x:-47.25,y:-354.8},7).wait(6).to({regX:57.2,regY:20.8,rotation:0,x:-66.25,y:-342.65},8).to({regX:57.3,rotation:12.1907,x:-46.4,y:-354.25},7).to({regX:57.2,rotation:-16.1955,x:-66.25,y:-352.75},7).to({rotation:0,y:-342.65},7).wait(1).to({regX:57.3,rotation:-12.5017,x:-47.85,y:-373.6},7).to({regX:57.2,rotation:0,x:-66.25,y:-342.65},7).to({rotation:-8.0099,x:-46.15,y:-374.95},7).to({rotation:0,x:-66.25,y:-342.65},6).wait(1).to({rotation:30.2186,x:-19.35,y:-270.6},10).wait(1));

	// cowHead
	this.cowHead = new lib.farmrc16();
	this.cowHead.name = "cowHead";
	this.cowHead.setTransform(-47.3,-251.8,1,1,0,0,0,63.5,167.3);

	this.timeline.addTween(cjs.Tween.get(this.cowHead).to({rotation:15.2229,x:-47.25,y:-254.3},7).to({rotation:0,x:-47.3,y:-251.8},7).wait(1).to({regY:167.2,rotation:11.9521,x:-47.75,y:-262.05},7).wait(6).to({regY:167.3,rotation:0,x:-47.3,y:-251.8},8).to({regX:63.4,rotation:12.1907,x:-47.25,y:-261.4},7).to({regX:63.5,rotation:0,x:-47.3,y:-261.8},7).to({y:-251.8},7).wait(1).to({regY:167.2,rotation:11.4735,x:-47.35,y:-280.75},7).to({regY:167.3,rotation:0,x:-47.3,y:-251.8},7).to({rotation:12.693,x:-47.7,y:-282.15},7).to({rotation:0,x:-47.3,y:-251.8},6).wait(1).to({regY:167.2,rotation:30.2186,x:-48.7,y:-182.55},10).wait(1));

	// cowBody
	this.cowBody = new lib.farmrc13();
	this.cowBody.name = "cowBody";
	this.cowBody.setTransform(-145.05,-179.3,1,1,0,0,0,131.8,98.7);

	this.timeline.addTween(cjs.Tween.get(this.cowBody).wait(15).to({y:-189.3},7).wait(6).to({y:-179.3},8).to({y:-189.3},7).wait(7).to({y:-179.3},7).wait(1).to({y:-209.3},7).to({y:-179.3},7).to({y:-209.3},7).to({y:-179.3},6).wait(1).to({y:-109.3},10).wait(1));

	// cowLegUpperBackLeft
	this.cowLegUpperBackLeft = new lib.farmrc21();
	this.cowLegUpperBackLeft.name = "cowLegUpperBackLeft";
	this.cowLegUpperBackLeft.setTransform(-204.5,-126.6,1,1,0,0,0,50.3,28.8);

	this.timeline.addTween(cjs.Tween.get(this.cowLegUpperBackLeft).wait(15).to({y:-136.6},7).wait(6).to({y:-126.6},8).to({regX:50.4,rotation:48.7044,x:-214.5,y:-129.3},7).wait(7).to({regX:50.3,rotation:0,x:-204.5,y:-126.6},7).wait(1).to({rotation:-34.6903,x:-203.9,y:-165.5},7).to({rotation:0,x:-204.5,y:-126.6},7).to({regX:50.4,regY:28.7,rotation:61.2089,x:-221.05,y:-153.4},7).to({regX:50.3,regY:28.8,rotation:0,x:-204.5,y:-126.6},6).wait(1).to({regX:50.4,regY:28.7,rotation:63.4635,x:-230.1,y:-43.95},10).wait(1));

	// cowLegLowerBackLeft
	this.cowLegLowerBackLeft = new lib.farmrc17();
	this.cowLegLowerBackLeft.name = "cowLegLowerBackLeft";
	this.cowLegLowerBackLeft.setTransform(-231.95,-73.1,1,1,0,0,0,20.6,12.6);

	this.timeline.addTween(cjs.Tween.get(this.cowLegLowerBackLeft).wait(15).to({y:-83.1},7).to({rotation:-24.9743,x:-232,y:-83.15},6).to({rotation:0,x:-231.95,y:-73.1},8).to({rotation:22.2177,x:-272.85,y:-114.65},7).to({regX:20.7,regY:12.5,rotation:48.7014,x:-272.8},7).to({regX:20.6,regY:12.6,rotation:0,x:-231.95,y:-73.1},7).wait(1).to({rotation:-34.6903,x:-196.05,y:-105.9},7).to({rotation:0,x:-231.95,y:-73.1},7).to({rotation:19.2461,x:-281.2,y:-151.65},7).to({rotation:0,x:-231.95,y:-73.1},6).wait(1).to({regY:12.5,rotation:63.4635,x:-290.25,y:-44.65},10).wait(1));

	// cowEarLeft
	this.cowEarLeft = new lib.farmrc14();
	this.cowEarLeft.name = "cowEarLeft";
	this.cowEarLeft.setTransform(-22.1,-363.75,1,1,0,-14.7089,165.2911,57.2,19.8);

	this.timeline.addTween(cjs.Tween.get(this.cowEarLeft).to({regX:57.1,regY:19.9,skewX:23.2114,skewY:203.2114,x:6.45,y:-355.6},7).to({regX:57.2,regY:19.8,skewX:-14.7089,skewY:165.2911,x:-22.1,y:-363.75},7).wait(1).to({regX:57.1,regY:19.9,skewX:8.2434,skewY:188.2434,x:0.2,y:-366.2},7).to({regX:57.2,skewX:-10.7004,skewY:169.2996,x:0.1},6).to({regY:19.8,skewX:-14.7089,skewY:165.2911,x:-22.1,y:-363.75},8).to({regY:19.9,skewX:-2.5178,skewY:177.4822,x:1.05,y:-365.45},7).to({regY:19.8,skewX:-14.7089,skewY:165.2911,x:-22.1,y:-373.75},7).to({y:-363.75},7).wait(1).to({regX:57.1,regY:19.9,skewX:12.9677,skewY:192.9677,x:-0.4,y:-385.25},7).to({regX:57.2,regY:19.8,skewX:-14.7089,skewY:165.2911,x:-22.1,y:-363.75},7).to({regY:19.9,skewX:11.6895,skewY:191.6895,x:1.4,y:-385.75},7).to({regY:19.8,skewX:-14.7089,skewY:165.2911,x:-22.1,y:-363.75},6).wait(1).to({skewX:15.5097,skewY:195.5097,x:29.35,y:-266.55},10).wait(1));

	// cowLegUpperFrontkLeft
	this.cowLegUpperFrontkLeft = new lib.farmrc23();
	this.cowLegUpperFrontkLeft.name = "cowLegUpperFrontkLeft";
	this.cowLegUpperFrontkLeft.setTransform(-65.55,-121.55,1,1,0,0,0,23.4,17.4);

	this.timeline.addTween(cjs.Tween.get(this.cowLegUpperFrontkLeft).wait(15).to({y:-131.55},7).wait(6).to({y:-121.55},8).to({rotation:-76.6896,x:-67.75,y:-132.85},7).to({regX:23.3,regY:17.5,rotation:-59.2429,x:-68.9,y:-131.3},7).to({regX:23.4,regY:17.4,rotation:0,x:-65.55,y:-121.55},7).wait(1).to({rotation:-83.4955,x:-59.2,y:-158.9},7).to({rotation:0,x:-65.55,y:-121.55},7).to({rotation:45.9972,x:-65.45,y:-148.15},7).to({rotation:0,x:-65.55,y:-121.55},6).wait(1).to({rotation:-83.9677,x:-75.85,y:-67.35},10).wait(1));

	// cowLegUpperFrontkLeft
	this.cowLegUpperFrontkLeft_1 = new lib.farmrc19();
	this.cowLegUpperFrontkLeft_1.name = "cowLegUpperFrontkLeft_1";
	this.cowLegUpperFrontkLeft_1.setTransform(-63.15,-72.1,1,1,0,0,0,27.6,13.6);

	this.timeline.addTween(cjs.Tween.get(this.cowLegUpperFrontkLeft_1).wait(15).to({y:-82.1},7).to({rotation:14.9947,x:-63.2,y:-82.05},6).to({rotation:0,x:-63.15,y:-72.1},8).to({regY:13.7,rotation:12.0078,x:-19,y:-123.65},7).to({regX:27.5,scaleX:0.9999,scaleY:0.9999,rotation:-51.6884,x:-25.2,y:-108.05},7).to({regX:27.6,regY:13.6,scaleX:1,scaleY:1,rotation:0,x:-63.15,y:-72.1},7).wait(1).to({rotation:1.7016,x:-9.75,y:-155.55},7).to({rotation:0,x:-63.15,y:-72.1},7).to({rotation:45.9972,x:-99.4,y:-112.1},7).to({rotation:0,x:-63.15,y:-72.1},6).wait(1).to({rotation:-83.9677,x:-26.4,y:-64.6},10).wait(1));

	// shadow
	this.instance = new lib.farmrc60();
	this.instance.setTransform(-158.95,-18.05,2.61,2.61,0,0,0,54.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15).to({regX:54.6,regY:11.6,scaleX:2.3173,scaleY:2.1674,x:-158.55,y:-17.7},7).wait(6).to({regX:54.5,regY:11.5,scaleX:2.61,scaleY:2.61,x:-158.95,y:-18.05},8).to({regX:54.6,regY:11.6,scaleX:2.3173,scaleY:2.1674,x:-158.55,y:-17.7},7).wait(7).to({regX:54.5,regY:11.5,scaleX:2.61,scaleY:2.61,x:-158.95,y:-18.05},7).wait(1).to({scaleX:1.9972,scaleY:1.9972,x:-158.85,y:-17.95},7).to({scaleX:2.61,scaleY:2.61,x:-158.95,y:-18.05},7).to({regY:11.6,scaleX:1.7362,scaleY:1.7362,x:-158.85,y:-17.9},7).to({regY:11.5,scaleX:2.61,scaleY:2.61,x:-158.95,y:-18.05},6).wait(1).to({regX:54.6,scaleX:3.9689,x:-158.65},10).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-383.5,-442.5,532.5,454.5);


(lib.clockfortimer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_4
	this.info = new cjs.Text("11:30am", "15px 'Arial'");
	this.info.name = "info";
	this.info.lineHeight = 17;
	this.info.lineWidth = 104;
	this.info.parent = this;
	this.info.setTransform(21.45,2);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// Layer_1
	this.instance = new lib.timerclock();
	this.instance.setTransform(1.15,1.35,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(1.1,0,125.9,20.8), null);


(lib.carrace_41 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_7
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyMClQh/AAgDh8IAAjNMAodAAAIAADHQAACCiCAAg");
	this.shape.setTransform(234.075,105.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_8
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AyMCmQisAAgDinIAAifQAAgBAAAAQAAAAAAgBQAAAAABgBQAAAAAAgBQABAAAAAAQAAAAABgBQAAAAABAAQAAAAABAAMAptAAAQABAAAAAAQABAAAAAAQABABAAAAQAAAAABAAQAAABAAAAQABABAAAAQAAABAAAAQAAAAAAABIAACYQAACuivAAg");
	this.shape_1.setTransform(234.075,109.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_3
	this.instance = new lib.carrace_42();
	this.instance.setTransform(234.6,61.65,1,1,0,0,0,200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_9
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B3B3B3").s().p("AivCyIgBgCQhJhIAAhoQAAhaA4hDIARgTQBKhJBmAAQBoAABIBJIASATQA4BDAABaQAABohKBIIgBACQhJBIhmAAQhlAAhKhIg");
	this.shape_2.setTransform(432.75,61.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_4
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("A/bEsQh3gChVhWQhYhYAAh8QAAh7BYhYQBVhVB3gDMA+3AAAQB3ADBVBVQBYBYAAB7QAAB8hYBYQhVBWh3ACg");
	this.shape_3.setTransform(234.425,61.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_5
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("A/cFUQiHgDhhhhIAAABQhjhkAAiNQAAiLBhhiIADgCIACgDIACgCQBfhcCEgDMA+5AAAQCHADBhBhIAAAAQBjBjAACMQAACLhhBkIgCABIgCACIgCACQhfBdiEADg");
	this.shape_4.setTransform(234.425,61.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// Layer_6
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.498)").s().p("A/cFUQiHgChhhiIAAABQhjhkAAiNQAAiKBhhkIADgCIACgCIACgBQBfhcCEgEMA+5AAAQCHADBhBgIAAAAQBjBkAACMQAACMhhBjIgCABIgCADIgCABQhfBdiEADg");
	this.shape_5.setTransform(237.875,65.9);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_41, new cjs.Rectangle(0,27.5,472.3,98.9), null);


(lib.carrace_37 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// hitSpace
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AyTCYIAAhwIh8AAIAAi/MAofAAAIAADiIhJAAIAABNg");
	this.shape.setTransform(129.575,11);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.cross = new lib.carrace_38();
	this.cross.name = "cross";
	this.cross.setTransform(235,3);

	this.timeline.addTween(cjs.Tween.get(this.cross).wait(1));

	// Layer_6
	this.tick = new lib.carrace_39();
	this.tick.name = "tick";
	this.tick.setTransform(235,5);

	this.timeline.addTween(cjs.Tween.get(this.tick).wait(1));

	// Layer_1
	this.tickLock = new lib.carrace_40();
	this.tickLock.name = "tickLock";
	this.tickLock.setTransform(235,5);
	this.tickLock.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.tickLock).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AB4ABQAAAygjAiQgkAjgwAAQgxAAgkgjQgjgiAAgyQAAgyAjgjQAkgjAxAAQAwAAAkAjQAjAjAAAyg");
	this.shape_1.setTransform(243,11);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_37, new cjs.Rectangle(0,-4.2,259.2,30.4), null);


(lib.carrace_36 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.tickcross = new lib.carrace_37();
	this.tickcross.name = "tickcross";
	this.tickcross.setTransform(4.35,16.3);

	this.timeline.addTween(cjs.Tween.get(this.tickcross).wait(1));

	// Layer_2
	this.showRaceNumbers = new cjs.Text("Show Custom Logo:", "20px 'Arial'");
	this.showRaceNumbers.name = "showRaceNumbers";
	this.showRaceNumbers.textAlign = "center";
	this.showRaceNumbers.lineHeight = 24;
	this.showRaceNumbers.lineWidth = 216;
	this.showRaceNumbers.parent = this;
	this.showRaceNumbers.setTransform(119.95,16.45);

	this.timeline.addTween(cjs.Tween.get(this.showRaceNumbers).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyMDfQh/gBgDh8IAAk/IApAAIAABTIA3A3MAlhAAAIBLhLIAAg/IARAAIAAE6QAACBiCABg");
	this.shape.setTransform(134.025,20.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AyMDzQisAAgDioIAAk9IAtAAIAAFAQADB8B/AAMAkZAAAQCCAAAAiCIAAk6IAtAAIAAE2QAACvivAAg");
	this.shape_1.setTransform(134.025,22.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AyMDzQisAAgDioIAAk9IAtAAIAAB7IAxAxMAnAAAAIAsgsIAAiAIAtAAIAAE2QAACvivAAg");
	this.shape_2.setTransform(134.025,22.575);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_36, new cjs.Rectangle(0,-1.7,268.1,48.6), null);


(lib.carrace_31 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_4
	this.btn = new lib.carrace_10();
	this.btn.name = "btn";
	this.btn.setTransform(15.45,-28.3,1,3.1773,0,0,0,0,0.4);
	new cjs.ButtonHelper(this.btn, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn).to({_off:true},1).wait(1));

	// Layer_2
	this.empty1000 = new lib.carrace_32();
	this.empty1000.name = "empty1000";
	this.empty1000.setTransform(12.1,-14.35);

	this.timeline.addTween(cjs.Tween.get(this.empty1000).to({_off:true},1).wait(1));

	// box
	this.instance = new lib.carrace_33();
	this.instance.setTransform(124.1,98.95,1,1,0,0,0,111.2,113.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

	// text
	this.countInput = new lib.an_TextInput({'id': 'countInput', 'value':'500', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.countInput.name = "countInput";
	this.countInput.setTransform(36.85,36.75,0.6983,1.4749,0,0,0,0.1,0.1);
	this.countInput._off = true;

	this.timeline.addTween(cjs.Tween.get(this.countInput).wait(1).to({_off:false},0).wait(1));

	// graphics
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCCC").s().p("AgeB3QgFAAgDgEQgEgDAAgFQAAgFAEgDQADgDAFAAIAUAAIAAi/IgUAAQgFAAgDgDQgEgDAAgFQAAgFAEgDQADgEAFAAIA9AAQAFAAADAEQAEADAAAFQAAAFgEADQgDADgFAAIgUAAIAAC/IAUAAQAFAAADADQAEADAAAFQAAAFgEADQgDAEgFAAg");
	this.shape.setTransform(29.425,52.975);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({_off:false},0).wait(1));

	// bars
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(4,1,1).p("AFqjTIgQAAIALgBQADAAACABQABAAAAAAQBRAEA6A5IAAAAQA+A/AABXQAABYg+A+Qg4A4hMAGAE6DUIA4AAQgDAAgEAAQgCABgDAAIgsgBIpyAAIg4AAQACAAAEAAQACABADAAIAtgBAlpjTQgBAAAAAAQhQAEg7A5IAAAAQg+A/AABXQAABYA+A+QA4A4BNAGAlpjTIAQAAIgLgBQgCAAgDABgAlZjTIKzAA");
	this.shape_1.setTransform(68.8,52.325);
	this.shape_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1).to({_off:false},0).wait(1));

	// lock
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#999999").s().p("AncC+Qg0g/AAhUQAAhfBEhFIADgDQA/g8BWgEIABAAIAGgBIACAAILFAAIACAAIAHABIAAAAQA9ADAxAfIgBAAIAAAmIgOAAQgrgeg2gCIgOAAIgEAAIqvAAIgDAAIgPAAQhJADg1A0IgCADQg2A4AABNQAABPA5A5IAMALg");
	this.shape_2.setTransform(65.05,49.549);
	this.shape_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1).to({_off:false},0).wait(1));

	// box
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(4,1,1).p("ACbk+IALAAIGFAAQAFAAAEAAQB5AGBYBXIAAAAQBdBeAACDQAACEhdBeQhYBXh5AGQgDABgFAAIwVgCIl4ACACbk+IALAAAsGk+IOhAA");
	this.shape_3.setTransform(49.45,52.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AoXE+IA2gBIk1AAQEUhuAKiWQAGhUgqhcQhOiVjKgyIOhAAIAMAAIgMAAIAMgBIAAABIGEgBIAJABQB5AGBYBXIAAAAQBeBeAACDQAACEheBeQhYBXh5AGIgHAAg");
	this.shape_4.setTransform(54,52.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).wait(1));

	// Layer_21
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.498)").s().p("AozE+IA1gBIkZAAQB9gKBUhXQBVhYAAiEQAAhLgfg/IB+AAIAAi0INzAAIAJAAQB5AGBYBXIAAAAQBdBeAACDQAACEhdBeQhYBXh5AGIgHABg");
	this.shape_5.setTransform(63.15,59.1);
	this.shape_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-39.1,-29.5,280,240);


(lib.carrace_25 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// txt
	this.txt = new cjs.Text("", "45px 'Arial'");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 52;
	this.txt.lineWidth = 92;
	this.txt.parent = this;
	this.txt.setTransform(49.8,2);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// bubble
	this.bubble = new lib.carrace_26();
	this.bubble.name = "bubble";
	this.bubble.setTransform(50,33.5,1,1,0,0,0,50,33.5);

	this.timeline.addTween(cjs.Tween.get(this.bubble).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_25, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.carrace_23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.txt = new cjs.Text("", "25px 'Arial'", "#FFFFFF");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 30;
	this.txt.lineWidth = 46;
	this.txt.parent = this;
	this.txt.setTransform(24.8,11.45);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// Layer_1
	this.circle = new lib.carrace_24();
	this.circle.name = "circle";
	this.circle.setTransform(25.1,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.circle).wait(1));

	// Layer_3
	this.bigShow = new lib.carrace_25();
	this.bigShow.name = "bigShow";
	this.bigShow.setTransform(25,-36.85,1,1,0,0,0,50,33.5);
	this.bigShow.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.bigShow).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_23, new cjs.Rectangle(-27,-72.3,104,122.3), null);


(lib.carrace_21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.carrace_22();
	this.instance.setTransform(87.9,19.25,0.7062,0.7062,0,0,0,9.2,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.info = new cjs.Text("Premium Users Only!", "12px 'Arial'", "#FFFFFF");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 15;
	this.info.lineWidth = 255;
	this.info.parent = this;
	this.info.setTransform(191.3239,9.7,1.4837,1.4837);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7FCC37").s().p("AxuCdQg+gBgtgtQguguAAhBQAAhAAuguQAtgsA+gCMAjeAAAQA+ACAtAsQAtAuAABAQAABBgtAuQgtAtg+ABg");
	this.shape.setTransform(192.625,19.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.info}]}).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.698)").s().p("A8dC7QhBgBgug2Qgxg2AAhOQAAhMAxg3QAug1BBgCMA47AAAQBBACAwA1QAvA3AABMQAABOgvA2QgwA2hBABg");
	this.shape_1.setTransform(191.45,19.925);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_21, new cjs.Rectangle(-6.7,1.2,396.4,37.5), null);


(lib.carrace_20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// textarea
	this.namesList = new lib.an_TextArea({'id': 'namesList', 'textarea':'', 'disabled':false, 'visible':true, 'class':'ui-textarea'});

	this.namesList.name = "namesList";
	this.namesList.setTransform(288,49.65,3.7498,12.4284,0,0,0,0,-0.7);

	this.timeline.addTween(cjs.Tween.get(this.namesList).wait(3));

	// premium1
	this.premium1 = new lib.carrace_21();
	this.premium1.name = "premium1";
	this.premium1.setTransform(475.45,500.95,1,1,0,0,0,191.2,22.2);

	this.timeline.addTween(cjs.Tween.get(this.premium1).wait(3));

	// slider_point
	this.thumb = new lib.carrace_23();
	this.thumb.name = "thumb";
	this.thumb.setTransform(251.45,343.6);

	this.timeline.addTween(cjs.Tween.get(this.thumb).to({_off:true},1).wait(2));

	// tabButtons
	this.tab1 = new lib.carrace_10();
	this.tab1.name = "tab1";
	this.tab1.setTransform(480.75,303.35,0.8738,0.3825,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.tab1, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.tab0 = new lib.carrace_10();
	this.tab0.name = "tab0";
	this.tab0.setTransform(280.4,303.35,0.8929,0.3825,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.tab0, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tab0},{t:this.tab1}]}).to({state:[]},2).wait(1));

	// tabText
	this.rNames = new cjs.Text("Names", "22px 'Arial'");
	this.rNames.name = "rNames";
	this.rNames.textAlign = "center";
	this.rNames.lineHeight = 27;
	this.rNames.lineWidth = 189;
	this.rNames.parent = this;
	this.rNames.setTransform(576.3,308.5);

	this.rNumbers = new cjs.Text("Numbers", "22px 'Arial'");
	this.rNumbers.name = "rNumbers";
	this.rNumbers.textAlign = "center";
	this.rNumbers.lineHeight = 27;
	this.rNumbers.lineWidth = 192;
	this.rNumbers.parent = this;
	this.rNumbers.setTransform(378.25,308.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.rNumbers},{t:this.rNames}]}).to({state:[]},2).wait(1));

	// sdu_buttons
	this.btn_new = new lib.carrace_10();
	this.btn_new.name = "btn_new";
	this.btn_new.setTransform(513.75,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_new, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.btn_update = new lib.carrace_10();
	this.btn_update.name = "btn_update";
	this.btn_update.setTransform(361.05,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_update, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.btn_delete = new lib.carrace_10();
	this.btn_delete.name = "btn_delete";
	this.btn_delete.setTransform(284.75,479.85,0.3473,0.5103,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.btn_delete, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_delete},{t:this.btn_update},{t:this.btn_new}]}).wait(3));

	// buttons
	this.btn_editList = new lib.carrace_10();
	this.btn_editList.name = "btn_editList";
	this.btn_editList.setTransform(254.05,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_editList, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.btn_done = new lib.carrace_10();
	this.btn_done.name = "btn_done";
	this.btn_done.setTransform(252,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_done, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_editList}]},1).to({state:[{t:this.btn_done}]},1).wait(1));

	// clear_list_button
	this.btn_clearList = new lib.carrace_10();
	this.btn_clearList.name = "btn_clearList";
	this.btn_clearList.setTransform(541.6,17.3,0.5714,0.394,0,0,0,0,-0.1);
	this.btn_clearList._off = true;
	new cjs.ButtonHelper(this.btn_clearList, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn_clearList).wait(2).to({_off:false},0).wait(1));

	// top_text
	this.clearList = new cjs.Text("Clear List", "19px 'Arial'");
	this.clearList.name = "clearList";
	this.clearList.textAlign = "right";
	this.clearList.lineHeight = 23;
	this.clearList.lineWidth = 121;
	this.clearList.parent = this;
	this.clearList.setTransform(665.15,21.1);

	this.whatsPossible = new cjs.Text("Enter up to 1000 Names:", "19px 'Arial'");
	this.whatsPossible.name = "whatsPossible";
	this.whatsPossible.lineHeight = 23;
	this.whatsPossible.lineWidth = 249;
	this.whatsPossible.parent = this;
	this.whatsPossible.setTransform(287.55,21.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.whatsPossible},{t:this.clearList}]},2).wait(1));

	// sud_texts
	this.tNew = new cjs.Text("Save as...", "20px 'Arial'");
	this.tNew.name = "tNew";
	this.tNew.textAlign = "center";
	this.tNew.lineHeight = 24;
	this.tNew.lineWidth = 145;
	this.tNew.parent = this;
	this.tNew.setTransform(599.3,486.95);

	this.tUpdate = new cjs.Text("Update / Save", "20px 'Arial'");
	this.tUpdate.name = "tUpdate";
	this.tUpdate.textAlign = "center";
	this.tUpdate.lineHeight = 24;
	this.tUpdate.lineWidth = 144;
	this.tUpdate.parent = this;
	this.tUpdate.setTransform(446.95,486.95);

	this.tDelete = new cjs.Text("Delete", "20px 'Arial'");
	this.tDelete.name = "tDelete";
	this.tDelete.textAlign = "center";
	this.tDelete.lineHeight = 24;
	this.tDelete.lineWidth = 86;
	this.tDelete.parent = this;
	this.tDelete.setTransform(323.9,486.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tDelete},{t:this.tUpdate},{t:this.tNew}]}).wait(3));

	// textarea_bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(3,2,0,3).p("Ad3WUMg7tAAAMAAAgqqQADh5B3gEMA35AAAQB3AEADB5IAAAAQAAAxAAA9g");
	this.shape.setTransform(475.825,192.825);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2).to({_off:false},0).wait(1));

	// save_outlines
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#303030").ss(3,2,0,3).p("AHai6IVEAAQBBACAwA1QAvA3AABMQAABOgvA2QgwA2hBABI1EAAI3wAAIsGAAQhCgBgug2Qgxg2AAhOQAAhMAxg3QAug1BCgCIMGAAIAAF1AHai6IAAF1AwWi6IXwAA");
	this.shape_1.setTransform(475.65,498.325);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3));

	// save_buttons
	this.mc_delete = new lib.carrace_29();
	this.mc_delete.name = "mc_delete";
	this.mc_delete.setTransform(317,497.05,1,1,0,0,0,38.2,18.7);

	this.mc_save = new lib.carrace_28();
	this.mc_save.name = "mc_save";
	this.mc_save.setTransform(600.25,498.35,1,1,0,0,0,76.4,18.7);

	this.mc_update = new lib.carrace_27();
	this.mc_update.name = "mc_update";
	this.mc_update.setTransform(447.05,498.1,1,1,0,0,0,76.4,18.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.mc_update},{t:this.mc_save},{t:this.mc_delete}]}).wait(3));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AvSAUIAAgnIelAAIAAAng");
	this.shape_2.setTransform(574.575,336.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Av+AUIAAgnIf9AAIAAAng");
	this.shape_3.setTransform(378.375,335.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("A+pY9MAAAgv8QADh9B/ABMA5PAAAQB/gBADB+IAAAAIAABuMAAAAuNg");
	this.shape_4.setTransform(476.2,177);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AeqZRMAAAguNIAAhuIAAAAQgDh+h/ABMg5PAAAQh/gBgDB9MAAAAv8IgoAAMAAAgv9QADikCnAAMA5PAAAQCnAAADCmIAAAAIAABuMAAAAuNg");
	this.shape_5.setTransform(476.2,175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2}]}).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).wait(1));

	// Layer_5
	this.doneList = new cjs.Text("Done", "25px 'Arial'", "#FFFFFF");
	this.doneList.name = "doneList";
	this.doneList.textAlign = "center";
	this.doneList.lineHeight = 30;
	this.doneList.lineWidth = 440;
	this.doneList.parent = this;
	this.doneList.setTransform(475.85,351.6);
	this.doneList._off = true;

	this.timeline.addTween(cjs.Tween.get(this.doneList).wait(2).to({_off:false},0).wait(1));

	// Layer_6
	this.editList = new cjs.Text("Edit List", "25px 'Arial'", "#FFFFFF");
	this.editList.name = "editList";
	this.editList.textAlign = "center";
	this.editList.lineHeight = 30;
	this.editList.lineWidth = 440;
	this.editList.parent = this;
	this.editList.setTransform(475.85,353.2);
	this.editList._off = true;

	this.timeline.addTween(cjs.Tween.get(this.editList).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_7
	this.instance = new lib.carrace_30();
	this.instance.setTransform(475.5,366.9,1,1,0,0,0,223.7,25);
	this.instance._off = true;
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(2));

	// names_in_he_list
	this.namesInList = new cjs.Text("Names in List: 0", "22px 'Arial'");
	this.namesInList.name = "namesInList";
	this.namesInList.textAlign = "center";
	this.namesInList.lineHeight = 27;
	this.namesInList.lineWidth = 254;
	this.namesInList.parent = this;
	this.namesInList.setTransform(474.65,399.65);
	this.namesInList._off = true;

	this.timeline.addTween(cjs.Tween.get(this.namesInList).wait(1).to({_off:false},0).wait(2));

	// over_premium_white
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgKBTQAMgoAAgsQAAgqgLgnIAUAAIAAClg");
	this.shape_6.setTransform(700.1,368.1);
	this.shape_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1).to({_off:false},0).wait(2));

	// Layer_9
	this.premiumOver = new lib.carrace_31();
	this.premiumOver.name = "premiumOver";
	this.premiumOver.setTransform(829.7,365.85,1,1,0,0,0,131.8,50.1);

	this.timeline.addTween(cjs.Tween.get(this.premiumOver).wait(3));

	// edit_list
	this.dragBarCover = new lib.carrace_34();
	this.dragBarCover.name = "dragBarCover";
	this.dragBarCover.setTransform(475.4,382.45,1,1,0,0,0,230.4,45.4);
	this.dragBarCover._off = true;
	new cjs.ButtonHelper(this.dragBarCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.dragBarCover).wait(1).to({_off:false},0).wait(2));

	// tab_outline
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAtCjIAAhIIAAiAQADh8B+AAIGogBIAAABITSAAQCCAAAACCIAAB6IAABIgA+pCjIAAhIIAAiAQADh8B/AAITqAAIAAgBICbAAIAAABIEmAAQB9AAADB7IAACBIAABIg");
	this.shape_7.setTransform(476.2,325.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AeqCTIAAh8QAAiAiCAAIzSAAIAAgBImoABQh+gBgDB8IAACBIgpAAIAAiCQgDh6h9AAIkmAAIAAgBIibAAIAAABIzqAAQh/gBgDB8IAACBIgoAAIAAiCQADijCnAAIarAAQBvABAlBJQAnhJBvgBIZ6AAQCqABAACoIAAB8g");
	this.shape_8.setTransform(476.2,320.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7}]}).wait(3));

	// premium_for_numbers
	this.premium0 = new lib.carrace_35();
	this.premium0.name = "premium0";
	this.premium0.setTransform(524.05,368.6,1,1,0,0,0,175.8,25);
	this.premium0.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.premium0).to({_off:true},1).wait(2));

	// max_number
	this.showMax = new cjs.Text("100", "20px 'Arial'", "#FFFFFF");
	this.showMax.name = "showMax";
	this.showMax.textAlign = "center";
	this.showMax.lineHeight = 24;
	this.showMax.lineWidth = 59;
	this.showMax.parent = this;
	this.showMax.setTransform(672.15,357.1);

	this.timeline.addTween(cjs.Tween.get(this.showMax).to({_off:true},1).wait(2));

	// ownLogo
	this.ownLogoPromo = new lib.carrace_36();
	this.ownLogoPromo.name = "ownLogoPromo";
	this.ownLogoPromo.setTransform(474.9,433.6,1,1,0,0,0,134,18.6);
	this.ownLogoPromo.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.ownLogoPromo).to({_off:true},2).wait(1));

	// tickcross
	this.tickcross = new lib.carrace_37();
	this.tickcross.name = "tickcross";
	this.tickcross.setTransform(345.35,403.1);

	this.timeline.addTween(cjs.Tween.get(this.tickcross).to({_off:true},1).wait(2));

	// Show_Race_Numbers
	this.showRaceNumbers = new cjs.Text("Show Race Numbers:", "20px 'Arial'");
	this.showRaceNumbers.name = "showRaceNumbers";
	this.showRaceNumbers.textAlign = "center";
	this.showRaceNumbers.lineHeight = 24;
	this.showRaceNumbers.lineWidth = 216;
	this.showRaceNumbers.parent = this;
	this.showRaceNumbers.setTransform(460.95,401.9);

	this.timeline.addTween(cjs.Tween.get(this.showRaceNumbers).wait(3));

	// slider
	this.bg = new lib.carrace_41();
	this.bg.name = "bg";
	this.bg.setTransform(477.05,356.7,1,1,0,0,0,236.2,50);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(3));

	// bg
	this.listCover = new lib.carrace_12();
	this.listCover.name = "listCover";
	this.listCover.setTransform(470.6,264.8,1,1,0,0,0,475.6,270.8);
	this.listCover._off = true;
	new cjs.ButtonHelper(this.listCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.listCover).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-6,951.2,541.5);


(lib.carrace_14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.carrace_15();
	this.instance.setTransform(347.7,18.5,1,1,0,0,0,367.7,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.resizable = new lib.carrace_16();
	this.resizable.name = "resizable";
	this.resizable.setTransform(-1.45,18.8,0.05,1,0,0,0,-1,21.4);

	this.timeline.addTween(cjs.Tween.get(this.resizable).wait(1));

	// Layer_3
	this.instance_1 = new lib.carrace_17();
	this.instance_1.setTransform(348.55,18.8,1,1,0,0,0,350,21.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_14, new cjs.Rectangle(-20,-20,735.4,76.9), null);


(lib.carrace_13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.bar = new lib.carrace_14();
	this.bar.name = "bar";
	this.bar.setTransform(459.65,260.85,1,1,0,0,0,347.7,18.4);

	this.timeline.addTween(cjs.Tween.get(this.bar).wait(1));

	// bg
	this.instance = new lib.carrace_18();
	this.instance.setTransform(471,265,1,1,0,0,0,471,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_13, new cjs.Rectangle(-4,-4,951,540), null);


(lib.carrace_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgJA0IAAgUIATAAIAAAUgAgJgfIAAgUIATAAIAAAUg");
	this.shape.setTransform(-5.2,13.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgCBEQgFgDgCgFQgCgFAAgQIAAg7IgNAAIAAgNIANAAIAAgaIAQgLIAAAlIASAAIAAANIgSAAIAAA8IABAKQAAAAABABQAAAAAAAAQABABAAAAQABAAAAABQACABAEAAIAIAAIACAPIgNACQgJAAgFgDg");
	this.shape_1.setTransform(-10.675,12.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AglAuQgKgJAAgNQAAgHAEgGQADgHAGgEQAGgCAHgCIAPgDQAVgDAKgDIAAgFQAAgKgFgFQgHgGgNAAQgMAAgGAFQgFAEgDALIgRgCQACgLAFgHQAGgHAKgEQAKgDAMAAQAOAAAIADQAIADAEAFQAEAEACAIIAAAQIAAAWQAAAZACAGQABAHADAGIgSAAQgDgGgBgHQgKAIgJAEQgIADgKAAQgRAAgJgIgAgDAGQgLACgEACQgFACgCAEQgDADAAAFQAAAHAGAFQAFAEAKAAQAJAAAIgEQAIgFAEgHQADgGAAgMIAAgGQgKAEgSACg");
	this.shape_2.setTransform(-19.175,13.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgiAoQgNgOAAgZQAAgZAOgPQANgOAVAAQAUAAANAOQAOAOAAAZIAAAEIhNAAQABARAJAKQAJAJAMAAQAJAAAHgFQAHgGAEgLIASADQgEAQgMAIQgLAJgTAAQgVAAgOgOgAgTgfQgIAIgBAOIA5AAQgBgNgGgHQgIgKgNAAQgLAAgJAIg");
	this.shape_3.setTransform(-30.225,13.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgsBJIAAiOIAQAAIAAANQAGgIAHgEQAHgEAKAAQAMAAAKAHQALAHAFAMQAFANAAAPQAAAQgFALQgGANgLAHQgLAHgMAAQgIAAgGgEQgIgEgEgFIAAAygAgTgvQgJAKAAAUQAAATAIAKQAIAJAMAAQAKAAAJgKQAJgKgBgTQABgUgJgKQgIgKgLAAQgKAAgJALg");
	this.shape_4.setTransform(-41.05,15.625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgiAoQgNgOAAgZQAAgZAOgPQANgOAVAAQAUAAANAOQAOAOAAAZIAAAEIhNAAQABARAJAKQAJAJAMAAQAJAAAHgFQAHgGAEgLIASADQgEAQgMAIQgLAJgTAAQgVAAgOgOgAgTgfQgIAIgBAOIA5AAQgBgNgGgHQgIgKgNAAQgLAAgJAIg");
	this.shape_5.setTransform(-52.425,13.775);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AAnBIIgTgfIgNgTQgGgHgDgCQgEgDgFgBIgKgBIgWAAIAABAIgTAAIAAiOIA+AAQAUgBAKAEQAKAEAFAKQAGAKAAAMQAAAPgJAKQgKAKgVACQAIAEAEADQAIAIAHALIAZAogAgrgHIApAAQAMAAAHgDQAHgDAEgGQAEgFAAgHQAAgLgHgHQgIgGgQAAIgsAAg");
	this.shape_6.setTransform(-64.525,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(2));

	// Layer_1
	this.instance = new lib.carrace_6();
	this.instance.setTransform(14.25,12.1,1,1,0,0,0,10.7,7.9);

	this.instance_1 = new lib.carrace_7();
	this.instance_1.setTransform(35.65,12.05,1,1,0,0,0,10.7,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// Layer_2
	this.instance_2 = new lib.carrace_8();
	this.instance_2.setTransform(38.2,12.2,1,1,0,0,0,10.5,10.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:13},1).wait(1));

	// Layer_3
	this.instance_3 = new lib.carrace_9();
	this.instance_3.setTransform(25.1,12.2,1,1,0,0,0,25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-74.4,-1.1,124.60000000000001,26.3);


(lib.carrace_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_3
	this.instance = new lib.carrace_3();
	this.instance.setTransform(20,20,1,1,0,0,0,20,20);

	this.instance_1 = new lib.carrace_4();
	this.instance_1.setTransform(20,20,1,1,0,0,0,20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,40,40);


(lib.carrace_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.previewSound = new lib.carrace_2();
	this.previewSound.name = "previewSound";
	this.previewSound.setTransform(595.45,165.2,1,1,0,0,0,20,20);
	this.previewSound.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.previewSound).wait(1));

	// looponoff
	this.nsLenLoop = new lib.carrace_5();
	this.nsLenLoop.name = "nsLenLoop";
	this.nsLenLoop.setTransform(599.75,208.85,1,1,0,0,0,25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.nsLenLoop).wait(1));

	// txt
	this.info = new cjs.Text("", "25px 'Arial'");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 30;
	this.info.lineWidth = 320;
	this.info.parent = this;
	this.info.setTransform(465.55,226.05);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// txtinput
	this.titleInput = new lib.an_TextInput({'id': 'titleInput', 'value':'', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.titleInput.name = "titleInput";
	this.titleInput.setTransform(311.75,140.05,3.0354,2.2432,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.titleInput).wait(1));

	// combo
	this.selectDrop = new lib.an_ComboBox({'id': 'selectDrop', 'label':'', 'items':'dummy, dummy, items, 2, label, 0, , , data, 0, , , 0', 'value':'0', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.selectDrop.name = "selectDrop";
	this.selectDrop.setTransform(463.5,164.5,3.0355,2.2432,0,0,0,50,11);

	this.timeline.addTween(cjs.Tween.get(this.selectDrop).wait(1));

	// buttons
	this.grc_set = new lib.carrace_10();
	this.grc_set.name = "grc_set";
	this.grc_set.setTransform(469.7,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_set, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.grc_cancel = new lib.carrace_10();
	this.grc_cancel.name = "grc_cancel";
	this.grc_cancel.setTransform(303.2,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_cancel, 0, 1, 2, false, new lib.carrace_10(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.grc_cancel},{t:this.grc_set}]}).wait(1));

	// bg1
	this.instance = new lib.carrace_11();
	this.instance.setTransform(463.3,261.45,1,1,0,0,0,174.4,135.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg0
	this.saveCover = new lib.carrace_12();
	this.saveCover.name = "saveCover";
	this.saveCover.setTransform(470.6,268.8,1,1,0,0,0,475.6,270.8);
	new cjs.ButtonHelper(this.saveCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.saveCover).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carrace_1, new cjs.Rectangle(-5,-2,951.2,541.5), null);


(lib.alarmclockmode = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.clockicon();
	this.instance.setTransform(10.7,11.9,1,1,0,0,0,10.7,11.9);

	this.text = new cjs.Text("Alarm Clock Mode!", "12px 'Arial'", "#5E5F68");
	this.text.lineHeight = 14;
	this.text.lineWidth = 104;
	this.text.parent = this;
	this.text.setTransform(25.05,5.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alarmclockmode, new cjs.Rectangle(0,0,130.8,23.8), null);


(lib.Symbol113 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.farmbgi1();
	this.instance.setTransform(519.3,291.55,1,1,0,0,0,471.5,266.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.instance_1 = new lib.farmbgi1();
	this.instance_1.setTransform(1547.3,291.55,1,1,0,0,0,471.5,266.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol113, new cjs.Rectangle(0.4,60,2064.2,724.8), null);


(lib.os_ingametimer1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// clock
	this.clock = new lib.clockfortimer();
	this.clock.name = "clock";
	this.clock.setTransform(-53.6,114.05,1,1,0,0,0,17.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// Layer_5
	this.mls = new cjs.Text("000 ", "20px 'Arial'");
	this.mls.name = "mls";
	this.mls.textAlign = "right";
	this.mls.lineHeight = 23;
	this.mls.lineWidth = 42;
	this.mls.parent = this;
	this.mls.setTransform(208.9,91.75);

	this.timeline.addTween(cjs.Tween.get(this.mls).wait(1));

	// race again
	this.nextRace = new lib.nextRace();
	this.nextRace.name = "nextRace";
	this.nextRace.setTransform(-243.65,17.65);
	this.nextRace.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.nextRace).wait(1));

	// Layer_3
	this.info = new cjs.Text("00:00:00", "74px 'Arial'");
	this.info.name = "info";
	this.info.lineHeight = 83;
	this.info.lineWidth = 317;
	this.info.parent = this;
	this.info.setTransform(-74.85,24);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// text
	this.tClear = new cjs.Text("Clear", "22px 'Arial'");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-144.5,76);

	this.tStart = new cjs.Text("Start", "22px 'Arial'");
	this.tStart.name = "tStart";
	this.tStart.textAlign = "center";
	this.tStart.lineHeight = 25;
	this.tStart.lineWidth = 88;
	this.tStart.parent = this;
	this.tStart.setTransform(-144,35.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tStart},{t:this.tClear}]}).wait(1));

	// nostoppingnow
	this.alarmWarning_mc = new lib.timerclockbgNoStop();
	this.alarmWarning_mc.name = "alarmWarning_mc";
	this.alarmWarning_mc.setTransform(-140.45,39.5,1,1,0,0,0,50.9,13);
	this.alarmWarning_mc.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.alarmWarning_mc).wait(1));

	// Layer_2
	this.bClear = new lib.os_Symbol1();
	this.bClear.name = "bClear";
	this.bClear.setTransform(-144.5,88.5,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bClear, 0, 1, 2, false, new lib.os_Symbol1(), 3);

	this.bStart = new lib.os_Symbol1();
	this.bStart.name = "bStart";
	this.bStart.setTransform(-143.5,49.55,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bStart, 0, 1, 2, false, new lib.os_Symbol1(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bStart},{t:this.bClear}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ingametimer1, new cjs.Rectangle(-245.1,17.2,489.1,98.89999999999999), null);


(lib.os_dragBarButton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.txt = new cjs.Text("", "25px 'Arial'", "#FFFFFF");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 30;
	this.txt.lineWidth = 46;
	this.txt.parent = this;
	this.txt.setTransform(24.8,11.45);

	this.timeline.addTween(cjs.Tween.get(this.txt).wait(1));

	// Layer_1
	this.circle = new lib.os_Symbol49();
	this.circle.name = "circle";
	this.circle.setTransform(25.1,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.circle).wait(1));

	// Layer_3
	this.bigShow = new lib.os_bigDragShow();
	this.bigShow.name = "bigShow";
	this.bigShow.setTransform(25,-36.85,1,1,0,0,0,50,33.5);
	this.bigShow.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.bigShow).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_dragBarButton, new cjs.Rectangle(-27,-72.3,104,122.3), null);


(lib.Hen = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"waiting":0,"run":11,"win":41,"lose":87};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_10 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_40 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_86 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_95 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(10).call(this.frame_10).wait(30).call(this.frame_40).wait(46).call(this.frame_86).wait(9).call(this.frame_95).wait(1));

	// numno
	this.no = new lib.numnumnum();
	this.no.name = "no";
	this.no.setTransform(-155.75,-184.95,1,1,0,0,0,41.6,32.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(96));

	// chickenWing
	this.chickenWingRight = new lib.farmrc11();
	this.chickenWingRight.name = "chickenWingRight";
	this.chickenWingRight.setTransform(-49.1,-85.1,1,1,0,0,0,68,10.2);

	this.timeline.addTween(cjs.Tween.get(this.chickenWingRight).wait(11).to({regX:68.2,regY:10.3,rotation:29.2341,x:-49,y:-104.95},7).to({regX:68,regY:10.2,rotation:0,x:-49.1,y:-85.1},8).to({regX:68.2,rotation:30.4403,x:-48.9,y:-105},7).to({regX:68,rotation:0,x:-49.1,y:-85.1},7).wait(1).to({rotation:36.7145,x:-49.05,y:-115.1},9).to({regX:68.1,regY:10.3,rotation:-16.1856,x:-49,y:-125},7).to({regX:68.2,regY:10.2,rotation:41.9285,x:-48.9,y:-115},7).to({regX:68,rotation:0,x:-49.1,y:-125.1},7).to({rotation:36.7145,x:-49.05,y:-115.1},8).to({rotation:0,x:-49.1,y:-85.1},7).wait(1).to({y:-50.1},8).wait(1));

	// chickenLegRight
	this.chickenLegRight = new lib.farmrc10();
	this.chickenLegRight.name = "chickenLegRight";
	this.chickenLegRight.setTransform(-82.3,-50.65,1,1,0,0,0,51.7,7.9);

	this.timeline.addTween(cjs.Tween.get(this.chickenLegRight).wait(11).to({rotation:54.9849,x:-82.35,y:-70.65},7).to({rotation:0,x:-82.3,y:-50.65},8).to({regX:51.6,regY:8,rotation:-49.2244,x:-82.25,y:-70.65},7).to({regX:51.7,regY:7.9,rotation:0,x:-82.3,y:-50.65},7).wait(1).to({regX:51.8,rotation:41.9669,x:-82.35,y:-80.65},9).to({y:-90.65},7).to({y:-80.65},7).to({y:-90.65},7).to({y:-80.65},8).to({regX:51.7,rotation:0,x:-82.3,y:-50.65},7).wait(1).to({rotation:-80.9646,x:-82.25,y:-15.75},8).wait(1));

	// chickenHead
	this.chickenHead = new lib.farmrc8();
	this.chickenHead.name = "chickenHead";
	this.chickenHead.setTransform(-43.75,-114.65,1,1,0,0,0,32.9,98.9);

	this.timeline.addTween(cjs.Tween.get(this.chickenHead).to({y:-109.65},5).to({y:-114.65},5).wait(1).to({regY:98.8,rotation:12.7461,y:-134.7},7).to({y:-114.7},8).to({y:-134.7},7).to({regY:98.9,rotation:0,y:-114.65},7).wait(1).to({rotation:17.2444,y:-144.6},9).to({regY:99,rotation:10.2557,y:-154.45},7).to({regY:98.9,rotation:17.2444,y:-144.6},7).to({y:-154.6},7).to({y:-144.6},8).to({rotation:0,y:-114.65},7).wait(1).to({rotation:21.7251,y:-79.6},8).wait(1));

	// chickenBody
	this.chickenBody = new lib.farmrc7();
	this.chickenBody.name = "chickenBody";
	this.chickenBody.setTransform(-78.45,-96.3,1,1,0,0,0,75.6,61.6);

	this.timeline.addTween(cjs.Tween.get(this.chickenBody).wait(11).to({y:-116.3},7).to({y:-96.3},8).to({y:-116.3},7).to({y:-96.3},7).wait(1).to({y:-126.3},9).to({y:-136.3},7).to({y:-126.3},7).to({y:-136.3},7).to({y:-126.3},8).to({y:-96.3},7).wait(1).to({y:-61.3},8).wait(1));

	// chickenWingLeft
	this.chickenWingLeft = new lib.farmrc11();
	this.chickenWingLeft.name = "chickenWingLeft";
	this.chickenWingLeft.setTransform(-49.1,-85.1,1,1,0,0,0,68,10.2);

	this.timeline.addTween(cjs.Tween.get(this.chickenWingLeft).wait(11).to({regX:68.1,rotation:38.9526,x:-49,y:-105.05},7).to({regX:68,rotation:0,x:-49.1,y:-85.1},8).to({rotation:41.2083,y:-105.1},7).to({rotation:0,y:-85.1},7).wait(1).to({regX:68.1,rotation:52.6951,x:-49.05,y:-115.05},9).to({regX:68,rotation:0,x:-49.1,y:-125.1},7).to({regX:68.1,rotation:54.4444,x:-49.05,y:-115},7).to({regX:68,rotation:0,x:-49.1,y:-125.1},7).to({regX:68.1,rotation:52.6951,x:-49.05,y:-115.05},8).to({regX:68,rotation:0,x:-49.1,y:-85.1},7).wait(1).to({y:-50.1},8).wait(1));

	// chickenLegLeft
	this.chickenLegLeft = new lib.farmrc9();
	this.chickenLegLeft.name = "chickenLegLeft";
	this.chickenLegLeft.setTransform(-68.7,-55.05,1,1,0,0,0,19.4,7.5);

	this.timeline.addTween(cjs.Tween.get(this.chickenLegLeft).wait(11).to({regY:7.6,rotation:-43.6893,x:-68.65,y:-74.95},7).to({regY:7.5,rotation:0,x:-68.7,y:-55.05},8).to({rotation:56.7037,y:-75.05},7).to({rotation:0,y:-55.05},7).wait(1).to({regY:7.6,rotation:29.7328,y:-85},9).to({y:-95},7).to({y:-85},7).to({y:-95},7).to({y:-85},8).to({regY:7.5,rotation:0,y:-55.05},7).wait(1).to({regX:19.3,regY:7.7,rotation:-78.4461,x:-68.55,y:-19.9},8).wait(1));

	// shadow
	this.instance = new lib.farmrc60();
	this.instance.setTransform(-79.95,-2.9,1,1,0,0,0,54.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({scaleX:0.7064,x:-79.9},7).to({scaleX:1,x:-79.95},8).to({regX:54.6,regY:11.6,scaleX:0.7248,x:-79.9,y:-2.8},7).to({regX:54.5,regY:11.5,scaleX:1,x:-79.95,y:-2.9},7).wait(1).to({regY:11.6,scaleX:0.8899,x:-79.9,y:-2.8},9).to({regY:11.7,scaleX:0.7428,scaleY:0.7397,x:-79.95},7).to({regY:11.6,scaleX:0.8899,scaleY:1,x:-79.9},7).to({regY:11.7,scaleX:0.7428,scaleY:0.7397,x:-79.95},7).to({regY:11.6,scaleX:0.8899,scaleY:1,x:-79.9},8).to({regY:11.5,scaleX:1,x:-79.95,y:-2.9},7).wait(1).to({regY:11.6,scaleX:1.4404,y:-2.8},8).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-197.5,-254.5,221.8,272);


(lib.Goat = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"waiting":0,"run":15,"win":43,"lose":77};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_14 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_42 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_76 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_85 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(28).call(this.frame_42).wait(34).call(this.frame_76).wait(9).call(this.frame_85).wait(1));

	// numno
	this.no = new lib.numnumnum();
	this.no.name = "no";
	this.no.setTransform(-209.25,-254.75,1,1,0,0,0,41.6,32.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(86));

	// goatHead
	this.goatHead = new lib.farmrc38();
	this.goatHead.name = "goatHead";
	this.goatHead.setTransform(-30.55,-199.4,1,1,0,0,0,75.3,133.6);

	this.timeline.addTween(cjs.Tween.get(this.goatHead).to({regX:75.4,regY:133.5,rotation:15.2373,x:-30.5,y:-199.45},7).to({regX:75.3,regY:133.6,rotation:0,x:-30.55,y:-199.4},7).wait(1).to({rotation:-3.9539,x:-30.6,y:-194.4},4).to({regX:75.4,rotation:6.2054,x:-30.45,y:-203.35},6).to({rotation:-3.4529,y:-199.45},5).to({regX:75.3,regY:133.7,rotation:-7.9129,x:-30.5,y:-196.3},4).to({regY:133.5,rotation:6.9517,y:-205.5},4).to({regY:133.6,rotation:0,x:-30.55,y:-199.4},4).wait(1).to({regX:75.4,rotation:-13.9535,x:-30.5,y:-219.45},8).to({regX:75.3,rotation:0,x:-30.55,y:-199.4},9).to({regX:75.4,rotation:-22.7278,x:-30.45,y:-229.55},8).to({regX:75.3,rotation:0,x:-30.55,y:-199.4},8).wait(1).to({regX:75.4,rotation:18.0153,x:-29.65,y:-135.6},8).wait(1));

	// goatLegLowerBackRight
	this.goatLegLowerBackRight = new lib.farmrc40();
	this.goatLegLowerBackRight.name = "goatLegLowerBackRight";
	this.goatLegLowerBackRight.setTransform(-199.8,-58.05,1,1,0,0,0,14.2,12.1);

	this.timeline.addTween(cjs.Tween.get(this.goatLegLowerBackRight).wait(15).to({rotation:20.2425,x:-224.2,y:-63.85},4).to({rotation:28.4656,x:-232.85,y:-68.45},6).to({rotation:-31.4669,x:-199.8,y:-58.05},5).to({rotation:-17.2032,x:-177.95,y:-60.15},4).wait(4).to({rotation:0,x:-199.8,y:-58.05},4).wait(1).to({rotation:-46.7542,x:-159.4,y:-83.1},8).to({rotation:0,x:-199.8,y:-58.05},9).to({rotation:-49.5337,x:-230.85,y:-98.6},8).to({rotation:0,x:-199.8,y:-58.05},8).wait(1).to({regY:12,rotation:80.9795,x:-262.4,y:-55.65},8).wait(1));

	// goatLegUpperBackRight
	this.goatLegUpperBackRight = new lib.farmrc44();
	this.goatLegUpperBackRight.name = "goatLegUpperBackRight";
	this.goatLegUpperBackRight.setTransform(-191.6,-137.4,1,1,0,0,0,26.6,10.7);

	this.timeline.addTween(cjs.Tween.get(this.goatLegUpperBackRight).wait(15).to({regX:26.7,rotation:20.2425,x:-188.95,y:-135.35},4).to({regY:10.6,rotation:28.4656,x:-187.8,y:-134.3},6).to({regX:26.6,regY:10.7,rotation:0,x:-191.6,y:-137.4},5).to({regX:26.7,rotation:-17.2032,x:-193.5,y:-138.4},4).wait(4).to({regX:26.6,rotation:0,x:-191.6,y:-137.4},4).wait(1).to({rotation:-29.758,x:-191.7,y:-156.05},8).to({rotation:0,x:-191.6,y:-137.4},9).to({regX:26.7,rotation:24.6989,x:-190.15,y:-167.4},8).to({regX:26.6,rotation:0,x:-191.6,y:-137.4},8).wait(1).to({regX:26.7,regY:10.6,rotation:80.9795,x:-182.75,y:-59.9},8).wait(1));

	// goatTail
	this.goatTail = new lib.farmrc47();
	this.goatTail.name = "goatTail";
	this.goatTail.setTransform(-220.65,-180.25,1,1,0,0,0,47.3,22.9);

	this.timeline.addTween(cjs.Tween.get(this.goatTail).to({regX:47.4,rotation:7.7133,x:-220.55},3).to({regX:47.3,rotation:-12.9658,x:-220.6,y:-180.3},4).to({rotation:16.959,x:-220.7,y:-180.25},3).to({rotation:0,x:-220.65},4).wait(1).to({regX:47.4,scaleX:0.9999,scaleY:0.9999,rotation:-25.1503,x:-220.55,y:-177.65},2).to({rotation:38.425,x:-220.6,y:-175.15},2).to({rotation:-34.6715,x:-220.5,y:-179.75},3).to({regX:47.3,scaleX:1,scaleY:1,rotation:35.5342,x:-220.75,y:-184.15},3).to({regX:47.4,rotation:-36.1647,x:-220.6,y:-182.4},2).to({regX:47.3,rotation:35.2169,x:-220.75,y:-180.2},3).to({regX:47.4,regY:23,scaleX:0.9999,scaleY:0.9999,rotation:-42.7422,x:-220.5,y:-178.6},2).to({regY:22.9,scaleX:1,scaleY:1,rotation:37.5057,x:-220.65,y:-177.3},2).to({rotation:-35.906,x:-220.6,y:-181.7},2).to({regX:47.5,scaleX:0.9999,scaleY:0.9999,rotation:37.5111,x:-220.55,y:-186.15},2).to({regX:47.4,rotation:-31.162,x:-220.6,y:-183.2},2).to({regX:47.3,scaleX:1,scaleY:1,rotation:0,x:-220.65,y:-180.25},2).wait(1).to({rotation:-54.9412,x:-220.7,y:-187.75},3).to({regY:23,scaleX:0.9999,scaleY:0.9999,rotation:48.7096,x:-220.75,y:-192.6},2).to({regX:47.4,regY:22.9,scaleX:1,scaleY:1,rotation:-38.2122,x:-220.65,y:-200.2},3).to({rotation:29.4705,y:-191.3},4).to({regX:47.5,scaleX:0.9999,scaleY:0.9999,rotation:-45.047,x:-220.7,y:-186.85},2).to({regX:47.4,scaleX:1,scaleY:1,rotation:63.4584,y:-180.2},3).to({regX:47.3,rotation:-54.711,y:-195.25},4).to({regX:47.4,rotation:46.7059,x:-220.65,y:-210.2},4).to({rotation:-49.7435,x:-220.55,y:-199},3).to({regY:23,scaleX:0.9999,scaleY:0.9999,rotation:34.3873,x:-220.65,y:-191.4},2).to({regX:47.3,regY:22.9,scaleX:1,scaleY:1,rotation:0,y:-180.25},3).wait(1).to({regX:47.2,rotation:-59.0304,x:-219.9,y:-160.2},2).to({regX:47.3,scaleX:0.9999,scaleY:0.9999,rotation:39.4979,x:-218.65,y:-130.15},3).to({regX:47.4,scaleX:1,scaleY:1,rotation:-56.8793,x:-217.45,y:-100.25},3).wait(1));

	// goatLegLowerFrontRight
	this.goatLegLowerFrontRight = new lib.farmrc42();
	this.goatLegLowerFrontRight.name = "goatLegLowerFrontRight";
	this.goatLegLowerFrontRight.setTransform(-63.4,-53.75,1,1,0,0,0,14.3,10.6);

	this.timeline.addTween(cjs.Tween.get(this.goatLegLowerFrontRight).wait(19).to({rotation:18.7169,x:-74.75,y:-55.9},6).to({rotation:0,x:-63.4,y:-53.75},5).to({regY:10.7,rotation:-8.9897,x:-25.75,y:-76.35},4).to({scaleX:0.9999,scaleY:0.9999,rotation:-45.9732,x:-32.25,y:-66.5},4).to({regY:10.6,scaleX:1,scaleY:1,rotation:0,x:-63.4,y:-53.75},4).wait(1).to({regY:10.7,scaleX:0.9999,scaleY:0.9999,rotation:-15.7355,x:-28.95,y:-95},8).to({regY:10.6,scaleX:1,scaleY:1,rotation:0,x:-63.4,y:-53.75},9).to({regX:14.5,rotation:56.6499,x:-84.85,y:-93.15},8).to({regX:14.3,rotation:0,x:-63.4,y:-53.75},8).wait(1).to({rotation:-90.9058,x:-3.35,y:-31.25},8).wait(1));

	// goatLegUpperFrontRight
	this.goatLegUpperFrontRight = new lib.farmrc46();
	this.goatLegUpperFrontRight.name = "goatLegUpperFrontRight";
	this.goatLegUpperFrontRight.setTransform(-58.2,-93.25,1,1,0,0,0,17.6,9);

	this.timeline.addTween(cjs.Tween.get(this.goatLegUpperFrontRight).wait(19).to({rotation:18.7169,x:-57.2,y:-91.7},6).to({rotation:0,x:-58.2,y:-93.25},5).to({regX:17.5,regY:9.1,rotation:-75.1807,x:-62.4,y:-91.4},4).to({rotation:-56.7214,x:-62.45,y:-92.5},4).to({regX:17.6,regY:9,rotation:0,x:-58.2,y:-93.25},4).wait(1).to({rotation:-73.6866,x:-65.35,y:-111.15},8).to({rotation:0,x:-58.2,y:-93.25},9).to({rotation:35.4435,x:-57.85,y:-122.4},8).to({rotation:0,x:-58.2,y:-93.25},8).wait(1).to({regX:17.5,regY:9.1,rotation:-90.9058,x:-42.85,y:-35.75},8).wait(1));

	// goatBody
	this.goatBody = new lib.farmrc37();
	this.goatBody.name = "goatBody";
	this.goatBody.setTransform(-114.85,-147.15,1,1,0,0,0,105.5,75.2);

	this.timeline.addTween(cjs.Tween.get(this.goatBody).wait(15).to({y:-142.15},4).to({y:-151.15},6).to({y:-147.15},5).to({y:-144.15},4).to({y:-153.15},4).to({y:-147.15},4).wait(1).to({y:-167.15},8).to({y:-147.15},9).to({y:-177.15},8).to({y:-147.15},8).wait(1).to({rotation:-4.9554,x:-109.25,y:-76.35},8).wait(1));

	// goatLegUpperBackLeft
	this.goatLegUpperBackLeft = new lib.farmrc43();
	this.goatLegUpperBackLeft.name = "goatLegUpperBackLeft";
	this.goatLegUpperBackLeft.setTransform(-178.4,-144.25,1,1,0,0,0,28.7,38.6);

	this.timeline.addTween(cjs.Tween.get(this.goatLegUpperBackLeft).wait(15).to({y:-139.25},4).to({rotation:-13.4544,x:-179.05,y:-145.9},6).to({rotation:0,x:-178.4,y:-144.25},5).to({regX:28.8,rotation:17.2629,x:-175.9,y:-144.5},4).to({rotation:25.4691,x:-175.95,y:-142.7},4).to({regX:28.7,rotation:0,x:-178.4,y:-144.25},4).wait(1).to({regX:28.8,rotation:52.9379,x:-177.25,y:-160.5},8).to({regX:28.7,rotation:0,x:-178.4,y:-144.25},9).to({rotation:-16.1928,x:-179.65,y:-175},8).to({rotation:0,x:-178.4,y:-144.25},8).wait(1).to({regX:28.8,regY:38.5,rotation:80.9795,x:-173.95,y:-47.95},8).wait(1));

	// goatLegLowerBackLeft
	this.goatLegLowerBackLeft = new lib.farmrc39();
	this.goatLegLowerBackLeft.name = "goatLegLowerBackLeft";
	this.goatLegLowerBackLeft.setTransform(-186.6,-67.35,1,1,0,0,0,15.4,12.8);

	this.timeline.addTween(cjs.Tween.get(this.goatLegLowerBackLeft).wait(19).to({regY:12.9,rotation:-13.4544,x:-169.1,y:-69.1},6).to({regY:12.8,rotation:0,x:-186.6,y:-67.35},5).to({regX:15.5,regY:13,rotation:17.2629,x:-206.6,y:-73.35},4).to({regY:12.9,rotation:25.4691,x:-216.45,y:-76.75},4).to({regX:15.4,regY:12.8,rotation:0,x:-186.6,y:-67.35},4).wait(1).to({regX:15.5,regY:12.9,scaleX:0.9999,scaleY:0.9999,rotation:-28.0385,x:-243.6,y:-120.65},8).to({regX:15.4,regY:12.8,scaleX:1,scaleY:1,rotation:0,x:-186.6,y:-67.35},9).to({regY:13,rotation:-46.3942,x:-166,y:-98.7},8).to({regY:12.8,rotation:0,x:-186.6,y:-67.35},8).wait(1).to({regX:15.6,rotation:80.9795,x:-251.25,y:-43.95},8).wait(1));

	// goatLegUpperFrontLeft
	this.goatLegUpperFrontLeft = new lib.farmrc45();
	this.goatLegUpperFrontLeft.name = "goatLegUpperFrontLeft";
	this.goatLegUpperFrontLeft.setTransform(-48.8,-100.05,1,1,0,0,0,15,12.2);

	this.timeline.addTween(cjs.Tween.get(this.goatLegUpperFrontLeft).wait(15).to({rotation:-45.4476,x:-49.3,y:-101.25},4).wait(6).to({rotation:0,x:-48.8,y:-100.05},5).wait(4).to({rotation:19.9493,x:-47.8,y:-100.4},4).to({rotation:0,x:-48.8,y:-100.05},4).wait(1).to({rotation:42.4918,x:-49.2,y:-119.65},8).to({rotation:0,x:-48.8,y:-100.05},9).to({rotation:-79.961,x:-55.45,y:-130.6},8).to({rotation:0,x:-48.8,y:-100.05},8).wait(1).to({regX:14.9,regY:12.3,rotation:-90.9058,x:-49.75,y:-45.05},8).wait(1));

	// goatLegLowerFrontLeft
	this.goatLegLowerFrontLeft = new lib.farmrc41();
	this.goatLegLowerFrontLeft.name = "goatLegLowerFrontLeft";
	this.goatLegLowerFrontLeft.setTransform(-50.4,-63.05,1,1,0,0,0,13.9,11.3);

	this.timeline.addTween(cjs.Tween.get(this.goatLegLowerFrontLeft).wait(15).to({regX:14.1,regY:11.5,rotation:4.7432,x:-23.9,y:-74.05},4).to({scaleX:0.9999,scaleY:0.9999,rotation:-41.9928,x:-23.85,y:-74.15},6).to({regX:13.9,regY:11.3,scaleX:1,scaleY:1,rotation:0,x:-50.4,y:-63.05},5).wait(4).to({regX:14,rotation:19.9493,x:-61.85,y:-66.1},4).to({regX:13.9,rotation:0,x:-50.4,y:-63.05},4).wait(1).to({regX:14,rotation:42.4918,x:-75.3,y:-93.4},8).to({regX:13.9,rotation:0,x:-50.4,y:-63.05},9).to({regX:14,rotation:9.2588,x:-19.15,y:-122.65},8).to({regX:13.9,rotation:0,x:-50.4,y:-63.05},8).wait(1).to({regX:13.8,rotation:-90.9058,x:-12.8,y:-44.05},8).wait(1));

	// shadow
	this.instance = new lib.farmrc60();
	this.instance.setTransform(-122.7,-8.9,1.9358,1.4348,0,0,0,54.6,11.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15).to({scaleX:2.1564},4).to({scaleX:1.7881,x:-122.65},6).to({scaleX:1.9358,x:-122.7},5).to({scaleX:2.1564},4).to({scaleX:1.7525,x:-122.65},4).to({scaleX:1.9358,x:-122.7},4).wait(1).to({scaleX:1.6973,scaleY:0.917},8).to({scaleX:1.9358,scaleY:1.4348},9).to({scaleX:1.5497,scaleY:0.8297,x:-122.75,y:-8.95},8).to({scaleX:1.9358,scaleY:1.4348,x:-122.7,y:-8.9},8).wait(1).to({regX:54.5,scaleX:3.5471,x:-123.05},8).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-316.3,-368.7,415.1,376.3);


(lib.farmrc64 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.main_more_52 = new lib.Symbol101();
	this.main_more_52.name = "main_more_52";
	this.main_more_52.setTransform(183,103.95,1,1,0,0,0,3.1,9.2);

	this.timeline.addTween(cjs.Tween.get(this.main_more_52).wait(1));

	// Layer_2
	this.main_more_53 = new lib.Symbol102();
	this.main_more_53.name = "main_more_53";
	this.main_more_53.setTransform(194.65,102.4,1,1,0,0,0,2.7,7.9);

	this.timeline.addTween(cjs.Tween.get(this.main_more_53).wait(1));

	// farmrc63
	this.instance = new lib.farmrc63();
	this.instance.setTransform(97.85,52.2,1.2744,1.2744,0,0,0,12.5,18.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// farmrc63
	this.instance_1 = new lib.farmrc63();
	this.instance_1.setTransform(118.55,49.25,1.18,1.18,0,0,0,12.5,18.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer_5
	this.main_more_10 = new lib.Symbol34();
	this.main_more_10.name = "main_more_10";
	this.main_more_10.setTransform(29.4,89.15,1,1,0,0,0,29.6,26.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10).wait(1));

	// Layer_6
	this.main_less_115 = new lib.Symbol30();
	this.main_less_115.name = "main_less_115";
	this.main_less_115.setTransform(70.7,45.2,1,1,0,0,0,49.2,45.2);

	this.timeline.addTween(cjs.Tween.get(this.main_less_115).wait(1));

	// Layer_4
	this.instance_2 = new lib.Symbol104();
	this.instance_2.setTransform(129.9,133.85,1,1,0,0,0,24.6,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer_7
	this.main_less_65 = new lib.Symbol105();
	this.main_less_65.name = "main_less_65";
	this.main_less_65.setTransform(102.6,122.85,1,1,0,0,0,12.7,12.7);

	this.timeline.addTween(cjs.Tween.get(this.main_less_65).wait(1));

	// Layer_8
	this.main_less_20 = new lib.Symbol75();
	this.main_less_20.name = "main_less_20";
	this.main_less_20.setTransform(156.3,101.5,1,1,0,0,0,54,46.1);

	this.main_more_5 = new lib.Symbol37();
	this.main_more_5.name = "main_more_5";
	this.main_more_5.setTransform(133.1,116.75,1,1,0,0,0,73.5,60.9);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BCB9B3").s().p("AgCAVQgEgagQgXIAIABQAIAbAVAVIAIAHIgZgHg");
	this.shape.setTransform(90.05,53.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.main_more_5},{t:this.main_less_20}]}).wait(1));

	// Layer_11
	this.main_more_30 = new lib.Symbol35();
	this.main_more_30.name = "main_more_30";
	this.main_more_30.setTransform(98.1,112.05,1,1,0,0,0,51.1,65.5);

	this.timeline.addTween(cjs.Tween.get(this.main_more_30).wait(1));

	// Layer_9
	this.main_more_15 = new lib.Symbol74();
	this.main_more_15.name = "main_more_15";
	this.main_more_15.setTransform(67.5,105.6,1,1,0,0,0,23.4,35.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_15).wait(1));

	// Layer_10
	this.main_more_10_1 = new lib.Symbol33();
	this.main_more_10_1.name = "main_more_10_1";
	this.main_more_10_1.setTransform(136.85,32.95,1,1,0,0,0,27.2,19.6);

	this.timeline.addTween(cjs.Tween.get(this.main_more_10_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc64, new cjs.Rectangle(-0.2,0,210.39999999999998,177.6), null);


(lib.farmrc56 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// pigNose
	this.pigNose = new lib.farmrc55();
	this.pigNose.name = "pigNose";
	this.pigNose.setTransform(8,32.3,1,1,0,0,0,8,32.3);

	this.timeline.addTween(cjs.Tween.get(this.pigNose).to({scaleX:0.8676,x:6.95},3).to({scaleX:1,x:8},3).to({scaleX:0.8676,x:6.95},3).to({scaleX:1,x:8},2).wait(89));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,34,46.6);


(lib.farmrc52 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// pigSmile
	this.pigSmile = new lib.farmrc57();
	this.pigSmile.name = "pigSmile";
	this.pigSmile.setTransform(27.9,65.5,1,1,0,0,0,27.9,15.8);

	this.timeline.addTween(cjs.Tween.get(this.pigSmile).wait(1));

	// pigEye
	this.pigEye = new lib.farmrc51();
	this.pigEye.name = "pigEye";
	this.pigEye.setTransform(12.65,29.35,1,1,0,0,0,10.5,14.6);

	this.timeline.addTween(cjs.Tween.get(this.pigEye).wait(1));

	// pigNoseAnimation
	this.pigNoseAnimation = new lib.farmrc56();
	this.pigNoseAnimation.name = "pigNoseAnimation";
	this.pigNoseAnimation.setTransform(35.8,0);

	this.timeline.addTween(cjs.Tween.get(this.pigNoseAnimation).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc52, new cjs.Rectangle(0,0,69.8,81.3), null);


(lib.farmrc34 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// main_more_30
	this.instance = new lib.farmrc33();
	this.instance.setTransform(39.2,75.2,1,1,0,0,0,39.2,75.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.farmrc34, new cjs.Rectangle(0,0,38.5,76.5), null);


(lib.Dog = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"waiting":0,"run":20,"win":56,"lose":91};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_19 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_55 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_90 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_100 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(36).call(this.frame_55).wait(35).call(this.frame_90).wait(10).call(this.frame_100).wait(1));

	// numno
	this.no = new lib.numnumnum();
	this.no.name = "no";
	this.no.setTransform(-156.15,-230.7,1,1,0,0,0,41.6,32.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(101));

	// dogHead
	this.dogHead = new lib.farmrc28();
	this.dogHead.name = "dogHead";
	this.dogHead.setTransform(-17.15,-147.85,1,1,0,0,0,57.9,128);

	this.timeline.addTween(cjs.Tween.get(this.dogHead).to({rotation:-3.7051,y:-147.8},9).to({rotation:0,y:-147.85},10).wait(1).to({regY:127.9,rotation:-11.7057,y:-162.9},6).to({regY:128,rotation:8.7097,y:-141.85},6).to({rotation:0,y:-147.85},6).wait(1).to({rotation:-9.2045,x:-16.25,y:-176.2},5).to({regX:58,rotation:7.9659,x:6.6,y:-133.65},6).to({regX:57.9,rotation:0,x:-17.15,y:-147.85},5).wait(1).to({regY:127.8,rotation:-4.9958,x:-156.6,y:-240.85},8).to({regY:127.9,rotation:-16.4619,x:-156.55,y:-250.65},6).to({regY:127.8,rotation:-4.9958,x:-156.6,y:-240.85},5).to({regY:127.9,rotation:-17.7363,y:-250.7},5).to({regY:127.8,rotation:-4.9958,y:-240.85},5).to({regY:128,rotation:0,x:-17.15,y:-147.85},5).wait(1).to({regX:57.8,regY:127.9,rotation:8.756,x:-153.5,y:-185.45},9).wait(1));

	// dogLegFrontRight
	this.dogLegFrontRight = new lib.farmrc32();
	this.dogLegFrontRight.name = "dogLegFrontRight";
	this.dogLegFrontRight.setTransform(-40.35,-73.75,1,1,0,0,0,22.5,12.3);

	this.timeline.addTween(cjs.Tween.get(this.dogLegFrontRight).wait(20).to({regY:12.4,rotation:-41.7663,x:-40.3,y:-88.65},6).to({regX:22.6,regY:12.3,rotation:39.9426,x:-40.2,y:-67.7},6).to({regX:22.5,rotation:0,x:-40.35,y:-73.75},6).wait(1).to({regX:22.4,regY:12.4,rotation:-89.7814,x:-27.2,y:-99.3},5).to({regY:12.5,scaleX:0.9999,scaleY:0.9999,rotation:-29.6426,x:-26.6,y:-63.25},6).to({regX:22.5,regY:12.3,scaleX:1,scaleY:1,rotation:0,x:-40.35,y:-73.75},5).wait(1).to({regY:12.5,rotation:-36.0089,x:-81.3,y:-166.55},8).to({rotation:-20.0346,y:-176.5},6).to({rotation:-32.2297,x:-81.35,y:-166.5},5).to({rotation:-20.0346,x:-81.3,y:-176.5},5).to({rotation:-33.0201,x:-81.35,y:-166.45},5).to({regY:12.3,rotation:0,x:-40.35,y:-73.75},5).wait(1).to({regX:22.6,regY:12.5,rotation:-6.2672,x:-93.4,y:-77.6},9).wait(1));

	// dogLegBackRight
	this.dogLegBackRight = new lib.farmrc30();
	this.dogLegBackRight.name = "dogLegBackRight";
	this.dogLegBackRight.setTransform(-144.4,-79.15,1,1,0,0,0,22.9,13.8);

	this.timeline.addTween(cjs.Tween.get(this.dogLegBackRight).wait(20).to({regX:23,rotation:59.2304,y:-94.15},6).to({rotation:-38.6789,x:-144.3,y:-73.15},6).to({regX:22.9,rotation:0,x:-144.4,y:-79.15},6).wait(1).to({regX:23.1,rotation:85.9969,x:-130.85,y:-88},5).to({scaleX:0.9999,scaleY:0.9999,rotation:103.1672,x:-129.05,y:-83.2},6).to({regX:22.9,scaleX:1,scaleY:1,rotation:0,x:-144.4,y:-79.15},5).wait(20).to({rotation:-68.4546,x:-144.35,y:-89.1},5).to({rotation:0,x:-144.4,y:-79.15},5).wait(6).to({regY:14,rotation:-90.4328,x:-160.45,y:-23.95},9).wait(1));

	// dogBody
	this.dogBody = new lib.farmrc27();
	this.dogBody.name = "dogBody";
	this.dogBody.setTransform(-88.75,-113,1,1,0,0,0,86.6,73);

	this.timeline.addTween(cjs.Tween.get(this.dogBody).wait(20).to({y:-128},6).to({y:-107},6).to({y:-113},6).wait(1).to({regY:73.1,rotation:-9.2045,x:-81.3,y:-130.3},5).to({regX:86.7,rotation:7.9659,x:-69.2,y:-108.95},6).to({regX:86.6,regY:73,rotation:0,x:-88.75,y:-113},5).wait(1).to({rotation:-57.7344,x:-140.4,y:-146.65},8).to({y:-156.65},6).to({y:-146.65},5).to({y:-156.65},5).to({y:-146.65},5).to({rotation:0,x:-88.75,y:-113},5).wait(1).to({regX:86.5,rotation:-44.9777,x:-155.35,y:-90.35},9).wait(1));

	// dogTail
	this.dogTailMoving = new lib.farmrc34();
	this.dogTailMoving.name = "dogTailMoving";
	this.dogTailMoving.setTransform(-165.85,-125.6,1,1,0,0,0,32.1,72.7);

	this.timeline.addTween(cjs.Tween.get(this.dogTailMoving).to({regX:32,rotation:-37.484,x:-165.9,y:-125.45},4).to({regX:32.1,regY:72.8,rotation:-59.9996,x:-165.8,y:-125.5},5).to({regX:32,regY:72.7,rotation:-29.9992,x:-165.95,y:-125.55},5).to({regX:32.1,rotation:0,x:-165.85,y:-125.6},5).wait(1).to({regX:32,rotation:-39.9656,y:-140.6},6).to({regX:32.1,rotation:10.4547,x:-165.9,y:-119.6},6).to({rotation:0,x:-165.85,y:-125.6},6).wait(1).to({rotation:-40.6715,x:-159.35,y:-130.45},5).to({regX:32.2,regY:72.8,rotation:7.9659,x:-143.7,y:-132.1},6).to({regX:32.1,regY:72.7,rotation:0,x:-165.85,y:-125.6},5).wait(1).to({regX:32,rotation:-90.4581,x:-192.2,y:-88.15},8).to({rotation:-107.1534,x:-192.15,y:-98.2},6).to({rotation:-90.4581,x:-192.2,y:-88.15},5).to({regX:32.1,regY:72.6,rotation:-107.6544,x:-192.25,y:-98.2},5).to({regX:32,regY:72.7,rotation:-90.4581,x:-192.2,y:-88.15},5).to({regX:32.1,rotation:0,x:-165.85,y:-125.6},5).wait(1).to({regX:31.9,regY:72.6,rotation:-66.1941,x:-218.95,y:-44.7},9).wait(1));

	// dogLegFrontLeft
	this.dogLegFrontLeft = new lib.farmrc31();
	this.dogLegFrontLeft.name = "dogLegFrontLeft";
	this.dogLegFrontLeft.setTransform(-28.35,-78.75,1,1,0,0,0,18.5,15.3);

	this.timeline.addTween(cjs.Tween.get(this.dogLegFrontLeft).wait(20).to({regY:15.4,rotation:-54.1989,x:-28.3,y:-93.7},6).to({regX:18.6,regY:15.3,rotation:52.6863,y:-72.65},6).to({regX:18.5,rotation:0,x:-28.35,y:-78.75},6).wait(1).to({regY:15.4,rotation:-105.2666,x:-16.15,y:-106.2},5).to({regY:15.6,scaleX:0.9999,scaleY:0.9999,rotation:-37.1061,x:-13.95,y:-66.6},6).to({regY:15.3,scaleX:1,scaleY:1,rotation:0,x:-28.35,y:-78.75},5).wait(1).to({regY:15.5,rotation:-47.2404,x:-79.1,y:-179.25},8).to({regY:15.4,rotation:-22.0342,x:-79.15,y:-189.35},6).to({regY:15.5,rotation:-34.2248,y:-179.25},5).to({regY:15.4,rotation:-22.0342,y:-189.35},5).to({regY:15.5,rotation:-38.504,x:-79.05,y:-179.15},5).to({regY:15.3,rotation:0,x:-28.35,y:-78.75},5).wait(1).to({regX:18.6,regY:15.4,rotation:-11.7846,x:-90.4,y:-83.85},9).wait(1));

	// dogLegBackLeft
	this.dogLegBackLeft = new lib.farmrc29();
	this.dogLegBackLeft.name = "dogLegBackLeft";
	this.dogLegBackLeft.setTransform(-116.3,-85.15,1,1,0,0,0,35,15.8);

	this.timeline.addTween(cjs.Tween.get(this.dogLegBackLeft).wait(20).to({rotation:44.9672,x:-116.35,y:-100.1},6).to({rotation:-15.4785,x:-116.3,y:-79.15},6).to({rotation:0,y:-85.15},6).wait(1).to({rotation:58.7401,x:-104.1,y:-98.4},5).to({regX:35.2,regY:15.7,rotation:92.8637,x:-100.25,y:-85.05},6).to({regX:35,regY:15.8,rotation:0,x:-116.3,y:-85.15},5).wait(9).to({rotation:-50.2025,y:-95.2},6).to({rotation:0,y:-85.15},5).wait(16).to({regX:34.8,rotation:-111.8196,x:-132.05,y:-26.15},9).wait(1));

	// Layer_9
	this.instance = new lib.farmrc60();
	this.instance.setTransform(-80.75,-10.7,1.7523,1.4348,0,0,0,54.6,11.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20).to({scaleX:1.4946,x:-80.7},6).to({scaleX:1.9359},6).to({scaleX:1.7523,x:-80.75},6).wait(1).to({scaleX:1.4233,x:-80.7},5).to({scaleX:2.192},6).to({scaleX:1.7523,x:-80.75},5).wait(1).to({scaleX:1.6605,x:-140.7},8).to({regY:11.7,scaleX:1.5308,x:-140.6,y:-10.55},6).to({regY:11.6,scaleX:1.6605,x:-140.7,y:-10.7},5).to({regY:11.7,scaleX:1.5308,x:-140.6,y:-10.55},5).to({regY:11.6,scaleX:1.6605,x:-140.7,y:-10.7},5).to({scaleX:1.7523,x:-80.75},5).wait(1).to({regX:54.5,scaleX:2.5402,x:-150.95},9).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-298.2,-395.5,412.9,418);


(lib.clockitems = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// desc
	this.instance = new lib.alarmclockmode();
	this.instance.setTransform(6.2,3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// minute_dot
	this.thumb_mn = new lib.os_dragBarButton();
	this.thumb_mn.name = "thumb_mn";
	this.thumb_mn.setTransform(227.55,204.85);

	this.timeline.addTween(cjs.Tween.get(this.thumb_mn).wait(1));

	// hiur_dot
	this.thumb_hr = new lib.os_dragBarButton();
	this.thumb_hr.name = "thumb_hr";
	this.thumb_hr.setTransform(127.1,131.2);

	this.timeline.addTween(cjs.Tween.get(this.thumb_hr).wait(1));

	// texts
	this.hr_txt = new cjs.Text("12", "25px 'Arial'", "#FFFFFF");
	this.hr_txt.name = "hr_txt";
	this.hr_txt.textAlign = "center";
	this.hr_txt.lineHeight = 28;
	this.hr_txt.lineWidth = 45;
	this.hr_txt.parent = this;
	this.hr_txt.setTransform(410.05,142.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgoBJQgRgXAAgyQAAgfAGgTQAHgTANgLQAMgKATAAQAOAAALAFQALAGAHALQAHALAEAQQAEAPAAAaQAAAfgGAUQgHATgMALQgNAKgUAAQgZAAgPgSgAgXg7QgMAQAAArQAAAsALAPQAKAOAOAAQAPAAAKgOQALgPAAgsQAAgrgLgPQgKgOgPAAQgOAAgJANg");
	this.shape.setTransform(157.925,230.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgoBJQgRgXAAgyQAAgfAGgTQAHgTANgLQAMgKATAAQAOAAALAFQALAGAHALQAHALAEAQQAEAPAAAaQAAAfgGAUQgHATgMALQgNAKgUAAQgZAAgPgSgAgXg7QgMAQAAArQAAAsALAPQAKAOAOAAQAPAAAKgOQALgPAAgsQAAgrgLgPQgKgOgPAAQgOAAgJANg");
	this.shape_1.setTransform(144.025,230.425);

	this.mn_txt = new cjs.Text("01", "25px 'Arial'", "#FFFFFF");
	this.mn_txt.name = "mn_txt";
	this.mn_txt.textAlign = "center";
	this.mn_txt.lineHeight = 28;
	this.mn_txt.lineWidth = 45;
	this.mn_txt.parent = this;
	this.mn_txt.setTransform(151.05,142.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgbA1IAAhmIAQAAIAAAPQAGgLAFgDQAEgEAGAAQAJAAAJAGIgGAQQgGgEgHAAQgGAAgDAEQgFADgCAGQgDAJAAALIAAA2g");
	this.shape_2.setTransform(617.075,157.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAZBIIAAhCQAAgMgGgHQgGgFgKAAQgHAAgHADQgHAFgDAGQgCAHAAAMIAAA5IgSAAIAAiOIASAAIAAAyQAMgOASABQALAAAJAEQAIAEAEAJQADAHAAAPIAABCg");
	this.shape_3.setTransform(607.375,155.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AANBIIAAgjIg9AAIAAgQIBAhbIAOAAIAABbIAUAAIAAAQIgUAAIAAAjgAgfAVIAsAAIAAg/g");
	this.shape_4.setTransform(595.95,155.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AguBIQAAgHACgFQADgKAIgJQAIgKAPgMQAXgTAIgKQAIgMAAgKQAAgKgHgHQgIgHgMAAQgLAAgIAHQgIAIAAANIgSgCQACgUAMgKQAMgLAUAAQAUAAAMALQAMAMAAARQAAAIgDAJQgEAIgIAIQgIAJgTAQIgTASIgIAKIBFAAIAAARg");
	this.shape_5.setTransform(584.975,155.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("ABCBCIAAhQQAAgOgCgFQgCgGgGgEQgFgDgIAAQgOAAgJAJQgJAJAAAUIAABKIgVAAIAAhTQAAgPgFgHQgFgHgNAAQgJAAgIAFQgIAEgDAKQgEAJAAASIAABCIgWAAIAAiAIAUAAIAAASQAGgKAKgFQAKgGANAAQAPAAAJAGQAIAGAEAKQAPgWAZAAQATAAALAKQAKALAAAWIAABYg");
	this.shape_6.setTransform(551.575,156.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ag3BbIAAiyIAUAAIAAAQQAHgJAJgFQAJgFALAAQARAAANAIQAMAJAHAQQAGAPAAASQAAAVgHAOQgHARgOAIQgNAIgPAAQgKAAgJgEQgJgFgFgHIAAA/gAgZg8QgKANAAAaQAAAYAKAMQAKAMAOgBQAOAAAKgMQALgNAAgZQAAgYgKgNQgLgMgNAAQgOAAgLANg");
	this.shape_7.setTransform(534.525,159);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("ABCBCIAAhQQAAgOgCgFQgCgGgGgEQgFgDgIAAQgOAAgJAJQgJAJAAAUIAABKIgVAAIAAhTQAAgPgFgHQgFgHgNAAQgJAAgIAFQgIAEgDAKQgEAJAAASIAABCIgWAAIAAiAIAUAAIAAASQAGgKAKgFQAKgGANAAQAPAAAJAGQAIAGAEAKQAPgWAZAAQATAAALAKQAKALAAAWIAABYg");
	this.shape_8.setTransform(497.575,156.525);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgvA5QgMgKAAgQQAAgKAFgIQAEgIAHgEQAHgEAJgDIATgDQAagDAMgFIABgFQAAgOgHgFQgIgIgQAAQgPAAgHAGQgIAFgDAOIgWgDQADgOAHgIQAGgJANgEQANgFAQAAQAQAAALAEQAKAEAFAGQAFAGACAJIABAUIAAAcQAAAfABAIQACAIAEAIIgXAAQgEgHgBgJQgMAKgLAEQgKAFgNAAQgWAAgLgLgAgEAIQgOACgGACQgFADgDAFQgDAEAAAGQAAAJAGAGQAHAFANAAQAMAAAJgFQAKgGAFgJQADgIAAgOIAAgIQgLAFgXADg");
	this.shape_9.setTransform(480.125,156.675);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgnBQQgNgMgDgVIAWgCQACAPAIAHQAHAGAMAAQAJAAAIgEQAIgFAEgIQAFgIAEgNQADgNAAgOIAAgEQgHALgLAGQgMAHgMAAQgWAAgPgRQgQgPAAgaQAAgbAQgRQAQgQAYAAQARAAAOAJQAPAJAHASQAIARAAAhQAAAhgIAVQgHAUgPALQgPAKgSAAQgVAAgOgLgAgYg8QgLAMAAATQAAARAKALQAKAJAPAAQAPAAAKgJQAJgLAAgTQAAgTgKgLQgKgLgOAAQgOAAgKAMg");
	this.shape_10.setTransform(416.975,230.425);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgpBMQgPgOgCgWIAXgCQACARAKAIQAJAJANAAQAPAAALgMQALgMAAgUQAAgTgLgKQgKgKgQAAQgLAAgIAEQgJAFgFAHIgUgDIARhbIBYAAIAAAVIhHAAIgJAwQAQgLARAAQAXAAAQAQQAQAQAAAZQAAAYgOASQgRAWgdAAQgYAAgQgOg");
	this.shape_11.setTransform(403.125,230.575);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgMBBIAAgZIAYAAIAAAZgAgMgnIAAgZIAYAAIAAAZg");
	this.shape_12.setTransform(113.05,231.075);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AgkA5QgNgKgEgVIAWgDQACANAIAHQAJAHANAAQAPAAAIgGQAIgHAAgIQAAgHgHgFQgEgDgTgEQgXgGgJgEQgJgEgGgIQgEgIAAgJQAAgJAEgHQAEgIAGgFQAGgEAJgCQAIgDALAAQAOAAAMAFQALAEAGAIQAFAHACANIgWACQgBgKgHgFQgHgGgMAAQgPAAgGAFQgHAFAAAHQAAAEADAEQACADAGADIASAFQAYAGAJAEQAJADAGAIQAFAHAAAMQAAALgHAJQgGAKgMAFQgMAGgQAAQgYAAgNgLg");
	this.shape_13.setTransform(103.2,231.075);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AgqAyQgRgRAAggQAAggARgSQARgSAaAAQAaAAAQASQARASAAAfIAAAGIhgAAQABAVALALQALAMAPAAQAMAAAJgHQAIgGAFgOIAXADQgFAUgPALQgOALgXAAQgbAAgRgSgAgXgnQgLALgBAQIBIAAQgCgQgHgIQgKgNgRAAQgOAAgKAKg");
	this.shape_14.setTransform(90.025,231.075);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AgCBVQgHgEgDgGQgDgGAAgUIAAhKIgPAAIAAgRIAPAAIAAggIAWgNIAAAtIAVAAIAAARIgVAAIAABLIAAAMQABADADABQADACAFAAIAJgBIAEAUIgRABQgMAAgFgDg");
	this.shape_15.setTransform(79.8,228.875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AgcA+QgLgFgEgGQgFgHgCgKQgBgGAAgOIAAhPIAVAAIAABHQAAARACAGQACAIAHAFQAGAFAKAAQAJAAAJgFQAJgFADgJQAEgIgBgRIAAhEIAXAAIAACAIgUAAIAAgTQgPAWgZAAQgLAAgKgEg");
	this.shape_16.setTransform(69.15,231.225);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AAfBCIAAhOQAAgNgDgHQgDgGgGgEQgHgEgIAAQgNAAgLAJQgKAJAAAYIAABGIgWAAIAAiAIAUAAIAAASQAOgVAaAAQAMAAAKAEQAKAEAFAHQAEAHACAJQACAGAAAQIAABOg");
	this.shape_17.setTransform(55.325,230.925);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AgKBZIAAiAIAVAAIAACAgAgKg/IAAgZIAVAAIAAAZg");
	this.shape_18.setTransform(45.6,228.6);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AA+BZIAAiUIgzCUIgVAAIgziXIAACXIgXAAIAAixIAjAAIArB+IAHAaIAKgdIAqh7IAhAAIAACxg");
	this.shape_19.setTransform(32.4,228.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgLBBIAAgZIAXAAIAAAZgAgLgnIAAgZIAXAAIAAAZg");
	this.shape_20.setTransform(92.2,156.675);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AgkA5QgNgKgEgVIAWgDQACANAIAHQAIAHAPAAQAOAAAIgGQAHgHABgIQgBgHgGgFQgFgDgRgEQgYgGgJgEQgJgEgGgIQgEgIAAgJQAAgJAEgHQAEgIAHgFQAFgEAIgCQAJgDAKAAQAPAAALAFQAMAEAFAIQAGAHACANIgVACQgCgKgHgFQgHgGgMAAQgPAAgHAFQgGAFAAAHQAAAEADAEQADADAFADIATAFQAXAGAJAEQAJADAGAIQAFAHAAAMQAAALgGAJQgHAKgMAFQgMAGgPAAQgYAAgOgLg");
	this.shape_21.setTransform(82.35,156.675);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgiBCIAAiAIAUAAIAAATQAHgOAHgEQAFgEAIAAQALAAALAHIgHAUQgIgFgIAAQgHAAgFAFQgGAEgCAIQgEALAAAOIAABDg");
	this.shape_22.setTransform(72.975,156.525);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#000000").s().p("AgcA+QgLgFgFgGQgEgHgCgKQgBgGgBgOIAAhPIAXAAIAABHQAAARABAGQACAIAHAFQAGAFAKAAQAJAAAJgFQAIgFAEgJQADgIAAgRIAAhEIAXAAIAACAIgUAAIAAgTQgPAWgZAAQgLAAgKgEg");
	this.shape_23.setTransform(60.8,156.825);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AgrAyQgRgRAAghQAAgjAUgRQARgPAXAAQAbAAARASQARARAAAfQAAAYgIAPQgIAOgOAIQgOAIgRAAQgaAAgRgSgAgbgkQgKAMAAAYQAAAZAKAMQALANAQAAQAQAAALgNQALgMAAgZQAAgYgLgMQgLgNgQAAQgQAAgLANg");
	this.shape_24.setTransform(46.975,156.675);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#000000").s().p("AAuBaIAAhVIhcAAIAABVIgXAAIAAiyIAXAAIAABJIBcAAIAAhJIAYAAIAACyg");
	this.shape_25.setTransform(31.025,154.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.mn_txt},{t:this.shape_1},{t:this.shape},{t:this.hr_txt}]}).wait(1));

	// hour_bar
	this.bg_hr = new lib.os_dragBarBG3();
	this.bg_hr.name = "bg_hr";
	this.bg_hr.setTransform(351.05,155.9,1,1,0,0,0,200,0);

	this.timeline.addTween(cjs.Tween.get(this.bg_hr).wait(1));

	// clock
	this.clock = new cjs.Text("00:00", "80px 'Arial'");
	this.clock.name = "clock";
	this.clock.textAlign = "center";
	this.clock.lineHeight = 90;
	this.clock.lineWidth = 522;
	this.clock.parent = this;
	this.clock.setTransform(319.55,-5.15);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// ampm
	this.ampm = new cjs.Text("pm", "30px 'Arial'");
	this.ampm.name = "ampm";
	this.ampm.textAlign = "center";
	this.ampm.lineHeight = 34;
	this.ampm.lineWidth = 59;
	this.ampm.parent = this;
	this.ampm.setTransform(464.35,35.65);

	this.timeline.addTween(cjs.Tween.get(this.ampm).wait(1));

	// Layer_2
	this.text = new cjs.Text("Countdown Time:", "12px 'Arial'", "#9FA0B0");
	this.text.textAlign = "center";
	this.text.lineHeight = 14;
	this.text.lineWidth = 521;
	this.text.parent = this;
	this.text.setTransform(319,76.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// display
	this.display = new cjs.Text("00:00:00", "25px 'Arial'");
	this.display.name = "display";
	this.display.textAlign = "center";
	this.display.lineHeight = 28;
	this.display.lineWidth = 521;
	this.display.parent = this;
	this.display.setTransform(319,90.45);

	this.timeline.addTween(cjs.Tween.get(this.display).wait(1));

	// back
	this.instance_1 = new lib.dsd();
	this.instance_1.setTransform(30,88.35,1,1,0,0,0,25.4,27.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// desc_dots
	this.bg_mn = new lib.os_dragBarBG2();
	this.bg_mn.name = "bg_mn";
	this.bg_mn.setTransform(351.05,230.3,1,1,0,0,0,200,0);

	this.am_btn = new lib.dotForClock();
	this.am_btn.name = "am_btn";
	this.am_btn.setTransform(491.15,156,1,1,0,0,0,25,25);

	this.instance_2 = new lib.dotForClock();
	this.instance_2.setTransform(410.55,229.85,1,1,0,0,0,25,25);

	this.instance_3 = new lib.dotForClock();
	this.instance_3.setTransform(151.55,229.85,1,1,0,0,0,25,25);

	this.full_btn = new lib.dotForClock();
	this.full_btn.name = "full_btn";
	this.full_btn.setTransform(599.2,156,1,1,0,0,0,25,25);

	this.pm_btn = new lib.dotForClock();
	this.pm_btn.name = "pm_btn";
	this.pm_btn.setTransform(545.15,156,1,1,0,0,0,25,25);

	this.instance_4 = new lib.dotForClock();
	this.instance_4.setTransform(410.55,156,1,1,0,0,0,25,25);

	this.instance_5 = new lib.dotForClock();
	this.instance_5.setTransform(151.55,156.2,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.pm_btn},{t:this.full_btn},{t:this.instance_3},{t:this.instance_2},{t:this.am_btn},{t:this.bg_mn}]}).wait(1));

	// set_button
	this.set_btn = new lib.clockset();
	this.set_btn.name = "set_btn";
	this.set_btn.setTransform(453.45,199.3);

	this.timeline.addTween(cjs.Tween.get(this.set_btn).wait(1));

	// bg
	this.instance_6 = new lib.otherbg();
	this.instance_6.setTransform(321.75,229.3,1,1,0,0,0,308.5,30);

	this.instance_7 = new lib.something2();
	this.instance_7.setTransform(321.75,155.7,1,1,0,0,0,308.5,30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// screen_bg
	this.instance_8 = new lib.no_hit_button();
	this.instance_8.setTransform(294.1,59.15,1,1,0,0,0,291.4,59.1);
	new cjs.ButtonHelper(this.instance_8, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// bg
	this.instance_9 = new lib.bgforclockm();
	this.instance_9.setTransform(320.9,193.65,1,1,0,0,0,320.9,80.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockitems, new cjs.Rectangle(-2,-7.1,646,283.3), null);


(lib.Sheep = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"waiting":0,"run":15,"win":38,"lose":73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_14 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_37 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_72 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_81 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(23).call(this.frame_37).wait(35).call(this.frame_72).wait(9).call(this.frame_81).wait(1));

	// numno
	this.no = new lib.numnumnum();
	this.no.name = "no";
	this.no.setTransform(-345.2,-257.2,1,1,0,0,0,41.6,32.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(82));

	// sheepLegRightFront
	this.sheepLegRightFront = new lib.farmrc66();
	this.sheepLegRightFront.name = "sheepLegRightFront";
	this.sheepLegRightFront.setTransform(-154.7,-102.25,1,1,0,0,0,8.8,9.6);

	this.timeline.addTween(cjs.Tween.get(this.sheepLegRightFront).wait(15).to({rotation:-9.4419},5).to({rotation:0},6).to({rotation:17.9912,x:-154.65},6).to({rotation:0,x:-154.7},5).wait(11).to({regY:9.7,rotation:25.968,x:-154.75,y:-132.2},9).to({rotation:-12.7414,x:-154.65,y:-102.15},7).to({regY:9.6,rotation:0,x:-154.7,y:-102.25},8).wait(1).to({regY:9.7,rotation:-86.2458,x:-154.55,y:-32.3},8).wait(1));

	// sheepLegRightBack
	this.sheepLegRightBack = new lib.farmrc66();
	this.sheepLegRightBack.name = "sheepLegRightBack";
	this.sheepLegRightBack.setTransform(-294.7,-103.05,1,1,0,0,0,8.8,8.8);

	this.timeline.addTween(cjs.Tween.get(this.sheepLegRightBack).wait(15).to({rotation:-13.705},5).to({rotation:0},6).to({rotation:22.9597,x:-294.75,y:-103.1},6).to({rotation:0,x:-294.7,y:-103.05},5).wait(11).to({rotation:24.7396,x:-294.75,y:-133.05},9).to({regY:8.9,rotation:-11.4442,y:-102.95},7).to({regY:8.8,rotation:0,x:-294.7,y:-103.05},8).wait(1).to({rotation:90.7965,x:-294.75,y:-33},8).wait(1));

	// sheepHead
	this.sheepHead = new lib.farmrc64();
	this.sheepHead.name = "sheepHead";
	this.sheepHead.setTransform(-112.5,-182.35,1,1,0,0,0,53.9,129.6);

	this.timeline.addTween(cjs.Tween.get(this.sheepHead).to({regY:129.5,rotation:7.2222,x:-112.55,y:-182.4},7).to({regY:129.6,rotation:0,x:-112.5,y:-182.35},7).wait(1).to({rotation:-7.4752,y:-172.35},5).to({rotation:0,y:-182.35},6).to({rotation:-9.7256,x:-112.55,y:-172.3},6).to({rotation:0,x:-112.5,y:-182.35},5).wait(1).to({rotation:-7.194,y:-172.35},10).to({rotation:-13.7455,y:-222.35},9).to({rotation:-8.206,y:-172.4},7).to({rotation:0,y:-182.35},8).wait(1).to({regY:129.4,rotation:34.498,x:-112.45,y:-112.4},8).wait(1));

	// sheepTail
	this.shrrpTail = new lib.farmrc67();
	this.shrrpTail.name = "shrrpTail";
	this.shrrpTail.setTransform(-342,-155.4,1,1,0,0,0,39.9,16);

	this.timeline.addTween(cjs.Tween.get(this.shrrpTail).to({regX:40,rotation:20.4663,y:-155.35},7).to({regX:39.9,rotation:0,y:-155.4},7).wait(1).to({regX:40,regY:15.9,rotation:21.9621,x:-341.95,y:-145.45},5).to({regX:39.9,regY:16,rotation:0,x:-342,y:-155.4},6).to({regX:40,rotation:17.4717,y:-145.35},6).to({regX:39.9,rotation:0,y:-155.4},5).wait(1).to({regY:15.9,rotation:23.2093,x:-342.05,y:-145.5},10).to({rotation:53.4905,y:-195.5},9).to({regX:40,regY:16,rotation:13.2016,x:-341.9,y:-145.35},7).to({regX:39.9,rotation:0,x:-342,y:-155.4},8).wait(1).to({rotation:-18.6948,x:-341.95,y:-85.45},8).wait(1));

	// sheepBody
	this.sheepBody = new lib.farmrc62();
	this.sheepBody.name = "sheepBody";
	this.sheepBody.setTransform(-216.1,-154.4,1,1,0,0,0,131.9,102.8);

	this.timeline.addTween(cjs.Tween.get(this.sheepBody).wait(15).to({y:-144.4},5).to({y:-154.4},6).to({y:-144.4},6).to({y:-154.4},5).wait(1).to({y:-144.4},10).to({y:-194.4},9).to({y:-144.4},7).to({y:-154.4},8).wait(1).to({y:-84.4},8).wait(1));

	// sheepLegLeftBack
	this.sheepLegLeftBack = new lib.farmrc65();
	this.sheepLegLeftBack.name = "sheepLegLeftBack";
	this.sheepLegLeftBack.setTransform(-270.8,-110.55,1,1,0,0,0,11,9.3);

	this.timeline.addTween(cjs.Tween.get(this.sheepLegLeftBack).wait(15).to({rotation:10.9584,x:-270.75,y:-110.5},5).to({rotation:0,x:-270.8,y:-110.55},6).to({rotation:-13.0379},6).to({rotation:0},5).wait(11).to({rotation:17.958,y:-140.5},9).to({regY:9.4,rotation:-13.9788,x:-270.85,y:-110.5},7).to({regY:9.3,rotation:0,x:-270.8,y:-110.55},8).wait(1).to({regY:9.2,rotation:102.7666,y:-40.45},8).wait(1));

	// sheepLegLeftFront
	this.sheepLegLeftFront = new lib.farmrc65();
	this.sheepLegLeftFront.name = "sheepLegLeftFront";
	this.sheepLegLeftFront.setTransform(-126.4,-111.75,1,1,0,0,0,12.6,8.1);

	this.timeline.addTween(cjs.Tween.get(this.sheepLegLeftFront).wait(15).to({regX:12.7,regY:8.2,rotation:14.4841,x:-126.35,y:-111.6},5).to({regX:12.6,regY:8.1,rotation:0,x:-126.4,y:-111.75},6).to({regX:12.7,regY:8.2,rotation:-9.7124,x:-126.35,y:-111.65},6).to({regX:12.6,regY:8.1,rotation:0,x:-126.4,y:-111.75},5).wait(11).to({regY:8.2,rotation:21.7439,x:-126.45,y:-141.65},9).to({regY:8.1,rotation:-18.7192,x:-126.35,y:-111.8},7).to({rotation:0,x:-126.4,y:-111.75},8).wait(1).to({rotation:-93.7612,x:-126.45,y:-41.85},8).wait(1));

	// shadow
	this.instance = new lib.farmrc60();
	this.instance.setTransform(-188.3,-3.6,3.0891,2.06,0,0,0,54.6,11.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15).to({scaleX:3.2734,x:-188.25},5).to({scaleX:3.0891,x:-188.3},6).to({scaleX:3.2933},6).to({scaleX:3.0891},5).wait(1).to({scaleX:3.384},10).to({regY:11.7,scaleX:2.6323,scaleY:1.2908,x:-188.2,y:-3.35},9).to({regY:11.6,scaleX:3.3103,scaleY:2.06,x:-188.25,y:-3.6},7).to({scaleX:3.0891,x:-188.3},8).wait(1).to({regX:54.5,scaleX:4.1017,x:-188.5},8).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-412,-363.9,470.3,384);


(lib.Pig = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"waiting":0,"run":18,"win":41,"lose":81};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_17 = function() {
		this.gotoAndPlay(0);
	}
	this.frame_40 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_80 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(23).call(this.frame_40).wait(40).call(this.frame_80).wait(9).call(this.frame_89).wait(1));

	// numno
	this.no = new lib.numnumnum();
	this.no.name = "no";
	this.no.setTransform(-207.2,-229.55,1,1,0,0,0,41.6,32.2);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(90));

	// pigFace
	this.pigFace = new lib.farmrc52();
	this.pigFace.name = "pigFace";
	this.pigFace.setTransform(-17.35,-165.3,1,1,0,0,0,34.9,40.6);

	this.timeline.addTween(cjs.Tween.get(this.pigFace).wait(18).to({y:-160.3},5).to({y:-165.3},6).to({y:-159.3},6).to({y:-165.3},5).wait(1).to({y:-155.3},9).to({y:-195.3},10).to({y:-155.3},10).to({y:-165.3},10).wait(1).to({y:-127.3},8).wait(1));

	// igLegRightFront
	this.igLegRightFront = new lib.farmrc54();
	this.igLegRightFront.name = "igLegRightFront";
	this.igLegRightFront.setTransform(-84.05,-66.1,1,1,0,0,0,19.2,6.3);

	this.timeline.addTween(cjs.Tween.get(this.igLegRightFront).wait(18).to({regY:6.4,rotation:-12.4449,x:-84,y:-66},5).to({regY:6.3,rotation:0,x:-84.05,y:-66.1},6).to({regY:6.4,rotation:13.9968,y:-66},6).to({regY:6.3,rotation:0,y:-66.1},5).wait(10).to({y:-93.1},10).to({y:-66.1},10).wait(11).to({rotation:-85.4902,y:-28.15},8).wait(1));

	// pigLegRightBack
	this.pigLegRightBack = new lib.farmrc54();
	this.pigLegRightBack.name = "pigLegRightBack";
	this.pigLegRightBack.setTransform(-217.55,-65.1,1,1,0,0,0,17.7,7.3);

	this.timeline.addTween(cjs.Tween.get(this.pigLegRightBack).wait(18).to({regX:17.8,regY:7.4,rotation:8.9389,x:-217.45,y:-65.05},5).to({regX:17.7,regY:7.3,rotation:0,x:-217.55,y:-65.1},6).to({regX:17.8,regY:7.4,rotation:-27.6927,x:-217.45,y:-65.05},6).to({regX:17.7,regY:7.3,rotation:0,x:-217.55,y:-65.1},5).wait(10).to({y:-92.1},10).to({y:-65.1},10).wait(11).to({regX:17.8,regY:7.2,rotation:83.4532,x:-217.45,y:-27},8).wait(1));

	// pigEarRight
	this.pigEarRight = new lib.farmrc50();
	this.pigEarRight.name = "pigEarRight";
	this.pigEarRight.setTransform(-85.2,-197.6,1,1,0,0,0,22.8,61.9);

	this.timeline.addTween(cjs.Tween.get(this.pigEarRight).wait(18).to({regX:22.7,rotation:-10.985,x:-85.25,y:-192.65},5).to({regX:22.8,rotation:0,x:-85.2,y:-197.6},6).to({rotation:-9.4359,y:-191.65},6).to({rotation:0,y:-197.6},5).wait(1).to({rotation:-8.7514,y:-187.55},9).to({rotation:54.4488,x:-85.25,y:-227.55},10).to({rotation:-8.7514,x:-85.2,y:-187.55},10).to({rotation:0,y:-197.6},10).wait(1).to({regY:61.8,rotation:91.1734,y:-159.6},8).wait(1));

	// pigBody
	this.pigBody = new lib.farmrc49();
	this.pigBody.name = "pigBody";
	this.pigBody.setTransform(-131.35,-131.3,1,1,0,0,0,138.2,88.4);

	this.timeline.addTween(cjs.Tween.get(this.pigBody).wait(18).to({y:-126.3},5).to({y:-131.3},6).to({y:-125.3},6).to({y:-131.3},5).wait(1).to({y:-121.3},9).to({y:-161.3},10).to({y:-121.3},10).to({y:-131.3},10).wait(1).to({y:-93.3},8).wait(1));

	// pigEarLeft
	this.pigEarLeft = new lib.farmrc50();
	this.pigEarLeft.name = "pigEarLeft";
	this.pigEarLeft.setTransform(-71.2,-211.55,1,1,60.491,0,0,22.9,61.8);

	this.timeline.addTween(cjs.Tween.get(this.pigEarLeft).wait(18).to({scaleX:0.9999,scaleY:0.9999,rotation:49.7883,x:-71.15,y:-206.55},5).to({scaleX:1,scaleY:1,rotation:60.491,x:-71.2,y:-211.55},6).to({scaleX:0.9999,scaleY:0.9999,rotation:45.2442,x:-71.25,y:-205.6},6).to({scaleX:1,scaleY:1,rotation:60.491,x:-71.2,y:-211.55},5).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:41.5222,y:-201.55},9).to({regX:22.8,scaleX:1,scaleY:1,rotation:85.7382,x:-71.15,y:-241.6},10).to({regX:22.9,scaleX:0.9999,scaleY:0.9999,rotation:41.5222,x:-71.2,y:-201.55},10).to({scaleX:1,scaleY:1,rotation:60.491,y:-211.55},10).wait(1).to({regY:61.9,scaleX:0.9999,scaleY:0.9999,rotation:90.9382,x:-71.25,y:-173.55},8).wait(1));

	// pigTail
	this.pigTail = new lib.farmrc58();
	this.pigTail.name = "pigTail";
	this.pigTail.setTransform(-254.55,-152.55,1,1,0,0,0,34.4,61.1);

	this.timeline.addTween(cjs.Tween.get(this.pigTail).to({regY:61.2,rotation:7.2363,x:-254.5,y:-152.45},5).to({regY:61.1,rotation:0,x:-254.55,y:-152.55},4).to({regX:34.3,regY:61.2,rotation:-5.4654,y:-152.45},4).to({regX:34.4,regY:61.1,rotation:0,y:-152.55},4).wait(1).to({regX:34.5,regY:61.2,rotation:3.7182,x:-254.45,y:-147.45},5).to({regX:34.4,regY:61.1,rotation:0,x:-254.55,y:-152.55},6).to({regY:61.2,rotation:10.2058,x:-254.6,y:-146.45},6).to({regY:61.1,rotation:0,x:-254.55,y:-152.55},5).wait(1).to({regY:61.2,rotation:14.9856,x:-254.5,y:-142.45},9).to({rotation:-30.7123,x:-254.55,y:-182.5},10).to({rotation:14.9856,x:-254.5,y:-142.45},10).to({regY:61.1,rotation:0,x:-254.55,y:-152.55},10).wait(1).to({regX:34.3,rotation:-53.9946,x:-254.6,y:-114.55},8).wait(1));

	// pigLegLeftBack
	this.pigLegLeftBack = new lib.farmrc53();
	this.pigLegLeftBack.name = "pigLegLeftBack";
	this.pigLegLeftBack.setTransform(-187.55,-65.1,1,1,0,0,0,17.7,7.3);

	this.timeline.addTween(cjs.Tween.get(this.pigLegLeftBack).wait(18).to({regY:7.4,rotation:-11.7484,y:-65},5).to({regY:7.3,rotation:0,y:-65.1},6).to({regX:17.8,rotation:15.9844,x:-187.45},6).to({regX:17.7,rotation:0,x:-187.55},5).wait(10).to({y:-92.1},10).to({y:-65.1},10).wait(11).to({regX:17.8,regY:7.2,rotation:69.2188,x:-187.5,y:-27},8).wait(1));

	// pigLegLeftFront
	this.pigLegLeftFront = new lib.farmrc53();
	this.pigLegLeftFront.name = "pigLegLeftFront";
	this.pigLegLeftFront.setTransform(-54.55,-63.6,1,1,0,0,0,18.7,8.8);

	this.timeline.addTween(cjs.Tween.get(this.pigLegLeftFront).wait(18).to({regX:18.8,rotation:17.4462,x:-54.45,y:-63.55},5).to({regX:18.7,rotation:0,x:-54.55,y:-63.6},6).to({regX:18.8,rotation:-12.4529,x:-54.5},6).to({regX:18.7,rotation:0,x:-54.55},5).wait(10).to({y:-90.6},10).to({y:-63.6},10).wait(11).to({rotation:-90.6811,x:-54.5,y:-25.65},8).wait(1));

	// shadow
	this.instance = new lib.farmrc60();
	this.instance.setTransform(-134.95,-5.7,2.0435,2.0435,0,0,0,54.5,11.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(18).to({regX:54.6,scaleX:2.244,x:-134.65},5).to({regX:54.5,scaleX:2.0435,x:-134.95},6).to({regX:54.6,scaleX:2.2084,x:-134.7},6).to({regX:54.5,scaleX:2.0435,x:-134.95},5).wait(1).to({regX:54.6,scaleX:2.4087,x:-134.65},9).to({scaleX:1.6742,scaleY:1.265,x:-134.75,y:-5.8},10).to({scaleX:2.4087,scaleY:2.0435,x:-134.65,y:-5.7},10).to({regX:54.5,scaleX:2.0435,x:-134.95},10).wait(1).to({regX:54.6,scaleX:2.8132,x:-134.6},8).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-327,-281.8,345.5,299.5);


(lib.os_Symbol48 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// over_buttons
	this.btn_clock = new lib.btn();
	this.btn_clock.name = "btn_clock";
	this.btn_clock.setTransform(2.55,73.9,0.2316,0.7551,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.btn_clock, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_changesound = new lib.btn();
	this.btn_changesound.name = "btn_changesound";
	this.btn_changesound.setTransform(586.55,74.3,0.2316,0.7551,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.btn_changesound, 0, 1, 2, false, new lib.btn(), 3);

	this.btn_hhmmss = new lib.btn();
	this.btn_hhmmss.name = "btn_hhmmss";
	this.btn_hhmmss.setTransform(586.45,16.2,0.2316,0.7551,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.btn_hhmmss, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_hhmmss},{t:this.btn_changesound},{t:this.btn_clock}]}).wait(1));

	// new_way
	this.newWay = new lib.clockitems();
	this.newWay.name = "newWay";
	this.newWay.setTransform(319.35,151.2,1,1,0,0,0,320.9,138.1);
	this.newWay.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.newWay).wait(1));

	// extra_buttons
	this.instance = new lib.os_additional_controls();
	this.instance.setTransform(610.6,71.1,1,1,0,0,0,25.4,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// old_way
	this.oldWay = new lib.old();
	this.oldWay.name = "oldWay";
	this.oldWay.setTransform(320.9,138.8,1,1,0,0,0,320.9,138.8);

	this.timeline.addTween(cjs.Tween.get(this.oldWay).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_Symbol48, new cjs.Rectangle(-3.5,0,647.3,289.3), null);


(lib.duck_race_flascr_set_18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// lightbpx
	this.lightbox = new lib.carrace_1();
	this.lightbox.name = "lightbox";
	this.lightbox.setTransform(475.6,265.8,1,1,0,0,0,475.6,270.8);
	this.lightbox.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.lightbox).wait(1));

	// loader_bar
	this.loader = new lib.carrace_13();
	this.loader.name = "loader";
	this.loader.setTransform(471,265,1,1,0,0,0,471,265);
	this.loader.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.loader).wait(1));

	// back_to_timer
	this.back = new lib.carrace_19();
	this.back.name = "back";
	this.back.setTransform(45,22.5,1,1,0,0,0,45,22.5);
	this.back.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.back).wait(1));

	// save_update_etc
	this.list = new lib.carrace_20();
	this.list.name = "list";

	this.timeline.addTween(cjs.Tween.get(this.list).wait(1));

	// timer
	this.timer = new lib.os_Symbol48();
	this.timer.name = "timer";
	this.timer.setTransform(156.5,0);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EAC941").s().p("AgBAMIgYABQAFgKAEgOIAPgBIAQABQAFAPAGAJIgbgBg");
	this.shape.setTransform(154.555,427.241,0.5972,0.5972);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFDB47").s().p("AgaALQgLgLALgSIACgDIAXgBIAbABIAEAFQAHAKgJAOQgKAPgQAAQgQAAgMgMg");
	this.shape_1.setTransform(154.538,429.3312,0.5972,0.5972);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFA71E").s().p("AgVAaIAJg3IAiACIAAA5QgWgBgVgDg");
	this.shape_2.setTransform(152.2546,430.8795,0.5972,0.5972);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#ED8D00").s().p("AgRAWIAHgrIAcgBIgBAtIgigBg");
	this.shape_3.setTransform(152.5382,427.8189,0.5972,0.5972);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D17D00").s().p("AgTAYIAAguIAVgBIAlABQAdACAZAFQATADARAFIAVAHIgYAIIgRAFIgFABQgYAFgcADIgXABIgeABIgSAAgAiAAIIgRgFIgEgCIAYgIIAYgGQAagFAcgDIgHArQgpgEghgKg");
	this.shape_4.setTransform(154.7627,427.804,0.5972,0.5972);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AgUApIAAg5IASAAIAdAAIAYgBQAcgDAYgFIAEgBIARgFIAZgJQALAEALAGQAJAIAAAMQAAACgFALIgMAHQgNAJgXAHQg1APhKAAIgUAAgAh/AaQgXgIgNgHIgLgIIgFgNQAAgMAKgIIADgBIAPgIIAFADIARAFQAgAJAqAFIgKA3QgigFgcgHg");
	this.shape_5.setTransform(154.8523,430.2077,0.5972,0.5972);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFDB47").s().p("ACxAZQAAgMgIgIQgLgFgMgEIgWgIQgRgEgSgDQgZgFgdgCIglgBIgVABIgcABQgdADgZAFIgYAFIgZAJIgPAHIgDABQgKAIAAAMIAFAOQgLgJAAgNIABgHQABgJAIgFQALgHAMgEIARgHIAFgBIAGgCQAjgJArgCIAagCIAXgBIAgACQAbAAAXAEQAYADAUAGIAFABIATAGQAOAFAOAHQAIAGADAMQACANgTANQAFgMAAgCg");
	this.shape_6.setTransform(155.0074,428.0578,0.5972,0.5972);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AiUByQAMgTAOgdQANgeAPgmQAnhkApgPQAWAgAKBTQAGA3AMAuIgigBIgWABIgaABQgrADgiAJIgHACIgEABIgSAGIAEgHgACHByIgGgBQgUgGgYgDIgIgRQgTgugRg4QgXhLgYgdIADgBQAwgFAnBrQAQAvAUAmQAQAdARAYIgSgGg");
	this.shape_7.setTransform(154.8225,419.8385,0.5972,0.5972);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFD738").s().p("AAABrQgKgugHg4QgKhSgWggIAHgCQAaAdAWBLQARA4ATAuIAIARQgYgEgagBg");
	this.shape_8.setTransform(156.9425,419.3539,0.5972,0.5972);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("#000000").ss(2,1,1).p("ACCBcQgLgyg+AWQg8AXg6gRQgtgOgDhSQgBgYACgcAiBhJQAOgaASAN");
	this.shape_9.setTransform(174.875,393.3944);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#898782").s().p("AgWA3IgDgEIgGgOQgFgJgDgKQgMgqADgQQADgDAEABQAVgBAMBGIAAAUIAAAJgAAgAaIgBgDIgCgNQgCgIAAgIQgCgkAFgNIAFABQASAEgFA6IgCAQIgDAFg");
	this.shape_10.setTransform(202.366,393.6667);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#ADAAA4").s().p("AgLA7IAAgJIgBgTQgLhGgVAAQgEAAgDACQADgKAIAAQAWgBAKBFIACAUIgCAOIgBAEgAAoAhIACgGIADgQQAEg6gRgEIgFAAQAEgJAHACQASAEgFA6QgCAIgBAIIgEAKIgBAEg");
	this.shape_11.setTransform(202.7293,393.3068);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AhIA+QgSgMgHgXQgHgXAHgTQAHgUASgGQASgGASAMQAKAIAHAKIglAlIAwAHQgBAIgDAIQgHAUgSAGQgFABgGAAQgMAAgMgIgAAnAaQgPgMgFgVQgEgWAIgSQAJgRAQgEIABAAIAKgBIALADQAGACAFAFQAJAIAFAKIglAfIArAKQgBAHgEAHQgIATgRADIgHABQgNAAgMgLg");
	this.shape_12.setTransform(181.0625,353.3923);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AhKBYQgZgVgMglQgLgkAJgfQAIggAXgHQAYgHAYAUIABAAIALALQAQATAJAcQAKAggGAcIgBAIQgFARgHAJQgIAJgLADQgHACgGAAQgSAAgSgPgAhDgnQgSAGgHAUQgHATAHAXQAHAXASAMQARANASgGQASgGAHgUQADgIABgHIgwgIIAlgkQgHgLgKgHQgMgIgNAAQgFAAgGABgAAjAyQgVgVgHgiQgHgkAKgcQALgcAWgFQAXgEAUAVIABABQAKALAHAOIABABQAHAOADAQIADASQACAYgIAUQgFAPgJAIQgIAIgLACIgIABQgSAAgSgSgAA2hCIgBABQgRADgIASQgIASAEAWQAFAUAPANQAPANARgDQARgEAIgTQAEgGABgHIgrgKIAlgfQgFgLgJgIQgFgEgGgCIgLgDIgCAAIgIAAg");
	this.shape_13.setTransform(180.5855,353.1115);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#A5A39D").s().p("AhHBnQgdgYgPgtQgOgrALglQAKgkAagJQAXAFARgEIACABQAJAEAJAIQAIAGAGAIQgYgUgYAHQgXAHgJAgQgJAfAMAkQALAlAZAVQAaAVAXgIQAKgDAIgJQgLAXgUAHQgIACgHAAQgVAAgWgSgAAnA+IgGgHQAFgdgKgfQgJgcgRgTQACgPAFgNIAGgNQAGgLAIgGQAJgHAKgCQAOgDAOAGQAMAFAMAMQAHAHAGAIIgBgBQgVgVgWAEQgXAFgKAcQgMAcAIAkQAIAiAVAVQAVAWAXgFQALgCAIgIQgNAUgUAFIgKABQgVAAgVgVg");
	this.shape_14.setTransform(178.0205,353.1377);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FCA491").s().p("AgSBJQgegHgQgcQgQgaAIgdQAIgfAbgQQAbgQAdAIQAeAIAQAbQAQAbgIAeQgHAdgcAQIgHAEIAAgOQAAgSACgUQgCAUAAASIAAAOQgPAHgPAAQgJAAgKgDgAALAWIABgBIABgDQAIgNAKgBIABAAIAAAAQAFABAGAEQgGgEgFgBIAAAAIgBAAQgKABgIANIgBADIgBABgAAfBFIAAAAg");
	this.shape_15.setTransform(160.7333,383.7973);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFC6B8").s().p("AnMAuQAMgOARgMQAJgHANgHQBNgsBtAAIAgABQAbACAZAEIARAbQgkAEgcAPQgPAJgKALQAjARAtAAQhEAfhZAAQhiAAhKglgAEqAmQgHgOgKgLQgGgIgHgGQgMgMgMgFQgOgGgNADQgLACgJAHQgIAHgGAJQgbgDgdAHIgCgBQAYgFANgXQAFgGADgLIABgDQASgJAUgHQBngkBYAQIAFABQAhAHAXANQgqArg9AdIgEACQgUAJgXAIIgJADIgDABIgBgBgAg1gBIAAgBIACABIgBAAIgBAAg");
	this.shape_16.setTransform(161.2,343.3182);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#B77769").s().p("ABOCCIAXhmQAYAFAbAAIAYgBIgYBgIgLABIgEABIgiABIgZgBgAiog2IgHgOIBZg+IAOAaQAUAgAXAZIhHBWQglgngfg2g");
	this.shape_17.setTransform(140.975,405.8694);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#CC8475").s().p("AAXBOIAhhpQAVAJAYAGIgXBlQgcgDgbgIgAhkgBIBHhXQASATASAPIg1BiQgcgTgagag");
	this.shape_18.setTransform(140.95,410);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F9A28F").s().p("AgmApIgMgIIA1hjIAWAPQANAHANAGIggBpQgegKgbgQg");
	this.shape_19.setTransform(141.4,411.125);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#C9C7BF").s().p("AgrADIArg1QAVAjAXAeQgHARgGATIhKgwg");
	this.shape_20.setTransform(154.325,399.0875);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#AAA8A2").s().p("AAEBOIhVg7QAOgRANgSQAVgfAeg1QAlBFAqBFIAGAKIgrA1IgjgXg");
	this.shape_21.setTransform(146.075,389.275);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#EDE9E1").s().p("AJlEpIgEgHIAEACQgZgigUgiQgNgVgKgUQg3hrAFhUIABgHIAAgCIAAgDIAAgCIABgFQADgSAFgRQAcARAeAJQAbAIAcADQAdACAegCIAEgBIAAAcIgBA3IBCDPIhBgkIgQA2IgUBCgAKBh/QgYgFgVgJQgOgGgMgHIAFgFIAAAAQANgKAqgzIBLAwQgHAYgFAaQgbAAgZgFgAqIjOIA5gYIgCgBQhGAEg+gmIA2gVQgIADgQgLQgQgLgigqQB5ADBLAxQBLAxAPAlIAAABQgUANgwAAg");
	this.shape_22.setTransform(86.925,421.475);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#B5B2AC").s().p("ApANCIgFAbIgSgVIgBAPIgOgVIgHAPIgGgbIgHAGIgOANQALgQAEgRIABgGIgBAAIAAgIQgBgRgCgPIgvh7QgGgLgGgQIgEgOQgIgkAWgbIACgCIABgIQAFgrgJgrQgEgSgOgvQgHgWgIgiQgKg0ADgsQgEg0gBhIIgBhWQgHgwAAgwQAAgfAJgYIgCACQgQgmhLgwQhLgxh5gDIgEgGQBBAAAigGQA1gJA8AXQA8AXAgAqQALAOAGAOIANgKQAmgZA+AAQBCAADQArQDQAqCGAAQAlAAAigJQAfA3AlAnQAZAcAdASIAMAIQgGARgCASIgBAFIAAACIgBACIAAADIAAAHQgGBVA4BrQAKAUAMAUQAUAiAaAjIgEgCIAEAGIgHAIQAAAJAAALQgFAzgVAsQgWArAAAiQAAAGAFAUQAAAMgEAJIgBAGIgEANIgKAXIgpBtQgCAJgBAKIABAAIABAKIAEAeIADAUIgIgJIgFgGIgGAMIgJgJIgGASIgNgNIgDATIgRgbIgEAbIgSgVIgCAPIgNgVIgHAPIgEgSIgBAAIAAgBIgBgIIgVAUQASgdAFgdIABgJIAAgHIAPiEIAAABIACgPIAAgFQgBgGAAgIIAAgWIgKhuQgaAFgdAEQiEARj0AAQhMAAhJgoIgSgLIgGgEQgVAigCAGQgMAXgIAgIgLAxIgEAOIAAACIADAAIgBAFIAUDDIACAnIABAMIgDgDIgLgMIgGAMIgJgJIgGASIgNgOIgDAUgAJuAUQhigzhQhqQgXgegVgjIgGgKQgqhFgnhFQg1hfgvhfQgVgsgCgkIhYAqIAlgyIgBAAQg7AnhIAAIAkguQgGAGgTAAQgTgBgzgTQAYgNAWgKQgfgSgSgWQASgVAfgTQBNgtBtAAQAZAAAXACQAkAEAhAKQAQASAQAWQgZgEgagCIghgBQhtAAhNAtQgMAHgKAHQgRAMgLAOQBJAlBiAAQBZAABEgfQgtAAgigRQAJgLAPgJQAcgQAlgEIAQAcQAjgIARgRIABAAIABAAIgCgBQASgSgCgbQACgOgOgYQBDgPAwAGQAFAsgEAzIATAGQgaAJgJAkQgLAlAOAsQAOAtAeAYQAdAZAcgJQAVgHAMgXQAIgJAFgRIABgIIAHAHQAZAaAagGQAUgEANgVQAIgIAGgPQAIgUgCgZIAuAlQCABmA3CPQA3COiaCOIgDACQhrBghdAAQgtAAgpgWgALgh1QgIgigfAAIgBAAIAAAAQgNAAgRAGIgDABQgjANghAAIgBAAIAAAAQgYAAgXgHIgDgBQgtgNgDhTQADBTAtANIADABQAXAHAYAAIAAAAIABAAQAhAAAjgNIADgBQARgGANAAIAAAAIABAAQAfAAAIAigANMkBQgJAAgDAKQgDARAMAqQADALAFAJIAGAOIADAEIAOAAIADAAIAAgEIADgOIgCgUQgLhFgVAAIAAAAgAOPkFQgFANACAjQAAAJACAIIACANIABAEIALADIADABIACgEIAEgKQAAgIADgIQAFg7gSgEIgDgBQgGAAgDAIgAGqlyQgbARgIAeQgHAeAPAbQAQAbAfAIQAaAHAYgLIAHgEQAbgQAIgeQAIgegRgcQgPgagfgIQgKgDgKAAQgTAAgSAKgAEShiQgTgOgSgTQgXgZgUghQAWgSAUgYIBWA8IAjAWQgrAzgMAKIgBABIgFAEIgWgPgAMDqfIAJgDQAXgIAVgJIAtAfgAJ1qjIgBAAQgGgHgHgHQgKgIgJgEQAdgHAbADIgGANQgFANgBAPIgLgLgAM8q1QA8geAqgrQgXgNghgHIABAAIgGgBQhYgQhnAkQgUAHgSAJQADgSgBgbQARgLAUgJQAVgLAXgIQBogkBYAQQAjAIAZAOQgJAYgUAYQAWACAYAEQgqAjgSAHQgSAIgHgFIAwAgQgoAOgnAAQgYAAgYgFg");
	this.shape_23.setTransform(114.2987,414.3182);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#96938E").s().p("AE4DGIgFAaIgGgHIgCgKIAAAAQAAgKACgJIAphsIAKgYIAEgMIABgHQAFgJgBgLQgEgUAAgGQAAgiAVgrQAWgrAEgzQABgLgBgKIAHgHIAgAyIAUhCIABAUQAAAhgRAjQgSAhAAAjQAAAFAEAVQAAAMgEAKIgBAFIgEANQgFAMgFAJIgpBtQgDANAAAOIAJA6IgHgIIgHgHIgGAMIgJgJIgGASIgNgNIgDASgAmxDFIgFAbIgCgDIgVjEIABgFIgDAAIAAgCIAFgOIAKgwQAIggAMgXQADgGAUghIAGADIATALIgGAUIgIAkQADAMAAAOIAAADIADAAIgBAFIASCdIAEBPIABAKIgDgEIgLgLIgGALIgIgJIgGASIgOgNIgDAUg");
	this.shape_24.setTransform(107.125,472.1);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("rgba(0,0,0,0.298)").s().p("Am8BFQi5gcAAgpQAAgkCagcIAAAEQgEARgLAQIAOgMIgBAgQABASANAIQAOAJAiAAQAqAAALgLQAIgJAAgbIAAgDIADADIgBgMIAJAAQAqAAALgLQAHgIABgcIAAgEIACAEIAAgKQB/gJCZgBQCZAAB+ALQgFAcgSAdIAVgTIABAIIAAAAIAAAPQAAAaAHAGQAJAKAlAAQAfAAAMgIQAMgIABgPIgBgRIAIAKIgCgVIALAAQAfAAAMgHQAJgGACgKQCtAcAAAmQAAApi4AcQi5AdkFAAQkEAAi4gdg");
	this.shape_25.setTransform(98.45,501.2);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#3C4A43").s().p("ApwPMQgNgIgBgTIABggIAHgHIAGAbIAHgPIAOAVIABgPIASAVIAFgbIAQAbIADgTIANANIAGgSIAJAJIAGgMIALAMIAAADQAAAdgIAIQgLALgqAAQgiAAgOgJgAB8O/QgHgHAAgZIAAgQIABAAIAEATIAHgPIANAVIACgPIASAVIAEgbIARAbIADgUIANAOIAGgSIAJAJIAGgMIAFAGIABAQQgCARgLAHQgMAIgfAAQglAAgJgKgAoBOZIgCgmIADADIAEgbIARAbIADgUIANAOIAGgSIAJAJIAGgMIAKAMIAAADQAAAcgHAIQgLALgqAAIgJAAgADmONIgEgeIAHAIIAEgbIAQAbIADgTIAOANIAGgSIAJAJIAGgMIAGAHIAAALIgBAIQgDAKgIAGQgMAHgfAAIgMAAgAp8N4IAAgBIABAAIgBAFIAAgEgAFYp1IgSgbQgQgWgQgTQhmhziRAJQAwhLBPACQBdADBXBSQAsAxASAfQAOAYgCAOQADAcgSASIgBABQgRAQgjAJIgQgcgAInprIgTgFQAEgzgFgsQgQioiHhNQBSglBBAtQBMA1AcB1QAHArABAfQABAcgDARIgBADQgDAMgFAGQgNAXgXAGQgIABgIAAQgMAAgNgDg");
	this.shape_26.setTransform(114.5749,405.8652);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKGAAQA5AAAAA5IAARdQAAA5g5AAMhicAAAQg5AAAAg5IAAxdQAAg5A5AAMBYGAAA");
	this.shape_27.setTransform(476.3,72.475);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_28.setTransform(476.3,72.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_28},{t:this.shape_27}]}).wait(1));

	// Layer_5
	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_29.setTransform(475.175,146.725);

	this.timeline.addTween(cjs.Tween.get(this.shape_29).wait(1));

	// Layer_2
	this.bg = new lib.farmbgi1();
	this.bg.name = "bg";
	this.bg.setTransform(471.9,179,1,1,0,0,0,471.5,266.1);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-47,-52.5,1036.2,724.7), null);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// winner div
	this.listwinners = new lib.an_Div({'id': 'listwinners', 'div':'sdfsdfsdf', 'disabled':false, 'visible':true, 'class':'ui-div'});

	this.listwinners.name = "listwinners";
	this.listwinners.setTransform(705.3,52.05,2.2266,17.1567,0,0,0,0.2,0.3);

	this.timeline.addTween(cjs.Tween.get(this.listwinners).wait(1));

	// sky
	this.instance = new lib.os_Symbol6();
	this.instance.setTransform(-134.25,26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// menu
	this.settings = new lib.duck_race_flascr_set_18();
	this.settings.name = "settings";
	this.settings.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.settings).wait(1));

	// running slow
	this.slowWarning = new lib.os_slowWarning();
	this.slowWarning.name = "slowWarning";
	this.slowWarning.setTransform(827.15,16.65,1,1,0,0,0,114,15.7);
	this.slowWarning.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.slowWarning).wait(1));

	// shuffle_button
	this.shuffle = new lib.shuffle_button();
	this.shuffle.name = "shuffle";
	this.shuffle.setTransform(67.85,57.4,1,1,0,0,0,67.5,10.3);
	new cjs.ButtonHelper(this.shuffle, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.shuffle).wait(1));

	// blac_bar_buttons
	this.sfx = new lib.btn();
	this.sfx.name = "sfx";
	this.sfx.setTransform(92.9,0.05,0.1854,0.5957,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.sfx, 0, 1, 2, false, new lib.btn(), 3);

	this.music = new lib.btn();
	this.music.name = "music";
	this.music.setTransform(47.55,0.05,0.1854,0.5957,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.music, 0, 1, 2, false, new lib.btn(), 3);

	this.back = new lib.btn();
	this.back.name = "back";
	this.back.setTransform(2.55,0.05,0.1854,0.5957,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.back, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.back},{t:this.music},{t:this.sfx}]}).wait(1));

	// winOrder
	this.winOrder = new lib.os_showWinOrder();
	this.winOrder.name = "winOrder";
	this.winOrder.setTransform(787.2,343.15,1,1,0,0,0,-34.4,-78);
	this.winOrder.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.winOrder).wait(1));

	// logo
	this.siteLogo = new lib.os_stopwatchLogo();
	this.siteLogo.name = "siteLogo";
	this.siteLogo.setTransform(775,4,1,1,0,0,0,1,2);

	this.timeline.addTween(cjs.Tween.get(this.siteLogo).wait(1));

	// black_bar_items
	this.cog = new lib.os_cogandeye__vol_bar();
	this.cog.name = "cog";
	this.cog.setTransform(22.85,22.55,1,1,0,0,0,22.5,22.5);

	this.timeline.addTween(cjs.Tween.get(this.cog).wait(1));

	// cats
	this.chickenInstance = new lib.Hen();
	this.chickenInstance.name = "chickenInstance";
	this.chickenInstance.setTransform(-1697.05,44.15,1,1,0,0,0,77.2,113);

	this.dogInstance = new lib.Dog();
	this.dogInstance.name = "dogInstance";
	this.dogInstance.setTransform(-1293.4,151.55,1,1,0,0,0,140.3,135.2);

	this.pigInstance = new lib.Pig();
	this.pigInstance.name = "pigInstance";
	this.pigInstance.setTransform(-830.95,71.05,1,1,0,0,0,152.2,129.6);

	this.goatInstance = new lib.Goat();
	this.goatInstance.name = "goatInstance";
	this.goatInstance.setTransform(-693.45,-220.85,1,1,0,0,0,172,169.3);

	this.sheep = new lib.Sheep();
	this.sheep.name = "sheep";
	this.sheep.setTransform(-1022.95,-191.35,1,1,0,0,0,212.8,165.9);

	this.cow = new lib.Cow();
	this.cow.name = "cow";
	this.cow.setTransform(-390.9,327.45,1,1,0,0,0,244.6,207.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.cow},{t:this.sheep},{t:this.goatInstance},{t:this.pigInstance},{t:this.dogInstance},{t:this.chickenInstance}]}).wait(1));

	// lines
	this.winLine = new lib.os_startLine();
	this.winLine.name = "winLine";
	this.winLine.setTransform(983,343.4,1,1,0,0,0,0,183.7);

	this.trackStart = new lib.os_startLine();
	this.trackStart.name = "trackStart";
	this.trackStart.setTransform(221,159.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.trackStart},{t:this.winLine}]}).wait(1));

	// timer
	this.timer = new lib.os_ingametimer1();
	this.timer.name = "timer";
	this.timer.setTransform(101.2,-0.35,1,1,0,0,0,-280.9,17.1);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// Layer_1
	this.instance_1 = new lib.Symbol128();
	this.instance_1.setTransform(450.5,43.05,1,1,0,0,0,153.5,56);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// hills
	this.hills = new lib.Symbol113();
	this.hills.name = "hills";
	this.hills.setTransform(0,-148.25);

	this.timeline.addTween(cjs.Tween.get(this.hills).wait(1));

	// colorsof
	this.collar = new lib.base();
	this.collar.name = "collar";
	this.collar.setTransform(181.25,-239.95,1,1,0,0,0,628.8,33.8);

	this.henColors = new lib.clr5();
	this.henColors.name = "henColors";
	this.henColors.setTransform(-447.55,-174.15);

	this.pigColors = new lib.clr4();
	this.pigColors.name = "pigColors";
	this.pigColors.setTransform(-447.55,-207.45);

	this.cowColors = new lib.clr3();
	this.cowColors.name = "cowColors";
	this.cowColors.setTransform(-447.55,-240.75);

	this.goatColors = new lib.clr2();
	this.goatColors.name = "goatColors";
	this.goatColors.setTransform(-447.55,-140.85);

	this.dogColors = new lib.clr1();
	this.dogColors.name = "dogColors";
	this.dogColors.setTransform(-447.55,-74.25);

	this.sheepColors = new lib.clr0();
	this.sheepColors.name = "sheepColors";
	this.sheepColors.setTransform(-447.55,-107.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sheepColors},{t:this.dogColors},{t:this.goatColors},{t:this.cowColors},{t:this.pigColors},{t:this.henColors},{t:this.collar}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1500.8,-458.1,3565.3999999999996,1130.3000000000002);
// library properties:
lib.properties = {
	id: '3F0F5A6E7BB8CD49B475CD896D2CF440',
	width: 942,
	height: 530,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"../sounds/clapping.mp3", id:"clapping"},
		{src:"../sounds/farm.mp3", id:"farm"},
		{src:"https://code.jquery.com/jquery-3.4.1.min.js", id:"lib/jquery-3.4.1.min.js"},
		{src:"components/sdk/anwidget.js", id:"sdk/anwidget.js"},
		{src:"components/ui/src/textinput.js", id:"an.TextInput"},
		{src:"components/ui/src/textarea.js", id:"an.TextArea"},
		{src:"components/ui/src/div.js", id:"an.Div"},
		{src:"components/ui/src/combobox.js", id:"an.ComboBox"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['3F0F5A6E7BB8CD49B475CD896D2CF440'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
function _updateVisibility(evt) {
	var parent = this.parent;
	var detach = this.stage == null || this._off || !parent;
	while(parent) {
		if(parent.visible) {
			parent = parent.parent;
		}
		else{
			detach = true;
			break;
		}
	}
	detach = detach && this._element && this._element._attached;
	if(detach) {
		this._element.detach();
		this.dispatchEvent('detached');
		stage.removeEventListener('drawstart', this._updateVisibilityCbk);
		this._updateVisibilityCbk = false;
	}
}
function _handleDrawEnd(evt) {
	if(this._element && this._element._attached) {
		var props = this.getConcatenatedDisplayProps(this._props), mat = props.matrix;
		var tx1 = mat.decompose(); var sx = tx1.scaleX; var sy = tx1.scaleY;
		var dp = window.devicePixelRatio || 1; var w = this.nominalBounds.width * sx; var h = this.nominalBounds.height * sy;
		mat.tx/=dp;mat.ty/=dp; mat.a/=(dp*sx);mat.b/=(dp*sx);mat.c/=(dp*sy);mat.d/=(dp*sy);
		this._element.setProperty('transform-origin', this.regX + 'px ' + this.regY + 'px');
		var x = (mat.tx + this.regX*mat.a + this.regY*mat.c - this.regX);
		var y = (mat.ty + this.regX*mat.b + this.regY*mat.d - this.regY);
		var tx = 'matrix(' + mat.a + ',' + mat.b + ',' + mat.c + ',' + mat.d + ',' + x + ',' + y + ')';
		this._element.setProperty('transform', tx);
		this._element.setProperty('width', w);
		this._element.setProperty('height', h);
		this._element.update();
	}
}

function _tick(evt) {
	var stage = this.stage;
	stage&&stage.on('drawend', this._handleDrawEnd, this, true);
	if(!this._updateVisibilityCbk) {
		this._updateVisibilityCbk = stage.on('drawstart', this._updateVisibility, this, false);
	}
}
function _componentDraw(ctx) {
	if(this._element && !this._element._attached) {
		this._element.attach($('#dom_overlay_container'));
		this.dispatchEvent('attached');
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;