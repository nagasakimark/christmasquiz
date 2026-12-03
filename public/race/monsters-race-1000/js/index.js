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


(lib.timerclockbg = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AH9gdIAAA+QAAADAAADQgFBbhfAAIsxAAQhfAAgEhbQAAgDgBgDIAAhBQAChhBiAAIMxAAQBiAAACBhAn8AnIAAgG");
	this.shape.setTransform(67.1426,13,1.3047,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAAADIAAA+IAAAFQgEBchfAAgAn8AmIAAgFIABAFgAn8AhIAAAAg");
	this.shape_1.setTransform(67.1426,13,1.3047,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-0.7,-1.5,135.7,29), null);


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
	this.shape.setTransform(8.4777,7.0133,0.9798,1.0108);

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

}).prototype = getMCSymbolPrototype(lib.Symbol47, new cjs.Rectangle(0,0,50,60.2), null);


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

}).prototype = getMCSymbolPrototype(lib.Symbol46, new cjs.Rectangle(0,0,14,52), null);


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

}).prototype = getMCSymbolPrototype(lib.Symbol45, new cjs.Rectangle(0,0,17,52), null);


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

	// blue
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#98C7F0","#88B2D7"],[0,1],-5.3,-109.1,5.2,109.2).s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol44, new cjs.Rectangle(0,0,942,173.4), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AAWh1QAoAyAABDQAABEgpAyAg9g1QATAYAAAdQAAAfgTAXAgUhUQAdAlAAAwQAAAxgcAk");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AAFhVQAfAlAAAxQAAAwgdAlAgjg1QATAXAAAeQAAAfgTAX");
	this.shape.setTransform(3.55,11.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AgTh1QAnAyAABDQAABEgoAy");
	this.shape_1.setTransform(10.3,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AABh1QAoAyAABDQAABEgpAyAgohUQAeAlAAAwQAAAxgdAk");
	this.shape_1.setTransform(8.225,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("Ag9g1QATAYAAAdQAAAfgTAXAAWh1QAoAyAABDQAABEgpAyAgUhUQAdAlAAAwQAAAxgcAk");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10__vol_bar, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007700").s().p("AksAoQgBgBgBAAQAAAAAAgBQgBAAAAgBQAAgBAAAAQAAgBAAAAQAAgBABgBQAAAAAAAAQABgBAAAAIAGgCIAIAAIAFgBQAEAAABACQADADgDADIgEACQgHABgJAAgAltAjIgCAAIgEgBIgRgDIgBgBIgBAAIgBgCIgBAAIgBgFIABAAIAAgCQAEgCADABIACABIAAABIAEAAIABABIAWADIAEABQADACAAADIgCADIgDACgAgkAhIgBAAIgBgBQgBAAAAAAQAAAAAAgBQgBAAABAAQAAAAAAgBQgBAAAAAAQAAAAAAAAQgBAAABgBQAAAAAAAAIAAAAIAAgHIAAgDQABgCAEAAIADABIABAAQAAAAAAAAQAAgBAAAAQABAAAAAAQAAAAABAAQgBgBAAAAQAAAAAAAAQAAgBABAAQAAAAABAAIAAgBIABgCIAFgCIAIAAIADABQAAAAABAAQAAAAAAAAQABABAAAAQAAABABAAIAAACIAAACIgBABIgBABIgGABIgDAAIgBABIgBABIgFAGIgBABIAAAAIgBACIAAAAIgBABIgBABIAAAAgAmmAZIgNgFIgDAAIgDgCIgBgFIAAAAIABgCIAFgBIAEABIAJADIACABIAAAAIAWADQAAABABAAQAAAAABAAQAAABAAAAQAAABABAAQAAABAAAAQAAABAAABQAAAAgBABQAAAAAAABIgCACIgDAAgAHoAUIgDgCIgKAAIgDAAQgFgBABgFIACgCQAAAAAAgBQAAAAABAAQAAAAABgBQABAAABAAIAKAAIAEABIgBABQgBAFAFABIAFAAIAGABQAEABACgBIACgBQAGgBADgCIAGgDQAEgBACAEQABADgCADQAAAAgBAAQAAAAAAAAQAAAAAAABQAAAAAAAAQgBAAAAAAQAAAAgBABQAAAAAAAAQgBAAAAABIgFACIgEABIgIABQgLAAgKgGgAGjAWIgSgKIgOACIgEAAQgDgCAAgDQAAgDACgBIASgDQAGAAAHAFQALAHAEAAQAFAAAEgCQADgBADgDIAEgEIAFgDQADAAACACQACADgCACIgCADIgIAHIgDACQgHAEgIAAQgFAAgFgCgAoBAYIgEgDIgCgCIgHAAIgFgBIgCgCIgDgBIgCgCQAAAAgBAAQAAgBAAAAQgBAAAAgBQAAAAAAgBIgBgBQgBgDAAgEIABgCIACgBIAEgBIACABIABABIABACIAAADIABABQABACAFABIAJAAIACACQAAAAABAAQAAAAAAABQAAAAAAAAQABAAAAABIABABIAFgDIACgDQADgCACABQADAAABADQAAABAAAAQABABAAAAQAAABgBAAQAAAAAAABQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAAAABIgIAFIgCABIgEABgAluAVIgIgDIgBAAQgDACgEAAIgCgBIgCgCIgCgCIgFgDIgDAAQgFgBABgFIAAgBQAAAAAAgBQABAAAAgBQABAAAAAAQABgBABAAIAEAAIADABIAFACIAFAEQAAgBAAAAQAAAAABAAQAAgBAAAAQABAAABAAIADAAIAEACIAHADQADABACgBIACgDQABgEAEABQAEABAAAEIgCAGIgDACIgDADIgKABgAFaAQIgCAAIgBAAIgBgBIgCAAIgEgBIgCAAIgBAAIAEgBQABAAAAgBQABAAAAgBQAAAAAAgBQABgBAAAAQAAgBgBgBQAAAAAAgBQAAAAgBgBQAAAAAAgBIACABIABAAIADAAIABABIADAAIABAAIACAAIAFAAIABAAIAEAAIAEgBQAEAAACACIAAABIABAAIAAABIgBAFIgCABIgCAAIgHABgAgCANIgCAAIgCgBIgBgCIgBAAIAAgCIgBAAIABgEIABgBIADgBIADABIABAAIAAABIABAAIAEgBIACAAIAEgDIABgBIACAAQgFgBgEABQAAAAgBABQAAAAAAAAQgBAAAAABQgBAAAAAAQgCABgCgCQgCgDABgCIAAgBIADgDIADgCQAKgCAHADIADABIADgCQADgDAFAAIACAAIAFgBIAIgBIACABQAAAAAAAAQAAAAABAAQAAAAAAABQAAAAAAAAIABABQABADgCADIgDABIgLACIgEAAIgDACIgDACIgCAAIgBAAIAAACIAAAAIgBACIgBABIgCAAIgBABIgBABIgEADIgEACIgCABIgCABgAE5AIIAAgBIAAgCIABgBQAAAAAAAAQAAgBABAAQAAAAAAAAQABAAAAAAIAGgBIAEABIACABIgHABIgEADIgCAEQAAgBgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBgAm9AFIgKgCQAAAAgBAAQAAAAAAgBQAAAAAAAAQAAgBAAAAIgBAAIABgEIABAAIAAgBIABAAIAHgBIACABIADAAIAKABIABAAIABgCIABgEIAAAAIABgBQAAAAAAAAQABAAAAgBQAAAAAAAAQAAAAAAgBQAEgDAFAAIACABQAAAAAAAAQAAAAABAAQAAAAAAABQAAAAAAAAIABAAIAAAFQAAAAgBABQAAABgBAAQAAAAgBABQAAAAAAAAIgCABIgBABIgBAAIAAADIgBABIgCACIgDACIgGABgAIYADIgEgDIgBgCIAAgBIAAgDIABgBQAAAAAAAAQAAgBAAAAQABAAAAAAQAAAAABAAIACgBIAFACQAAABAAAAQAAAAAAAAQABABgBAAQAAAAAAAAIABAAIAAACIABAAIAAACIgBADIgBABIgCAAIgDAAgAkMABIgBgBIgCAAIgQAAIgFAAIgBgBIgCgCIgBgBIAAAAIAAgDIAAAAIABgBIABgBIABgBIABAAIAZABIACABIACABIACADIAAAAIAAADIgBAAIAAABIgCAAIAAABgAH3gEIgFgBIgDAAQgFgBABgFIACgCQAAAAAAAAQAAgBAAAAQAAAAABAAQAAAAABAAIAEgBIAHACQABAAAAAAQAAAAABAAQAAAAAAABQAAAAABAAIAAABIABACIgBAEIgGABIAAAAgAHOgGQgFgBgCgCQgEgDACgEQACgEADABIADACIAIACIAFAAQADAAACADQADADgEADIgGABgAljgIIgSgJIgJAAIgDAAQgBgBgBAAQAAAAgBgBQAAAAAAgBQAAAAAAgBQgBAAABgBQAAgBAAAAQAAgBABAAQAAgBABAAIAEgCIAHAAQAFAAABABIAEACIACABIANAGIADAAIAKgBIALgFIADgCQADgBACABQAAAAABABQAAAAABABQAAAAAAABQABAAAAABQAAAEgFADIgLAGQgEABgNAAIgHgBgAFugJIgCgBIgEgCIgQgDIgBgBIgDABQgDABgCgDIgBgDIAAgCIABgBQAAgBAAAAQAAAAABAAQAAgBAAAAQABAAAAAAIAEgBIADAAIAIACIAFABIADABIAJADIABAAIACAAQABABAAAAQABAAAAAAQABABAAAAQAAAAAAABIABAAIAAACIgBAEIgBAAIgDABgAGsgUQgBAAAAAAQgBgBAAAAQgBgBAAAAQAAgBAAAAIgEgDQgBAAAAgBQgBgBAAAAQAAgBAAAAQAAgBAAAAIABgBIAAgBIABgBQABgDAEACQACAAADADIAGAGIABABIABABIAAADQgCADgEAAQgCAAgDgDgAGLgbIgEgCQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAAAQgCgCAAgDIABgCIABAAQAAgBAAAAQABAAAAgBQABAAAAAAQABAAABAAIACABIAIACIABACIABACIgBAEQgBAAAAAAQgBABAAAAQgBAAAAAAQgBAAAAAAg");
	this.shape.setTransform(10.0438,1.225);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00A600").s().p("AGbAeIgFgBQgCgCABgEIABgBQABAAAAgBQAAAAABgBQAAAAABAAQABAAAAAAIAKACIADAAIAEACQACAEgCACIgDABIgDABgAmbAeIgCAAIgBgBIgCgBIgCgBIgGgEIgCgCQAAAAAAAAQAAAAAAAAQAAAAgBAAQAAAAAAAAIAAgBIAAgEIAAgBQAAAAAAgBQABAAAAAAQAAAAAAAAQAAAAAAAAQAAAAABAAQAAAAAAgBQAAAAABAAQAAAAABAAQAEgBADADIABABQACADAEABIACABQABAAAAgBQABAAABAAQAAAAABgBQAAAAAAAAQADgCADAAIAGACIAEABIgBgEIABgBQAAAAAAAAQAAgBAAAAQAAAAABAAQAAgBAAAAIADgBQACgBADACQACAHgDAGIgBABIAAABIgDABIgDABIgIgBQgBAAAAgBQgBAAAAAAQgBAAAAAAQAAAAgBAAIgEACgAC/AaQgDgCgBgCIAAgEIABgEIAEgCIAHgBIAFAAIAFAAIAAAAQABABAAAAQABABAAAAQAAABAAAAQAAABAAAAQAAABAAABQAAABAAAAQgBABAAAAQAAAAgBABIgEABIgBAAQABAEgCACIgFABQgDAAgEgCgAF2AYIgGgBIgGgBQgEAAABgGIABgBIAAAAIADgCIAGAAIAJABIADABIABABQACAEgCACIgDABIgDABIgCAAgAECgKIgDgBIgEgEIgEgCQgCgDgDgBIgBAAIgBAAIgDAAQAAAAgBgBQgBAAAAAAQAAgBgBAAQAAgBAAAAIgBgCIABgCIABgBIABgCIABAAIAEAAIAGABIACABIACABIABAAIABACIACABIAGAFIABAAIABABIABAAQAAAAABAAQAAABABAAQAAAAAAABQABAAAAABIAAAAIABADIgBACIgBABQAAAAgBAAQAAABgBAAQAAAAgBAAQgBAAgBAAg");
	this.shape_1.setTransform(22.8571,0.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#006600").s().p("AlhA8QgQgBgmgEQgigDgTAAIgaAAQgQABgLgCIgUgDQgJgBgRADQgQACgJgFQgGgDgEgGQgDgGABgGQABgFAFgHIAJgKIAJgMQAGgJAHAAQAEgBAFADIAJADQAGABAMgBQAMgCAGACQgDgHAIgFIANgFIAPgIQALgDAUAJQAOgTAMABQAGAAAMAHQAKAGAHgBIAHgCIAHgCQAGgBAHAHQAJAHAEABQAGACALgDQAMgDAGABQAEABAHAEIAKAFIAKABIAKABQAJABAHAIQAHAIAAAJQAOABAHAOIAFAMIACAHQgBAFgJACQgbAGg4ADIgoACIgHAAgAG7A0IhfgFQg5gEgmADQgHABgFgBQgHgCgBgHQgBgJAOgCIAKAAQAGAAADgCQACgJAHgGQAHgGAIgBQAEgEAEgJIAHgOQAIgLAagOQAKgGAKgCQAMgCAIAFQAIAGACAAIAIgDQAJgEAMAFQAIAEAJAJQAJAHAEAHIAFAKQAEAEAGgBQAGAAAPgFQANgEAHABQAMADAMAPQAGAHAFADIALABQAJAAAOACQAMACAIAHQAEAEABAFQACAGgDAFQgEAGgIABQgKADgRgCIgbgDIgUACIgUADQgNABgSAAIgQAAg");
	this.shape_2.setTransform(11.5389,0.2909);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00A600").s().p("AhMARIgCAAIgGgBIgCgBIgDgCIgBgCIAAgBIgCABIAAABIgCABIgCgBIgDgCIAAgCIAAgBIAAgBIABgCIAEgBIAAgBIABABIAAgCQAAAAAAAAQAAgBAAAAQABAAAAAAQAAgBABAAIABgBIACgBIACgCIADAAQABAAAAAAQABAAAAAAQABAAAAAAQAAAAABAAQAAABABAAQAAAAAAAAQABABAAAAQAAABAAAAIABACIgCACIgEADIAFABIADAAIACACIAAABIABABQAAAAAAABQABAAAAABQAAAAgBABQAAAAAAABQgCAEgCAAIgBgBgAhaAIIABgCIAAAAIgBAAgAg7APIgBgBQAAAAgBgBQAAAAAAgBQAAAAgBgBQAAAAAAgBQABgFAGgCIAJgDIAJgCQAGgBADABIACABIABABQAAABAAAAQABABAAAAQAAABgBAAQAAABAAAAIgBABIgDABQgLACgEACIgEACIgEABIgEACIgBABIgCgBgABcAGIgBgDIgCgCQgEABgDgCIgBgCIgBgBIgBgDIgCgBIAAgCIAAgDQAAgBAAAAQABAAAAgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQAAAAAAgBQAAAAAAAAIAFACIADAEIADADIAAABIABAAIABAAIACAAIABABIADAFQAAABAAAAQAAABAAAAQAAABAAAAQgBABAAAAIgBABIgDAAgAAiACQgCgCABgDIAAgBQACgDADgBIABgBIAIAAQAGAAABADQABABAAABQAAAAAAABQAAABAAAAQAAABgBAAQgBABgDABIgFAAIgDABIgDABIgBABQgBAAAAAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAAGABIgFgBQAAAAgBAAQAAAAAAgBQAAAAAAgBQAAAAAAgBIAAAAIAAgBQAAgBAAAAQAAAAAAgBQAAAAAAgBQABAAAAgBIAFgBIAGABIAIABQAFACAAABIABABQABACgDACQgCABgDAAgAA/gGIgBgBIgBAAIgCgCIgBgCIAAgDIABgBQABAAAAAAQABgBAAAAQABAAAAAAQAAAAABAAIAAgBIAGACIABABIAAACIABADQAAAAAAABQAAAAgBABQAAAAAAAAQAAAAgBAAIgBACIgFgBg");
	this.shape_3.setTransform(12.9167,2.8028);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#008C00").s().p("ABFAOIgDACIgIAAIgPAAIgEgBIAAAAQgHAAgCgCIgDgCIgEgFIAAgCQgBACgFAAIgHgCIgKgBIgrAAIgFgBIAAAAIAAgBQABgBAAAAQAAAAAAAAQAAAAAAgBQAAgBgBAAIgBgCIACgBIABgBQAEgCAFAAQAAAAABAAQABAAAAAAQABABAAAAQABAAAAABIABAAIAJAAQAAABABAAQAAABAAAAQAAABABAAQAAAAABABIAFABIAMABQADAAACgBQACgDgBgCIADAAIAFAAQgCADADADQADACACgCIACAAIAEgBIABADQAAgBAAAAQABAAAAgBQABAAAAAAQABAAABAAIACAAIABAAQABAAAGACIAGADIAAgBQAAAAAAgBQABgBAAAAQAAgBABAAQAAAAABgBIAGAAQAGAAAHABIACgBIACADIADAAIACAAIABgBQABABAAAAQAAABABAAQAAABAAAAQAAABAAAAIACADIABADQgBAEgFAAIgGgCgAhqAPIgCgBIAAgCIACABIAFABIgCABgABcANIgDgBIgDgBIgDgBIgBgDIAAgDIABgCIACgBIAJAAIAEABIACACIABAAQAAAAAAgBQABAAAAAAQABAAABAAQAAAAABAAIACAAIABABIABACIAAADIgBACIgCABQgDACgDgDIAAABQAAAAAAABQgBAAAAABQgBAAAAAAQgBAAAAAAIgBAAIgEgBgAhZANQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAQABgBAAAAQAAgBAAAAQAAgBAAAAQAAgBgBAAIAAgBIABgCIADgCIAJgCIAAAAIgBgDIABgCIABgBIADgCIAFAAIADACIABACIAAABIgKADQgGACAAAFQAAAAAAABQAAABAAAAQABABAAAAQAAABABAAIAAABIgGABIgBAAgAgYgIQgCgFAFgCQADgBAFACIAEADIgHgBIgEABQgBABAAAAQgBABAAAAQAAAAAAABQgBAAAAABg");
	this.shape_4.setTransform(15.175,3.1179);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#006600").s().p("AhwAdQgQAAgGgFQgIgHADgLQADgKALgBQAGgBANADIADAAQAAABAAAAQgBAAAAABQAAAAAAABQgBAAAAAAIABABIgCAAIAAAAIgDABIgBACIgBACIABABIAAABIACADIACAAIACAAIABgBIABgBIAAAAIABADIAEACIAAABIACABIADAAIACgBIADABQACAAACgEQABABABAAQAAAAABABQAAAAABAAQAAAAABAAQACABAFgCQABAAAAABQABAAAAAAQABAAAAAAQAAAAABAAIAEgCIAEgBIAEgCQAEgDAKgBIAEgCIAAABIAFABIArAAIAKAAIAHADQAFAAABgDIAAACIAEAFIADADQACABAHAAIAAAAIAEABIAPABIAIgBIADgCIAGADQAFAAABgEIgBgEIgCgCQAAgBAAgBQAAAAAAgBQAAAAgBgBQAAAAgBAAQABgBAAAAQABgBAAAAQAAgBAAgBQAAAAgBAAIgCgFIgBgBIgCgBIgCAAIAAABIgBgBIgCgDIgEgEIgEgDQAAAAAAABQAAAAgBAAQAAAAAAAAQgBAAAAAAQAAAAgBAAQAAAAAAABQgBAAAAAAQAAABgBAAIAAAEIABABIABACIABACIACACIABABQADACAEAAIABACIgCAAQgHgCgGABIgGABQAAAAgBAAQAAABgBAAQAAABAAAAQgBABAAABIAAABIgGgEQgGgCgBAAIgBAAIgCAAQgBAAAAAAQgBAAgBABQAAAAAAAAQgBABAAAAIgBgDIAEAAQAEgBABgBQAAgBABgBQAAAAAAgBQAAAAAAgBQgBgBAAAAQgBgDgGAAIgIAAIgBAAQgDABgCAEIAAABIgFgBIgDAAIAAAAQgBgCgEgCIgIgBIgDgDQgFgCgDACQgFACACAEIABABIAAABIAAABIgJAAIgBgBQAAAAAAgBQgBAAAAAAQgBgBgBAAQAAAAgBAAQgFAAgEADIgBABIgCABIgCgCQgDgBgGABIgIADIAAgBIgBgCIgDgDIgFAAIgDADIgBABIgBACIABACIAAAAIgJADIgDABIgBACIgBgBIgBgBIgEgBIgEAAIAEgEIABgBIAAgCQAAgBgBAAQAAgBAAAAQAAgBgBAAQAAAAgBAAIACgBIANgJQAHgGAGgBIALgBIALABIAVgDQAJgBAegBQAMgBAGACIAMAFIAMADIARAFQALADAGAAQAGABAMgCQALAAAGAEQAHAEACAJQADAKgFAGQgEAGgQABIhFABQgXABgOgDIgOgDQgJgCgGAAIgLADIgMADQgHACgRAAgABeAEIgBABIAAAEIABACIADACIADABIADABIAFABQABAAAAgBQABAAAAAAQABAAAAgBQAAAAAAgBIAAgBQADADADgBIACgCIABgCIAAgCIgBgCIgBgBIgCgBQAAAAgBAAQgBAAAAAAQgBABAAAAQgBAAAAAAIgBABIgCgDIgEAAIgJAAgAAwgQIgBAAIAAADIAAADIACABIABABIACAAIAFABIABgBQAAAAABgBQAAAAAAAAQAAgBAAAAQAAAAAAgBIAAgDIgBgBIgBgCIgGgBIAAAAIAAAAIgDACgAhlAEIABABIgBAAIAAABg");
	this.shape_5.setTransform(14.0515,2.9857);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8, new cjs.Rectangle(-48.2,-5.7,119.5,12), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#999999","#666666","#556F86","#644A2B"],[0,0.941,1,1],-1.1,164.2,-1.1,-211.9).s().p("EhJlAhcMAAAhC3MCTLAAAMAAABC3g");
	this.shape.setTransform(491.6976,214.025,1.0437,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#89D549","#7CC142","#644A2B","#644A2B"],[0,0.941,1,1],-1.1,164.2,-1.1,-211.9).s().p("EhMzAhcMAAAhC3MCZnAAAMAAABC3g");
	this.shape_1.setTransform(491.7,214.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0.1,0,983.1999999999999,428.1), null);


(lib.Symbol6copy = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#B2B2B2").s().p("AiGChQg4hBAAhcQAAhbA4hDQAnguAzgPQAVgGAXgBQAYAAAVAFQAzANAnAtQA4BAAABdQAABbg4BDQg4BChPABIgCAAQhNAAg3g+gAAAixQg+ABgtA1QgsA2AABJQAABJAsAzQAtA0A+gBQA/gBAtg2QAsg1AAhIQAAhKgsg0Qgsgyg+AAIgCAAgAhPBIQgMgMgCgVIASgCQACAQAIAHQAHAIAKAAQANgBAIgLQAJgLAAgSQAAgRgJgKQgIgJgNAAQgJABgGAEQgHAEgEAHIgQgCIAOhUIBFgBIAAATIg4ABIgHAsQANgKANgBQATAAAMAPQANAOAAAXQAAAWgLARQgOAUgXAAQgTAAgMgMgAAdBCQgOgVAAgtQAAgdAFgRQAFgTAKgJQAKgKAQAAQALAAAIAFQAJAFAFAKQAGAKADAOQADAOAAAZQAAAcgFARQgFASgKAKQgKAKgPAAIgCAAQgTAAgLgQgAA8hDQgLAAgIAMQgIAPAAAoQAAAoAIANQAIANAMgBQALAAAJgOQAIgNAAgnQAAgpgIgNQgIgMgMAAIgBAAg");
	this.shape.setTransform(24.4694,18.825,1.1122,1,0,-90,-64.0382);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6copy, new cjs.Rectangle(0.4,-0.2,48.300000000000004,38.1), null);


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
	this.shape.graphics.f("#B2B2B2").s().p("AjhCHQglg4AohPQAohOBdg4QBdg4BcAAQBcAAAmA4QAaAngMAzQgFAVgMAXQgMAYgRAVQgmAzhCAnQhdA4hcAAQhcAAgmg4gAhGhrQhLAtggA+QggA/AeAtQAeAsBJAAQBKAABKgsQBKgtAgg/QAgg+gegtQgegshKAAQhJAAhJAsgAhgBlQgPgFgFgKQgEgKAIgPQAKgVAXgLQAbgOAuAAQAcAAAPAFQAQAFAEAKQAEAKgHAQQgGALgJAIQgKAJgNAFQgNAGgPADQgPADgZAAQgdAAgPgFgAhJApQgRAIgGAMQgGALAKAJQAJAIAoAAQApAAAQgIQARgJAGgMQAGgLgIgIQgKgIgoAAQgoAAgSAIgAg4gLQgNgOAMgXQAKgTASgMQATgMAUgCIgHASQgQACgLAIQgLAHgGAKQgGANAHAIQAGAJASAAQAQAAAPgJQAOgIAHgNQAEgJgBgGQgCgHgFgEIALgQIBOAOIgjBFIgUAAIAcg4IgogHQAEANgHANQgJATgVAMQgVANgXAAQgWAAgLgLg");
	this.shape.setTransform(24.3691,19.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(0,0,48.8,38.2), null);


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
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("A4wnHMAxhAAAQCWAAAACWIAAJjQAACWiWAAMgxhAAAQiWAAAAiWIAApjQAAiWCWAAg");
	this.shape.setTransform(173.5,45.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("A4wHIQiWAAAAiWIAApjQAAiWCWAAMAxhAAAQCWAAAACWIAAJjQAACWiWAAg");
	this.shape_1.setTransform(173.5,45.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(-2,-2,351,95.2), null);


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
	this.shape.graphics.f("#FF0000").s().p("AnaCbIAAk1IO1AAIAAE1g");
	this.shape.setTransform(47.5,15.5);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,95,31);


(lib.Symb143232 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.Symb143232, new cjs.Rectangle(0,0,40,40), null);


(lib.Symb15212 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.Symb15212, new cjs.Rectangle(0,0,40,40), null);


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


(lib.rtyui25 = function(mode,startPosition,loop,reversed) {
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


(lib.rtyui24 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui24, new cjs.Rectangle(0,-5,400,10), null);


(lib.rtyui22 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui22, new cjs.Rectangle(0,0,17,14), null);


(lib.rtyui21 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui21, new cjs.Rectangle(0,0,17,14), null);


(lib.rtyui20 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui20, new cjs.Rectangle(0,0,16,16), null);


(lib.rtyui17 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui17, new cjs.Rectangle(0,9.5,257.7,30), null);


(lib.rtyui16 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui16, new cjs.Rectangle(0,0,460.9,90.8), null);


(lib.rtyui15 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui15, new cjs.Rectangle(-2,-2,230,188.5), null);


(lib.rtyui14 = function(mode,startPosition,loop,reversed) {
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


(lib.rtyui12 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui12, new cjs.Rectangle(-1.5,-1.5,450.4,53), null);


(lib.rtyui11 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui11, new cjs.Rectangle(-2,1,93.5,37.5), null);


(lib.rtyui10 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui10, new cjs.Rectangle(0,-0.1,150,37.5), null);


(lib.rtyui9 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui9, new cjs.Rectangle(0,0,152.9,37.4), null);


(lib.rtyui8 = function(mode,startPosition,loop,reversed) {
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


(lib.rtyui7 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui7, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.rtyui5 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui5, new cjs.Rectangle(0,0,50,50), null);


(lib.rtyui3 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.rtyui3, new cjs.Rectangle(0,0,18.3,24.5), null);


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


(lib.os_Symbol63 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol63, new cjs.Rectangle(-4,-4,951,540), null);


(lib.os_Symbol62 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol62, new cjs.Rectangle(0,0,700,42.8), null);


(lib.os_Symbol61 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol61, new cjs.Rectangle(0,0,735.4,76.9), null);


(lib.os_Symbol59 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol59, new cjs.Rectangle(0,0,348.9,270.2), null);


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


(lib.os_saveListCover = function(mode,startPosition,loop,reversed) {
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
	this.shape_1.graphics.f("#000000").s().p("AsGckICAkzIDcAAIiAEzgAtcXxIgFgCIB1kYIACABIDZAAIh1EZgAoRTYIB1kYIDcAAIh1EYgAoRTYgAp4PAIBqj9IDcAAIhqD9gAkyLDIBqj+IjcAAIBqj9IDcAAIhqD9IDbAAIhpD+gAkyLDgAheDIIBpj8IDbAAIhpD8gAheDIgAjRg0IBqj+IAOAAIDNAAIhpD+gAB0kyIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstIBqj+IjcAAIBqj9IDcAAIhqD9IDcAAIhqD+gAFIstgAIc0oIBqj9IjcAAIBqj+IDcAAIhqD+IDcAAIhqD9gAIc0og");
	this.shape_1.setTransform(99.5375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AvXckMAX3g5HIG4AAMgX3A5Hg");
	this.shape_2.setTransform(98.375,182.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_crossLine, new cjs.Rectangle(-1.5,-1.5,199.8,368.6), null);


(lib.os_bar = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_bar, new cjs.Rectangle(0,0,700,42.8), null);


(lib.os_backArrow = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_backArrow, new cjs.Rectangle(0,0,44,45), null);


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


(lib.nsloop1 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.nsloop1, new cjs.Rectangle(0,0,21.4,16.9), null);


(lib.nsloop0 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.nsloop0, new cjs.Rectangle(0,0,21.4,15.8), null);


(lib.nscircle = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.nscircle, new cjs.Rectangle(0,0,20.9,20.9), null);


(lib.nsbgr = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.nsbgr, new cjs.Rectangle(0,0,50.2,24.4), null);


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


(lib.monsterbits96 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.rf(["rgba(0,0,0,0.498)","rgba(119,119,119,0)"],[0,1],-2.5,-1,0,-2.5,-1,245.9).s().p("A6mamQrBrBAAvlQAAvkLBrCQLCrBPkAAQPlAALBLBQLCLCAAPkQAAPlrCLBQrBLCvlAAQvkAArCrCg");
	this.shape.setTransform(240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits96, new cjs.Rectangle(0,0,481.6,481.6), null);


(lib.monsterbits93 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#007A00").s().p("AC8F4QgIgFAAgFQAAgHAIgEQAJgEALAAQAMAAAIAEQAIAEAAAHQAAAFgIAFQgIAEgMAAQgLAAgJgEgAH9FQQgIgDAAgHQAAgFAIgFQAJgEALAAQAMAAAIAEQAIAFAAAFQAAAHgIADQgIAFgMAAQgLAAgJgFgAkrFGQgIgEAAgGQAAgGAIgEQAIgEAMgBQALABAIAEQAJAEAAAGQAAAGgJAEQgIAFgLAAQgMAAgIgFgAo2EQQgIgDAAgHQAAgFAIgFQAIgEAMAAQALAAAIAEQAJAFAAAFQAAAHgJADQgIAFgLAAQgMAAgIgFgAJXD/QgIgDAAgHQAAgFAIgFQAIgEAMAAQALAAAIAEQAJAFAAAFQAAAHgJADQgIAFgLAAQgMAAgIgFgAFMDzQgIgEAAgFQAAgGAIgFQAIgEAMAAQALAAAIAEQAJAFAAAGQAAAFgJAEQgIAFgLAAQgMAAgIgFgAI1BwQgIgDAAgHQAAgFAIgFQAJgEALAAQAMAAAIAEQAIAFAAAFQAAAHgIADQgIAFgMAAQgLAAgJgFgArIg1QgIgEAAgGQAAgHAIgEQAIgEAMAAQALAAAIAEQAJAEAAAHQAAAGgJAEQgIAEgLAAQgMAAgIgEgAKhkMQgIgEAAgGQAAgGAIgEQAJgFALAAQAMAAAIAFQAIAEAAAGQAAAGgIAEQgIAFgMAAQgLAAgJgFgAB1ljQgIgDAAgHQAAgFAIgFQAIgEAMAAQALAAAIAEQAJAFAAAFQAAAHgJADQgIAFgLAAQgMAAgIgFg");
	this.shape.setTransform(85.275,61.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AsRCFQDrjNE+AzQBkAPBLgSICdgrQFTh8FbBy");
	this.shape_1.setTransform(102.65,13.2463);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#007A00").s().p("AK4DOQi4j3BLjjQBHAKBIAVQiDC3B9D2QAtBXgKAAQgJAAg2hJgADMCiQiPjAANi0IAOgEQBBgXBCgPQhnCtBzDjQAtBXgKAAQgIAAg2hJgAHFCFQicjRAdjDQBGgJBGACQhkCsByDhQAtBXgKAAQgIAAg2hJgAjJCFQh3iegLiYQArACAsAHIAPACQgXCDBPCaQAsBXgJAAQgJAAg2hJgAn8BIQhMhlgghjQAlgQAmgKQADBkA6BwQAsBXgJAAQgJAAg2hJgArHAdQgbgkgWgkQAUgPAUgOQAOArAXAsQAsBXgJAAQgJAAg2hJg");
	this.shape_2.setTransform(103.7942,27.9048);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("ALiE1QgOAnAgARQBUAjBYA+QAIABAHgBQAIACAJgBQAZADAUAIQAbAKATARQANAaAUAKQAbALATgIQgIgfATgLQAAgYgwgNQgNgCgNgDQgOgEgOgFQgagLgYgSQgCgFgFgFAIkFzQACAGACAHQARAGAOAWQAAABABABAIkFzQBvgaBPgkQBagpAwg0QAMBDhBAVQA/AjAnAuQAHgFASACQARABAIAMQAHAMAAABAJpDSQgXBGhlgNQAVAcAOAdQAMAXAIAYAHgGEQhKAVhqAmQoGC/kehqQihgyisgYQiPgVhNhPQhzkQgPhPQgViKD+jIQDtjTFBAzQBlAPBKgSICegrQFriEFzCLQCkCFA3CgQA3CkgOCiQgBAGAAAGQgHA/gvA0ARIG4QgJAMgUAEARIG4QgUgVAKgRQgLgUgsAMQgXAKgaAEARIG4QAWgWAlAMQgcgigpAGARqIcQAggIAcAgQgHgwgqgSAKyHRQgKAKgUABQgOgGgMgIQgYgPgVgWQgCgFgDgGAKyHRQgPgYANgQQgJgVgtAFQgZAGgZgBALWISQADgYgtgUQgCgBgBAAQgLgEgKgFAHgGEQAWAgAUAjQAPAJAPAAQAZAIASALQACABABABQAXAOAOATQAJAcASAMQAaAQATgFQgCgfAVgIALDI5QAhgCAXAkQABgwgmgZAKyHRQAagSAiATQgVgngpgCAH8C5QgmAFgvAnQgoAhAYAhQAVAXAVAaQAQAVAPAX");
	this.shape_3.setTransform(118.995,60.2477);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#004600").s().p("AgCAUQgYgPgVgVQgCgGgDgGQAZABAZgFQAsgFAJAVQgNAQAPAWQgKALgUABQgOgGgLgIg");
	this.shape_4.setTransform(182.675,104.4519);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#515100").s().p("AjkBDQgCgfAVgIQAmAZgBAwQgXgkghACgADCAmQgIgfATgKQAqARAHAwQgcggggAIgAj1gkQgPgYANgQQApACAVAnQgigTgaASgACWhjQApgGAcAiQglgMgWAWQgUgVAKgRg");
	this.shape_5.setTransform(212.5785,110.4117);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#003C00").s().p("AABAYQgagLgYgRQgCgFgFgEQAagFAYgKQAqgMAMAUQgLARAUAUQgIAMgUAEIgcgJg");
	this.shape_6.setTransform(222.85,102.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#007300").s().p("Am4DKQihgyisgXQiPgVhOhPQDKAVDPBEQGwCiKZkJQAQAVAQAXQhKAUhqAnQlNB7jtAAQiEAAhmgngAJQgFQEQg6CDixIgCAMQgGBAgwA0QgwA0hZApQhPAihvAbQgIgYgMgXg");
	this.shape_7.setTransform(112.625,93.1563);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#004F00").s().p("ACSCdQgUgKgNgaQgSgRgbgKQgVgIgZgDQgIABgJgCIgOAAQhYg+hTgiQgggRAOgnQBZgpAwg0QANBDhCAVQA/AjAnAtQAHgFARACQASABAHAMIAHANQAFAFACAFQAZASAaALIAcAJIAZAFQAwANABAYQgTALAHAfQgIAEgJAAQgNAAgQgHg");
	this.shape_8.setTransform(212.737,98.2056);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#006800").s().p("AMWI+QgSgMgJgcQgOgTgXgOIgDgCQgSgLgZgIQgPAAgPgJQgUgjgWggQgPgXgQgVQgVgagVgXQgJgMAAgNQAAgUAZgVQAvgnAmgFQgmAFgvAnQgZAVAAAUQAAANAJAMQAVAXAVAaQqZEKmwijQjPhEjKgVQhzkQgPhPQgViKD+jIQDtjTFBAzQBlAPBKgSICdgrQFsiEFzCLQCkCFA3CgQA3CkgOCiQiCCxkRA6QgOgdgVgcQAQACAOAAIAAAAIAAAAQBIAAAUg3IACgEIgCAEQgUA3hIAAIAAAAIAAAAQgOAAgQgCQAVAcAOAdQAMAXAIAYIAEANQARAGAOAWIABACQADAGACAFQAVAWAYAPQAMAIAOAGQAKAFALAEIADABQAtAUgDAYQgVAIACAfIgLABQgPAAgTgMg");
	this.shape_9.setTransform(106.186,58.6181);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits93, new cjs.Rectangle(-1,-1,240,122.5), null);


(lib.monsterbits92 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#007A00").s().p("AgjATQgOgIAAgLQAAgKAOgHQAPgIAUAAQAVAAAOAIQAPAHABAKQgBALgPAIQgOAHgVAAQgUAAgPgHg");
	this.shape.setTransform(24.646,94.8919,0.5544,0.5544);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#007A00").s().p("AmhHPQgJgEABgGQgBgGAJgFQAIgEALABQAMgBAIAEQAIAFAAAGQAAAGgIAEQgIAFgMgBQgLABgIgFgAj7BjQgHgEAAgGQAAgGAHgFQAJgDAMAAQALAAAIADQAJAFAAAGQAAAGgJAEQgIAEgLABQgMgBgJgEgAqUgGQgJgEAAgGQAAgGAJgFQAIgDALAAQAMAAAIADQAIAFAAAGQAAAGgIAEQgIAEgMAAQgLAAgIgEgAkrjRQgHgEgBgFQABgGAHgFQAJgEANAAQANAAAQAEQAQAEgKAHIgRAJQgIAFgMAAQgLAAgJgFgAJgjtQgDgFAEgFQAFgHAHgEQAJgEAMAAQALAAAIAEQAJAEAAAHQAAAFgJAFQgIAEgVAAQgVAAgDgEgAEwkAQgZgGgIgEQgJgEAAgHQAAgGAIgEQAJgEALAAQAMAAAMAEQANAFgCAFQgCAGADAKQABAHgJAAIgOgCgAHOkwQgUgDAQgHIAYgMQAJgEALAAQAMAAAHAEQAJAFAAAFQAAAHgJADQgIAFgPAAIgDAAQgPAAgSgDgAkbloQgRAAgRgFQgRgFAOgEQANgFAIgFQAJgEALAAQAMAAAIAEQAJAEgBAHQABAFgJAFQgHAEgPAAIgCgBgAEBmVQgRgBgIgEQgIgEAAgGQAAgGAIgFQAIgDAMAAQAMAAAIADQAIAFAIAHQAHAHgLAEQgJADgOAAIgEAAgAF7mmQgSgIAMgLQALgLAPgHQAPgIAVAAQAVAAAPAIQAOAHAAALQAAALgOAIQgPAHgdAAQgeAAgSgHg");
	this.shape_1.setTransform(94.4,53.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("ANNkvQAogcgLgfQgLgvgsgwQhRhHiIgbQhZgQhQAQQjZAcgpgxQgzg7hhAtQhAA+hqgNQjfAYh+DJQhiCGiXA8QhfgJgnApAMmkZQANAwgNAsQAqg0gDg+AMmkZQAYgLAPgLAMDkLQATgHAQgHALsnJQgCAGgJADQgJACgKgDQgLgCgHgHQgGgHACgGQABgGAJgCQAJgCALACQAKADAHAHQAGAGgBAGgAGujnQgJgBgKgBIAAAAQgTgBgRAAQgLAAgJABQAAAXgHAVQASgVAJgYAGbjpQAAAWgHAWQARgUAJgWQAWACAWABQAAAXgGAWQARgVAJgXAIYjjQABAcgIAaQAVgaAKgcQASgCASgBQAKArgMApQAhgpAFgvQATgDASgDQASgEARgEQAPgEAPgEQAFgBAEgBQAPgFANgEAHajkQAKABAKAAQAVABAVgBQAMAAAMAAAJUjmQASgCASgCAKdjwQAIAogLAnQAggpAGguALekAQAJArgLAoQAigsAFgyACzm8QAAAKgPAHQgQAHgOAAQgNAAgQgHQgRgHAAgKQAAgKARgHQAQgHANAAQAOAAAQAHQAPAHAAAKgArJJSQB9A5BDiPQC9gzCbhlQDskWhDhtIhriuQANgzAxATQDVB7BFgxIBCg1QASgOAqgDAAknMQBOhHBnA1Ap5hdQgVCFBFCGAnmhKQAAC3BOC+AlGkTQgvDCBIC5");
	this.shape_2.setTransform(87.5948,61.0014);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BFBFBF").s().p("AgGAIQgDgDAAgFQAAgDADgDQADgDADAAQAFAAADADQADADAAADQAAAFgDADQgDADgFAAQgDAAgDgDg");
	this.shape_3.setTransform(99.65,15.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgcARQgRgHAAgKQAAgJARgHQAQgHAMAAQAOAAAQAHQAPAHAAAJQAAAKgPAHQgQAHgOAAQgMAAgQgHgAgTgMQgDADAAAEQAAAFADACQADADAEAAQAFAAADgDQADgCAAgFQAAgEgDgDQgDgDgFAAQgEAAgDADg");
	this.shape_4.setTransform(100.95,16.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgDAPQgKgDgHgGQgHgGACgGQACgHAIgBQAKgDAJADQALADAGAGQAHAFgCAHQgCAGgIACIgJABQgFAAgFgBg");
	this.shape_5.setTransform(159.7405,14.5693);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#515100").s().p("AAAgFIAjgEQgFAuggApQALgogJgrgABIgPIAjgHQgGAtggAoQALgmgIgogACJgeIAJgDIAcgJQgFAygiArQALgogJgpgAg8gBIAYgBQgKAbgVAaQAIgagBgagAh6gCIAUABQgJAVgRAVQAGgWAAgVgADRg4QAYgLAPgKQADA+gqAzQANgsgNgwgAi5gIIAAAAIATACQgJAVgRAVQAHgWAAgWgAjxgHIAUgBQgJAWgSAWQAHgWAAgVg");
	this.shape_6.setTransform(147.2571,38.475);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#006800").s().p("ArJJSIiiqsQAngpBfAJQCXg8BiiGQB+jJDfgYQBqANBAg+QBhgtAzA7QApAxDZgcQBQgQBZAQQCIAbBRBHQAsAwALAvQALAfgoAcQgPALgYALIgjAOIgcAJIgJACIgeAIIgjAIIglAGIgkAEIgkADIgYAAIgqAAIgUgBIgsgDIgTgCIAAAAIgkgBIgUABQgqADgSAOIhCA1QhFAxjVh7QgxgTgNAzIBrCuQBDBtjsEWQibBli9AzQgwBmhOAAQgfAAgjgQgAmYErQhOi+AAi3QAAC3BOC+gApJCuQg1hmAAhmQAAgfAFggQgFAgAAAfQAABmA1BmgAktBoQgrhugBhzQAAhNAThNQgTBNAABNQABBzArBugABpnNQgRAHAAAKQAAAKARAHQAQAHANAAQAOAAAQgHQAPgHAAgKQAAgKgPgHQgQgHgOAAQgNAAgQAHgALCnfQgJACgBAGQgCAGAGAHQAHAHALACQAKADAJgCQAJgDACgGQABgGgGgGQgHgHgKgDIgLgBIgJABgAAknMIABgBQAsgnA0AAIAAAAIAAAAQAoAAArAWIABAAIgBAAQgrgWgoAAIAAAAIAAAAQg0AAgsAnIgBABg");
	this.shape_7.setTransform(87.5948,61.0014);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer_2
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("AC0hUQhoCmArBRIkqh+IAPiQQAsh4EsCPg");
	this.shape_8.setTransform(92.875,48.971);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#78462C").s().p("AizAlIAPiQQAsh4EsCPQhoCmArBRg");
	this.shape_9.setTransform(92.875,48.971);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits92, new cjs.Rectangle(-1,-1,177.2,124), null);


(lib.monsterbits91 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#007A00").s().p("AgjATQgOgIAAgLQAAgKAOgHQAPgIAUAAQAVAAAOAIQAPAHABAKQgBALgPAIQgOAHgVAAQgUAAgPgHg");
	this.shape.setTransform(22.896,32.0419,0.5544,0.5544);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#007A00").s().p("AEGBfQgIgEAAgGQAAgGAIgFQAJgEALAAQAMAAAIAEQAJAFgBAGQABAGgJAEQgIAEgMAAQgLAAgJgEgADKALQgIgEAAgGQAAgFAIgFQAIgEAMAAQALAAAJAEQAIAFAAAFQAAAGgIAEQgJAEgLAAQgMAAgIgEgAkugxQgHgEgBgGQABgGAHgEQAJgEALAAQAMAAAIAEQAJAEAAAGQAAAGgJAEQgIAFgMAAQgLAAgJgFgAgLg/QgMgGAAgJQAAgIAMgGQALgGARAAQAQAAANAGQAMAGgBAIQABAJgMAGQgNAGgQAAQgRAAgLgGg");
	this.shape_1.setTransform(43.05,46.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AFaCeQARgaAHgdQAFAhgGAdQgMgDgLgEQgSgGgQgHQgLgEgLgEQgWgJgVgJQgKgFgKgEQANgWAGgZQAEAdgDAbAGUCwQAPgXAGgbQAEAdgEAbQgKgDgLgDQgSgFgRgGAnAgcQA1BhA8A5QBhBbB0gQQBJgGBUAZQAIAEAIADQBhApBhAWQBKAhA1glIBJhFQANgbgfgIQgBAAgBAAAmtkvQAsgJA4AdQA0B4CkBpQB6gKAiAvIBPBLQAbAQAcAPQAJgSAFgUQAEAYgCAWADjBuQgRgIgRgJQgIgEgIgEAEiCJQAPgXAHgbQAEAfgEAb");
	this.shape_2.setTransform(46.3548,30.6037);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#515100").s().p("ABmA+QAPgYAGgaQAEAdgEAaIgVgFgAAsAsQARgaAHgdQAFAhgGAdIgXgHgAgLAXQAOgXAHgaQAEAegEAbIgVgIgAhKgDQANgWAGgZQAEAdgDAZIgUgHgAh8gcQAJgSAFgVQAEAYgCAXIgQgIg");
	this.shape_3.setTransform(76.575,42.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#006800").s().p("AD9EiQhhgWhhgpIgRgHQhTgZhJAGQh1AQhghbQg9g5g1hhQglhmA4itQAsgJA4AdQA1B4CkBpQB5gKAjAvIBOBLQAbAQAcAPIAQAIIAjARIATAJIAsASIAVAIIAiANIAYAHIAjALIAVAGIACAAQAfAIgOAbIhIBFQgcAUgiAAQgeAAgjgQg");
	this.shape_4.setTransform(45.6188,30.6037);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits91, new cjs.Rectangle(0,-1,92.3,63.2), null);


(lib.monsterbits90 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#007A00").s().p("AnWChQgIgBAEgIQADgHAAgGQAAgGAIgFQAJgEALAAQAMAAAIAEQAIAFAAAGQAAAGgXAIQgWAIgIAAIgCAAgAFKBEQAKgEAAgGQAAgGAIgFQAIgEAMAAQALAAAIAEQAJAFAAAGQAAAGgIAEQgJAEgeAAQgdAAAKgEgAjHAtQgTgKAAgGQAAgGAIgFQAJgEALAAQAMAAAIAEQAIAFAAAGQAAAGgFAGIgJAKQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAQgFAAgOgHgAGoAnQgIgEAAgGQAAgGAIgFQAJgEALAAQAMAAAIAEQAIAFADAGQADAGgEAEQgFAEgSAAQgSAAgJgEgAmfgKQgLgFAAgJQAAgIALgGQALgGAQAAQAQAAALAGQAMAGAVAGQAWAGgeAIQgdAIgTAAIgDAAQgRAAgLgGgAAoh+QgLgGAAgIQAAgJALgFQAMgGAQAAQAQAAALAGQALAFAAAJQAAAIgLAGQgLAGgQAAQgQAAgMgGgAFQh6QgUgDgJgFQgIgEAAgGQAAgGAIgEQAJgEALAAQAMAAAIAEQAIAEAGAIQAGAIgGAFQgDAEgKAAIgMgBg");
	this.shape.setTransform(60.1098,44.6048);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AJ7n+QkZB0kbArQnBA+jBDvQg3BCgHBFQgPCMDmC0QCYBgDfAKQBJgCBYgXQBYgYhpAFQhoAEgzABQiJAAh0hCQi5hpA+iWAntCzQAWgQApgMQBnghDegRQG2ghErBN");
	this.shape_1.setTransform(63.5042,51.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#006800").s().p("AnTGVQjni0APiMQAHhFA3hCQDCjvHBg+QEbgrEYh0IBkFhIhmEuQkrhNm2AhQjeARhoAhQgoAMgXAQQAXgQAogMQg9CWC5BpQB0BCCIAAQA0gBBogEQBogFhXAYQhXAXhLACQjegKiYhgg");
	this.shape_2.setTransform(68.4792,51.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits90, new cjs.Rectangle(-1,-1,138,104.2), null);


(lib.monsterbits89 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AHZpCQgPDGh1BsQhGBAgSBLQgICwh9CBIjIDWQg+A5gcBNQgFAhgaAVQhfBFg+g0QhIg+BIhVIBYh9QAfg9gDhDQgZi+A4hsQA4hth7iDQh9iEhFiF");
	this.shape.setTransform(47.25,61.2924);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#006800").s().p("AlmJPQhIg+BIhVIBYh9QAfg9gDhDQgZi+A5hsQA3hth7iDQh8iEhGiFIOxAiQgODGh2BsQhGBAgSBLQgICwh9CBIjIDWQg+A5gbBNQgGAhgaAVQg2AngsAAQggAAgbgWg");
	this.shape_1.setTransform(47.25,61.2924);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits89, new cjs.Rectangle(-1,-1,96.5,124.6), null);


(lib.monsterbits88 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAcjmQgNB1AxBeQAkBFA1BPQAcA6ieAsQgXgBgXgGQg+AEAMhNQAGgXgKgbQgUgyAFgkQADgTgHgUQgMg7gbg4QgLgXgLg3");
	this.shape.setTransform(15.7577,23.1125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#006800").s().p("AgXDgQg+AEAMhNQAGgXgKgbQgUgyAFgkQADgTgHgUQgMg7gbg4QgLgXgLg3IC5gNQgNB1AxBeQAkBFA1BPQAcA6ieAsQgXgBgXgGg");
	this.shape_1.setTransform(15.7577,23.1125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits88, new cjs.Rectangle(-1,-1,33.5,48.3), null);


(lib.monsterbits87 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ADagvQgMgohTACQgCAAgDAAQhXgIhhglQgMgEgMgFQgDgCgEgBQgUgKgkgWACLBkQgOgoATgVQADgFAGgDACvAnQgLgFgLgDADYAXQgZgsAbgaACvAnQAagCAPgOQAxgaA8AnQgghJhLgKACLBkQA0gRA0AwQgQhBg0gbAgGgaQAXADArAAQADAAADABQBSAMAFApAgsA9QgPgehEgKQgCgBgDgBAklhiQgdAggBArQgBA5A6AWQAsAMAfAaQAaApAjALQAwAOAcgQQgRgxAfgVQgBgHgDgGQgGgjA0AYQAZApAkAMQAwAOAcgRAg2CQQA1gSAzAxQgThPhHgW");
	this.shape.setTransform(32.4492,20);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#515100").s().p("Ai6BQQgRgwAfgVQBIAWATBOQg0gwg1ARgAAHAlQgNgnASgVQADgFAGgEQALAEALAFQA0AZAQBCQg0gxg0ASgABUgnQgZgtAbgaQBLAKAgBJQg8gngxAbg");
	this.shape_1.setTransform(45.624,26.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#006800").s().p("AhNCqQgjgMgagpQgfgZgsgNQg6gVABg6QABgqAdggQgIgjAmgrQAlgrA4AjIARAKQAkAWAUAKIAHADIAYAJQBhAlBXAIIAFAAQBTgCAMAoQgbAZAZAtQgPAOgaACQgLgFgLgEQgFgphSgMIgGgBQgrAAgYgCQAYACArAAIAGABQBSAMAFApQgGAEgDAFQgTAVAOAoQgcARgwgPQgkgLgZgpQg1gZAGAkQgOgehEgLIgFgBIAFABQBEALAOAeQADAGABAHQgeAVARAwQgPAJgVAAQgSAAgWgGgADOA2IAAAAg");
	this.shape_2.setTransform(27.1242,17.6235);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits87, new cjs.Rectangle(-1,0,66.9,38.5), null);


(lib.monsterbits86 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AFvpsQAGABACAEQADAGgHAKQgHAJgOAHQgNAHgNABQgLAAgEgGQgCgFAEgIAClqMQAMACAGAJQAGANgQAVQgPAUgeAPQgdAPgZACQgaABgHgNQgGgMALgRADboLQAFABACAEQAEAGgHAKQgIAJgOAHQgNAIgMAAQgMABgDgGQgDgGAFgIAGxBcQAHABADAFQAEAJgJALQgJAMgRAJQgRAJgPAAQgPABgEgIQgEgGAHgKAGSHEQAHABADAFQAEAJgKALQgJAMgRAJQgRAJgPAAQgPABgEgIQgDgGAGgKAE1EWQAMACAGAJQABACAAACQADAMgOASQgPAUgeAPQgMAGgLAFQgQAFgPABQgJAAgHgBQgMgDgFgIQgGgMALgRAChG7QAHABADAFQAEAJgKALQgJAMgRAJQgRAJgPAAQgPABgEgIQgDgGAGgKADyJUQAHABADAFQAEAJgKALQgJAMgRAJQgRAJgPAAQgPABgEgIQgDgGAGgKAANmpQAHACADAFQAEAIgJAMQgJALgQAJQgRAJgPABQgPABgEgIQgEgHAHgJAhEkaQAMACAGAIQABACAAACQADANgOARQgPAVgeAPQgMAGgLAEQgQAGgPAAQgJABgHgCQgMgCgFgJQgGgLALgRAiHgYQAHACADAFQAEAIgJALQgJALgRAJQgRAJgPABQgPABgEgIQgEgHAHgJAllEYQAGAFAAAGQgBAJgOAGQgNAFgUAAQgTgBgNgHQgNgHAAgJQAAgHALgF");
	this.shape.setTransform(147.9584,73.6056);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#787787").s().p("AggARQgCgEADgGIADgFQAIgHAOgHQANgIAMAAQALgBADAGQADAFgHAJQgHAJgOAGQgNAHgMABIgCAAQgKAAgDgFg");
	this.shape_1.setTransform(169.1779,136.2449);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#737282").s().p("AggARQgCgEADgGIADgFQAIgHAOgHQANgIAMAAQALgBADAGQADAFgHAJQgHAJgOAGQgNAHgMABIgCAAQgKAAgDgFg");
	this.shape_2.setTransform(185.1779,121.8449);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#9E9DB2").s().p("ABhIxQgCgDADgGIADgFQAIgJAOgHQAOgHAMgBQALgBADAGQADAGgHAJQgHAJgOAHQgOAHgMAAIgCAAQgKAAgDgFgADIGuQgDgHAGgLIAFgHQANgPAYgMIAOgGQAQgGAOgBQALgBAHADQAFABADAFQAFAJgNAQQgNAPgXAMQgYAMgVABIgGAAQgPAAgFgIgAmPF7QgPgBgLgFQgKgFgBgHQABgEAFgEIAGgCQAKgEAQABQAQABAKAFQALAFgBAHQABAGgLAEQgJAEgLAAIgHgBgAFxDSQgCgDADgGIAEgFQAHgJAOgHQAOgHAMgBQAMgBADAGQADAGgIAJQgHAJgOAHQgOAHgMAAIgCAAQgJAAgEgFgAjHBeQgCgEADgGIAEgFQAHgIAOgHQAOgIAMAAQAMgBADAGQADAFgIAJQgHAKgOAGQgOAHgMABIgCAAQgJAAgEgFgAixiCQgDgIAGgKIAFgHQANgQAYgMIAOgGQAQgGAOgBQALAAAHACQAFACADAEQAFAKgNAPQgNAQgXAMQgYAMgVAAIgGABQgPAAgFgIgAgykyQgCgEADgGIAEgFQAHgIAOgHQAOgIALAAQAMgBADAGQADAFgIAJQgHAKgNAGQgOAHgMABIgCAAQgJAAgEgFgACnmeQgBgDADgFIACgDQAGgIALgFQALgGAKAAQAJgBADAEQACAFgGAHQgGAHgLAGQgLAGgJAAIgDAAQgHAAgDgEgAA4n0QgDgHAGgLIAFgHQANgPAYgMQAYgMAUgBQAUgCAGAKQAFAJgNAQQgNAPgXAMQgYAMgVABIgGAAQgPAAgFgIgAE8oAQgCgDADgFIACgDQAHgHALgGQALgFAJgBQAKgBACAFQACAEgFAIQgGAHgLAGQgLAFgKAAIgDAAQgHAAgCgEg");
	this.shape_3.setTransform(148.0679,66.4669);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("Ak6LZQAGAFAFAFQCxCeCfg2QD4hiFRjxQDSjaBikqQDSgdA2mPQACgegDgcQgMiIhvhCQkziojwAfQjshTiYETQieDdAbEJQANBugbBYQi/Arh+CzQg3BQgWBSAk6LZQhcg7jjgyQh7gdjOjXQlUlfCpl9QAWgxAdgwQFEnWkYHpQiZE2FAGjQBhBsCyAmQBYASBkgkAk6LZQhWhTgQhfQgKg3AOg6QACgIACgH");
	this.shape_4.setTransform(119.0475,85.7042);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#90908F").s().p("AkvIwIgLgKQhWhTgQhfQD0BeGShGQEZgwF2o2IEwnLQADAcgCAeQg2GPjSAdQhiEqjSDaQlRDxj4BiQgoAOgpAAQh7AAiEh2gAp5G5Qh7gdjOjXQlUleCpl+QhRE1DMEEQC/DTB0BZQBIArDXgFQAQBfBWBTQhcg7jjgygAmgF0IAAAAg");
	this.shape_5.setTransform(119.0475,103.6017);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B2B2B1").s().p("AmwKlQgEgXAAgXQAAghAIgiIAEgPIgEAPQgIAiAAAhQAAAXAEAXQjXAFhIgrQh0hZi/jTQjMkFBRk0QAWgxAdgwQFEnWkYHpQiZE1FAGkQBhBsCyAmQBYASBkgkQAWhSA3hQQB+izC/grQAchZgOhtQgbkJCejdQCYkTDsBTQDwgfEzCoQBvBCAMCIIkwHKQl2I3kZAwQirAeiOAAQjBAAiMg2gAmwKlIAAAAg");
	this.shape_6.setTransform(120.6341,73.1047);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits86, new cjs.Rectangle(-1,-1,240.1,173.4), null);


(lib.monsterbits85 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AFUgnQAXjgiqg0QgthihpgsQheg5haBoQgGAGgGAFQgxAygQA4QiMA+gICMQAKBzBVBCQAUALARgGQAOgFAMgRQAdgrASg1QggAjgZAKQgcAKgVgVQgRgPAHgPQADgFAGgGAgfiBQAjgmAtAiQAnAigDAvQgEAngqgEQgygGgZg8QgLgcAQgSgAC2hwQggg9A9gJAEdhRQAUACAPgeADjiMQAgA5AaACADFkAQhQgEgJBIADcj7QAjgNAjAdADujhQAxA3gQA3Ag0khQgmgHAFg7QABhRhFAlAg0khQgPAUgFAaAgKlEQgbAOgPAVAiOhjQg0AMg7glQgGgDgFgEQgGACgEAEQgSAQAcAhQADADADAEQgWAJAFARQACAGAFAHAiUhHQgoAUgngHQgPgDgQgIAibgrQAEgOADgOQAEgOACgOQAFgZACgaQAJiJhcgGAihgXQAEgKACgKQhGAggrgTAgPi7QhAAMgaAqAgPi7QgtgSgmAgAhCh0QgGgqA5gdAgnjVQgYgoAhgcAhGHHQAsAkA5gTQB8glBNAUQA/AVAKhHQACgSAKgYQA5iEgKidQAOg8gmg1QAJAngEAmQgCAOgDANQAIAWAQgNAE0BbQgggvgjgKQACgigZgjQALA3ghAoIgkA/QAMBPgcBPQgmBKAQhKQALhDgMhDQgSAlgXANQABA2gZAxQgfAuARgwQANgrgDgtQAMgcAQAPAE0BbQAIgjAdgSAB5CTQAMgsAbAUADEA8QAQAkARgQQAMgXAAgXAE0BbQAQCAgcB6AE5AvQAEg/gghBACzhUQgnBGATBTAB7hCQgkBmALBoABEAJQg8AWhHhLAAVAhQg6AKgsg1AA0DSQhNAGgsAtAA4iUQgjgegkgJ");
	this.shape.setTransform(36.7483,47.8412);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCCCCC").s().p("AifCdQANgrgDguQAMgcAQAQQABA1gZAyQgPAWgEAAQgEAAAJgYgAhPCLQALhDgMhDQAMgrAbAUQAMBOgcBPQgTAmgFAAQgGAAAIgmgAgFhRQAggogLg3QAZAjgCAjQAAAXgMAXQgFAFgFAAQgLAAgLgagACKhLIAFgbQAEgngJgnQAmA2gOA7QgGAFgFAAQgIAAgFgNg");
	this.shape_1.setTransform(56.9004,61.963);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#535364").s().p("AgLAPQgEgHAAgIQAAgHAEgHQAGgGAFAAQAHAAAFAGQAEAHAAAHQAAAIgEAHQgFAGgHAAQgFAAgGgGg");
	this.shape_2.setTransform(36.45,36.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E4C2D0").s().p("Ag3BBQgRgQAIgPQACgGAGgFQgFgHgCgHQgFgQAXgIIgHgIQgbghASgQQADgDAGgDIALAIQA7AkA0gMIgGAdQgdAOgdAAIAAAAIAAAAQgJAAgKgBIgBgBQgQgDgPgHQAPAHAQADIABABQAKABAJAAIAAAAIAAAAQAdAAAdgOIgHAaIgEACIgCABIAAAAQgpARgeABIgBAAIAAAAQgTAAgQgHQAQAHATAAIAAAAIABAAQAegBApgRIAAAAIACgBIAEgCIgGAUQggAlgZAJQgJAEgJAAQgRAAgOgOgABAgRIAAAAg");
	this.shape_3.setTransform(15.494,42.4639);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#C7C7C7").s().p("AgaB1QglANgCgNQgIgqAjgDIAKAHQgIAPARAQQAUAUAcgKQACAOgXAHIgHABQgVAAgGgZgAgiAmQglANgDgNQgHgpAjgCQATAHgDAYIAOgFIAHAIQgXAIAFARQgFgGgCgKgAhLgaQgVgkAggPQAUACAGAXQAcgYAMAJQAdAQgdAWIgHAEIgLgIQgGADgDADQgHgEgGgJQgUASgKAAQgEAAgDgEgAAchgQgkANgDgNQgHgqAigDQATAJgDAXQAigMAKAMQAVAagiALIgHABQgWAAgGgZg");
	this.shape_4.setTransform(11.8597,37.9557);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F1EDEA").s().p("AgUC8QhVhBgKh0QAIiMCLg+QBcAHgJCIQgCAbgFAYQg0ALg6gjIAHgEQAdgWgegQQgMgJgcAYQgFgXgUgCQghAPAWAkQAHALAegZQAFAJAHAEQgSAQAcAgIgPAFQADgYgSgHQgjACAHApQADANAkgNQACAKAGAGQACAHAFAHQgGAFgDAGIgJgHQgjADAHAqQADANAkgNQAHAcAcgEQAXgHgCgOQAZgJAgglQgSA3gdAqQgMARgOAFQgGADgGAAQgLAAgNgIgABBhIQAjgLgWgaQgJgMgjAMQADgXgSgJQgiADAHAqQADANAjgNQAHAcAcgEg");
	this.shape_5.setTransform(11.6149,37.9559);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#0A0A0C").s().p("AARBCQgygGgZg8QgLgbAQgSQAkgmAsAiQAnAigDAuQgDAjgkAAIgHAAgAgjgpQgFAGAAAIQAAAJAFAGQAFAGAGAAQAHAAAFgGQAFgGAAgJQAAgIgFgGQgFgHgHAAQgGAAgFAHg");
	this.shape_6.setTransform(38.9244,39.4437);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B2B2B1").s().p("AiHHHIABjCQicglgJiBQAOgFAMgRQAdgrASg1IAGgUIAHgcIAGgcQAFgZACgaQAJiJhcgGQAQg4AxgyIAMgLQBahoBfA5QBoAsAtBiQCqA0gXDgQAJAngEAmQgdASgIAjQgggvgjgKQACgigZgjQALA3ghAoQAQAkARgQQAMgXAAgXQAjAKAgAvQAGAuAAAtQAABRgSBOQAShOAAhRQAAgtgGguQAIgjAdgSIgFAbQAIAWAQgNQAKCdg5CEQgKAYgCASQgKBHg/gVQhNgUh7AlQgUAHgSAAQgjAAgdgYgAgWEqQgRAwAfguQAYgxgBg2QAXgNASglQgSAlgXANQgPgPgMAcQhOAGgsAtQAsgtBOgGQADAtgNArgAA4CTQAMBDgLBDQgQBKAmhKQAchPgMhPIAkg/IgkA/QgJgHgGAAQgQAAgIAfgAAhCMQgDgYAAgXQAAhRAchOQgcBOAABRQAAAXADAYgABeBFQgGgcAAgaQAAg0AagvQgaAvAAA0QAAAaAGAcgAD4AvIABgOQAAg4gdg6QAdA6AAA4IgBAOgAg8AjIARgCIgRACIAAAAIgBAAQgsgBgjgmIgBAAIAAAAIgBgCIAAAAIgBgBIgBgBIgCgCIACACIABABIABABIAAAAIABACIAAAAIABAAQAjAmAsABIABAAIAAAAgAgXAOQAMAAALgEIACgBIABAAIgBAAIgCABQgLAEgMAAIgBAAIAAAAQgvgBg2g3IAAAAIgCgBIgBgBIABABIACABIAAAAQA2A3AvABIAAAAIABAAgAhgiBQgQASALAcQAZA8AzAGQApAEAEgnQADgvgmgiQgWgQgTAAQgVAAgTAUgADfhRQAQAAAOgYIAAAAIABgBIAAgBIAAAAIABgCIgBACIAAAAIAAABIgBABIAAAAQgOAYgQAAIgBAAIAAAAIgCAAQgagCggg5QAgA5AaACIACAAIAAAAIABAAgAB1hwQgLgVAAgPQAAgcAogGQgoAGAAAcQAAAPALAVgADOhzQAEgOAAgNQAAgpglgqQAlAqAAApQAAANgEAOgAiDh0IAAgIQAAglAzgaQgzAaAAAlIAAAIgAiqiFQAagqBAgMQAlAJAjAeQgjgeglgJIgBAAIAAAAQgPgHgPAAIgBAAIAAAAQgZAAgXASIgBABIgBABIgBABIABgBIABgBIABgBQAXgSAZAAIAAAAIABAAQAPAAAPAHIAAAAIABAAQhAAMgaAqgAAri8QAIhEBKgBIAAAAIAAAAIAHABIgHgBIAAAAIAAAAQhKABgIBEgAhojVQgKgRAAgPQAAgUATgQQgTAQAAAUQAAAPAKARgADhjrIAAAAIgCgCQgXgSgXAAIgBAAIAAAAQgKAAgLAEQALgEAKAAIAAAAIABAAQAXAAAXASIACACIAAAAIAAAAgAiJjzQAFgaAPgUQghgHAAguIAAgNIAAgCQAAg2gfAAIAAAAIgBAAQgOAAgVAMIgBAAIABAAQAVgMAOAAIABAAIAAAAQAfAAAAA2IAAACIAAANQAAAuAhAHQgPAUgFAagAh1khQAPgVAbgOQgbAOgPAVgAEYAmIAAAAgACwAiIAAAAgAhQi7IAAAAg");
	this.shape_7.setTransform(43.2246,47.8412);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits85, new cjs.Rectangle(-1,-1,75.5,97.7), null);


(lib.monsterbits84 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAfgbQAHABADAFQABACAAACQABAHgHAJQgBABAAAAQgJAKgQAJQgQAJgPAAQgPABgEgIQgEgGAHgK");
	this.shape.setTransform(69.6682,15.0806);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9E9DB2").s().p("AggARQgCgEADgGIADgFQAIgHAOgHQALgHAKgBIAEAAQALgBADAGQADAFgGAIIgBABQgHAJgOAGQgNAHgMABIgCAAQgKAAgDgFg");
	this.shape_1.setTransform(69.8281,15.2949);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AC9g4QAHABADAFQABACAAACQABAHgHAJQgBABAAABQgJAKgQAJQgRAJgPAAQgPAAgFgHQgDgGAHgKAhIgnQAMACAFAJQABACABACQACAMgNARQgQAUgdAPQgNAGgLAFQgQAFgPABQgJAAgHgBQgMgDgFgIQgGgMALgR");
	this.shape_2.setTransform(35.9,28.0063);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#9E9DB2").s().p("Ai6ApQgDgIAGgKIAFgHQANgQAYgLIAOgGQAQgGAOgBQALgBAHADQAFACADAEQAFAKgNAOQgNAQgXAMQgYAMgVAAIgGAAQgPAAgFgHgAB5gJQgCgEADgGIADgFQAIgIAOgHQAMgHAKgBIAEAAQALgBADAGQADAFgGAIIgBABQgHAKgOAGQgOAHgMABIgCAAQgKAAgDgFg");
	this.shape_3.setTransform(36.4329,28.0352);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("AodBdQAaDYEriHIF/ifQCDgSAngEQBzgTBMhHQA5iBihABIj+BMQiHAijIABQhugNhCgx");
	this.shape_4.setTransform(54.2469,22.6174);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B2B2B1").s().p("AodBdQAQjgC4gtQBCAxBuANQDIgBCHgiID+hMQChgBg5CBQhMBHhzATQgnAEiDASIl/CfQhzA0hKAAQh4AAgQiFg");
	this.shape_5.setTransform(54.2469,22.6174);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits84, new cjs.Rectangle(-1,-1,110.5,47.3), null);


(lib.monsterbits83 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AhxieQAEAGgCAGQAAACgCACQgEAFgMABQgBABgBAAQgNAAgRgFQgTgFgLgLQgLgKACgIQADgHALgCADHCiQAEAGgCAFQAAADgCABQgEAFgMABQgBABgBAAQgNABgRgFQgTgGgLgKQgLgKACgJQADgGALgD");
	this.shape.setTransform(56.0473,53.7773);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9E9DB2").s().p("ACYCwQgPgFgJgJQgIgHABgHQABgEAGgCIAGgBQAMAAAPAFQANAEAIAGIADACQAJAIgCAGQgCAGgLABIgBAAIgFAAQgKAAgLgDgAigiQQgPgFgJgIQgIgIABgGQABgEAGgCIAGgBQAMgBAPAFQANAEAIAGIADACQAJAIgCAGQgCAGgLACIgBAAIgFAAQgKAAgLgEg");
	this.shape_1.setTransform(56.0319,53.99);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AlSnoQAIAOANAQQD3EkE5EdIDYCcQAoAggqBPIg2A6IhsApQgWAKgWgUQghi4iligInsoEQgSgUgUgL");
	this.shape_2.setTransform(53.0447,53.6028);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B2B2B1").s().p("AD7HlQghi3iligInsoFQgSgUgUgKIAohBIAugcIA1AVQAIANANAQQD3EkE5EdIDYCcQAoAhgqBOIg2A7IhsAoQgHAEgIAAQgOAAgPgOg");
	this.shape_3.setTransform(53.0447,52.5903);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits83, new cjs.Rectangle(4.2,2.8,97.7,100.7), null);


(lib.monsterbits82 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AlKjmQgQBBBTBNQBiA5BaA+IABAAQCFB/BpCTQBdAtA1gWQA6hYhWhNQiGhjh2hkQhfi1h9h1");
	this.shape.setTransform(33.355,33.4889);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("ACkExQhpiTiFh/IgBAAQhag+hig5QhThNAQhBICMhoQB9B1BfC1QB2BkCGBjQBWBNg6BYQgRAHgWAAQgtAAg+geg");
	this.shape_1.setTransform(33.355,33.4889);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits82, new cjs.Rectangle(-1,-1,68.7,69), null);


(lib.monsterbits81 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AC8AuQBKgOBFAZQgSgjghgPQgSgHgVgCQgBAAgCAAQA+gLA3ATQgag0g/gHQgHAAgYgIQgKgIgOgIQgOgJgWASQgyAAhEgDQgWAAgXgCQg4AMgzADQgSADg0gqQhWgohSArQgmAuAfBDQAaA7CvgLQBygdAyA4QAqAsBEglQBSgTBLAbQgbg1g/gHQgEAAgKgDQgHgCgKgDQgKgIgOgIQgOgJgWASQgyAAhDgDADugCQgIgCgUgGQgKgIgOgIQgDgCgEgBQgMgCgQAOQgyAAhEgD");
	this.shape.setTransform(35.496,11.7496);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("AAZBeQgyg4hyAdQivALgag7QgfhDAmguQBSgrBWAoQA0AqASgDQAzgDA4gMIAtACQBEADAyAAQAWgSAOAJIAYAQQAYAIAHAAQA/AHAaA0Qg3gTg+ALIADAAQAVACASAHQAhAPASAjQhFgZhKAOIgRgFQgKgIgOgIIgBgBQgEgCgFAAIAAAAIgBAAQgKAAgPAMQgyAAhDgDQBDADAyAAQAPgMAKAAIABAAIAAAAQAFAAAEACIABABQAOAIAKAIIARAFQAKADAEAAQA/AHAbA1QhLgbhSATQgfARgaAAQgeAAgXgYgACzgdIAHADIAYAQQAUAGAIACQgIgCgUgGIgYgQIgHgDIAAgBIgCAAIAAAAIgBAAQgLABgOAMQgyAAhEgDQBEADAyAAQAOgMALgBIABAAIAAAAIACAAIAAABg");
	this.shape_1.setTransform(35.496,11.7496);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits81, new cjs.Rectangle(-1,-1,73,25.5), null);


(lib.monsterbits80 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AiklMQglA9BCBrQCHEKAeDnACzEsQijkqg1kp");
	this.shape.setTransform(17.8854,33.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("AAeE5QgejniHkJQhChsAlg8IB/AlQA1EpCjEpQgWBIguAAQgiAAgvgng");
	this.shape_1.setTransform(17.8854,35.2292);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits80, new cjs.Rectangle(-1,-1,37.8,71.5), null);


(lib.monsterbits79 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAfgbQAHABADAFQAEAJgJALQgJALgRAJQgQAJgPAAQgPABgEgIQgEgGAHgK");
	this.shape.setTransform(27.0198,26.6051,1,1,45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9E9DB2").s().p("AggARQgCgEADgGIADgFQAIgHAOgHQANgIAMAAQALgBADAGQADAFgHAJQgHAJgOAGQgNAHgMABIgCAAQgKAAgDgFg");
	this.shape_1.setTransform(26.9777,26.8661,1,1,45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AAfgbQAHABADAFQAEAJgJALQgJALgRAJQgQAJgPAAQgPABgEgIQgEgGAHgK");
	this.shape_2.setTransform(47.173,20.8806);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#9E9DB2").s().p("AggARQgCgEADgGIADgFQAIgHAOgHQANgIAMAAQALgBADAGQADAFgHAJQgHAJgOAGQgNAHgMABIgCAAQgKAAgDgFg");
	this.shape_3.setTransform(47.3279,21.0949);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("AEunCQgDAQgCBcQgBBbhLBNQgsCTAcCiQAGCaipB1QinBziJi1QhDhWAwhpQBahtBIgmQAmiKgmhAQg6hwADgsQACgtAFgq");
	this.shape_4.setTransform(30.2354,56.0221);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B2B2B1").s().p("AkLGLQhChXAvhoQBahtBJgnQAmiJgnhAQg5hwACgtQACgtAFgpQAFgqA7gQQBGgTBhAxQBhAwBbhnQBTheggCqQgEAQgBBbQgCBchKBMQgsCSAcCjQAFCaioB2QhBAsg8AAQhgAAhUhug");
	this.shape_5.setTransform(30.6927,50.5589);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits79, new cjs.Rectangle(-1,0,62.5,102.1), null);


(lib.monsterbits78 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AD8HXQhwAHhIhPQgogsgchGQhKjHh3hEQhcg2gxhAQhIhfAVhSQAUhNBshfQB+hHAqCcQAoCnC7DXQCqByA5BZQASAdAHAa");
	this.shape.setTransform(39.0541,47.2036);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("ABCGPQgogsgbhGQhLjHh3hEQhcg2gxhAQhIhfAVhSQAUhNBshfQB+hHAqCcQAoCnC7DXQCqByA5BZQASAdAHAaQAdC9inAGIgRABQhkAAhDhJg");
	this.shape_1.setTransform(39.2681,47.2036);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits78, new cjs.Rectangle(-1,-1,80.1,96.4), null);


(lib.monsterbits77 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AD4BBQBEAGA0AlQgNg/hAgZQgHgCgYgQQgIgJgMgNQgMgNgcANQg1gOhGgWQgWgHgYgIQg/gDg1gMQgVgBgqhMQhOgyhiAXQg1AlANBQQALBFC5AlQCAABAmBJQAfA6BRgTQBbACBHAyQgNg/hAgZQgEgBgKgGQgHgFgJgFQgJgLgMgNQgMgNgcANQg0gOhGgWAD4BBQgIgEgUgMQgIgLgMgMQgDgEgEgBQgMgFgVAKQg0gPhHgVAC1BnQBSAGBBAtQgJgqgfgYQgQgNgVgIQgBgBgCgB");
	this.shape.setTransform(36.772,19.8009);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("ABuCSQhRATgfg6QgmhJiAgBQi5glgLhFQgNhQA1glQBigXBOAyQAqBMAVABQA1AMA/ADIAuAPQBGAWA1AOQAcgNAMANQAMANAIAJQAYAQAHACQBAAZANA/Qg0glhEgGIgcgQQgIgLgMgMQgDgEgEgBIAAAAQgEgCgEAAIgBAAIAAAAQgKAAgOAHIAAAAQg0gPhHgVQBHAVA0APIAAAAQAOgHAKAAIAAAAIABAAQAEAAAEACIAAAAQAEABADAEQAMAMAIALIAcAQIADACQAVAIAQANQAfAYAJAqQhBgthSgGIAOAHQBAAZANA/QhHgyhbgCgACQBFIAVAYIAQAKIgQgKIgVgYIAAAAQgGgGgJAAIAAAAIgBAAQgJAAgOAGIgBAAQg0gOhGgWQBGAWA0AOIABAAQAOgGAJAAIABAAIAAAAQAJAAAGAGIAAAAg");
	this.shape_1.setTransform(36.772,19.8009);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits77, new cjs.Rectangle(-1,-1,75.6,41.6), null);


(lib.monsterbits76 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ADyhiQg6A1hgBGQh/CQgJBjQgiBGg/gHQhLgUgOgrQgbhNBLg4QAsggAJgYIA3jjQAviABlg2");
	this.shape.setTransform(24.1926,37.532);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("Ai9FhQhKgUgOgrQgbhNBLg4QAsggAJgYIA2jjQAwiABlg2IAIgFQD0h2AGDqQABAphXBQQg6A1hhBGQh+CQgKBjQgfA/g2AAIgMAAg");
	this.shape_1.setTransform(28.5182,35.3292);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits76, new cjs.Rectangle(-1,0,58.1,71.7), null);


(lib.monsterbits75 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AChjRQAEAmgWAVQgpAogbAnQhfCIBYB1Ag8EOQgEgpg7gkQgngkABgxQABhlBliUQACgDACgDQAng6AegRQAHgdAUgS");
	this.shape.setTransform(16.2055,28.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B1").s().p("Ah7DIQgngkABgxQABhlBliUIAEgGQAng6AegRQAHgdAUgSQATgTAJAGIBcBJQAEAmgWAVQgpAogbAnQhfCIBYB1IiABYQgEgpg7gkg");
	this.shape_1.setTransform(16.2055,27.7265);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits75, new cjs.Rectangle(-1,0,34.4,56.5), null);


(lib.monsterbits73 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ag9BsIAPj1QAEgTAOgPQATgSAYgCQACAAACAAQAcAAAUAUQAUAUAAAcQAAAJgCAIIhFDeAg9BsIAnAEIAmAEAg9BsQgcAbAEAgQAoAiApgNQARgGATgPQAIgXgYgc");
	this.shape.setTransform(8.6802,19.168);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#28292C").s().p("Ag2BxIAnAFQAXAcgIAWQgSAQgSAGQAegrgwgigAg2BxQA4hQAOiYQADgqgjgcIAFAAQAaAAAUAUQAUATAAAcQAAAJgCAJIhEDegAg2Bxg");
	this.shape_1.setTransform(11.85,19);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1B1C1E").s().p("AhCCnQgDggAbgbIAnAEIgngEIAQj1QADgTAPgPQARgSAagCQAjAcgDArQgOCXg4BRQAvAhgeArQgLAEgJAAQgeAAgegZg");
	this.shape_2.setTransform(6.7209,19.168);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits73, new cjs.Rectangle(-1,-1,19.4,40.4), null);


(lib.monsterbits72 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ah7hxQD1G2j2JjQASAQASgQQDblfgfkSQggkfgyhYQgxhZgmhlQhYjhFsmzIg+gdQoJF5D9HFg");
	this.shape.setTransform(20.648,94.4465);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4A4B4E").s().p("Ah8OoQD2pjj1m2Qj9nFIJl5IA+AdQlsGzBYDhQAmBlAxBZQAyBYAgEfQAfESjbFfQgJAIgJAAQgJAAgJgIg");
	this.shape_1.setTransform(20.648,94.4465);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits72, new cjs.Rectangle(-1,-0.9,43.3,190.8), null);


(lib.monsterbits71 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AgiiZQgNgNAAgSQAAgTAOgNQANgNATAAQASAAANANQAOANAAATQAAAPgJAMQgHgDgGABQgIACACAPQgIAEgPAAQAAAAgGgCQg4A9gHBJQgJBlAgBSQgBABgBABAgiiZQABgCACgCQAHgDAHACQAIABgDAQQAAABgBAAAAQiNIAAgBAA6CwQAghSgKhkQgGhLg6g8AhMC0QgCgBgBgCQgjhUAKhpQAHhOA/g/AgmC4QgIgEgJgBQgDADgEADQgGAEgIgJQghAFgLAiQA6AXAzgXQgFgMgGgIQgGgKgKgFgAAjC5QgKgTgSgDQgEAHgEABQgDAAgEgIQgVADgJASAAVDGQAFgIAJgFQAJgHAOgCQACAEAHAEQAGAFAKgMQAkhVgKhoQgHhRhDhAAAVDGQgGAIgDAJQA6AXAzgXQgLgggbgGAgWDHQAWAEAVgFAAHCjQgTidAciTAgICjQgYiXAZiW");
	this.shape.setTransform(12.1,23.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4A4B4E").s().p("Ah4DbQALgiAhgFIABABQAFAFAEAAIAAAAIAAAAIAEgBIAHgGQAJABAIAEQAIgSAWgDQgYiXAZiWIgGgCIACgBIAAgGQAAgKgGgBIgEgBIgBAAIAAAAQgEAAgEACIgBAAIgDAEQgMgNAAgSQAAgTAMgNQAOgNATAAQASAAANANQAOANAAATQAAAPgJAMQBCBAAIBRQAKBogkBVQAbAGALAgQgzAXg6gXQADgJAFgIQgUAFgWgEQgHgKgJgFQAJAFAHAKQAHAIAEAMQgZALgcAAQgbAAgdgLgAAUDGQAGgIAJgFQAJgHANgCQAhhSgJhkQgIhLg5g8IAAgBIAAgFQAAgLAFgBIABAAIAEAAIAAAAIAAAAQAEAAAEABIABABIgBgBQgEgBgEAAIAAAAIAAAAIgEAAIgBAAQgFABAAALIAAAFQgIAEgPAAQAPAAAIgEIAAABQgcCTATCdQgFAHgCABQgFAAgDgIQADAIAFAAQACgBAFgHQASADAKATQgJAFgGAIgABHC5QAFAAAHgIIAAAAIAAAAQgHAIgFAAIgBAAIAAAAIgDAAIgBgBIgJgIIAJAIIABABIADAAIAAAAIABAAgAhCC6QgEAAgFgFIgBgBIgDgDQgkhUAKhpQAIhOA/g/IADgEIABAAQAEgCAEAAIAAAAIABAAIAEABQAGABAAAKIAAAGIgCABQg4A9gHBJQgKBlAhBSIgCACIgHAGIgEABIAAAAIAAAAg");
	this.shape_1.setTransform(12.1,23.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits71, new cjs.Rectangle(-1,-1,26.2,48.1), null);


(lib.monsterbits70 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ag9BsIAPj1QAEgTAOgPQATgSAYgCQACAAACAAQAcAAAUAUQAUAUAAAcQAAAJgCAIIhFDeAg9BsQgcAbAEAgQAoAiApgNQARgGATgPQAIgXgYgcAg9BsIAnAEIAmAE");
	this.shape.setTransform(8.6802,19.168);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4A4B4E").s().p("AhCCnQgDggAbgbIAQj1QADgTAPgPQARgSAagCQAjAcgDArQgOCXg4BRQAvAhgeArQgLAEgJAAQgeAAgegZgAgDBwIgngEg");
	this.shape_1.setTransform(6.7209,19.168);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#606163").s().p("Ag2BxIAnAFQAXAcgIAWQgSAQgSAGQAegrgwgigAgPB2IgngFQA4hQAOiYQADgqgjgcIAFAAQAaAAAUAUQAUATAAAcQAAAJgCAJIhEDeIAAAAgAg2Bxg");
	this.shape_2.setTransform(11.85,19);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits70, new cjs.Rectangle(-1,-1,19.4,40.4), null);


(lib.monsterbits69 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAPgEQgugTgpACQhJANgEhPQgQgGgJAOQAVBZA3gLQA4gMAxAcQAAgEAAgEQACgHAGgEQAUgQBHAPQAZgJAdAJQAPAHAAARQgpgYglAZIgEAMQANAnApARQgNAEgPgEQgdgOgHgQQhJgQgDgb");
	this.shape.setTransform(114.0258,83.4369);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2D2E32").s().p("AAcAxQgcgOgHgQQhJgPgDgbIAAgHQACgIAGgEQAUgRBGAQQAZgJAdAJQAPAIAAAQQgpgZglAaIgEANQANAmApAQQgHADgHAAQgGAAgIgDg");
	this.shape_1.setTransform(123.1133,87.2621);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1B1C1E").s().p("AgSAkQg3AMgVhZQAIgPARAHQADBNBJgMQAogDAwAUQgHAEgBAIIAAAHQgzgdg2ANg");
	this.shape_2.setTransform(106.05,79.6744);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("ALmhcQAUAWgdAbQgOAKgbABQgoAEghAWQgKAGgIAIQguAkieAtQgWAHgXAEQgJABgKABAJPjcQgYgWgggUQh+hTiXgfQjYgVkHgCQilgCi2AHQhwAEg1ANQgaAHAPAUQDIACDkBTQHQDYJSgrQgEgFgHgFQhKgxgtgxQgKgKgLgKQkUAJjahfQiPhGivgXAB8BGQgghCAgg9QAcgYAQAYQgmBBAiBLQAaAHAZAFQgbg4AJgyQACgQAHgPQAVgeARAkQghA/AoBKQAVACATABQggguAIg1QAEgVALgYQAwgXADAgQguA+AuBHQgkA7AwBPQAYAZAXAfQAMATgGARQgDAKgKAJAEvGDQAagGAZgJQAUgKALgLAEvGDQAegVgGgeQgkhUh3gZQhngRhdARQhSAKABA3QANArAzATQBZAgBrAOQBPAEBFgRgAhFB2QBLgJBXAJQAjgPgEghQgtgQgxgYQglgSgogWQjPh7i6hNQjVhIhIgwQAAgBAAAAQgNgKgGgJAhFB2QhJAIg/AXQgwAXA+AmQBFAoARAqAhFB2QECgUDED9");
	this.shape_3.setTransform(75.0074,40.075);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1B1C1E").s().p("AD4BUQgkhUh3gYQhmgRheARQhSAKABA2QgRgphFgoQg+gmAwgXQA/gXBJgIQECgUDED8QgLALgUAKQgZAJgaAGQAegVgGgeg");
	this.shape_4.setTransform(82.9447,65.2552);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#595C63").s().p("AjqgWQBMgIBXAIQAjgOgEgiQgghBAgg/QAcgYAPAYQglBCAiBLQAZAIAZAFQgbg5AJgyQACgQAHgPQAVgeARAkQghA/AoBKQAVADATAAQggguAIg0QAEgXALgXQAwgXADAfQguBAAuBHQgkA5AwBQQAYAZAXAeQAMATgGARQgDAKgKAKQjEj8kCATg");
	this.shape_5.setTransform(91.525,54.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#161719").s().p("AG2DWQgohJAhhAIAXAqQgIA0AgAvQgTgBgVgDgAIIBRIATCFIgTACQguhHAuhAgAFfDEQgihLAmhBIAdAuQgJAzAbA4QgZgFgagIgACLBnQjOh6i6hNQjVhIhIgxQCKAXCJAqQCWA6CEBJQB6BJBMBcQgmgSgogXg");
	this.shape_6.setTransform(56.325,28.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#2B2C30").s().p("AhWADQiRhEivgYQEIACDYAWQCWAfB/BRQAgAVAYAVIgyABQj2AAjFhXg");
	this.shape_7.setTransform(93.475,9.043);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#46474E").s().p("Ak4gVQjkhTjIgCQgPgUAagHQA1gNBwgFQC2gGClABQCvAYCPBFQDaBfEUgKIAVAUQAtAxBKAxQAHAFAEAFQhjAHhfAAQndAAmDiyg");
	this.shape_8.setTransform(74.6154,15.7436);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#2D2E32").s().p("ACZF3QhsgOhYggQgzgTgNgrQgBg3BRgKQBegRBmARQB4AZAjBUQAHAegeAVQg4AOg+AAIgegBgAFLg4QgDgggxAXQgLAYgDAWIgYgqQgQgkgWAeQgGAPgDAQIgdguQgPgYgdAYQgfA+AfBBQgtgQgwgYQhMhah5hKQiGhKiWg5QiJgqiJgXIgBgBQgNgKgGgJQDIACDlBTQHPDYJTgrQATAWgdAbQgNAKgcABQgoAEghAWQgJAHgIAIQgvAjieAtQgVAHgYAEg");
	this.shape_9.setTransform(75.267,42.564);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	// Layer_3
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(1,1,1).p("AAPgEQgugTgpACQhJANgEhPQgQgGgJAOQAVBZA3gLQA4gMAxAcAAPgEQAUgQBHAPQAZgJAdAJQAPAHAAARQgpgYglAZIgEAMQANAnApARQgNAEgPgEQgdgOgHgQQhJgQgDgbQAAgEAAgEQACgHAGgEg");
	this.shape_10.setTransform(121.6258,71.7869);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#2D2E32").s().p("AAcAxQgcgOgHgQQhJgPgDgbIAAgHQACgIAGgEQAUgRBGAQQAZgJAdAJQAPAIAAAQQgpgZglAaIgEANQANAmApAQQgHADgHAAQgGAAgIgDg");
	this.shape_11.setTransform(130.7133,75.6121);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#1B1C1E").s().p("AgSAkQg3AMgVhZQAJgPAPAHQAFBNBIgMQApgDAvAUQgGAEgCAIIAAAHQgygdg3ANg");
	this.shape_12.setTransform(113.65,68.0244);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits69, new cjs.Rectangle(-1,-1,152.1,94.4), null);


(lib.monsterbits65 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(0.5,1,1).p("AAPAtIAOAQABBAvIAUAVABQBqQgIgRAVADQgFgNAOgFQAmAKANAZQgagSgiABQAdAFAPAZQgggKgZgGQgHgCgHgBIgFABQgYgCgHgFIhMgqQgQgJgKACQgLACgEAMQgZgmASgVIg0ggQgPgJgDgTQAJg3AagHQAWgGASAYIBcBaQCcBDgUAMQAXADADARQgTgMgsgCQAFgYAgASAALALIASAOAg9gkIASAWAhegmIAMAVAhIAwQgDgUgTgZAgiAMIAMAV");
	this.shape.setTransform(20.625,13.0954);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#353939").s().p("AAxAsQgIgRAVACQgFgMAOgGQAlALAOAZQgagTgiABQAdAGAPAZQgggKgZgGgABHALQAFgWAgARQAXADADARQgTgMgsgDgAh9g7QATAaADAUQgLACgEALQgZglASgWg");
	this.shape_1.setTransform(23.7401,19.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#6A7172").s().p("ABOBvIgFABQgYgCgHgGIhMgqQgQgIgKACQgDgUgTgaIg0gfQgPgKgDgTQAIg2AbgIQAVgFATAYIBcBaQCcBCgUANQgggSgFAXQgOAGAFAMQgVgCAIARIgOgDgABhBMIgUgWgAApBFIgOgRgAgKAoIgMgUgAApAhIgSgOgAgfgHIgSgVgAhGgJIgMgWg");
	this.shape_2.setTransform(19.443,12.3204);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits65, new cjs.Rectangle(3.2,0,34.9,26.3), null);


(lib.monsterbits62 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(0.5,1,1).p("AgWipQAWgEAYAUQAFAEAEAFQAaAbAJAtQAKBCBqBjQAHAJABALACnClQgGAFgKABQgMAAgQgGIjwiCQgUgIgYgaQgZgZgEgvQgBgPAAgIAB5BTIAWATABLAoIAPATAAmg4IAOAbAABgUIARAbAhmgIIASAeAgmAiIATAUAAqBJIAXAPAgwgTIANAZABmB6IAXAT");
	this.shape.setTransform(13.0053,11.5885);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6A7172").s().p("AB7ClIjwiCQgUgIgYgaQgZgZgEgvQgBgPAAgIQACgSAcgJQAdgKAggGQAggHATgMQATgMAIgBQAWgEAYAUIAJAJQAaAbAJAtQAKBCBqBjQAHAJABALQABAWgaAeQgGAFgKABIgBAAQgLAAgQgGgAB9CNIgXgTgACPBmIgWgTgABBBYIgXgPgABaA7IgPgTgAgTA2IgTgUgAhUAWIgSgegAASAHIgRgbgAgjAGIgNgZgAA0gdIgOgbg");
	this.shape_1.setTransform(13.0084,11.5885);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits62, new cjs.Rectangle(-7.1,-6.5,40.300000000000004,36.2), null);


(lib.monsterbits54 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.5,1,1).p("ABdhlQgzBVAsB2AgchNQgjAtAQA0AhKhAQgbAZAMA2AAdhfQg3BEAfA8");
	this.shape.setTransform(40.4047,17.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#555A5B").s().p("ABdhlQgWBqAPBhQgsh2AzhVgAAdhfQgfBDAHA8Qgfg7A3hEgAgchNQgSA0gBAtQgQg0AjgtgAhKhAQgNAngCAoQgMg2AbgZg");
	this.shape_1.setTransform(40.4047,17.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_5
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.5,1,1).p("AEPjjIgKAZACpjhIgMAXAE6ilIgIAXAHKhNIgBAXAGkhbIgQAOAE9hcIgIAQAFMgnIAAARAF4h0IAAAQAE4AvIAAAVAEjAVIgHAMAF2AUIAAATAG6A6IgFAJAHdAIIAAAIAGjgbIAAATAF0BzIgNAQAEqC0IgNANAGVBfIgJAMADMBEIgHAYADnAOIAAAWACYgDIAAAOADohZIgFAaABtBKIgIAZAByg8IgIAVAAnAcIgIATAAFACIgFATAhBiHIgFAOABPAyIgPAaAhQAzIgEASAhGgpIgEATAAsgzIgFARAhpCAIgJASAAVCYIgDAcABFBzIABAVAgOCPIgMAYABNDWIgQAAAAAC9IgbAAAhVCpIgPAAACtB9IgHAWACICNIgNATAEDDAIgOAQAB3DkIgTAAAESBZIgIASAAKBgIgKAXAi+hPIgJAQAh9hnIgGATAj6geIgHAYAkigNIgEANAkbAuIgJAXAm1BUIgDAPAnZAYIgDAQAlPgcIgLAUAlTAsIgJARAmVAMIgIAXAmggZIgHAOAiOBrIgGARAiiCVIgQAAAjvCKIgeAAAjRCYIgcAHAjPBhIgNAVAmEBlIgCAYAkgBcIgNAaAEcgWIgGARAgBiaIgKAZABQigIgIAZACxifIgLAb");
	this.shape_2.setTransform(52.85,14.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_4
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(0.5,1,1).p("AhfhjQAMgIANgJQAZABAHgXQgNgQghgHQgEAAgEgBQACACACACQATATgBAXAAai2QgTgRgXgDQgHgBgHAAQADADADADQAPAQADATQAVANALghQANgGAOgEQAgAGANgUQgSgigwgEIAVA0AgmiKQAQgMAQgMAC1jUQAEgDADgFQgFgJgGgGAEEjfQgCgCgCgDQgTgTgegRQAMAQAEAQQABAGABAGQAAAGAAAGQgBAHgCAHQAdATAWgLQAEgCAEgEQgHgQgOgPgAE1jOQgHgLgLgLQgTgTgegRQAPAUADAVADfjoQgHgJgIgJQgTgTgegRQAQAVACAXQAAADAAAEQgTgVglgDIATAuIACAGQAZAFAOgKQAZAOATgKABijOQAVgEAVgDAhfhjQgPgVgbABQAXAVgGAPQAXAFACgVgAFai+QAAgNgBgMQgBgQgEgJQgEgKgjgrQAUA/gGAOQgDAFgDAFAE4i8QAMAMAQgEAE4i8QADgCACgCQgDgHgFgHAGAjSQgEAWgRAPQgFAEgGAEQACAEADAEQgNgCgLgMQAEgEADgFQAEgFACgFQATgogkg1QAuAlAJAkgAGLiQQgFAFgGAEQACAEADADQANASAagEQACgDABgCQACgCABgDQAGAFAEADQBJBNAdArQABACAAABQg5BQg7A3QgsAqgXASQgMAKgJAJQgEADgDADQgnAigyARQgdAKgiAEQgmAEgsgEQhKgGhZgeQiWgyjlATQg9gBgdgzQgCgFgCgFQgYg9AWhBQARgbA/gPQAWAGALgNQgQgUgbgBQAOAMgEAQAGQiUQgBABgCABQgBABgBABAGyh8QAbgwg0hIQANAkgGAcQgEASgMAOAGPiVQABABAAAAAGNiSQABgBABgCQAhgxg3hMQANAlgGAbAFlidQANARAZgEAERi6QAWAJARgLAi3gzQAQAFAIgQQATgKAUgLAkUgaQAWAKAQgQQgPgdgkgFQAAAAgBAAIABAAQAPAPgCAZgAjuggQAagGAdgNAlRgXQgGgUghgGQANANgDAQAmngMQAZgFAggDQARAIAMgLQAcgCAhgBAifg+QgGgXghgGQASAPgDAZ");
	this.shape_3.setTransform(52.8143,8.7579);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#798383").s().p("ABgCRQhKgGhZgeQiWgyjlATQg+gCgcgyIgEgKQBHA3BmgYQCcghCQA7QDhBeB+hmQAagcAwgiQAvgGBEhvQAegvAmAWQg6BPg6A4QgsAogXATIgWASIgGAGQgnAjgyARQgeAKghADQgVADgWAAQgTAAgUgCg");
	this.shape_4.setTransform(53.4375,23.4797);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#353939").s().p("Am8CPQADgQgNgMQAbABAQAUQgHAJgNAAQgGAAgHgCgAljCAQAEgQgNgNQAhAGAFAUQgGAHgIAAQgHAAgIgEgAkJB6QACgZgPgPIAAAAIABAAQAkAFAPAdQgKAKgMAAQgIAAgJgEgAirBhQACgZgSgPQAhAGAGAXQgGANgKAAIgHgCgAhtBBQAHgPgXgVQAbgBAOAVQgBARgPAAIgJgBgAGQAUIgEgHIALgJQgaAEgNgQIgEgIIALgIQAQgPAFgWQgFAWgQAPIgLAIIAEAIQgNgCgKgMIAHgJQgQAEgMgMIAEgEIgIgOIAIAOIgEAEQgRALgXgJIAJgGQgIgQgNgPQgDgVgPgUQAeARATATQAKALAHALIAGgKQAGgPgUg+QAjArAEAKQAEAJACAQIABAZQATgogkg1QAtAlAKAkQAGgbgNglQA3BLghAyIgCACIgCACIACgCIACgCQANgNAEgSQAGgcgNgkQA0BIgbAvIgDAFIgEAFIgJABQgTAAgLgPgAFggfIAGgKIgGAKgAg6AgQAAgXgSgSIgFgEIAIABQAiAHANAPQgHAWgYAAIgBAAgAAFgNQgDgTgOgQIgHgGIAOABQAYADASARQgHAYgNAAQgGAAgGgEgADqgtIACgOIABgGIgBgGIgCgMIACAMIABAGIgBAGQgTAJgZgNQAEgDADgFQgEgJgHgGIAAgHQgCgXgQgVQAeARATATQAJAJAGAJQgEgQgMgQQAeARATATIAFAFQANAPAIAQIgJAGQgHAEgJAAQgQAAgSgMgABAgrIgVg0QAxAEASAiQgKAPgVAAIgPgBgACag6IgDgGIgSguQAkADATAVQAHAGAEAJQgDAFgEADQgJAHgOAAIgPgCgAC8hWIAAAAg");
	this.shape_5.setTransform(51.6588,-6.1333);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#6A7172").s().p("Ag9DDQiQg8icAiQhmAXhHg3QgYg9AWhAQARgbA/gQQAWAHALgOQAZgEAggEQARAJAMgLIA9gDQAWAKAQgQQAagHAdgMQAQAFAIgQIAngWQAXAFACgUIAZgRQAZAAAHgXIAggYQAVANALggIAbgLQAgAHANgUQAVgFAVgDIACAHQAZAEAOgKQAZAOATgKIgDAPQAdASAWgLQAWAJARgLQAMANAQgFIgHAJQALAMANACQANASAZgEIgLAIIAFAIQANARAagEIADgFIADgEIAKAIQBJBMAdAtIABADQgmgXgeAvQhEBugvAIQgvAhgaAdQhCA1hdAAQhVAAhsgtgAGPiuIABAAIgDADIACgDg");
	this.shape_6.setTransform(52.8143,11.3488);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits54, new cjs.Rectangle(-2.9,-21.6,111.5,60.800000000000004), null);


(lib.monsterbits52 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(0.5,1,1).p("ABlhrQAKAHAKAJQBaBHhFhYQhGhZhOAPQgOACgNAEQgcAIgYAPQgeASgYAbQg8BVAzB1QAcBAA+AbAALiUIAYAAAgmiIIAQgMAhAgxQAegLAVgdQgTALgKgLQALgPAOgOQAigYArAOQAQAcAgAdQgTgfAMgFAB2huIAOAKABRiMIAPAHAA8iAQAUAHAVAOAAniiIANAAAhXhxIANgRAh2g1IAAgWAhkgvIAJgXAiABIIgHghAhfgSIAAgMAiNgEIAAgUAhgAmIgHgaAhQBvIgSgaAhhB7IgUgWAAaCfIAAgBQiAhsAmhjQAHgUAPgUAg3hmIANgRAgqB9IgQga");
	this.shape.setTransform(25.6663,28.9369);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6A7172").s().p("AgYC+QgSgFgQgHQg+gbgchBQgzh0A8hWQAYgbAegRQAYgPAcgIIAbgHQBOgOBGBZQBFBYhahIIgUgPQgVgOgUgHQgrgOgiAYQgOAOgLAOQgPAUgHAVQgmBiCABtIAAAAQACAqghAAQgIAAgLgDgAgqB1IgQgZgAhhB0IgUgWgAhQBnIgSgZgAiABBIgHghgAhgAeIgHgZgAiNgMIAAgTgAhfgZIAAgMgAhkg3IAJgXgAh2g9IAAgWgACEhrIgOgLgAg3htIANgRgAhXh5IANgRgABgiNIgPgHgAgmiPIAQgMgAAjibIgYAAgAA0ipIgNAAg");
	this.shape_1.setTransform(25.6663,29.6594);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#353939").s().p("Ag/AAQAJAKATgKQgUAcgfALQAIgUAPgTgAAngmQAUAGAVAPQgMAEATAeQgggbgQgcg");
	this.shape_2.setTransform(27.8125,20.0125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits52, new cjs.Rectangle(7.5,9.4,36.4,39.5), null);


(lib.monsterbits48 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(0.5,1,1).p("AgaAEQAGg+AKg/QADgMADgEQACgGACAFQACAEABAQQABBSAQBLQABAGACAGQAFAXAGAXQAGATgRATQgTAOgZgSQgPgRACgVQADgtAFgsg");
	this.shape.setTransform(34.0448,7.905);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#353939").s().p("AgVCDQgPgRACgVQADgtAFgsQAGg+AKg/QADgMADgEQACgGACAFQACAEABAQQABBSAQBLIADAMQAFAXAGAXQAGATgRATQgJAGgJAAQgMAAgOgKg");
	this.shape_1.setTransform(34.0448,7.905);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_5
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.5,1,1).p("AAlA1QgUgogmghQgVgSAHAiIAdBFABMA0QgIgIgIgMQgTgrg9gnQgNgJgMgJQgfgZACAkQArBdADAr");
	this.shape_2.setTransform(30.844,10.6748);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#351F35").s().p("AgjgXQgHgiAVASQAmAjAUAmQgZADgSAJg");
	this.shape_3.setTransform(30.8013,12.5385);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6A7172").s().p("AhKg5QgCgkAfAZIAZASQA9AnATArQAIAMAIAIQgVgBgSACQgUgogmghQgVgSAHAiIAdBFQgNAGgJAIQgDgrgrhdg");
	this.shape_4.setTransform(30.844,10.6748);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer_4
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(0.5,1,1).p("AAvgZQACAIAAAIQAAAJgBAJAAvgZQgUgZgqgTQAdAZAIAbQADAKAAAIQgRghg3gZQAeAZAIAbQADAIAAAJQgSggg2gXQAeAZAIAaQAHAUgGAWQgDAGgDAHQAFACADACQAUAIAUgQQAAgCAAgBQAAgBAAgCQABgWgKgTAAiAsQAAgCAAgCQABgVgKgSAADA4QAPACAPgNQAAAAABgBQAPACAQgNQABgDAAgCQAAgJgBgIABPgDQgMghgpghQAQAXAFAV");
	this.shape_5.setTransform(20.7,16.9695);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#353939").s().p("AglBDIgIgEIAGgNQAGgWgHgUQgIgagdgZQA1AXASAgQAAgJgDgIQgIgbgegZQA3AZARAhQAJAQAAASIgBAFIABACIgBACIAAABQgPANgPgCIAAgBIAAgCIAAgFQAAgTgJgRQAJARAAATIAAAFIAAACIAAABIAAADQgNALgNAAQgHAAgHgDgAAhAsIABgCIgBgCIABgFQAAgSgJgQQAAgIgDgKQgIgbgdgZQAqATAUAZQACAIAAAIQAAAJgBAJQABgJAAgJQAAgIgCgIQgFgVgQgXQApAhALAhIgJACIACAMIgGAAQABAIAAAJIgBAFQgOALgNAAIgFAAgAAhAsIAAAAg");
	this.shape_6.setTransform(20.7,16.9695);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	// Layer_2
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").ss(0.5,1,1).p("AAFhvQgBgFACgGQACgGABgDAAYgjQgRgFgLgPQACgBACAAAAYgjQgBgCAAgCQgBgDACgDQACgDADAAQACAAACABQADACABAEQAAADgCADQAAABgBAAAAqghQAEgLgFgKQgBgBgBgCQgUgDgTAEQASgOAZACAEOANQgEgCgDgCQhfgeg+gfQgohJg3ghIgugSABBAWQAFgBAEgHQAHgJABgBABKBPIgRgCQAAALgMACQABgHgLgHQAKAAAMABABhBbQgHgFgHgGQgEAAgFgBQAHASgDAPQAPgHAEgOgAB6AtQAGgBAGgFQAGgFACgFAAYgjQAFABAFAAQAEABAEAAQAEAAAEAAAAvgZQgYACgUgMAC9CAQAIAOgBANQgFACgGAAQgiAwhng4Qg3gagjgBQgkAAgigVQgigUhiBYAC0B+QgDAeggAPQAMgbgPgdIgKgEIAAgBQgOgGgMgHQAJAUgOAMQAXgCAIgQABqBhIgJgGAEOANQAlAVgJAqQgFAWgUAMQgPAbgTgCQgIgBgIgBQgSgCgQgEQAAABAAAAIgJgCAEVBVQABAFgGAEQgGAFgJABQgJABgHgCQgHgDgBgFQgBgFAGgEQAGgFAJgCQAJgBAHADQAHADABAFgAEOANQgkAHgOAeQgGAYAHAWQALAVApgHACOBzQASAGAUAFAkrguQBBgXAogiQBYhaBHARAjcgCQAVgTABgPAiWAxQAIgGACgDQAHgGABgG");
	this.shape_7.setTransform(45.371,28.8558);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#879091").s().p("ABzBeIgRgCIgigGIAAABIgJgCQgUgFgRgGIgKgEIAAgBQgOgGgMgHIgIgGIgOgLIgJgBIgSgCIgWgBQgngGgKgaQgEgOgFgLQgFgLAagKIAvgCQAugOAQgiQA9AfBeAfIAHAEQgkAHgOAdQgGAYAHAWQAMAVApgHQgOAZgRAAIgDAAgAAJgBQgGAEgEABQAEgBAGgEQAGgFADgFQgDAFgGAFgAgygaQgEAHgEABQAEgBAEgHIAIgKIgIAKg");
	this.shape_8.setTransform(57.8276,32.9604);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DCDCDC").s().p("AgEAGIgCgEQAAgCABgDQACgDADAAQAAAAAAAAQABAAAAAAQABAAAAABQABAAABAAQADACAAADQABADgCADIgBABIgJgBg");
	this.shape_9.setTransform(48.3488,24.675);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4D5353").s().p("AglAiQgHgWAGgXQAOgeAjgHQAmAVgKApQgFAWgTAMQgLABgHAAQgZAAgJgPgAgEANQgJACgGAFQgGAEABAFQAAAFAHADQAHACAJgBQAIgBAGgFQAGgEAAgFQgBgFgHgDQgFgCgGAAIgEAAg");
	this.shape_10.setTransform(71.2075,35.097);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#6A7172").s().p("ABaCVQg4gagigBQgkAAgigVQgigUhiBYQhchjAlh0QBBgXAogiQBYhaBGARIAAAAIAvASQA3AhAoBJQgPAigvAOIguACQgaAJAFALQAEALAEAPQALAaAnAGQALAHgBAHQAMgCAAgLIARACQAHASgDAPQAPgHAEgOIAJAGQAJAUgOAMQAXgCAIgQIAKAEQAPAdgMAbQAggPADgeIAJACQAIAOgBANIgLACQgQAWgeAAQgkAAg3gegAhiAoIgKAJIAKgJQAHgGABgGQgBAGgHAGgAiygCQAVgTABgPQgBAPgVATgABUgYIADAAIABAAIABgBIgBABIgBAAIgDAAIAAAAIgBAAQgSgBgPgIIgBAAIgBAAIgDgCIADACIABAAIABAAQAPAIASABIABAAIAAAAgABUghIAIAAIgIAAgAAqg4IgFABQAMAPARAFIAKABIAIABQAEgLgFgKIgCgDQgTgDgUAEIACgCIABAAQAOgKATAAIAAAAIAAAAIAHAAIgHAAIAAAAIAAAAQgTAAgOAKIgBAAIgCACIAAAAgAAvhvIAAgDIABgIIADgJIgDAJIgBAIIAAADgAEJCFQAJALgRAGQAFgIADgJgAAqg4IAAAAg");
	this.shape_11.setTransform(41.159,28.8558);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#151515").s().p("AgNALQgHgCgBgFQgBgEAGgFQAGgFAJgBQAIgBAHADQAHACABAFQABAEgGAFQgGAEgJABIgGABQgFAAgEgCg");
	this.shape_12.setTransform(70.8948,37.6406);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#A89284").s().p("ABDAeQABgNgIgOIAAgBIAiAGQgDAJgFAIQgJAOgPAKQAFgJAAgKgAANgJQASAGAUAEQgDAeggAPQAMgbgPgcgAgWgbQAMAHANAGIAAAAQgHAQgWACQANgLgJgUgAg1gtIAJABIANALQgEAOgPAHQADgPgGgSgAhdgwIAWABQAAALgMACQACgHgMgHg");
	this.shape_13.setTransform(58.25,41.375);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AAPAMIABgBQACgDgBgEQAAgDgDgBQgBgBAAAAQgBAAAAAAQgBAAgBgBQAAAAgBAAQgDABgCABQgBADAAAEIACADQgRgFgLgOIAEgBQATgEATAEIACADQAGAJgEALIgIgBg");
	this.shape_14.setTransform(47.3308,24.2159);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]}).wait(1));

	// Layer_6
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#000000").ss(0.5,1,1).p("AA7BSQgEgIgEgJQgBgDgBgDQgIgwgwg0QgKgNgJgMQgZgggHAjQARBlgHAr");
	this.shape_15.setTransform(41.225,5.3108);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#6A7172").s().p("AAyBPQgPgEgOgDQg7ADgKAGQAHgrgRhlQAHgjAZAgIATAZQAwA0AIAwIACAGIAIARIgJgDg");
	this.shape_16.setTransform(41.225,5.3108);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_16},{t:this.shape_15}]}).wait(1));

	// Layer_7
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#000000").ss(0.5,1,1).p("AAdBsQAChfgEhfQgHgygKAzQgKBNgdBiQAWABAZAHg");
	this.shape_17.setTransform(42.1196,2.6874);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#353939").s().p("AASBmQgZgHgWgBQAdhiAKhNQAKgzAHAyQAEBfgCBfg");
	this.shape_18.setTransform(42.1196,2.6874);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_18},{t:this.shape_17}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits48, new cjs.Rectangle(11.9,-9.1,64.5,56.9), null);


(lib.monsterbits45 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ADsBbIAOA7ADEjBIAAA6AgIADIAeA+ACBj3IgNA/AgejpIgWA+AAfjFIAABnACGgKQgFAfATAZQACAEACABABeCfIAaBCAC7CWIAfBiAh3BuIgXBHAixgFIhIBg");
	this.shape.setTransform(102.775,33.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AAki2IgwA2ABwkGQAGApgUAiQgCADgDACAAXlfIg1A+AhHgwIgjAbAjMAtIBDAEACyAkIgoB0AA1DNIhuAtABdBVIgeAWAgnEdIiBBDADNhzIgbAtAgwjQIg6AsAB0hzIg6BVAgMBMIheAk");
	this.shape_1.setTransform(128.5,56.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AG8jrIgSBDAFamMIgJA/AiHhPIBnhMAC+l/Ig2BaAB7g+IhMBCAC+j0Ig/BUAA4klIgxBHABXDEIBZgoAgpDxIgfAsAAUEZIBiggAALBMIhCAoACwAxIgsA+Am6CyIAABrAjpBUIhQB5AjpFgIAxAtAlhD+IAaBHAkVAbIg6BHAivCuIA2gtAgchUIhrBhAGGgMIgWArAExiAIg6BUAEAB4IAxgjAEXj5IgSA2");
	this.shape_2.setTransform(54.45,98.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2).p("AgVnkQgZArgtBVQgtBVgUAmQgaAxglA3QgTAdgxBHQhTB1iMB8QgmAihYBCQhTA+gpAmQgyAtgLAzQgQBLBSA6QAvAiBSAFQBvAJCGgRQCcgTBOgtQGejxA/hBQAgghBNgYQBPgYAgggQASgSAeg2QARgdAZgwQASgfAJg/QAMhQAFgTQAGgSAPgHQARgIAHgQQBPirANgrQAJghgLgQQgLgQgpgGQg1gHgpgjQgugxgegdQgfgfhggOQhqgLg/gNQg/gMhBALQhBALg1BGQg1BFgXArg");
	this.shape_3.setTransform(82.4895,68.319);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F1F1F1").s().p("ApyKoQhSgFgvgiQhSg6AQhLQALgzAygtQApgmBTg+QBYhCAmgiQCMh8BTh1IBEhkQAlg3AagxIBBh7QAthVAZgrQAXgrA1hFQA1hGBBgLQBBgLA/AMQA/ANBqALQBgAOAfAfIBMBOQApAjA1AHQApAGALAQQALAQgJAhQgNArhPCrQgHAQgRAIQgPAHgGASQgFATgMBQQgJA/gSAfIgqBNQgeA2gSASQggAghPAYQhNAYggAhQg/BBmeDxQhOAticATQhZALhOAAQgoAAgmgDg");
	this.shape_4.setTransform(82.4895,68.319);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits45, new cjs.Rectangle(-2.8,-1,172,139.8), null);


(lib.monsterbits44 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAxB4IBBg5Ahxi8IAogdAhABlIA7gXAhphvIBggdAA5hhIhCAIAAsgMIgiAeAhCgZIAkgKAAJCNIgqBN");
	this.shape.setTransform(14.4,35.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AAJAZIgRgNQgRgKgXgFQgbgGgQABQgGABgMAEQgMAEgHAAQgDgHAEgJQADgIAIgGQAQgKAcgBQAaAAASAJQATAKAeAdQgDgDASgNIAUgQQAMgIANgDQAQgEAMAEQAJACAIAKQAIALgFAJQgegMggAOQghAMgNAeQACgEgOgMg");
	this.shape_1.setTransform(49.3895,30.0625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFCF6").s().p("AgDAAQAAgDADAAQAEAAAAADQAAAEgEAAQgDAAAAgEg");
	this.shape_2.setTransform(59.525,34.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFCF6").s().p("AgDAAQAAgDADAAQAEAAAAADQAAAEgEAAQgDAAAAgEg");
	this.shape_3.setTransform(45.35,34.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E2D2E4").s().p("AAEA7QgMgDgWgLQgXgLgMgDQgWgGgrgUQgxgXgRgfQAeARBAAMQA7ALAqgMQArgLA3gXQAWgJAMgCQATgEAPAFQARAFAJASQAJARgEARQgDAKgKARIgWAhQgGAIgNABIgYACQgaAGgZAAQghAAgegKg");
	this.shape_4.setTransform(53.9973,65.3674);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#BFB1C1").s().p("AAaArQgTAAgagDIgugFQgTgCgcgMIgtgVQgbgMgLgLQA+AWAhAGQA2AKAsgLQArgLA3gXQAWgIAMgDQATgEAPAFQALAEAJAKQAIAKADAMQAEAQgIAIQgGAGgSAFQgPAFgXACQgzAFgsAAIgIAAg");
	this.shape_5.setTransform(54.2667,62.0132);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFCF6").s().p("AgMAiQgSgEADgSQADgZADgGQAGgQASACQAOACAFAEQAHAHAAARIgDAeIgBADIgEACQgNADgKAAIgKgBg");
	this.shape_6.setTransform(47.5848,61.8882);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFCF6").s().p("AgIAjQgMgDgDgKIgEgUQgFgcAOgGQAHgEANACQANACAHAEQAFADABADIABAJIAAAmQAAAFgBABQgCADgIABIgOABIgMgBg");
	this.shape_7.setTransform(41.0842,60.7225);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#BFB1C1").s().p("AgaAfQgSgNAGgWQAGgWAUgHQAVgIAWANQAIAFABAEIABADQABAGgFADQgFABgEgDIgHgHQgKgIgMADQgMAEgDANQAAAFADAGQADAGAFACIALAEQAIAEgCAHQgBACgEACQgHADgIAAQgJAAgJgGg");
	this.shape_8.setTransform(26.6833,23.5487);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#E2D2E4").s().p("AgiArQgbgWAIgiQAHgbAagJQAcgKAZAPQAMAJAGAMQAFANAAAIQgBAGgGABQgEABgFgDIgHgGQgKgHgJACQgIACgEAGQgEAGAAAIQABAKAHAEIAPAFQAEACABAEQABAFgEACQgOAIgNAAQgPAAgPgLg");
	this.shape_9.setTransform(25.2753,22.1942);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#BFB1C1").s().p("ABKAZIgIgKIgIgIIgJgGIgKgDIgJgCIgKAAQgQACgFAEIgDACIgCgCQgIgIgJgBQgGgBgEABIgMADIgMAEIgRALIgBgBQgBgFADgGQACgEAFgGIAKgIIAFgCIAHgCQACgBAFABIAGACIALAGIAQAKQAIgMALgEQAJgDAGAAIAIAAIAJACIADABIAEACIAGAFQAGAEAEAHQAJANgDAPg");
	this.shape_10.setTransform(51.3356,47.075);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AgPAQQgGgHAAgJQAAgIAGgHQAHgGAIAAQAJAAAHAGQAGAHAAAIQAAAJgGAHQgHAGgJAAQgIAAgHgGg");
	this.shape_11.setTransform(54.9,50.225);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgPAQQgGgHAAgJQAAgIAGgHQAHgGAIAAQAJAAAHAGQAGAHAAAIQAAAJgGAHQgHAGgJAAQgIAAgHgGg");
	this.shape_12.setTransform(46.925,50.225);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AgLAMQgFgFAAgHQAAgGAFgFQAFgFAGAAQAHAAAFAFQAFAFAAAGQAAAHgFAFQgFAFgHAAQgGAAgFgFg");
	this.shape_13.setTransform(58.775,35.375);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#BFB1C1").s().p("AgcAiQgUgQADgXQADgYAagLQAYgKATAOQAXAQgFAcQgFAegbAGIgMABQgPAAgOgLg");
	this.shape_14.setTransform(58.0675,35.9453);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AgLAMQgFgFAAgHQAAgGAFgFQAFgFAGAAQAHAAAFAFQAFAFAAAGQAAAHgFAFQgFAFgHAAQgGAAgFgFg");
	this.shape_15.setTransform(44.725,35.375);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#BFB1C1").s().p("AgcAiQgUgQADgXQADgYAagLQAYgKATAOQAXAQgFAcQgFAegbAGIgMABQgPAAgOgLg");
	this.shape_16.setTransform(44.0005,35.9453);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#E2D2E4").s().p("AgoEuQhHgMgzgjQg8gpgOg/QgMg2ARgyQARgxAqgkQAVgSAHgLQAKgRgFgWIgOgpQgJgZABgSQACglAbgjQAkgwBFAFQAOABAZAMQAaALAPAAQALAAAUgHQAVgIAKAAQA1ABAPA8QALAwgPA0IgMAkQgHAWAFAPQADAMAOAQIAVAaQAWAdAKAnQAJAkgDAmQgFA0geApQgeAqgwASQg4AUg5AAQgbAAgcgFg");
	this.shape_17.setTransform(47.4642,51.2879);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#000000").ss(2).p("AD8BnQgFgXgVgLQgJgtgZggQgOgRgHgJQgOgQgDgMQgFgPAHgWQAJgZADgLQAPg0gLgwQgPg8g1gBQgKAAgVAIQgUAHgLAAQgPAAgagLQgZgMgOgBQhFgFgkAwQgbAjgCAlQgBASAJAZQANAlABAEQAFAWgKARQgHALgVASQgqAkgRAxQgRAyAMA2QAOA/A8ApQAzAjBHAMQBVAPBTgeQBEgaAehEQAIgMAOgVQAKgRADgLQAAAAABgKQADgIgCgLg");
	this.shape_18.setTransform(48.5835,51.2879);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E4AF83").s().p("AgzEuQhHgMgzgjQg8gpgOg/QgMg2ARgyQARgxAqgkQAVgSAHgLQAKgRgFgWIgOgpQgJgZABgSQACglAbgjQAkgwBFAFQAOABAZAMQAaALAPAAQALAAAUgHQAVgIAKAAQA1ABAPA8QALAwgPA0IgMAkQgHAWAFAPQADAMAOAQIAVAaQAZAgAJAtQAVALAFAXQACALgDAIIgBAKQgDALgKARIgWAhQgeBEhEAaQg4AUg5AAQgbAAgcgFg");
	this.shape_19.setTransform(48.5835,51.2879);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#000000").ss(2).p("AAXAuQAEgCgBgFQgBgEgEgCQgLgDgEgCQgHgEgBgKQAAgIAEgGQAEgGAIgCQAJgCAKAHQADACAEAEQAFADAEgBQAGgBABgGQAAgIgFgNQgGgMgMgJQgZgPgcAKQgaAJgHAbQgIAiAbAWQAbAWAegTg");
	this.shape_20.setTransform(25.2753,22.1942);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E4AF83").s().p("AgiArQgbgWAIgiQAHgbAagJQAcgKAZAPQAMAJAGAMQAFANAAAIQgBAGgGABQgEABgFgDIgHgGQgKgHgJACQgIACgEAGQgEAGAAAIQABAKAHAEIAPAFQAEACABAEQABAFgEACQgOAIgNAAQgPAAgPgLg");
	this.shape_21.setTransform(25.2753,22.1942);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("Ag5FvIAJgRQA+AgBhgzIAAgBQArgWAagXQAugrAXhTIAAAAQAWhnAOgyQARg8AAgnQAAg3geghIAAAAQgIgIgBgGIAAgCQAAgHAIgJQAJgJALgFQgRgEgQABIggACIAZgUIAOgJQgPABgOAHIgTAIIAFgUQAFgXgDgWQgMAVgVAPIgYARIAJgcQAFgPgBgOQgLANgPAGIgHADIgFgGQgMgQADgVIABgGQgRAJgOANIgtAnIAdgzIANgVIgSAEIAAAAIAAAAQgYAFgjAWQgpAbgUAHIAAAAQhSAdg3AIIAAAAQhFALhygDIAAgUQBxADBDgKIAAgBQA1gIBQgcIAAAAQATgHAngZQAmgYAagFIAAAAQAQgFAcgDIAagDIgNAPQAKgFAKgDIAWgHIABgFIABAEIATgGIgPAOIAJAVQAJAUAAAUQALgPAEgTIAHggIAMAeQAOAigEAjQAegJAfAJIAfAIIgfALIgPAGQATADASAIIAgAOIgiAFQgYAEgQAPIgBACIACACIAAAAIAAABQAkAlAABAQABApgSBAQgOAxgWBmIAAABQgZBagyAtQgcAZguAYIAAAAQhAAig0AAQghAAgcgPgACkleQgJAIgCANIAAAAQgBAIACAHQAGgDAEgGIAAAAQAHgJABgLIACgRg");
	this.shape_22.setTransform(35.9125,36.2207);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F1F1F1").s().p("AAEFhQovkvD/kvQBxADBEgLQA2gIBQgdQAUgHApgZQAlgXAYgGQAPgEAbgDQgKALgPAcQAbgZAigLQgMALgCARQgDARAKANQAMgFAKgMQAIgLACgOQAOAfgLAhQAfgWAJgmQAQAngKApQAigQAkAKQgYAJgUAPQAhgCAhAOQgbAEgSASQgFAFAAAEQABAEAFAFQAhAkAAA7QAAAogRA+QgOAygWBmQgZBXgvAsQgbAYgtAXQg+AhgxAAQggAAgagOg");
	this.shape_23.setTransform(30.1499,36.7132);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits44, new cjs.Rectangle(-7.9,-2,82.80000000000001,86.4), null);


(lib.monsterbits43 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").p("ACdAfQgRgHgRgKQAQABAMAKQADACADAEgAgDhXQAEAfA5ALIBXAQQAfAGAEARQgNgGgMAFQAQADAKANQAKAOgDAQQgQgDgPgFQAHAHADALQADAPgIAHQgDADgIADQgaAJghgDQgagCgigJQglgLgUgGQgigKgZgCQgHgBgigBQgZgBgQgEQgIgCgFgDQgUgTAZgaQALgMAegVQAVgPATgJ");
	this.shape.setTransform(18.8652,8.7886);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E4AF83").s().p("AgQgHQAPAAALAJIAHAGQgRgGgQgJg");
	this.shape_1.setTransform(32.9,11.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E2D2E4").s().p("ABcBVQgagCgigJIg5gRQgigKgZgCIgpgCQgZgBgQgEQgIgCgFgDQgUgTAZgaQALgMAegVQAVgPATgJIBagQQAEAfA5ALIBXAQQAfAGAEARQgNgGgMAFQAQADAKANQAKAOgDAQQgQgDgPgFQAHAHADALQADAPgIAHQgDADgIADQgUAHgYAAIgPgBgACdAhIgGgGQgMgKgQgBQARAKARAHg");
	this.shape_2.setTransform(18.8652,8.5784);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits43, new cjs.Rectangle(-1,-1,41.2,19.6), null);


(lib.monsterbits42 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ag5A8IAfBDABVBgIAWA+ABQAPIAxAtAgnhSIAbBIAiAidIAABr");
	this.shape.setTransform(20.725,28.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2).p("AgkEyQA8gXAqgcQAxgiAjgzQACgEADgFQAkg4AMhAQALhAgPhBQgOhBgmg2AhhkxQgrAbgaA1QgVAugGA6QgFA3AIB0QAAACAAACQgCAtgPAi");
	this.shape_1.setTransform(20.8421,30.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F1F1F1").s().p("AiaD+Qg0gygBhHQAPgiADgtIAAgEQgIh0AFg3QAFg6AWguQAag1ArgbID0BiQAlA2APBBQAPBBgMBAQgLBAgkA4IgGAJQgiAzgyAiQgpAcg8AXQhFgEgygwg");
	this.shape_2.setTransform(20.7995,30.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits42, new cjs.Rectangle(-1,-1,43.6,63.2), null);


(lib.monsterbits41 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ABwAiIgUAkAAwhBIAUA4AhvBiIA0g0AhPhhIAcA7AAQAWIgfA8");
	this.shape.setTransform(38.325,19.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F1F1F1").s().p("AjOCqIgLgSIgHATQgEAJgEAHQgEgTAIgTIAYg6IggAlIgGgFIABgCIgCABIgHgGIAbggIgdAGQgLADgMgBQAQgDARgFIAAAAQAXgIAugSIAAAAQAcgLAOgHIgBAAQAXgKARgNQAggYARgmQAOggACgrIgKAAQAMgYAVgUQAvgvBEAAQBEAAAwAvQAxAuAABDQAAATgEARIgJgGQgeAsgsAeQgkAag2ATIAAAAQgYAJgcAHQhqAagzARQgeAJgOAPQgKALgCAPIAAAAIgBAEQgYgPgPgagAkCCoIABAAIgBACIAAgCgAj4CJIAKgGIgOARIAEgLg");
	this.shape_1.setTransform(31.7875,21.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("Ah5CuQgkgOgWgeQgGALgJAJIgKALIgGgOQgHgQgCgQIAAgKIgDgCIgBAAIgIgEIAOgRIAOgRIgKAHIgNAGIgUAIIgjAMIArgzQgaAAgXgPIgbgQIAggDQAfgCAmgLIAAAAQAWgHAugSIAAAAQAbgKANgHIAAAAQAVgKAPgLQAcgWAOghQANgdACgnIAKABIAJAAQgCArgNAgQgRAmggAZQgRAMgXALIABAAQgOAHgcALIAAAAQguARgXAHIAAAAQgRAGgQADQAMABALgDIAdgGIgbAgIAHAGIABABIAGAFIAgglIgYA6QgIATAEATQAEgHAEgJIAHgTIALASQAPAaAYAPIABgEIAAAAQACgPAKgLQAOgPAegKQAzgQBqgaQAcgHAYgJIAAAAQA2gUAkgYQAsgeAegtIAJAGIAIAGQghAvguAfQgmAbg6AVIABAAQgZAJgdAIIgBAAQhoAZgzAQQgYAIgLALQgGAHgBAJIAAAAQgCAIAEAGIASAcg");
	this.shape_2.setTransform(28.2875,27.6625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits41, new cjs.Rectangle(-3.2,0,63,46.4), null);


(lib.monsterbits40 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").p("ABTiyQgPAJglAPQgfAQgMARQgNATgMAuQgGAZgMA+QgQA1gkAKQgQAFgXAAQgagBgNgBQgdAAgKABQgVACgPAKQgEACgEAIQgEAHgBAFQgCAJAFAIQAFAIAIAEQALAGAYABIDyALQAoABAQgDQAfgGAmgcQAOgJAQgZQAWghAEgFQAhgoArgj");
	this.shape.setTransform(27.4838,17.8875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E2D2E4").s().p("AASC8IjygLQgZgBgKgGQgJgEgEgIQgGgIACgJIAFgMQAEgIAEgCQAPgKAWgCQAJgBAdAAIAoACQAWAAAQgFQAlgKAQg1QAMg+AGgZQAMguANgTQAMgRAfgQQAkgPAPgJQDdhMgbD5QgrAkghAoIgaAmQgQAZgNAJQgnAcgeAGQgMACgaAAIgSAAg");
	this.shape_1.setTransform(27.7155,16.9927);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").p("ABggqQgzgDhkAEQgaABgKAHQgSALAFAUQAEARAQALQAjAZA+gKQAjgGA9gZ");
	this.shape_2.setTransform(15.3393,26.4786);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E2D2E4").s().p("AhVAaQgQgLgEgRQgFgUARgLQALgHAagBQBkgEAyADIAOA0Qg9AZgjAGQgSADgPAAQgoAAgYgSg");
	this.shape_3.setTransform(15.4944,26.4786);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").p("AgDA0QAwgEAtgLQAQgEAFgIQACgFAAgLQABgsgWgLQgIgEgOAAQgLAAgeABQgZABgOgCQglgDgPADQgfAGgNAVQgHALABANQABAOAKAJQAEAEALAFQAKAFAFAE");
	this.shape_4.setTransform(18.9897,21.8182);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E2D2E4").s().p("AhHAqQgFgEgKgFQgLgFgEgEQgKgJgBgOQgBgNAHgLQANgVAfgGQAPgDAlADQAOACAZgBIApgBQAOAAAIAEQAWALgBAsQAAALgCAFQgFAIgQAEQgtALgwAEg");
	this.shape_5.setTransform(18.9897,21.8182);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits40, new cjs.Rectangle(-2.9,-1.8,59.1,39.4), null);


(lib.monsterbits39 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AhSj7IgaBQAgGjyIgfBZABOBBIgfBdAiHByIgWA+AgPDUIgbA6AgPAvIgxBVAiigBIgoBYAg7guIggA+Ai0iLIgaBHAA3iHIgjBDABthjIgEA1ABpkNIgXBIADPiLIgbBQ");
	this.shape.setTransform(31.775,58.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F1F1F1").s().p("AhcHKQgPgUgFgXIgFgWIgNASQgKANgCASQgHgXACglIADgyIgWAtQgOAhgcAVQAGgbABgcIACgfIgyA/QgDgYgLgXIgJgUIgJAUQgGANgKAIQAAgmgMg8IAAgBQgQhGAHgpQALhCAzhYIBBhkIAAgBQAog/AVgrQALgYAJgWQAZhDACg8IgKAAQAPgZAYgVQBGhABVAAQBUAAA8BBQAVAWAOAbIgKACQADASAEAMIAAAAIAEAMIAAAAIADAIIAAAAIAAAAIAIALIACACIAGAFIgEAGIgDgBIACADIgFAHIACABIABAAIABAAIAFABIAEABQAIALAKAIIgHABIAAAAIgGABIgGABIABAAIgGABIgDAAIgJAAIgBAKQAAAYgEAZIABAAIgIAjIAAAAIgDAKIAAAAQgKAngWA2QhYDegMAWQhCCJhbBCIAAABIgXAQIgBAAIAAAAQgPAMgIALIAAAAQgKAPgCARIAAAAIAAAEQgHgHgHgIg");
	this.shape_1.setTransform(33.116,47.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhBGpQgagNgSgXQgIgMgGgNIgBADIAAABQAAAOAHAMIATAfIgggQQgigQgEg5QgVAcgfARIgWANIAHgYQAHgVADgWIgvA8IACghQACgZgHgXQgMAOgSAIIgPAIIABgSQAFglgQhLQgQhLAHgsQAMhFA1haIBBhnIAAAAQAng+AVgqQALgXAJgWQAXg/ACg5IAKABIAKAAQgCA7gZBDQgIAXgMAYQgVArgoA/IAAAAIhBBmQgzBWgLBDQgHAoAQBHIAAAAQAMA9AAAmQAKgJAGgMIAJgUIAJATQALAYADAYIAyhAIgCAfQgBAdgGAbQAcgWAOggIAWgtIgDAyQgCAlAHAWQACgRAKgNIANgSIAFAWQAFAXAPAUQAHAIAHAHIAAgEIAAAAQACgRAKgPIAAAAQAIgLAPgMIAAAAIABAAIAXgRIAAAAQBbhCBCiJQAMgXBYjeQAWg1AKgnIAAAAIADgLIAAABIAIgkIgBABQAEgaAAgYIABgJIAJAAIADAAIAGgBIgBAAIAGgBIAGgBIAAAAIAHgBQAQgBADADIADADIgJARIgFgDIgMACIgKABIgBAAIAAABIgCAAQgBAVgDAVIAAABIAAAAIgHAkIAAABIgBAAIgCAKQgLAogWA3QhZDfgMAXQhFCOheBEIAAAAIgYARIABAAQgNAKgHAJIAAgBQgHAKgBAMIAAAAQAAAMAGAIIAbAkgAEulfIgEgBIgFgBIgBAAIgBgBIgCgBIAFgHIABgBIAEgGIgGgGIgCgBIgIgLIAAgBIAAAAIgDgHIAAAAIgEgMIAAAAQgEgNgDgSIAKgBIAKgCQADARADALIAAABIADAJIAAAAIADAGIAFAHQALAMAUgCIABAAIgKASIAJAFQgLAFgKABIgFAAIgJAAg");
	this.shape_2.setTransform(33.2083,55.4375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits39, new cjs.Rectangle(-1,0,68.5,99.9), null);


(lib.monsterbits38 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AgaCGIAaBDAhYjeIAABnABDB9IAfBiAB0BDIANA6AANgjQgFAhATAYQACADACACAiAgVIAfA9");
	this.shape.setTransform(21.325,24.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AgiiiIAABHAhBBbIgbA+AAbAcIAAA/AiEgvIAJBZAAtjKIAWBiACPA3IAJA/ABwCnIgJBUAB0gYIAOAWAiXj6IAKAZAg6j6IAPAw");
	this.shape_1.setTransform(36.075,72.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2,1,2).p("ABEGJQAFgTACgSQAEgaAAgYQABAAADAAQADgBADAAQAFgBAGgBQARgCADACQgYgRgSgaQABAAACABQADABADABQATADARgMQgYACgOgOQgEgFgDgFQgCgDgBgEQgCgFgCgGQgDgMgDgRQAAgCgBgBQgFgegVgpQgYgugLgWQhhjQgZjj");
	this.shape_2.setTransform(49.2,50.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2).p("AhaktQgCAlAPAhQAIAUAYAqIBVCpQASAjAIATQANAfAGAaQAHAcAAAeQAAA9gZBE");
	this.shape_3.setTransform(9.1434,50.8553);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F1F1F1").s().p("AhMG8Qg7g9gOhVQAahEgBg9QAAgegGgcQgGgbgOgfIgag2IhVipQgYgqgJgUQgOggABglQA0loE/EJQAaDkBiDPIAjBEQAVAqAFAdIAAADQADASAEAMIADALIADAGIAHAKQAOAPAZgCQgSAMgTgEIgFgBIgEgCQATAbAXAQQgDgCgQACIgLACIgGABIgEAAQgBAZgDAaQgDASgFATQgOAcgYAZQg7BChVAAQhUAAg+hBg");
	this.shape_4.setTransform(30.768,50.9025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits38, new cjs.Rectangle(-1,0,63.6,101.8), null);


(lib.monsterbits34 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2).p("AB8oXQANAPAnBcQAnBbgsEFQgWCBgXB8QAHBIApAHQAOACAbgEQApgHAGgBQA4gFAmAXQAiAUADAfQAEAog/A3QgOAMgNAJQg5Apg+AIQgEAFgFALQAAgFABgFQAAgEAAgEQABgbgIgVQgMgegigaQgkgagtgJQgugHgpAMACbE5QBFAGAGACQAnAKAWAhQAPAXABAsACzHwQAAABgBACQgCAGgDAIQgEAMgWACQi1ARiZgPQjHgUgGhFQgDgiAKg3QAQhSAFisQABgLArieQAqiagDghQgCgVgchPQgWg7gFgN");
	this.shape.setTransform(0.0155,5.7196);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#528432").s().p("Ai7JKQjHgUgGhFQgDgiAKg3QAQhSAFisQABgLArieQAqiagDghQgCgVgchPIgbhIIgBgEQgBgKAOggQASgmAdgkQBUhnBmAFQBkAEA0AvQAzAvAOAQQANAPAnBcQAnBbgsEFQgWCBgXB8QAHBIApAHQAOACAbgEIAvgIQA4gFAmAXQAiAUADAfQAEAog/A3QgOAMgNAJQgBgsgPgXQgWghgngKQgGgChFgGQBFAGAGACQAnAKAWAhQAPAXABAsQg5Apg+AIQgEAFgFALIABgKIAAgIIAAgDQAAgZgHgUQgMgegigaQgkgagtgJIgCAAQgQgCgPAAIgBAAIAAAAQgbAAgaAHQAagHAbAAIAAAAIABAAQAPAAAQACIACAAQAtAJAkAaQAiAaAMAeQAHAUAAAZIAAADIAAAIIgBAKIgBADIgFAOQgEAMgWACQhfAJhWAAQhQAAhJgHgAkqiLIgGAIQgBgLAHADg");
	this.shape_1.setTransform(0.0155,0.0102);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-41.4,-59.3,82.9,119.69999999999999);


(lib.monsterbits33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").p("ACdAfQgRgHgRgKQAQABAMAKQADACADAEgAgDhXQAEAfA5ALIBXAQQAfAGAEARQgNgGgMAFQAQADAKANQAKAOgDAQQgQgDgPgFQAHAHADALQADAPgIAHQgDADgIADQgaAJghgDQgagCgigJQglgLgUgGQgigKgZgCQgHgBgigBQgZgBgQgEQgIgCgFgDQgUgTAZgaQALgMAegVQAVgPATgJ");
	this.shape.setTransform(18.8652,8.7886);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E4AF83").s().p("ABcBVQgagCgigJIg5gRQgigKgZgCIgpgCQgZgBgQgEQgIgCgFgDQgUgTAZgaQALgMAegVQAVgPATgJIBagQQAEAfA5ALIBXAQQAfAGAEARQgNgGgMAFQAQADAKANQAKAOgDAQQgQgDgPgFQAHAHADALQADAPgIAHQgDADgIADQgUAHgYAAIgPgBgACdAhIgGgGQgMgKgQgBQARAKARAHgAB7AQQAQABAMAKIAGAGQgRgHgRgKg");
	this.shape_1.setTransform(18.8652,8.5784);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits33, new cjs.Rectangle(-1,-1,41.2,19.6), null);


(lib.monsterbits32 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ABwAiIgUAkAAwhBIAUA4AhvBiIA0g0AhPhhIAcA7AAQAWIgfA8");
	this.shape.setTransform(38.325,19.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#484244").s().p("AjOCqIgLgSIgHATQgEAJgEAHQgEgTAIgTIAYg6IggAlIgGgFIABgCIgCABIgHgGIAbggIgdAGQgLADgMgBQAQgDARgFIAAAAQAXgIAugSIAAAAQAcgLAOgHIgBAAQAXgKARgNQAggYARgmQAOggACgrIgKAAQAMgYAVgUQAvgvBEAAQBEAAAwAvQAxAuAABDQAAATgEARIgJgGQgeAsgsAeQgkAag2ATIAAAAQgYAJgcAHQhqAagzARQgeAJgOAPQgKALgCAPIAAAAIgBAEQgYgPgPgagAkCCoIABAAIgBACIAAgCgAj4CJIAKgGIgOARIAEgLg");
	this.shape_1.setTransform(31.7875,21.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("Ah5CuQgkgOgWgeQgGALgJAJIgKALIgGgOQgHgQgCgQIAAgKIgDgCIgBAAIgIgEIAOgRIAOgRIgKAHIgNAGIgUAIIgjAMIArgzQgaAAgXgPIgbgQIAggDQAfgCAmgLIAAAAQAWgHAugSIAAAAQAbgKANgHIAAAAQAVgKAPgLQAcgWAOghQANgdACgnIAKABIAJAAQgCArgNAgQgRAmggAZQgRAMgXALIABAAQgOAHgcALIAAAAQguARgXAHIAAAAQgRAGgQADQAMABALgDIAdgGIgbAgIAHAGIABABIAGAFIAgglIgYA6QgIATAEATQAEgHAEgJIAHgTIALASQAPAaAYAPIABgEIAAAAQACgPAKgLQAOgPAegKQAzgQBqgaQAcgHAYgJIAAAAQA2gUAkgYQAsgeAegtIAJAGIAIAGQghAvguAfQgmAbg6AVIABAAQgZAJgdAIIgBAAQhoAZgzAQQgYAIgLALQgGAHgBAJIAAAAQgCAIAEAGIASAcg");
	this.shape_2.setTransform(28.2875,27.6625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits32, new cjs.Rectangle(-3.2,0,63,46.4), null);


(lib.monsterbits31 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ag5A8IAfBDABVBgIAWA+ABQAPIAxAtAgnhSIAbBIAiAidIAABr");
	this.shape.setTransform(20.725,28.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2).p("AgkEyQA8gXAqgcQAxgiAjgzQACgEADgFQAkg4AMhAQALhAgPhBQgOhBgmg2AhhkxQgrAbgaA1QgVAugGA6QgFA3AIB0QAAACAAACQgCAtgPAi");
	this.shape_1.setTransform(20.8421,30.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#484244").s().p("AiaD+Qg0gygBhHQAPgiADgtIAAgEQgIh0AFg3QAFg6AWguQAag1ArgbID0BiQAlA2APBBQAPBBgMBAQgLBAgkA4IgGAJQgiAzgyAiQgpAcg8AXQhFgEgygwg");
	this.shape_2.setTransform(20.7995,30.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits31, new cjs.Rectangle(-1,-1,43.6,63.2), null);


(lib.monsterbits30 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AgaCGIAaBDAhYjeIAABnABDB9IAfBiAB0BDIANA6AANgjQgFAhATAYQACADACACAiAgVIAfA9");
	this.shape.setTransform(21.325,24.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AgiiiIAABHAhBBbIgbA+AAbAcIAAA/AiEgvIAJBZAAtjKIAWBiACPA3IAJA/ABwCnIgJBUAB0gYIAOAWAiXj6IAKAZAg6j6IAPAw");
	this.shape_1.setTransform(36.075,72.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#484244").s().p("AhIG8Qg6g9gOhVIAJADQAahFAAg/QAAgfgHgdQgGgcgOggIgag2IhWipIAAAAIAAgBQgXgpgJgUQgNgeABgjIgKAAQA0loE/EJIgKABQAaDmBiDRIAkBEIgBAAQAVAoAFAcIAAABIAAABIAAABQADASAEANIAAgBIAEANIAAAAIADAHIAAAAQAEAHAEAFIABAAIAAAAIAAABIADABIAEABIgCAAIADABIgBgBIAFACIgBAAIACAAIgBAAQAHABAGgCIAGACIgBADIAGACQgGADgFABQgIgCgGgEIgDgDIgFAHIgDgCIACADIgFAHIACABIABAAIACABIADABIABAAIABAAIADABQAJAKAJAJIgHAAIAAAAIgGABIgGACIABgBIgGABIgDAAIgJAAIgBAKQAAAYgEAaIABgBQgDASgFASIAJADQgOAcgXAZQg8BChVAAQhTAAg/hBg");
	this.shape_2.setTransform(30.3125,50.9025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AD+GJIgJgDQAFgTADgRIgBAAQAEgZAAgYIABgKIAJAAIADAAIAGgBIgBAAIAGgBIAGgBIAAAAIAHgBQAOgBAEADIgGAUIgEgDIgMACIgKACIgBAAIAAAAIgCAAQgBAVgDAWIAAAAIAAAAQgDATgFATgAiSEtIgJgEQAYhCAAg8QAAgcgGgbQgGgagNgeIgag2IhVioIgBgBQgYgqgIgUQgQgjACgnIAKAAIAKABQgBAjANAeQAJAUAXApIAAAAIAAAAIBWCqIAaA2QAOAgAGAbQAHAdAAAfQAAA/gaBGgAETEQIgDAAIgBAAIgBgBIgDgBIgCAAIgBgBIgCgBIAFgGIABgCIAFgHIADAEQAGADAIACQAJACAMAAIgBgDIAFABQgNAJgNACIgGAAIgIgBgAEVD8IABABIgCgBIABAAIgFgBIABAAIgDAAIACAAIgEgCIgDAAIAAgBIAAAAIgBAAQgEgGgEgGIAAgBIgDgGIAAgBIgEgMIAAAAQgEgMgDgSIAAgCIAAAAIAAgBQgFgdgVgoIABABIgkhFQhijRgajlIAKgBIAKgBQAZDiBhDOIAjBDIAAABQAWAqAFAeIABAGIAGAbIAAAAIADAKIAAAAIADAFIAAAAIAFAIIAAAAQAIAIAMABIgCAHIgHACIgIABIgFgBg");
	this.shape_3.setTransform(30.5047,50.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits30, new cjs.Rectangle(-1,0,63.1,101.8), null);


(lib.monsterbits29 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AhSj7IgaBQAgGjyIgfBZABOBBIgfBdAiHByIgWA+AgPDUIgbA6AgPAvIgxBVAiigBIgoBYAg7guIggA+Ai0iLIgaBHAA3iHIgjBDABthjIgEA1ABpkNIgXBIADPiLIgbBQ");
	this.shape.setTransform(31.775,58.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#484244").s().p("AhcHKQgPgUgFgXIgFgWIgNASQgKANgCASQgHgXACglIADgyIgWAtQgOAhgcAVQAGgbABgcIACgfIgyA/QgDgYgLgXIgJgUIgJAUQgGANgKAIQAAgmgMg8IAAgBQgQhGAHgpQALhCAzhYIBBhkIAAgBQAog/AVgrQALgYAJgWQAZhDACg8IgKAAQAPgZAYgVQBGhABVAAQBUAAA8BBQAVAWAOAbIgKACQADASAEAMIAAAAIAEAMIAAAAIADAIIAAAAIAAAAIAIALIACACIAGAFIgEAGIgDgBIACADIgFAHIACABIABAAIABAAIAFABIAEABQAIALAKAIIgHABIAAAAIgGABIgGABIABAAIgGABIgDAAIgJAAIgBAKQAAAYgEAZIABAAIgIAjIAAAAIgDAKIAAAAQgKAngWA2QhYDegMAWQhCCJhbBCIAAABIgXAQIgBAAIAAAAQgPAMgIALIAAAAQgKAPgCARIAAAAIAAAEQgHgHgHgIg");
	this.shape_1.setTransform(33.116,47.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhQGpQgagNgSgXQgJgMgGgNIAAADIAAABQAAAOAHAMIASAfIgfgQQgigQgEg5QgVAcggARIgVANIAHgYQAHgVADgWIgvA8IACghQACgZgHgXQgMAOgSAIIgPAIIABgSQAEglgPhLQgRhLAIgsQALhFA1haIBChnIAAAAQAng+AVgqQALgXAIgWQAYg/ACg5IAKABIAKAAQgCA7gZBDQgJAXgLAYQgWArgnA/IAAAAIhBBmQgzBWgMBDQgGAoAPBHIAAAAQANA9AAAmQAKgJAGgMIAJgUIAJATQALAYADAYIAyhAIgCAfQgBAdgGAbQAbgWAPggIAWgtIgDAyQgCAlAHAWQACgRAKgNIANgSIAFAWQAFAXAPAUQAGAIAIAHIAAgEIAAAAQABgRALgPIAAAAQAIgLAPgMIAAAAIAAAAIAXgRIABAAQBahCBDiJQAMgXBYjeQAVg1ALgnIAAAAIADgLIAAABIAHgkIAAABQAEgaAAgYIAAgJIAKAAIADAAIAGgBIgBAAIAGgBIAGgBIAAAAIAHgBQAQgBADADIAIAHIgKAGIAKASIgTgOIgMACIgLABIAAAAIAAABIgCAAQgBAVgDAVIAAABIAAAAIgIAkIAAABIAAAAIgDAKQgKAogXA3QhYDfgMAXQhFCOhfBEIABAAIgYARIAAAAQgMAKgHAJIAAgBQgHAKgBAMIAAAAQgBAMAHAIIAbAkgAEelfIgDgBIgFgBIgBAAIgBgBIgDgBIAGgHIABgBIAEgGIgHgGIgBgBIgIgLIAAgBIAAAAIgEgHIAAAAIgEgMIABAAQgEgNgDgSIAKgBIAJgCQADARAEALIAAABIADAJIAAAAIADAGIAFAHQALAMATgCIAlgCIgeAUQgOAKgOABIgFAAIgJAAg");
	this.shape_2.setTransform(34.7458,55.4375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits29, new cjs.Rectangle(-1,0,71.5,99.9), null);


(lib.monsterbits28 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").p("ABTiyQgPAJglAPQgfAQgMARQgNATgMAuQgGAZgMA+QgQA1gkAKQgQAFgXAAQgagBgNgBQgdAAgKABQgVACgPAKQgEACgEAIQgEAHgBAFQgCAJAFAIQAFAIAIAEQALAGAYABIDyALQAoABAQgDQAfgGAmgcQAOgJAQgZQAWghAEgFQAhgoArgj");
	this.shape.setTransform(27.4838,17.8875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E4AF83").s().p("AASC8IjygLQgZgBgKgGQgJgEgEgIQgGgIACgJIAFgMQAEgIAEgCQAPgKAWgCQAJgBAdAAIAoACQAWAAAQgFQAlgKAQg1QAMg+AGgZQAMguANgTQAMgRAfgQQAkgPAPgJQDdhMgbD5QgrAkghAoIgaAmQgQAZgNAJQgnAcgeAGQgMACgaAAIgSAAg");
	this.shape_1.setTransform(27.7155,16.9927);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").p("ABggqQgzgDhkAEQgaABgKAHQgSALAFAUQAEARAQALQAjAZA+gKQAjgGA9gZ");
	this.shape_2.setTransform(15.3393,26.4786);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E4AF83").s().p("AhVAaQgQgLgEgRQgFgUARgLQALgHAagBQBkgEAyADIAOA0Qg9AZgjAGQgSADgPAAQgoAAgYgSg");
	this.shape_3.setTransform(15.4944,26.4786);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").p("AgDA0QAwgEAtgLQAQgEAFgIQACgFAAgLQABgsgWgLQgIgEgOAAQgLAAgeABQgZABgOgCQglgDgPADQgfAGgNAVQgHALABANQABAOAKAJQAEAEALAFQAKAFAFAE");
	this.shape_4.setTransform(18.9897,21.8182);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E4AF83").s().p("AhHAqQgFgEgKgFQgLgFgEgEQgKgJgBgOQgBgNAHgLQANgVAfgGQAPgDAlADQAOACAZgBIApgBQAOAAAIAEQAWALgBAsQAAALgCAFQgFAIgQAEQgtALgwAEg");
	this.shape_5.setTransform(18.9897,21.8182);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits28, new cjs.Rectangle(-2.9,-1.8,59.1,39.4), null);


(lib.monsterbits27 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ADsBbIAOA7ADEjBIAAA6AgIADIAeA+ACBj3IgNA/AgejpIgWA+AAfjFIAABnACGgKQgFAfATAZQACAEACABABeCfIAaBCAC7CWIAfBiAh3BuIgXBHAixgFIhIBg");
	this.shape.setTransform(102.775,33.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AAki2IgwA2ABwkGQAGApgUAiQgCADgDACAAXlfIg1A+AhHgwIgjAbAjMAtIBDAEACyAkIgoB0AA1DNIhuAtABdBVIgeAWAgnEdIiBBDADNhzIgbAtAgwjQIg6AsAB0hzIg6BVAgMBMIheAk");
	this.shape_1.setTransform(128.5,56.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AG8jrIgSBDAFamMIgJA/AiHhPIBnhMAC+l/Ig2BaAB7g+IhMBCAC+j0Ig/BUAA4klIgxBHABXDEIBZgoAgpDxIgfAsAAUEZIBiggAALBMIhCAoACwAxIgsA+Am6CyIAABrAjpBUIhQB5AjpFgIAxAtAlhD+IAaBHAkVAbIg6BHAivCuIA2gtAgchUIhrBhAGGgMIgWArAExiAIg6BUAEAB4IAxgjAEXj5IgSA2");
	this.shape_2.setTransform(54.45,98.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2).p("AgVnkQgZArgtBVQgtBVgUAmQgaAxglA3QgTAdgxBHQhTB1iMB8QgmAihYBCQhTA+gpAmQgyAtgLAzQgQBLBSA6QAvAiBSAFQBvAJCGgRQCcgTBOgtQGejxA/hBQAgghBNgYQBPgYAgggQASgSAeg2QARgdAZgwQASgfAJg/QAMhQAFgTQAGgSAPgHQARgIAHgQQBPirANgrQAJghgLgQQgLgQgpgGQg1gHgpgjQgugxgegdQgfgfhggOQhqgLg/gNQg/gMhBALQhBALg1BGQg1BFgXArg");
	this.shape_3.setTransform(82.4895,68.319);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#484244").s().p("ApyKoQhSgFgvgiQhSg6AQhLQALgzAygtQApgmBTg+QBYhCAmgiQCMh8BTh1IBEhkQAlg3AagxIBBh7QAthVAZgrQAXgrA1hFQA1hGBBgLQBBgLA/AMQA/ANBqALQBgAOAfAfIBMBOQApAjA1AHQApAGALAQQALAQgJAhQgNArhPCrQgHAQgRAIQgPAHgGASQgFATgMBQQgJA/gSAfIgqBNQgeA2gSASQggAghPAYQhNAYggAhQg/BBmeDxQhOAticATQhZALhOAAQgoAAgmgDg");
	this.shape_4.setTransform(82.4895,68.319);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits27, new cjs.Rectangle(-2.8,-1,172,139.8), null);


(lib.monsterbits26 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAxB4IBBg5Ahxi8IAogdAhABlIA7gXAhphvIBggdAA5hhIhCAIAAsgMIgiAeAhCgZIAkgKAAJCNIgqBN");
	this.shape.setTransform(14.4,35.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AAJAZIgRgNQgRgKgXgFQgbgGgQABQgGABgMAEQgMAEgHAAQgDgHAEgJQADgIAIgGQAQgKAcgBQAaAAASAJQATAKAeAdQgDgDASgNIAUgQQAMgIANgDQAQgEAMAEQAJACAIAKQAIALgFAJQgegMggAOQghAMgNAeQACgEgOgMg");
	this.shape_1.setTransform(49.3895,30.0625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFCF6").s().p("AgDAAQAAgDADAAQAEAAAAADQAAAEgEAAQgDAAAAgEg");
	this.shape_2.setTransform(59.525,34.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFCF6").s().p("AgDAAQAAgDADAAQAEAAAAADQAAAEgEAAQgDAAAAgEg");
	this.shape_3.setTransform(45.35,34.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E4AF83").s().p("AAEA7QgMgDgWgLQgXgLgMgDQgWgGgrgUQgxgXgRgfQAeARBAAMQA7ALAqgMQArgLA3gXQAWgJAMgCQATgEAPAFQARAFAJASQAJARgEARQgDAKgKARIgWAhQgGAIgNABIgYACQgaAGgZAAQghAAgegKg");
	this.shape_4.setTransform(53.9973,65.3674);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#9E6E43").s().p("AAaArQgTAAgagDIgugFQgTgCgcgMIgtgVQgbgMgLgLQA+AWAhAGQA2AKAsgLQArgLA3gXQAWgIAMgDQATgEAPAFQALAEAJAKQAIAKADAMQAEAQgIAIQgGAGgSAFQgPAFgXACQgzAFgsAAIgIAAg");
	this.shape_5.setTransform(54.2667,62.0132);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFCF6").s().p("AgMAiQgSgEADgSQADgZADgGQAGgQASACQAOACAFAEQAHAHAAARIgDAeIgBADIgEACQgNADgKAAIgKgBg");
	this.shape_6.setTransform(47.5848,61.8882);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFCF6").s().p("AgIAjQgMgDgDgKIgEgUQgFgcAOgGQAHgEANACQANACAHAEQAFADABADIABAJIAAAmQAAAFgBABQgCADgIABIgOABIgMgBg");
	this.shape_7.setTransform(41.0842,60.7225);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#9E6E43").s().p("AgaAfQgSgNAGgWQAGgWAUgHQAVgIAWANQAIAFABAEIABADQABAGgFADQgFABgEgDIgHgHQgKgIgMADQgMAEgDANQAAAFADAGQADAGAFACIALAEQAIAEgCAHQgBACgEACQgHADgIAAQgJAAgJgGg");
	this.shape_8.setTransform(26.6833,23.5487);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#E4AF83").s().p("AgiArQgbgWAIgiQAHgbAagJQAcgKAZAPQAMAJAGAMQAFANAAAIQgBAGgGABQgEABgFgDIgHgGQgKgHgJACQgIACgEAGQgEAGAAAIQABAKAHAEIAPAFQAEACABAEQABAFgEACQgOAIgNAAQgPAAgPgLg");
	this.shape_9.setTransform(25.2753,22.1942);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#9E6E43").s().p("ABKAZIgIgKIgIgIIgJgGIgKgDIgJgCIgKAAQgQACgFAEIgDACIgCgCQgIgIgJgBQgGgBgEABIgMADIgMAEIgRALIgBgBQgBgFADgGQACgEAFgGIAKgIIAFgCIAHgCQACgBAFABIAGACIALAGIAPAKQAJgMALgEQAJgDAGAAIAIAAIAJACIADABIAEACIAGAFQAGAEAEAHQAJANgDAPg");
	this.shape_10.setTransform(51.3356,47.075);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AgPAQQgGgHAAgJQAAgIAGgHQAHgGAIAAQAJAAAHAGQAGAHAAAIQAAAJgGAHQgHAGgJAAQgIAAgHgGg");
	this.shape_11.setTransform(54.9,50.225);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgPAQQgGgHAAgJQAAgIAGgHQAHgGAIAAQAJAAAHAGQAGAHAAAIQAAAJgGAHQgHAGgJAAQgIAAgHgGg");
	this.shape_12.setTransform(46.925,50.225);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AgLAMQgFgFAAgHQAAgGAFgFQAFgFAGAAQAHAAAFAFQAFAFAAAGQAAAHgFAFQgFAFgHAAQgGAAgFgFg");
	this.shape_13.setTransform(58.775,35.375);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#9E6E43").s().p("AgcAiQgUgQADgXQADgYAagLQAYgKATAOQAXAQgFAcQgFAegbAGIgMABQgPAAgOgLg");
	this.shape_14.setTransform(58.0675,35.9453);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AgLAMQgFgFAAgHQAAgGAFgFQAFgFAGAAQAHAAAFAFQAFAFAAAGQAAAHgFAFQgFAFgHAAQgGAAgFgFg");
	this.shape_15.setTransform(44.725,35.375);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#9E6E43").s().p("AgcAiQgTgQACgXQADgYAagLQAYgKATAOQAXAQgFAcQgFAegbAGIgMABQgPAAgOgLg");
	this.shape_16.setTransform(44.0005,35.9453);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#E4AF83").s().p("AgoEuQhHgMgzgjQg8gpgOg/QgMg2ARgyQARgxAqgkQAVgSAHgLQAKgRgFgWIgOgpQgJgZABgSQACglAbgjQAkgwBFAFQAOABAZAMQAaALAPAAQALAAAUgHQAVgIAKAAQA1ABAPA8QALAwgPA0IgMAkQgHAWAFAPQADAMAOAQIAVAaQAWAdAKAnQAJAkgDAmQgFA0geApQgeAqgwASQg4AUg5AAQgbAAgcgFg");
	this.shape_17.setTransform(47.4642,51.2879);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#000000").ss(2).p("AD8BnQgFgXgVgLQgJgtgZggQgOgRgHgJQgOgQgDgMQgFgPAHgWQAJgZADgLQAPg0gLgwQgPg8g1gBQgKAAgVAIQgUAHgLAAQgPAAgagLQgZgMgOgBQhFgFgkAwQgbAjgCAlQgBASAJAZQANAlABAEQAFAWgKARQgHALgVASQgqAkgRAxQgRAyAMA2QAOA/A8ApQAzAjBHAMQBVAPBTgeQBEgaAehEQAIgMAOgVQAKgRADgLQAAAAABgKQADgIgCgLg");
	this.shape_18.setTransform(48.5835,51.2879);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E4AF83").s().p("AgzEuQhHgMgzgjQg8gpgOg/QgMg2ARgyQARgxAqgkQAVgSAHgLQAKgRgFgWIgOgpQgJgZABgSQACglAbgjQAkgwBFAFQAOABAZAMQAaALAPAAQALAAAUgHQAVgIAKAAQA1ABAPA8QALAwgPA0IgMAkQgHAWAFAPQADAMAOAQIAVAaQAZAgAJAtQAVALAFAXQACALgDAIIgBAKQgDALgKARIgWAhQgeBEhEAaQg4AUg5AAQgbAAgcgFg");
	this.shape_19.setTransform(48.5835,51.2879);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#000000").ss(2).p("AAXAuQAEgCgBgFQgBgEgEgCQgLgDgEgCQgHgEgBgKQAAgIAEgGQAEgGAIgCQAJgCAKAHQADACAEAEQAFADAEgBQAGgBABgGQAAgIgFgNQgGgMgMgJQgZgPgcAKQgaAJgHAbQgIAiAbAWQAbAWAegTg");
	this.shape_20.setTransform(25.2753,22.1942);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E4AF83").s().p("AgiArQgbgWAIgiQAHgbAagJQAcgKAZAPQAMAJAGAMQAFANAAAIQgBAGgGABQgEABgFgDIgHgGQgKgHgJACQgIACgEAGQgEAGAAAIQABAKAHAEIAPAFQAEACABAEQABAFgEACQgOAIgNAAQgPAAgPgLg");
	this.shape_21.setTransform(25.2753,22.1942);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#000000").ss(2).p("Almj4QBxADBEgLQA2gIBRgdQAUgHAogZQAlgXAYgGQAQgEAbgDQgLALgPAcQAbgZAigLQgMALgCARQgCARAJANQANgFAJgMQAIgLACgOQAOAfgLAhQAggWAIgmQAQAngKApQAigQAlAKQgZAJgUAPQAigCAgAOQgbAEgSASQgFAFAAAEQABAEAFAFQAhAkAAA7QAAAogRA+QgOAygWBmQgYBXgwAsQgbAYgtAXQhmA2hCgj");
	this.shape_22.setTransform(35.9253,36.2171);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#484244").s().p("AAEFhQovkvD/kvQBxADBEgLQA2gIBQgdQAUgHApgZQAlgXAYgGQAPgEAbgDQgKALgPAcQAbgZAigLQgMALgCARQgDARAKANQAMgFAKgMQAIgLACgOQAOAfgLAhQAfgWAJgmQAQAngKApQAigQAkAKQgYAJgUAPQAhgCAhAOQgbAEgSASQgFAFAAAEQABAEAFAFQAhAkAAA7QAAAogRA+QgOAygWBmQgZBXgvAsQgbAYgtAXQg+AhgxAAQggAAgagOg");
	this.shape_23.setTransform(30.1499,36.7132);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits26, new cjs.Rectangle(-7.9,-1.9,82.80000000000001,86.30000000000001), null);


(lib.monsterbits25 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape.setTransform(46.225,285);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_1.setTransform(212.225,255);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1B3E04").s().p("AgPAcQgJgEgCgLQgDgKAFgIIAHgNQAEgJALgDQAJgCAJAFQAJAEACALQACAKgEAIIgHANQgEAJgLADIgFAAQgHAAgGgDg");
	this.shape_2.setTransform(121.2111,299.675);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_3.setTransform(335.275,163.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1B3E04").s().p("AgQAVQgIgIAAgKIAAgFQAAgLAIgHQAGgHAKAAQAKgBAIAIQAHAHAAALIAAAFQAAALgHAHQgIAHgKAAIAAAAQgJAAgHgHg");
	this.shape_4.setTransform(340.2,200.0249);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_5.setTransform(367.5495,45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_6.setTransform(367.025,74.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_7.setTransform(358.225,62.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgYAAABgZg");
	this.shape_8.setTransform(359.5495,89.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgYAAABgZg");
	this.shape_9.setTransform(359.5495,103.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_10.setTransform(374.225,97);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#1B3E04").s().p("AgCAZQgLAAgHgHQgHgIAAgKQgBgJAIgIQAHgHALAAIAFAAQALAAAHAHQAHAIAAAJQABAKgIAIQgIAHgKAAg");
	this.shape_11.setTransform(345.2249,95.7);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#1B3E04").s().p("AgCAZQgLAAgHgIQgHgHAAgKQgBgJAIgIQAIgHAKAAIAFAAQALAAAHAHQAGAIABAJQABAKgIAHQgIAIgKAAg");
	this.shape_12.setTransform(308.55,141.7);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_13.setTransform(324.225,183.7);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_14.setTransform(265.5495,189);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_15.setTransform(267.375,204.35);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_16.setTransform(292.225,219);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_17.setTransform(292.225,219);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_18.setTransform(250.875,247);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_19.setTransform(260.875,234.35);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#1B3E04").s().p("AgOAcQgJgFgDgKQgEgJAGgJIACgDQABgFADgFQAGgIAJgEQAJgDAJAGQAHADAFAMQAFAMgIAOQgGAMgPAFIgGABQgGAAgFgEg");
	this.shape_20.setTransform(263.8976,257.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#1B3E04").s().p("AgYAiQgIgIABgJQACgdAUgWQAGgHALAAQAJABAIAGQAIAIgBAKQgBAKgGAHIgBABIAAgBIgBABIABAAIgCACIgCAGQAAgBAAgBQAAAAAAAAQAAAAAAACQAAABgBABIgBAFQgBAKgGAHQgHAHgKABIgBAAQgJAAgIgIg");
	this.shape_21.setTransform(248.8501,268.0499);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#1B3E04").s().p("AgOAcQgKgFgCgKQgEgNAHgNQAGgLAPgFQAJgEAJAGQAJAFADAKQADAKgGAIIgDAEIgDAJQgFAIgKAEIgGABQgGAAgGgEg");
	this.shape_22.setTransform(295.5334,194.6849);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#1B3E04").s().p("AgQAYQgIgHAAgKIAAgNQAAgKAIgHQAGgHAKgBQAKAAAHAIQAIAHAAAKIAAANQAAAKgIAHQgGAHgLABIAAAAQgJAAgHgIg");
	this.shape_23.setTransform(304.9,183.675);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAHAIQAIAHAAALIAAAFQAAALgIAHQgGAHgLAAIAAAAQgJAAgIgHg");
	this.shape_24.setTransform(336.2,142.0249);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#1B3E04").s().p("AgGAZQgKAAgHgHQgHgIgBgKQAAgJAIgHQAHgIAKAAIANAAQAKAAAHAIQAHAGABAKQAAAKgIAIQgHAHgKAAg");
	this.shape_25.setTransform(374.225,82.35);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#1B3E04").s().p("AgGAZQgKAAgHgHQgHgIgBgKQAAgJAIgHQAHgIAKAAIAMAAQALAAAHAIQAHAGAAAKQABAKgIAIQgHAHgLAAg");
	this.shape_26.setTransform(328.5541,108.9);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#1B3E04").s().p("AgRAYQgHgHAAgKIAAgNQAAgKAHgHQAIgHAJgBQAKAAAHAIQAIAHAAAKIAAANQAAAKgIAHQgHAHgKABIAAAAQgJAAgIgIg");
	this.shape_27.setTransform(338.35,125.025);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#1B3E04").s().p("AgYAYQgHgGAAgLQAAgKAHgHIAOgNQAHgIAKABQAKAAAHAHQAIAGgBALQAAAKgHAHIgNANQgIAIgJAAQgKgBgIgHg");
	this.shape_28.setTransform(352.3516,141.6984);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#1B3E04").s().p("AgUAVQgHgHAAgLQAAgJAHgHIAHgHQAHgHAKAAQAKAAAHAHQAHAHAAALQAAAJgHAHIgHAHQgHAHgJAAQgKAAgIgHg");
	this.shape_29.setTransform(345.875,166.675);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_30.setTransform(274.875,171);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_31.setTransform(314.875,131);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#1B3E04").s().p("AgQAVQgIgIAAgKIAAgFQAAgLAIgHQAGgHAKAAQAKgBAIAIQAHAHAAALIAAAFQAAALgHAHQgIAHgKAAIAAAAQgJAAgHgHg");
	this.shape_32.setTransform(342.9,110.0249);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_33.setTransform(351.675,81.2);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_34.setTransform(367.5495,58.35);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_35.setTransform(380.225,47.7);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_36.setTransform(379.5495,29.7);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#1B3E04").s().p("AgQAVQgIgIAAgKIAAgFQAAgLAIgHQAHgHAJAAQAKgBAIAIQAHAHAAALIAAAFQAAALgHAHQgIAHgKAAIAAAAQgJAAgHgHg");
	this.shape_37.setTransform(388.9,16.0249);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_38.setTransform(399.5495,4.35);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAHAIQAIAHAAALIAAAFQAAALgIAHQgHAHgKAAIAAAAQgJAAgIgHg");
	this.shape_39.setTransform(399.55,24.0249);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#1B3E04").s().p("AAEAcQgKAAgHgHIgHgGQgHgIAAgJQAAgKAHgIQAGgHALAAQAKAAAHAHIAHAHQAIAHgBAKQAAAKgHAHQgGAHgKAAIgBAAg");
	this.shape_40.setTransform(320.55,121.3266);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_41.setTransform(221.5495,269.7);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_42.setTransform(228.225,249.7);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAHAIQAIAIAAAKIAAAFQAAALgIAHQgGAHgLAAIAAAAQgJAAgIgHg");
	this.shape_43.setTransform(257.55,214.675);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#1B3E04").s().p("AgUAVQgHgHAAgLQAAgJAHgHIAHgHQAHgHAKAAQAKAAAHAHQAHAHAAALQAAAJgHAHIgHAHQgHAHgJAAQgKAAgIgHg");
	this.shape_44.setTransform(283.875,158.025);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_45.setTransform(319.3995,157.7);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAHAIQAIAIAAAKIAAAFQAAALgIAHQgHAHgKAAIAAAAQgJAAgIgHg");
	this.shape_46.setTransform(300.9,154.675);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAHAIQAIAHAAALIAAAFQAAALgIAHQgGAHgLAAIAAAAQgJAAgIgHg");
	this.shape_47.setTransform(240.9,238.0249);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#1B3E04").s().p("AgRAYQgHgHAAgKIAAgNQAAgKAHgHQAIgHAJgBQAKAAAHAIQAIAHAAAKIAAANQAAAKgIAHQgHAHgKABIAAAAQgJAAgIgIg");
	this.shape_48.setTransform(202.9,291.675);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAIAIQAHAIAAAKIAAAFQAAALgHAHQgIAHgKAAIAAAAQgJAAgIgHg");
	this.shape_49.setTransform(181.55,280.675);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_50.setTransform(149.5495,299.7);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#1B3E04").s().p("AADAcQgJAAgHgHIgHgGQgIgIABgJQAAgKAHgIQAGgHALAAQAKAAAHAHIAHAHQAHAHAAAKQAAAKgHAHQgGAHgKAAIgCAAg");
	this.shape_51.setTransform(199.2234,275.3266);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#1B3E04").s().p("AgNAVIgHgHQgIgHABgJQAAgLAHgHQAGgIALABQAKAAAHAHIAHAHQAHAHAAAJQAAAKgHAIQgHAHgLAAQgJAAgHgHg");
	this.shape_52.setTransform(165.2234,296.0234);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#1B3E04").s().p("AgXAAQAAgYAXAAQAYAAAAAYQAAAZgYAAQgXAAAAgZg");
	this.shape_53.setTransform(94.875,299.7);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#1B3E04").s().p("AgGAZQgKAAgHgIQgHgHgBgKQAAgJAIgIQAHgHAKAAIANAAQAKAAAHAHQAHAIABAJQAAAKgIAHQgHAIgKAAg");
	this.shape_54.setTransform(70.875,294.35);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#1B3E04").s().p("AgDAWIgDgEQgDgEgCgGIAAgGIABgFIACgHIAEgEQADgEAEgDIAHgCIADAAIgCACIgEAEIgFAHIgDAJQgCAIACAIIADAJg");
	this.shape_55.setTransform(433.2917,17.25);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#000000").s().p("AgBARQgHgBgEgFQgEgGAAgFQABgHAFgFQAFgEAGAAQAHABAFAFQAEAFAAAGQgBAHgFAFQgFAEgGAAIgBAAg");
	this.shape_56.setTransform(437.125,17.825);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f().s("#000000").p("AimAcQAuACAcAAQAogBAggHQAJgBAVgEQAVgDAJgDQAqgLBGgXQAFgCAHgE");
	this.shape_57.setTransform(425.9715,26.5439);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AhiALIgWAmIgkgsIAKAEIgKgIQANADASABIAgABQATAAASgDQgCAMgMAQIgUAYQgFgUgDgYgAg4ADQAPgBAQgDQAhgHBZgZQAfgHAcgOQADAFgDAKIgGAPIgLAhQgFgTgCgbQgGADgEAMIgLAiIgRgqQgLAXgGAZQgMgHgVgaQgJAagEAdQgcgZgKgPIgSAtQgPgVgQgVg");
	this.shape_58.setTransform(426.275,28.875);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFCF6").s().p("AgDAAQAAgDAEAAQAEABgBACQAAAEgEAAQgEgBABgDg");
	this.shape_59.setTransform(411.75,10.625);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#000000").s().p("AAAARQgHgBgFgFQgEgGAAgFQABgHAFgFQAFgEAGAAQAHABAFAFQAEAFAAAGQgBAHgFAFQgFAEgGAAIAAAAg");
	this.shape_60.setTransform(411.075,11.125);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#1B3E04").s().p("AgfAfQgSgRAFgXQAFgXAagJQAZgJASAPQAVASgHAcQgHAdgcAFIgIAAQgRAAgPgOg");
	this.shape_61.setTransform(410.3332,11.6146);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f().s("#000000").ss(2).p("ABHF/QgShSADgxQAEhKAsgrQAZgYAugbQBFgnAHgFQBGgsAIgFQAugaApgGQAOgDADgCQAJgFAEgUQALg6gIgiQgFgXgOgSQgPgUgVgHQgJgDgQgBQgTgCgGgCQgOgDgagNQhrg2gmgWQgogXgRgHQg7gWhIAQQgtALgpAWQguAZgbAfQgaAggWA8QggBXgFALQgLAXgdAjQgeAkgKATQgxBZAAABQgdA1gVAv");
	this.shape_62.setTransform(396.9641,37.4832);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#528432").s().p("AnEDTQAVgvAdg1IAxhaQAKgTAegkQAdgjALgXQAFgLAghXQAWg8AaggQAbgfAugZQApgWAtgLQBIgQA7AWQARAHAoAXQAmAWBrA2QAaANAOADIAZAEQAQABAJADQAVAHAPAUQAOASAFAXQAIAigLA6QgEAUgJAFQgDACgOADQgpAGguAaIhOAxIhMAsQguAbgZAYQgsArgEBKQgDAxASBSg");
	this.shape_63.setTransform(396.9641,37.876);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f().s("#000000").ss(2).p("AX/1SQgzBAgzBiQg4BwgeA5QgoBNhMBeQghAohnB0QgsAyiZB8QiCBog1BUQh4C+hVEKQgXBIhHBcQgoA0hTBeQgkArgSAUQggAigcAXQhHA7hqBCQgQAKioBkQjcCCjiBAQi3A1i4AGQjAAIixgsQjZg1i4h8QgxgigYgQQgrgdghgRQg5gdg+gLQA3CPBqB0QBpBzCKBDQA7AdBzAoQB6ArCkA1QDhBHEhADQDfACEpgpQAkgFBtgJQBcgIA2gKQBSgOCAgqQCVgxCxhEQB+gwDDhQQCHg4CWhdQBdg6Cuh7QBmhHBIhHQBVhUAzhbQA6hpAeiaQAHglAgjrQAWihANijQAFhFgEhXQgHhngDg1QgBg6AAgdQgDiNgojE");
	this.shape_64.setTransform(203.3819,187.9547);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#528432").s().p("AqSVTQkhgDjhhHQikg1h6grQhzgog7gdQiKhDhphzQhqh0g3iPQA+ALA5AdQAhARArAdIBJAyQC4B8DZA1QCxAsDAgIQC4gGC3g1QDihADciCIC5huQBphCBHg7QAcgXAggiIA2g/QBTheAog0QBHhcAXhIQBVkKB4i+QA1hUCChoQCZh8AsgyQBnh0AhgoQBMheAohNQAeg5A4hwQAzhiAzhAIHBBzQAoDEADCNIABBXIAKCcQAEBXgFBFQgNCjgWChQggDrgHAlQgeCag6BpQgzBbhVBUQhIBHhmBHQiuB7hdA6QiWBdiHA4QjDBQh+AwQixBEiVAxQiAAqhSAOQg2AKhcAIQhtAJgkAFQkbAnjYAAIgVAAg");
	this.shape_65.setTransform(203.6639,187.9547);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#1B3E04").s().p("AAYDOQgVgFgYgPIgsgcQgugbgvgLQgTgFgHgDQgOgGgGgKQgJgPALgTQAKgRASgKIAigQQAUgKAKgLQALgNADgVQADgOAAgYIAAhoQAlACAYAFQAfAHAXARIAOAJQAIAEAHAAQAHgBAKgGIBog/QAIgFADAAQAMAAAFAQQAFAOgEAbQgFAiABAJIAFA3QAFAkABASQAHBpgsAtQg8A8g7AAQgOAAgOgEg");
	this.shape_66.setTransform(277.9705,143.1674);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#1B3E04").s().p("AiNDZQgugMgKgbQgIgZAXgdQAFgHAPgOQANgNAHgJQANgQgGgaQgCgNgNgdIgSgoQgNgfgJhFQgBgGABgDQADgEAKgBQAVgBAsAMQApALAXgCQAcgBAegZQAcgVAQgdIAKgPQAGgHAIgBQAEAAAIADQA2ASAjBgQAaBJgGBPQgGBPglBEQgeA2hrADIgNAAQhGAAhNgUg");
	this.shape_67.setTransform(247.5841,195.8798);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#1B3E04").s().p("AiYB+QgKgPAFgqQAJgvABgOQAFg0AMgYQALgWAhggQAPgOAIgCQAJgDASAEQBMATBJAhQAsAUADAcQACAYgjAbQhaBIhrAoQgjANgIABIgLAAQgTAAgJgOg");
	this.shape_68.setTransform(216.9358,247.4469);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#1B3E04").s().p("AiEB1QgtgPAYhIQAGgSAqhOQALgXALgLQAQgPAZgDQAXgCAWAHQASAGAYANIAoAXIAfAPQARAKAKAJQANANAFARQAFARgIAOQgKARglAMIiDAoQgjANgUAGQgXAHgQAAQgLAAgHgCg");
	this.shape_69.setTransform(167.0992,269.2762);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#1B3E04").s().p("Ah+BXQhGgNAng9QBhiZB0BNQArAbAqAgQAeAVABAUQhJAthpAFQguADgeAAQgeAAgOgDg");
	this.shape_70.setTransform(114.2491,282.8153);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#1B3E04").s().p("AgEBbQg6gGgrgYQg5ghAogsQAvg0ArgRQA5gWAnAvQAaAgAWAiQAbApABAcQAAAHgCACQgDACgFAAQgqAFgZABIgdABQgVAAgRgCg");
	this.shape_71.setTransform(60.1295,281.2258);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#1B3E04").s().p("AgRAlQgRgpgKguQAVgCAmANQAbAKADANQACAJgHAKQgIAPgRALQgLAIgUAJIgKAFg");
	this.shape_72.setTransform(380.2735,5.3548);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#1B3E04").s().p("AASArQgugcgYgwQgEgIACgEQACgFALgCQAtgHApAEQAGAAADADQACACAAAGQAAAdgNAaQgNAcgWATg");
	this.shape_73.setTransform(371.2304,17.2388);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#1B3E04").s().p("AgtAdQgHgOgOgrQgDgLACgEQAEgJAQgBIBggGQAIgBAEACQAGADACAJQAAAHgCAJQgJAbgRAZQgVAhgVAFIgGAAQgVAAgRgfg");
	this.shape_74.setTransform(361.3142,33.4662);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#1B3E04").s().p("AgUCyQg2gLgpgMQgmgLgRgOQgNgKgGgOQgHgPADgPIBAgYQAKgEAEgEQAKgLgHgdQgPhCAPhCQAAgEAuAQQAqAOAKAFQAnATALgQQAFgHAJg1QACgMAFgIQAGgKAJABQAGABAHAIIA7A3QAdAfALAkQAMAqgBAeQAAAngWAcQgbAkgjAaQgqAfglADIgIABQgSAAgagGg");
	this.shape_75.setTransform(342.8337,65.1543);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#1B3E04").s().p("Ag4DqQAHgSgRgRQgOgPgWgHIgogMQgWgKgIgQQgMgbAfgrQAQgXAFgKQAKgTgCgRQgCgLgJgOIgQgYQgjg0AHg+QAUgGAcADIAxAIQBBALAcgaQAJgIAKgPQAMgTAFgGQALgMAOgFQAQgFALAIQAJAGAHARQAaA8ALAeQATAzAGAqQAIAygIAuQgJAzgbAmQghAvg9AaQgVAJgfADIgNAAQgZAAgNgHg");
	this.shape_76.setTransform(316.9549,108.889);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits25, new cjs.Rectangle(-1.5,-1,444.9,330.2), null);


(lib.monsterbits24 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#1B3E04").s().p("ADKDoQgHgIAAgKIAAgGQAAgLAHgHQAHgHALAAQAKgBAHAIQAIAHAAALIAAAGQAAALgIAHQgHAHgKAAIgBAAQgKAAgHgHgAgqCSQAAgZAYAAQAXAAAAAZQAAAZgXAAQgYAAAAgZgAjmBCQgKgGgCgJQgEgOAHgNQAGgMAPgFQAKgDAJAFQAJAGADAJQADAKgGAJIgDAFIgDAIQgFAJgKADIgHABQgGAAgGgDgACShCQAAgZAYAAQAZAAAAAZQAAAZgZAAQgYAAAAgZgAhVi2QgHgIAAgKIAAgNQAAgLAHgHQAHgHALAAQAKgBAHAIQAIAIAAAKIAAANQAAALgIAHQgHAHgKAAIgBAAQgKAAgHgHg");
	this.shape.setTransform(41.7304,57.925);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2).p("AmgiDQAQBmBABdQAdArAwA3QA0A5AWAaQAuBIArAnQBPBHB0AAQCFAABfhWQBahSAAhrQAAgBAAgCQAAgDAAgDQgDhJgxiQQhJjVgKgoQgShMgEgLQgCgGgCgGQAAgBgBgB");
	this.shape_1.setTransform(42.325,63.8375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#528432").s().p("AhdF+QgrgnguhHQgWgag0g6Qgwg3gdgqQhAhdgQhmQgGglAAglIAAgMIKPkHQAMAYAKAbIABACIAEAMIAWBXQAKApBJDUQAxCQADBJIAAAGIAAADQAABrhaBSQhfBXiFAAQh0AAhPhIg");
	this.shape_2.setTransform(42.025,61.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits24, new cjs.Rectangle(-0.4,15.9,85.5,91.69999999999999), null);


(lib.monsterbits23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1B3E04").s().p("AgOAcQgKgFgCgKQgEgNAHgNQAGgLAPgFQAJgEAJAGQAJAFADAKQADAKgGAIIgDAEIgDAJQgFAIgKAEIgGABQgGAAgGgEg");
	this.shape.setTransform(36.0334,21.5349);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1B3E04").s().p("AgQAYQgIgHAAgKIAAgNQAAgKAIgHQAGgHAKgBQAKAAAHAIQAIAHAAAKIAAANQAAAKgIAHQgGAHgLABIAAAAQgJAAgHgIg");
	this.shape_1.setTransform(14.1,21.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1B3E04").s().p("AgCAZQgLAAgHgIQgHgHAAgKQgBgJAIgIQAIgHAKAAIAFAAQALAAAHAHQAHAIAAAJQABAKgIAHQgIAIgKAAg");
	this.shape_2.setTransform(26.575,16.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1B3E04").s().p("AgRAVQgHgIAAgKIAAgFQAAgLAHgHQAIgHAJAAQAKgBAHAIQAIAIAAAKIAAAFQAAALgIAHQgHAHgKAAIAAAAQgJAAgIgHg");
	this.shape_3.setTransform(15.75,7.175);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2).p("AjPihQgCACgBACQADAAAEABQAeADAoALQAZAIAyAPQAQAFAgAEQAKACAMABQAmAFAyAOQACAAACABICQAyQAcAJALAFQAWAKALANQAeAigCAvQgBATgGALQgDAHgNADQgKACgKgBQgEgBgDAAQAAgDAAgEQAAgBgDgbQgDgQAAgDQgPgwg1gfQgxgeg2gDAD9CXQABgDABgDQADgIgDgMQgBgGgDgHQgBgBAAAAQgOgggLgQQgRgZgXgMQgUgKgngGQgtgGgQgEAleBUQABAAACABQAEAAAEABQAhAGAogBQBMAABYgTQAugJAvAAQAfAAAQACQAJAAALAFQAGADAMAHQAOAHArALQAlAIARAOQAMAKAUAYQAHAHAEABQAHACAIgFQAFgEADgEAEqB9QgBAGgCAEQgCACgBACQgHAHgQADQgIACgIAA");
	this.shape_4.setTransform(47.6286,21.8391);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#528432").s().p("AEfCxQgEgBgHgGQgUgZgMgJQgRgOglgJQgrgKgOgHIgSgKQgLgFgJgBQgQgCggAAQgvAAgtAJQhYAThMABQgoAAghgFIgIgCIgDAAIgSgQQgNgLgfgQQgegRgPg/QgPhBAlgmQACgMAlgWQAmgVApAFQApAEAdARQAeAQAKgHIgDAFIAHAAQAeADAoAMIBLAXQAPAEAgAFIAXADQAmAEAyAOIAEABICQAyIAnAOQAWAJALANQAeAkgCAuQgBATgGALQgDAHgNADQgKACgKgBIgHAAIAAgIIgDgbIgDgTQgPgwg1ghQgxgcg2gEQA2AEAxAcQA1AhAPAwIADATIADAbIAAAIIAAAEIgDAJIgDAFQgHAHgQADIgQABIACgFIACgJIgCgLIgEgNIgBgCQgOgggLgQQgRgZgXgMQgUgKgngFQgtgGgQgFQAQAFAtAGQAnAFAUAKQAXAMARAZQALAQAOAgIABACIAEANIACALIgCAJIgCAFQgDAFgFADQgFAEgFAAIgFgBg");
	this.shape_5.setTransform(41.9075,20.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits23, new cjs.Rectangle(1.4,2.5,82.1,41.6), null);


(lib.monsterbits21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D1D3D4").s().p("AiECpQhgg2gahoQgPg4AMg5QALg3AigvQgSBBARBDQAbBnBfA2QBeA2BsgcQAvgMAogcQAngaAbglQgTBDgzAyQg0AzhIATQglAKgiAAQhFAAg+gkg");
	this.shape.setTransform(29.9457,33.653);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#020101").s().p("AiyDeQhNg6gYhcQgdhvA+hkQA9hlB0geQAkgJAmAAQBiAABMA6QBNA6AYBcQAdBvg+BkQg9Blh0AeQgkAJgmAAQhiAAhMg6gAhAj6QhsAcg5BdQg5BdAbBnQAWBXBIA1QBHA1BaAAQAiAAAjgJQBsgbA5heQA5hdgbhnQgWhXhIg1QhHg1haAAQgiAAgjAJg");
	this.shape_1.setTransform(30.425,28.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AiJDhQhgg1gahpQgbhnA5hdQA5hdBsgcQBrgcBfA2QBgA2AaBoQAbBng5BdQg5BehsAbQglAKgiAAQhEAAg/gkg");
	this.shape_2.setTransform(30.425,28.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D1D3D4").s().p("AACCUQiDAAhdg2Qhdg3AAhKQABg/BEgyQgHASABARQgBBMBdA1QBdA3CDAAQBLABBDgTQBBgSAtghQgWBAhYApQhWAqhxAAIgFgBg");
	this.shape_3.setTransform(33.5999,54.4512);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#020101").s().p("AAADLQiPgBhhg7Qhig8AAhUQABhUBhg7QBig6CNAAIACAAQCPABBhA7QBjA8gBBUQAABVhiA6QhiA6iMAAgAjhiBQhcA1gBBLQAABLBdA3QBdA2CEAAIADAAQCDAABcg1QBdg0AAhMQABhLheg2Qhdg2iEgBIgCAAQiDAAhdA1g");
	this.shape_4.setTransform(33.9,51);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAAC3QiEgBhdg2Qhdg2AAhLQABhMBdg1QBeg1CDABQCEABBdA2QBeA2gBBLQAABLheA2QhcA0iBAAIgEAAg");
	this.shape_5.setTransform(33.9,51.0007);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits21, new cjs.Rectangle(0,0,67.8,71.3), null);


(lib.monsterbits20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D1D3D4").s().p("AALDrQiBgDhbhQQhahRADhtQABg6Aeg0QAdgyAzgkQgiA3gCA/QgDBuBbBPQBaBQCCAEQA7ABA3gQQA1gQAsgfQgpBChMAmQhLAkhWAAIgJAAg");
	this.shape.setTransform(31.7466,31.6799);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#020101").s().p("AgHEeQhCgCg8gXQg9gXgugoQgvgrgZg1QgYg0ACg6QABg4Aag0QAbgzAvgnQAvgmA7gUQA8gVBBAAIAKAAQBCACA9AXQA8AWAuApQAwAqAYA2QAYA1gCA4QgBA5gaA0QgaAzgwAnQguAmg8AVQg7AUhCAAgAjdi+QhbBLgCBsQgDBtBaBQQBbBRCCADIAJAAQCAAABahLQBchLADhsQAChthahQQhahRiDgDIgJAAQh/AAhcBLg");
	this.shape_1.setTransform(33.55,28.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgGEKQiCgDhbhRQhahQADhtQAChvBfhLQBehMCCAEQCDADBaBRQBaBQgCBtQgDBvhfBLQhaBIh7AAIgLAAg");
	this.shape_2.setTransform(33.55,28.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits20, new cjs.Rectangle(0,0,67.1,57.2), null);


(lib.monsterbits19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AIEC1QgnhlhIheQiTi/i0APQiKAMhcBVQhbBWgHB6IgBAaIgRgUQgLgIgXgMQgugWg/gOQgegGghABQgeABgWAGIAOgYQAWgEAbABQAeAAAaAGQA6AMAfALQAiALAQANQANh3BbhTQBbhTCGgQIAPgCQCSgMB9BzQBVBPBDB9QARA3ALA8g");
	this.shape.setTransform(71.5,27.5683);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#010066").s().p("AFdgcQh9hziSAMIgPACQiGAQhbBTQhbBSgNB4Qg2gthXgTQgwgKgtAHQAyhRA5g4QBKhMBMgXQCLgrBygBQB0gCB6AnQBgAeBFBiQA1BLAjBvQhDh+hVhOg");
	this.shape_1.setTransform(71.3,19.6701);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#010066").s().p("AGzAMQiTjfivASQiHAOhbBoQhYBjgHCGQgLgNgYgQQgxghhDgOQhCgPhDADIg2AGQANgfAagqQAzgNA1ALQA/AOAvAeQAXAQAMANIAQATIACgZQAGh7BbhVQBchWCKgLQC0gQCTC/QBJBfAmBlIALAeQAJAtACAeQgmhzhKhwg");
	this.shape_2.setTransform(70.575,32.3168);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AIQEWQgkhshDhpQiEjQibAAIgXABQh9ANhWBfQhVBdgHCEQgBAOgMAEQgDABgEAAQgJAAgGgHQgLgMgXgPQgtgeg9gNQg2gLg2AAQgrAAgcAFIgEABQgKAAgGgIQgIgJAFgLQAkhOA4hNQBwiaB4gkQCVgtB5AAQBwAAB5AmQCmA2BWDoQArB2AKB2QABAHgFAGQgEAGgIACIgEAAQgOAAgFgNgAG6A2QBFBtAkBsQgJhpgoh0QhSjnigg0Qh1glhuAAQh2AAiTAsQhzAjhtCaQg3BLgfBGQAdgGAuAAQA4AAA4AMQBDAOAxAhQAYAQALANQAHiGBYhjQBbhoCHgOIAZgCQClAACLDZg");
	this.shape_3.setTransform(70.5622,29.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#010066").s().p("AGzAsQiTjfivASQiHAOhbBoQhYBjgHCGQgLgNgYgQQgxghhDgOQhCgPhDADIg2AGQAfhGA3hLQBtiaBzgjQCMgqBxgCQB0gCB7AnQCgA0BSDnQAoB0AJBpQgmhzhKhwg");
	this.shape_4.setTransform(70.575,29.1451);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D1D3D4").s().p("AgYLUQjvhKhyjkQhzjkBNj4QAwicBwhvQADgnALgpQAniPByhfQBuhdCPgQQhIAvgzBEQg0BHgXBWQgKAmgEAqQhxBxgvCaQhND4BzDlQByDkDuBJQCCAoCGgWQhrA+h4AQQgmAEglAAQhWAAhTgZg");
	this.shape_5.setTransform(46.518,79.4415);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#020101").s().p("Ai+LoQh3glhehQQhfhQg5hyQg5hygKh/QgKh/Amh7QAwidBwhyQADglALgnQAsihCGhmQCFhmCmAAQBBAABBASIA1AOQBfAaBNA8QBNA8AxBXQAyBWAMBhQANBggaBgIgDAJQAmBmADBtQADBvggBqQggBng8BVQg8BWhUA/QhSA9hgAhQhhAhhiAAQhaAAhXgbgAjkqOQiCBigrCcQgLAqgDAmQhwBwgwCbQhND5BzDkQByDkDvBJQBTAaBYAAQDGAACjh7QCmh8A/jLQAhhrgFhuQgEhqgmhiIAEgPQA0i9hiisQhiiri9gzIg1gPQg9gRg/AAQidAAiABgg");
	this.shape_6.setTransform(62.5335,79.275);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ai3LVQjvhKhzjkQhyjkBMj4QAxicBvhvQAEgnALgpQA0i9CrhiQCrhiC8A0IA1AOQC9A0BiCrQBiCrg0C9IgFAPQAnBjAEBqQAEBughBrQhMD5jfB8QiMBOiSAAQhWAAhZgbg");
	this.shape_7.setTransform(62.47,79.3276);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits19, new cjs.Rectangle(0,0,127.3,156.4), null);


(lib.monsterbits18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D1D3D4").s().p("AgGgCIgPgDIgJAAIgJACIgIACIgKAFIACgFIADgFIAHgHIAKgHIAOgCIANAAIAHABIAGACQALADAMAIQALAIAGAGQAJAJAFAIg");
	this.shape.setTransform(72.85,28.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D1D3D4").s().p("AgdAfIgEgMIAAgJIABgKIAFgKIAGgJIAJgIIALgFIAJgCIAJAAIAMABIAFACIgFADIgKAFIgOAHIgFAEIgKAMIgFAFIgLAfg");
	this.shape_1.setTransform(50.85,53.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D1D3D4").s().p("AhIASIAQgNQAKgHANgGIAOgHQAIgDAJgBIAPgDIAQAAIAQACIANAGIAKAHIAFAGIAFAFIgPgFIgVgEIgNAAIgcAFIgbAHIgyARg");
	this.shape_2.setTransform(52.95,28.6875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#DB497A").s().p("AhEAAQAggOAkAAQAkAAAhAOQghAPgkAAQglAAgfgPg");
	this.shape_3.setTransform(67.4,63.875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#020101").ss(2).p("AACACQgqAAgkgLQgkgMgVgVQABAqAnAdQAnAdA2AAQA0AAAmgcQAmgbAFgnQgWASgiALQgjAJgoAAg");
	this.shape_4.setTransform(67.49,59.595);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#020101").s().p("AhcAVQgngcgBgqQAVAUAjAMQAlANAqAAQAnAAAjgLQAjgKAWgSQgFAogmAaQgnAbg0AAQg1AAgngdg");
	this.shape_5.setTransform(67.4,60.325);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgGAGQgCgCAAgEQAAgDACgCQADgDADAAQAEAAADADQACACAAADQAAAEgCACQgDAEgEAAQgDAAgDgEg");
	this.shape_6.setTransform(77.925,37.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#020101").s().p("AgUAVQgIgJAAgMQAAgLAIgJQAJgIALAAQAMAAAJAIQAIAJAAALQAAAMgIAJQgJAIgMAAQgLAAgJgIg");
	this.shape_7.setTransform(76.725,38.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#020101").ss(2).p("ABFAFQAAAcgUAQQgTAPgeAAQgdAAgTgPQgUgQAAgcQAAgcAUgUQAUgUAcAAQAdAAAUAUQAUAUAAAcg");
	this.shape_8.setTransform(75.725,38.875);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgwAxQgUgQAAgcQAAgcAUgUQAUgUAcAAQAdAAAUAUQAUAUAAAcQAAAcgUAQQgTAPgeAAQgdAAgTgPg");
	this.shape_9.setTransform(75.725,38.875);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgGAHQgCgDAAgEQAAgDACgDQADgCADAAQAEAAACACQAEADAAADQAAAEgEADQgCACgEAAQgDAAgDgCg");
	this.shape_10.setTransform(58.4,38.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#020101").s().p("AgUAUQgIgIAAgMQAAgLAIgJQAJgIALAAQAMAAAJAIQAIAJAAALQAAAMgIAIQgJAJgMAAQgLAAgJgJg");
	this.shape_11.setTransform(57.225,39.8);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#020101").ss(2).p("ABFAFQAAAcgUAQQgTAPgeAAQgdAAgTgPQgUgQAAgcQAAgbAUgUQAUgVAcAAQAdAAAUAVQAUAUAAAbg");
	this.shape_12.setTransform(56.225,40.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgwAxQgUgRAAgbQAAgbAUgVQAUgUAcAAQAdAAAUAUQAUAVAAAbQAAAbgUARQgTAPgeAAQgdAAgTgPg");
	this.shape_13.setTransform(56.225,40.3);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D1D3D4").s().p("AhMEQQhaAAhAhAQhBhAAAhbIAIicQAAgyAVgtQAVgrAlgeQgTArAAAuIgICdQAABZBBBBQBABABaAAICsAAQBPAAA9gzQgbA7g1AjQg3AkhBAAg");
	this.shape_14.setTransform(51.175,50.425);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#020101").s().p("AhWE+QhigBhGhGQhGhFAAhkIAHicQABhjBGhGQBGhGBiAAICdAAQBiAABGBGQBGBGAABjIAICcQAABkhGBFQhGBGhjABgAjojoQhBBAAABaIgHCcQAABbBABAQBABBBaAAICsAAQBbAABAhBQBAhAAAhbIgIicQAAhahAhAQhAhAhaAAIidAAQhaAAhABAg");
	this.shape_15.setTransform(52.125,47.9);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AhWEqQhaAAhAhBQhAhAAAhbIAHicQAAhaBBhAQBAhABaAAICdAAQBaAABABAQBABAAABaIAICcQAABbhABAQhABBhbAAg");
	this.shape_16.setTransform(52.125,47.9);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#000000").ss(2).p("AisBRQAVAsBBAHQBBAHBGghQBIgiAkg2QAkg2gVgsQgUgrhBgIQhBgHhHAhQhHAigkA2QgkA2AUAsg");
	this.shape_17.setTransform(35.8648,26.925);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#010066").s().p("AhWCEQhBgHgVgsQgUgsAkg2QAkg2BHgiQBHghBBAHQBBAIAUArQAVAsgkA2QgkA2hIAiQg5Abg2AAIgYgBg");
	this.shape_18.setTransform(35.8648,26.925);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#D1D3D4").s().p("AiZB2QhmgPgUg/QgNglAXgrQAWgqAygoQg7BDATA3QAVA/BmAPQBmAPB7gpQBighBEg1QgiAlg1AhQg3AihDAWQhZAfhPAAQgdAAgcgFg");
	this.shape_19.setTransform(30.0768,26.0009);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#020101").s().p("Aj6CwQg0gagOgsQgMgkAOgpQAPgnAngoQBMhMCAgrQBdgfBUAAQBOAAA0AZQA0AaAOAtQAYBHhLBPQhMBRiFAsQhcAehVAAQhOAAg0gZgAgxiWQh8AphJBJQhIBJAVA/QANAnAwAVQAvAVBFAAQBTAABXgdQB8gpBJhKQBIhIgUg/QgOgngwgWQgvgVhFAAQhQAAhaAeg");
	this.shape_20.setTransform(32.2927,20.1);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AivCxQhmgPgUg/QgVg/BIhIQBJhJB8gpQB6gpBnAPQBmAPAVA/QAUA+hIBJQhJBJh8ApQhZAehPAAQgdAAgcgEg");
	this.shape_21.setTransform(32.2901,20.125);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#000000").ss(2).p("AADgLQABAoAWA+QATA0AKAMQgMgFgggdQgegcgJgOQgNAiAMAiQgQgLgPghQgUgtADg2QAGiDA3gjQALgHAIAFQAKAEACANQACAMgHAoQgHAuAAAmg");
	this.shape_22.setTransform(10.1595,47.4829);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F30217").s().p("AAWB/QgegcgIgOQgOAiANAiQgRgLgPghQgTgtACg2QAHiDA3gjQAKgHAJAFQAJAEACANQACAMgGAoQgIAuABAmQAAAoAXA+QASA0ALAMQgNgFgggdg");
	this.shape_23.setTransform(9.0108,46.858);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits18, new cjs.Rectangle(0,0,85,79.7), null);


(lib.monsterbits17 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1.5,1,1).p("ALYJHIBVARIgCAOIhUgRIgCAPIifgZAFMmrIAaAMIDQBmIAANUIAAAwIAABTAgeCnQgRgtAAg0QAAhwBQhRQBQhQBzAAQBnAABLBCQAIAGAIAIQADADAEADQAWAZAQAbQAjA8AABLQAAByhQBRQhQBQhyAAQhzAAhQhQQgKgKgIgKQgUgZgOgbQgGgNgFgNIG0kwArpggIALgcIAHgRIJDBaIgGg5IB9iyIFpjNArpggIgYADIgrCCIBrApIAzgTAh6CbIAXAEIgmhyIokhSIg8AFApgCKIBGgbIGyBLIgSgfApgCKIgugPIBzgqIGhBKArXhNID2q6QATgnAxAVILpFuACkHXIgWg/IjWgiIg5hOIiMgvIg6gSIkZhdAjWFMIiLgwIAag1ACkHXIiGgMIg2AxIjkgyIgdgwIA2gyIANgcIAMgbIhQgdIANgbALYJHIgBAOAI2IbICkAfIgCANAFvKsIh/AAIhMjVAFvKsQAGBCBMApQBOAeBAg1IgogdIAggfIBnANIAAgeIh4gVIAAAOgAAPD1IHEk2");
	this.shape.setTransform(81.3,80.1486);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhLADIAbg1IA5ATIgNAbIBQAbIgNAcg");
	this.shape_1.setTransform(53.425,108.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#232323").s().p("AjABQIgcgxIA0gxIAOgbIAMgcIhRgcIAOgbICMAuIA6BPIDVAhIAWA/IiHgNIg2Axg");
	this.shape_2.setTransform(75.3,117.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#89948C").s().p("AiegWIhGAbIgugOIB0grIGfBJIASAgg");
	this.shape_3.setTransform(43.3,93.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A1ACA4").s().p("AFOBeImghKIhzArIgzATIhrgpIAriCIAYgDIA8gFIIiBTIAmBxg");
	this.shape_4.setTransform(35.625,86.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#2F3330").s().p("AjlCMIG0kwIAQANIAHAHInAE1IgLgZg");
	this.shape_5.setTransform(101.175,82.85);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#717973").s().p("AjCDCIgSgTIHDk2QAkA8AABLQAAByhQBQQhRBQhyAAQhxAAhRhQgAkSAAQAAhwBQhSQBRhQBxAAQBnAABMBDIm0EwQgRgtAAg0g");
	this.shape_6.setTransform(104.025,87.15);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B5C2B9").s().p("AHJLnIh/AAIhNjVIgWg/IjWgiIg4hPIiMguIg6gTIkZhcIBGgcIGyBMIgSggIAWAEIgmhxIojhUIg8AGIALgbIJZBaIgGg6IB8ixIF0jSIDRBmIAANTIAAAwIAABUIAAAOgAB6hBQhQBQAAByQAAA0ARAsIALAaQANAcAVAZIASATQBRBQByAAQByAABRhQQBQhQAAhyQAAhMgkg8QgQgbgWgYIgGgHIgQgOQhMhChnAAQhyAAhRBQgAp9gSID2q7QASgnAxAWILpFtIlpDOIh8CxIAGA6g");
	this.shape_7.setTransform(72.325,74.268);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#9BA79F").s().p("AohCKIAGgRIJDBbIgHg6IB9ixIFqjOIAaANIl0DSIh9CyIAFA5g");
	this.shape_8.setTransform(62.45,60.25);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#4A4F4B").s().p("AA0HBQhLgpgGhCIDHAAIAAgOIB4AVIAAAeIhogNIggAfIAoAdQgpAiguAAQgaAAgdgLgAFKD/IABgOIBWARIgDAOgACqD1IAAgwICjAfIgCANIgBAOIgBAPgAFKD/gAmgiUIHAk3QAWAZAQAbInDE3QgVgZgOgbg");
	this.shape_9.setTransform(120.95,114.3306);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits17, new cjs.Rectangle(-1,-1,164.6,162.3), null);


(lib.monsterbits16 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1.5,1,1).p("AI+ApQgIANgMALQgSASgUAJQgXALgcAAQg0AAglgmQgmglAAgzQAAgfANgZQAKgSAPgPQAPgQATgJQAYgMAfAAQA0AAAlAlQAlAlAAA0QAAAjgRAdgAKngWQAABZhABAQhABAhaAAQgFAAgHgBIgfAuIjwAAIhfhVIm5AjQgzAmhDAAQhUAAg8g7Qg6g7AAhUQAAhTA6g7QA8g8BUAAQBTAAA8A8QAFAEAEAFIKIhTQA7gxBOAAQBaAABABAQBAA/AABagAIEBcIilirAGaiJICkCyAmLhIQAJAGAIAIQAjAjAAAxQAAAygjAkQgjAjgyAAQgEAAgDAAQgngCgdgXQgGgFgFgFQgkgkAAgyQAAgxAkgjQAkgjAyAAQAmAAAeAVgAnWCTIBLjbAoaB6IBLjX");
	this.shape.setTransform(67.9,23.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AB3glICKgQIBqC7IgSAdIiyAAIg8hkgAlUhYII9hKIgUA6IobA8gAA/A8IAAhnIl9BAIgsBGg");
	this.shape_1.setTransform(71,28.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A1ACA4").s().p("ACnBsIg9hkIANhjICKgRIBqC7IgSAdgAk+ghIF9hBIAABoImpAeg");
	this.shape_2.setTransform(71,33.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4A4F4B").s().p("AorB1IBLjXQAmAAAeAVIhMDcQgmgDgdgXgAFOhUQAJgSAPgPQAQgPATgKICjCyQgIANgMAMQgRARgUAKg");
	this.shape_3.setTransform(69.65,24.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6A7771").s().p("AnZCVIBMjcQAIAGAIAIQAkAjAAAyQAAAxgkAkQgjAjgyABIgHAAgAonBxQgkgkAAgxQAAgyAkgjQAjgjAyAAIhKDXIgLgKgAF1BDQglgmAAgyQAAgfANgaIClCsQgYAKgcAAQg0AAglglgAGXiIQAZgMAeAAQA0AAAlAlQAlAmAAA0QAAAjgRAcgAk4gqII9hLIgTA7IobA7g");
	this.shape_4.setTransform(68.175,23.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A5B9B0").s().p("ACyDwIhfhVIm5AjQgzAmhDAAQhUAAg8g7Qg6g7AAhUQAAhTA6g7QA8g8BUAAQBUAAA7A8IAKAJIKHhTQA7gxBOAAQBaAABABAQBAA/AABaQAABZhABAQhABAhaAAIgMgBIgfAugACWAHIgNBkIA9BlICyAAIASgeIhqi6gAokg6QglAjABAxQgBAyAlAkIAKAKQAdAXAnACIAHAAQAyAAAjgjQAkgkAAgyQAAgxgkgjQgIgIgIgGQgegVgnAAQgyAAgjAjgAkfBCIgsBFIGpgeIAAhogAGaiJQgTAJgPAQQgPAPgKASQgMAZAAAfQAAAzAlAlQAlAmA0AAQAcAAAXgLQAVgJARgSQALgLAJgNQARgdAAgjQAAg0glglQglglg0AAQgeAAgZAMgAk1grIAOArIIbg8IATg6g");
	this.shape_5.setTransform(67.9,23.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits16, new cjs.Rectangle(-1,-1,137.8,50), null);


(lib.monsterbits15 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1.5,1,1).p("Ai9i3IBWhEIElHGIhhAxg");
	this.shape.setTransform(19.025,25.225);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AhHiQICpECIgyAfIgvhIIAAg2IhiiUg");
	this.shape_1.setTransform(19.05,25.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#6A7771").s().p("AAABJIAAg2IhhiUIAagPICoECIgyAfg");
	this.shape_2.setTransform(19.05,25.325);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A5B9B0").s().p("Ai9i3IBWhEIElHGIhhAxgAhgiAIBhCUIAAA2IAvBIIAygfIiokCg");
	this.shape_3.setTransform(19.025,25.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits15, new cjs.Rectangle(-1,-1,40.1,52.5), null);


(lib.monsterbits14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D1D3D4").s().p("AibB9QgXgkgFgqQgLhQA0hDQA0hCBTgNQA5gJA1AXQA0AWAfAtQhAgphMAMQhSANg0BCQgzBCAKBRQAGAvAaAkQgjgWgXgjg");
	this.shape.setTransform(26.1111,69.3714);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#020101").s().p("AiWCmQg8g0gKhQQgLhZA4hIQA5hJBbgPQAUgCAOAAQBTAAA8A0QA9A0AKBQQALBYg5BJQg5BIhbAPQgRADgRAAQhTAAg8g0gAgYjDQhTANg0BCQg0BDALBQQAJBIA3AwQA3AvBKAAQANAAASgCQBUgOAzhCQA0hCgKhQQgJhJg4gvQg3gvhKAAQgNAAgSACg");
	this.shape_1.setTransform(27.8069,70.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("Ah8CgQhCgwgKhRQgKhQAzhDQA0hCBUgNQBSgMBCAwQBCAwAKBQQAKBQgzBDQg0BChTANQgSADgQAAQg/AAg0gmg");
	this.shape_2.setTransform(27.7924,70.9583);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D1D3D4").s().p("AjRB5QgUguADgyQAFhdBIhCQBJhBBhACQBFACA4AkQA3AkAaA6QhAg8hagBQhigChIBBQhJBAgFBfQgCA3AWAvQgkghgSgsg");
	this.shape_3.setTransform(31.6108,44.397);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#020101").s().p("AgLD5Qg1gBgvgWQgugUgjglQgiglgQgsQgQguACgwQACgwAWgtQAVgsAlgjQAlghAvgTQAugSAyAAIAGAAQA1ACAvAVQAuAUAjAlQAhAlARAsQAQAugCAwQgCAwgWAtQgVAsglAjQglAhgvATQgvASgxAAgAigiiQhHBAgFBdQgFBeBCBFQBCBEBiACIAGAAQBgAABGhBQBHhBAFhcQAFhehChFQhChEhjgCIgFAAQhgAAhGBBg");
	this.shape_4.setTransform(32.6053,47.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgLDkQhigChChEQhChFAFheQAFheBIhCQBJhBBhACQBjADBCBEQBCBEgFBeQgFBfhJBBQhFBAhdAAIgIgBg");
	this.shape_5.setTransform(32.6032,47.4516);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D1D3D4").s().p("AkTCKQgbg2ACg6QAEhtBghLQBfhKCBAFQBbADBMAsQBJAqAlBEQgqghg0gTQg1gUg8gCQiBgFhfBKQhgBLgEBtQgCA+AfA5Qgwgngagzg");
	this.shape_6.setTransform(45.518,24.8593);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#020101").s().p("AgKEeQhCgCg9gYQg8gYgugqQgugqgYg1QgXg1ACg6QAEhyBghQQBghPCHAAIAOABQCKAEBfBYQBgBXgFB2QgEBzhgBPQhgBPiHAAgAjcjAQhaBLgEBqQgEBtBZBSQBZBRCDAFIANAAQB+AABbhJQBahKAEhrQAEhthZhRQhahSiCgFIgNAAQh/AAhaBJg");
	this.shape_7.setTransform(46.9773,28.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgJEKQiDgFhZhRQhZhSAEhtQAEhuBfhKQBfhLCCAFQCCAFBaBRQBZBSgEBtQgEBuhfBKQhZBGh5AAIgPAAg");
	this.shape_8.setTransform(46.975,28.625);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D1D3D4").s().p("AAOCHIgtgWQgzgYgTg1QgUg1AYgzQATgoAogWQAmgVArAFQgcAIgVATQgXATgMAbQgYA0ATA0QAUA2AyAYIAuAVQAVAKAUACQgUAGgUAAQgdAAgcgNg");
	this.shape_9.setTransform(24.9879,92.861);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#020101").s().p("AgrCZIgugWQg6gbgXg9QgWg9Acg6QATgpAngZQAmgZAuAAQAkAAAdAPIAuAVQA7AcAWA9QAXA8gcA7QgTApgnAZQgmAZguAAQgiAAgggPgAhfh+QgiAVgRAlQgYAzATA1QAUA1AzAYIAuAWQAdANAcAAQAnAAAigVQAigWARgkQAYg0gTg0QgUg2gzgYIgugVQgbgNgeAAQgnAAgiAVg");
	this.shape_10.setTransform(29.9174,92.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgiCHIgugWQgzgYgUg1QgTg0AYgzQAYg0A1gUQA2gTAyAYIAuAWQAzAYAUA1QATA1gYAzQgYAzg1ATQgYAJgYAAQgcAAgcgNg");
	this.shape_11.setTransform(29.925,92.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#D1D3D4").s().p("AAMA7QgQgEgLgOIgSgYQgMgQADgTQACgUAQgMQAPgLASACIgIAEQgOAMgDAUQgDAUAMAPIARAYQANARAVACQgKAFgLAAIgLgBg");
	this.shape_12.setTransform(45.445,99.2193);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#020101").s().p("AgUBJQgPgHgJgNIgSgYQgRgXADgbQAFgcAWgRQARgNAYAAQAhAAAUAbIASAYQASAXgFAbQgDAbgXARQgSAOgXAAQgPAAgOgHgAglgyQgQAMgCAUQgEATANAQIASAYQAOATAXAAQAQAAANgKQAQgMACgTQADgTgMgQIgSgYQgNgTgYAAQgQAAgNAJg");
	this.shape_13.setTransform(46.75,99.225);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AACA8QgSgDgMgQIgSgYQgNgQAEgTQACgUAQgMQAPgMAVADQASADAMAQIASAYQAMAQgDATQgCATgQAMQgNAKgQAAIgHAAg");
	this.shape_14.setTransform(46.75,99.2166);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D1D3D4").s().p("AgcAuQgMgNAAgSIABgdQAAgUAOgOQAOgOAUAAQARAAAOANIgHgBQgVAAgMAOQgPAOAAAUIgBAdQAAAVAQAPQgRgDgLgOg");
	this.shape_15.setTransform(50.8,107.7741);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#020101").s().p("AAABTQgcAAgUgUQgTgUAAgcIAAgeQABgcAUgUQATgTAbAAIABAAQAbAAAVAUQATAUAAAcIAAAeQAAAcgUATQgUAUgcAAgAgggwQgPAOAAATIAAAeQAAAUAOAOQAOAOATAAIAAAAQAUAAAOgOQAOgOAAgTIAAgeQABgUgOgOQgOgOgUAAIgBAAQgSAAgOAOg");
	this.shape_16.setTransform(51.575,107.825);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AghAxQgOgOAAgUIAAgeQAAgUAPgOQAOgOATABQAUAAAOAOQAOAOgBAUIAAAeQAAAUgOANQgOAOgUAAQgTAAgOgOg");
	this.shape_17.setTransform(51.5759,107.8241);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D1D3D4").s().p("AgPAzQgNgLgDgRIgFgeQgDgTAMgQQAMgQASgEQATgCAPAKIgIABQgUADgKAQQgMAQADATIAFAeQADAUARAMQgRAAgNgMg");
	this.shape_18.setTransform(35.42,111.2333);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#020101").s().p("AgpBDQgTgRgEgYIgFgdQgEgdARgWQAQgXAcgEIALgBQAXAAAUAQQATARAEAYIAFAdQAEAcgRAXQgQAWgcAFIgLABQgXAAgUgQgAgJg+QgTAEgMAQQgMAQADATIAFAeQADARANAMQAOALAQAAIAIAAQAUgEALgQQAMgQgDgTIgFgeQgDgRgNgMQgOgLgQAAg");
	this.shape_19.setTransform(36.7331,111.225);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgZA2QgQgMgDgTIgFgeQgDgTAMgQQAMgQATgEQATgDAQAMQAQAMADATIAFAeQADATgMAQQgLAQgUAEIgIAAQgOAAgNgJg");
	this.shape_20.setTransform(36.7345,111.226);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#D1D3D4").s().p("AgPA0QgNgMgDgRIgEgdQgEgUAMgQQAMgQASgDQATgDAPAKIgIABQgUADgKAQQgMAQADATIAFAeQAEAVAQALQgQAAgOgLg");
	this.shape_21.setTransform(35.6355,121.0917);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#020101").s().p("AgpBDQgTgRgEgZIgFgcQgEgdARgWQARgXAbgEIAKgBQAYAAAUARQATAQAEAZIAEAdQAFAbgRAXQgQAXgcAFIgLAAQgYAAgTgQgAgJg+QgUAEgLAQQgMAQADAUIAFAdQADARANALQAOAMAQAAIAIgBQATgDAMgQQAMgQgDgUIgFgcQgDgSgNgLQgOgMgRAAg");
	this.shape_22.setTransform(36.9511,121.1);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgZA2QgQgMgDgUIgFgdQgDgTAMgQQALgRAUgDQATgDAQAMQAQAMADATIAFAdQADAUgMAQQgMAQgTADIgIABQgOAAgNgJg");
	this.shape_23.setTransform(36.9665,121.101);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#D1D3D4").s().p("AgvAiQgGgRAGgQIALgcQAHgSASgIQARgJATAHQARAHAJARIgIgEQgTgHgSAIQgRAIgHATIgLAcQgHAUAKASQgPgJgGgQg");
	this.shape_24.setTransform(23.1625,108.7919);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#020101").s().p("AgcBOQgbgKgLgZQgMgaAKgaIALgcQAHgUASgMQARgMAVAAQAMAAALAEQAbAKALAaQAMAZgKAaIgLAcQgHAUgSAMQgRAMgUAAQgMAAgMgEgAgUg1QgNAJgGAOIgKAcQgHASAIASQAIASATAHQAIADAJAAQANAAANgIQAMgJAGgOIAKgcQAHgSgIgSQgIgSgTgHQgIgDgIAAQgOAAgMAIg");
	this.shape_25.setTransform(23.4374,109.125);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgVA7QgTgHgIgSQgIgSAHgSIAKgcQAHgTASgIQASgIASAHQATAHAIASQAIASgHASIgKAcQgHATgSAIQgKAEgJAAQgJAAgIgDg");
	this.shape_26.setTransform(23.4303,109.1303);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#D1D3D4").s().p("AgvAiQgGgRAHgQIAKgcQAHgTASgIQARgIATAHQASAHAIAQIgIgEQgSgHgSAJQgSAIgHATIgKAbQgIAUAKATQgPgJgGgQg");
	this.shape_27.setTransform(18.481,117.5043);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#020101").s().p("AgcBOQgbgKgLgZQgMgbAKgYIAKgdQAIgUASgMQARgMAUAAQAMAAAMAEQAbAKALAaQAMAagKAZIgLAcQgHAUgSAMQgRAMgVAAQgLAAgMgEgAgVg1QgNAJgFAOIgKAdQgHARAIASQAIATATAGQAIADAIAAQAOAAANgIQAMgIAGgPIAKgcQAHgSgIgSQgIgSgTgHQgIgDgJAAQgOAAgMAIg");
	this.shape_28.setTransform(18.7677,117.825);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgVA7QgTgGgIgTQgIgSAHgRIAKgdQAHgTASgIQARgIATAHQATAHAIASQAIASgHASIgKAcQgHATgTAIQgJAEgJAAQgJAAgIgDg");
	this.shape_29.setTransform(18.7697,117.8426);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#D1D3D4").s().p("Ag3AZQgBgSAJgNIARgZQALgRATgEQATgEARALQAPAKAFATIgHgFQgQgLgUAEQgTADgLARIgRAYQgLASAFAUQgNgMgCgRg");
	this.shape_30.setTransform(14.1648,99.1467);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#020101").s().p("AgtBFQgYgPgFgcQgGgbAQgXIARgaQAKgOAPgIQAPgIAQAAQAUAAASAMQAXAQAGAbQAFAbgQAXIgRAaQgVAegjAAQgUAAgRgMgAgegmIgRAZQgLAPADAUQAEATARAMQALAIAPAAQAZAAAOgWIARgZQALgPgDgUQgEgTgRgMQgLgIgPAAQgZAAgOAWg");
	this.shape_31.setTransform(14.2406,99.825);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgiA1QgRgMgEgTQgDgUALgPIARgZQALgRATgEQATgEAQALQARAMAEATQADAUgLAPIgRAZQgLARgTAEIgJABQgOAAgMgIg");
	this.shape_32.setTransform(14.225,99.825);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#D1D3D4").s().p("Ag3AZQgCgSAKgNIARgaQALgQATgEQATgEARALQAPAKAFATIgHgFQgQgLgUADQgSAEgMARIgRAYQgLASAFAUQgNgMgCgRg");
	this.shape_33.setTransform(7.6083,106.5467);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#020101").s().p("AgtBFQgYgPgFgcQgGgbAQgXIARgaQAKgOAPgIQAOgIARAAQAUAAASAMQAXAPAFAcQAGAbgQAXIgRAaQgKAOgPAIQgPAIgQAAQgUAAgRgMgAgegnIgRAaQgLAPADAUQAEATARALQAMAJAOAAQAZAAAOgWIARgZQALgPgDgUQgEgTgRgMQgLgIgPAAQgZAAgOAVg");
	this.shape_34.setTransform(7.6767,107.225);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgiA0QgRgLgEgTQgDgUALgPIARgaQALgQATgEQATgEAQALQARAMAEATQADAUgLAPIgRAZQgLARgTAEIgIABQgPAAgMgJg");
	this.shape_35.setTransform(7.675,107.2139);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits14, new cjs.Rectangle(0,0,80.5,129.4), null);


(lib.monsterbits13 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1.5,1,1).p("AEyobInERIQgJAWgTAVQgBABgCABQgVAWgfAAQgfAAgXgWQgWgWAAgfQAAgGABgEQAAgCAAgCQABgBAKgcICGlnIgVg9IAvhpIgWhRIDroLgAkOH9QACgDACgDQAHgGAHgEQAMgGANAAQAXAAAQAQQAQAQAAAXQAAAUgLAPQgDACgCACQgBAAAAAAQgHAHgJAEQgJAFgNAAQgXAAgQgQQgPgQAAgXQAAgLAEgJQACgHAFgGIBBBTAj8HtIBFBU");
	this.shape.setTransform(30.575,62.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("ADImLQgmAKg2gVIg0CRIAWBAIg3CEIAoAOgAgNAEIimGHIgUgIICmmFgAATARIikGGIgUgIIClmGg");
	this.shape_1.setTransform(29.9,66.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#4A4F4B").s().p("AgrggIAFgGQAGgHAIgDIBDBSIgFAEIgBAAQgGAHgJAFg");
	this.shape_2.setTransform(7.8,116.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A5B9B0").s().p("AkbJZQgWgVAAggIABgJIAAgEIALgdICGlmIgVg+IAvhpIgWhRIDroLIDiBUInERIQgJAWgTAVIgDABQgVAXgfAAQgfAAgXgXgAj8HtQgHADgHAHIgEAHQgFAFgCAHQgEAJAAALQAAAXAPAQQAQAQAXAAQANAAAJgFQAJgEAHgHIABAAIAFgFQALgPAAgTQAAgXgQgQQgQgPgXgBQgNAAgMAGgAisG5IAUAHICkmFIgSgIgAjOGtIAUAIICmmHIgUgHgAAxjaIAWA/Ig3CEIAoAOICJlYQgmAKg2gUg");
	this.shape_3.setTransform(30.575,62.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6A7771").s().p("AjdHRQgQgQAAgXQAAgLAEgJQADgHAEgFIBCBSQgKAFgMAAQgXAAgQgQgAjPF5QALgGAOAAQAWABAQAPQARAQAAAXQAAATgMAPgAh/FFICkmFIAUAIIikGEgAihE5ICkmFIAUAHIikGGgAA9iLIA2iEIgWg/IA1iRQA1AUAngKIiJFYg");
	this.shape_4.setTransform(26.125,73.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits13, new cjs.Rectangle(-1,-1,63.2,126.7), null);


(lib.monsterbits12 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1.5,1,1).p("Aj2g1IAACuQDrAqEDgiIAAhNIkHhdIg/gGAj2g1QgBgDAAgCQAAgkAZgZQAZgYAjAAQAjAAAZAYQAZAZAAAkQAAAFgBAGQgDAcgVATQgZAZgjAAQgjAAgZgZQgXgWgBgfg");
	this.shape.setTransform(24.75,14.4355);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("ADgBsIAAgRIgRAAIgegTIheAAIgTgcIg9AAIAABAQBwASBtgSgAiOhuQAHADAGAHQAHAGAEAIQAGALAAAOQAAAXgRAQQgQAQgXAAQgNAAgKgFQgJgEgHgHQgHgHgEgIQgFgLAAgNQAAgXAQgQQAQgQAXAAQAOAAAMAGgAjKA+IAAgPICMAAIAAAPIAAAWIiMAAIAAgWICMAAAjaglIBMhJAi/gLIBJhLAg+BUIAAAVIiMAAIAAgV");
	this.shape_1.setTransform(25.375,14.725);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A5B9B0").s().p("Ag7A8QgXgXgBggIgBgFQAAgiAZgZQAZgZAiAAQAjAAAZAZQAZAZAAAiIgBALQgDAcgVAVQgZAZgjAAQgiAAgZgZgAgWAyQAKAFAMAAQAXAAAQgQQARgQAAgXQAAgNgGgLgAgmgmQgQAQAAAWQAAAOAFALQAEAHAHAHQAHAHAJAEQgJgEgHgHQgHgHgEgHIBLhJQAHAEAGAGQAHAGAEAIQgEgIgHgGQgGgGgHgEQgMgGgOAAQgWAAgQAQg");
	this.shape_2.setTransform(8.475,8.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6A7771").s().p("Aj2BqIAAiuQABAfAXAXQAZAYAjAAQAjAAAZgYQAVgUADgcIA+AGIEHBdIAABNQh0APhvAAQiIAAiCgXgAAJBgQBwASBtgSIAAgRIgRAAIgegTIheAAIgTgcIg9AAgAjEAyIAAAWIAAAVICMAAIAAgVIAAgWIAAgPIiMAAgAi5gXIBJhLQAGALAAAOQAAAXgRAQQgQAQgXAAQgNAAgKgFgAjZhJQAAgXAQgQQAQgQAXAAQAOAAAMAGIhMBJQgFgLAAgNg");
	this.shape_3.setTransform(24.775,15.9355);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#4A4F4B").s().p("AgHAcIAAhAIA9AAIATAdIBdAAIAfASIARAAIAAARQg3AJg3AAQg4AAg3gJgAjVAZIAAgWIAAgUICNAAIiNAAIAAgPICNAAIAAAPIAAAUIiNAAICNAAIAAAWgAhIADg");
	this.shape_4.setTransform(26.4,22.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits12, new cjs.Rectangle(-1,-1,51.5,30.9), null);


(lib.monsterbits11 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ABHCrIgZiMIg3AaIg9jj");
	this.shape.setTransform(28.5,31.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("ABrkOIheCTIjVA8IBdh8IDWhTIBeGhIguBHIhuA1Ij1lO");
	this.shape_1.setTransform(20.1,27.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A4A4A4").s().p("AixiJIDVg7IA9DiIA4gZIAZCMIhuA1g");
	this.shape_2.setTransform(17.8,34.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BB1C15").s().p("ACCBpIg4AaIg9jjIjVA7IBeh8IDVhTIheCUIBeiUIBeGiIguBHgABrj0g");
	this.shape_3.setTransform(20.1,24.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits11, new cjs.Rectangle(-1,-1,42.2,56.3), null);


(lib.monsterbits10 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("Ag7irIA2jiIC/AUIgRDmACjhEIiOBsIhlh9IAVhWIBdB4ICHhgIgGBPIgjHSIk5gyIBpmx");
	this.shape.setTransform(18.575,39.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5606AD").s().p("Ah8gTIAVhVIBeB2ICGhgIgGBPIiNBsg");
	this.shape_1.setTransform(22.975,33.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#505050").s().p("Ai5FcIBpmxIBlB8ICOhsIgjHTgAg7iqIA2jjIC/AUIgRDlIiHBhg");
	this.shape_2.setTransform(18.575,39.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits10, new cjs.Rectangle(-1,-1,39.2,81.6), null);


(lib.monsterbits9 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AB8AcIgYhcIBShGIgomNIimD4IjOhGIgHAyIgaC1IgRBwIgPBoIBRCcIgtB0AknBeIgkD7IErCXIAHhCIAkgYICOheICzBUIAAAzIiRBVIAPg+AkYgKID+D1ICpiDACZE4IAlgaIgvi2IgThMIiWBmIjtj8AC7IUIjbgkAFMGMIiCBKIi/hA");
	this.shape.setTransform(33.2,53.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("ABFk5Ii+g1ADYh/IhSBEIhXjdIAWghABblaIgWAhAjXEaIBIAVIDpBA");
	this.shape_1.setTransform(21.6,59.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5A6B61").s().p("AAmBuIAOg+ICDhJIAAAyIiRBVgAi2BKIAIhDIAkgWICNheIC0BUIiDBJIi+g/IC+A/IgOA+gAA0Awg");
	this.shape_2.setTransform(48.15,95.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#5606AD").s().p("AjtFTIAkj6IBRCcIgsBzgAi5gQIARhvIDsD8ICXhnIATBMIiqCDgAiPk1IAHgyIDOBGIgWAhg");
	this.shape_3.setTransform(23.75,53.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#2F2F2F").s().p("AjBgjIAai1IC+A1IgWAhIBXDcIBShEIAYBcIiXBng");
	this.shape_4.setTransform(26.2,44.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AkEFrIBJAVIAshzIhRicIAPhqID9D2ICqiDIAvC3IgmAZIiNBeIglAYIjohAIDoBAIgHBCgAAtHAgAACjHIAWghIAXghIClj4IApGOIhSBFIhSBDg");
	this.shape_5.setTransform(26.1,51.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits9, new cjs.Rectangle(-1,-1,68.4,108.4), null);


(lib.monsterbits8 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AE2iTIhEAhIieBMIkPhlIhHEiIgQBBAg+jqIA+jsIACgFQgOgxhKgBQhBAEAKAfIioJwIAzARAg+jqIg/AwIg+AvAg+jqIA3grIE9CCIj3KhAgLEoIAPAzIA7CzIj6hHIhXjvgABUgmIhfFO");
	this.shape.setTransform(31.025,52.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AgHmGQgMAlgtgEQgFgBgEAAQgKgCgJgCQgtgMgMgkAgmmLQgHgdgpgBQgjACAFARQAHATAWAHQAIADAKAAQAYADAHgVgAhAllIhFD7AiWApICWAyIgSAsIifgxgAi6CZICRAwIgQAhIiSgqgAjbDtICeAuIgOAiIiegtgADqgiIhrEkIg4gYIhKDA");
	this.shape_1.setTransform(31.825,44.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5606AD").s().p("Ah0BdIAOgjICdAuIgOAigAhWANIARgmICQAvIgQAhgAg8hcIAbgtICWAyIgTAsg");
	this.shape_2.setTransform(20.15,62.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AhRG9IhXjvIEGBQIAQAyIA7C0gAAsnTQgKAAgIgDQgWgHgGgTQgFgRAigCQApABAHAdQgGATgUAAIgFgBg");
	this.shape_3.setTransform(20.425,53.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#252526").s().p("AANhQIAKAAIAAAAIAAAAQAkAAALgeIAAgBIAAgBIABAAIAAgBIAAABIgBAAIAAABIAAABQgLAegkAAIAAAAIAAAAIgKAAIgJgBIgRgEQgtgMgMgkQgKgfBBgFQBJABAOAyIgBAFIhADrIg9AwgAgmiCQAHAUAXAGQAIADAIABQAZADAHgVQgIgegngBQgkACAFARg");
	this.shape_4.setTransform(23.9583,16.95);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#010101").s().p("Ah+EwICopwQAMAkAtAMIASAEIAJABIhED7Ig9AuIhHEjg");
	this.shape_5.setTransform(12.65,35.625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#BB1C15").s().p("AgdEFIBglNIhgFNIkHhPIAQhBIBHkiIEQBlIkQhlIA/gvIA+gwIA4grIE9CCIhFAhIidBMICdhMIhqEkIg4gYIhKDAgAjyCeICdAtIAPgiIiegugAjUBOICSAqIAQghIiRgwgAi7gbICgAwIATgrIiYgyg");
	this.shape_6.setTransform(32.775,56.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A4A4A4").s().p("AiYCdIBLi/IA4AYIBpklIBFghIj2Khg");
	this.shape_7.setTransform(46.75,71.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits8, new cjs.Rectangle(-1,-1,64.1,107.2), null);


(lib.monsterbits7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AB5DxIBjCWIBlArIAZgIIAWAIIAtgfIAZAJIAjgqIAngwIgTgYIiFgaIhfhtIAYgcIA+BHIAjADIgIhKIhQhCIgmgDIglAeIgKgOAB5DxIozk5IhFlkIDMgFIEICPIEAF0IgIgLg");
	this.shape.setTransform(51.2,43.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AHEFYIhqghAGJF5IhTgkAmUmPIEZCMIDbEjIg/BNImgjrIhEjrgAktkvIC3CaIhWAAICmCHIkLiCIBKgkIh6hSgAFFGQIhAgi");
	this.shape_1.setTransform(53.225,45.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5606AD").s().p("AhsAOIBKgjIh6hRIAzgpIC3CZIhWAAIClCHg");
	this.shape_2.setTransform(33.575,30);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BB1C15").s().p("AjNASIhEjqIAvglIEZCLIDbEjIg/BNgACLCCIiliGIBVAAIi2iaIg0AqIB7BRIhKAjIEJCCg");
	this.shape_3.setTransform(35.4,31.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AkkAYIhFljIDMgFIEHCPIEAF0IgHgLIhUCpgAkZjvIBEDrIGgDsIA/hOIjckiIkYiMg");
	this.shape_4.setTransform(36.225,33.725);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#2F2F2F").s().p("AhgCNIhjiVIBVipIAHAKIAKAPIAmgfIAmADIBPBCIAHBKIgigDIg+hHIgYAcIBeBsICGAaIATAYIgoAwIhqghIBqAhIgiAqIgZgJIhTgkIBTAkIgtAfIgXgIIhAgiIBAAiIgZAIgAAdCwgABhCZg");
	this.shape_5.setTransform(82.85,68.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits7, new cjs.Rectangle(-1,-1,104.4,88.8), null);


(lib.monsterbits6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AIksOIjTh8IBTgmAGLscIBmA/IhXCNAIksPIAAiwAFvoLIArhFAEkiRIAwiLIAhAAIAlk0AFvoLIgfDMIgfAAIgkCkIAXAKIBWAnAjOioIgrAKIBWBUIAfgtIBFBwIAVgOIhViPIgrAsgAkvkRIjNhhAojkzICtBXAFvoLIihEEImcBfAC+h7IBZAgIg7BOIBIgJIitC8IBFiNIhHAAIAAAAgAigA4IBhg/AgqIfIBRkzIAWADICYhEAgVCrImeg2ICngiIkDhNAoZgmIFFBxIgxAmICrAAAgqIfIDkiGAjFHgICbA/IAAGhAgqgVID4iiIA/AcAj5ieIiGAf");
	this.shape.setTransform(58.675,114.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2,1,1).p("AJftBIBDAxIkYDjIAQhTIAzgyIAAAAgAHNtiIAAhCIgvhwIgdAWIArBnIAAAtAFNtUIA+geIAhAIIAhAIICSAhAC2sNIBEggIAAimIBBhIIAbAAIgtBSIAABbIAkAaIBfBFIAAhbAC2sNIB+BOIqIHlAqhiXICLBQIBJg4IBHg2IAyglAqhiXIAng/IAng/IAhg1IDeBwAoylKIClkMIJDi3AoWhHIBAAlIDfC2IBGA6IBFA6IBTBEAm2ELIiNgWIgjiSIgKguIgxjMAgvFIImHg9AGKotIhnIfIg6DlIhrAwIgbDvIDAEsIiqD6Ij6AAImdh0IEClrIiaky");
	this.shape_1.setTransform(67.375,105.225);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("Aj2EUIEBlqIiZkyIGFA+IhSEzIiag/ICaA/IAAGfg");
	this.shape_2.setTransform(37.825,171.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#2F2F2F").s().p("AjRETIAAmgIDkiFIDAErIiqD6g");
	this.shape_3.setTransform(75.4,182.925);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#393939").s().p("Agth4IAWAEICXhFIgaDuIjlCFg");
	this.shape_4.setTransform(67.15,150.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000202").s().p("AiBCQIhFg6IhGg6IBhg+IAVgOID4ijIA/AdIAXAKIBWAmIg6DlIhsAwIiXBFgAAJgCIAAABIBHAAIhFCMICti8IhIAJIA7hOIhZggg");
	this.shape_5.setTransform(69.5,117.225);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#5A6B61").s().p("AEuDvImGg+IiNgWIgjiSIEDBNIinAiIGdA2IBTBEgAABBzIAxgmIlEhxIgxjNICLBQIBAAlIDeC3IBGA5g");
	this.shape_6.setTransform(32.375,114.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#5606AD").s().p("AlzFIICngiIkDhNIgKgtIFFByIgxAmICrAAIBEA6gAD8DsIhHAAIAAAAIBJiVIBZAgIg7BOIBIgJIitC9gAhEBbIgfAtIhWhUIArgKIAkAwIArgsIBUCPIgVAOgAFNA3IAkijIAfAAIAfjMIArhFIglE0IghAAIgwCKg");
	this.shape_7.setTransform(52.275,93.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#BB1C15").s().p("Am3DTICGgfIBVBUIAggtIBEBwIhhBAgAi3CuIgsAsIgkgwIGchfICikDIggDLIgeAAIglCkIg+gcIj4CigADsDBIAviLIAiAAIAkkzIBXiNIgQBTIhnIfg");
	this.shape_8.setTransform(64.325,80.575);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#252526").s().p("ApsEiIAng/IDNBhIhHA1gAokCvIClkLIJDi3IB+BNIh+hNIBEghIDTB8IgzAxIhmg/IqIHlgAHblpICSAiIiSCOgAFblaIA+geIAhAHIAABcg");
	this.shape_9.setTransform(65.975,54.675);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#050505").s().p("AhoA5IBTgmIBdBFIAAhbIAhAHIghgHIAAgtIgrhmIAegWIAuBvIAABBIAACwIAAABgAhohsIBBhIIAbAAIgtBSIAABbIAkAaIhTAmg");
	this.shape_10.setTransform(102.95,18.075);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A4A4A4").s().p("AoWFqIBJg4IBHg1IAyglIKInlIBmA/IhXCNIgrBEIihEEImcBfIgrAKIiGAfgAoWFqIiLhQIAng/ICtBXIhJA4gApTCcIAhg0IDeBwIgyAlgAGajOIAzgxIAAgBICSiOIBDAwIkYDjg");
	this.shape_11.setTransform(67.375,61.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits6, new cjs.Rectangle(-1,-1,136.8,212.5), null);


(lib.monsterbits5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ACvhzIiNAAIgTAmIgwBiIDTAoIAAg9IijhNAEthWIg2hJIAABiIAjA1IAThOIAcAlIAPBKIAgCZIAmh/IgviMIkWjzIi8gWIhqB8IggAiIhvC5IhBCxIElC9IEYgrABZlMIB9CAIgnBZAghAVIgTAmIAgAlIC0DYAF4CyIgYAuIgMAYIAaA1IgWAmIglgRIgSgqIhhAZIggAHAEhCpIAgAZIATA2AEhCpIgTAlIATBKAEhCpIhykc");
	this.shape.setTransform(41.35,35.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AC+jQIAhAtAgOkIIBfAVAgOkIIAABaACYh3IimiRIgogkAFBAVIgvAVIA2CyAi4jUIgtgWAhtiwIhLgkAhtiwIhlDfIC5DMIkuiiICPktAAKh3Ih3g5AgsBcICQAcIBEC1");
	this.shape_1.setTransform(43.75,35.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#101010").s().p("AgKBEIgRgqIgUhJIATglIAfAZIATA2IAaA0IgWAmg");
	this.shape_2.setTransform(73.125,60.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4A0298").s().p("AjFhIICQAcIBEC0IgfAHgAB5h6IAugVIAfCYIgXAug");
	this.shape_3.setTransform(59.075,52.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F5081A").s().p("AimBGIAxhhIChBMIAAA+gABxgMIAAhiIA2BKIgTBNg");
	this.shape_4.setTransform(54.725,30.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#646464").s().p("Al+BoIBBixIBvi5IAggiIAtAWIiPEtIEtCiIi4jLIBljgIB3A5IgTAmIATgmICNAAIAmhZIAhAtIAABiIAjA1IAUhOIAbAlIAQBLIguAVIA2CxIgMAYIgTg2IghgZIhxkcIBxEcIgSAlIATBKIhhAZIhFi1IiQgcIgfgkIATgmIgTAmIAfAkIC1DYIkYArgAgCgoIDSAoIAAg+IiihNgAE/Brg");
	this.shape_5.setTransform(38.275,41.675);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#2E2E2E").s().p("AlmCPICPktIBMAkIhmDfIC5DMgAEiBLIgQhLIgcgkIg2hKIghgtIh8h/IB8B/IgmBaIiliRIBeAVIhegVIClCRIiMAAIh4g5IhMgkIgsgWIBph8IC9AWIEVDzIAvCMIgmB/gAgsh4IAAhaIgpgkIApAkg");
	this.shape_6.setTransform(46.825,30.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterbits5, new cjs.Rectangle(-1,-1,84.7,73), null);


(lib.mn9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sky
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#93C1E9").s().p("EhJlApaMAAAhSzMCTLAAAMAAABSzg");
	this.shape.setTransform(471,265);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mn9, new cjs.Rectangle(0,0,942,530), null);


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
	this.shape.setTransform(7.9999,7.9999,0.7601,0.7601);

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


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol7();
	this.instance.setTransform(492.9,188.8,1,1,0,0,0,492.9,188.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0.1,0,983.1999999999999,428.1), null);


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

	// Layer_3
	this.instance = new lib.Symbol8();
	this.instance.setTransform(782.55,211.45,0.491,0.491,0,0,0,14.3,3.1);

	this.instance_1 = new lib.Symbol8();
	this.instance_1.setTransform(496.3,267.25,0.7283,0.7283,0,0,0,14.1,3);

	this.instance_2 = new lib.Symbol8();
	this.instance_2.setTransform(168.15,378.1,1,1,0,0,0,14.1,3);

	this.instance_3 = new lib.Symbol8();
	this.instance_3.setTransform(573,376.35,1,1,0,0,0,14.1,3);

	this.instance_4 = new lib.Symbol8();
	this.instance_4.setTransform(760.05,378.1,1,1,0,0,0,14.1,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_11
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#701908").s().p("AjuAyIAAhjIHeAAIAABjg");
	this.shape.setTransform(683.9442,71.6147,0.5046,0.4772);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_1.setTransform(683.9223,139.4926,0.5045,0.4771);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_2.setTransform(698.8817,139.4926,0.5045,0.4771);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_3.setTransform(668.9629,139.4926,0.5045,0.4771);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_4.setTransform(683.9223,132.9676,0.5045,0.4771);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_5.setTransform(698.8817,132.9676,0.5045,0.4771);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_6.setTransform(668.9629,132.9676,0.5045,0.4771);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_7.setTransform(683.9223,126.4547,0.5045,0.4771);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_8.setTransform(698.8817,126.4547,0.5045,0.4771);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_9.setTransform(668.9629,126.4547,0.5045,0.4771);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_10.setTransform(683.9223,119.9297,0.5045,0.4771);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_11.setTransform(698.8817,119.9297,0.5045,0.4771);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_12.setTransform(668.9629,119.9297,0.5045,0.4771);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_13.setTransform(683.9223,113.4048,0.5045,0.4771);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_14.setTransform(698.8817,113.4048,0.5045,0.4771);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_15.setTransform(668.9629,113.4048,0.5045,0.4771);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_16.setTransform(683.9223,106.8918,0.5045,0.4771);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_17.setTransform(698.8817,106.8918,0.5045,0.4771);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_18.setTransform(668.9629,106.8918,0.5045,0.4771);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_19.setTransform(683.9223,100.3669,0.5045,0.4771);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_20.setTransform(698.8817,100.3669,0.5045,0.4771);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_21.setTransform(668.9629,100.3669,0.5045,0.4771);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_22.setTransform(683.9223,93.842,0.5045,0.4771);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_23.setTransform(698.8817,93.842,0.5045,0.4771);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_24.setTransform(668.9629,93.842,0.5045,0.4771);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_25.setTransform(683.9223,87.329,0.5045,0.4771);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_26.setTransform(698.8817,87.329,0.5045,0.4771);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_27.setTransform(668.9629,87.329,0.5045,0.4771);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#E3FFF8").s().p("AiCApIAAhRIEGAAIAABRg");
	this.shape_28.setTransform(683.9223,80.8041,0.5045,0.4771);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_29.setTransform(698.8817,80.8041,0.5045,0.4771);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#E3FFF8").s().p("AgoApIAAhRIBRAAIAABRg");
	this.shape_30.setTransform(668.9629,80.8041,0.5045,0.4771);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FBCB5F").s().p("AjMLiIAA3DIGZAAIAAXDg");
	this.shape_31.setTransform(683.9442,107.9537,0.5046,0.4772);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#701908").s().p("AmoAyIAAhjINRAAIAABjg");
	this.shape_32.setTransform(683.9442,75.1221,0.5046,0.4772);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#A53214").s().p("AmIK/IAA19IMRAAIAAV9g");
	this.shape_33.setTransform(683.9442,109.6001,0.5046,0.4772);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_13
	this.instance_5 = new lib.Symbol6copy();
	this.instance_5.setTransform(597.7,287.3,0.7135,0.7135,0,0,0,24.6,19.4);

	this.instance_6 = new lib.Symbol6copy();
	this.instance_6.setTransform(584.2,321.45,0.7443,0.7443,0,0,0,24.4,19.4);

	this.instance_7 = new lib.Symbol6copy();
	this.instance_7.setTransform(569.65,359.7,0.8534,0.8534,0,0,0,24.4,19.3);

	this.instance_8 = new lib.Symbol6();
	this.instance_8.setTransform(553,402.8,0.83,0.83,0,0,0,24.4,19.2);

	this.instance_9 = new lib.Symbol6();
	this.instance_9.setTransform(535.9,445.45,0.8912,0.8912,0,0,0,24.4,19.1);

	this.instance_10 = new lib.Symbol6();
	this.instance_10.setTransform(519.85,491.95,1,1,0,0,0,24.4,19.1);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#D8D8D8").s().p("AmbD4IgCgCIAAgBIABgCIAzgfIACAAIACABIAAACIgBABIgzAfIgCABIAAAAgAiFD1IgBgCIABgCIAtgoIACAAIACAAIAAACIAAACIgtAoIgCABIgCgBgAgxD0IgBgBIAAgCIABgBIBDggIACAAIABACIAPAfIAAACIgBABIgBABIhSAAIAAAAIgBgBgAgkDwIBCAAIgMgagAk1C6IgCgCIAAgBIABgCIAzgfIACAAIACABIAAACIgBABIgzAfIgCABIAAAAgAgrClIgBgCIABgCIAsgoIACAAIACAAIAAACIAAACIgsAoIgCABIgCgBgAjPB8IgCgCIAAgBIABgCIAzgfIACAAIACABIAAACIgBABIgzAfIgCABIAAAAgAAuBVIgBgCIABgCIAtgoIACAAIACAAIAAACIAAACIgtAoIgCABIgCgBgAhpA+IgCgCIAAgBIABgCIA0gfIABAAIACABIAAACIgBABIgzAfIgCABIAAAAgACIAFIgBgCIABgCIAsgnIACAAIACAAIAAACIAAACIgsAnIgCABIgCgBgAgDAAIgBgBIgBgBIACgCIAygfIABAAIACABIAAACIgBABIgyAfIgBAAIgBAAgABjg9IgBgCIgBgBIACgCIA0gfIABAAIACABIAAACIgBABIg0AfIgBABIgBAAgADghKIgBgCIABgCIAsgoIACAAIACAAIAAACIAAACIgsAoIgCABIgCgBgADLh7IgBgCIgBgBIACgCIAzgfIABAAIACABIAAACIgBABIgzAfIgBABIgBAAgAE4iaIgBgCIABgCIAtgoIACAAIACAAIAAACIAAACIgtAoIgCABIgCgBgAEyi5IgBgCIgBgBIACgCIAqgZIABAAIACABIAAACIgBABIgqAZIgBABIgBAAgAGRjrIgBgCIABgBIAJgIIACgBIACABIAAACIAAABIgJAIIgCABIgCgBg");
	this.shape_34.setTransform(643.4204,129.6295);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#989898").s().p("AhyAoIAigQIBGAAIAughIhAAAIB3gfIAYAfIgxAAIhDAxg");
	this.shape_35.setTransform(575.65,162.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_35},{t:this.shape_34},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Layer_12
	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#D8D8D8").s().p("EhJlAbUIgCAAIgBgCIABgCIACgBMCTLAAAIACABIAAACIAAACIgCAAgEhJlAaeIgCAAIgBgCIABgCIACgBMCTLAAAIACABIAAACIAAACIgCAAgEBIqASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBGyASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBE6ASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEBDCASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBBKASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA/SASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA9aASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA7iASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA5qASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA3yASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA16ASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA0CASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAyKASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAwSASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAuaASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAsiASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAqqASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAoyASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAm6ASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAlCASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAjKASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAhSASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAfaSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAdiSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAbqSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAZySjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAX6SjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAWCSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAUKSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgASSSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAQaSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAOiSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAMqSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAKySjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAI6SjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAHCSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAFKSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgADSSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgABaSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAgdSjIgCAAIgBgCIABgCIACgBIA7AAIACABIAAACIAAACIgCAAgAiVSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAkNSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAmFSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAn9SjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAp1SjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgArtSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAtlSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAvdSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAxVSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAzNSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA1FSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA29SjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA41SjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA6tSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA8lSjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA+dSjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEggVASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgiNASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgkFASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgl9ASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgn1ASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgptASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgrlASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgtdASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgvVASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgxNASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgzFASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg09ASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg21ASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg4tASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg6lASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg8dASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg+VASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhANASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhCFASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhD9ASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhF1ASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhHtASjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhJlASjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBIqAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBGyAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBE6AL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEBDCAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBBKAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA/SAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA9aAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA7iAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA5qAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA3yAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA16AL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA0CAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAyKAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAwSAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAuaAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAsiAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAqqAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAoyAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAm6AL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAlCAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAjKAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAhSAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAfaL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAdiL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAbqL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAZyL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAX6L2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAWCL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAUKL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgASSL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAQaL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAOiL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAMqL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAKyL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAI6L2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAHCL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAFKL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgADSL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgABaL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAgdL2IgCAAIgBgCIABgCIACgBIA7AAIACABIAAACIAAACIgCAAgAiVL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAkNL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAmFL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAn9L2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAp1L2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgArtL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAtlL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAvdL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAxVL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAzNL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA1FL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA29L2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA41L2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA6tL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA8lL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA+dL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEggVAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgiNAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgkFAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgl9AL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgn1AL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgptAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgrlAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgtdAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgvVAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgxNAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgzFAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg09AL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg21AL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg4tAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg6lAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg8dAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg+VAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhANAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhCFAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhD9AL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhF1AL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhHtAL2IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhJlAL2IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhJlAFJIgCgBIgBgBIABgCIACgBMCTLAAAIACABIAAACIAAABIgCABgEhJlAEuIgCgBIgBgBIABgCIACgBMCTLAAAIACABIAAACIAAABIgCABgEBIqgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBGygBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBE6gBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEBDCgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBBKgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA/SgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA9agBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA7igBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA5qgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA3ygBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA16gBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA0CgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAyKgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAwSgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAuagBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAsigBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAqqgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAoygBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAm6gBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAlCgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAjKgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAhSgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAfahjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAdihjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAbqhjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAZyhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAX6hjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAWChjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAUKhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgASShjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAQahjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAOihjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAMqhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAKyhjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAI6hjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAHChjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAFKhjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgADShjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgABahjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAgdhjIgCAAIgBgCIABgCIACgBIA7AAIACABIAAACIAAACIgCAAgAiVhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAkNhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAmFhjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAn9hjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAp1hjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgArthjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAtlhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAvdhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAxVhjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAzNhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA1FhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA29hjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA41hjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA6thjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA8lhjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA+dhjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEggVgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgiNgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgkFgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgl9gBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgn1gBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgptgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgrlgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgtdgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgvVgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgxNgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgzFgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg09gBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg21gBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg4tgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg6lgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg8dgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg+VgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhANgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhCFgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhD9gBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhF1gBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhHtgBjIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhJlgBjIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBIqgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBGygG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBE6gG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEBDCgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBBKgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA/SgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA9agG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA7igG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA5qgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA3ygG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA16gG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA0CgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAyKgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAwSgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAuagG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAsigG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAqqgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAoygG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAm6gG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAlCgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAjKgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAhSgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAfam1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAdim1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAbqm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAZym1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAX6m1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAWCm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAUKm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgASSm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAQam1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAOim1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAMqm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAKym1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAI6m1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAHCm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAFKm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgADSm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgABam1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAgdm1IgCAAIgBgCIABgCIACgBIA7AAIACABIAAACIAAACIgCAAgAiVm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAkNm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAmFm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAn9m1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAp1m1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgArtm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAtlm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAvdm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAxVm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAzNm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA1Fm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA29m1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA41m1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA6tm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA8lm1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA+dm1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEggVgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgiNgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgkFgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgl9gG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgn1gG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgptgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgrlgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgtdgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgvVgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgxNgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgzFgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg09gG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg21gG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg4tgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg6lgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg8dgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg+VgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhANgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhCFgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhD9gG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhF1gG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhHtgG1IgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhJlgG1IgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhJlgMUIgCgBIgBgBIABgCIACgBMCTLAAAIACABIAAACIAAABIgCABgEhJlgMmIgCAAIgBgCIABgCIACgBMCTLAAAIACABIAAACIAAACIgCAAgEBIqgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBGygRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBE6gRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEBDCgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEBBKgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA/SgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA9agRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA7igRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA5qgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEA3ygRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA16gRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEA0CgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAyKgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAwSgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAuagRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAsigRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAqqgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAoygRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAm6gRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAlCgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEAjKgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEAhSgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAfaxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAdixZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAbqxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAZyxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAX6xZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAWCxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAUKxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgASSxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAQaxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAOixZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAMqxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAKyxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAI6xZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAHCxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAFKxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgADSxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgABaxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAgdxZIgCAAIgBgCIABgCIACgBIA7AAIACABIAAACIAAACIgCAAgAiVxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAkNxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAmFxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAn9xZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAp1xZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgArtxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAtlxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgAvdxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgAxVxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgAzNxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA1FxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA29xZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA41xZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgA6txZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgA8lxZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgA+dxZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEggVgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgiNgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgkFgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgl9gRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgn1gRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgptgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgrlgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgtdgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgvVgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEgxNgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEgzFgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg09gRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg21gRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg4tgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg6lgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEg8dgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEg+VgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhANgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhCFgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhD9gRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhF1gRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhHtgRZIgCAAIAAgCIAAgCIACgBIA8AAIACABIABACIgBACIgCAAgEhJlgRZIgCAAIgBgCIABgCIACgBIA8AAIACABIAAACIAAACIgCAAgEhJlgVRIgCgBIgBgBIABgCIACgBMCTLAAAIACABIAAACIAAABIgCABgEBIqgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEBGygYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEBE6gYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEBDCgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEBBKgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEA/SgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEA9agYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEA7igYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEA5qgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEA3ygYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEA16gYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEA0CgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEAyKgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEAwSgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEAuagYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEAsigYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEAqqgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEAoygYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEAm6gYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEAlCgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEAjKgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEAhSgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAfa4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAdi4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAbq4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAZy4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAX64YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAWC4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAUK4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgASS4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAQa4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAOi4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAMq4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAKy4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAI64YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAHC4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAFK4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgADS4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgABa4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAgd4YIgCgBIgBgBIABgCIACgBIA7AAIACABIAAACIAAABIgCABgAiV4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAkN4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAmF4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAn94YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAp14YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgArt4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAtl4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgAvd4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgAxV4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgAzN4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgA1F4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgA294YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgA414YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgA6t4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgA8l4YIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgA+d4YIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEggVgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEgiNgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEgkFgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEgl9gYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEgn1gYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEgptgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEgrlgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEgtdgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEgvVgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEgxNgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEgzFgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEg09gYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEg21gYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEg4tgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEg6lgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEg8dgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEg+VgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEhANgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEhCFgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEhD9gYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEhF1gYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIAAACIAAABIgCABgEhHtgYYIgCgBIAAgBIAAgCIACgBIA8AAIACABIABACIgBABIgCABgEhJlgYYIgCgBIgBgBIABgCIACgBIA8AAIACABIAAACIAAABIgCABgEBIqgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEBGygbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEBE6gbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEBDCgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEBBKgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEA/SgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEA9agbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEA7igbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEA5qgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEA3ygbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEA16gbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEA0CgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEAyKgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEAwSgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEAuagbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEAsigbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEAqqgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEAoygbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEAm6gbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEAlCgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEAjKgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEAhSgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAfa7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAdi7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAbq7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAZy7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAX67OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAWC7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAUK7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgASS7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAQa7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAOi7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAMq7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAKy7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAI67OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAHC7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAFK7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgADS7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgABa7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAgd7OIgCgBIgBgCIABgBIACgBIA7AAIACABIAAABIAAACIgCABgAiV7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAkN7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAmF7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAn97OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAp17OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgArt7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAtl7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgAvd7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgAxV7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgAzN7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgA1F7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgA297OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgA417OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgA6t7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgA8l7OIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgA+d7OIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEggVgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEgiNgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEgkFgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEgl9gbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEgn1gbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEgptgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEgrlgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEgtdgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEgvVgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEgxNgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEgzFgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEg09gbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEg21gbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEg4tgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEg6lgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEg8dgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEg+VgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEhANgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEhCFgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEhD9gbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABgEhF1gbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIAAABIAAACIgCABgEhHtgbOIgCgBIAAgCIAAgBIACgBIA8AAIACABIABABIgBACIgCABgEhJlgbOIgCgBIgBgCIABgBIACgBIA8AAIACABIAAABIAAACIgCABg");
	this.shape_36.setTransform(471,348.725);

	this.timeline.addTween(cjs.Tween.get(this.shape_36).wait(1));

	// Layer_7
	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f().s("#FFCC00").ss(0.5,1,1).p("EAgCgBNIkHFmMAtrAAAEAgWgBNIj9FXMAtNAAAEhJlAEKMBZNAAAIKskwEhJlAEZMBZVAAAIKkk/EAikgEYIoQDy");
	this.shape_37.setTransform(471,126.325);

	this.timeline.addTween(cjs.Tween.get(this.shape_37).wait(1));

	// Layer_2
	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_38.setTransform(815.3166,138.4873,0.5045,0.4772);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_39.setTransform(801.6686,138.4873,0.5045,0.4772);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_40.setTransform(788.0332,138.4873,0.5045,0.4772);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_41.setTransform(815.3166,128.3115,0.5045,0.4772);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_42.setTransform(801.6686,128.3115,0.5045,0.4772);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_43.setTransform(788.0332,128.3115,0.5045,0.4772);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_44.setTransform(815.3166,118.1358,0.5045,0.4772);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_45.setTransform(801.6686,118.1358,0.5045,0.4772);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_46.setTransform(788.0332,118.1358,0.5045,0.4772);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_47.setTransform(815.3166,107.9482,0.5045,0.4772);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_48.setTransform(801.6686,107.9482,0.5045,0.4772);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_49.setTransform(788.0332,107.9482,0.5045,0.4772);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_50.setTransform(815.3166,97.7725,0.5045,0.4772);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_51.setTransform(801.6686,97.7725,0.5045,0.4772);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#ADD8D7").s().p("Ah0BBIAAiBIDpAAIAACBg");
	this.shape_52.setTransform(788.0332,97.7725,0.5045,0.4772);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#701908").s().p("AmZBWIAAirIMzAAIAACrg");
	this.shape_53.setTransform(801.6686,138.4873,0.5045,0.4772);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#701908").s().p("AmZBVIAAiqIMzAAIAACqg");
	this.shape_54.setTransform(801.6686,128.3115,0.5045,0.4772);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#701908").s().p("AmZBWIAAirIMzAAIAACrg");
	this.shape_55.setTransform(801.6686,118.1358,0.5045,0.4772);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#701908").s().p("AmZBWIAAirIMzAAIAACrg");
	this.shape_56.setTransform(801.6686,107.9482,0.5045,0.4772);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#701908").s().p("AmZBWIAAiqIMzAAIAACqg");
	this.shape_57.setTransform(801.6686,97.7725,0.5045,0.4772);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#A53214").s().p("AnYJ1IAAzpIOxAAIAATpg");
	this.shape_58.setTransform(801.689,119.157,0.5046,0.4772);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#724A26").s().p("Aj3BKIAAiTIHuAAIAACTg");
	this.shape_59.setTransform(511.9058,141.5731,0.5045,0.4772);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#724A26").s().p("Aj3BKIAAiTIHuAAIAACTg");
	this.shape_60.setTransform(511.9058,130.6459,0.5045,0.4772);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#B9905C").s().p("Ak/EeIAAo7IJ+AAIAAI7g");
	this.shape_61.setTransform(511.9479,136.271,0.5046,0.4772);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#2B1D35").s().p("AlUBfIAAi9IKpAAIAAC9g");
	this.shape_62.setTransform(403.0119,138.7996,0.5045,0.4772);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#2B1D35").s().p("AlUBfIAAi9IKpAAIAAC9g");
	this.shape_63.setTransform(403.0119,124.6633,0.5045,0.4772);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#E24723").s().p("Am3FxIAAriINvAAIAALig");
	this.shape_64.setTransform(403.0164,131.9489,0.5046,0.4772);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_65.setTransform(22.2021,136.9942,0.5045,0.4772);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_66.setTransform(22.2021,132.0674,0.5045,0.4772);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_67.setTransform(22.2021,127.1287,0.5045,0.4772);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_68.setTransform(22.2021,122.19,0.5045,0.4772);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_69.setTransform(22.2021,117.2631,0.5045,0.4772);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_70.setTransform(22.2021,112.3363,0.5045,0.4772);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_71.setTransform(22.2021,107.3976,0.5045,0.4772);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_72.setTransform(22.2021,102.4589,0.5045,0.4772);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_73.setTransform(22.2021,97.5201,0.5045,0.4772);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_74.setTransform(22.2021,92.5933,0.5045,0.4772);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_75.setTransform(22.2021,87.6665,0.5045,0.4772);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_76.setTransform(22.2021,82.7278,0.5045,0.4772);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_77.setTransform(22.2021,77.789,0.5045,0.4772);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_78.setTransform(22.2021,72.8622,0.5045,0.4772);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_79.setTransform(22.2021,67.9354,0.5045,0.4772);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_80.setTransform(22.2021,62.9967,0.5045,0.4772);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_81.setTransform(22.2021,58.0579,0.5045,0.4772);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_82.setTransform(22.2021,53.1192,0.5045,0.4772);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_83.setTransform(22.2021,48.1924,0.5045,0.4772);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#869B96").s().p("AkaAcIAAg3II1AAIAAA3g");
	this.shape_84.setTransform(22.2021,43.2656,0.5045,0.4772);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#2B3835").s().p("AmFAvIAAhdIMLAAIAABdg");
	this.shape_85.setTransform(22.2039,35.9161,0.5046,0.4772);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#41514E").s().p("AlbSSMAAAgkkIK3AAMAAAAkkg");
	this.shape_86.setTransform(22.2039,93.23,0.5046,0.4772);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#ADD8D7").s().p("Ah1BNIAAiZIDrAAIAACZg");
	this.shape_87.setTransform(356.4778,140.6519,0.5045,0.4771);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#ADD8D7").s().p("Ah1BNIAAiZIDrAAIAACZg");
	this.shape_88.setTransform(339.5528,140.6519,0.5045,0.4771);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#ADD8D7").s().p("Ah1BNIAAiZIDrAAIAACZg");
	this.shape_89.setTransform(356.4778,129.1546,0.5045,0.4771);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#ADD8D7").s().p("Ah1BNIAAiZIDrAAIAACZg");
	this.shape_90.setTransform(339.5528,129.1546,0.5045,0.4771);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#553830").s().p("AlvEsIAApXILgAAIAAJXg");
	this.shape_91.setTransform(348.0369,135.3424,0.5046,0.4772);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#919153").s().p("AnaAWIAAgrIO1AAIAAArg");
	this.shape_92.setTransform(480.1628,76.9605,0.5047,0.4773);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_93.setTransform(490.192,135.9463,0.5046,0.4772);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_94.setTransform(470.0083,135.9463,0.5046,0.4772);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_95.setTransform(490.192,130.5299,0.5046,0.4772);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_96.setTransform(470.0083,130.5299,0.5046,0.4772);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#919153").s().p("AiKAXIAAguIEVAAIAAAug");
	this.shape_97.setTransform(490.192,125.1015,0.5046,0.4772);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#919153").s().p("AiKAXIAAguIEVAAIAAAug");
	this.shape_98.setTransform(470.0083,125.1015,0.5046,0.4772);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#919153").s().p("AiKAXIAAguIEVAAIAAAug");
	this.shape_99.setTransform(490.192,119.6851,0.5046,0.4772);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#919153").s().p("AiKAXIAAguIEVAAIAAAug");
	this.shape_100.setTransform(470.0083,119.6851,0.5046,0.4772);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#919153").s().p("AiKAXIAAguIEVAAIAAAug");
	this.shape_101.setTransform(490.192,114.2687,0.5046,0.4772);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#919153").s().p("AiKAXIAAguIEVAAIAAAug");
	this.shape_102.setTransform(470.0083,114.2687,0.5046,0.4772);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_103.setTransform(490.192,108.8522,0.5046,0.4772);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_104.setTransform(470.0083,108.8522,0.5046,0.4772);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_105.setTransform(490.192,103.4358,0.5046,0.4772);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_106.setTransform(470.0083,103.4358,0.5046,0.4772);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#919153").s().p("AiKAYIAAguIEVAAIAAAug");
	this.shape_107.setTransform(490.192,98.0194,0.5046,0.4772);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#919153").s().p("AiKAYIAAguIEVAAIAAAug");
	this.shape_108.setTransform(470.0083,98.0194,0.5046,0.4772);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_109.setTransform(490.192,92.591,0.5046,0.4772);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_110.setTransform(470.0083,92.591,0.5046,0.4772);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_111.setTransform(490.192,87.1746,0.5046,0.4772);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_112.setTransform(470.0083,87.1746,0.5046,0.4772);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_113.setTransform(490.192,81.7582,0.5046,0.4772);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#919153").s().p("AiKAXIAAgtIEVAAIAAAtg");
	this.shape_114.setTransform(470.0083,81.7582,0.5046,0.4772);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#C2C76B").s().p("AmnKYIAA0vINPAAIAAUvg");
	this.shape_115.setTransform(480.1628,109.0715,0.5047,0.4773);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#BBCE6B").s().p("Am4AlIAAhJINxAAIAABJg");
	this.shape_116.setTransform(447.4343,86.0503,0.5046,0.4772);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_117.setTransform(454.4865,117.0502,0.5044,0.477);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_118.setTransform(454.4865,113.8426,0.5044,0.477);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_119.setTransform(440.3139,117.0502,0.5044,0.477);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_120.setTransform(440.3139,113.8426,0.5044,0.477);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_121.setTransform(454.4865,107.0337,0.5044,0.477);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_122.setTransform(454.4865,103.8261,0.5044,0.477);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_123.setTransform(440.3139,107.0337,0.5044,0.477);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_124.setTransform(440.3139,103.8261,0.5044,0.477);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_125.setTransform(454.4865,97.0173,0.5044,0.477);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_126.setTransform(454.4865,93.8096,0.5044,0.477);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_127.setTransform(440.3139,97.0173,0.5044,0.477);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_128.setTransform(440.3139,93.8096,0.5044,0.477);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#701908").s().p("AllGBIAAsCILLAAIAAMCg");
	this.shape_129.setTransform(447.4469,105.6872,0.5046,0.4772);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#936F48").s().p("Ao+AsIAAhXIR9AAIAABXg");
	this.shape_130.setTransform(384.7225,62.6713,0.5046,0.4772);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#FBFFFF").s().p("AhtAXIAAguIDbAAIAAAug");
	this.shape_131.setTransform(400.6486,122.8675,0.5045,0.4771);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#FBFFFF").s().p("AhtAXIAAguIDbAAIAAAug");
	this.shape_132.setTransform(384.6821,122.8675,0.5045,0.4771);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#FBFFFF").s().p("AhtAXIAAguIDbAAIAAAug");
	this.shape_133.setTransform(368.7156,122.8675,0.5045,0.4771);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_134.setTransform(400.6486,117.4528,0.5045,0.4771);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_135.setTransform(384.6821,117.4528,0.5045,0.4771);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_136.setTransform(368.7156,117.4528,0.5045,0.4771);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_137.setTransform(400.6486,112.0381,0.5045,0.4771);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_138.setTransform(384.6821,112.0381,0.5045,0.4771);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_139.setTransform(368.7156,112.0381,0.5045,0.4771);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_140.setTransform(400.6486,106.6234,0.5045,0.4771);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_141.setTransform(384.6821,106.6234,0.5045,0.4771);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_142.setTransform(368.7156,106.6234,0.5045,0.4771);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_143.setTransform(400.6486,101.2087,0.5045,0.4771);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_144.setTransform(384.6821,101.2087,0.5045,0.4771);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#FBFFFF").s().p("AhtAYIAAguIDbAAIAAAug");
	this.shape_145.setTransform(368.7156,101.2087,0.5045,0.4771);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_146.setTransform(400.6486,95.782,0.5045,0.4771);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_147.setTransform(384.6821,95.782,0.5045,0.4771);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_148.setTransform(368.7156,95.782,0.5045,0.4771);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_149.setTransform(400.6486,90.3673,0.5045,0.4771);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_150.setTransform(384.6821,90.3673,0.5045,0.4771);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_151.setTransform(368.7156,90.3673,0.5045,0.4771);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_152.setTransform(400.6486,84.9526,0.5045,0.4771);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_153.setTransform(384.6821,84.9526,0.5045,0.4771);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_154.setTransform(368.7156,84.9526,0.5045,0.4771);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_155.setTransform(400.6486,79.5379,0.5045,0.4771);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_156.setTransform(384.6821,79.5379,0.5045,0.4771);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#FBFFFF").s().p("AhtAXIAAgtIDbAAIAAAtg");
	this.shape_157.setTransform(368.7156,79.5379,0.5045,0.4771);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#FBFFFF").s().p("AhtAYIAAgvIDbAAIAAAvg");
	this.shape_158.setTransform(400.6486,74.1113,0.5045,0.4771);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#FBFFFF").s().p("AhtAYIAAgvIDbAAIAAAvg");
	this.shape_159.setTransform(384.6821,74.1113,0.5045,0.4771);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#FBFFFF").s().p("AhtAYIAAgvIDbAAIAAAvg");
	this.shape_160.setTransform(368.7156,74.1113,0.5045,0.4771);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#FBFFFF").s().p("AhtAYIAAgvIDbAAIAAAvg");
	this.shape_161.setTransform(400.6486,68.6966,0.5045,0.4771);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#FBFFFF").s().p("AhtAYIAAgvIDbAAIAAAvg");
	this.shape_162.setTransform(384.6821,68.6966,0.5045,0.4771);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#FBFFFF").s().p("AhtAYIAAgvIDbAAIAAAvg");
	this.shape_163.setTransform(368.7156,68.6966,0.5045,0.4771);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#B9905C").s().p("AoAKYIAA0vIQCAAIAAUvg");
	this.shape_164.setTransform(384.7225,95.8261,0.5046,0.4772);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#52756E").s().p("AoWAiIAAhEIQtAAIAABEg");
	this.shape_165.setTransform(838.3666,48.1377,0.5046,0.4772);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_166.setTransform(858.5426,127.8996,0.5045,0.4771);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_167.setTransform(845.048,127.8996,0.5045,0.4771);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_168.setTransform(831.5534,127.8996,0.5045,0.4771);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_169.setTransform(818.0588,127.8996,0.5045,0.4771);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_170.setTransform(858.5426,121.3638,0.5045,0.4771);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_171.setTransform(845.048,121.3638,0.5045,0.4771);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_172.setTransform(831.5534,121.3638,0.5045,0.4771);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_173.setTransform(818.0588,121.3638,0.5045,0.4771);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_174.setTransform(858.5426,114.828,0.5045,0.4771);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_175.setTransform(845.048,114.828,0.5045,0.4771);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_176.setTransform(831.5534,114.828,0.5045,0.4771);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_177.setTransform(818.0588,114.828,0.5045,0.4771);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_178.setTransform(858.5426,108.2683,0.5045,0.4771);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_179.setTransform(845.048,108.2683,0.5045,0.4771);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_180.setTransform(831.5534,108.2683,0.5045,0.4771);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_181.setTransform(818.0588,108.2683,0.5045,0.4771);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_182.setTransform(858.5426,101.7325,0.5045,0.4771);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_183.setTransform(845.048,101.7325,0.5045,0.4771);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_184.setTransform(831.5534,101.7325,0.5045,0.4771);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_185.setTransform(818.0588,101.7325,0.5045,0.4771);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_186.setTransform(858.5426,95.1848,0.5045,0.4771);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_187.setTransform(845.048,95.1848,0.5045,0.4771);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_188.setTransform(831.5534,95.1848,0.5045,0.4771);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_189.setTransform(818.0588,95.1848,0.5045,0.4771);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_190.setTransform(858.5426,88.637,0.5045,0.4771);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_191.setTransform(845.048,88.637,0.5045,0.4771);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_192.setTransform(831.5534,88.637,0.5045,0.4771);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_193.setTransform(818.0588,88.637,0.5045,0.4771);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_194.setTransform(858.5426,82.1012,0.5045,0.4771);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_195.setTransform(845.048,82.1012,0.5045,0.4771);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_196.setTransform(831.5534,82.1012,0.5045,0.4771);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_197.setTransform(818.0588,82.1012,0.5045,0.4771);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_198.setTransform(858.5426,75.5535,0.5045,0.4771);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_199.setTransform(845.048,75.5535,0.5045,0.4771);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_200.setTransform(831.5534,75.5535,0.5045,0.4771);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_201.setTransform(818.0588,75.5535,0.5045,0.4771);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_202.setTransform(858.5426,69.0058,0.5045,0.4771);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_203.setTransform(845.048,69.0058,0.5045,0.4771);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_204.setTransform(831.5534,69.0058,0.5045,0.4771);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_205.setTransform(818.0588,69.0058,0.5045,0.4771);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_206.setTransform(858.5426,62.47,0.5045,0.4771);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_207.setTransform(845.048,62.47,0.5045,0.4771);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_208.setTransform(831.5534,62.47,0.5045,0.4771);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_209.setTransform(818.0588,62.47,0.5045,0.4771);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_210.setTransform(858.5426,55.9103,0.5045,0.4771);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_211.setTransform(845.048,55.9103,0.5045,0.4771);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#52756E").s().p("AhfAsIAAhXIC/AAIAABXg");
	this.shape_212.setTransform(831.5534,55.9103,0.5045,0.4771);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#52756E").s().p("AhgAsIAAhXIDBAAIAABXg");
	this.shape_213.setTransform(818.0588,55.9103,0.5045,0.4771);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#ECD2A1").s().p("ApDNuIAA7aISHAAIAAbag");
	this.shape_214.setTransform(838.3792,91.4214,0.5046,0.4772);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_215.setTransform(917.329,133.4977,0.5045,0.4771);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_216.setTransform(910.0772,133.4977,0.5045,0.4771);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_217.setTransform(902.8254,133.4977,0.5045,0.4771);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_218.setTransform(895.5863,133.4977,0.5045,0.4771);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_219.setTransform(917.329,125.7454,0.5045,0.4771);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_220.setTransform(910.0772,125.7454,0.5045,0.4771);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_221.setTransform(902.8254,125.7454,0.5045,0.4771);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_222.setTransform(895.5863,125.7454,0.5045,0.4771);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_223.setTransform(917.329,118.0169,0.5045,0.4771);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_224.setTransform(910.0772,118.0169,0.5045,0.4771);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_225.setTransform(902.8254,118.0169,0.5045,0.4771);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_226.setTransform(895.5863,118.0169,0.5045,0.4771);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_227.setTransform(917.329,110.2646,0.5045,0.4771);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_228.setTransform(910.0772,110.2646,0.5045,0.4771);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_229.setTransform(902.8254,110.2646,0.5045,0.4771);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_230.setTransform(895.5863,110.2646,0.5045,0.4771);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_231.setTransform(917.329,102.5361,0.5045,0.4771);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_232.setTransform(910.0772,102.5361,0.5045,0.4771);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_233.setTransform(902.8254,102.5361,0.5045,0.4771);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_234.setTransform(895.5863,102.5361,0.5045,0.4771);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_235.setTransform(917.329,94.7838,0.5045,0.4771);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_236.setTransform(910.0772,94.7838,0.5045,0.4771);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_237.setTransform(902.8254,94.7838,0.5045,0.4771);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_238.setTransform(895.5863,94.7838,0.5045,0.4771);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_239.setTransform(917.329,87.0554,0.5045,0.4771);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_240.setTransform(910.0772,87.0554,0.5045,0.4771);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_241.setTransform(902.8254,87.0554,0.5045,0.4771);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_242.setTransform(895.5863,87.0554,0.5045,0.4771);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_243.setTransform(917.329,79.315,0.5045,0.4771);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_244.setTransform(910.0772,79.315,0.5045,0.4771);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_245.setTransform(902.8254,79.315,0.5045,0.4771);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_246.setTransform(895.5863,79.315,0.5045,0.4771);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_247.setTransform(917.329,71.5746,0.5045,0.4771);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_248.setTransform(910.0772,71.5746,0.5045,0.4771);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_249.setTransform(902.8254,71.5746,0.5045,0.4771);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_250.setTransform(895.5863,71.5746,0.5045,0.4771);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_251.setTransform(917.329,63.8461,0.5045,0.4771);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_252.setTransform(910.0772,63.8461,0.5045,0.4771);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_253.setTransform(902.8254,63.8461,0.5045,0.4771);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_254.setTransform(895.5863,63.8461,0.5045,0.4771);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_255.setTransform(917.329,56.0938,0.5045,0.4771);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_256.setTransform(910.0772,56.0938,0.5045,0.4771);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_257.setTransform(902.8254,56.0938,0.5045,0.4771);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_258.setTransform(895.5863,56.0938,0.5045,0.4771);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_259.setTransform(917.329,48.3653,0.5045,0.4771);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_260.setTransform(910.0772,48.3653,0.5045,0.4771);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_261.setTransform(902.8254,48.3653,0.5045,0.4771);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#A53214").s().p("AgzA0IAAhnIBnAAIAABng");
	this.shape_262.setTransform(895.5863,48.3653,0.5045,0.4771);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#FBCB5F").s().p("Al5QOMAAAggbILzAAMAAAAgbg");
	this.shape_263.setTransform(906.4855,91.0126,0.5046,0.4772);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#701908").s().p("AiGAjIAAhEIENAAIAABEg");
	this.shape_264.setTransform(906.4855,36.4307,0.5046,0.4772);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#701908").s().p("AkeApIAAhRII9AAIAABRg");
	this.shape_265.setTransform(906.4855,40.0218,0.5046,0.4772);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#BBCE6B").s().p("Am4AlIAAhJINxAAIAABJg");
	this.shape_266.setTransform(122.7395,110.5032,0.5046,0.4772);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_267.setTransform(129.7978,141.0199,0.5044,0.4771);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_268.setTransform(129.7978,137.8118,0.5044,0.4771);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_269.setTransform(115.6235,141.0199,0.5044,0.4771);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_270.setTransform(115.6235,137.8118,0.5044,0.4771);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_271.setTransform(129.7978,131.0019,0.5044,0.4771);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_272.setTransform(129.7978,127.7937,0.5044,0.4771);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_273.setTransform(115.6235,131.0019,0.5044,0.4771);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_274.setTransform(115.6235,127.7937,0.5044,0.4771);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_275.setTransform(129.7978,120.9838,0.5044,0.4771);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_276.setTransform(129.7978,117.7756,0.5044,0.4771);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#BBCE6B").s().p("AhXAJIAAgRICvAAIAAARg");
	this.shape_277.setTransform(115.6235,120.9838,0.5044,0.4771);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#FBCB5F").s().p("Ag4BEIAAiHIBxAAIAACHg");
	this.shape_278.setTransform(115.6235,117.7756,0.5044,0.4771);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#701908").s().p("AllGBIAAsCILLAAIAAMCg");
	this.shape_279.setTransform(122.7521,130.1407,0.5046,0.4772);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#869B97").s().p("AlXAtIAAhZIKvAAIAABZg");
	this.shape_280.setTransform(321.3752,89.452,0.5046,0.4772);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#869B97").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_281.setTransform(326.7918,138.5097,0.5044,0.4771);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_282.setTransform(326.7918,134.6456,0.5044,0.4771);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#869B97").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_283.setTransform(315.7322,138.5097,0.5044,0.4771);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBXAAIAACjg");
	this.shape_284.setTransform(315.7449,134.6456,0.5044,0.4771);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#869B97").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_285.setTransform(326.7918,126.4403,0.5044,0.4771);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_286.setTransform(326.7918,122.5643,0.5044,0.4771);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#869B97").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_287.setTransform(315.7322,126.4403,0.5044,0.4771);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBXAAIAACjg");
	this.shape_288.setTransform(315.7449,122.5643,0.5044,0.4771);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#869B97").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_289.setTransform(326.7918,114.371,0.5044,0.4771);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_290.setTransform(326.7918,110.4949,0.5044,0.4771);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#869B97").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_291.setTransform(315.7322,114.371,0.5044,0.4771);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBXAAIAACjg");
	this.shape_292.setTransform(315.7449,110.4949,0.5044,0.4771);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#869B97").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_293.setTransform(326.7918,102.2777,0.5044,0.4771);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_294.setTransform(326.7918,98.4136,0.5044,0.4771);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#869B97").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_295.setTransform(315.7322,102.2777,0.5044,0.4771);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#D9F4F3").s().p("AgrBSIAAijIBXAAIAACjg");
	this.shape_296.setTransform(315.7449,98.4136,0.5044,0.4771);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#455E59").s().p("AkXJJIAAySIIuAAIAASSg");
	this.shape_297.setTransform(321.3752,118.8845,0.5046,0.4772);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#BC842A").s().p("AmGAmIAAhLIMOAAIAABLg");
	this.shape_298.setTransform(557.5974,56.2258,0.5046,0.4772);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#BC842A").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_299.setTransform(568.4936,129.5178,0.5044,0.4771);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#BCBB99").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_300.setTransform(568.4936,125.6418,0.5044,0.4771);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#BC842A").s().p("AhDALIAAgVICIAAIAAAVg");
	this.shape_301.setTransform(557.4467,129.5178,0.5044,0.4771);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#BCBB99").s().p("AgsBSIAAijIBYAAIAACjg");
	this.shape_302.setTransform(557.4467,125.6418,0.5044,0.4771);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#BC842A").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_303.setTransform(546.3872,129.5178,0.5044,0.4771);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#BCBB99").s().p("AgsBSIAAijIBZAAIAACjg");
	this.shape_304.setTransform(546.3872,125.6418,0.5044,0.4771);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#BC842A").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_305.setTransform(568.4936,117.4484,0.5044,0.4771);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#BCBB99").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_306.setTransform(568.4936,113.5724,0.5044,0.4771);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#BC842A").s().p("AhDALIAAgVICIAAIAAAVg");
	this.shape_307.setTransform(557.4467,117.4484,0.5044,0.4771);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#BCBB99").s().p("AgsBSIAAijIBYAAIAACjg");
	this.shape_308.setTransform(557.4467,113.5724,0.5044,0.4771);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#BC842A").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_309.setTransform(546.3872,117.4484,0.5044,0.4771);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#BCBB99").s().p("AgsBSIAAijIBZAAIAACjg");
	this.shape_310.setTransform(546.3872,113.5724,0.5044,0.4771);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#BC842A").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_311.setTransform(568.4936,105.3552,0.5044,0.4771);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#BCBB99").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_312.setTransform(568.4936,101.4911,0.5044,0.4771);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#BC842A").s().p("AhDALIAAgVICIAAIAAAVg");
	this.shape_313.setTransform(557.4467,105.3552,0.5044,0.4771);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f("#BCBB99").s().p("AgsBSIAAijIBYAAIAACjg");
	this.shape_314.setTransform(557.4467,101.4911,0.5044,0.4771);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#BC842A").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_315.setTransform(546.3872,105.3552,0.5044,0.4771);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#BCBB99").s().p("AgsBSIAAijIBZAAIAACjg");
	this.shape_316.setTransform(546.3872,101.4911,0.5044,0.4771);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#BC842A").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_317.setTransform(568.4936,93.2858,0.5044,0.4771);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#BCBB99").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_318.setTransform(568.4936,89.4098,0.5044,0.4771);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#BC842A").s().p("AhDALIAAgVICIAAIAAAVg");
	this.shape_319.setTransform(557.4467,93.2858,0.5044,0.4771);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#BCBB99").s().p("AgsBSIAAijIBYAAIAACjg");
	this.shape_320.setTransform(557.4467,89.4098,0.5044,0.4771);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#BC842A").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_321.setTransform(546.3872,93.2858,0.5044,0.4771);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#BCBB99").s().p("AgsBSIAAijIBZAAIAACjg");
	this.shape_322.setTransform(546.3872,89.4098,0.5044,0.4771);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#BC842A").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_323.setTransform(568.4936,81.2164,0.5044,0.4771);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#BCBB99").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_324.setTransform(568.4936,77.3404,0.5044,0.4771);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#BC842A").s().p("AhDALIAAgVICIAAIAAAVg");
	this.shape_325.setTransform(557.4467,81.2164,0.5044,0.4771);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f("#BCBB99").s().p("AgsBSIAAijIBYAAIAACjg");
	this.shape_326.setTransform(557.4467,77.3404,0.5044,0.4771);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#BC842A").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_327.setTransform(546.3872,81.2164,0.5044,0.4771);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f("#BCBB99").s().p("AgsBSIAAijIBZAAIAACjg");
	this.shape_328.setTransform(546.3872,77.3404,0.5044,0.4771);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f("#BC842A").s().p("AhEALIAAgVICIAAIAAAVg");
	this.shape_329.setTransform(568.4936,69.1232,0.5044,0.4771);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#BCBB99").s().p("AgrBSIAAijIBYAAIAACjg");
	this.shape_330.setTransform(568.4936,65.2591,0.5044,0.4771);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f("#BC842A").s().p("AhDALIAAgVICIAAIAAAVg");
	this.shape_331.setTransform(557.4467,69.1232,0.5044,0.4771);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#BCBB99").s().p("AgsBSIAAijIBYAAIAACjg");
	this.shape_332.setTransform(557.4467,65.2591,0.5044,0.4771);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f("#BC842A").s().p("AhEALIAAgVICJAAIAAAVg");
	this.shape_333.setTransform(546.3872,69.1232,0.5044,0.4771);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#BCBB99").s().p("AgsBSIAAijIBZAAIAACjg");
	this.shape_334.setTransform(546.3872,65.2591,0.5044,0.4771);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f("#BD5228").s().p("AlpN/IAA79ILTAAIAAb9g");
	this.shape_335.setTransform(557.5847,100.4878,0.5046,0.4772);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#724A26").s().p("Al7AjIAAhFIL3AAIAABFg");
	this.shape_336.setTransform(730.8063,11.6203,0.5046,0.4772);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_337.setTransform(743.9217,70.9593,0.5045,0.4772);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_338.setTransform(739.5322,70.9593,0.5045,0.4772);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_339.setTransform(735.1678,70.9593,0.5045,0.4772);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_340.setTransform(730.7783,70.9593,0.5045,0.4772);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_341.setTransform(726.414,70.9593,0.5045,0.4772);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_342.setTransform(722.0244,70.9593,0.5045,0.4772);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#724A26").s().p("AgTSBMAAAgkBIAnAAMAAAAkBg");
	this.shape_343.setTransform(717.6601,70.9593,0.5045,0.4772);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f("#B9905C").s().p("AlhUAMAAAgn/ILDAAMAAAAn/g");
	this.shape_344.setTransform(730.8063,73.1934,0.5046,0.4772);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_345.setTransform(612.256,116.6834,0.5046,0.4772);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_346.setTransform(593.0184,116.6834,0.5046,0.4772);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_347.setTransform(564.1683,116.6834,0.5046,0.4772);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_348.setTransform(544.9181,116.6834,0.5046,0.4772);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_349.setTransform(612.256,111.0283,0.5046,0.4772);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_350.setTransform(593.0184,111.0283,0.5046,0.4772);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_351.setTransform(564.1683,111.0283,0.5046,0.4772);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_352.setTransform(544.9181,111.0283,0.5046,0.4772);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_353.setTransform(612.256,105.3972,0.5046,0.4772);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_354.setTransform(593.0184,105.3972,0.5046,0.4772);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_355.setTransform(564.1683,105.3972,0.5046,0.4772);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_356.setTransform(544.9181,105.3972,0.5046,0.4772);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_357.setTransform(612.256,99.7421,0.5046,0.4772);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_358.setTransform(593.0184,99.7421,0.5046,0.4772);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_359.setTransform(564.1683,99.7421,0.5046,0.4772);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_360.setTransform(544.9181,99.7421,0.5046,0.4772);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_361.setTransform(612.256,94.0871,0.5046,0.4772);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_362.setTransform(593.0184,94.0871,0.5046,0.4772);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_363.setTransform(564.1683,94.0871,0.5046,0.4772);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_364.setTransform(544.9181,94.0871,0.5046,0.4772);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_365.setTransform(612.256,88.4559,0.5046,0.4772);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_366.setTransform(593.0184,88.4559,0.5046,0.4772);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_367.setTransform(564.1683,88.4559,0.5046,0.4772);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_368.setTransform(544.9181,88.4559,0.5046,0.4772);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_369.setTransform(612.256,82.8009,0.5046,0.4772);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_370.setTransform(593.0184,82.8009,0.5046,0.4772);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_371.setTransform(564.1683,82.8009,0.5046,0.4772);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_372.setTransform(544.9181,82.8009,0.5046,0.4772);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_373.setTransform(612.256,77.1458,0.5046,0.4772);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_374.setTransform(593.0184,77.1458,0.5046,0.4772);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_375.setTransform(564.1683,77.1458,0.5046,0.4772);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_376.setTransform(544.9181,77.1458,0.5046,0.4772);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_377.setTransform(612.256,71.5146,0.5046,0.4772);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_378.setTransform(593.0184,71.5146,0.5046,0.4772);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_379.setTransform(564.1683,71.5146,0.5046,0.4772);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_380.setTransform(544.9181,71.5146,0.5046,0.4772);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_381.setTransform(612.256,65.8596,0.5046,0.4772);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_382.setTransform(593.0184,65.8596,0.5046,0.4772);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_383.setTransform(564.1683,65.8596,0.5046,0.4772);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_384.setTransform(544.9181,65.8596,0.5046,0.4772);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_385.setTransform(612.256,60.2046,0.5046,0.4772);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_386.setTransform(593.0184,60.2046,0.5046,0.4772);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_387.setTransform(564.1683,60.2046,0.5046,0.4772);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_388.setTransform(544.9181,60.2046,0.5046,0.4772);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f("#85A889").s().p("AiJAmIAAhLIETAAIAABLg");
	this.shape_389.setTransform(612.256,54.5734,0.5046,0.4772);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_390.setTransform(593.0184,54.5734,0.5046,0.4772);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f("#85A889").s().p("AiJAmIAAhLIESAAIAABLg");
	this.shape_391.setTransform(564.1683,54.5734,0.5046,0.4772);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#85A889").s().p("AiIAmIAAhLIERAAIAABLg");
	this.shape_392.setTransform(544.9181,54.5734,0.5046,0.4772);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f("#5D724C").s().p("AvsL1IAA3pIfZAAIAAXpg");
	this.shape_393.setTransform(583.3933,85.3659,0.5046,0.4772);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_394.setTransform(265.8791,138.7995,0.5045,0.4772);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_395.setTransform(265.8791,134.4453,0.5045,0.4772);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_396.setTransform(265.8791,130.0911,0.5045,0.4772);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_397.setTransform(265.8791,125.7369,0.5045,0.4772);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_398.setTransform(265.8791,121.3827,0.5045,0.4772);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_399.setTransform(265.8791,117.0285,0.5045,0.4772);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_400.setTransform(265.8791,112.6743,0.5045,0.4772);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_401.setTransform(265.8791,108.3201,0.5045,0.4772);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_402.setTransform(265.8791,103.9778,0.5045,0.4772);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_403.setTransform(265.8791,99.6236,0.5045,0.4772);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_404.setTransform(265.8791,95.2694,0.5045,0.4772);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_405.setTransform(265.8791,90.9152,0.5045,0.4772);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_406.setTransform(265.8791,86.561,0.5045,0.4772);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_407.setTransform(265.8791,82.2068,0.5045,0.4772);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_408.setTransform(265.8791,77.8526,0.5045,0.4772);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_409.setTransform(265.8791,73.4984,0.5045,0.4772);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_410.setTransform(265.8791,69.1442,0.5045,0.4772);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_411.setTransform(265.8791,64.79,0.5045,0.4772);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_412.setTransform(265.8791,60.4358,0.5045,0.4772);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#679354").s().p("AkFAZIAAgxIILAAIAAAxg");
	this.shape_413.setTransform(265.8791,56.0816,0.5045,0.4772);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#17210D").s().p("AlnAqIAAhSILQAAIAABSg");
	this.shape_414.setTransform(265.8967,49.6276,0.5046,0.4772);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f("#374C25").s().p("AlBQJMAAAggRIKDAAMAAAAgRg");
	this.shape_415.setTransform(265.8967,100.2008,0.5046,0.4772);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#724A26").s().p("Al7AjIAAhFIL3AAIAABFg");
	this.shape_416.setTransform(71.9159,15.355,0.5046,0.4772);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_417.setTransform(85.0532,74.6818,0.5045,0.4772);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_418.setTransform(80.6637,74.6818,0.5045,0.4772);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_419.setTransform(76.2993,74.6818,0.5045,0.4772);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_420.setTransform(71.9098,74.6818,0.5045,0.4772);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_421.setTransform(67.5454,74.6818,0.5045,0.4772);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_422.setTransform(63.1559,74.6818,0.5045,0.4772);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f("#724A26").s().p("AgTSAMAAAgkAIAnAAMAAAAkAg");
	this.shape_423.setTransform(58.7915,74.6818,0.5045,0.4772);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#D38A42").s().p("AlhUAMAAAgn/ILDAAMAAAAn/g");
	this.shape_424.setTransform(71.9159,76.9282,0.5046,0.4772);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f("#724A26").s().p("Aj3BKIAAiTIHuAAIAACTg");
	this.shape_425.setTransform(241.3418,130.4651,0.5045,0.4771);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#724A26").s().p("Aj3BKIAAiTIHuAAIAACTg");
	this.shape_426.setTransform(241.3418,119.5385,0.5045,0.4771);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f("#B9905C").s().p("Ak/EeIAAo7IJ+AAIAAI7g");
	this.shape_427.setTransform(241.3699,125.3172,0.5046,0.4772);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_428.setTransform(243.8011,127.8102,0.5046,0.4772);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_429.setTransform(215.0646,127.8102,0.5046,0.4772);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_430.setTransform(171.9471,127.8102,0.5046,0.4772);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_431.setTransform(143.2105,127.8102,0.5046,0.4772);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_432.setTransform(243.8011,123.4437,0.5046,0.4772);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_433.setTransform(215.0646,123.4437,0.5046,0.4772);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_434.setTransform(171.9471,123.4437,0.5046,0.4772);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_435.setTransform(143.2105,123.4437,0.5046,0.4772);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_436.setTransform(243.8011,119.0771,0.5046,0.4772);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_437.setTransform(215.0646,119.0771,0.5046,0.4772);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_438.setTransform(171.9471,119.0771,0.5046,0.4772);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_439.setTransform(143.2105,119.0771,0.5046,0.4772);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_440.setTransform(243.8011,114.7225,0.5046,0.4772);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_441.setTransform(215.0646,114.7225,0.5046,0.4772);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_442.setTransform(171.9471,114.7225,0.5046,0.4772);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_443.setTransform(143.2105,114.7225,0.5046,0.4772);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_444.setTransform(243.8011,110.356,0.5046,0.4772);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_445.setTransform(215.0646,110.356,0.5046,0.4772);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_446.setTransform(171.9471,110.356,0.5046,0.4772);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_447.setTransform(143.2105,110.356,0.5046,0.4772);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_448.setTransform(243.8011,106.0013,0.5046,0.4772);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_449.setTransform(215.0646,106.0013,0.5046,0.4772);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_450.setTransform(171.9471,106.0013,0.5046,0.4772);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_451.setTransform(143.2105,106.0013,0.5046,0.4772);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_452.setTransform(243.8011,101.6348,0.5046,0.4772);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_453.setTransform(215.0646,101.6348,0.5046,0.4772);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_454.setTransform(171.9471,101.6348,0.5046,0.4772);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_455.setTransform(143.2105,101.6348,0.5046,0.4772);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_456.setTransform(243.8011,97.2682,0.5046,0.4772);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_457.setTransform(215.0646,97.2682,0.5046,0.4772);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_458.setTransform(171.9471,97.2682,0.5046,0.4772);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_459.setTransform(143.2105,97.2682,0.5046,0.4772);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_460.setTransform(243.8011,92.9017,0.5046,0.4772);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_461.setTransform(215.0646,92.9017,0.5046,0.4772);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_462.setTransform(171.9471,92.9017,0.5046,0.4772);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_463.setTransform(143.2105,92.9017,0.5046,0.4772);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_464.setTransform(243.8011,88.5351,0.5046,0.4772);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_465.setTransform(215.0646,88.5351,0.5046,0.4772);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_466.setTransform(171.9471,88.5351,0.5046,0.4772);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_467.setTransform(143.2105,88.5351,0.5046,0.4772);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_468.setTransform(243.8011,84.1686,0.5046,0.4772);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_469.setTransform(215.0646,84.1686,0.5046,0.4772);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_470.setTransform(171.9471,84.1686,0.5046,0.4772);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_471.setTransform(143.2105,84.1686,0.5046,0.4772);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_472.setTransform(243.8011,79.814,0.5046,0.4772);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f("#85A889").s().p("AjNAdIAAg5IGbAAIAAA5g");
	this.shape_473.setTransform(215.0646,79.814,0.5046,0.4772);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#85A889").s().p("AjMAdIAAg5IGZAAIAAA5g");
	this.shape_474.setTransform(171.9471,79.814,0.5046,0.4772);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f("#85A889").s().p("AjMAdIAAg5IGaAAIAAA5g");
	this.shape_475.setTransform(143.2105,79.814,0.5046,0.4772);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#5D724C").s().p("A3cJJIAAyRMAu5AAAIAASRg");
	this.shape_476.setTransform(200.6963,103.6272,0.5046,0.4772);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_476},{t:this.shape_475},{t:this.shape_474},{t:this.shape_473},{t:this.shape_472},{t:this.shape_471},{t:this.shape_470},{t:this.shape_469},{t:this.shape_468},{t:this.shape_467},{t:this.shape_466},{t:this.shape_465},{t:this.shape_464},{t:this.shape_463},{t:this.shape_462},{t:this.shape_461},{t:this.shape_460},{t:this.shape_459},{t:this.shape_458},{t:this.shape_457},{t:this.shape_456},{t:this.shape_455},{t:this.shape_454},{t:this.shape_453},{t:this.shape_452},{t:this.shape_451},{t:this.shape_450},{t:this.shape_449},{t:this.shape_448},{t:this.shape_447},{t:this.shape_446},{t:this.shape_445},{t:this.shape_444},{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440},{t:this.shape_439},{t:this.shape_438},{t:this.shape_437},{t:this.shape_436},{t:this.shape_435},{t:this.shape_434},{t:this.shape_433},{t:this.shape_432},{t:this.shape_431},{t:this.shape_430},{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421},{t:this.shape_420},{t:this.shape_419},{t:this.shape_418},{t:this.shape_417},{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372},{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313},{t:this.shape_312},{t:this.shape_311},{t:this.shape_310},{t:this.shape_309},{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302},{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38}]}).wait(1));

	// Layer_8
	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f("#82AACD").s().p("EArnAHeIAAgFIh7AAIAAAFMhzRAAAIAAkGIByAAIAAiuIEVAAIAAEKIB9AAIAAl7ID1AAIAAF7IBuAAIAAhUIDLAAIAAjwIEGAAIAACCIDDAAIAACuICcAAIAAk4IFoAAIAABbIDoAAIAAEcICpAAIAAhuIDgAAIAAi6ICdAAIAAhMIEOAAIAAEOIDHAAIAAjtIDPAAIAADhIDTAAIAABQICDAAIAAiUIETAAIAACDIClAAIAAjYIC2AAIAADYICtAAIAAlEIE0AAIAACSIC2AAIAAB3IBuAAIAAkGIBIAAIAAnHIC6AAIAALvICtAAIAAmhICmAAIAAGhIDOAAIAArOICxAAIAAJLIB/AAIAAn2IDUAAIAAHlICgAAIAAkbIEXAAIAAFbIDMAAIAApUIEoAAIAAJGID0AAIAAjOIDYAAIAAEjICEAAIAAjgICxAAIAAEkIByAAIAAmRIFbAAIAAGEICHAAIAAlaIDHAAIAAFaIDcAAIAAqSICHAAIAAMzg");
	this.shape_477.setTransform(471,60.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_477).wait(1));

	// Layer_9
	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#89B3D8").s().p("EhJlAHaIAAp6IDlAAIAAEmIB2AAIAApeIF6AAIAAJnIA/AAIAAlqIISAAIAAEZIB2AAIAAoUIC/AAIAAIcIC9AAIAAjgIFcAAIAAChIDVAAIAAjiIGGAAIAAh/IF1AAIAAG7IG+AAIAAisIG2AAIAAEeIBOAAIAAlNIEcAAIAAFNIDMAAIAAhyIDSAAIAAk0IDMAAIAAjTIFsAAIAAITIDmAAIAACPIDxAAIAAoTIGsAAIAAFzIC6AAIAACdIBIAAIAAoxIGOAAIAAFIIChAAIAAEfIELAAIAAA3IC/AAIAAnxIEpAAIAAitIGBAAIAAKNIBVAAIAAjCIE6AAIAAmHIFjAAIAAGlIChAAIAAkaIEYAAIAAJDg");
	this.shape_478.setTransform(471,60.9);

	this.timeline.addTween(cjs.Tween.get(this.shape_478).wait(1));

	// Layer_10
	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.lf(["#999999","#666666","#556F86","#644A2B"],[0,0.941,1,1],-1.1,164.2,-1.1,-211.9).s().p("EhJlAhcMAAAhC3MCTLAAAMAAABC3g");
	this.shape_479.setTransform(471,321.825);

	this.timeline.addTween(cjs.Tween.get(this.shape_479).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(-1,10,944,525.9), null);


(lib.sky = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// MergedLayer_1
	this.instance = new lib.Symbol2();
	this.instance.setTransform(1413,86.7,1,1,0,0,0,471,86.7);

	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(-0.2,10,1884.5,525.9), null);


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


(lib.showNumbers = function(mode,startPosition,loop,reversed) {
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
	this.center = new lib.Symbol46();
	this.center.name = "center";
	this.center.setTransform(18,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.center).wait(1));

	// Layer_2
	this.left = new lib.Symbol45();
	this.left.name = "left";
	this.left.setTransform(2,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.left).wait(1));

	// Layer_3
	this.instance = new lib.Symbol47();
	this.instance.setTransform(31,26.5,1,1,0,0,0,0,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.showNumbers, new cjs.Rectangle(-0.2,-0.2,81.2,64.8), null);


(lib.rtyui23 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.rtyui24();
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

}).prototype = getMCSymbolPrototype(lib.rtyui23, new cjs.Rectangle(0,27.5,472.3,98.9), null);


(lib.rtyui19 = function(mode,startPosition,loop,reversed) {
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
	this.cross = new lib.rtyui20();
	this.cross.name = "cross";
	this.cross.setTransform(235,3);

	this.timeline.addTween(cjs.Tween.get(this.cross).wait(1));

	// Layer_6
	this.tick = new lib.rtyui21();
	this.tick.name = "tick";
	this.tick.setTransform(235,5);

	this.timeline.addTween(cjs.Tween.get(this.tick).wait(1));

	// Layer_1
	this.tickLock = new lib.rtyui22();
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

}).prototype = getMCSymbolPrototype(lib.rtyui19, new cjs.Rectangle(0,-4.2,259.2,30.4), null);


(lib.rtyui18 = function(mode,startPosition,loop,reversed) {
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
	this.tickcross = new lib.rtyui19();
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

}).prototype = getMCSymbolPrototype(lib.rtyui18, new cjs.Rectangle(0,-1.7,268.1,48.6), null);


(lib.rtyui13 = function(mode,startPosition,loop,reversed) {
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
	this.btn = new lib.rtyui8();
	this.btn.name = "btn";
	this.btn.setTransform(15.45,-28.3,1,3.1773,0,0,0,0,0.4);
	new cjs.ButtonHelper(this.btn, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn).to({_off:true},1).wait(1));

	// Layer_2
	this.empty1000 = new lib.rtyui14();
	this.empty1000.name = "empty1000";
	this.empty1000.setTransform(12.1,-14.35);

	this.timeline.addTween(cjs.Tween.get(this.empty1000).to({_off:true},1).wait(1));

	// box
	this.instance = new lib.rtyui15();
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


(lib.rtyui6 = function(mode,startPosition,loop,reversed) {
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
	this.bubble = new lib.rtyui7();
	this.bubble.name = "bubble";
	this.bubble.setTransform(50,33.5,1,1,0,0,0,50,33.5);

	this.timeline.addTween(cjs.Tween.get(this.bubble).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rtyui6, new cjs.Rectangle(-2,-2,104,70.9), null);


(lib.rtyui4 = function(mode,startPosition,loop,reversed) {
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
	this.circle = new lib.rtyui5();
	this.circle.name = "circle";
	this.circle.setTransform(25.1,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.circle).wait(1));

	// Layer_3
	this.bigShow = new lib.rtyui6();
	this.bigShow.name = "bigShow";
	this.bigShow.setTransform(25,-36.85,1,1,0,0,0,50,33.5);
	this.bigShow.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.bigShow).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rtyui4, new cjs.Rectangle(-27,-72.3,104,122.3), null);


(lib.rtyui2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.rtyui3();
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

}).prototype = getMCSymbolPrototype(lib.rtyui2, new cjs.Rectangle(-6.7,1.2,396.4,37.5), null);


(lib.rtyui1 = function(mode,startPosition,loop,reversed) {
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
	this.premium1 = new lib.rtyui2();
	this.premium1.name = "premium1";
	this.premium1.setTransform(475.45,500.95,1,1,0,0,0,191.2,22.2);

	this.timeline.addTween(cjs.Tween.get(this.premium1).wait(3));

	// slider_point
	this.thumb = new lib.rtyui4();
	this.thumb.name = "thumb";
	this.thumb.setTransform(251.45,343.6);

	this.timeline.addTween(cjs.Tween.get(this.thumb).to({_off:true},1).wait(2));

	// tabButtons
	this.tab1 = new lib.rtyui8();
	this.tab1.name = "tab1";
	this.tab1.setTransform(480.75,303.35,0.8738,0.3825,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.tab1, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.tab0 = new lib.rtyui8();
	this.tab0.name = "tab0";
	this.tab0.setTransform(280.4,303.35,0.8929,0.3825,0,0,0,0.2,0);
	new cjs.ButtonHelper(this.tab0, 0, 1, 2, false, new lib.rtyui8(), 3);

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
	this.btn_new = new lib.rtyui8();
	this.btn_new.name = "btn_new";
	this.btn_new.setTransform(513.75,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_new, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.btn_update = new lib.rtyui8();
	this.btn_update.name = "btn_update";
	this.btn_update.setTransform(361.05,479.8,0.695,0.5103,0,0,0,0.1,-0.3);
	new cjs.ButtonHelper(this.btn_update, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.btn_delete = new lib.rtyui8();
	this.btn_delete.name = "btn_delete";
	this.btn_delete.setTransform(284.75,479.85,0.3473,0.5103,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.btn_delete, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_delete},{t:this.btn_update},{t:this.btn_new}]}).wait(3));

	// buttons
	this.btn_editList = new lib.rtyui8();
	this.btn_editList.name = "btn_editList";
	this.btn_editList.setTransform(254.05,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_editList, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.btn_done = new lib.rtyui8();
	this.btn_done.name = "btn_done";
	this.btn_done.setTransform(252,341.75,2.0214,0.6619,0,0,0,0.1,-0.2);
	new cjs.ButtonHelper(this.btn_done, 0, 1, 2, false, new lib.rtyui8(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_editList}]},1).to({state:[{t:this.btn_done}]},1).wait(1));

	// clear_list_button
	this.btn_clearList = new lib.rtyui8();
	this.btn_clearList.name = "btn_clearList";
	this.btn_clearList.setTransform(541.6,17.3,0.5714,0.394,0,0,0,0,-0.1);
	this.btn_clearList._off = true;
	new cjs.ButtonHelper(this.btn_clearList, 0, 1, 2, false, new lib.rtyui8(), 3);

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
	this.mc_delete = new lib.rtyui11();
	this.mc_delete.name = "mc_delete";
	this.mc_delete.setTransform(317,497.05,1,1,0,0,0,38.2,18.7);

	this.mc_save = new lib.rtyui10();
	this.mc_save.name = "mc_save";
	this.mc_save.setTransform(600.25,498.35,1,1,0,0,0,76.4,18.7);

	this.mc_update = new lib.rtyui9();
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
	this.instance = new lib.rtyui12();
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
	this.premiumOver = new lib.rtyui13();
	this.premiumOver.name = "premiumOver";
	this.premiumOver.setTransform(829.7,365.85,1,1,0,0,0,131.8,50.1);

	this.timeline.addTween(cjs.Tween.get(this.premiumOver).wait(3));

	// edit_list
	this.dragBarCover = new lib.rtyui16();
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
	this.premium0 = new lib.rtyui17();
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
	this.ownLogoPromo = new lib.rtyui18();
	this.ownLogoPromo.name = "ownLogoPromo";
	this.ownLogoPromo.setTransform(474.9,433.6,1,1,0,0,0,134,18.6);
	this.ownLogoPromo.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.ownLogoPromo).to({_off:true},2).wait(1));

	// tickcross
	this.tickcross = new lib.rtyui19();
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
	this.bg = new lib.rtyui23();
	this.bg.name = "bg";
	this.bg.setTransform(477.05,356.7,1,1,0,0,0,236.2,50);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(3));

	// bg
	this.listCover = new lib.rtyui25();
	this.listCover.name = "listCover";
	this.listCover.setTransform(470.6,264.8,1,1,0,0,0,475.6,270.8);
	this.listCover._off = true;
	new cjs.ButtonHelper(this.listCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.listCover).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-6,951.2,541.5);


(lib.previewSound = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symb143232();
	this.instance.setTransform(20,20,1,1,0,0,0,20,20);

	this.instance_1 = new lib.Symb15212();
	this.instance_1.setTransform(20,20,1,1,0,0,0,20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,40,40);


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


(lib.os_mn8 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").p("ABvgMQgBAAAAABQgDABgDAAQgVAGgRAEQAAAAgBAAQgTADgOADQAAAAgBABQgCAAgCAAQgHABgOACQgOABgGAAQgIABgIAAIgHABIAAAAQgBAAgBAAIgPAAQgFgBgEAAQgPgBgXgCQgBgBgCAAQgEAAgFgB");
	this.shape.setTransform(193.3974,312.7792);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(2).p("ATxpVQAAgDAAgDIABgiQAAgBAAgBQAHgyAhgaQARgOAhgQQAxgXAFgDQAxgbAGgCQAhgPAbgCQAKgBACgBQAGgDAEgOQAIgZAAgTQABgKgBgHQgCgQgJgNQgJgOgOgGQgGgDgKgCQgNgCgEgBQgJgDgRgLQhFgqgZgRQgZgRgLgGQgngTgyAIQgfAFgcAMIgCABQgCAAgBABQgBAAgBABQgBAAAAABIgrAcQAAAAgBAAQAAABgBAAIgJALQgDAEgDAEIgUAjARGu3IgGAMQgBABgBACQgBACgBADIgVAsQgGAKgLANQgGAGgHAIQgEAFgEAEQgMAMgGAJQgDADgBACQgmA6AAAAIgHALAOfq0IgYAhQgCACgBACQgHAJgGALQgkA8gWAjQgFAIgEAGQgUAfgeAjQgRAVgVAVQgZAahLBIQgTATgtAhQgVAOgZASQgHAFgIAFQgBABgBABQgGAEgGAEQgCACgCABQhdA/goA1QgNARgMASQgmA3giA/QgjBCggBMQgTAwg2A6QgBABgBABIgNAOQgCADgDADQgDADgEAEIg7A6QgCACgDACQgaAbgNANQgEAEgEAEQgSAQgRALQgzAkhLAmIgMAGQAAAAgBABQgCABgEACQgDABgFADIheAuAQQjqQgCABgBACQADAAACAAQAVACAaAIQARAFAiALQALADAWADQAHABAIABQAaADAhAJQACABABAAIALAEQACgZABgbQAagEAaAAQAVAAALABQAGAAAHAEQAEACAJAEQAJAFAdAHQAZAGAMAKQAIAGANARQAFAEADABQAFABAFgDQADgDACgDQABgCABgCQACgFgCgIQgBgEgCgFIgBgBQgJgWgHgKQgMgRgQgIQgNgHgagEQgfgEgLgDAOxhDQACABADAAQAWAEAcgBQAzAAA8gNQAfgGAfAAQAWAAAKABQAHABAHADQAEACAJAFQAEACAHACQAKAEARAEQAZAGAMAJQAIAGANARQAFAEACABQAFACAGgEQADgCACgDQABgCABgCQABgGgBgIQgBgEgDgEIAAgBQgJgWgIgLQgLgRgQgIQgNgHgbgDQgHgBgGgBQgUgDgIgDATxpVQAAAAAAgBAT2omQgBgFgBgFQAAAAAAgBQgBgSgCgSAT0lsQAHACAIACQAKADAWADQAHABAIABQAaADAiAKQABAAABABIBiAhQATAHAHADQAPAHAHAIQAVAYgBAgQgBANgEAHQgCAFgJACQgHABgGAAQgDgBgCAAQAAgCAAgDQAAgBgCgRQgCgMAAgBQgKghgkgWQghgUglgCATwjoQABgFAAgFQABhGABgkQAAgJABgHQACgcABgPQAEg/gGhQATti0IBXAeQATAGAHADQAPAHAHAJQAUAYgBAfQAAANgEAIQgDAEgIACQgHACgHgBQgCAAgCAAQAAgDAAgCQgBgBgBgSQgCgLgBgCQgKgggkgWQghgUgkgDAX0jCQgBAEgBACQgBACgBABQgFAFgLACQgFABgGAAAVlgoQAAAEgCADQgBABgBACQgEAFgLACQgFABgGAAASHEuQAAA8gPBaQgPBYgPBUQAEAwAcAFQAJABASgDQAcgEAEgBQAmgDAaAPQAXAOACAVQACAbgqAlQgJAIgJAGQgnAcgqAFQgCAEgEAHQAAgDABgEQAAgCAAgDQAAgSgFgOQgIgVgXgRQgYgSgfgGQgfgFgcAIASHEuQAHgUAHgWQAGgYAjieQAQhIANhIARtLLQAuAFAFABQAaAGAPAXQAKAPABAeAPjNiQAHAHAKACQAKACASgDQAbgFAFAAQAlgEAaAQQAXANACAVQADAbgrAlQgJAIgJAHQgmAbgqAFQgDAEgDAIQgBAAAAACQgCAEgCAFQgCAIgPACQh7ALhogKQiGgOgEgvQgDgWAIgmQAKg3AEh0QAAgDAEgRQAHgcAThDQAchogCgXQgCgOgTg1QgOgogEgJAR9NHQAAABAAABQgCAEgCAFQgCAJgQABQhFAHg/gBAPSFUQAJAKAaA+QAPAigDBFQgCA4gNBPQgPBYgPBUQADAfAMANAvWLTIhPgRQgFgCgGgBQgFgBgFgCIgegJQgEgBgEgCQhEgWg/ghQhEglg9gwQgfgagPgNQgbgWgWgNQglgWgogLQAcBjBBBUQBBBTBZA1QAnAXBKAiQBQAjBsAtQCUA9DCARQCWAODKgLQAZgBBLgBQA+AAAlgEQA4gEBYgWQBngYB6gkQBYgZCIgsQBRgaBZgrAP4QOQAAgEAAgDQAAgDAAgDQABgSgGgOQgIgUgXgSQgYgSgegFQgfgGgdAJAPnOSQAvAEAEABQAaAHAPAWQAKAQABAeAQBIDQAsgpAegtQAjg1AZhKAk3JgQgIAEgIAEQgHADgHADQgBABgCABQgHADgIAEQgBAAgCABIimA8QgBAAgBABQgDAAgCABIhNASQgFABgFACQgrAIgqAFQhTAJhTgEQgBAAAAAAIgSgB");
	this.shape_1.setTransform(48.9794,399.5944);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFCF6").s().p("AgCAAQAAAAABgBQAAAAAAAAQABgBAAAAQAAAAABAAQAAABABAAQAAAAAAABQABAAAAAAQAAAAgBAAQAAABAAAAQAAABAAAAQgBAAAAABQgBAAAAAAQAAAAgBgBQAAAAgBgBQAAAAAAgBQAAAAAAAAg");
	this.shape_2.setTransform(184.7,301.0208);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("ABTApQgEgBgDgEQgCgEAAgEQABgFAEgCQAEgDAEABQAGAAACAEQADAEgBAEQgBAFgDADQgDACgEAAIgDAAgAhXgSQgEgBgDgDQgDgEABgFQABgFADgCQAEgDAFABQAEAAADAEQADAEgBAFQAAAEgEADQgDACgDAAIgDAAgAhTghQAAABAAABQAAAAAAABQABAAAAAAQABABABAAQAAAAABAAQAAAAABgBQAAAAAAAAQAAgBAAgBQABAAAAgBQAAAAgBAAQAAgBAAAAQgBAAAAgBIgBAAQgBAAAAAAQgBABAAAAQAAAAAAABQgBAAAAAAg");
	this.shape_3.setTransform(192.8,304.3083);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhEAAIgRAYIgVgeIAGADIgDgDIAlAEIAKAAIAPAAIABAAQgCAHgIAKIgPAPIgDgegAgngCIAHAAIAPgBIAUgCIAVgCIAFAAIgFAAIgVACIgUACIgPABIAOgCQAWgDA+gLQAVgDATgJIABAEIgFABIgmAKIAAgBIgBABIghAHIgBgBIAAACQgIAQgEASQgRgSgGgLIgPAeQgIgQgKgOgAAegIIAhgHQgJAOgFAQQgHgGgMgRgABAgPIAmgKIAFgBQAAADgCAEIgEAKIgJAUQgDgMABgSQgEABgEAJIgKAVgAhCgCIglgEIgDgDQAIADAMACIAWACIAIAAIgKAAgAhngGIAAAAgAA/gPIAAAAgABrgaIAAAAg");
	this.shape_4.setTransform(193.625,314.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1B3E04").s().p("AqvO6QgRgCACgQQABgRARABQAQACgCARQgBAPgOAAIgCAAgAt5OrQgGgDgBgHQgBgHADgGIAGgIQADgGAIgCQAHAAAFADQAGAEABAHQABAHgEAGIgFAIQgDAGgIABIgDAAQgFAAgEgDgApCOtQgHgBgEgFIgEgFQgFgGABgGQAAgHAGgFQAEgFAIABQAHAAAFAGIAEAFQAEAFAAAHQgBAHgFAFQgFAEgGAAIgCAAgAlEOmQgHAAgEgGQgFgFABgHIAAgJQABgHAFgFQAGgEAHAAQAGABAFAFQAFAGgBAHIAAAJQgBAHgGAEQgEAEgHAAIgBAAgAwgOcQgQgCABgQQACgRAQABQAQACgBARQgCAPgNAAIgDAAgAy6NrIgJgBQgHgBgFgFQgEgFAAgHQABgHAFgFQAGgEAHAAIAJABQAHABAEAFQAFAFgBAHQAAAHgGAFQgFAEgGAAIgBAAgAveNWIgBAAIgSgBIgCAAQgmgNAbgkQBKhiBLA6QAbAVAbAYQATAQgBAOQgLAFgMAFQg7AGg6AAIgxgBgAnNNOQgHAAgFgGQgEgGAAgGIAAgFQABgHAGgEQAFgFAHABQAGAAAFAGQAFAFgBAHIAAAEQgBAIgFAEQgFAEgGAAIgBAAgAyvM1IgegJIgIgDQhEgWg/ghIAIgJQAighAegJQApgLAXAhQAQAYANAYQAQAdgBATIgBADIgKgDgAlRM0QgHgBgFgFIgEgFQgFgFABgHQABgHAFgFQAFgEAHAAQAHABAFAGIAEAEQAFAGgBAHQgBAHgFAEQgEAEgGAAIgCAAgAqIMtQgdgMAVgvQAFgMAggzQAJgPAIgHQAMgJARgBQAPAAAQAGQALAFAPALIAaARIAUAMQALAIAHAHQAFAFADAHIgOAGIgDACIgPAHIgDABIimA8IgCABgAgSMhQgFgGABgGQADgUAOgOQAFgEAHABQAHABAEAEQAFAFgBAIQgBAGgFAFIAAABIAAgBIgBABIABAAIgBACIgDADIgBAFQgBAHgFAEQgFAEgGAAQgHgBgFgFgA1fMeQgRgCACgQQABgRAQABQARACgBAQQgCAQgOAAIgCAAgAi5MYQgRgBACgRQABgRAQABQAQACgBARQgBAPgOAAIgCAAgABfLbQgGgEgBgGQgCgHAFgGIABgCQABgDACgDQAEgGAHgBQAHgCAGAEQAEADADAIQADAKgHAIQgFAHgJADIgDAAQgFAAgFgDgAjwKwQgQgCABgQQABgRAQABQARACgCARQgBAPgOAAIgCAAgAk5KUQAIgfACgJQAGgkAKgPQAIgOAYgUQALgJAFgBQAHgBALAEQAsAOApAWQgSAQgRALQgzAkhLAmIgMAGIAAABIgHADIADgPgAiCKVQgQgBACgRQABgRAQABQARACgCARQgBAPgPAAIgCAAgAAYKPQgRgBACgRQABgRAQACQARABgCARQgBAPgOAAIgCAAgAgxJKQgFgGABgGIAAgFQABgHAFgEQAFgFAIABQAGAAAEAFQAFAGgBAHIAAAEQAAAHgGAFQgFAEgHAAQgHgBgEgFgABiJAQgQgBABgRQABgRARABQAQABgBARQgCAQgNAAIgDAAgAE9HqQgQgCACgRQABgQAQABQARABgCARQgBAQgOAAIgDAAgAhLGuQgfgKgFgTQgEgRARgSQAEgFAKgJIAPgNQAKgLgCgRQgBgJgIgUIgKgdQgGgWgDgvQAAgDABgCQACgDAHAAQAOABAdAKQAcAKANAAQAUAAAWgPQAUgMAMgTIAIgJQAFgFAFAAQADAAAFADQAWAJAPAcQgjBCggBMQgTAwg2A6IgCACIgMAOIgFAGQgdgGgdgLgABWG7QgGAAgFgGQgFgFABgHIAAgEQABgHAFgEQAGgFAGABQAHAAAFAGQAEAFAAAGIAAAFQgBAHgGAEQgEAEgGAAIgCAAgAKLGHQgGgBgFgFQgFgGABgHIAAgEQABgHAFgEQAFgFAHABQAHAAAFAGQAFAFgBAHIAAAEQgBAHgFAFQgFAEgGAAIgCAAgACfF5QgRgBACgRQABgRAQACQARABgCARQgBAPgOAAIgCAAgAFYFJQgHgEgBgHQgCgJAGgJQAFgHAKgDQAGgBAGAEQAGAEACAGQABAIgEAFIgDADIgDAFQgDAGgHACIgDAAQgFAAgEgDgACbERQgRgCACgRQABgQARABQAQABgCARQgBAQgOAAIgCAAgAIpEOQgQgCABgRQABgQAQABQARACgBAQQgCAQgOAAIgCAAgAGmEHQgGAAgFgGQgFgFABgHIAAgJQABgHAFgEQAGgFAHABQAHAAAEAGQAFAFgBAHIAAAJQgBAHgGAEQgEAEgGAAIgCAAgALCCpQgHgBgEgFQgFgFABgHQAAgHAGgEIAEgFQAGgEAHAAQAGABAFAGQAFAEgBAIQgBAHgFAEIgFAEQgFAEgGAAIgBAAgADkCdQgRgCABgQQACgRAQABQAQACgBAQQgBAQgOAAIgCAAgAJ/CLQgRgCACgRQABgRARACQAQABgBARQgCAQgOAAIgCAAgAIXBcQgQgBABgRQACgRAQABQAQACgCARQgBAPgOAAIgCAAgAElBMQgHgBgEgFQgFgEABgIQABgHAFgEIAEgFQAGgEAHAAQAHABAEAFQAEAFAAAIQgBAHgFAEIgFAEQgEAEgGAAIgCAAgAGRA5QgFgFAAgHIABgFQAAgGAGgEQAFgFAHAAQAHABAEAFQAFAGgBAHIAAAEQgBAHgFAEQgFAEgHAAQgHAAgEgGgADUA5QgdgVgfgKIgSgHQgJgEgDgIQgFgJAIgNQAHgKANgGIAYgJQAOgFAHgIQAJgIADgOQADgJABgRIAGhGQAYADAQAFQAVAHAPANIAKAHQAFADAEAAQAFAAAHgEIBKgkQAFgDACAAQAIABADALQACAJgEASIgEAWIgPAKIgCACIgMAIIgEADQhdA/goA0IgZAjIgCgBgAM5AMQgGgFAAgGIAAgJQAAgHAGgEQAEgFAHAAQAHgBAFAGQAFAFAAAGIAAAJQAAAHgFAEQgFAFgHABQgGAAgFgGgAPOANQgGgEgCgGQgDgJAFgJQAFgHAKgEQAGgCAGAEQAGADACAHQACAGgDAHIgDACIgCAFQgDAGgHACIgEABQgFAAgEgCgAL5AGQgHgBgFgFQgEgDAAgIQABgHAFgEIAEgDQAEATAIAMIgEAAIgCAAgAKFgHQgEgGAAgHIAAgEQABgHAFgEQAFgFAIABQAHAAAEAFQAFAGgBAHIAAAEQgBAHgFAFQgFAEgHAAQgHAAgFgGgAHZgVIgFAAQgHgBgEgFQgEgGAAgHQAAgGAGgFQAFgEAHAAIAFABQAHAAAEAFQAEAGAAAHQAAAHgGAEQgFAEgGAAIgBAAgAOWgYQgHAAgEgFQgFgFAAgHQgBgHAGgFQAFgFAGAAIAFAAQAHAAAFAFQAEAFABAHQAAAGgFAGQgFAFgHAAgANEhYQgFgFAAgHIAAgFQAAgHAFgEQAEgFAHAAQAHgBAFAGQAFAFAAAGIAAAFQAAAHgFAFQgEAEgIABIgBAAQgGAAgEgFgAIIhaQgRgBABgRQACgRAQACQAQABgBARQgBAPgOAAIgCAAgAKdh2QgFgGABgHIABgIQAAgHAGgFQAFgEAHAAQAHAAAEAGQAFAGgBAGIAAAJQgBAHgFAFQgFAEgHAAQgIgBgEgFgAG5iYQgOgHgEgLQgHgTAXgcQANgOADgGQAIgNgBgLQAAgIgFgKIgKgRQgUglAIgqQAOgDATAEIAgAIQArALAVgQQAGgFAIgJQAJgNAEgDQAIgIAKgCQALgDAHAGQAGAFADAMIARA0QgRAVgVAVQgZAahLBIQgTATgtAhIgKgFgAI1iVQgHAAgFgGIgEgFQgEgFAAgHQABgHAFgFQAFgEAHAAQAIABAEAFIAEAFQAFAGgBAHQgBAGgFAFQgEAEgGAAIgCAAgALEjbQgFgGABgHIABgEQAAgHAGgEQAFgEAHAAQAHAAAEAGQAFAFgBAHIAAAEQgBAIgFAEQgFAEgHAAQgHAAgFgGgAJ0jnIgJAAQgHgBgEgFQgEgFAAgHQAAgHAGgFQAFgEAHAAIAJABQAHABAEAFQAEAFAAAHQAAAHgGAEQgEAEgFAAIgDAAgANEj5QgRgBACgRQABgRAQACQAQABgBARQgBAPgOAAIgCAAgAOqkeQgQgBABgRQACgRAQACQAQABgBARQgCAPgNAAIgDAAgALlk3QgHAAgEgGQgFgFABgHQAAgGAGgFQAFgFAHABIAEAAQAHABAFAFQAEAFAAAHQgBAHgFAFQgGAEgHAAgANLlXQgQgCACgRQABgRAQACQAQABgBARQgCAQgOAAIgCAAgAO3mAIgJgBQgHAAgFgGQgEgFAAgHQABgHAFgEQAGgFAGABIAJAAQAHABAFAFQAEAFAAAHQgBAHgFAFQgFAEgFAAIgCAAgAMbmVQgQgBABgRQABgQARABQAQABgBARQgCAPgNAAIgDAAgAKTm1QgZgJgLgKQgIgIgDgKQgFgKAEgKIAsgMQAHgCADgDQAHgHgDgUQgGguANgrQABgDAeANQAbAMAHAEQAaAPAIgKQAEgFAJgjQACgIADgFQAFgGAGABQAEABAFAFIAZAcQgRAZgMAYIABAAIgYAhIgDAEIgNAUIg6BfQgegJgXgJgAOHm6QgRgBABgRQACgRAQABQARACgCARQgBAPgOAAIgCAAgANSoQQgRgBACgRQABgRAQABQAQABgBARQgBAQgOAAIgCAAgAOSomQgQgBACgRQABgRAQACQARABgCARQgBAPgOAAIgDAAgAPupmQgRgCACgQQABgRAQABQARABgBARQgCAQgOAAIgCAAgAOaqAQgRgBACgRQABgRARACQAQABgCARQgBAPgOAAIgCAAgANYrRQgEgJgIgfQgBgHABgDQADgGAMABIBBABQAFgBADACQAEADABAGQAAAEgDAGIgFAMIgNAOIgIAJQgMAMgGAJIgHABIgDAAQgOAAgKgXgAPzrgQgQgBACgRQABgRAQABQAQACgBARQgCAPgOAAIgCAAgARyr/QgFgFAAgHIABgFQAAgHAGgEQAFgEAHAAQAHAAAFAGQAEAFAAAHIgBAFQAAAHgGAEQgFAEgHAAQgHAAgEgGgAVhsYIgBgCQgCgEgBgEQAAAAAAgBQAAgBAAAAQAAgBAAAAQAAAAAAgBIABgEIACgEIADgDQACgDAEgBIAFgBIABAAIgEAEIgEAEIgDAGQgCAFABAHIACAGgAPKsvIABgDIgBADgAPKsvQgcgVgMggQgDgFACgDQACgDAHgBQAggCAbAFIAFACIgDAEIgUAjIgCAGIgGAMIgBADgAQ6s1QgHAAgEgGQgFgFAAgHIABgEQAAgIAGgEQAFgEAHAAQAHAAAEAGQAFAFgBAHIAAAFQgBAHgFAEQgFAEgGAAIgBAAgAS3tGQgLgNAEgQQAFgPASgFQASgFALAMQAOANgHAUQgGASgTACIgDAAQgOAAgKgLgATNtmQgEADgBAFQgBAEADAEQADAEAEAAQAFACAEgEQAEgDABgEQAAgFgCgDQgDgEgFgBIgBAAQgEAAgDACgAP5t9QgJgcgFggQAPgBAaALQARAJABAJIAAAEIAAAAIgBABIgCABIgrAcIgBAAgAQluYIABgBIgBABgASIuAQgQgBABgRQACgRAQACQAQABgBARQgCAPgNAAIgDAAg");
	this.shape_5.setTransform(60.6688,387.4771);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#528432").s().p("AL9QkQiHgOgEgvQgCgWAHgmQALg3ADh0IAFgUIAZhfQAbhiAAgaIgBgDQgBgOgTg1IgSgxIASAxQATA1ABAOIABADQAAAagbBiIgZBfQhaArhQAaQiIAshYAZQh7AkhnAYQhXAWg4AEQgmAEg+AAQhLABgYABQjKALiWgOQjDgRiUg9QhrgthQgjQhLgigngXQhZg1hAhTQhBhUgdhjQApALAlAWQAVANAcAWIAuAnQA9AwBEAlQA/AhBEAWIAHADIAfAJIAKADIALADIBOARQAsAGAtADIACAAIARABIACAAQBSAEBTgJQArgFAqgIIAKgDIBNgSIAFgBIADgBICmg8IADgBIAPgHIADgCIANgGIAQgIIAKgEIBfguIAIgEIAGgDIABgBIALgGQBLgmA0gkQAQgLASgQIAJgIIAngoIAEgEIA8g6IAHgHIAFgGIANgOIACgCQA1g6AUgwQAfhMAjhCQAig/Amg3IAZgjQAog1Bdg/IAFgDIAMgIIACgCIAOgKIAuggQAtghATgTQBMhIAYgaQAVgVASgVQAdgjAUgfIAJgOIA6hfIANgUIADgEIAZghIgCAAQANgYAQgZIAEgFIAGgLIAmg6IAEgFQAGgJAMgMIAJgJIANgOQALgNAFgKIAWgsIACgFIABgDIAGgMIADgGIATgjIAHgIIAJgLIABgBIABAAIAqgcIACgBIACgBIACgBIACgBQAdgMAfgFQAygIAmATQALAGAaARQAYARBFAqQARALAJADIARADQAKACAGADQAOAGAJAOQAJANACAQQACAHgBAKIgCABIACgBQgBATgHAZQgEAOgGADIgMACQgcACggAPIg4AdIg1AaQghAQgSAOQggAagHAyIAAACIgCAiIAAAFIABABIADAkIAAABIABAKIAAAAQAFBQgEA/IgDArIgBAQIgCBqIAAAKIAAgKIAChqIABgQIAPAEQALADAWADIAPACQAaADAhAKIADABIBiAhIAaAKQAOAHAIAIQAUAYgBAgQAAANgFAHQgCAFgIACQgHABgHAAIgFgBIAAgFIgCgSIgCgNQgKghgkgWQghgUgkgCQAkACAhAUQAkAWAKAhIACANIACASIAAAFIAAADIgCAGIgCADQgEAFgLACIgLABIABgEIABgGIgBgHIgDgJIAAgBQgKgWgHgKQgLgRgQgIQgOgHgagEQgfgEgKgDQAKADAfAEQAaAEAOAHQAQAIALARQAHAKAKAWIAAABIADAJIABAHIgBAGIgBAEIgFAGQgGADgFgBIgHgFQgOgRgIgGQgLgKgZgGQgdgHgKgFIgMgGQgIgEgGAAQgKgBgWAAQgaAAgZAEIgEA0IBXAeIAaAJQAPAHAIAJQAUAYgBAfQgBANgEAIQgCAEgJACQgGACgHgBIgFAAIAAgFIgCgTIgCgNQgKgggkgWQghgUglgDQAlADAhAUQAkAWAKAgIACANIACATIAAAFIAAACIgCAHIgCADQgFAFgLACIgKABIABgEIABgHIgBgHIgDgIIAAgBQgKgWgHgLQgMgRgQgIQgNgHgagDIgNgCQgUgDgIgDQAIADAUADIANACQAaADANAHQAQAIAMARQAHALAKAWIAAABIADAIIABAHIgBAHIgBAEIgGAFQgFAEgFgCIgIgFQgNgRgIgGQgMgJgYgGIgbgIIgMgEIgMgHQgIgDgGgBIgggBQggAAgfAGQg8ANgzAAIgGAAQgYAAgUgDIgFgBIAFABQAUADAYAAIAGAAQAzAAA8gNQAfgGAgAAIAgABQAGABAIADIAMAHIAMAEQgNBIgQBIQgjCegHAYIgNAqQgZBKgkA1QgdAtgsApIABgTQAAg3gNgdQgag+gJgKQAJAKAaA+QANAdAAA3IgBATQgCA4gNBPIgfCsQADAfANANQAHAHAKACQAJACASgDIAggFQAmgEAZAQQAYANACAVQACAbgrAlIgSAPQAAgegLgQQgOgWgagHQgFgBgugEQAuAEAFABQAaAHAOAWQALAQAAAeQgmAbgqAFQgDAEgDAIIABgHIAAgGIAAgDQAAgQgFgNQgIgUgXgSQgYgSgfgFIgBgBIAAAAQgLgCgLAAIgBAAIAAAAQgRAAgQAFIgBAAIgBAAIgBABIABgBIABAAIABAAQAQgFARAAIAAAAIABAAQALAAALACIAAAAIABABQAfAFAYASQAXASAIAUQAFANAAAQIAAADIAAAGIgBAHIgBACIgDAJQgDAIgPACQhAAGg7AAQg2AAgxgFgApMMvQgCAQARACQAQABACgQQABgRgQgCIgBAAQgPAAgCAQgAr7MLQgHACgDAGIgGAIQgEAGACAHQABAHAFADQAGAEAHgBQAIgBADgGIAFgIQADgGAAgHQgBgHgGgEQgFgDgGAAIgCAAgAndMRQgFAFgBAHQgBAGAFAGIAEAFQAFAFAHABQAHAAAFgEQAFgFABgHQABgHgFgFIgEgFQgFgGgHAAIgCAAQgGAAgEAEgAjaMGQgFAFgBAHIgBAJQAAAHAEAFQAFAGAGAAQAIABAFgFQAFgEABgHIABgJQAAgHgEgGQgFgFgHgBQgHAAgFAEgAu8MRQgCAQARACQAQABABgQQACgRgQgCIgDAAQgOAAgBAQgAxaLTQgGAFAAAHQAAAHAEAFQAEAFAHABIAJABQAHAAAGgEQAGgFAAgHQAAgHgEgFQgFgFgHgBIgJgBIgBAAQgGAAgFAEgAlkKzQgFAEgBAHIAAAFQgBAGAFAGQAEAGAHAAQAHAAAFgEQAFgEABgIIAAgEQABgHgFgFQgEgGgHAAIgBAAQgGAAgFAEgAjsKYQgFAFgBAHQgBAHAFAFIAEAFQAEAFAHABQAIABAEgFQAFgEABgHQABgHgFgGIgEgEQgEgGgHgBIgBAAQgHAAgEAEgABtJ6QgOAOgDAUQgBAGAFAGQAFAFAGABQAIAAAEgEQAFgEABgHIACgFIACgDIABgCIABgBQAFgFABgGQABgIgFgFQgFgEgHgBIgCgBQgGAAgEAEgAz8KTQgBAQAQACQARABABgRQABgQgQgCIgDAAQgNAAgCAQgAhWKNQgCARARABQAQABACgQQABgRgQgCIgCAAQgPAAgBAQgADdI8QgHABgEAGQgDADAAADIgCACQgFAGACAHQACAGAGAEQAFAEAHgBQAKgDAFgHQAGgIgDgKQgCgIgFgDQgEgDgEAAIgEABgAiNIlQgBAQAQACQAQABACgQQABgRgQgCIgDAAQgNAAgCAQgAgeIKQgBARAQABQAPABACgQQABgRgQgCIgCAAQgNAAgCAQgAB7IEQgBARAQABQAQACACgRQABgRgQgBIgDgBQgOAAgBAQgABDG1QgGAEAAAHIgBAFQAAAGAEAGQAFAFAHABQAHAAAFgEQAFgFABgHIAAgEQABgHgFgGQgEgFgHAAIgBAAQgHAAgEAEgADFG1QgBARARABQAQABABgRQACgRgRgBIgCAAQgOAAgCAQgAGhFeQgBARAQACQARABABgRQABgRgQgBIgCAAQgPAAgBAPgADAEhQgFAEgBAHIAAAEQgBAHAFAFQAEAGAHAAQAHABAFgFQAFgEABgHIAAgFQABgGgFgFQgEgGgHAAIgBAAQgGAAgFAEgAL1DsQgGAEAAAHIgBAEQAAAHAEAGQAFAFAHABQAHAAAFgEQAGgFAAgHIABgEQAAgHgFgFQgEgGgHAAIgBAAQgHAAgEAEgAECDuQgBARAQABQAQACACgRQABgRgQgBIgDgBQgNAAgCAQgAHWCpQgLADgEAHQgGAJACAJQABAHAGAEQAGAEAGgBQAHgCAEgGIADgFIACgDQAEgFgBgIQgCgGgFgEQgEgDgFAAIgDAAgAD/CFQgDARARACQAQABACgRQABgRgQgBIgBAAQgPAAgBAPgAKMCCQgBARAQACQARABABgRQACgQgRgCIgDAAQgNAAgCAPgAIQBoQgFAEgBAHIgBAJQAAAHAEAFQAFAGAHAAQAHABAFgFQAFgEABgHIABgJQAAgHgEgFQgFgGgHAAIgBAAQgGAAgFAEgAMwAOIgFAFQgFAEgBAHQgBAHAFAFQAFAFAGABQAHAAAGgEIAFgEQAFgEAAgHQABgIgEgEQgFgGgHgBIgBAAQgGAAgFAEgAFHASQgBAQAQACQAQABACgRQABgQgQgCIgDAAQgOAAgBAQgALiAAQgBAQAQACQARABABgRQABgQgQgBIgCgBQgOAAgCAQgAJ7guQgCARAQABQARACABgRQABgRgQgCIgBAAQgPAAgBAQgAGThOIgFAFQgFAEgBAHQgBAIAFAEQAFAFAHABQAGABAGgFIAFgEQAFgEAAgHQABgIgEgFQgFgFgHgBIgBAAQgGAAgFAEgAIFhaQgFAEgBAGIAAAFQgBAHAFAFQAFAGAGAAQAHAAAFgEQAGgEAAgHIABgEQAAgHgFgGQgEgFgGgBQgHAAgGAFgAO3iRQgHAAgFAFQgFAEAAAHIAAAKQAAAGAFAFQAFAGAHAAQAHgBAFgFQAFgEAAgHIAAgKQAAgGgFgFQgFgFgGAAIgBAAgARJiTQgKAEgEAHQgFAJADAKQABAGAHAEQAGADAHgCQAGgCAEgGIACgFIACgDQAEgHgCgGQgCgHgGgDQgEgDgEAAIgFABgANiiPQgFAEgBAHQgBAIAFAEQAEAFAHABIAGAAQgHgNgFgTgAL6icQgGAEAAAHIgBAEQAAAHAFAGQAEAGAHAAQAHAAAFgEQAGgFAAgHIABgEQAAgHgEgGQgFgFgHAAIgBAAQgHAAgEAEgAI9isQgFAFgBAGQAAAHAEAGQAFAFAHABIAEAAQAHABAGgFQAGgEAAgHQAAgHgEgGQgFgFgHAAIgFgBIgBAAQgGAAgFAEgAP9iuQgFAFAAAHQAAAHAFAFQAFAFAHAAIAEAAQAHAAAFgFQAGgGgBgGQAAgHgFgFQgFgFgHAAIgEAAQgHAAgFAFgAQLjnIAFAAQAUACAbAIIAzAQQALADAVADIAPACQAaADAiAJIADABIAKAEIgKgEIgDgBQgigJgagDIgPgCQgVgDgLgDIgzgQQgbgIgUgCIgFAAIACgDIgCADIAAAAgAPCjyQgHAAgFAFQgFAEAAAHIAAAFQAAAHAFAFQAFAFAHAAQAHgBAFgEQAFgFAAgHIAAgFQAAgGgFgFQgFgFgGAAIgBAAgAJrjlQgBARAQABQAQACABgRQACgRgQgBIgDgBQgOAAgBAQgAMSkQQgFAFgBAHIgBAIQAAAHAFAGQAEAFAHABQAHAAAFgEQAGgFAAgHIABgJQAAgGgEgGQgFgGgHAAIgBAAQgGAAgFAEgAKakxQgGAFAAAHQgBAHAFAFIAEAFQAEAGAHAAQAIABAFgFQAFgFAAgGQABgHgEgGIgEgFQgFgFgHgBIgBAAQgHAAgEAEgAM5lwQgFAEgBAHIAAAEQgBAHAFAGQAEAGAHAAQAHAAAFgEQAFgEABgIIAAgEQABgHgEgFQgFgGgHAAQgHAAgFAEgALUl+QgFAFgBAHQAAAHAEAFQAFAFAHABIAJAAQAHABAFgFQAGgEAAgHQAAgHgFgFQgEgFgHgBIgIgBIgBAAQgHAAgFAEgAOnmEQgBARAQABQAQACABgRQACgRgQgBIgDgBQgNAAgCAQgAQOmpQgCARARABQAQACABgRQACgRgRgBIgCgBQgOAAgBAQgANOnNQgFAFgBAGQAAAHAEAFQAFAGAHAAIAEABQAHAAAFgEQAGgFAAgHQAAgHgEgFQgEgFgHgBIgEAAIgBAAQgHAAgFAEgAOvnjQgCARARACQAQABABgRQACgRgQgBIgDgBQgOAAgBAQgAQXoXQgGAEAAAHQgBAHAFAFQAEAGAHAAIAJABQAHABAFgFQAGgFAAgHQAAgHgEgFQgEgFgHgBIgJAAIgBAAQgGAAgFAEgAN+ogQgBARARABQAQACABgRQACgRgRgBIgBgBQgPAAgCAQgAPqpFQgBARAQABQAQABACgQQABgRgQgCIgDAAQgOAAgBAQgAO1qbQgBARAQABQAQABACgRQABgRgQgBIgDAAQgOAAgBAQgAP2qxQgCARARABQAQACABgRQACgRgQgBIgDgBQgNAAgCAQgARRrxQgBAQAQACQARABABgRQABgRgQgBIgCAAQgOgBgCARgAP9sLQgBARAQABQARACABgRQABgRgQgBIgCgBQgOAAgCAQgAVis1IAPgQQAIgJACgIIgBAAIgPAAIgIgBIgWgCQgMgCgIgDIADAEIADACIgGgDIADABIgDgBIgJgBIAJABIAVAgIARgZIADAfgAXmtnQg+AMgXADIgOABIgHABQAKAOAIAQIAPgfQAHAMARASQAEgSAIgRIAAgCIABABQAMATAHAFQAFgQAJgPIABgBIAAABIAIAdIAKgXQAEgIAEgCQgBASADAOIAJgWIAEgKQACgEAAgDIgBgDQgTAIgVADgAV8tWIgBAAgARXtrQgCARARABQAQABABgQQACgRgQgCIgDAAQgOAAgBAQgAXBtcIABgBIgBABgAXjtkIABAAIgBAAgATmuUQgFAEgBAHIAAAFQAAAHAEAFQAFAGAGAAQAIAAAFgEQAFgEABgHIAAgFQABgHgFgFQgEgGgHAAQgIAAgFAEgAXrujQgEADgBAEQAAAFACAEQADAEAEAAQAFABAEgDQAEgCABgFQABgFgDgEQgDgDgFgBIgCAAQgDAAgDACgAXbuuQgEABgCADIgCADIgCAEIgBAEQAAAAAAABQgBAAAAABQAAAAABABQAAAAAAABQAAAEACAEIACACIAEACIgCgGQgBgHACgFIADgGIADgEIAFgEIgCAAIgFABgASjvQQgFAEgBAIIAAAEQgBAHAFAFQAEAGAHAAQAHABAFgFQAGgEAAgHIABgFQAAgHgFgFQgEgGgGAAIgBAAQgHAAgFAEgAU6vwQgSAFgFAPQgFAQALANQALAMAQgBQAUgCAGgSQAGgUgNgNQgIgJgMAAIgJACgATswLQgCARARABQAQACABgRQACgRgRgBIgCgBQgOAAgBAQgARLPiIAAAAgAPhNiQgNgNgDgfIAfisQANhPACg4QAsgpAdgtQAkg1AZhKQgBA8gPBaQgOBYgQBUQAFAwAbAFQAKABASgDIAggFQAmgDAZAPQAYAOACAVQACAbgrAlIgSAOQAAgegLgPQgPgXgagGIgygGIAyAGQAaAGAPAXQALAPAAAeQgmAcgqAFIgGALIABgHIAAgFQAAgSgGgOQgIgVgXgRQgYgSgegGQgMgCgLAAIAAAAIgBAAQgRAAgQAEIgBABIgCAAIACAAIABgBQAQgEARAAIABAAIAAAAQALAAAMACQAeAGAYASQAXARAIAVQAGAOAAASIAAAFIgBAHIgBACIgEAJQgCAJgPABQhAAGg7AAIgJAAgACCKVIAAgBIAAABgAP/IDIAAAAgATZhCIAAAAgAU5tbIAAAAgAYRtwIAAAAgARcvkIAEgEIgHAIIADgEgARgvoIAAAAg");
	this.shape_6.setTransform(49.2023,399.5944);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_8
	this.instance = new lib.monsterbits96();
	this.instance.setTransform(134.5,494.35,0.8262,0.1723,0,0,0,240.7,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_5
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape_7.setTransform(475.85,71.825);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_8.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7}]}).wait(1));

	// Layer_4
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_9.setTransform(474.725,146.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_9).wait(1));

	// Layer_2
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(475.4,112,1,1,0,0,0,475.4,112);

	this.instance_2 = new lib.mn9();
	this.instance_2.setTransform(471,262.1,1,1,0,0,0,471,263.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Layer_6
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape_10.setTransform(475.85,71.825);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_11.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-107.7,-1.2,1050,537.1), null);


(lib.os_loadBar = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.os_Symbol61();
	this.instance.setTransform(347.7,18.5,1,1,0,0,0,367.7,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.resizable = new lib.os_bar();
	this.resizable.name = "resizable";
	this.resizable.setTransform(-1.45,18.8,0.05,1,0,0,0,-1,21.4);

	this.timeline.addTween(cjs.Tween.get(this.resizable).wait(1));

	// Layer_3
	this.instance_1 = new lib.os_Symbol62();
	this.instance_1.setTransform(348.55,18.8,1,1,0,0,0,350,21.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_loadBar, new cjs.Rectangle(-20,-20,735.4,76.9), null);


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


(lib.os_characterLoader = function(mode,startPosition,loop,reversed) {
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
	this.bar = new lib.os_loadBar();
	this.bar.name = "bar";
	this.bar.setTransform(459.65,260.85,1,1,0,0,0,347.7,18.4);

	this.timeline.addTween(cjs.Tween.get(this.bar).wait(1));

	// bg
	this.instance = new lib.os_Symbol63();
	this.instance.setTransform(471,265,1,1,0,0,0,471,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_characterLoader, new cjs.Rectangle(-4,-4,951,540), null);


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


(lib.nslenLoop = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.nsloop0();
	this.instance.setTransform(14.25,12.1,1,1,0,0,0,10.7,7.9);

	this.instance_1 = new lib.nsloop1();
	this.instance_1.setTransform(35.65,12.05,1,1,0,0,0,10.7,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// Layer_2
	this.instance_2 = new lib.nscircle();
	this.instance_2.setTransform(38.2,12.2,1,1,0,0,0,10.5,10.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:13},1).wait(1));

	// Layer_3
	this.instance_3 = new lib.nsbgr();
	this.instance_3.setTransform(25.1,12.2,1,1,0,0,0,25.1,12.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-74.4,-1.1,124.60000000000001,26.3);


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
	this.info.lineWidth = 96;
	this.info.parent = this;
	this.info.setTransform(21.45,2);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// Layer_1
	this.instance = new lib.timerclock();
	this.instance.setTransform(1.15,1.35,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_5
	this.instance_1 = new lib.timerclockbg();
	this.instance_1.setTransform(46.25,10.15,1,1,0,0,0,50.9,13);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-5.3,-4.3,135.70000000000002,29), null);


(lib.Character9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {wait:0,run:29,win:59,lose:90};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_58 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_89 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(30).call(this.frame_58).wait(31).call(this.frame_89).wait(15).call(this.frame_104).wait(1));

	// Layer_4
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-267.15,-247.85);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(105));

	// dog_leg_top2
	this.dog2front1 = new lib.monsterbits62();
	this.dog2front1.name = "dog2front1";
	this.dog2front1.setTransform(-119.3,-99.25,2.0831,2.0831,29.9989,0,0,8.7,7.7);

	this.timeline.addTween(cjs.Tween.get(this.dog2front1).to({regX:8.6,scaleX:2.083,scaleY:2.083,rotation:25.0325,x:-123.6,y:-98.25},13).to({regX:8.7,scaleX:2.0831,scaleY:2.0831,rotation:29.9989,x:-119.3,y:-99.25},15).to({rotation:0,x:-127.05,y:-92},1).to({rotation:20.0746,x:-123,y:-94.35},1).to({regX:8.6,rotation:60.2259,x:-115.05,y:-117.95},2).to({regX:8.7,rotation:80.3024,x:-141.15,y:-118.35},1).to({scaleX:2.083,scaleY:2.083,rotation:60.4479,x:-143.2,y:-107.4},1).to({scaleX:2.0831,scaleY:2.0831,rotation:20.7413,x:-122.45,y:-107.1},2).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-24.2561,x:-110.8,y:-114.35},3).to({regY:7.7,rotation:-24.2561,x:-110.7,y:-97.35},3).to({regX:8.7,scaleX:2.0831,scaleY:2.0831,rotation:0,x:-127.05,y:-82.65},1).to({rotation:20.0746,x:-123,y:-94.35},1).to({regX:8.6,rotation:60.2259,x:-115.05,y:-117.95},2).to({regX:8.7,rotation:80.3024,x:-137.9,y:-110.9},1).to({rotation:20.7413,x:-122.45,y:-107.1},3).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-24.2561,x:-110.8,y:-114.35},3).to({regY:7.7,rotation:-24.2561,x:-110.7,y:-97.35},3).to({regX:8.7,scaleX:2.0831,scaleY:2.0831,rotation:0,x:-127.05,y:-82.65},1).to({y:-92},1).to({rotation:29.9989,x:-119.3,y:-99.25},1).to({rotation:-0.0017,x:-104.9,y:-141.7},15).to({rotation:-10.9409,y:-141.75},6).to({rotation:29.9989,x:-119.3,y:-99.25},9).wait(1).to({rotation:52.465,x:-113.85,y:-105.35},14).wait(1));

	// dog_head
	this.dog2head = new lib.monsterbits48();
	this.dog2head.name = "dog2head";
	this.dog2head.setTransform(-96.7,-127.25,2.0831,2.0831,0.4604,0,0,4.2,46.5);

	this.timeline.addTween(cjs.Tween.get(this.dog2head).to({scaleX:2.0829,scaleY:2.0829,rotation:5.4175,x:-105.7,y:-125.35},13).to({scaleX:2.0831,scaleY:2.0831,rotation:0.4604,x:-96.7,y:-127.25},15).to({regX:4.3,scaleX:2.083,scaleY:2.083,rotation:8.742,x:-118.5,y:-119.95},1).to({regX:4.4,rotation:11.5377,x:-118.3,y:-141.15},7).to({scaleX:2.0829,scaleY:2.0829,rotation:9.9515,x:-118.4,y:-141.2},1).to({scaleX:2.0831,scaleY:2.0831,rotation:6.7739,x:-118.3,y:-141.25},2).to({regX:4.3,scaleX:2.083,scaleY:2.083,rotation:8.742,x:-118.5,y:-119.95},4).to({regX:4.4,rotation:11.5377,x:-118.3,y:-141.15},7).to({scaleX:2.0831,scaleY:2.0831,rotation:6.7739,y:-141.25},3).to({regX:4.3,scaleX:2.083,scaleY:2.083,rotation:8.742,x:-118.5,y:-119.95},4).wait(1).to({regX:4.2,scaleX:2.0831,scaleY:2.0831,rotation:0.4604,x:-96.7,y:-127.25},1).to({scaleX:2.0829,scaleY:2.0829,rotation:-46.4277,x:-79.4,y:-183.9},15).to({rotation:-53.3951,x:-76.25,y:-183.85},6).to({scaleX:2.0831,scaleY:2.0831,rotation:0.4604,x:-96.7,y:-127.25},9).to({rotation:0.4604},1).to({scaleX:2.0829,scaleY:2.0829,rotation:44.9501,x:-152.1,y:-153.4},14).wait(1));

	// dog_leg_bottom2
	this.dog2front2 = new lib.monsterbits65();
	this.dog2front2.name = "dog2front2";
	this.dog2front2.setTransform(-104.55,-43.45,2.0831,2.0831,14.7471,0,0,5,7.2);

	this.timeline.addTween(cjs.Tween.get(this.dog2front2).to({scaleX:2.083,scaleY:2.083,rotation:14.7468,x:-104.6,y:-43.4},13).to({scaleX:2.0831,scaleY:2.0831,rotation:14.7471,x:-104.55,y:-43.45},15).to({rotation:0,x:-92.6,y:-54.85},1).to({regY:7.3,scaleX:2.083,scaleY:2.083,rotation:25.86,x:-107.95,y:-54.9},1).to({regY:7.2,rotation:51.7228,x:-116.8,y:-60.35},1).to({regY:7.3,rotation:77.5825,x:-128.65,y:-73.3},1).to({regY:7.4,rotation:103.4395,x:-169.4,y:-81.25},1).to({scaleX:2.0829,scaleY:2.0829,rotation:119.3005,x:-153.2,y:-61.15},1).to({scaleX:2.083,scaleY:2.083,rotation:135.1603,x:-122.4,y:-57.25},1).to({rotation:128.5219,x:-94.2,y:-66.75},1).to({regX:4.9,regY:7.2,scaleX:2.0831,scaleY:2.0831,rotation:8.5211,x:-67.1,y:-96.75},3).to({regX:5,scaleX:2.083,scaleY:2.083,rotation:-6.4765,x:-66.95,y:-78.6},3).to({scaleX:2.0831,scaleY:2.0831,rotation:0,x:-92.6,y:-45.5},1).to({regY:7.3,scaleX:2.083,scaleY:2.083,rotation:25.86,x:-107.5,y:-54.9},1).to({rotation:77.5825,x:-128.7,y:-72.7},2).to({regY:7.4,rotation:103.4395,x:-166.15,y:-73.55},1).to({scaleX:2.0829,scaleY:2.0829,rotation:119.3005,x:-142.25,y:-63.55},1).to({scaleX:2.083,scaleY:2.083,rotation:135.1603,x:-117.05,y:-61.75},1).to({rotation:128.5219,x:-94.8,y:-67.65},1).to({regX:4.9,regY:7.2,scaleX:2.0831,scaleY:2.0831,rotation:8.5211,x:-67.8,y:-97.45},3).to({regX:5,scaleX:2.083,scaleY:2.083,rotation:-6.4765,x:-66.95,y:-78.6},3).to({scaleX:2.0831,scaleY:2.0831,rotation:0,x:-92.6,y:-45.5},1).to({y:-54.85},1).to({rotation:14.7471,x:-104.55,y:-43.45},1).to({scaleX:2.083,scaleY:2.083,rotation:50.8745,x:-85.7,y:-80.1},8).to({scaleX:2.0831,scaleY:2.0831,rotation:82.4838,x:-65.25,y:-112.05},7).to({scaleX:2.083,scaleY:2.083,rotation:74.5276,x:-61.35,y:-121.45},6).to({scaleX:2.0831,scaleY:2.0831,rotation:14.7471,x:-104.55,y:-43.45},9).to({rotation:14.7471},1).to({x:-122.4},14).wait(1));

	// dog_leg_top2
	this.dog2front1_1 = new lib.monsterbits62();
	this.dog2front1_1.name = "dog2front1_1";
	this.dog2front1_1.setTransform(-255.05,-101.9,2.083,2.083,39.7455,0,0,8.6,7.7);

	this.timeline.addTween(cjs.Tween.get(this.dog2front1_1).to({scaleX:2.0829,scaleY:2.0829,rotation:35.5103,x:-259.2,y:-100.9},13).to({scaleX:2.083,scaleY:2.083,rotation:39.7454,x:-255.05,y:-101.9},15).to({regX:8.7,rotation:99.7463,x:-260.15,y:-135.4},1).to({rotation:79.8926,x:-265.55,y:-127.6},1).to({scaleX:2.0831,scaleY:2.0831,rotation:40.1852,x:-254.7,y:-117.7},2).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-4.8118,x:-241.3,y:-109.9},3).to({rotation:-4.8118,x:-246.9,y:-115.6},3).to({regX:8.7,regY:7.7,scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-252.45,y:-113.75},1).to({rotation:39.5189,x:-258.85,y:-106.15},1).to({regX:8.6,rotation:79.6702,x:-268.85,y:-119.05},2).to({regX:8.7,scaleX:2.083,scaleY:2.083,rotation:99.7463,x:-264.9,y:-128.15},1).to({scaleX:2.0831,scaleY:2.0831,rotation:40.1852,x:-254.7,y:-106.85},3).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-4.8118,x:-241.3,y:-109.9},3).to({rotation:-4.8118,x:-246.9,y:-114.4},3).to({regX:8.7,regY:7.7,scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-246.75,y:-105.4},1).to({x:-249.5,y:-104.1},1).to({scaleX:2.083,scaleY:2.083,rotation:99.7463,x:-260.15,y:-135.4},4).to({regX:8.6,rotation:39.7454,x:-255.05,y:-101.9},1).to({regX:8.5,scaleX:2.0829,scaleY:2.0829,rotation:70.0092,x:-231.2,y:-90.3},15).wait(6).to({regX:8.6,scaleX:2.083,scaleY:2.083,rotation:39.7454,x:-255.05,y:-101.9},9).wait(1).to({regY:7.6,scaleX:1.9306,scaleY:1.8755,rotation:-50.2544,x:-236.15,y:-54.65},14).wait(1));

	// dog_leg_bottom2
	this.dog2front2_1 = new lib.monsterbits65();
	this.dog2front2_1.name = "dog2front2_1";
	this.dog2front2_1.setTransform(-249.8,-42.95,2.0829,2.0829,10.6954,0,0,5,7.4);

	this.timeline.addTween(cjs.Tween.get(this.dog2front2_1).to({scaleX:2.0828,scaleY:2.0828,rotation:10.6951,y:-42.85},13).to({scaleX:2.0829,scaleY:2.0829,rotation:10.6954,y:-42.95},15).to({scaleX:2.083,scaleY:2.083,rotation:122.8833,x:-299.15,y:-109.85},1).to({scaleX:2.0829,scaleY:2.0829,rotation:138.7447,x:-290.35,y:-87.35},1).to({scaleX:2.083,scaleY:2.083,rotation:154.6045,x:-265.7,y:-70.35},1).to({rotation:147.9665,x:-241.55,y:-70.3},1).to({regX:4.9,regY:7.2,rotation:27.9654,x:-206,y:-78.7},3).to({regX:5,rotation:12.9671,x:-211.85,y:-83.15},3).to({scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-232.4,y:-67.2},1).to({regY:7.3,scaleX:2.083,scaleY:2.083,rotation:45.3042,x:-257.3,y:-63.85},1).to({rotation:30.3384,x:-304.35,y:-72.15},2).to({regY:7.4,rotation:122.8833,x:-304,y:-102.35},1).to({scaleX:2.0829,scaleY:2.0829,rotation:138.7447,x:-287.85,y:-72.45},1).to({scaleX:2.083,scaleY:2.083,rotation:154.6045,x:-264.7,y:-62.3},1).to({rotation:147.9665,x:-241.8,y:-60.5},1).to({regX:4.9,regY:7.2,rotation:27.9654,x:-206.45,y:-79.6},3).to({regX:5,rotation:12.9671,x:-211.85,y:-81.95},3).to({scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-226.7,y:-58.85},1).to({x:-229.45,y:-57.55},1).to({scaleX:2.083,scaleY:2.083,rotation:11.1637,x:-270.25,y:-61.7},2).to({rotation:67.0253,x:-287.45,y:-85.85},1).to({regY:7.4,rotation:122.8833,x:-299.15,y:-109.85},1).to({scaleX:2.0829,scaleY:2.0829,rotation:10.6954,x:-249.8,y:-42.95},1).to({regX:4.9,scaleX:2.083,scaleY:2.083,rotation:2.9688,x:-256.05,y:-34.55},15).wait(6).to({regX:5,scaleX:2.0829,scaleY:2.0829,rotation:10.6954,x:-249.8,y:-42.95},9).wait(1).to({regX:4.9,rotation:1.0528,x:-221.95,y:-44.05},5).to({regX:5,rotation:25.6942,x:-195.9,y:-58.2},9).wait(1));

	// dog_tail
	this.dog2tail = new lib.monsterbits52();
	this.dog2tail.name = "dog2tail";
	this.dog2tail.setTransform(-270,-146.7,2.0831,2.0831,-49.9757,0,0,25.7,46.5);

	this.timeline.addTween(cjs.Tween.get(this.dog2tail).to({regX:25.8,regY:46.4,scaleX:2.083,scaleY:2.083,rotation:-64.9753,x:-274.25,y:-145.95},13).to({regX:25.7,regY:46.5,scaleX:2.0831,scaleY:2.0831,rotation:-49.9757,x:-270,y:-146.7},15).to({rotation:-45,x:-271.25,y:-159.35},1).to({regX:25.8,scaleX:2.083,scaleY:2.083,rotation:-15.0007,x:-277.65,y:-155.2},7).to({regX:25.7,scaleX:2.0831,scaleY:2.0831,rotation:-29.9989,x:-278.35,y:-154.4},3).to({rotation:-45,x:-272.8,y:-158.05},4).to({regX:25.8,scaleX:2.083,scaleY:2.083,rotation:-15.0007,x:-275.75,y:-153.3},7).to({regX:25.7,scaleX:2.0831,scaleY:2.0831,rotation:-29.9989,x:-278.1,y:-151.85},3).to({rotation:-45,x:-271.25,y:-159.35},4).wait(1).to({rotation:-94.9747,x:-272.15,y:-142.65},1).to({regX:25.8,regY:46.4,scaleX:2.083,scaleY:2.083,rotation:-28.4263,x:-239.4,y:-111.75},15).to({regY:46.3,scaleX:2.0829,scaleY:2.0829,rotation:-73.4256,x:-239.55,y:-111.9},6).to({regX:25.7,regY:46.5,scaleX:2.0831,scaleY:2.0831,rotation:-94.9747,x:-272.15,y:-142.65},9).wait(1).to({regY:46.4,scaleX:2.083,scaleY:2.083,rotation:-102.6117,x:-264.55,y:-54.35},14).wait(1));

	// dog_body
	this.dog2body = new lib.monsterbits54();
	this.dog2body.name = "dog2body";
	this.dog2body.setTransform(-172.15,-116.2,2.0831,2.0831,4.2175,0,0,51.2,24.4);

	this.timeline.addTween(cjs.Tween.get(this.dog2body).to({regY:24.3,rotation:4.2172,x:-176.3,y:-115.3},13).to({regY:24.4,rotation:4.2175,x:-172.15,y:-116.2},15).to({scaleX:2.0832,scaleY:2.0832,rotation:9.1932,x:-176.35,y:-120.45},1).to({scaleX:2.0831,scaleY:2.0831,rotation:0,x:-178.3,y:-129.85},7).wait(3).to({scaleX:2.0832,scaleY:2.0832,rotation:9.1932,x:-176.35,y:-120.45},4).to({scaleX:2.0831,scaleY:2.0831,rotation:0,x:-178.3,y:-129.85},7).wait(3).to({scaleX:2.0832,scaleY:2.0832,rotation:9.1932,x:-176.35,y:-120.45},4).wait(1).to({scaleX:2.0831,scaleY:2.0831,rotation:4.2175,x:-172.15,y:-116.2},1).to({regX:51.1,rotation:-27.671,x:-145.7,y:-133.2},15).wait(6).to({regX:51.2,rotation:4.2175,x:-172.15,y:-116.2},9).to({rotation:4.2175},1).to({rotation:-24.9783,x:-164.2,y:-80},14).wait(1));

	// dog_leg_top2
	this.dog2front1_2 = new lib.monsterbits62();
	this.dog2front1_2.name = "dog2front1_2";
	this.dog2front1_2.setTransform(-107.1,-101.3,2.0831,2.0831,21.2326,0,0,8.6,7.7);

	this.timeline.addTween(cjs.Tween.get(this.dog2front1_2).to({scaleX:2.083,scaleY:2.083,rotation:17.2916,x:-111.25,y:-100.3},13).to({scaleX:2.0831,scaleY:2.0831,rotation:21.2326,x:-107.1,y:-101.3},15).to({regX:8.7,rotation:0,x:-114.75,y:-90.15},1).to({rotation:20.0746,x:-110.7,y:-101.85},1).to({regX:8.6,rotation:60.2259,x:-102.75,y:-125.45},2).to({regX:8.7,rotation:80.3024,x:-128.85,y:-114.25},1).to({scaleX:2.083,scaleY:2.083,rotation:60.4479,x:-130.9,y:-113.45},1).to({scaleX:2.0831,scaleY:2.0831,rotation:20.7413,x:-110.15,y:-114.6},2).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-24.2561,x:-98.5,y:-121.85},3).to({regY:7.7,rotation:-24.2561,x:-98.4,y:-104.85},3).to({regX:8.7,scaleX:2.0831,scaleY:2.0831,rotation:0,x:-114.75,y:-90.15},1).to({rotation:20.0746,x:-110.7,y:-101.85},1).to({regX:8.6,rotation:60.2259,x:-102.75,y:-125.45},2).to({regX:8.7,rotation:80.3024,x:-125.6,y:-118.4},1).to({rotation:20.7413,x:-110.15,y:-114.6},3).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-24.2561,x:-98.5,y:-121.85},3).to({regY:7.7,rotation:-24.2561,x:-98.4,y:-104.85},3).to({regX:8.7,scaleX:2.0831,scaleY:2.0831,rotation:0,x:-114.75,y:-90.15},1).wait(1).to({regX:8.6,rotation:21.2326,x:-107.1,y:-101.3},1).to({rotation:-23.7684,x:-86.45,y:-167.9},15).to({scaleX:2.083,scaleY:2.083,rotation:-32.5017,x:-86.5,y:-168},6).to({scaleX:2.0831,scaleY:2.0831,rotation:21.2326,x:-107.1,y:-101.3},9).to({rotation:21.2326},1).to({rotation:42.4214,x:-107.2,y:-105.55},14).wait(1));

	// dog_leg_bottom2
	this.dog2front2_2 = new lib.monsterbits65();
	this.dog2front2_2.name = "dog2front2_2";
	this.dog2front2_2.setTransform(-84.25,-47.1,2.0831,2.0831,0,0,0,5,7.2);

	this.timeline.addTween(cjs.Tween.get(this.dog2front2_2).wait(28).to({x:-80.3,y:-53},1).to({regY:7.3,scaleX:2.083,scaleY:2.083,rotation:25.86,x:-95.65,y:-62.4},1).to({regY:7.2,rotation:51.7228,x:-104.5,y:-67.85},1).to({regY:7.3,rotation:77.5825,x:-116.35,y:-80.8},1).to({regY:7.4,rotation:103.4395,x:-157.1,y:-77.15},1).to({scaleX:2.0829,scaleY:2.0829,rotation:119.3005,x:-140.9,y:-67.2},1).to({scaleX:2.083,scaleY:2.083,rotation:135.1603,x:-110.1,y:-64.75},1).to({rotation:128.5219,x:-81.9,y:-74.25},1).to({regX:4.9,regY:7.2,scaleX:2.0831,scaleY:2.0831,rotation:8.5211,x:-54.8,y:-104.25},3).to({regX:5,scaleX:2.083,scaleY:2.083,rotation:-6.4765,x:-54.65,y:-86.1},3).to({scaleX:2.0831,scaleY:2.0831,rotation:0,x:-80.3,y:-53},1).to({regY:7.3,scaleX:2.083,scaleY:2.083,rotation:25.86,x:-95.2,y:-62.4},1).to({rotation:77.5825,x:-116.4,y:-80.2},2).to({regY:7.4,rotation:103.4395,x:-153.85,y:-81.05},1).to({scaleX:2.0829,scaleY:2.0829,rotation:119.3005,x:-129.95,y:-71.05},1).to({scaleX:2.083,scaleY:2.083,rotation:135.1603,x:-104.75,y:-69.25},1).to({rotation:128.5219,x:-82.5,y:-75.15},1).to({regX:4.9,regY:7.2,scaleX:2.0831,scaleY:2.0831,rotation:8.5211,x:-55.5,y:-104.95},3).to({regX:5,scaleX:2.083,scaleY:2.083,rotation:-6.4765,x:-54.65,y:-86.1},3).to({scaleX:2.0831,scaleY:2.0831,rotation:0,x:-80.3,y:-53},1).wait(1).to({x:-84.25,y:-47.1},1).to({rotation:29.9989,x:-41.2,y:-151.5},15).to({rotation:38.2044,x:-39.95,y:-160.05},6).to({rotation:0,x:-84.25,y:-47.1},9).wait(1).to({x:-106.6,y:-46.9},14).wait(1));

	// dog_leg_top2
	this.dog2front1_3 = new lib.monsterbits62();
	this.dog2front1_3.name = "dog2front1_3";
	this.dog2front1_3.setTransform(-236.65,-112.9,2.083,2.083,30.5247,0,0,8.7,7.7);

	this.timeline.addTween(cjs.Tween.get(this.dog2front1_3).to({regX:8.6,scaleX:2.0829,scaleY:2.0829,rotation:26.78,x:-241.05,y:-111.9},13).to({regX:8.7,scaleX:2.083,scaleY:2.083,rotation:30.5247,x:-236.65,y:-112.9},15).to({rotation:99.7463,x:-251.15,y:-138.55},1).to({rotation:79.8926,x:-253.25,y:-135.1},1).to({scaleX:2.0831,scaleY:2.0831,rotation:40.1852,x:-242.4,y:-125.2},2).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-4.8118,x:-229,y:-117.4},3).to({rotation:-4.8118,x:-234.6,y:-123.1},3).to({regX:8.7,regY:7.7,scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-240.15,y:-121.25},1).to({rotation:39.5189,x:-246.55,y:-113.65},1).to({regX:8.6,scaleX:2.083,scaleY:2.083,rotation:58.7289,x:-256.45},2).to({regX:8.7,rotation:99.7463,x:-252.6,y:-135.65},1).to({scaleX:2.0831,scaleY:2.0831,rotation:40.1852,x:-242.4,y:-114.35},3).to({regX:8.8,regY:7.6,scaleX:2.083,scaleY:2.083,rotation:-4.8118,x:-229,y:-117.4},3).to({rotation:-4.8118,x:-234.6,y:-121.9},3).to({regX:8.7,regY:7.7,scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-234.45,y:-112.9},1).to({x:-237.2,y:-111.6},1).to({scaleX:2.083,scaleY:2.083,rotation:99.7463,x:-251.15,y:-138.55},4).to({rotation:30.5247,x:-236.65,y:-112.9},1).to({regX:8.6,scaleX:2.0829,scaleY:2.0829,rotation:68.5007,x:-202.15,y:-113.85},15).wait(6).to({regX:8.7,scaleX:2.083,scaleY:2.083,rotation:30.5247,x:-236.65,y:-112.9},9).to({rotation:5.8066,x:-236.55},1).to({scaleX:2.0829,scaleY:2.0829,rotation:-47.47,x:-228.6,y:-51.25},14).wait(1));

	// dog_leg_bottom2
	this.dog2front2_3 = new lib.monsterbits65();
	this.dog2front2_3.name = "dog2front2_3";
	this.dog2front2_3.setTransform(-224.65,-58.6,2.083,2.083,12.8284,0,0,5,7.4);

	this.timeline.addTween(cjs.Tween.get(this.dog2front2_3).to({regX:4.9,scaleX:2.0829,scaleY:2.0829,rotation:12.8293,x:-224.8,y:-58.7},13).to({regX:5,scaleX:2.083,scaleY:2.083,rotation:12.8284,x:-224.65,y:-58.6},15).to({rotation:147.829,x:-290.25,y:-113},1).to({scaleX:2.0829,scaleY:2.0829,rotation:138.7447,x:-278.05,y:-94.85},1).to({scaleX:2.083,scaleY:2.083,rotation:154.6045,x:-253.4,y:-77.85},1).to({rotation:147.9665,x:-229.25,y:-77.8},1).to({regX:4.9,regY:7.2,rotation:27.9654,x:-193.7,y:-86.2},3).to({regX:5,rotation:12.9671,x:-199.55,y:-90.65},3).to({scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-220.1,y:-74.7},1).to({regY:7.3,scaleX:2.083,scaleY:2.083,rotation:45.3042,x:-245,y:-71.35},1).to({regX:4.9,rotation:21.6215,x:-271.5,y:-58.75},2).to({regX:5,regY:7.4,rotation:122.8833,x:-291.7,y:-109.85},1).to({scaleX:2.0829,scaleY:2.0829,rotation:138.7447,x:-275.55,y:-79.95},1).to({scaleX:2.083,scaleY:2.083,rotation:154.6045,x:-252.4,y:-69.8},1).to({rotation:147.9665,x:-229.5,y:-68},1).to({regX:4.9,regY:7.2,rotation:27.9654,x:-194.15,y:-87.1},3).to({regX:5,rotation:12.9671,x:-199.55,y:-89.45},3).to({scaleX:2.0831,scaleY:2.0831,rotation:19.4437,x:-214.4,y:-66.35},1).to({x:-217.15,y:-65.05},1).to({scaleX:2.083,scaleY:2.083,rotation:11.1637,x:-257.95,y:-69.2},2).to({regY:7.3,scaleX:2.0829,scaleY:2.0829,rotation:79.4974,x:-277.5,y:-91.1},1).to({regY:7.4,scaleX:2.083,scaleY:2.083,rotation:147.829,x:-290.25,y:-113},1).to({rotation:12.8284,x:-224.65,y:-58.6},1).to({rotation:12.8284},15).wait(15).to({rotation:-10.8975,x:-205.25,y:-69.6},1).to({regX:4.9,scaleX:2.0829,scaleY:2.0829,rotation:9.582,x:-189.3,y:-61.25},5).to({regX:5,scaleX:2.083,scaleY:2.083,rotation:12.8284,x:-179.15,y:-51.85},9).wait(1));

	// Layer_3
	this.instance = new lib.monsterbits96();
	this.instance.setTransform(-170.65,-6.75,1,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(105));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-411.4,-347.7,481.59999999999997,382.5);


(lib.Character8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":50,"lose":85};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_49 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_84 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(21).call(this.frame_49).wait(35).call(this.frame_84).wait(20).call(this.frame_104).wait(1));

	// Layer_6
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-242.05,-273.9);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(105));

	// Layer_4
	this.instance = new lib.monsterbits70();
	this.instance.setTransform(-108.05,-236.75,1,1,0,0,0,9.8,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:-234.1},15).to({y:-236.75},13).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:42.1587,x:-108.15,y:-236.7},10).to({regX:9.7,regY:5.4,rotation:-28.1348,x:-108.1,y:-236.9},6).to({regX:9.8,regY:5.5,scaleX:1,scaleY:1,rotation:0,x:-108.05,y:-236.75},4).to({y:-215.3},1).to({y:-236.75},17).wait(7).to({y:-215.3},10).wait(1).to({scaleY:0.7698,x:-105.5,y:-105.55},11).to({regY:5.4,scaleX:0.7201,scaleY:0.494,rotation:-63.7381,x:-114.05,y:-60.5},4).to({regY:5.5,scaleX:0.5663,scaleY:0.3411,rotation:0,x:-103.65,y:-25.55},4).wait(1));

	// Layer_5
	this.instance_1 = new lib.monsterbits69();
	this.instance_1.setTransform(-108.05,-236.7,1,1,0,0,0,83.3,71.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:2.4513,y:-233.3},15).to({rotation:0,y:-236.7},13).wait(1).to({regY:71.9,rotation:6.7325,y:-236.65},10).to({regY:71.8,rotation:0,y:-236.7},10).to({y:-215.25},1).to({rotation:-14.9992,y:-239.3},17).to({regX:83.4,rotation:-8.8233,y:-238.25},7).to({regX:83.3,rotation:0,y:-215.25},10).wait(1).to({rotation:7.4814,x:-103.65,y:-23.4},19).wait(1));

	// Layer_8
	this.instance_2 = new lib.monsterbits71();
	this.instance_2.setTransform(-24.8,-25.7,1,1,0,0,0,12.1,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(29).to({rotation:4.5634,x:-158.95,y:-25.75},10).to({regX:12,scaleX:0.9999,scaleY:0.9999,rotation:17.3439,x:-129.35,y:-31.5},1).to({regY:5.7,rotation:30.1234,x:-100.8,y:-35.5},1).to({regY:5.6,rotation:42.9043,x:-76.2,y:-42.9},1).to({regX:11.9,rotation:34.2122,x:-51.55,y:-58.4},1).to({regX:12,rotation:25.5186,x:-29.95,y:-74},1).to({scaleX:1,scaleY:1,rotation:16.8248,x:-11.6,y:-89.65},1).to({regY:5.5,rotation:8.4123,x:-15.75,y:-57.85},2).to({regX:12.1,regY:5.6,rotation:0,x:-24.8,y:-25.7},2).wait(36).to({x:-84,y:-38.55},19).wait(1));

	// Layer_11
	this.instance_3 = new lib.monsterbits72();
	this.instance_3.setTransform(-114.1,-207.9,0.5076,1.0634,-29.9688,0,0,35.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regY:-0.2,scaleX:0.505,scaleY:1.0472,rotation:0,skewX:-30.4801,skewY:-29.4619,x:-114.15,y:-204.3},15).to({regY:-0.1,scaleX:0.5076,scaleY:1.0634,rotation:-29.9688,skewX:0,skewY:0,x:-114.1,y:-207.9},13).wait(1).to({scaleX:0.7159,scaleY:1.0283,rotation:2.6851,x:-132.25,y:-219.9},10).to({scaleX:0.7917,scaleY:0.8998,rotation:-21.9126,x:-118.3,y:-209.3},3).to({regX:35.2,scaleX:0.8676,scaleY:0.7713,rotation:-46.5134,x:-100.2,y:-207.7},3).to({regX:35.1,scaleX:0.5076,scaleY:1.0634,rotation:-29.9688,x:-114.1,y:-207.9},4).to({regY:-0.2,scaleX:0.495,scaleY:0.9824,rotation:0,skewX:-32.7314,skewY:-27.3517,x:-114.15,y:-189.15},1).to({regY:-0.1,scaleX:0.5076,scaleY:1.0634,rotation:-29.9688,skewX:0,skewY:0,x:-114.1,y:-207.9},17).wait(7).to({regY:-0.2,scaleX:0.495,scaleY:0.9824,rotation:0,skewX:-32.7314,skewY:-27.3517,x:-114.15,y:-189.15},10).wait(1).to({regX:35,regY:-0.4,scaleX:0.4835,scaleY:0.7883,skewX:-35.552,skewY:-15.0261,x:-112.35,y:-150.75},4).to({regY:-0.5,scaleX:0.4337,scaleY:0.6239,skewX:-41.8009,skewY:-9.9123,x:-113.95,y:-122.45},3).to({regX:35.1,regY:-0.7,scaleX:0.3638,scaleY:0.4201,skewX:-50.4939,skewY:-3.4528,x:-109.6,y:-84.85},4).to({regX:35.2,regY:-1.5,scaleX:0.3841,scaleY:0.3509,skewX:-51.5488,skewY:3.0671,x:-106.15,y:-74.6},2).to({regX:35,regY:-0.6,scaleX:0.4021,scaleY:0.3413,skewX:-65.5009,skewY:-3.3155,x:-117.85,y:-63.95},2).to({regX:35.6,regY:-0.7,scaleX:0.4404,scaleY:0.2625,skewX:-80.5065,skewY:-3.182,x:-120,y:-38.35},4).wait(1));

	// Layer_15
	this.instance_4 = new lib.monsterbits70();
	this.instance_4.setTransform(-108.15,-242.85,0.9999,0.9999,42.1587,0,0,9.8,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({y:-240.2},15).to({y:-242.85},13).wait(1).to({regX:9.7,regY:5.4,rotation:-28.1348,x:-108.1,y:-243.05},6).to({regX:9.8,regY:5.5,scaleX:1,scaleY:1,rotation:0,x:-108.05,y:-242.9},4).to({scaleX:0.9999,scaleY:0.9999,rotation:42.1587,x:-108.15,y:-242.85},10).to({y:-221.4},1).to({y:-242.85},17).wait(7).to({y:-221.4},10).wait(1).to({regX:9.7,scaleX:0.9998,scaleY:0.9614,rotation:38.6706,x:-99.7,y:-183.15},4).to({scaleY:0.9173,rotation:34.6842,x:-100.9,y:-148.35},3).to({regY:5.4,scaleY:0.8587,rotation:29.3635,x:-105.95,y:-111.15},4).to({regX:9.6,scaleX:0.7314,scaleY:0.5906,rotation:56.2044,x:-105.2,y:-71.95},4).to({regX:9.7,scaleX:0.6038,scaleY:0.4566,rotation:-17.841,x:-104.2,y:-30.85},4).wait(1));

	// Layer_13
	this.instance_5 = new lib.monsterbits71();
	this.instance_5.setTransform(-158.95,-31.9,1,1,4.5634,0,0,12.1,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(29).to({regX:12,regY:5.5,scaleX:0.9999,scaleY:0.9999,rotation:17.3439,x:-129.35,y:-37.75},1).to({regY:5.7,rotation:30.1234,x:-100.8,y:-41.65},1).to({regY:5.6,rotation:42.9043,x:-76.2,y:-49.05},1).to({regX:11.9,rotation:34.2122,x:-51.55,y:-64.55},1).to({regX:12,rotation:25.5186,x:-29.95,y:-80.15},1).to({scaleX:1,scaleY:1,rotation:16.8248,x:-11.6,y:-95.8},1).to({regY:5.5,rotation:8.4123,x:-15.75,y:-64},2).to({regX:12.1,regY:5.6,rotation:0,x:-24.8,y:-31.85},2).to({rotation:4.5634,x:-158.95,y:-31.9},10).wait(36).to({regX:12,scaleY:0.7644,rotation:4.5628,x:-125.95,y:-27.9},19).wait(1));

	// Layer_14
	this.instance_6 = new lib.monsterbits72();
	this.instance_6.setTransform(-132.25,-226.05,0.7159,1.0283,2.6851,0,0,35.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({scaleY:1.0075,rotation:0,skewX:2.7406,skewY:2.6291,y:-222},15).to({scaleY:1.0283,rotation:2.6851,skewX:0,skewY:0,y:-226.05},13).wait(1).to({scaleX:0.7917,scaleY:0.8998,rotation:-21.9126,x:-118.3,y:-215.45},3).to({regX:35.2,scaleX:0.8676,scaleY:0.7713,rotation:-46.5134,x:-100.2,y:-213.85},3).to({regX:35.1,scaleX:0.5076,scaleY:1.0634,rotation:-29.9688,x:-114.1,y:-214.05},4).to({scaleX:0.7159,scaleY:1.0283,rotation:2.6851,x:-132.25,y:-226.05},10).to({scaleX:0.7158,scaleY:0.9227,rotation:0,skewX:2.9926,skewY:2.4082,y:-205.4},1).to({scaleX:0.7159,scaleY:1.0283,rotation:2.6851,skewX:0,skewY:0,y:-226.05},17).wait(7).to({scaleX:0.7158,scaleY:0.9227,rotation:0,skewX:2.9926,skewY:2.4082,y:-205.4},10).wait(1).to({scaleX:0.7156,scaleY:0.7516,skewX:7.8209,skewY:1.9552,x:-121.85,y:-164.85},4).to({regX:35,regY:-0.2,scaleX:0.6176,scaleY:0.5381,skewX:7.9449,skewY:-1.8802,x:-119.95,y:-129.6},3).to({regX:34.9,scaleX:0.6501,scaleY:0.3954,skewX:13.9386,skewY:-1.1674,x:-108.65,y:-100.7},4).to({regX:34.8,regY:-0.4,scaleX:0.4437,scaleY:0.2528,skewX:19.9346,skewY:-0.4532,x:-106.35,y:-71.7},4).to({regX:35.1,regY:-0.7,scaleX:0.7151,scaleY:0.1102,skewX:25.9298,skewY:0.258,x:-98.5,y:-42.7},4).wait(1));

	// Layer_12
	this.instance_7 = new lib.monsterbits73();
	this.instance_7.setTransform(-132.15,-248.55,0.9999,0.9999,13.6189,0,0,9.8,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({y:-245.9},15).to({y:-248.55},13).wait(1).to({scaleX:1,scaleY:1,rotation:21.5887,x:-132.1},6).to({rotation:6.5885,y:-248.6},4).to({scaleX:0.9999,scaleY:0.9999,rotation:13.6189,x:-132.15,y:-248.55},10).to({y:-227.1},1).to({x:-133.15,y:-245.9},17).to({x:-132.8,y:-247.05},7).to({x:-132.15,y:-227.1},10).wait(1).to({scaleY:0.5835,rotation:13.6187,x:-122.85,y:-35.4},19).wait(1));

	// Layer_16
	this.instance_8 = new lib.monsterbits71();
	this.instance_8.setTransform(-105.3,-31.95,1,1,2.7367,0,0,12.1,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(29).to({x:-159.05},6).to({regX:12,regY:5.5,scaleX:0.9999,scaleY:0.9999,rotation:24.4837,x:-96.9,y:-60.1},4).to({rotation:-1.3886,x:-74.05,y:-34.05},6).to({regX:12.1,regY:5.6,scaleX:1,scaleY:1,rotation:2.7367,x:-105.3,y:-31.95},4).wait(36).to({regY:5.5,scaleX:0.7416,scaleY:0.7416,rotation:2.7359,y:-24.75},19).wait(1));

	// Layer_17
	this.instance_9 = new lib.monsterbits72();
	this.instance_9.setTransform(-144.35,-222.85,0.6325,1.0422,-15.892,0,0,35,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({scaleX:0.6316,scaleY:1.0227,rotation:0,skewX:-16.2043,skewY:-15.5809,y:-218.85},15).to({scaleX:0.6325,scaleY:1.0422,rotation:-15.892,skewX:0,skewY:0,y:-222.85},13).wait(1).to({regY:-0.4,scaleY:1.0226,rotation:-0.8584,x:-146.6,y:-225.2},6).to({regX:34.8,regY:-0.5,scaleX:0.6324,scaleY:0.8734,rotation:-22.3122,x:-142.15,y:-220.65},4).to({scaleX:0.6325,scaleY:1.0668,rotation:-24.6368,x:-143.75,y:-222.6},6).to({regX:35,regY:-0.3,scaleY:1.0422,rotation:-15.892,x:-144.35,y:-222.85},4).to({scaleX:0.6279,scaleY:0.9434,rotation:0,skewX:-17.6077,skewY:-14.324,y:-202.5},1).to({scaleX:0.6325,scaleY:1.0422,rotation:-15.892,skewX:0,skewY:0,y:-222.85},17).wait(7).to({scaleX:0.6279,scaleY:0.9434,rotation:0,skewX:-17.6077,skewY:-14.324,y:-202.5},10).wait(1).to({regX:34.8,regY:-0.4,scaleX:0.6238,scaleY:0.7949,skewX:-19.1921,skewY:-1.9233,x:-139.45,y:-168.55},4).to({regX:34.9,regY:-0.5,scaleX:0.5494,scaleY:0.605,skewX:-25.1103,skewY:2.6473,x:-139.55,y:-135.45},3).to({regY:-0.7,scaleX:0.5691,scaleY:0.457,skewX:-27.3042,skewY:14.4379,x:-132.85,y:-102.35},4).to({regX:34.6,regY:-1.2,scaleX:0.3999,scaleY:0.2612,skewX:-46.0958,skewY:9.6262,x:-130.65,y:-61.4},4).to({regY:-1.5,scaleX:0.4245,scaleY:0.2103,skewX:-51.7272,skewY:10.9925,x:-127.95,y:-47.1},2).to({regX:35,regY:-0.2,scaleX:0.6086,scaleY:0.2384,skewX:-71.2867,skewY:-1.5718,x:-119.1,y:-35.8},2).wait(1));

	// Layer_18
	this.instance_10 = new lib.monsterbits96();
	this.instance_10.setTransform(-97,3.05,0.67,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(105));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-258.3,-326.5,322.70000000000005,371.1);


(lib.Character7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":50,"lose":84};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_49 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_83 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_94 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(21).call(this.frame_49).wait(34).call(this.frame_83).wait(11).call(this.frame_94).wait(1));

	// Layer_6
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-254.45,-260.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(95));

	// Layer_5
	this.instance = new lib.monsterbits38();
	this.instance.setTransform(-109.3,-166.4,1.3283,1.3283,-50.2192,0,0,23.5,10);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:9.9,scaleX:1.3282,scaleY:1.3282,rotation:-50.2191,x:-121.4,y:-171.25},15).to({regY:10,scaleX:1.3283,scaleY:1.3283,rotation:-50.2192,x:-109.3,y:-166.4},13).to({regX:23.4,regY:10.1,rotation:4.2684,x:-103.7,y:-204.5},1).to({regY:10.2,scaleX:1.3282,scaleY:1.3282,rotation:-29.4387,x:-107.7,y:-199.8},6).to({regX:23.3,regY:10.1,scaleX:1.3283,scaleY:1.3283,rotation:-38.2563,x:-100.75,y:-161.8},4).to({regX:23.4,rotation:4.2684,x:-103.7,y:-204.5},10).to({rotation:-32.178,x:-133.9,y:-279.45},1).to({regY:10.2,scaleX:1.3282,scaleY:1.3282,rotation:-142.9462,x:-136.4,y:-242.65},17).to({regY:10.1,scaleX:1.3283,scaleY:1.3283,rotation:-32.178,x:-133.9,y:-279.45},16).to({rotation:-10.7307,x:-90.3,y:-242.45},1).to({regX:23.5,regY:10,rotation:-50.2192,x:-109.3,y:-166.4},10).wait(1));

	// Symbol_56
	this.instance_1 = new lib.monsterbits39();
	this.instance_1.setTransform(-17.7,-111.8,1.3283,1.3283,-25.966,0,0,42.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.3282,scaleY:1.3282,rotation:-27.7541,x:-20.25,y:-111.7},3).to({regX:42.8,regY:19.7,rotation:-34.9036,x:-30.6,y:-111.45},12).to({regX:42.7,regY:19.8,scaleX:1.3283,scaleY:1.3283,rotation:-25.966,x:-17.7,y:-111.8},13).to({regX:42.8,regY:19.9,rotation:-6.4611,x:-94.8,y:-113.25},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-36.933,x:-73.45,y:-122.1},3).to({regY:19.8,rotation:-67.405,x:-52.25,y:-131.4},3).to({regX:42.6,regY:19.9,scaleX:1.3283,scaleY:1.3283,rotation:-3.217,x:-21.4,y:-98.7},4).to({regX:42.8,rotation:-6.4611,x:-94.8,y:-113.25},10).to({rotation:-42.9076,x:-72.45,y:-211.35},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-74.8826,x:-27,y:-264.05},8).to({rotation:-90.8676,x:-40.45,y:-303.3},4).to({regY:19.8,rotation:-101.6209,x:-92.4,y:-334.05},5).to({regX:42.9,rotation:-86.9437,x:-49.95,y:-303.5},4).to({rotation:-72.2651,x:-27,y:-272.75},4).to({regX:42.8,regY:19.9,scaleX:1.3283,scaleY:1.3283,rotation:-42.9076,x:-72.45,y:-211.35},8).to({rotation:-21.4599,x:-58.1,y:-156.6},1).to({regX:42.7,regY:19.8,rotation:-25.966,x:-17.7,y:-111.8},10).wait(1));

	// Symbol_55
	this.instance_2 = new lib.monsterbits40();
	this.instance_2.setTransform(-10.15,-19.4,1.3283,1.3283,-9.2046,0,0,43,9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:42.9,regY:9.4,rotation:-15.6625,x:-8.6,y:-22.25},15).to({regX:43,regY:9.5,rotation:-9.2046,x:-10.15,y:-19.4},13).to({regY:9.7,rotation:-6.4611,x:-122.45,y:-31.1},1).to({rotation:-6.7338,x:13.4,y:-68.05},6).to({rotation:6.7423,x:-45.85,y:-16.5},4).to({rotation:-6.4611,x:-122.45,y:-31.1},10).to({rotation:-42.9076,x:-45.95,y:-128.8},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-71.1425,x:46.05,y:-212.8},8).to({rotation:-85.2592,x:46.95,y:-267.1},4).to({regY:9.6,rotation:-93.6741,x:2.75,y:-314.45},5).to({rotation:-80.9836,x:34.7,y:-257.85},4).to({regX:43.1,rotation:-68.291,x:45.95,y:-215},4).to({regX:43,regY:9.7,scaleX:1.3283,scaleY:1.3283,rotation:-42.9076,x:-45.95,y:-128.8},8).to({rotation:-21.4599,x:-63.55,y:-70.05},1).to({regY:9.5,rotation:-9.2046,x:-10.15,y:-19.4},10).wait(1));

	// Symbol_59
	this.instance_3 = new lib.monsterbits41();
	this.instance_3.setTransform(-127.5,-39.25,1.3284,1.3284,-92.8972,0,0,40,16.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:39.9,regY:16.7,scaleX:1.3283,scaleY:1.3283,rotation:-95.3687,x:-130.95,y:-37.6},15).to({regX:40,regY:16.8,scaleX:1.3284,scaleY:1.3284,rotation:-92.8972,x:-127.5,y:-39.25},13).to({regX:39.9,regY:16.9,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-228.85,y:-65.85},1).to({regX:39.8,scaleX:1.3282,scaleY:1.3282,rotation:-22.6895,x:-240,y:-63.2},3).to({regX:39.6,rotation:9.4051,x:-251,y:-92.1},3).to({regX:39.8,regY:17,scaleX:1.3283,scaleY:1.3283,rotation:33.4162,x:-261.4,y:-125},4).to({regX:39.6,regY:17.1,scaleX:1.3282,scaleY:1.3282,rotation:-83.3435,x:-213.1,y:-86.85},4).to({regX:39.9,regY:16.9,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-228.85,y:-65.85},6).to({x:-171.4},1).to({regY:16.8,scaleX:1.3282,scaleY:1.3282,rotation:-43.7963,x:-163.2,y:-65.15},17).to({regY:16.9,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-171.4,y:-65.85},16).to({rotation:-69.7858,x:-175.35,y:-76.15},1).to({regX:40,regY:16.8,scaleX:1.3284,scaleY:1.3284,rotation:-92.8972,x:-127.5,y:-39.25},10).wait(1));

	// Symbol_58
	this.instance_4 = new lib.monsterbits42();
	this.instance_4.setTransform(-173.6,-37.8,1.3283,1.3283,-129.2604,0,0,27.6,18.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:-125.0491,x:-179.9,y:-39.55},15).to({rotation:-129.2604,x:-173.6,y:-37.8},13).to({regX:27.5,regY:18.7,rotation:-54.7864,x:-250.65,y:-104.8},1).to({regX:27.4,regY:18.8,scaleX:1.3282,scaleY:1.3282,rotation:-17.7047,x:-232.55,y:-106.4},3).to({regY:18.7,scaleX:1.3281,scaleY:1.3281,rotation:4.942,x:-226.3,y:-131},3).to({regY:18.9,scaleX:1.3283,scaleY:1.3283,rotation:33.4162,x:-224.85,y:-146.8},4).to({scaleX:1.3282,scaleY:1.3282,rotation:-47.041,x:-235.2,y:-129.8},4).to({regX:27.5,regY:18.7,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-250.65,y:-104.8},6).to({x:-193.2},1).to({rotation:-70.7277,x:-192.9,y:-106.1},17).to({rotation:-54.7864,x:-193.2,y:-104.8},16).to({rotation:-69.7858,x:-206.45,y:-108.1},1).to({regX:27.6,regY:18.8,rotation:-129.2604,x:-173.6,y:-37.8},10).wait(1));

	// Symbol_60
	this.instance_5 = new lib.monsterbits43();
	this.instance_5.setTransform(-99.2,11.3,1.3284,1.3284,0,0,0,12.9,9.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({scaleX:1.3283,scaleY:1.3283,rotation:-7.2493,x:-98.4,y:10.5},15).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-99.2,y:11.3},13).to({regX:12.8,regY:9.2,scaleX:1.3283,scaleY:1.3283,rotation:-9.786,x:-231,y:-10.45},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-8.4218,x:-269.45,y:-14.6},3).to({regY:9.3,rotation:82.9396,x:-302.35,y:-63.7},3).to({regY:9.2,rotation:63.4161,x:-315.3,y:-123.85},4).to({regX:12.7,regY:9.3,rotation:17.2744,x:-267,y:-57.75},2).to({rotation:-5.7913,x:-227.5,y:-40.9},1).to({regY:9.2,rotation:-28.8632,x:-187.8,y:-37.3},1).to({regX:12.8,scaleX:1.3283,scaleY:1.3283,rotation:-9.786,x:-231,y:-10.45},6).to({rotation:-9.786,x:-173.55},1).wait(33).to({regX:12.7,regY:9.1,rotation:-24.7854,x:-163.25,y:-22.1},1).to({regX:12.9,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-99.2,y:11.3},10).wait(1));

	// Layer_14
	this.instance_6 = new lib.monsterbits44();
	this.instance_6.setTransform(-70.85,-193.3,1.3283,1.3283,-23.4435,0,0,9.9,30.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regY:30.1,rotation:-32.6993,x:-92.6,y:-200.4},15).to({regY:30.2,rotation:-23.4435,x:-70.85,y:-193.3},13).to({regX:9.8,rotation:18.7295,x:-91.85,y:-197.4},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-13.9073,x:-58.65,y:-197},6).to({scaleX:1.3283,scaleY:1.3283,rotation:-22.0131,x:-28.3,y:-150.35},4).to({rotation:18.7295,x:-91.85,y:-197.4},10).to({rotation:-17.7166,x:-120.15,y:-280.8},1).to({regX:9.7,regY:30.1,scaleX:1.3282,scaleY:1.3282,rotation:12.5028,x:-73.05,y:-256.5},17).to({regX:9.8,regY:30.2,scaleX:1.3283,scaleY:1.3283,rotation:-17.7166,x:-120.15,y:-280.8},16).to({rotation:3.73,x:-77,y:-238.65},1).to({regX:9.9,rotation:21.556,x:-70.75,y:-186.2},10).wait(1));

	// Layer_15
	this.instance_7 = new lib.monsterbits45();
	this.instance_7.setTransform(-97.8,-187,1.3283,1.3283,-15,0,0,112,19.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regY:19.4,rotation:-19.2222,x:-112.3,y:-194.2},15).to({regY:19.6,rotation:-15,x:-97.8,y:-187},13).to({rotation:12.9296,x:-115.95,y:-208.25},1).to({regX:111.9,scaleX:1.3282,scaleY:1.3282,rotation:26.029,x:-80.55,y:-202.9},6).to({regX:112,regY:19.7,scaleX:1.3283,scaleY:1.3283,rotation:48.4153,x:-46.9,y:-157.9},4).to({regY:19.6,rotation:12.9296,x:-115.95,y:-208.25},10).to({regX:111.9,rotation:-23.5165,x:-146,y:-275.15},1).to({regY:19.5,rotation:-14.2843,x:-125.75,y:-265.75},17).to({regY:19.6,rotation:-23.5165,x:-146,y:-275.15},16).to({regX:112,rotation:-2.0691,x:-103.1,y:-242.9},1).to({rotation:-15,x:-97.8,y:-187},10).wait(1));

	// Symbol_59
	this.instance_8 = new lib.monsterbits41();
	this.instance_8.setTransform(-94.8,-52,1.3283,1.3283,-67.4749,0,0,37.1,21);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regY:20.9,rotation:-67.4754,x:-98.4},15).to({regY:21,rotation:-67.4749,x:-94.8},13).to({regX:37,regY:21.2,rotation:-52.2275,x:-214.15,y:-60.3},1).to({regX:36.9,scaleX:1.3282,scaleY:1.3282,rotation:-21.631,x:-249.3,y:-66.75},3).to({rotation:8.9643,x:-275.8,y:-113.3},3).to({regX:37,rotation:63.4155,x:-278.35,y:-147.25},4).to({regY:21.1,rotation:-87.8424,x:-225.05,y:-88.35},4).to({regY:21.2,scaleX:1.3283,scaleY:1.3283,rotation:-52.2275,x:-214.15,y:-60.3},6).to({regY:21.1,scaleX:1.3282,scaleY:1.3282,rotation:-43.233,x:-200.35,y:-70.1},1).to({rotation:-43.2329,x:-200.4},17).to({rotation:-43.233,x:-200.35},16).to({rotation:-67.2267,x:-159.8,y:-74.6},1).to({regX:37.1,regY:21,scaleX:1.3283,scaleY:1.3283,rotation:-67.4749,x:-94.8,y:-52},10).wait(1));

	// Symbol_58
	this.instance_9 = new lib.monsterbits42();
	this.instance_9.setTransform(-117.45,-71.95,1.3283,1.3283,14.9992,0,0,20.8,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(28).to({regX:20.7,rotation:-35.4983,x:-225,y:-80.05},1).to({scaleX:1.3281,scaleY:1.3281,rotation:-17.4216,x:-246.35,y:-101.65},3).to({regY:30.8,rotation:60.6552,x:-248,y:-122.8},3).to({scaleX:1.3282,scaleY:1.3282,rotation:63.4155,x:-247.2,y:-147.95},4).to({rotation:42.2737,x:-243.05,y:-134.95},1).to({regY:30.9,rotation:-21.1499,x:-230.25,y:-111.35},3).to({regY:30.7,scaleX:1.3283,scaleY:1.3283,rotation:-35.4983,x:-225,y:-80.05},6).to({scaleX:1.3282,scaleY:1.3282,rotation:-188.2111,x:-200.1,y:-97.3},1).to({regY:30.8,rotation:-188.2113,x:-200.15,y:-97.45},17).to({regY:30.7,x:-200.1,y:-97.3},16).to({scaleX:1.3283,scaleY:1.3283,rotation:-50.4976,x:-175.3,y:-90.8},1).to({regX:20.8,rotation:14.9992,x:-117.45,y:-71.95},10).wait(1));

	// Symbol_60
	this.instance_10 = new lib.monsterbits43();
	this.instance_10.setTransform(-85.75,-9.3,1.3283,1.3283,0,0,0,18.2,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regY:3.5,rotation:-9.5514,y:-9.4},15).to({regY:3.6,rotation:0,y:-9.3},13).to({rotation:-9.786,x:-211.7,y:-22.05},1).to({regX:18.1,regY:3.7,scaleX:1.3282,scaleY:1.3282,rotation:0.5753,x:-273.2,y:-32.75},3).to({regY:3.9,rotation:70.9391,x:-312.1,y:-92.95},3).to({regX:18.2,regY:3.8,rotation:108.4137,x:-311.7,y:-165.05},4).to({regY:3.9,rotation:18.7742,x:-276.35,y:-89.85},2).to({rotation:3.954,x:-235.75,y:-62.1},1).to({regY:3.8,rotation:-10.8647,x:-195,y:-47.75},1).to({regY:3.6,scaleX:1.3283,scaleY:1.3283,rotation:-9.786,x:-211.7,y:-22.05},6).to({x:-213.6,y:-30},1).wait(33).to({rotation:-24.7854,x:-147.35,y:-38.25},1).to({rotation:0,x:-85.75,y:-9.3},10).wait(1));

	// Symbol_57
	this.instance_11 = new lib.monsterbits38();
	this.instance_11.setTransform(-34.95,-148.35,1.3283,1.3283,-32.7658,0,0,34.4,50.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({regY:50.8,scaleX:1.3282,scaleY:1.3282,rotation:-32.765,x:-39.5,y:-148.45},15).to({regY:50.9,scaleX:1.3283,scaleY:1.3283,rotation:-32.7658,x:-34.95,y:-148.35},13).to({regX:34.2,rotation:4.259,x:-101.5,y:-153},1).to({regY:51,scaleX:1.3282,scaleY:1.3282,rotation:-28.5342,x:-59,y:-166.7},6).to({rotation:-36.7431,x:-29.75,y:-130.1},4).to({regY:50.9,scaleX:1.3283,scaleY:1.3283,rotation:4.259,x:-101.5,y:-153},10).to({rotation:-32.187,y:-239.3},1).to({regX:34.3,regY:50.8,scaleX:1.3282,scaleY:1.3282,rotation:-89.9289,x:-71.35,y:-223.15},17).to({regX:34.2,regY:50.9,scaleX:1.3283,scaleY:1.3283,rotation:-32.187,x:-101.5,y:-239.3},16).to({rotation:-10.7398,x:-74.85,y:-193.2},1).to({regX:34.4,rotation:-32.7658,x:-34.95,y:-148.35},10).wait(1));

	// Symbol_56
	this.instance_12 = new lib.monsterbits39();
	this.instance_12.setTransform(-10.15,-67.45,1.3283,1.3283,-9.2079,0,0,36.4,52.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({rotation:-9.9543,y:-67.5},3).to({rotation:-12.9403,y:-67.45},12).to({rotation:-9.2079},13).to({rotation:4.259,x:-110.15,y:-85.25},1).to({regX:36.2,scaleX:1.3282,scaleY:1.3282,rotation:-79.9806,x:1.75,y:-130.2},6).to({regX:36.4,scaleX:1.3283,scaleY:1.3283,rotation:-27.5356,x:5.6,y:-77.8},4).to({rotation:4.259,x:-110.15,y:-85.25},10).to({rotation:-32.187,x:-68.2,y:-179.7},1).to({regX:36.5,regY:52,scaleX:1.3282,scaleY:1.3282,rotation:-82.9558,x:14.8,y:-225.45},17).to({regX:36.4,regY:52.1,scaleX:1.3283,scaleY:1.3283,rotation:-32.187,x:-68.2,y:-179.7},16).to({rotation:-10.7398,x:-65.65,y:-125.55},1).to({rotation:-9.2079,x:-10.15,y:-67.45},10).wait(1));

	// Symbol_55
	this.instance_13 = new lib.monsterbits40();
	this.instance_13.setTransform(-11.95,-31.8,1.3283,1.3283,0,0,0,42.9,9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({rotation:-4.7273,x:-8.65,y:-34.6},15).to({rotation:0,x:-11.95,y:-31.8},13).to({regX:43,regY:9.6,rotation:4.259,x:-143.45,y:-39.95},1).to({regX:42.8,scaleX:1.3282,scaleY:1.3282,rotation:-38.7683,x:35.9,y:-97.9},6).to({regX:42.9,regY:9.7,rotation:-12.5348,x:0.85,y:-30.35},4).to({regX:43,regY:9.6,scaleX:1.3283,scaleY:1.3283,rotation:4.259,x:-143.45,y:-39.95},10).to({regY:9.5,rotation:-32.187,x:-68.15,y:-123.6},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-82.955,x:51.8,y:-194.85},17).to({scaleX:1.3283,scaleY:1.3283,rotation:-32.187,x:-68.15,y:-123.6},16).to({regY:9.6,rotation:-10.7398,x:-86.1,y:-73.2},1).to({regX:42.9,regY:9.5,rotation:0,x:-11.95,y:-31.8},10).wait(1));

	// Layer_4
	this.instance_14 = new lib.monsterbits96();
	this.instance_14.setTransform(-208.3,-2.45,0.9099,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(95));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-427.4,-387.5,518.3,426.6);


(lib.Character6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":50,"lose":85};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_49 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_84 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(21).call(this.frame_49).wait(35).call(this.frame_84).wait(20).call(this.frame_104).wait(1));

	// Layer_5
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-252.05,-286.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(105));

	// topleg
	this.instance = new lib.monsterbits16();
	this.instance.setTransform(-95.45,-177.75,1,1,0,0,0,114.9,22.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-97.95,y:-175.75},15).to({x:-95.45,y:-177.75},13).wait(1).to({regY:22.1,rotation:10.8598,x:-95.4,y:-177.85},3).to({regY:22.2,rotation:-9.6584,x:-95.55,y:-177.75},4).to({rotation:-31.7033,x:-95.5},2).to({regY:22.1,rotation:-12.6436,x:-95.4,y:-177.8},3).to({regY:21.9,scaleX:0.9999,scaleY:0.9999,rotation:0.8359,x:-95.3,y:-178},3).to({regY:22.2,scaleX:1,scaleY:1,rotation:0,x:-95.45,y:-177.75},5).wait(1).to({regY:22.1,rotation:-13.915,x:-66.45,y:-206},17).to({regY:22.2,rotation:0,x:-95.45,y:-177.75},17).wait(1).to({rotation:16.5001,x:-99.9,y:-134.5},6).to({regX:114.8,regY:22.1,scaleX:0.9999,scaleY:0.9999,rotation:19.6848,x:-103.6,y:-98.7},5).to({regX:114.9,regY:22.2,scaleX:1,scaleY:1,rotation:4.7563,x:-109.45,y:-40.9},8).wait(1));

	// BODY
	this.instance_1 = new lib.monsterbits17();
	this.instance_1.setTransform(-95.4,-177.7,1,1,0,0,0,60.4,142);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-2.7226,x:-97.9,y:-175.7},15).to({rotation:0,x:-95.4,y:-177.7},13).wait(1).to({regX:60.3,rotation:-9.6999,x:-95.45},9).to({regX:60.4,rotation:0,x:-95.4},11).wait(1).to({regY:141.9,rotation:-14.9992,x:-66.35,y:-205.95},17).to({regY:142,rotation:0,x:-95.4,y:-177.7},17).wait(1).to({regX:60.3,rotation:-14.4904,x:-121.95,y:-17.7},19).wait(1));

	// midLeg
	this.instance_2 = new lib.monsterbits13();
	this.instance_2.setTransform(-189.35,-173.95,1,1,0,0,0,49.1,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:-191.85,y:-171.95},15).to({x:-189.35,y:-173.95},13).wait(1).to({regX:49.2,regY:4,scaleX:0.9999,scaleY:0.9999,rotation:-56.0357,x:-188.8,y:-190.65},3).to({regX:49.1,regY:4.2,scaleX:1,scaleY:1,rotation:-76.4086,x:-187.4,y:-156.35},4).to({rotation:-78.9541,x:-173.3,y:-124.35},2).to({regX:49,scaleX:0.9999,scaleY:0.9999,rotation:-58.6512,x:-186.85,y:-153.45},3).to({regX:49.1,regY:4.1,rotation:-36.6558,x:-190.65,y:-176},3).to({regY:4.2,scaleX:1,scaleY:1,rotation:0,x:-189.35,y:-173.95},5).wait(1).to({regX:49,rotation:3.4817,x:-159.25,y:-180.05},17).to({regX:49.1,rotation:0,x:-189.35,y:-173.95},17).wait(1).to({rotation:-40.3515,x:-195.35,y:-157.95},6).to({regY:4.1,scaleX:0.9999,scaleY:0.9999,rotation:-51.1212,x:-197.85,y:-128.5},5).to({regY:4.2,scaleX:1,scaleY:1,rotation:-107.3508,x:-208.3,y:-43.3},8).wait(1));

	// foot
	this.instance_3 = new lib.monsterbits12();
	this.instance_3.setTransform(-201.8,-17.15,1,1,0,0,0,8.5,8.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(29).to({regX:8.4,rotation:-2.1425,x:-149.5,y:-34.95},1).to({rotation:-4.2845,x:-106.6,y:-57.2},1).to({rotation:-6.4272,x:-69.15,y:-95.15},1).to({regX:8.5,scaleX:0.9999,scaleY:0.9999,rotation:-8.5715,x:-62.15,y:-79.7},1).to({regY:8.3,scaleX:1,scaleY:1,rotation:-10.7131,x:-59.05,y:-65.75},1).to({regY:8.4,rotation:-12.8548,x:-59.6,y:-53.5},1).to({regX:8.6,rotation:-14.9992,x:-62.65,y:-44.6},1).to({regX:8.5,rotation:0,x:-46,y:-17.05},2).to({x:-201.8,y:-17.15},11).wait(36).to({x:-194.85,y:-23.6},6).to({x:-185.3,y:-29},5).to({x:-156.75,y:-37.65},8).wait(1));

	// lowerleg
	this.instance_4 = new lib.monsterbits15();
	this.instance_4.setTransform(-231,-61.4,1,1,0,0,0,4,3.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:-3.2277,x:-233.55,y:-59.45},15).to({rotation:0,x:-231,y:-61.4},13).wait(1).to({regY:3.6,rotation:-26.4876,x:-193.8,y:-60.6},1).to({regX:4.1,scaleX:0.9999,scaleY:0.9999,rotation:-42.4952,x:-156.55,y:-69.7},1).to({rotation:-58.5014,x:-119.25,y:-92.85},1).to({scaleX:1,scaleY:1,rotation:3.4985,x:-88.55,y:-89.05},4).to({regY:3.7,rotation:4.4992,x:-71.05,y:-62.15},2).to({regX:4,rotation:0,x:-231,y:-61.4},11).wait(1).to({rotation:24.2263,x:-208.8,y:-71.25},17).to({rotation:0,x:-231,y:-61.4},17).wait(1).to({rotation:61.7859,x:-176.75,y:-51.35},4).to({regY:3.8,rotation:92.6781,x:-155.15,y:-46.15},2).to({scaleX:0.9999,scaleY:0.9999,rotation:121.6051,x:-136.25,y:-25.6},5).to({regX:3.9,regY:3.9,rotation:122.8541,x:-109.4,y:-22.8},3).to({regX:4,regY:3.8,scaleX:1,scaleY:1,rotation:105.0002,x:-91.15,y:-38.4},5).wait(1));

	// topleg
	this.instance_5 = new lib.monsterbits16();
	this.instance_5.setTransform(-95.5,-192.15,1,1,-31.7033,0,0,114.9,22.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:-98,y:-190.15},15).to({x:-95.5,y:-192.15},13).wait(1).to({regY:22.1,rotation:-12.6436,x:-95.4,y:-192.2},3).to({regY:21.9,scaleX:0.9999,scaleY:0.9999,rotation:0.8359,x:-95.3,y:-192.4},3).to({regY:22.2,scaleX:1,scaleY:1,rotation:0,x:-95.45,y:-192.15},5).to({regY:22.1,rotation:10.8598,x:-95.4,y:-192.25},3).to({regY:22.2,rotation:-9.6584,x:-95.55,y:-192.15},4).to({rotation:-31.7033,x:-95.5},2).wait(1).to({x:-66.45,y:-220.25},17).to({x:-95.5,y:-192.15},17).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:7.0807,x:-114.7,y:-54.25},19).wait(1));

	// midLeg
	this.instance_6 = new lib.monsterbits13();
	this.instance_6.setTransform(-173.3,-138.75,1,1,-78.9541,0,0,49.1,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:-175.8,y:-136.75},15).to({x:-173.3,y:-138.75},13).wait(1).to({regX:49,scaleX:0.9999,scaleY:0.9999,rotation:-58.6512,x:-186.85,y:-167.85},3).to({regX:49.1,regY:4.1,rotation:-36.6558,x:-190.65,y:-190.4},3).to({regY:4.2,scaleX:1,scaleY:1,rotation:0,x:-189.35,y:-188.35},5).to({regX:49.2,regY:4,scaleX:0.9999,scaleY:0.9999,rotation:-56.0357,x:-188.8,y:-205.05},3).to({regX:49.1,regY:4.2,scaleX:1,scaleY:1,rotation:-76.4086,x:-187.4,y:-170.75},4).to({rotation:-78.9541,x:-173.3,y:-138.75},2).wait(1).to({rotation:-60.2627,x:-147.3,y:-165.55},17).to({rotation:-78.9541,x:-173.3,y:-138.75},17).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-90.9059,x:-189.85,y:-115.25},6).to({scaleX:1,scaleY:1,rotation:-78.9541,x:-173.3,y:-111.15},13).wait(1));

	// foot
	this.instance_7 = new lib.monsterbits12();
	this.instance_7.setTransform(-46,-31.45,1,1,0,0,0,8.5,8.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({x:-201.8,y:-31.55},11).to({regX:8.4,rotation:-2.1425,x:-149.5,y:-49.35},1).to({rotation:-4.2845,x:-106.6,y:-71.6},1).to({rotation:-6.4272,x:-69.15,y:-109.55},1).to({regX:8.5,scaleX:0.9999,scaleY:0.9999,rotation:-8.5715,x:-62.15,y:-94.1},1).to({regY:8.3,scaleX:1,scaleY:1,rotation:-10.7131,x:-59.05,y:-80.15},1).to({regY:8.4,rotation:-12.8548,x:-59.6,y:-67.9},1).to({regX:8.6,rotation:-14.9992,x:-62.65,y:-59},1).to({regX:8.5,rotation:0,x:-46,y:-31.45},2).wait(36).to({x:-114.85,y:-39.7},19).wait(1));

	// lowerleg
	this.instance_8 = new lib.monsterbits15();
	this.instance_8.setTransform(-71.05,-76.55,1,1,4.4992,0,0,4.1,3.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:4,rotation:0.299,x:-74.65,y:-74.25},15).to({regX:4.1,rotation:4.4992,x:-71.05,y:-76.55},13).wait(1).to({regX:4,rotation:0,x:-231,y:-75.8},11).to({regY:3.6,rotation:-26.4876,x:-193.8,y:-75},1).to({regX:4.1,scaleX:0.9999,scaleY:0.9999,rotation:-42.4952,x:-156.55,y:-84.1},1).to({rotation:-58.5014,x:-119.25,y:-107.25},1).to({scaleX:1,scaleY:1,rotation:3.4985,x:-88.55,y:-103.45},4).to({regY:3.7,rotation:4.4992,x:-71.05,y:-76.55},2).wait(36).to({regX:4,rotation:20.3798,x:-75.6,y:-75.7},6).to({scaleX:0.9999,scaleY:0.9999,rotation:51.8815,x:-72.5,y:-67},5).to({regY:3.8,scaleX:1,scaleY:1,rotation:102.2839,x:-99.75,y:-75.55},8).wait(1));

	// Layer_4
	this.instance_9 = new lib.monsterbits96();
	this.instance_9.setTransform(-113.7,-11.95,1,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(105));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-354.5,-370.3,481.6,399.90000000000003);


(lib.Character5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":52,"lose":100};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_51 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_99 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(23).call(this.frame_51).wait(48).call(this.frame_99).wait(20).call(this.frame_119).wait(1));

	// Layer_10
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-364.5,-268.95);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120));

	// Layer_4
	this.instance = new lib.monsterbits87();
	this.instance.setTransform(-273.55,-7.65,1,1,0,0,0,12.2,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:0.4477,x:-273.6,y:-7.9},14).to({rotation:0,x:-273.55,y:-7.65},14).to({rotation:29.9993,x:-313.55,y:-24.4},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-13.2365,x:-272.1,y:-41.2},3).to({scaleX:1,scaleY:1,rotation:-14.9988,x:-191.75,y:-28.25},4).to({rotation:0,x:-170.4,y:-10.3},4).to({x:-263},6).to({rotation:29.9993,x:-313.55,y:-24.4},5).to({rotation:0,x:-273.55,y:-7.65},1).wait(68));

	// Layer_5
	this.instance_1 = new lib.monsterbits88();
	this.instance_1.setTransform(-276.1,-44.85,1,1,14.9983,0,0,9.2,2.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:9.1,rotation:6.0772,x:-282.15,y:-44.95},14).to({regX:9.2,rotation:14.9983,x:-276.1,y:-44.85},14).to({x:-316.15,y:-63.7},1).to({regX:9.1,regY:2.1,scaleX:0.9999,scaleY:0.9999,rotation:-36.3366,x:-305.95,y:-63.15},3).to({regX:9.2,regY:2,rotation:-47.5295,x:-266.25,y:-48.9},2).to({regY:2.2,scaleX:1,scaleY:1,rotation:-34.7913,x:-226.35,y:-50.9},2).to({regY:2.1,rotation:-14.9985,x:-193.8,y:-44.45},4).to({regX:9.1,rotation:-14.4385,x:-233.45,y:-36.8},3).to({regX:9.2,regY:2.2,rotation:0,x:-272.75,y:-42.7},3).to({rotation:14.9983,x:-316.15,y:-63.7},5).to({x:-276.1,y:-44.85},1).to({regX:9.1,regY:2.1,rotation:0,x:-283.85,y:-40.5},17).wait(12).to({regX:9.2,regY:2.2,rotation:14.9983,x:-276.1,y:-44.85},18).wait(1).to({y:-41.85},19).wait(1));

	// Layer_6
	this.instance_2 = new lib.monsterbits89();
	this.instance_2.setTransform(-244.8,-159.65,1,1,1.0282,0,0,47.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:4.224,x:-244.85,y:-159.7},14).to({rotation:1.0282,x:-244.8,y:-159.65},14).to({regX:47.2,regY:0,rotation:22.9805,x:-244.75,y:-159.55},1).to({regX:47.1,rotation:17.8579,x:-245.6,y:-162.95},3).to({regX:47.2,rotation:-23.9664,x:-246.65,y:-167.35},4).to({regY:-0.1,rotation:-37.6629,x:-241.3,y:-153.6},4).to({regY:0,rotation:0,x:-244.75,y:-159.5},6).to({rotation:22.9805,y:-159.55},5).to({regX:47.1,regY:-0.1,rotation:1.0282,x:-244.8,y:-159.65},1).to({rotation:1.0282,x:-251.45,y:-154.45},17).wait(12).to({x:-244.8,y:-159.65},18).wait(1).to({rotation:22.4702,x:-206.85,y:-137.7},19).wait(1));

	// Layer_7
	this.instance_3 = new lib.monsterbits90();
	this.instance_3.setTransform(-309.8,-159.45,1,1,14.9983,0,0,130,34.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:129.9,scaleX:0.9999,scaleY:0.9999,rotation:21.4871,x:-308.4,y:-158.85},14).to({regX:130,scaleX:1,scaleY:1,rotation:14.9983,x:-309.8,y:-159.45},14).wait(1).to({regX:129.9,rotation:9.5138,x:-312.25,y:-164.9},11).to({regX:130,rotation:14.9983,x:-309.8,y:-159.45},6).wait(6).to({rotation:-15.0005,x:-309.95,y:-138.5},17).to({regX:129.9,regY:34.6,scaleX:0.9999,scaleY:0.9999,rotation:-19.6948,x:-306.4,y:-136.1},6).to({regX:130,regY:34.8,scaleX:1,scaleY:1,rotation:-15.0005,x:-309.95,y:-138.5},6).to({rotation:14.9983,x:-309.8,y:-159.45},18).to({rotation:14.9983},1).to({regY:34.7,rotation:-18.9578,x:-268.8,y:-142.85},19).wait(1));

	// Layer_8
	this.instance_4 = new lib.monsterbits91();
	this.instance_4.setTransform(-69.1,-225.95,0.9999,0.9999,-25.905,0,0,12.9,2.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:12.8,regY:2.5,rotation:-16.4928,x:-67.8,y:-224.3},14).to({regX:12.9,regY:2.6,rotation:-25.905,x:-69.1,y:-225.95},14).to({scaleX:1,scaleY:1,rotation:-19.6913,x:-68.05,y:-225.55},1).to({regX:12.8,rotation:15.5335,x:-62.95,y:-195.5},11).to({regX:12.9,rotation:-19.6913,x:-68.05,y:-225.55},6).wait(5).to({scaleX:0.9999,scaleY:0.9999,rotation:-25.905,x:-69.1,y:-225.95},1).to({regY:2.4,rotation:-17.1746,x:-92.1,y:-263},17).to({regX:12.8,regY:2.5,rotation:-6.8704,x:-99.35,y:-277.85},6).to({regX:12.9,scaleX:1,scaleY:1,rotation:-2.1759,x:-92.05,y:-262.95},6).to({regY:2.6,scaleX:0.9999,scaleY:0.9999,rotation:-25.905,x:-69.1,y:-225.95},18).wait(1).to({regX:12.8,regY:2.5,rotation:-12.102,x:-56.65,y:-197.85},5).to({regX:12.9,rotation:4.4619,x:-47,y:-162.9},6).to({rotation:12.7457,x:-43.3,y:-144.4},3).to({regX:12.8,regY:2.6,rotation:26.5506,x:-42.5,y:-113.45},5).wait(1));

	// Layer_11
	this.instance_5 = new lib.monsterbits92();
	this.instance_5.setTransform(-140.15,-176.65,1,1,0,0,0,11.3,86.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regY:86.4,rotation:0.7458,x:-138.35,y:-173.95},14).to({regY:86.5,rotation:0,x:-140.15,y:-176.65},14).wait(1).to({regY:86.4,rotation:9.5138,x:-142,y:-159.25},11).to({regY:86.5,rotation:0,x:-140.15,y:-176.65},6).wait(6).to({rotation:-13.2169,x:-149.95,y:-198.7},17).to({regX:11.2,rotation:-17.9121,x:-151.8,y:-209.05},6).to({regX:11.3,rotation:-13.2169,x:-149.95,y:-198.7},6).to({rotation:0,x:-140.15,y:-176.65},18).wait(1).to({rotation:30.3691,x:-131.3,y:-152.3},11).to({regX:11.2,rotation:52.4555,x:-124.85,y:-139.75},8).wait(1));

	// Layer_12
	this.instance_6 = new lib.monsterbits93();
	this.instance_6.setTransform(-238.85,-154.7,1,1,0,0,0,95,65.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:94.9,regY:65.8,rotation:0.7458,x:-237.4,y:-153.3},14).to({regX:95,regY:65.9,rotation:0,x:-238.85,y:-154.7},14).wait(1).to({regY:65.8,rotation:9.5138,x:-242.9,y:-153.9},11).to({regY:65.9,rotation:0,x:-238.85,y:-154.7},6).wait(6).to({regY:65.8,rotation:-13.2169,x:-241,y:-154.8},17).to({rotation:-17.9121,x:-238.85,y:-157.9},6).to({rotation:-13.2169,x:-241,y:-154.8},6).to({regY:65.9,rotation:0,x:-238.85,y:-154.7},18).wait(1).to({regY:65.8,rotation:14.9992,x:-200.85,y:-132.8},19).wait(1));

	// Layer_14
	this.instance_7 = new lib.monsterbits87();
	this.instance_7.setTransform(-170.4,-10.3,1,1,0,0,0,12.2,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({x:-263},6).to({rotation:29.9993,x:-313.55,y:-24.4},5).to({scaleX:0.9999,scaleY:0.9999,rotation:-13.2365,x:-272.1,y:-41.2},3).to({scaleX:1,scaleY:1,rotation:-14.9988,x:-191.75,y:-28.25},4).to({rotation:0,x:-170.4,y:-10.3},4).wait(1).to({rotation:-11.9866,x:-173.4,y:-19.7},3).to({rotation:0,x:-197.45,y:-10.45},9).wait(17).to({x:-184.3,y:-19.8},3).to({x:-170.4,y:-10.3},15).wait(21));

	// Layer_15
	this.instance_8 = new lib.monsterbits88();
	this.instance_8.setTransform(-193.8,-44.45,1,1,-14.9985,0,0,9.2,2.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:9.1,rotation:-18.242,x:-197,y:-42.35},14).to({regX:9.2,rotation:-14.9985,x:-193.8,y:-44.45},14).wait(1).to({regX:9.1,rotation:-14.4385,x:-233.45,y:-36.8},3).to({regX:9.2,regY:2.2,rotation:0,x:-272.75,y:-42.7},3).to({rotation:14.9983,x:-316.15,y:-63.7},5).to({regX:9.1,regY:2.1,scaleX:0.9999,scaleY:0.9999,rotation:-36.3366,x:-305.95,y:-63.15},3).to({regX:9.2,regY:2,rotation:-47.5295,x:-266.25,y:-48.9},2).to({regY:2.2,scaleX:1,scaleY:1,rotation:-34.7913,x:-226.35,y:-50.9},2).to({regY:2.1,rotation:-14.9985,x:-193.8,y:-44.45},4).wait(1).to({regX:9.1,regY:1.9,scaleX:0.9999,scaleY:0.9999,rotation:-29.9956,x:-203.5,y:-44.65},3).to({regX:9.2,regY:2.1,scaleX:1,scaleY:1,rotation:-14.9985,x:-220.85,y:-44.6},9).wait(17).to({regY:2,scaleX:0.9999,scaleY:0.9999,rotation:-29.997,x:-216.5,y:-44.65},3).to({regY:2.1,scaleX:1,scaleY:1,rotation:-14.9985,x:-193.8,y:-44.45},15).wait(1).to({rotation:-23.2033,x:-199.1,y:-41.9},19).wait(1));

	// Layer_16
	this.instance_9 = new lib.monsterbits89();
	this.instance_9.setTransform(-241.3,-153.6,1,1,-37.6629,0,0,47.2,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regX:47.3,rotation:-36.1792,x:-241.2,y:-153.65},14).to({regX:47.2,rotation:-37.6629,x:-241.3,y:-153.6},14).wait(1).to({regY:0,rotation:0,x:-244.75,y:-159.5},6).to({rotation:22.9805,y:-159.55},5).to({regX:47.1,rotation:17.8579,x:-245.6,y:-162.95},3).to({regX:47.2,rotation:-23.9664,x:-246.65,y:-167.35},4).to({regY:-0.1,rotation:-37.6629,x:-241.3,y:-153.6},4).wait(1).to({regX:47.3,regY:-0.2,scaleX:0.9999,scaleY:0.9999,rotation:-33.9694,x:-243.15,y:-154.95},3).to({regX:47.2,regY:-0.3,rotation:-28.071,x:-249.15,y:-158.65},9).to({regY:-0.2,scaleX:1,scaleY:1,rotation:-29.4115,x:-252.15,y:-160.6},5).wait(12).to({regX:47.3,scaleX:0.9999,scaleY:0.9999,rotation:-30.7867,x:-250.3,y:-159.45},3).to({regX:47.2,regY:-0.1,scaleX:1,scaleY:1,rotation:-37.6629,x:-241.3,y:-153.6},15).wait(1).to({rotation:-7.6632,x:-186.05,y:-158.15},19).wait(1));

	// Layer_9
	this.instance_10 = new lib.monsterbits96();
	this.instance_10.setTransform(-212,13.9,1,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-454.5,-342.4,509.1,397.79999999999995);


(lib.Character4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":52,"lose":85};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_51 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_84 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(23).call(this.frame_51).wait(33).call(this.frame_84).wait(20).call(this.frame_104).wait(1));

	// Layer_5
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-213.1,-269.15);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(105));

	// head
	this.instance = new lib.monsterbits5();
	this.instance.setTransform(-80.2,-251.25,1,1,0,0,0,47.6,58.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:47.5,rotation:18.7042,x:-72.4,y:-244.95},14).to({regX:47.6,rotation:0,x:-80.2,y:-251.25},14).to({x:-65.65,y:-245.9},1).to({regX:47.5,rotation:14.9992,x:-63.25,y:-242.9},10).to({regX:47.6,rotation:0,x:-65.65,y:-245.9},12).to({x:-80.2,y:-251.25},1).to({regY:58.8,rotation:-14.9992,y:-251.35},15).to({regY:58.9,rotation:0,y:-251.25},17).wait(1).to({regX:47.5,regY:58.8,rotation:37.9471,x:-76.9,y:-151.85},19).wait(1));

	// lowerArm
	this.instance_1 = new lib.monsterbits7();
	this.instance_1.setTransform(-149.5,-173.45,1,1,0,0,0,10.6,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:12.4574,x:-139.65},14).to({rotation:0,x:-149.5},14).to({rotation:-23.993,x:-117.05,y:-174.15},1).to({regX:10.5,regY:6.4,scaleX:0.9999,scaleY:0.9999,rotation:62.9528,x:-155.35,y:-192.75},10).to({regX:10.6,regY:6.5,scaleX:1,scaleY:1,rotation:-23.993,x:-117.05,y:-174.15},12).to({rotation:0,x:-149.5,y:-173.45},1).to({rotation:-15.4887,x:-115.9,y:-174.45},7).to({rotation:-33.1918,x:-78.7,y:-201.9},8).to({rotation:0,x:-149.5,y:-173.45},17).wait(1).to({rotation:21.2447,x:-113.75,y:-81.4},19).wait(1));

	// topArm
	this.instance_2 = new lib.monsterbits8();
	this.instance_2.setTransform(-132.8,-217.8,1,1,0,0,0,37.8,46.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:-124.7,y:-217.6},14).to({x:-132.8,y:-217.8},14).to({rotation:-41.2399,x:-132.85,y:-217.75},1).to({regX:37.6,regY:46.8,scaleX:0.9999,scaleY:0.9999,rotation:23.4902,x:-123.9,y:-226.65},10).to({regX:37.8,regY:46.9,scaleX:1,scaleY:1,rotation:-41.2399,x:-132.85,y:-217.75},12).to({rotation:0,x:-132.8,y:-217.8},1).to({rotation:-90,x:-132.85,y:-217.85},15).to({rotation:0,x:-132.8,y:-217.8},17).wait(1).to({rotation:-29.9992,x:-123,y:-125.8},19).wait(1));

	// body
	this.instance_3 = new lib.monsterbits6();
	this.instance_3.setTransform(-77.55,-158.4,1,1,0,0,0,62.1,162.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({rotation:3.7051,x:-71.85,y:-156.55},14).to({rotation:0,x:-77.55,y:-158.4},14).to({rotation:5.7079,y:-158.35},1).to({rotation:6.9334,y:-158.65},10).to({rotation:5.7079,y:-158.35},12).to({rotation:0,y:-158.4},1).wait(33).to({x:-71.65,y:-66.35},19).wait(1));

	// larmTop
	this.instance_4 = new lib.monsterbits11();
	this.instance_4.setTransform(-40.05,-272.65,1,1,0,0,0,14.9,20.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:-25.65,y:-267.7},14).to({x:-40.05,y:-272.65},14).to({regX:14.8,regY:20.8,rotation:29.9992,x:-40.15,y:-272.8},1).to({rotation:-20.6915,x:-31.95,y:-249.55},10).to({rotation:29.9992,x:-40.15,y:-272.8},12).to({regX:14.9,regY:20.9,rotation:0,x:-40.05,y:-272.65},1).to({regY:20.8,rotation:-52.4718,x:-27.65,y:-271.4},15).to({regY:20.9,rotation:0,x:-40.05,y:-272.65},17).wait(1).to({regX:14.8,rotation:21.7079,x:-27.3,y:-181.9},19).wait(1));

	// larmBottom
	this.instance_5 = new lib.monsterbits7();
	this.instance_5.setTransform(-27.25,-244.25,1,1,0,-108.5005,71.4995,17.2,13.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:-10.7,y:-239.3},14).to({x:-27.25,y:-244.25},14).to({skewX:-12.9428,skewY:167.0572,x:-51.15,y:-231.8},1).to({regY:13,scaleX:0.9999,scaleY:0.9999,skewX:-111.6887,skewY:68.3113,x:-4.9,y:-228.2},10).to({regY:13.1,scaleX:1,scaleY:1,skewX:-12.9428,skewY:167.0572,x:-51.15,y:-231.8},12).to({skewX:-108.5005,skewY:71.4995,x:-27.25,y:-244.25},1).to({skewX:-135.7054,skewY:44.2946,x:4.55,y:-264.95},15).to({skewX:-108.5005,skewY:71.4995,x:-27.25,y:-244.25},17).wait(1).to({skewX:-48.0387,skewY:131.9613,x:-25.55,y:-141.45},19).wait(1));

	// rlegBottom
	this.instance_6 = new lib.monsterbits9();
	this.instance_6.setTransform(-114.55,-60.65,1,1,0,0,0,25.8,28.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(28).to({regX:25.7,rotation:81.725,x:-136.9,y:-79.55},1).to({rotation:-38.2756,x:-69.1,y:-73.6},10).to({rotation:81.725,x:-136.9,y:-79.55},12).to({regX:25.8,rotation:0,x:-114.55,y:-60.65},1).wait(33).to({rotation:33.4481,x:-70.4,y:-60.3},9).to({rotation:0,x:-98.6,y:-65.8},10).wait(1));

	// rlegTop
	this.instance_7 = new lib.monsterbits10();
	this.instance_7.setTransform(-99.4,-120.65,1,1,0,0,0,28.4,14.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(28).to({rotation:29.9992},1).to({rotation:-45.0006,x:-99.45,y:-120.7},10).to({rotation:29.9992,x:-99.4,y:-120.65},12).to({rotation:0},1).wait(33).to({regY:14.2,rotation:-45,x:-99.45,y:-87.7},9).to({scaleX:0.9999,scaleY:0.9999,rotation:-1.4989,x:-73.7,y:-126.75},3).to({rotation:-26.9995,x:-83.1,y:-97.3},1).to({regY:14.3,scaleX:1,scaleY:1,rotation:0,x:-72.25,y:-111.6},6).wait(1));

	// llegBottom
	this.instance_8 = new lib.monsterbits9();
	this.instance_8.setTransform(-38.8,-69.5,1,1,0,0,0,33.2,31.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(29).to({rotation:104.999,x:-108.2,y:-75.45},10).to({rotation:0,x:-38.8,y:-69.5},12).wait(1).to({regX:33.1,rotation:-24.188,x:-15.75,y:-86.25},15).to({regX:33.2,rotation:0,x:-38.8,y:-69.5},17).wait(1).to({rotation:29.9992,x:-12.25,y:-64.7},9).to({rotation:0,x:-52.15,y:-69.5},10).wait(1));

	// llegTop
	this.instance_9 = new lib.monsterbits10();
	this.instance_9.setTransform(-66.8,-134.85,1,1,-24.4748,0,0,18.6,10.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(29).to({rotation:20.5236,x:-82.15,y:-127.8},10).to({rotation:-24.4748,x:-66.8,y:-134.85},12).wait(1).to({rotation:-48.6697,y:-132.7},15).to({rotation:-24.4748,y:-134.85},17).wait(1).to({rotation:-60.5192,x:-77.2,y:-87.4},9).to({rotation:-46.975,x:-76.1,y:-82},5).to({rotation:-24.4748,x:-84.65,y:-96.95},5).wait(1));

	// Layer_2
	this.instance_10 = new lib.monsterbits96();
	this.instance_10.setTransform(-66.35,-1.75,0.7359,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(105));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-243.5,-331.1,361.9,370.90000000000003);


(lib.Character3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":50,"lose":85};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_49 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_84 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(21).call(this.frame_49).wait(35).call(this.frame_84).wait(20).call(this.frame_104).wait(1));

	// Layer_5
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-337.45,-294.05);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(105));

	// Layer_4
	this.instance = new lib.monsterbits75();
	this.instance.setTransform(-365,-65.75,1,1,0,0,0,25.9,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:6.9887,x:-361.85,y:-66.2},14).to({rotation:0,x:-365,y:-65.75},14).to({regY:6.1,rotation:-37.2805,x:-248.65,y:-48.6},1).to({regY:6.2,rotation:53.7337,x:-365.05,y:-65.8},9).to({rotation:68.2202,x:-322.95,y:-51.75},2).to({regY:6,scaleX:0.9999,scaleY:0.9999,rotation:58.0547,x:-267.2,y:-68.6},3).to({rotation:-50.5023,x:-246.7,y:-55.25},4).to({regY:6.1,scaleX:1,scaleY:1,rotation:-37.2805,x:-248.65,y:-48.6},2).to({regY:6.2,rotation:0,x:-365,y:-65.75},1).to({regX:25.8,regY:6.1,scaleX:0.9999,scaleY:0.9999,rotation:22.9399,x:-348.75,y:-61.75},17).to({regX:25.9,regY:6.2,scaleX:1,scaleY:1,rotation:0,x:-365,y:-65.75},17).wait(1).to({regY:6,rotation:-44.9994,x:-339.35,y:-32.45},19).wait(1));

	// Layer_6
	this.instance_1 = new lib.monsterbits76();
	this.instance_1.setTransform(-332.4,-113.2,1,1,0,0,0,41.1,15.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-329.25},14).to({x:-332.4},14).to({regY:15.6,rotation:-57.4866,x:-271.2,y:-103},1).to({regY:15.7,rotation:0,x:-332.4,y:-113.2},9).to({regX:41,rotation:-31.9425,x:-320.25,y:-107.2},2).to({regX:41.1,regY:15.6,scaleX:0.9999,scaleY:0.9999,rotation:-79.8592,x:-304.65,y:-108.6},3).to({regX:41.2,regY:15.5,rotation:-64.9441,x:-275.35,y:-105},4).to({regX:41.1,regY:15.6,scaleX:1,scaleY:1,rotation:-57.4866,x:-271.2,y:-103},2).to({regY:15.7,rotation:0,x:-332.4,y:-113.2},1).to({regX:41,scaleX:0.9999,scaleY:0.9999,rotation:-19.8958,x:-343.9,y:-118.15},8).to({regY:15.6,rotation:-30.6864,x:-344.35,y:-115.05},9).to({regX:41.1,regY:15.7,scaleX:1,scaleY:1,rotation:0,x:-332.4,y:-113.2},17).wait(1).to({x:-307.25,y:-76.25},19).wait(1));

	// Layer_7
	this.instance_2 = new lib.monsterbits77();
	this.instance_2.setTransform(-375.3,-22.65,1,1,0,0,0,9.2,7.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(28).to({rotation:-7.4478,x:-230.05,y:-9.7},1).to({rotation:-3.4494,x:-270.2,y:-11.35},2).to({rotation:-1.4506,x:-290.35,y:-11},1).to({rotation:0.5482,x:-310.4,y:-17.6},1).to({regX:9.1,regY:7.1,rotation:6.4802,x:-334.7,y:-23.05},1).to({regX:9.2,regY:7.2,rotation:18.3434,x:-370.65,y:-33.7},2).to({rotation:45,x:-410.85,y:-51.1},2).to({rotation:-1.3535,x:-369.8,y:-45.2},2).to({rotation:-3.3846,x:-310.5,y:-53.6},3).to({regX:9.1,regY:7,scaleX:0.9999,scaleY:0.9999,rotation:-19.059,x:-298.35,y:-37.65},1).to({rotation:-22.2362,x:-273.8,y:-23.9},1).to({scaleX:1,scaleY:1,rotation:-25.4146,x:-248.95,y:-17.3},1).to({regX:9.2,rotation:-21.0914,x:-224.1,y:-22.15},1).to({regY:7.2,rotation:-7.4478,x:-230.05,y:-9.7},2).to({rotation:0,x:-375.3,y:-22.65},1).to({rotation:4.2116,y:-24.9},17).to({rotation:0,y:-22.65},17).wait(1).to({rotation:-10.7304,x:-313.75,y:3.5},19).wait(1));

	// Layer_8
	this.instance_3 = new lib.monsterbits78();
	this.instance_3.setTransform(-278.75,-57.45,1,1,0,0,0,67.2,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:-275.2,y:-54.9},14).to({x:-278.75,y:-57.45},14).to({rotation:-44.9994,x:-196.3,y:-102.15},1).to({regY:83.4,scaleX:0.9999,scaleY:0.9999,rotation:-15.5306,x:-233,y:-68.3},4).to({regY:83.5,scaleX:1,scaleY:1,rotation:0,x:-278.75,y:-57.45},5).to({rotation:-8.1797,x:-261.25,y:-56.7},2).to({scaleX:0.9999,scaleY:0.9999,rotation:-36.8166,x:-199.65,y:-93.3},7).to({scaleX:1,scaleY:1,rotation:-44.9994,x:-196.3,y:-102.15},2).to({rotation:0,x:-278.75,y:-57.45},1).to({regX:67.1,rotation:-56.2071,x:-265.6,y:-125.5},17).to({regX:67.2,rotation:0,x:-278.75,y:-57.45},17).wait(1).to({x:-255.75,y:-17.3},19).wait(1));

	// Layer_9
	this.instance_4 = new lib.monsterbits79();
	this.instance_4.setTransform(-266.95,-132.4,1,1,0,0,0,36.9,10.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:-264.9,y:-131},14).to({x:-266.95,y:-132.4},14).to({regX:37,regY:10.8,rotation:-79.6784,x:-267.1,y:-132.5},1).to({regX:36.9,regY:10.9,rotation:0,x:-266.95,y:-132.4},9).to({rotation:-40.6559,x:-267.05,y:-132.5},5).to({regX:36.8,regY:10.8,rotation:-73.1804,x:-267.2,y:-132.4},4).to({regX:37,rotation:-79.6784,x:-267.1,y:-132.5},2).to({regX:36.9,regY:10.9,rotation:0,x:-266.95,y:-132.4},1).to({rotation:24.9579,x:-225.55,y:-185.2},17).to({rotation:0,x:-266.95,y:-132.4},17).wait(1).to({rotation:-50.2025,x:-303.5,y:-75},19).wait(1));

	// Layer_11
	this.instance_5 = new lib.monsterbits80();
	this.instance_5.setTransform(-17.45,-68.35,1,1,0,0,0,7.2,2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regX:7.1,rotation:14.9992,x:-0.9,y:-69},14).to({regX:7.2,rotation:0,x:-17.45,y:-68.35},14).wait(1).to({regX:7,regY:2.2,rotation:20.2923,x:-42.5,y:-66.55},2).to({rotation:41.3419,x:-68,y:-59.2},2).to({regX:7.1,rotation:59.9996,x:-172.4,y:-57.25},5).to({regX:7,scaleX:0.9999,scaleY:0.9999,rotation:54.5739,x:-84.9,y:-75.1},3).to({regX:7.1,scaleX:1,scaleY:1,rotation:21.816,x:-6.3,y:-106.5},4).to({regX:7.2,regY:2.3,rotation:0,x:-17.45,y:-68.35},4).to({regX:7.1,rotation:74.9998,x:-97.6,y:-44.05},1).to({rotation:45,x:-121,y:-66.8},17).to({rotation:74.9998,x:-97.6,y:-44.05},17).wait(1).to({regX:7,regY:2.4,scaleX:0.9999,scaleY:0.9999,rotation:83.6876,x:-97.95,y:-31.05},4).to({regY:2.3,scaleX:1,scaleY:1,rotation:84.9944,x:-104.3,y:-28.95},4).to({regX:7.1,regY:2.4,rotation:98.7373,x:-154,y:-9.95},11).wait(1));

	// Layer_10
	this.instance_6 = new lib.monsterbits81();
	this.instance_6.setTransform(2.05,-8.1,1,1,0,0,0,8.9,4.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(29).to({x:-95.6,y:-3.3},4).to({x:-147.95,y:-4.6},2).to({x:-217.7,y:-9.55},3).to({x:-128.55,y:-27.3},3).to({x:-11.25,y:-43.35},4).to({x:2.05,y:-8.1},4).to({x:-156.4,y:-8.9},1).to({rotation:5.9997,x:-155.1,y:-10.25},17).to({rotation:0,x:-156.4,y:-8.9},17).wait(1).to({x:-166.4,y:-4.75},8).to({x:-220.85,y:-1.2},11).wait(1));

	// Layer_12
	this.instance_7 = new lib.monsterbits82();
	this.instance_7.setTransform(-67.8,-119.2,1,1,0,0,0,7.2,6.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({rotation:-8.2174,x:-59.75,y:-111.05},14).to({rotation:0,x:-67.8,y:-119.2},14).wait(1).to({regX:7.1,rotation:-1.6308,x:-94.5,y:-112.15},2).to({regX:7.2,regY:6.8,scaleX:0.9999,scaleY:0.9999,rotation:-2.7342,x:-122.45,y:-105.95},2).to({regY:6.9,scaleX:1,scaleY:1,rotation:24.0548,x:-198.55,y:-124.5},5).to({scaleX:0.9999,scaleY:0.9999,rotation:-15.4903,x:-146.65,y:-110.85},3).to({regY:6.8,rotation:-30.7723,x:-77.35,y:-124.3},4).to({regY:6.9,scaleX:1,scaleY:1,rotation:0,x:-67.8,y:-119.2},4).to({regX:7,rotation:37.7325,x:-108.3,y:-114.5},1).to({regX:7.2,rotation:61.6822,x:-100,y:-133.7},17).to({regX:7,rotation:37.7325,x:-108.3,y:-114.5},17).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-9.2835,x:-163,y:-70.05},8).to({rotation:-28.2138,x:-225.8,y:-30.95},11).wait(1));

	// Layer_13
	this.instance_8 = new lib.monsterbits83();
	this.instance_8.setTransform(-144.6,-201,1,1,0,0,0,10.2,8.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:-138.75,y:-193.55},14).to({x:-144.6,y:-201},14).wait(1).to({regX:10.1,regY:8.3,rotation:66.7243,x:-152,y:-227.3},9).to({regX:10,regY:8.2,scaleX:0.9999,scaleY:0.9999,rotation:3.8122,x:-147.3,y:-210.7},7).to({regX:10.2,scaleX:1,scaleY:1,rotation:0,x:-144.6,y:-201},4).to({regX:10.1,rotation:23.943,x:-146.8,y:-217.85},1).to({regX:10,rotation:31.1239,x:-129.3,y:-229.2},8).to({rotation:34.4474,x:-120.2,y:-241.7},9).to({regX:10.1,rotation:23.943,x:-146.8,y:-217.85},17).wait(1).to({regX:10,rotation:83.0946,x:-154.3,y:-118.8},19).wait(1));

	// Layer_16
	this.instance_9 = new lib.monsterbits84();
	this.instance_9.setTransform(-225.5,-185.15,1,1,0,0,0,15.1,29.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regY:29.1,rotation:3.212,x:-220.35,y:-183},14).to({regY:29.2,rotation:0,x:-225.5,y:-185.15},14).wait(1).to({regX:15,regY:29.1,rotation:-29.9984,x:-207.5,y:-174.95},9).to({regX:15.1,regY:29.2,rotation:0,x:-225.5,y:-185.15},11).to({regY:29.1,rotation:-8.6991,y:-185.25},1).to({regY:29.2,rotation:29.9992,x:-198.9,y:-265},17).to({regY:29.1,rotation:-8.6991,x:-225.5,y:-185.25},17).to({rotation:-8.6991},1).to({regX:15,regY:28.9,rotation:-5.205,x:-235.35,y:-90.6},19).wait(1));

	// head
	this.instance_10 = new lib.monsterbits85();
	this.instance_10.setTransform(-149.15,-225.85,1,1,0,0,0,25.1,68.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regX:25,regY:68.2,rotation:13.4022,x:-141.9,y:-219.45},14).to({regX:25.1,regY:68.4,rotation:0,x:-149.15,y:-225.85},14).wait(1).to({regX:25,regY:68.3,rotation:-8.4642,x:-144.95,y:-226.65},9).to({regX:25.1,regY:68.4,rotation:0,x:-149.15,y:-225.85},11).wait(1).to({regY:68.3,rotation:-29.9984,x:-149.9,y:-306.85},17).to({regY:68.4,rotation:0,x:-149.15,y:-225.85},17).wait(1).to({regX:25,rotation:59.9992,x:-168.25,y:-110.75},19).wait(1));

	// body
	this.instance_11 = new lib.monsterbits86();
	this.instance_11.setTransform(-270.25,-114,1,1,0,0,0,104.6,146.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({regX:104.5,rotation:3.212,x:-269.1,y:-114.4},14).to({regX:104.6,rotation:0,x:-270.25,y:-114},14).wait(1).to({regX:104.5,rotation:11.6878,x:-270.3,y:-114.05},9).to({regX:104.6,rotation:0,x:-270.25,y:-114},11).wait(1).to({rotation:-14.9992,x:-230.3,y:-167.4},17).to({rotation:0,x:-270.25,y:-114},17).wait(1).to({regX:104.5,rotation:29.9992,x:-313.75,y:-53.5},19).wait(1));

	// Layer_19
	this.instance_12 = new lib.monsterbits80();
	this.instance_12.setTransform(-172.4,-70.15,1,1,59.9996,0,0,7.1,2.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({x:-168.9,y:-71.85},14).to({x:-172.4,y:-70.15},14).wait(1).to({regX:7,scaleX:0.9999,scaleY:0.9999,rotation:54.5739,x:-84.9,y:-88},3).to({regX:7.1,scaleX:1,scaleY:1,rotation:21.816,x:-6.3,y:-119.4},4).to({regX:7.2,regY:2.3,rotation:0,x:-17.45,y:-81.25},4).to({regX:7,regY:2.2,rotation:20.2923,x:-42.5,y:-79.45},2).to({rotation:41.3419,x:-68,y:-72.1},2).to({regX:7.1,rotation:59.9996,x:-172.4,y:-70.15},5).to({regX:7,regY:2.3,rotation:75.0002,x:-157.05,y:-56.6},1).to({regY:2.2,scaleX:0.9999,scaleY:0.9999,rotation:53.7098,x:-177.95,y:-79.8},17).to({regY:2.3,scaleX:1,scaleY:1,rotation:75.0002,x:-157.05,y:-56.6},17).wait(1).to({x:-173.95,y:-53.5},19).wait(1));

	// Layer_20
	this.instance_13 = new lib.monsterbits81();
	this.instance_13.setTransform(-217.7,-22.45,1,1,0,0,0,8.9,4.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(29).to({x:-128.55,y:-40.2},3).to({x:-11.25,y:-56.25},4).to({x:2.05,y:-21},4).to({x:-95.6,y:-16.2},4).to({x:-147.95,y:-17.5},2).to({x:-217.7,y:-22.45},3).wait(1).to({regX:8.8,rotation:8.1873,x:-217.85,y:-27.65},17).to({regX:8.9,rotation:0,x:-217.7,y:-22.45},17).wait(1).to({x:-229,y:-22.5},19).wait(1));

	// Layer_21
	this.instance_14 = new lib.monsterbits82();
	this.instance_14.setTransform(-198.55,-137.4,1,1,24.0548,0,0,7.2,6.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({regX:7.1,regY:7,scaleX:0.9999,scaleY:0.9999,rotation:20.0886,x:-198.7,y:-137.45},14).to({regX:7.2,regY:6.9,scaleX:1,scaleY:1,rotation:24.0548,x:-198.55,y:-137.4},14).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-15.4903,x:-146.65,y:-123.75},3).to({regY:6.8,rotation:-30.7723,x:-77.35,y:-137.2},4).to({regY:6.9,scaleX:1,scaleY:1,rotation:0,x:-67.8,y:-132.1},4).to({regX:7.1,rotation:-1.6308,x:-94.5,y:-125.05},2).to({regX:7.2,regY:6.8,scaleX:0.9999,scaleY:0.9999,rotation:-2.7342,x:-122.45,y:-118.85},2).to({regY:6.9,scaleX:1,scaleY:1,rotation:24.0548,x:-198.55,y:-137.4},5).to({regY:7,scaleX:0.9999,scaleY:0.9999,rotation:60.037,x:-139,y:-123.7},1).to({regY:6.9,rotation:69.0538,x:-146.7,y:-145.75},17).to({regY:7,rotation:60.037,x:-139,y:-123.7},17).wait(1).to({regY:6.9,x:-160.6,y:-120.65},19).wait(1));

	// Layer_22
	this.instance_15 = new lib.monsterbits83();
	this.instance_15.setTransform(-152,-240.2,1,1,66.7243,0,0,10.1,8.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(29).to({regX:10,regY:8.2,scaleX:0.9999,scaleY:0.9999,rotation:3.8122,x:-147.3,y:-223.6},7).to({regX:10.2,scaleX:1,scaleY:1,rotation:0,x:-144.6,y:-213.9},4).to({regX:10.1,regY:8.3,rotation:66.7243,x:-152,y:-240.2},9).to({rotation:21.7249,x:-182.7,y:-227.8},1).to({regX:9.9,scaleX:0.9999,scaleY:0.9999,rotation:29.9681,x:-173.95,y:-256.85},17).to({regX:10.1,scaleX:1,scaleY:1,rotation:21.7249,x:-182.7,y:-227.8},17).wait(1).to({rotation:6.725,x:-215.65,y:-204.8},8).to({scaleX:0.9999,scaleY:0.9999,rotation:-12.5281,x:-242.05,y:-181.1},2).to({regX:10,regY:8.2,rotation:-24.7171,x:-249.75,y:-165.25},1).to({rotation:-49.097,x:-252.15,y:-133.25},2).to({regX:10.1,regY:8.3,rotation:-53.2756,x:-258,y:-92.55},6).wait(1));

	// Layer_25
	this.instance_16 = new lib.monsterbits75();
	this.instance_16.setTransform(-354.1,-78.8,1,1,53.7337,0,0,25.9,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(29).to({rotation:68.2202,x:-312,y:-64.75},2).to({regY:6,scaleX:0.9999,scaleY:0.9999,rotation:58.0547,x:-256.25,y:-81.6},3).to({rotation:-50.5023,x:-235.75,y:-68.25},4).to({regY:6.1,scaleX:1,scaleY:1,rotation:-37.2805,x:-237.7,y:-61.6},2).to({regY:6.2,rotation:53.7337,x:-354.1,y:-78.8},9).to({rotation:-36.2663,x:-334.2,y:-66.15},1).to({rotation:-6.738,x:-315.1,y:-72.9},8).to({scaleX:0.9999,scaleY:0.9999,rotation:26.4818,x:-291.4,y:-65.35},9).to({scaleX:1,scaleY:1,rotation:-36.2663,x:-334.2,y:-66.15},17).wait(1).to({rotation:-29.0577,x:-324.65,y:-62.05},8).to({rotation:-36.2663,x:-319.55,y:-56.45},11).wait(1));

	// Layer_26
	this.instance_17 = new lib.monsterbits76();
	this.instance_17.setTransform(-321.45,-126.2,1,1,0,0,0,41.1,15.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(29).to({regX:41,rotation:-31.9425,x:-309.3,y:-120.2},2).to({regX:41.1,regY:15.6,scaleX:0.9999,scaleY:0.9999,rotation:-79.8592,x:-293.7,y:-121.6},3).to({regX:41.2,regY:15.5,rotation:-64.9441,x:-264.4,y:-118},4).to({regX:41.1,regY:15.6,scaleX:1,scaleY:1,rotation:-57.4866,x:-260.25,y:-116},2).to({regY:15.7,rotation:0,x:-321.45,y:-126.2},9).to({regX:41,regY:15.6,rotation:-39.9631,x:-339,y:-118.05},1).to({regX:41.1,regY:15.5,scaleX:0.9999,scaleY:0.9999,rotation:-62.4175,x:-340.15,y:-120.35},8).to({regY:15.7,scaleX:1,scaleY:1,rotation:-36.4913,x:-292.25,y:-120.25},9).to({regX:41,regY:15.6,rotation:-39.9631,x:-339,y:-118.05},17).wait(1).to({regY:15.5,scaleX:0.9999,scaleY:0.9999,rotation:-39.964,x:-329.35,y:-116.55},8).to({regY:15.6,scaleX:1,scaleY:1,rotation:-39.9631,x:-315.8,y:-79.7},11).wait(1));

	// Layer_27
	this.instance_18 = new lib.monsterbits77();
	this.instance_18.setTransform(-399.9,-64.1,1,1,45,0,0,9.2,7.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(29).to({rotation:-1.3535,x:-358.85,y:-58.2},2).to({rotation:-3.3846,x:-299.55,y:-66.6},3).to({regX:9.1,regY:7,scaleX:0.9999,scaleY:0.9999,rotation:-19.059,x:-287.4,y:-50.65},1).to({rotation:-22.2362,x:-262.85,y:-36.9},1).to({scaleX:1,scaleY:1,rotation:-25.4146,x:-238,y:-30.3},1).to({rotation:-21.0914,x:-213.25,y:-35.1},1).to({regX:9.2,regY:7.2,rotation:-7.4478,x:-219.1,y:-22.7},2).to({rotation:-3.4494,x:-259.25,y:-24.35},2).to({rotation:-1.4506,x:-279.4,y:-24},1).to({rotation:0.5482,x:-299.45,y:-30.6},1).to({regX:9.1,regY:7.1,rotation:6.4802,x:-323.75,y:-36.05},1).to({regX:9.2,regY:7.2,rotation:18.3434,x:-359.7,y:-46.7},2).to({rotation:45,x:-399.9,y:-64.1},2).to({rotation:-14.9996,x:-321.65,y:-27.9},1).to({rotation:-9.5425,x:-321.7,y:-29.65},17).to({rotation:-14.9996,x:-321.65,y:-27.9},17).wait(1).to({x:-305.75,y:-16.2},19).wait(1));

	// Layer_28
	this.instance_19 = new lib.monsterbits78();
	this.instance_19.setTransform(-267.8,-70.45,1,1,0,0,0,67.2,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(29).to({rotation:-8.1797,x:-250.3,y:-69.7},2).to({scaleX:0.9999,scaleY:0.9999,rotation:-36.8166,x:-188.7,y:-106.3},7).to({scaleX:1,scaleY:1,rotation:-44.9994,x:-185.35,y:-115.15},2).to({regY:83.4,scaleX:0.9999,scaleY:0.9999,rotation:-15.5306,x:-222.05,y:-81.3},4).to({regY:83.5,scaleX:1,scaleY:1,rotation:0,x:-267.8,y:-70.45},5).to({rotation:-20.7505,x:-270.9,y:-71.25},1).to({regY:83.4,scaleX:0.9999,scaleY:0.9999,rotation:-33.5509,x:-265.9,y:-101.25},8).to({scaleX:1,scaleY:1,rotation:-47.9496,x:-215.65,y:-120.2},9).to({regY:83.5,rotation:-20.7505,x:-270.9,y:-71.25},17).wait(1).to({regX:67.1,regY:83.4,rotation:-20.75,x:-259.3,y:-79.35},8).to({regX:67.2,regY:83.5,rotation:-20.7505,x:-243,y:-47.6},11).wait(1));

	// Layer_29
	this.instance_20 = new lib.monsterbits79();
	this.instance_20.setTransform(-256,-145.4,1,1,0,0,0,36.9,10.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(29).to({regX:36.8,regY:10.8,rotation:-73.1804,x:-248.35,y:-137.7},9).to({regX:37,rotation:-79.6784,x:-249.45,y:-139.5},2).to({scaleX:0.9999,scaleY:0.9999,rotation:-61.9721,x:-250.95,y:-145.5},2).to({regX:36.9,regY:10.9,scaleX:1,scaleY:1,rotation:0,x:-256,y:-145.4},7).wait(1).to({regX:36.8,rotation:14.9992,x:-231.25,y:-168.7},8).to({regX:36.9,rotation:0,x:-203.35,y:-194.95},9).to({x:-256,y:-145.4},17).wait(1).to({regY:10.8,rotation:-59.2103,x:-296.85,y:-83.35},15).to({rotation:-74.9987,x:-307.65,y:-74.4},4).wait(1));

	// Layer_30
	this.instance_21 = new lib.monsterbits96();
	this.instance_21.setTransform(-203.95,-6.45,1.3123,0.1723,0,0,0,240.7,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(105));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-519.8,-390.9,632,428.59999999999997);


(lib.Character2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":50,"lose":96};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_49 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_95 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_107 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(21).call(this.frame_49).wait(46).call(this.frame_95).wait(12).call(this.frame_107).wait(1));

	// Layer_6
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-252.5,-252.8);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(108));

	// Layer_5
	this.instance = new lib.monsterbits30();
	this.instance.setTransform(-119.35,-199.4,1.3284,1.3284,-9.9861,0,0,23.4,10);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:10.1,rotation:0,x:-115.85,y:-208.2},13).to({regY:10,rotation:-9.9861,x:-119.35,y:-199.4},15).to({regY:10.1,scaleX:1.3283,scaleY:1.3283,rotation:4.2684,x:-103.7,y:-204.5},1).to({regY:10.2,scaleX:1.3282,scaleY:1.3282,rotation:-29.4387,x:-107.7,y:-199.8},6).to({regX:23.3,regY:10.1,scaleX:1.3283,scaleY:1.3283,rotation:-38.2563,x:-100.75,y:-161.8},4).to({regX:23.4,rotation:4.2684,x:-103.7,y:-204.5},10).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-115.85,y:-208.2},1).to({regX:23.6,regY:9.9,scaleX:1.3283,scaleY:1.3283,rotation:-165.4647,x:-107.25,y:-243.75},15).to({regY:10,rotation:-176.9616,x:-112.4,y:-253.8},4).to({regY:9.9,rotation:-165.4647,x:-107.25,y:-243.75},5).to({regX:23.4,regY:9.8,scaleX:1.3282,scaleY:1.3282,rotation:-18.0492,x:-58.4,y:-228.05},6).to({regY:10.1,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-115.85,y:-208.2},15).wait(1).to({scaleX:1.3283,scaleY:1.3283,rotation:-14.9992,x:-88.95,y:-75.3},11).wait(1));

	// Symbol 56
	this.instance_1 = new lib.monsterbits29();
	this.instance_1.setTransform(-85.4,-112.95,1.3284,1.3284,8.4824,0,0,42.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:42.8,regY:19.9,rotation:0,x:-97.15,y:-120.1},13).to({regX:42.7,regY:19.8,rotation:8.4824,x:-85.4,y:-112.95},15).to({regX:42.8,regY:19.9,scaleX:1.3283,scaleY:1.3283,rotation:-6.4611,x:-94.8,y:-113.25},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-36.933,x:-73.45,y:-122.1},3).to({regY:19.8,rotation:-67.405,x:-52.25,y:-131.4},3).to({regX:42.6,regY:19.9,scaleX:1.3283,scaleY:1.3283,rotation:-3.217,x:-21.4,y:-98.7},4).to({regX:42.8,rotation:-6.4611,x:-94.8,y:-113.25},10).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-97.15,y:-120.1},1).to({regX:42.7,regY:19.8,scaleX:1.3283,scaleY:1.3283,rotation:-71.2274,x:-8.2,y:-215.7},7).to({regX:42.8,scaleX:1.3282,scaleY:1.3282,rotation:-131.2132,x:-33.3,y:-299.95},4).to({scaleX:1.3283,scaleY:1.3283,rotation:-191.1989,x:-99.2,y:-342.9},4).to({scaleX:1.3282,scaleY:1.3282,rotation:-202.6951,x:-124.3,y:-352.45},4).to({scaleX:1.3283,scaleY:1.3283,rotation:-191.1989,x:-99.2,y:-342.9},5).to({regX:42.9,scaleX:1.3282,scaleY:1.3282,rotation:-106.5202,x:12.9,y:-254.2},3).to({regX:42.8,regY:19.7,rotation:-37.2538,x:-11.7,y:-138.8},3).to({regY:19.9,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-97.15,y:-120.1},15).wait(1).to({regY:19.8,scaleX:1.3283,scaleY:1.3283,rotation:-69.5453,x:-75.85,y:-61.65},4).to({rotation:-150.0009,x:-34.95,y:1.85},7).wait(1));

	// Symbol 55
	this.instance_2 = new lib.monsterbits28();
	this.instance_2.setTransform(-134.95,-38.1,1.3284,1.3284,0,0,0,43,9.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(28).to({regY:9.7,scaleX:1.3283,scaleY:1.3283,rotation:-6.4611,x:-122.45,y:-31.1},1).to({rotation:-6.7338,x:13.4,y:-68.05},6).to({rotation:6.7423,x:-45.85,y:-16.5},4).to({rotation:-6.4611,x:-122.45,y:-31.1},10).to({regY:9.6,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-134.95,y:-38.1},1).to({scaleX:1.3283,scaleY:1.3283,rotation:-92.9922,x:56.15,y:-151},7).to({scaleX:1.3282,scaleY:1.3282,rotation:-149.3445,x:57.45,y:-329.35},4).to({regY:9.5,scaleX:1.3283,scaleY:1.3283,rotation:-205.6949,x:-73.9,y:-435.8},4).to({regY:9.6,scaleX:1.3282,scaleY:1.3282,rotation:-217.1914,x:-118.05,y:-448.75},4).to({regY:9.5,scaleX:1.3283,scaleY:1.3283,rotation:-205.6952,x:-73.9,y:-435.8},5).to({regY:9.6,scaleX:1.3282,scaleY:1.3282,rotation:-114.9205,x:100.25,y:-243.95},3).to({regY:9.5,rotation:-10.6947,x:11.3,y:-38.15},3).to({regY:9.6,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-134.95,y:-38.1},15).wait(1).to({scaleX:1.3283,scaleY:1.3283,rotation:-13.6365,x:-8.4,y:-3.05},4).to({rotation:-120.0003,x:24.95,y:-55.2},7).wait(1));

	// Symbol 59
	this.instance_3 = new lib.monsterbits32();
	this.instance_3.setTransform(-243.95,-29.35,1.3284,1.3284,0,0,0,39.9,16.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regY:16.8,scaleX:1.3283,scaleY:1.3283,rotation:-25.3025,x:-255.2,y:-45.45},13).to({regY:16.9,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-243.95,y:-29.35},15).to({scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-228.85,y:-65.85},1).to({regX:39.8,scaleX:1.3282,scaleY:1.3282,rotation:-22.6895,x:-240,y:-63.2},3).to({regX:39.6,rotation:9.4051,x:-251,y:-92.1},3).to({regX:39.8,regY:17,scaleX:1.3283,scaleY:1.3283,rotation:33.4162,x:-261.4,y:-125},4).to({regX:39.6,regY:17.1,scaleX:1.3282,scaleY:1.3282,rotation:-83.3435,x:-213.1,y:-86.85},4).to({regX:39.9,regY:16.9,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-228.85,y:-65.85},6).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-243.95,y:-29.35},1).to({scaleX:1.3283,scaleY:1.3283,rotation:-31.5234,x:-171.5,y:-59.8},5).to({rotation:-63.0491,x:-147.75,y:-63.7},5).to({regY:16.8,rotation:-25.6935,x:-145.25,y:-54.15},5).wait(15).to({regY:16.9,rotation:-63.0491,x:-147.75,y:-63.7},5).to({rotation:-31.5234,x:-171.5,y:-59.8},5).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-243.95,y:-29.35},5).wait(1).to({scaleX:1.3283,scaleY:1.3283,rotation:-9.1981,x:-227.15,y:-41.75},5).to({rotation:-20.2397,x:-206.9,y:-56.7},6).wait(1));

	// Symbol 58
	this.instance_4 = new lib.monsterbits31();
	this.instance_4.setTransform(-225.45,-67.75,1.3284,1.3284,0,0,0,27.5,18.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:27.6,scaleX:1.3283,scaleY:1.3283,rotation:-6.1961,x:-244.05,y:-82.05},13).to({regX:27.5,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-225.45,y:-67.75},15).to({regY:18.7,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-250.65,y:-104.8},1).to({regX:27.4,regY:18.8,scaleX:1.3282,scaleY:1.3282,rotation:-17.7047,x:-232.55,y:-106.4},3).to({regY:18.7,scaleX:1.3281,scaleY:1.3281,rotation:4.942,x:-226.3,y:-131},3).to({regY:18.9,scaleX:1.3283,scaleY:1.3283,rotation:33.4162,x:-224.85,y:-146.8},4).to({scaleX:1.3282,scaleY:1.3282,rotation:-47.041,x:-235.2,y:-129.8},4).to({regX:27.5,regY:18.7,scaleX:1.3283,scaleY:1.3283,rotation:-54.7864,x:-250.65,y:-104.8},6).to({regY:18.8,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-225.45,y:-67.75},1).to({regX:27.6,regY:18.7,scaleX:1.3283,scaleY:1.3283,rotation:-83.2967,x:-203.1,y:-88.1},5).to({regX:27.5,rotation:-62.1273,x:-172.05,y:-96.7},5).to({regY:18.8,rotation:-25.6935,x:-145.2,y:-96.65},5).wait(15).to({regY:18.7,rotation:-62.1273,x:-172.05,y:-96.7},5).to({regX:27.6,rotation:-83.2967,x:-203.1,y:-88.1},5).to({regX:27.5,regY:18.8,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-225.45,y:-67.75},5).wait(1).to({regY:18.7,scaleX:1.3283,scaleY:1.2761,rotation:-47.1631,x:-235.85,y:-75.1},5).to({regX:27.6,scaleY:1.3283,rotation:-108.2262,x:-238.95,y:-66},6).wait(1));

	// Symbol 60
	this.instance_5 = new lib.monsterbits33();
	this.instance_5.setTransform(-285.65,5.35,1.3284,1.3284,0,0,0,12.9,9.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regY:9,scaleX:1.3283,scaleY:1.3283,rotation:14.9992,y:0.5},13).to({regY:9.1,scaleX:1.3284,scaleY:1.3284,rotation:0,y:5.35},15).to({regX:12.8,regY:9.2,scaleX:1.3283,scaleY:1.3283,rotation:-9.786,x:-231,y:-10.45},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-8.4218,x:-269.45,y:-14.6},3).to({regY:9.3,rotation:82.9396,x:-302.35,y:-63.7},3).to({regY:9.2,rotation:63.4161,x:-315.3,y:-123.85},4).to({regX:12.7,regY:9.3,rotation:17.2744,x:-267,y:-57.75},2).to({rotation:-5.7913,x:-227.5,y:-40.9},1).to({regY:9.2,rotation:-28.8632,x:-187.8,y:-37.3},1).to({regX:12.8,scaleX:1.3283,scaleY:1.3283,rotation:-9.786,x:-231,y:-10.45},6).to({regX:12.9,regY:9.1,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-285.65,y:5.35},1).to({regY:9,scaleX:1.3283,scaleY:1.3283,rotation:-11.0616,x:-194.65,y:-10.45},5).to({regX:12.8,rotation:-31.8734,x:-140.15,y:-11.35},5).to({regY:8.9,scaleX:1.3282,scaleY:1.3282,rotation:-5.1379,x:-145.8,y:-10.1},1).to({regX:12.9,scaleX:1.3283,scaleY:1.3283,rotation:-8.4019,x:-151.25,y:-8.8},1).to({regY:9,rotation:-10.694,x:-167.8,y:-4.85},3).wait(15).to({regY:8.9,rotation:-8.4019,x:-151.25,y:-8.8},3).to({regX:12.8,scaleX:1.3282,scaleY:1.3282,rotation:-5.1379,x:-145.8,y:-10.1},1).to({regY:9,scaleX:1.3283,scaleY:1.3283,rotation:-31.8734,x:-140.15,y:-11.35},1).to({regX:12.9,rotation:-11.0618,x:-194.65,y:-10.45},5).to({regY:9.1,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-285.65,y:5.35},5).wait(1).to({x:-236.1,y:-8.75},11).wait(1));

	// Layer_14
	this.instance_6 = new lib.monsterbits26();
	this.instance_6.setTransform(-93.45,-207,1.3284,1.3284,0,0,0,9.9,30.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({scaleX:1.3283,scaleY:1.3283,rotation:-14.9992,x:-99.1,y:-208.55},13).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-93.45,y:-207},15).to({regX:9.8,scaleX:1.3283,scaleY:1.3283,rotation:18.7295,x:-91.85,y:-197.4},1).to({scaleX:1.3282,scaleY:1.3282,rotation:-13.9073,x:-58.65,y:-197},6).to({scaleX:1.3283,scaleY:1.3283,rotation:-22.0131,x:-28.3,y:-150.35},4).to({rotation:18.7295,x:-91.85,y:-197.4},10).to({regX:9.9,scaleX:1.3284,scaleY:1.3284,rotation:0,x:-93.45,y:-207},1).to({regX:9.8,scaleX:1.3283,scaleY:1.3283,rotation:-55.6931,x:-79.1,y:-278.35},15).to({regX:9.9,scaleX:1.3282,scaleY:1.3282,rotation:-40.694,x:-79.05,y:-278.5},4).to({regX:9.8,scaleX:1.3283,scaleY:1.3283,rotation:-55.6931,x:-79.1,y:-278.35},5).to({regX:9.9,rotation:-10.694,x:-33.55,y:-250.25},6).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-93.45,y:-207},15).wait(1).to({scaleX:1.3283,scaleY:1.3283,rotation:29.9991,x:-55.1,y:-75.75},11).wait(1));

	// Layer_15
	this.instance_7 = new lib.monsterbits27();
	this.instance_7.setTransform(-115.9,-208.25,1.3284,1.3284,0,0,0,112,19.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({scaleX:1.3283,scaleY:1.3283,rotation:7.975,x:-115.85},13).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-115.9},15).to({scaleX:1.3283,scaleY:1.3283,rotation:12.9296,x:-115.95},1).to({regX:111.9,scaleX:1.3282,scaleY:1.3282,rotation:26.029,x:-80.55,y:-202.9},6).to({regX:112,regY:19.7,scaleX:1.3283,scaleY:1.3283,rotation:48.4153,x:-46.9,y:-157.9},4).to({regY:19.6,rotation:12.9296,x:-115.95,y:-208.25},10).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-115.9},1).to({scaleX:1.3283,scaleY:1.3283,rotation:-25.6935,x:-107.35,y:-270.8},15).wait(9).to({rotation:-9.5336,x:-60,y:-246.45},6).to({scaleX:1.3284,scaleY:1.3284,rotation:0,x:-115.9,y:-208.25},15).wait(1).to({scaleX:1.3283,scaleY:1.3283,rotation:45.0005,x:-66.2,y:-72.3},11).wait(1));

	// Symbol 59
	this.instance_8 = new lib.monsterbits32();
	this.instance_8.setTransform(-261.2,-28.1,1.3283,1.3283,14.9992,0,0,37.1,21);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:37,rotation:-6.9694,x:-261.35,y:-44.6},13).to({regX:37.1,rotation:14.9992,x:-261.2,y:-28.1},15).to({regX:37,regY:21.2,rotation:-52.2275,x:-214.15,y:-60.3},1).to({regX:36.9,scaleX:1.3282,scaleY:1.3282,rotation:-21.631,x:-249.3,y:-66.75},3).to({rotation:8.9643,x:-275.8,y:-113.3},3).to({regX:37,rotation:63.4155,x:-278.35,y:-147.25},4).to({regY:21.1,rotation:-87.8424,x:-225.05,y:-88.35},4).to({regY:21.2,scaleX:1.3283,scaleY:1.3283,rotation:-52.2275,x:-214.15,y:-60.3},6).to({regY:21,rotation:-45.0005,x:-218.7,y:-58.9},1).to({rotation:-22.1285,x:-196.85,y:-49},10).to({regY:20.9,scaleX:1.3282,scaleY:1.3282,rotation:-17.5551,x:-173.8,y:-60.25},2).to({regX:37.1,scaleX:1.3283,scaleY:1.3283,rotation:-10.6947,x:-160.25,y:-45.5},3).wait(15).to({regX:37,scaleX:1.3282,scaleY:1.3282,rotation:-17.5551,x:-173.8,y:-60.25},3).to({regY:21,scaleX:1.3283,scaleY:1.3283,rotation:-22.1285,x:-196.85,y:-49},2).to({rotation:-45.0005,x:-218.7,y:-58.9},10).to({regX:37.1,rotation:14.9992,x:-261.2,y:-28.1},1).to({regY:20.9,rotation:-8.0183,x:-231.2,y:-63.25},11).wait(1));

	// Symbol 58
	this.instance_9 = new lib.monsterbits31();
	this.instance_9.setTransform(-241.05,-51.75,1.3283,1.3283,14.9992,0,0,20.8,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({y:-68.4},13).to({y:-51.75},15).to({regX:20.7,rotation:-35.4983,x:-225,y:-80.05},1).to({scaleX:1.3281,scaleY:1.3281,rotation:-17.4216,x:-246.35,y:-101.65},3).to({regY:30.8,rotation:60.6552,x:-248,y:-122.8},3).to({scaleX:1.3282,scaleY:1.3282,rotation:63.4155,x:-247.2,y:-147.95},4).to({rotation:42.2737,x:-243.05,y:-134.95},1).to({regY:30.9,rotation:-21.1499,x:-230.25,y:-111.35},3).to({regY:30.7,scaleX:1.3283,scaleY:1.3283,rotation:-35.4983,x:-225,y:-80.05},6).to({regX:20.8,rotation:14.9992,x:-218.1,y:-68.45},1).to({regX:20.7,scaleX:1.3282,scaleY:1.3282,rotation:17.1681,x:-193.9,y:-83.15},5).to({scaleX:1.3283,scaleY:1.3283,rotation:19.3379,x:-182.25,y:-79.8},5).to({rotation:-10.6947,x:-152.5,y:-75.45},5).to({rotation:-10.6947},9).wait(6).to({rotation:19.3379,x:-182.25,y:-79.8},5).to({scaleX:1.3282,scaleY:1.3282,rotation:17.1681,x:-193.9,y:-83.15},5).to({regX:20.8,scaleX:1.3283,scaleY:1.3283,rotation:14.9992,x:-218.1,y:-68.45},5).to({x:-241.05,y:-51.75},1).to({regX:20.7,regY:30.6,rotation:8.374,x:-235.15,y:-51.9},2).to({regX:20.6,regY:30.5,scaleX:1.3282,scaleY:1.1989,rotation:-16.582,x:-233.55,y:-56.3},2).to({regY:30.4,scaleY:1.2728,rotation:-66.499,x:-229.85,y:-59.05},4).to({regX:20.8,regY:30.7,scaleX:1.3283,scaleY:1.3283,rotation:-103.9357,x:-226.75,y:-69.5},3).wait(1));

	// Symbol 60
	this.instance_10 = new lib.monsterbits33();
	this.instance_10.setTransform(-296.75,-14.95,1.3283,1.3283,14.9992,0,0,18.2,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({rotation:14.9987,x:-294,y:-19.25},13).to({rotation:14.9992,x:-296.75,y:-14.95},15).to({rotation:-9.786,x:-211.7,y:-22.05},1).to({regX:18.1,regY:3.7,scaleX:1.3282,scaleY:1.3282,rotation:0.5753,x:-273.2,y:-32.75},3).to({regY:3.9,rotation:70.9391,x:-312.1,y:-92.95},3).to({regX:18.2,regY:3.8,rotation:108.4137,x:-311.7,y:-165.05},4).to({regY:3.9,rotation:18.7742,x:-276.35,y:-89.85},2).to({rotation:3.954,x:-235.75,y:-62.1},1).to({regY:3.8,rotation:-10.8647,x:-195,y:-47.75},1).to({regY:3.6,scaleX:1.3283,scaleY:1.3283,rotation:-9.786,x:-211.7,y:-22.05},6).to({scaleX:1.3284,scaleY:1.3284,rotation:-7.4916,x:-222.95,y:-18.3},1).to({scaleX:1.3283,scaleY:1.3283,rotation:-5.9847,x:-225,y:-18.1},10).to({regX:18.1,regY:3.5,scaleX:1.3282,scaleY:1.3282,rotation:-12.186,x:-199.5,y:-33.8},2).to({regY:3.6,scaleX:1.3283,scaleY:1.3283,rotation:-5.2292,x:-186.6,y:-18.2},3).to({rotation:-5.2293},9).wait(6).to({regY:3.5,scaleX:1.3282,scaleY:1.3282,rotation:-12.186,x:-199.5,y:-33.8},3).to({regX:18.2,regY:3.6,scaleX:1.3283,scaleY:1.3283,rotation:-5.9847,x:-225,y:-18.1},2).to({scaleX:1.3284,scaleY:1.3284,rotation:-7.4916,x:-222.95,y:-18.3},10).to({scaleX:1.3283,scaleY:1.3283,rotation:14.9992,x:-296.75,y:-14.95},1).to({rotation:0,x:-260.9,y:-39.4},11).wait(1));

	// Symbol 57
	this.instance_11 = new lib.monsterbits30();
	this.instance_11.setTransform(-111.8,-151.25,1.3283,1.3283,14.9992,0,0,34.4,50.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(28).to({regX:34.2,rotation:4.259,x:-101.5,y:-153},1).to({regY:51,scaleX:1.3282,scaleY:1.3282,rotation:-28.5342,x:-59,y:-166.7},6).to({rotation:-36.7431,x:-29.75,y:-130.1},4).to({regY:50.9,scaleX:1.3283,scaleY:1.3283,rotation:4.259,x:-101.5,y:-153},10).to({regX:34.4,rotation:14.9992,x:-111.8,y:-151.25},1).to({regX:34.5,rotation:-130.6927,x:-43.05,y:-259.55},15).to({regX:34.6,scaleX:1.3282,scaleY:1.3282,rotation:-139.9305,x:-56.7,y:-270.65},4).to({regX:34.5,rotation:-130.6931,x:-43.05,y:-259.55},5).to({regX:34.4,scaleX:1.3283,scaleY:1.3283,rotation:-20.1961,x:-33.75,y:-187.15},6).to({rotation:14.9992,x:-111.8,y:-151.25},15).to({rotation:14.9992},1).to({regY:50.8,rotation:-60.0007,x:-34.75,y:-77.9},11).wait(1));

	// Symbol 56
	this.instance_12 = new lib.monsterbits29();
	this.instance_12.setTransform(-135.9,-78.45,1.3283,1.3283,21.4576,0,0,36.4,52.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({rotation:14.9992,y:-83.6},13).to({rotation:21.4576,y:-78.45},15).to({rotation:4.259,x:-110.15,y:-85.25},1).to({regX:36.2,scaleX:1.3282,scaleY:1.3282,rotation:-79.9806,x:1.75,y:-130.2},6).to({regX:36.4,scaleX:1.3283,scaleY:1.3283,rotation:-27.5356,x:5.6,y:-77.8},4).to({rotation:4.259,x:-110.15,y:-85.25},10).to({rotation:14.9992,x:-135.9,y:-78.45},1).to({rotation:-152.9334,x:21.4,y:-324.8},15).to({scaleX:1.3282,scaleY:1.3282,rotation:-162.1706,x:-3.6,y:-345.25},4).to({rotation:-152.9331,x:21.4,y:-324.8},5).to({rotation:-47.9349,x:19.45,y:-97},6).to({scaleX:1.3283,scaleY:1.3283,rotation:14.9992,x:-135.9,y:-78.45},15).to({rotation:14.9992},1).to({regX:36.5,rotation:-120.0015,x:-115.05,y:-74.75},11).wait(1));

	// Symbol 55
	this.instance_13 = new lib.monsterbits28();
	this.instance_13.setTransform(-162.35,-48.75,1.3283,1.3283,0.0494,0,0,42.9,9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(28).to({regX:43,regY:9.6,rotation:4.259,x:-143.45,y:-39.95},1).to({regX:42.8,scaleX:1.3282,scaleY:1.3282,rotation:-38.7683,x:35.9,y:-97.9},6).to({regX:42.9,regY:9.7,rotation:-12.5348,x:0.85,y:-30.35},4).to({regX:43,regY:9.6,scaleX:1.3283,scaleY:1.3283,rotation:4.259,x:-143.45,y:-39.95},10).to({rotation:14.9992,x:-174.35,y:-48.05},1).to({regX:42.9,regY:9.5,scaleX:1.3282,scaleY:1.3282,rotation:-152.165,x:65,y:-350.75},15).to({regY:9.6,rotation:-161.4029,x:35.3,y:-378.05},4).to({regY:9.5,rotation:-152.165,x:65,y:-350.75},5).to({regX:43,regY:9.6,rotation:-103.7363,x:63.2,y:-195.5},3).to({regX:42.9,regY:9.4,scaleX:1.3283,scaleY:1.3283,rotation:-9.9199,x:26.55,y:-49.45},3).to({regX:43,regY:9.6,rotation:14.9992,x:-174.35,y:-48.05},15).to({rotation:14.9992},1).to({rotation:-135,x:-1.7,y:-60.5},11).wait(1));

	// Layer_4
	this.instance_14 = new lib.monsterbits96();
	this.instance_14.setTransform(-175.6,-6.65,0.8262,0.1723,0,0,0,240.7,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(108));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-374.4,-515.2,534.0999999999999,607.5);


(lib.Character1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":54,"lose":85};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_53 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_84 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(25).call(this.frame_53).wait(31).call(this.frame_84).wait(15).call(this.frame_99).wait(1));

	// Layer_5
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-213.1,-269.15);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(100));

	// Symbol 10
	this.instance = new lib.monsterbits14();
	this.instance.setTransform(-61.65,-203.55,1,1,0,0,0,54.5,14.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-14.9992,x:-52.65,y:-195.65},14).to({rotation:0,x:-61.65,y:-203.55},14).to({regX:54.6,regY:14.7,rotation:-82.6418,x:-70.9,y:-182.45},1).to({regX:54.5,scaleX:0.9999,scaleY:0.9999,rotation:40.115,x:-41.1,y:-164.85},12).to({regX:54.6,scaleX:1,scaleY:1,rotation:-82.6418,x:-70.9,y:-182.45},12).to({regX:54.5,regY:14.8,rotation:-83.8524,x:-83,y:-185.9},1).to({rotation:-109.044,x:-93.7,y:-188.3},15).to({rotation:-83.8524,x:-83,y:-185.9},15).wait(1).to({regY:14.7,scaleX:0.9999,scaleY:0.9999,rotation:-8.8519,x:-41.95,y:-163.4},14).wait(1));

	// Symbol 21
	this.instance_1 = new lib.monsterbits19();
	this.instance_1.setTransform(-89.9,-150.75,1,1,0,0,0,63.6,78.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:7.9754,x:-82.1},14).to({rotation:0,x:-89.9},14).to({rotation:5.4839,x:-82.95,y:-142.6},1).to({rotation:9.1064,x:-83,y:-133.2},7).to({rotation:11.6967,x:-82.95,y:-126.45},5).to({rotation:5.4839,y:-142.6},12).to({rotation:0,x:-89.9,y:-150.75},1).to({regY:78.1,rotation:-14.9992,y:-150.8},15).to({regY:78.2,rotation:0,y:-150.75},15).wait(1).to({rotation:29.9992,x:-79.6,y:-137},14).wait(1));

	// Symbol 18
	this.instance_2 = new lib.monsterbits18();
	this.instance_2.setTransform(-63,-229.2,1,1,0,0,0,42.5,68.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:42.4,rotation:14.9992,x:-49.45,y:-227.9},14).to({regX:42.5,rotation:0,x:-63,y:-229.2},14).to({x:-64.8,y:-221.8},1).to({regX:42.4,regY:68.1,rotation:-17.1973,x:-61.3,y:-213.8},5).to({regX:42.5,regY:68.2,rotation:14.9992,x:-56.3,y:-202.2},7).to({rotation:0,x:-64.8,y:-221.8},12).to({x:-63,y:-229.2},1).to({regX:42.4,regY:68.1,rotation:2.2134,x:-69.8,y:-229.9},4).to({regY:68,rotation:-10.4951,x:-76.4,y:-230.55},4).to({rotation:-4.9513,x:-81.5,y:-230.95},3).to({regY:68.2,rotation:-14.9992,x:-88.1,y:-231.35},4).to({regY:68.1,rotation:-4.2889,x:-81.4,y:-230.9},4).to({regX:42.5,rotation:-10.1905,x:-74.7,y:-230.4},4).to({regX:42.4,regY:68,rotation:2.364,x:-68.2,y:-229.8},4).to({regX:42.5,regY:68.2,rotation:0,x:-63,y:-229.2},3).wait(1).to({regY:68.1,rotation:97.283,x:-22.1,y:-185.3},14).wait(1));

	// Symbol 46
	this.instance_3 = new lib.monsterbits20();
	this.instance_3.setTransform(-91.15,-79.45,1,1,0,0,0,33.5,15.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(28).to({scaleX:0.9999,scaleY:0.9999,rotation:34.7746,x:-122.8,y:-86.5},1).to({rotation:-35.4974,x:-68.7,y:-75.2},12).to({rotation:-10.4297,x:-73.1,y:-67.55},3).to({rotation:39.7052,x:-112.4,y:-75},6).to({scaleX:1,scaleY:1,rotation:64.7746,x:-120.15,y:-78.7},3).to({rotation:0,x:-91.15,y:-79.45},1).wait(46));

	// Symbol 47
	this.instance_4 = new lib.monsterbits21();
	this.instance_4.setTransform(-93.1,-53.7,1,1,0,0,0,33.9,14.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(28).to({regX:33.8,scaleX:0.9999,scaleY:0.9999,rotation:117.2704,x:-148.85,y:-66.35},1).to({rotation:-32.73,x:-46.85,y:-55.2},12).to({rotation:4.77,x:-56,y:-44.95},3).to({regX:33.6,regY:14.2,scaleX:0.9998,scaleY:0.9998,rotation:19.7728,x:-125.8,y:-46.85},6).to({regX:33.8,regY:14.1,scaleX:0.9999,scaleY:0.9999,rotation:117.2704,x:-148.85,y:-66.35},3).to({regX:33.9,scaleX:1,scaleY:1,rotation:0,x:-93.1,y:-53.7},1).wait(46));

	// Symbol 46
	this.instance_5 = new lib.monsterbits20();
	this.instance_5.setTransform(-108.65,-87.5,1,1,0,0,0,33.5,15.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(28).to({regY:15.1,rotation:-60.2372,x:-72.6,y:-77},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-13.2567,x:-119.2,y:-83.6},7).to({regX:33.4,rotation:20.3002,x:-114.7,y:-81.3},5).to({regX:33.5,scaleX:1,scaleY:1,rotation:-60.2372,x:-72.6,y:-77},12).to({regY:15.2,rotation:0,x:-108.65,y:-87.5},1).wait(46));

	// Symbol 47
	this.instance_6 = new lib.monsterbits21();
	this.instance_6.setTransform(-110.6,-61.75,1,1,0,0,0,33.9,14.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(28).to({regX:33.8,regY:14.2,scaleX:0.9999,scaleY:0.9999,rotation:-30.238,x:-44.5,y:-64.55},1).to({regX:33.7,regY:14.1,rotation:5.8397,x:-123.75,y:-63.5},7).to({regX:33.8,regY:14.2,rotation:108.7546,x:-135.6,y:-48.6},5).to({rotation:-30.238,x:-44.5,y:-64.55},12).to({regX:33.9,regY:14.1,scaleX:1,scaleY:1,rotation:0,x:-110.6,y:-61.75},1).wait(46));

	// Layer 12
	this.instance_7 = new lib.monsterbits14();
	this.instance_7.setTransform(-61.65,-203.55,1,1,0,0,0,54.5,14.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:54.4,rotation:38.2197,x:-67.55,y:-195.15},14).to({regX:54.5,rotation:0,x:-61.65,y:-203.55},14).to({rotation:55.1979,x:-72.5,y:-194.1},1).to({rotation:-95.7977,x:-65.55,y:-166.05},12).to({rotation:55.1979,x:-72.5,y:-194.1},12).to({rotation:-103.2729,x:-85.1,y:-184.85},1).to({rotation:-142.7636,x:-71.45,y:-184.9},15).to({rotation:-103.2729,x:-85.1,y:-184.85},15).wait(1).to({rotation:-28.2728,x:-85.15,y:-184.8},14).wait(1));

	// Layer_4
	this.instance_8 = new lib.monsterbits96();
	this.instance_8.setTransform(-90.6,-15.9,0.7359,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(100));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-267.8,-304.7,354.4,330.3);


(lib.Character0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":53,"lose":85};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay('wait');
	}
	this.frame_52 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_84 = function() {
		this.gotoAndPlay('win');
	}
	this.frame_101 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(24).call(this.frame_52).wait(32).call(this.frame_84).wait(17).call(this.frame_101).wait(1));

	// Layer_10
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-277.3,-224.05);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(102));

	// Layer_4
	this.instance = new lib.monsterbits34("synched",0);
	this.instance.setTransform(-66.6,-49.45,1,1,0,0,0,0.1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:0,rotation:2.4714,x:-67.65},14).to({regX:0.1,rotation:0,x:-66.6},14).to({x:-122.25},1).to({regX:-0.1,regY:0.4,rotation:46.3194,x:-116.7,y:-58.2},7).to({regX:0,regY:0.5,rotation:-21.4975,x:-58.45,y:-63.1},4).to({regX:-0.1,rotation:-1.1236,x:-60.6,y:-52.35},3).to({regX:0.1,rotation:0,x:-122.25,y:-49.45},9).to({x:-66.6},1).to({rotation:14.9992,x:-87.9,y:-54.4},16).to({rotation:0,x:-66.6,y:-49.45},15).to({startPosition:0},1).to({rotation:14.9992,x:-75.4,y:-49.4},16).wait(1));

	// Layer_1
	this.instance_1 = new lib.monsterbits24();
	this.instance_1.setTransform(-126.2,-123.5,1,1,-29.9992,0,0,26.9,24.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-32.7397,x:-126.15,y:-123.55},14).to({rotation:-29.9992,x:-126.2,y:-123.5},14).to({rotation:35.7497,x:-119.6,y:-142.9},1).to({scaleX:0.9999,scaleY:0.9999,rotation:-4.4398,x:-111.9,y:-150.6},11).to({rotation:-10.8293,y:-149.4},3).to({scaleX:1,scaleY:1,rotation:35.7497,x:-119.6,y:-142.9},9).to({rotation:-29.9992,x:-126.2,y:-123.5},1).to({rotation:0,x:-118.7,y:-158.8},16).to({rotation:-29.9992,x:-126.2,y:-123.5},15).wait(1).to({rotation:-89.9983,x:-126.45,y:-62.1},16).wait(1));

	// Layer_3
	this.instance_2 = new lib.monsterbits23();
	this.instance_2.setTransform(-55.35,-165.25,1,1,0,0,0,16.7,23.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:16.6,rotation:17.7214,x:-52.1,y:-161.65},14).to({regX:16.7,rotation:0,x:-55.35,y:-165.25},14).wait(1).to({rotation:9.7586,x:-37.9,y:-168.15},11).to({rotation:0,x:-55.35,y:-165.25},12).wait(1).to({regX:16.6,regY:23.3,rotation:45,x:-55.4,y:-198.7},16).to({regX:16.7,regY:23.2,rotation:0,x:-55.35,y:-165.25},15).wait(1).to({regX:16.6,rotation:59.9996,x:-52.8,y:-129.9},16).wait(1));

	// Layer_2
	this.instance_3 = new lib.monsterbits25();
	this.instance_3.setTransform(-201,-156.6,1,1,4.7167,0,0,220.9,164.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({rotation:7.4391,x:-197.85,y:-159.9},14).to({rotation:4.7167,x:-201,y:-156.6},14).wait(1).to({regX:220.8,rotation:14.4743,x:-182.95,y:-184.3},11).to({regX:220.9,rotation:4.7167,x:-201,y:-156.6},12).to({rotation:4.7167},1).to({regX:220.8,regY:164,rotation:-4.2608,x:-201.4,y:-186.75},16).to({regX:220.9,regY:164.1,rotation:4.7167,x:-201,y:-156.6},15).wait(1).to({rotation:19.7154,y:-149.15},16).wait(1));

	// Layer_5
	this.instance_4 = new lib.monsterbits23();
	this.instance_4.setTransform(-34.3,-188.1,1,1,0,0,0,16.7,23.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regY:23.1,rotation:17.7214,x:-29.85,y:-183.5},14).to({regY:23.2,rotation:0,x:-34.3,y:-188.1},14).wait(1).to({regX:16.6,rotation:9.7586,x:-13.35,y:-187.1},11).to({regX:16.7,rotation:0,x:-34.3,y:-188.1},12).wait(1).to({rotation:45,x:-36.4,y:-210.1},16).to({rotation:0,x:-34.3,y:-188.1},15).wait(1).to({regX:16.6,regY:23.3,rotation:44.9994,x:-45.65,y:-132.25},16).wait(1));

	// Layer_6
	this.instance_5 = new lib.monsterbits34("synched",0);
	this.instance_5.setTransform(-46.8,-78.8,1,1,0,0,0,0.1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({startPosition:0},14).to({startPosition:0},14).to({rotation:-14.9992,x:-36.75},1).to({regX:-0.1,rotation:-0.7231,x:-52.5,y:-61},3).to({regX:0.1,regY:0.4,rotation:7.1732,x:-127.25,y:-68.95},8).to({scaleX:0.9999,scaleY:0.9999,rotation:-3.9919,x:-99.8,y:-89.35},3).to({regY:0.3,scaleX:1,scaleY:1,rotation:-22.6041,x:-53.9,y:-81.95},5).to({regY:0.5,rotation:-14.9992,x:-36.75,y:-78.8},4).to({rotation:0,x:-46.8},1).to({rotation:14.9992,x:-69.3,y:-78.75},16).to({rotation:0,x:-46.8,y:-78.8},15).to({startPosition:0},1).to({rotation:14.9992,x:-61.25,y:-68.75},16).wait(1));

	// Layer_9
	this.instance_6 = new lib.monsterbits96();
	this.instance_6.setTransform(-195.2,-7.2,1.0991,0.1723,0,0,0,240.8,240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(102));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-466.1,-367.8,539.8000000000001,437.3);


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


(lib.os_saveList = function(mode,startPosition,loop,reversed) {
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
	this.previewSound = new lib.previewSound();
	this.previewSound.name = "previewSound";
	this.previewSound.setTransform(595.45,165.2,1,1,0,0,0,20,20);
	this.previewSound.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.previewSound).wait(1));

	// looponoff
	this.nsLenLoop = new lib.nslenLoop();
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
	this.grc_set = new lib.btn();
	this.grc_set.name = "grc_set";
	this.grc_set.setTransform(469.7,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_set, 0, 1, 2, false, new lib.btn(), 3);

	this.grc_cancel = new lib.btn();
	this.grc_cancel.name = "grc_cancel";
	this.grc_cancel.setTransform(303.2,329.5,0.7114,0.7209,0,0,0,1.6,0.1);
	new cjs.ButtonHelper(this.grc_cancel, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.grc_cancel},{t:this.grc_set}]}).wait(1));

	// bg1
	this.instance = new lib.os_Symbol59();
	this.instance.setTransform(463.3,261.45,1,1,0,0,0,174.4,135.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg0
	this.saveCover = new lib.os_saveListCover();
	this.saveCover.name = "saveCover";
	this.saveCover.setTransform(470.6,268.8,1,1,0,0,0,475.6,270.8);
	new cjs.ButtonHelper(this.saveCover, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.saveCover).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_saveList, new cjs.Rectangle(-5,-2,951.2,541.5), null);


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
	this.clock.setTransform(-47.5,126.65,1,1,0,0,0,17.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// Layer_5
	this.mls = new cjs.Text("000 ", "20px 'Arial'");
	this.mls.name = "mls";
	this.mls.textAlign = "right";
	this.mls.lineHeight = 23;
	this.mls.lineWidth = 42;
	this.mls.parent = this;
	this.mls.setTransform(225.95,92.05);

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
	this.info.setTransform(-55.85,24);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// text
	this.tClear = new cjs.Text("Clear", "22px 'Arial'");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-137.5,78);

	this.tStart = new cjs.Text("Start", "22px 'Arial'");
	this.tStart.name = "tStart";
	this.tStart.textAlign = "center";
	this.tStart.lineHeight = 25;
	this.tStart.lineWidth = 88;
	this.tStart.parent = this;
	this.tStart.setTransform(-137,37.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.tStart},{t:this.tClear}]}).wait(1));

	// nostoppingnow
	this.alarmWarning_mc = new lib.timerclockbgNoStop();
	this.alarmWarning_mc.name = "alarmWarning_mc";
	this.alarmWarning_mc.setTransform(-140.45,39.5,1,1,0,0,0,50.9,13);
	this.alarmWarning_mc.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.alarmWarning_mc).wait(1));

	// Layer_2
	this.bClear = new lib.Symbol1();
	this.bClear.name = "bClear";
	this.bClear.setTransform(-137.5,90.5,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bClear, 0, 1, 2, false, new lib.Symbol1(), 3);

	this.bStart = new lib.Symbol1();
	this.bStart.name = "bStart";
	this.bStart.setTransform(-136.5,51.55,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bStart, 0, 1, 2, false, new lib.Symbol1(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bStart},{t:this.bClear}]}).wait(1));

	// Layer_4
	this.instance = new lib.Symbol3();
	this.instance.setTransform(89.5,71.65,1,1,0,0,0,173.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ingametimer1, new cjs.Rectangle(-245.1,17.2,510.1,114.3), null);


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
	this.lightbox = new lib.os_saveList();
	this.lightbox.name = "lightbox";
	this.lightbox.setTransform(475.6,265.8,1,1,0,0,0,475.6,270.8);
	this.lightbox.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.lightbox).wait(1));

	// loader bar
	this.loader = new lib.os_characterLoader();
	this.loader.name = "loader";
	this.loader.setTransform(471,265,1,1,0,0,0,471,265);
	this.loader.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.loader).wait(1));

	// back to timer
	this.back = new lib.os_backArrow();
	this.back.name = "back";
	this.back.setTransform(45,22.5,1,1,0,0,0,45,22.5);
	this.back.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.back).wait(1));

	// save_update_etc
	this.list = new lib.rtyui1();
	this.list.name = "list";

	this.timeline.addTween(cjs.Tween.get(this.list).wait(1));

	// timer
	this.timer = new lib.os_Symbol48();
	this.timer.name = "timer";
	this.timer.setTransform(156.5,0);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// bg
	this.bg = new lib.os_mn8();
	this.bg.name = "bg";
	this.bg.setTransform(471,268.1,1,1,0,0,0,471,268.1);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-107.7,-7,1054.7,543), null);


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

	// menu
	this.settings = new lib.duck_race_flascr_set_18();
	this.settings.name = "settings";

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

	// dinos
	this.guy0 = new lib.Character0();
	this.guy0.name = "guy0";
	this.guy0.setTransform(-862.25,-499.35);

	this.guy5 = new lib.Character5();
	this.guy5.name = "guy5";
	this.guy5.setTransform(-869.3,-187.4);

	this.guy3 = new lib.Character3();
	this.guy3.name = "guy3";
	this.guy3.setTransform(364,-530);

	this.guy8 = new lib.Character8();
	this.guy8.name = "guy8";
	this.guy8.setTransform(301.6,-154.9);

	this.guy6 = new lib.Character6();
	this.guy6.name = "guy6";
	this.guy6.setTransform(-524.1,-175.25);

	this.guy7 = new lib.Character7();
	this.guy7.name = "guy7";
	this.guy7.setTransform(5.5,-171.05);

	this.guy9 = new lib.Character9();
	this.guy9.name = "guy9";
	this.guy9.setTransform(756.6,-166.75);

	this.guy4 = new lib.Character4();
	this.guy4.name = "guy4";
	this.guy4.setTransform(702.15,-457.9);

	this.guy1 = new lib.Character1();
	this.guy1.name = "guy1";
	this.guy1.setTransform(-557.1,-491.1);

	this.guy2 = new lib.Character2();
	this.guy2.name = "guy2";
	this.guy2.setTransform(-141.15,-500.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.guy2},{t:this.guy1},{t:this.guy4},{t:this.guy9},{t:this.guy7},{t:this.guy6},{t:this.guy8},{t:this.guy3},{t:this.guy5},{t:this.guy0}]}).wait(1));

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

	// hills
	this.hills = new lib.sky();
	this.hills.name = "hills";
	this.hills.setTransform(0,33.9,1,1,0,0,0,0,33.9);

	this.timeline.addTween(cjs.Tween.get(this.hills).wait(1));

	// grass
	this.grass = new lib.Symbol4();
	this.grass.name = "grass";
	this.grass.setTransform(-21.9,107.55);

	this.timeline.addTween(cjs.Tween.get(this.grass).wait(1));

	// clouds
	this.sky = new lib.Symbol44();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-851.7,-559.7,2736,1095.7);
// library properties:
lib.properties = {
	id: '3F0F5A6E7BB8CD49B475CD896D2CF440',
	width: 942,
	height: 530,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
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