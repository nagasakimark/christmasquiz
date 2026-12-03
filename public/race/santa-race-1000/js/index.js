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


(lib.tree = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#01581D").ss(3,1,1).p("AhOFLQiHABhQgiQgRgHgOgJICnisQgyAQgsgQICajNQgyAZgzgDIDGkBIDHEBQgzADgygZICaDNQgsAQgygQIACABIClCrQgOAJgRAHQhPAiiHgBQglAAgpgXQgsAXgkAAgAhFhaQBAAkBOgkACPB/QiIA/iKhB");
	this.shape.setTransform(32.5,33.1264);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#029933").s().p("ABPFLQgkAAgpgXQgrAXglAAQiHABhQgiQgRgHgOgJICnisQgyAQgrgQICajNQgzAZgygDIDFkBIDHEBQg0ADgygZICbDNQgsAQgygQIgPARIAQgQICmCrQgOAJgRAHQhNAhiCAAIgIAAgAAJCeQBAAABAgdIACAAIACgBIAAAAIACgBIgCABIAAAAIgCABIgCAAQhAAdhAAAIgBAAIAAAAQhFAAhGghQBGAhBFAAIAAAAIABAAgABJhaQgnASgjAAQgjAAgggSQAgASAjAAQAjAAAngSg");
	this.shape_1.setTransform(32.5,33.1264);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#4A260B").ss(3,1,1).p("ABQhCIAgBkQgqAdg+AEQhNgEgqgdIAhhk");
	this.shape_2.setTransform(32.5,72.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8D4916").s().p("AhvAuIAhhlQAlAAArgXQApAXAkAAIAhBlQgqAdg/AEQhMgEgqgdg");
	this.shape_3.setTransform(32.5,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tree, new cjs.Rectangle(-1.5,-1.5,68,82.7), null);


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



(lib.tash = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(3,1,1).p("AkzAOQgWgdgtADQhPATAGBoQAYBqCHgJQDZgOA9jQQCiCkDviTQBqhfhahiQhQgyhJBYQAjBnAqgoQAMgVgYgWAkzAOQAeimDiAbQCzh6B+BfAlqA8QALAfAUAGQAzAGgLg4QgGgUgKgN");
	this.shape.setTransform(44.8343,20.9042);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Am/BvQgGhoBPgTQAtgDAWAdQAKANAGAUIAAABIABAFQAGAsglABIgBAAIAAAAIgIgBIgBAAQgUgGgLgfQALAfAUAGIABAAIAIABIAAAAIABAAQAlgBgGgsIgBgFIAAgBQgGgUgKgNQAeimDiAbQCzh6B+BfQAZBKAdAAIAAAAIAAAAQALAAALgJIABgBIAAgBQAEgGAAgHQAAgPgQgPQAQAPAAAPQAAAHgEAGIAAABIgBABQgLAJgLAAIAAAAIAAAAQgdAAgZhKQBJhYBQAyQBaBihqBfQjvCTiiikQg9DQjZAOIgUABQh1AAgWhig");
	this.shape_1.setTransform(44.8343,20.9042);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#999999").ss(3,1,1).p("AkUhRQkuA4hVC3QhWC3Hsi8QDPgTA5jKQByByCWgkQH2ghh3iFQiaiJj3BLAkUhSQAxh4DCAXQCmhxB4BJ");
	this.shape_2.setTransform(42.9568,26.3238);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AqXCeQBVi3Eug4IAAgBQAxh4DCAXQCmhxB4BJIAAABQD3hLCaCJQB3CFn2AhQiWAkhyhyQg5DKjPATQj5BfhlAAQhjAAArhag");
	this.shape_3.setTransform(42.9568,26.3238);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#999999").ss(3,1,1).p("AlJiqQkTA8AAC/QgBDAHFBAQAxjFDuCTQAnjjDlB9QElk0iDiHQh2h8j3BMAlJirQAxh4DCAYQCmhxB4BJ");
	this.shape_4.setTransform(48.2706,35.1453);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("ApcBRQAAi/ETg8IAAgBQAxh4DCAYQCmhxB4BJIAAABQD3hMB2B8QCDCHklE0Qjlh9gnDjQjuiTgxDFQnFhAABjAgAiIANQhEAyAQAsQANBPBcAAQC9gVCDhkQANhFgzg/QghgDgfAAQinAAhoBTg");
	this.shape_5.setTransform(48.2706,35.1453);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#999999").ss(3,1,1).p("AE1BdQEFgSCni8QBqhghahiQhQgyhJBZQAjBmAqgnQAMgVgYgWAh4DWQAAAAABAAIAAAAQB/gxAsiYQBvBvCSggAh4DWQABAAAAAAAh9DYQACgBADgBAqNBxQgXgegtADQhPAVAHBoQAYBpDMAJQDMAJDsh3QACAAADgBAqNBxQCNB5DIhFQBLgbANiZQA2hoC1AWQCihuB2BBAEjiNQDjCFBSkEArECfQALAfAUAGQAyAGgLg3QgFgVgKgN");
	this.shape_6.setTransform(38.4593,18.1804);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ao1FFQjMgJgYhpQgHhoBPgVQAtgDAXAeQAKANAFAVIABADQAIAvgnAAIAAAAIAAAAIgIgBIgBAAQgUgGgLgfQALAfAUAGIABAAIAIABIAAAAIAAAAQAnAAgIgvIgBgDQgFgVgKgNQCNB5DIhFQBLgbANiZQA2hoC1AWQCihuB2BBIABAMIgBgLQDjCFBSkEQAZBJAdABIABAAIAAAAQAKAAALgKIABgBIAAAAQAEgHAAgHQAAgPgQgOQAQAOAAAPQAAAHgEAHIAAAAIgBABQgLAKgKAAIAAAAIgBAAQgdgBgZhJQBJhZBQAyQBaBihqBgQinC8kFASIAAgBQiSAghvhvQgsCYh/AxIAAAAIgBAAIABAAIAAAAIgBAAIgFABIAFgBIgFACIAAgBQjcBvi/AAIgdgBg");
	this.shape_7.setTransform(38.4593,18.1804);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-42.5,-15.9,161.9,86.2);


(lib.tail = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#593216").ss(3,1,1).p("ACYAiQhvhKgihoQhJhEgQB7QhZAeAsBGQg0AsA9A6QBhBOCFgf");
	this.shape.setTransform(15.191,16.9098);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#955425").s().p("Ah2BxQg9g6A0gsQgshGBZgeQAQh7BJBEQAiBoBvBKIgoB+QgmAJgjAAQhYAAhFg4g");
	this.shape_1.setTransform(15.191,16.9098);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tail, new cjs.Rectangle(-1.5,-1.5,33.4,36.8), null);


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
	this.shape.graphics.f().s("#FFCC00").ss(7,1,1).p("ACKgfQAGBvgXBuQgBABggAQQggAPgsARQgrARgEACQgXjnhQi5IDshjQAiByAGBwIhXAi");
	this.shape.setTransform(153.1438,116.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#5B0B11").ss(3,1,1).p("AM6GpQgLA8gTA7QhkEOlQBcQn+BklxjnQhRg7g8hGAs5CcQADl7Dyn0QF6ksE3B9QI4GpB+HC");
	this.shape_1.setTransform(82.625,93.5928);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(3,1,1).p("AKVCqQpgDrrRhRQiCiYgfjKQgFhFABhCQNMBkIji1IDthiQACAJADAJQAcBoAFBoQAGBugVBuQAAABAAAAQgBABggAPQggAPgsASQgsARgEABg");
	this.shape_2.setTransform(83.4307,125.7131);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E01B2A").s().p("AoHMHQhRg7g8hGQLRBRJgjrIAwgTQAsgRAggPIAhgQQgLA8gTA7QhkEOlQBcQibAeiOAAQlFAAkBihgAs5CcQADl7Dyn0QF6ksE3B9QI4GpB+HCIjtBiQlhB0nbAAQkHAAksgjgAIDkQQgTASAAAbQAAAaATATQASASAbAAQAaAAATgSQASgTAAgaQAAgbgSgSQgTgTgaAAQgbAAgSATgAFconQgSASAAAbQAAAaASATQATASAaAAQAbAAASgSQATgTAAgaQAAgbgTgSQgSgTgbAAQgaAAgTATg");
	this.shape_3.setTransform(82.625,93.5928);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AqcJWQiCiZgfjKQgFhGABhBQNMBjIji0IDthiIAFASQAcBnAFBoQAGBvgVBvIAAABIghAQQggAPgsARIgwATQnECvoCAAQiyAAi5gVgAH7jmQgTgTAAgaQAAgbATgSQASgTAbAAQAaAAATATQASASAAAbQAAAagSATQgTASgaAAQgbAAgSgSgAFUn9QgSgTAAgaQAAgbASgSQATgTAaAAQAbAAASATQATASAAAbQAAAagTATQgSASgbAAQgaAAgTgSg");
	this.shape_4.setTransform(83.4307,98.3631);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol38, new cjs.Rectangle(-1.5,-1.5,172.1,190.2), null);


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
	this.shape.graphics.f().s("#630000").ss(3,1,1).p("AAzBbQAViKh9gr");
	this.shape.setTransform(10.8184,15.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAjCPQgPgCgUgNQgygdgdgpQgigvgCg0QgDgtAXggQATgbAZACQAMACAUAPQAOAKAIAJQAMAMAQAZIAZAnQAKAOAXAZQAUAYAFAVQAEARgEASQgEASgLAOQgMANgRAHQgMAEgMAAIgLgBgAAqBpQADgUAAgRQAAhrhrglQBrAlAABrQAAARgDAUg");
	this.shape_1.setTransform(11.7066,14.3905);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol37, new cjs.Rectangle(0,0,23.4,28.8), null);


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
	this.shape.graphics.f().s("#593216").ss(3,1,1).p("AIgAcQgjABgsAHQhzAahgiPQhMiXiAg8QAlhNADhEQAHhvg6gkQgpgbh1BZQhbBHAQB7QidAdhmBzAB9AWQAAAigZAYQgYAYgiAAQgEAAgDAAQgdgCgVgWQgYgYAAgiQAAghAYgZQAXgYAiAAQAiAAAYAYQAZAZAAAhgAIgAcQAGgcAWgXQAfgeArAAQArAAAeAeQAfAeAAArQAAArgfAeQgOAPgSAIQgTAIgWAAQgrAAgfgfQgegeAAgrQAAgLACgLgAovArQgMBMAQBNQAYCpCnCEQDDB3EFgfQHHhwBLiPQA9hyAEhGAAykkQhhguh/AGQgKACgKACAovArQhxgTgqhlQg5iHAlgiQAyguBqAjQA+AUA/A1AndAvQgtADglgHAlrhcQgtg2gtgmAB3E7QBZCcCOhn");
	this.shape.setTransform(74.9429,59.1732);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DB0311").s().p("AhJBJQgegeAAgrQAAgKACgKQAGgeAWgXQAfgeAqAAQArAAAfAeQAeAfAAAqQAAArgeAeQgPAPgSAIQgSAIgXAAQgqAAgfgfg");
	this.shape_1.setTransform(139.5,64.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#955425").s().p("AlNHxQiniEgYipQgQhNAMhMQhxgTgqhlQg5iHAlgiQAyguBqAjQA+AUA/A1QBmhzCdgdQgQh7BbhHQB0hZAqAbQA6AkgHBvQgDBEglBNQhVgohuAAIAAAAIAAAAIgbAAIgCAAIgUAEIAUgEIACAAIAbAAIAAAAIAAAAQBuAABVAoQCAA8BMCXQBgCPBzgaQAsgHAjgBQgCALAAALQAAArAeAeQAfAfArAAQAWAAATgIQgEBGg9ByQhLCPnHBwQg1AGgzAAQjEAAichegAEVGZQAvAAA3gnIACgCIgCACQg3AngvAAIgBAAIAAAAQhGAAg0hXIAAAAIgBgBIAAgBIgDgFIADAFIAAABIABABIAAAAQA0BXBGAAIAAAAIABAAgAAPgkQgXAZAAAhQAAAiAXAYQAWAWAdACIAHAAQAiAAAYgYQAZgYAAgiQAAghgZgZQgYgYgiAAQgiAAgYAYgAnZAwIAbgBIgbABIgBAAIAAAAQgcAAgYgEIgCgBIACABQAYAEAcAAIAAAAIABAAgAlMhcQgtg2gtgmQAtAmAtA2g");
	this.shape_2.setTransform(71.8179,59.1732);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#363636").s().p("AggAhQgOgOAAgTQAAgTAOgNQAOgOASAAQATAAAOAOQAOANAAATQAAATgOAOQgOANgTAAQgSAAgOgNgAgegeQgGAFAAAKQAAAJAGAGQAFAEAFACIAGAAQAJAAAFgGQAHgGAAgJIgBgFQgBgHgFgDQgFgHgJAAQgJAAgHAHg");
	this.shape_3.setTransform(79.1,61.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgHBSQgcgCgXgWQgXgYAAgiQAAghAXgYQAZgYAhgBQAiABAYAYQAZAYgBAhQABAigZAYQgYAYgiAAIgHAAgAghgfQgNANAAATQAAATANAOQAOANATAAQATAAAOgNQANgOAAgTQAAgTgNgNQgOgOgTAAQgTAAgOAOgAgUAHQgFgCgFgFQgGgFAAgJQAAgKAGgFQAHgHAIAAQAKAAAFAHQAFADABAHIABAFQAAAJgHAFQgFAHgKAAIgFAAg");
	this.shape_4.setTransform(79.15,61.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol33, new cjs.Rectangle(-1.5,-1.5,152.9,121.3), null);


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
	this.shape.graphics.f().s("#630000").ss(3,1,1).p("AhkASQB/A4BKhu");
	this.shape.setTransform(10.125,3.6667);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol32, new cjs.Rectangle(-1.5,-1.5,23.3,10.4), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AkbBUQgMgMAAgQQAAgPAMgMQALgMAQAAQAQAAAMAMQALAMAAAPQAAAQgLAMQgMAMgQAAQgQAAgLgMgADlgcQgLgMAAgPQAAgQALgMQAMgMAQABQAQgBALAMQAMAMAAAQQAAAPgMAMQgLALgQAAQgQAAgMgLg");
	this.shape.setTransform(58.875,39.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FED9A7").s().p("Ao3BDIA1lVILhhdIDrBeQDEDEibDJQlvC6n2A6Qi+gmgHkHgAkGA3QgMALAAAQQAAAQAMAMQALALAQAAQAQAAAMgLQALgMAAgQQAAgQgLgLQgMgMgQAAQgQAAgLAMgAD6g6QgLAMAAAQQAAAQALALQAMALAQAAQAQAAALgLQAMgLAAgQQAAgQgMgMQgLgLgQAAQgQAAgMALg");
	this.shape_1.setTransform(56.7597,36.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol31, new cjs.Rectangle(0,0,113.5,73.5), null);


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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AlzBEQDoglGAhKQA9gLBCgN");
	this.shape.setTransform(37.2,6.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#514329").s().p("Ak/ChIg0i5QDoglGAhKIB/gZIh4A6QkHBKgPC9g");
	this.shape_1.setTransform(37.2,16.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol29, new cjs.Rectangle(-1.5,-1.5,77.4,33.6), null);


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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("A3DA1QgHHMFMEUQEEC6F6gSQJugYCNmNIAHgVQCamjFuh8QEchhGehHQhAvmt3E1Ih4A6QkIBJg4BoQgRAfACAiQgGAggbAaQglAlhLAYQgPAEgPAEQgrAKgqACQhJADhJgWQgwgOgvgaQgVgMgmgKQgngLhHAPQgRAFgRAFQhcAXhOACQgFAAgFAAQhEAAgzgZQgOgIgNgJQg4gnhBhEQgJgJgJgLQgdAUgcAVQkGDogxF4QgFAdgDAgg");
	this.shape.setTransform(147.5917,95.9122);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B8924C").s().p("AshGBQlMkVAHnKQADggAFgfQANAXALAYQAlBSALBYQARBTBKANQCmAiAKCPQANBNBsgjQCNgtBEB4QBKBeC0igQBQg4BsAoQDRBNhlj3Qg/iZB6jSIADgGQB3i4HTBUQCnAeDTBBQluB8iaGiIgHAWQiNGMpuAZQgiABggAAQlPAAjtipg");
	this.shape_1.setTransform(112.6917,136.3989);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D1AD69").s().p("AsiL6QhEh5iNAtQhsAjgNhMQgKiRimghQhKgOgRhSQgLhZglhRQgLgYgNgXQAxl3EGjoQAcgVAdgUIASAUQBBBEA4AnQANAJAOAIQAzAZBEAAIAKAAQBOgCBcgXIAigKQBHgPAnALQAmAKAVAMQAvAaAwAOQBJAWBJgDQAqgCArgKIAegIQBMgYAkglQAbgaAGggQgCgiARgfQA4hoEIhJIB4g6QN3k1BAPmQmeBGkcBhQjThAingeQnRhTh4C2IgDAGQh6DTA/CZQBlD4jShOQhsgohQA4QhyBlhHAAQgqAAgbgig");
	this.shape_2.setTransform(147.975,79.632);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol28, new cjs.Rectangle(-1.5,-1.5,298.2,194.8), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("EhNBAh6MAAAhDzMCaCAAAMAAABDzg");
	this.shape.setTransform(492.95,216.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,0,985.9,434), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C6E9FD").s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,942,173.4), null);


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
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("A+vJ8IgPgHQgtgYgvgTIgagKQgNgHgKgHQgOgNgIgFQgIgFgNgFIgXgIQgZgLgOgYQgOgZAHgZIAJgVQAFgNAAgIIgCgRQgCgKABgHQACgIAIgMQAJgNADgFQACgHABgUQABgRAHgIQADgEAKgGQAKgFADgFIAGgIIAGgKQAHgKAUgGQA0gRA2AFIgFgRQgLgrANgYIAEgJQACgEAAgEQAAgDgCgEIgDgHQgGgMACgPQACgLAFgJQgDgEgCgFQgDgIgCgDQgDgCgKgBQgVgCgSgRQgOgLgPgWQgLgRgDgKQgGgRAHgNQgMgHgHgFIgGgGQgHgBgGgCQgWgHgNgYIgFgIQgCgCgFgCQgLgFgHgEQgJgIgCgIQgDgGACgHQABgHAFgEQAFgEAGgCQAHgBAGADQAFADAHAHIAMAGIALAGQAFAEAGAJQAGALADADIADADIADgLQAIgRACgJQABgEABgMQACgLACgFQACgJAFgGQAHgGAHgBQAHgBAFADQAFADADAFQAEAHgCANQgEAlgQAfQgEAHACAEQABAFAIAEQATAKADAOQABAEgBAIQgCAKAAADQAAAKAHAKQADAGAJALQANAOAIADQAHACAOACQAOADAKALQAEAEAFAJIAEAGQAIgDAKgBQANgBAPADIAbAFQAAgUALgQQAFgIAIgGQgQgQgEgPQgCgLAEgKQAFgMAJgEQgIgTgDgMQgEgRAGgOQAGgOARgKIAIgEIAHgFQAFgGAEgPQAFgSAEgKQAIgPALgGQAEgDAHgCIANgDIAXgKQAPgGAKgCQAMgBARAEIAdAJIAWAFQANAEAIAFQAFAEAJAIIANAMIAQAJIAQAHQARAJALARQAMAQADAUQACASgFAQQgHAPgBAHQgBAFAAAHIAAAMQAAAKgFAOIgIAYIgEAOQgCAIgDAFQgGAGgJADQgKADgIgDQgOAjgTAMQgOAIgUABIgDAAIAAAIQAAANABAEQABAFAHAKQAPASAEALQAIAUgIAPIAAABIAFgCQAdgGAaANQAKAFAEAAQAFgBAGgJQARgXAWgQQAHgEAAgEIgCgGQgLgXAJgpQAFgRAGgHQAGgFAIAAQAJgBAFAGQALAJgFAVIgEAPQgCAJABAHQABAGAHALIADAGIADAAIAVACQANABAJgBQANgBAFABQAGABAEAEQAEAFACAGQABAFgCAGQgCAGgEAEQgHAGgRABQgPABgLgBIgXgCQgIAAgFgCIgGAFIgMAJQgJAIgNANIgVAXQgMAMgIACQgLADgQgIIgMgGIgOgFQgKgBgRADIgMADIgCAHQgEAIgIAGQgHAFgJABQgJACgJgDIgGAaQgDARgFAJQgFAJgPAOQgMAMgJAFIAFAJQANAbAGAHIAOAPQAIAJAEAGQAFAMgDAOQgDANgKAIIgGAFIgFAGQgDAEgBAGIAAALQgBAggTAPQgKAHgFAEQgGAGgGAKIgNAZQgJAOgJAFQgFAEgIACIgOAFIgSAJQgLAHgHACQgHACgNAAQgOgBgHACIgMAFIgMADIgEAAQgGAAgGgCgA9iDXQgHADgDAIQgDAIADAIQACAGAFAEQAGAEAGAAQAHAAAFgEQAGgEACgGQAEgJgFgIQgEgIgIgCIgIgCIgIACgA9ECcQgHAEgCAIQgDAJAEAHQADAHAJAEQAIACAIgDQAHgDADgIQADgIgCgHQgEgKgJgDIgIgBQgFAAgFACgA8pBfQgHAFgBAIQgCAJAEAHQAEAGAHADQAHADAIgEQAHgCAEgHQADgGAAgHQgBgHgEgFQgFgGgJgBIgDAAQgHAAgFAEgA8ihaQgHAFgCAIQgBAIAFAIIADAEIgBAGQAAAHAFAGQADAFAHACIABAAIACAEQADAGAGADIAIADIACACQAEAGAHABIAEABQADAHAHAEQAKAGALgFIAEgDQAHADAIgEIABAAQADADAGAAQAGABAFgDIAGgEIAFAAQAHgDADgGQAEgGgBgHIAAgDIgBgFQAAgGgFgEQgDgGgHgCQgFgCgGACQgHACgDAFQgDADgBAFIgBAAIgDgBQgGgDgHABQgFABgEAEQgDgCgEAAIgCgDQgDgGgHgDIgFgCQgDgGgHgDIgFgCIgCgEIgEgFIABgEQABgIgFgHQgGgHgIgBIgCAAQgHAAgGAEgA6KiUIgEAEQgKACgFAGQgCADgDAGIgFANIgCAKIAAAEQgDAFAAAFQgBAFADAFQABAHAFAFQAFAEAEACIAFACIABAAQAFAGAKAEQAIADAHgBQAIgCAHgHIABgCQAEAAADgDQAMgFAGgOQADgGAAgFIADgHQACgDABgFIAAgHQACgGgDgHIgDgGQABgGgEgFQgEgIgHgCIgIgBQgGgEgHAAQgIAAgFAFIgCABIgCAAQgIABgFAEgA7ajpQgGABgFAEIgBACIgCABQgEACgCAEQgGAEgDAGQgGAFgEAJIgBADIgFAEQgDAFgBAGQgCAGADAGIABAFIgCAIQgFAMAFALQACAFAFADQAFAEAGABIAJAAIAHACQAJADAIgCQAIgBAGgGIAEgEIAHgFQAFgEADgHIAAgJIAAgCQAFgFACgGIACgFQAFgJgFgKIgDgFIABgIQgBgKgHgFQgCgFgDgEQgEgFgGgCIgBAAIgEgCQgFgCgEAAIgFABgEB35AJ2QgagEghgNIg3gaIhfgwQACgFgBgFIgDgJIADgCQAFgDADgGIAGgLQADgGAHgIIALgNQAbgiAGgyQABgOACgHQADgGAFgIIAmg6QAiAfAfAGIAMACQAHABAFACQAFADANALQAKAJAeASQARALAKACIAHABIA3AZQALAGAFAEIACABIgMATIgmA4QgWAhgFAcIgDASQgCAKgDAHQgJATgYAIQgQAFgRAAIgMAAgAhQIjIgLgEIgKgEQgHgBgTABQgZADgNgIIgLgJQgHgHgGgBQgEgCgIABIgMAAQgPABgMgMQgMgKgCgPIgBgLQgBgGgCgEQgCgFgHgEIgMgHQgfgRgEgZQgCgOAIgMQAIgNANgEQgHgSgCgJQgDgQACgNIADgJQACgGAAgEQABgHgDgKIgFgYQgCgNAGgIIAHgHIAHgJQAEgFACgMIAEgOIgNAAQgagDgQgSQgOgQgDgdQgEgWAGgOQAHgSAWgJQATgIAWADIAKACQAGABAFgBQAEgBAFgCIAIgEIAGgDQgQgPgHgTQgIgVAHgSIADgIIACgHQAAgGgGgMQgKgSgDgLQgHgRACgNIABgLIABgKQgBgGgDgHIgGgNQgFgOgBgbQgBgZABgXQABgiAJgSQAGgMALgJQAMgJANgFQAKgDAPgBIAZgCIAtgJQAbgFARAEIANADQAIACAFgBQAFAAAJgDIAOgFIAOgBIAOAAQAFAAAJgEQAJgDAFgBQAKgBAMADQAIADANAHQAQAIAHAFQAMAJAEAMQADAHABAOQAAAQADAGIAIAUQAEALgDAIQgBADgEAFQgEAFAAAEQgDAIAHALIANAXQAJANABALIABANQAAAIACAFIAGAPQAEAIAAAHIgDAKIgDALQgBAFABAKQABAKgBAFIgBACIAFAEQAFAEADABQAGACALgCIArgKIAWgDQAMgBAJAFQALAGALAUQARAegOANIgJAGQgGAEgCADQgDAEAAAJIgCANQgDAIgOAKIgVAMQgMAHgLAEIgFABQAbARAOANQAIAIAMANIATAUIARATQAIALACALIABANIAAAOIAEALIAEAMQABAKgEAJQgFAKgJAEQAGAHABAMQABAHgBAMIAAAhQAAAMgCAHQgBAKgGAHQgCADgJAHQgHAGgDAFQgCADgDAHIgEALQgGAKgMAGQgIAEgPAEQAAAKgIAMIgRATIgNAPIgOAPQgSAPgjACIgcABQgSAAgLABIgVADQgNAAgJgCIgMgDIgLgDQgGAAgPAFQgTAGgOAAQgJAAgHgCgAiAFjQgJACgGAGQgGAEgCAJQgBAIABAIQAFAVAUATQAIAHAeAUQAQALAGADQARAIAWACQAOABAZgBQAUgCALgDIAIgCIAFACQAJACALgCQAJgCAFgDIAUgJIALgHIARgKQAHgFADgHQAHgDAFgFQAQgOADgXQADgQgEgPQgEgVgOgHQgIgEgJACQgJACgIAHQgLALgFAWIg7AYIgXAJQgOAEgLgDQgIgCgMgHIgUgMQgQgGgIgEQgOgKgHgEQgJgEgSgBIgIAAIgLAAgAhaDjQgDAHgIAIQgFAHgFADQgFACAAACQgBACABAEIAFASQABALgFAIIgBACIACABIAZAIIAJACQAEAAAHgDQANgGANgKIACgCIgBgEIgBgFIgCgFIgEgGIgDgIIgEgOQgCgIAAgEIgMgKIgGgEIgEAAIgFABIgDgBQgBAAAAABQAAAAgBABQAAAAAAABQAAAAAAABgABNDXQgIAHgCAFIgBAEQAAAAAAABQAAAAABABQAAAAAAABQABAAABABQAGAHADAJQACAGgBAIIAAAFIACACIAHAFQAFACACADIADAFQADADAHgBIAZgDIAGgCIAEgFIADgJIABgHIACgHQABgFgDgFIgEgJIgCgFIgCgGQgBgDgEgDQgEgEgEgCQgEgCgFgBIgKgCQgIgBgLgEQgCADgJAIgEBD2AIDIgPgJQgMgGgDgDQgIgFgCgHIgCgJQgBgGgBgDQgGgHgCgFQgCgEABgHIADgMIABgLQABgIADgKQADgJAGgEQAHgFAJADQAGADACAFIAEABIAKAAIAbAEQAgAFAmgFIgBADQAEABADADQAEADABAFQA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DgFACgIIACgOQAFgOAPgWQAOgVAPgSQAVgbARgJQANgGAOgBQAOgBAOAFQAKADAMAIIAWANIApAUQAZALAMAOIAIAJQAFAHAFADQAEADAKACIAOAEIALAIIAMAJIAOAFIANAFQAKAFAHAKQAFAGAHAOQAIAQACAIQAEAPgDALQgCAIgHAMQgKANgBAHIgFAUQgEALgHAFQgCACgGACQgHACgCACQgHAFgBANIgDAbQgBAPgGAKIgGALIgHALIgEAQQgBAJgEAFIgIAHIgJAHQgEADgFAJQgFAJgEADIgCABIACAGQABAGACAEQAEAFAKAEIAoARIAUALQALAGADAJQAGAMgDAXQgFAigTADIgLAAQgHgBgEABQgEACgFAHIgJAJQgIAFgRgBQgSgBgGgBQgOgBgLgEIgEgBQALAcADATQADALABARIAEAcQACASAAAHQAAAOgFAKQgCAEgFAHIgHAMQgCADgCAIQgCAIgCADQgFAJgJAFQgJAFgLgCQABAJgGAKQgDAHgIAJIgUAbQgHAJgFAFQgHAHgJACQgEACgKAAQgKAAgFADQgEABgGAEIgKAGQgKAFgNgCQgKgCgOgGQgGAJgOAFIgZAEIgTAFIgUAEIgEAAQgWAAgbgSgEhS7gABQgHABgHAEQgGAGgDAIQgJATAFAbQACALANAiQAGASADAHQAJAPARAPQAKAJAWAPQARAKALAFIAIACQAAABAAAAQAAABAAAAQABABAAAAQABABAAAAQAGAHALAGQAIADAGABIAVAEIAOABIATACQAIAAAHgDQAIABAGgBQAVgCARgQQALgLAGgPQAJgUgGgNQgFgIgJgEQgIgDgKAAQgQADgRAOIg+gPIgYgHQgNgFgHgIQgGgHgGgNIgJgVQgKgPgDgIQgFgQgEgIQgFgIgOgMIgPgLQgHgCgHAAIgDAAgEhOxAAKQgLABgEADQgBAAAAAAQgBAAAAABQAAAAgBAAQAAABAAAAQgCACABADQABAKgDAIQgBAHgGAFIgDAEIABAEIACAIIADAIIAAAGQAAAEAGAEIAWAMIAGACIAHgCQAFgDACgDIAFgFIAGgEQAEgDAAgGIACgLIACgEIABgGQABgEgBgEQgBgGgCgEQgCgEgEgEIgGgHQgGgFgHgKQgDACgMAAgEhRmgBHIgEAFQgEANgDAFQgEAJgKADIgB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");
	this.shape.setTransform(809.7887,54.8284);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(9.7,-8.9,1600.2,127.5), null);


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


(lib.shadow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AleBXQiSgkAAgzQAAgyCSgkQCRgkDNAAQDOAACSAkQCRAkAAAyQAAAziRAkQiSAkjOAAQjNAAiRgkg");
	this.shape.setTransform(49.7,12.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadow, new cjs.Rectangle(0,0,99.4,24.6), null);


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


(lib.rainbody = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#593216").ss(3,1,1).p("AhgixQCDBWCXAhQB4CUhdBYQkbAAitjIQgyg6DFhhg");
	this.shape.setTransform(96.76,21.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D82028").s().p("AjzgWQgyg6DFhhQCDBWCXAhQB4CVhdBXQkbAAitjIg");
	this.shape_1.setTransform(96.76,21.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#593216").ss(3,1,1).p("AJBkzIAADUQAIDtjGCTQh1BXigAKQjLAJivgcQicgVhahYQhAhbACiEQALigCBhIQBng6CZAmQCqApCdgRQBxhHAthuQCUguB8Bxg");
	this.shape_2.setTransform(57.7145,38.8533);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#955425").s().p("AkMFvQicgVhahYQhAhbACiEQALigCBhIQBng6CZAmQCqApCdgRQBxhHAthuQCUguB8BxIAADUQAIDtjGCTQh1BXigAKQgzACgxAAQiTAAiDgVg");
	this.shape_3.setTransform(57.7145,38.8533);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rainbody, new cjs.Rectangle(-1.5,-1.5,125.1,80.7), null);


(lib.pole = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AiLJoIAAizQC8ApBbhpIAACzQhBBLhzAAQgtAAg2gLgAiLDLIAAjbQC8AoBbhoIAADbQhBBMhzAAQguAAg1gMgAiLjlIAAi3QC8ApBbhpIAAC3QhBBMhzAAQguAAg1gMgAhio8QgogJgBgNIAAAAQABgOAogJQApgJA5AAQA6AAApAJQApAJAAAOIAAAAQAAANgpAJQgpAKg6AAQg5AAgpgKg");
	this.shape.setTransform(14,62.7358);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E01B2A").s().p("AiLKBIAAhzQC8ApBbhpIAACzQhGAshGAAQhFAAhGgsgAiLFbIAAjqQC8AqBbhqIAADqQhBBLhzAAQgtAAg2gLgAiLhqIAAjVQC8AqBbhqIAADVQhBBLhzAAQguAAg1gLgAiLn2IAAi2QABANAoAJQApAKA5AAQA6AAApgKQApgJAAgNIAAB2QhBBLhzAAQguAAg1gLg");
	this.shape_1.setTransform(14,71.7375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C0CECE").s().p("AjbBmQhcgqAAg8QAAg7BcgrQBbgqCAAAQCAAABcAqQBcAqAAA8QAAA8hcAqQhcAriAAAQiAAAhbgrg");
	this.shape_2.setTransform(14.9,141.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.pole, new cjs.Rectangle(-16.3,0,62.400000000000006,155.8), null);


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


(lib.leg = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#E5BB40").s().p("AhlBKIgLh/QgCgtAtABICQABQASABAEASIAQBKQADAbgbAIIiJA4QgTAKgMAAQgTAAgDgYgAg5gvIAHBTQADAaAfgQIBaglQARgFgCgRIgKgxQgCgMgMgBIheAAIgCAAQgcAAACAcg");
	this.shape.setTransform(42.4337,37.1634);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(3,1,1).p("AmjBlQgthmCKidQAAhyA4iZQEGglDQCnQglAqgpBEQgeA0geBdQAAABAAABQCthUCQBUQCFBphuC4QgEAHgEAGAmjBlQgcAxgEBEQDiChBGhSQAfBOEXA0QBzAVBAg2QBShFgWg9QhfCNjfhQQkhhIiXhWQgogegPgkg");
	this.shape_1.setTransform(45.1647,43.2723);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2B2A28").s().p("AC2CgQkXg0gfhOQhGBSjiigQAEhEAbgxQAQAkAnAeQCYBWEhBHQDeBQBgiMQAWA8hSBFQgvAnhJAAQgcAAgfgGg");
	this.shape_2.setTransform(42.5327,69.957);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("ABCFsQkhhIiXhVQgogegPglQgthnCKibQAAhzA4iZQEGglDQCoQglAqgpBDQgeA0geBdIAAACQCthTCQBTQCFBqhuC4IgIANQg9BZhwAAQhAAAhRgdg");
	this.shape_3.setTransform(46.1957,39.3165);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_3
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(3,1,1).p("AkXB8IAAlRIIvCkIipEHg");
	this.shape_4.setTransform(48.625,-7.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E01B2A").s().p("AkXB8IAAlRIIvCkIipEHg");
	this.shape_5.setTransform(48.625,-7.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.leg, new cjs.Rectangle(-1.5,-30.8,93.4,118.89999999999999), null);


(lib.lead = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#593216").ss(3,1,1).p("AN1C9I6OnyIiIBbIdDIQg");
	this.shape.setTransform(92.975,31.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E01B2A").s().p("AuhjaICIhbIaOHyIAtB5g");
	this.shape_1.setTransform(92.975,31.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.lead, new cjs.Rectangle(-1.5,-1.5,189,65.1), null);


(lib.house = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAyD6QAAgHAOgIQAOgIAAgFQAAgFgPgDQgMgCgMgBQgOAAgMALQgLALgKAAQgOAAgtgJQgxgKAAgIQAAgDAJgGQAKgFgBgHQAAgPAZAAQAVAAAHAIQAGAJAMgBIAIgBIAIgCIgCACQAlgHAJgKQAFgFAVAAQAGAAARAHQAPAIALgBQAZgBAZAFQANACAbATQAaAUAAAIQAAAHgKADIgWAFQgIACgJAFQgGAEgLAAQgFAAgLgDQgLgDgGgBIgXAHQgTAIgMAAQgVgBAAgNgAjJCGQgCgCgBgIQAAgSAMgCIAfACQAJAAAIgJIANgOQACgCAGgDQAIgDAFAAQADgBAGgFQAFgFACABQAFAAARAaQAPAYAAADQAAAIgHAFQgGADgHAAIgmgCQg1AFgWAAQgJAAgCgDgAACB0QAAgIAJAAIAVACQAPAAAPgEQANgEAYABQATAAAHgQQAFgOAPAAQAIAAACAGIAEAPQACAFALACQAIACAAAGQAAAJgJAFQgJAFgNAAIgXgDIhZAEQgigFgBgIgADNgxQAAgJgFgHQgBgCgHgGQgHgFgCgDQgGgKgLgJQgGgDgQgJQgmgVgngqIAAgGIAJAAIAEAEQADADAEgBIAAgCQAMAMBBAlQA7ApABAjQAAAGgEAAIgHABQgIAAAAgEgAjcg8QgDgFAAgEQAAgSAuggQAYgQAagNQAdgYAWgRQArgeATAAQAEAAACAFIAAAHQggAigOAKIgMALQgGAHgFADQgFAEgMACIgQAFQgMAFgPAQQgPAQgKADIgiALQgFACgCAMQgBALgHAAQgEABgFgGgACSjaQABgJgDgBIgKgGQgFgBAAgFQAAgdAfAoQAAADgDAHQgDAIgDAAQgFAAAAgHgAAmjlQABgEAEgFQACgEABgDIACgBQAFgDADAAQADAAAEACIAIACQAEABAAgFIAAgKQAGAAAEgCIAHgCQACABACADIACAFQAAAQgIADQgDABgTAAIgaAGIgEgBg");
	this.shape.setTransform(21.1,25.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33CCFF").s().p("AALAnIAAgbIAlAAIAAAbgAgvAnIAAgbIAhAAIAAAbgAALgPIAAgXIAlAAIAAAXgAgvgPIAAgXIAhAAIAAAXg");
	this.shape_1.setTransform(20.75,26.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D90413").s().p("ABDCoIAAisIAKAAIAAgYIigAAIAAAYIANAAIAACsIhSAAIAAimICahsICTBiIAACwgAAtiTIAAgUIBsAAIAABeg");
	this.shape_2.setTransform(20.925,20.725);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#653300").s().p("AhGCsIAAitICJAAIAACtgAAKBgIAlAAIAAgbIglAAgAgxBgIAhAAIAAgbIghAAgAAKApIAlAAIAAgXIglAAgAgxApIAhAAIAAgXIghAAgAjQgYIDViSIAoAbIBsBKIA3AmQAJArgsgBIgYgQIiThiIiaBtIgSANIgCAAQggAAgEgrg");
	this.shape_3.setTransform(20.9445,20.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A1020E").s().p("AAhBcIiJAAIgNAAIAAgXICgAAIAAAXgAAKhFIAAgWIAiAAIAvAAIAbAAIAAAWg");
	this.shape_4.setTransform(24.375,10.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgXAJIAAgRIAvAAIAAARg");
	this.shape_5.setTransform(31.1,0.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.house, new cjs.Rectangle(-1.3,-0.7,44.8,52.7), null);


(lib.hat = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#5B0B11").ss(3,1,1).p("AMljfQApgJAtALQBHAQAuBBQAyBIg9BbQgmAzhHARQhOAThRgXQgtAvhIAVQhNAVhNgVQhAgOhAgyQgaA+gnAjQgrAphBAWQhEAVhZgKQhNgKhIgvQh6Dph5BGQjTBig6hrIgBgBQAAgBgDgDQgDgEgGgPQgHgQAYgtQifgpAOhuQAEgoARgfQAcg0A9gWQBQgZBUAKQBdiBCMhEQCLhFB+AqQB9ArBbBOQAMhKA4g4QA1g0BSgSQBSgUBKAqQBAAiAmBMQAnhcA/gqQAbgQAdgFQgShWhDhJQhahjifgvQicgtijAiIjTA0QiFAliDgHQiZgBiUBLQhwA0hZBqQhDBPADCEQABAvgJAtQgOBQgsBIQgUAig3BiQA/BmBfhOQAUijBHgf");
	this.shape.setTransform(129.1135,55.4845);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E01B2A").s().p("AuVGtQA2hiAVghQArhJAPhPQAJgugBgwQgEiDBEhPQBZhqBwgzQCThMCZACQCDAHCFgmIDTg0QCkghCcAtQCfAvBaBjQBDBJASBVQgdAGgbAQQg/AqgnBcQgmhNhBgiQhJgphSATQhSATg1A0Qg4A3gMBLQhchPh+gqQh8griLBFQiMBEhdCBQhVgKhPAaQg+AWgbA0QhIAfgUCiQgpAigjAAQguAAgjg6g");
	this.shape_1.setTransform(117.85,48.7237);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AsGFPIgBAAIgDgFQgDgDgGgQQgHgQAYgtQifgoAOhuQAEgpARgeQAcgzA9gWQBQgaBUAKQBdiBCMhFQCLhFB+ArQB+AqBaBQQAMhMA4g3QA1g0BSgTQBSgTBKApQBAAiAmBNQAnhcA/gqQAbgQAdgGQApgIAtAKQBHARAuBAQAyBJg9BcQgmAyhHARQhOAUhRgXQgtAuhIAVQhNAUhNgUQhAgNhAgyQgaA+gnAiQgrAohBAWQhDAWhZgLQhOgKhIguQh6Doh5BHQhlAuhCAAQhIAAgeg4g");
	this.shape_2.setTransform(140.4355,71.8091);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#999999").ss(3,1,1).p("AhkhZQBPisB0CTQDJg6htC+QBCC+jVhKQiUByggiYQi5hcDhhdg");
	this.shape_3.setTransform(126.6425,3.1933);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AiMBgQi5hcDhhdQBPisB0CTQDJg6htC+QBCC+jVhKQg/AxgrAAQg4AAgShXg");
	this.shape_4.setTransform(126.6425,3.1933);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#5B0B11").ss(3,1,1).p("AMBh+QgHgLgGgKQlmoyoqDDQo1DGigD0QgsB9CfAHAsbFhQAkgeBPgGQApisC0AnQAViICZAXQBMhhChAvQBgiBDABTQCHiEBaBlQBPiVCFBsQAzgaApgDQBTgFAoBcQgGAjgaAmQgmAzhHARQhOAThRgXQgtAvhIAVQhNAVhNgVQhAgOhAgyQgaA+gnAjQgrAphBAWQhDAVhZgKQhOgKhIgvQh6Dph5BGQjTBig6hrIgBgBQAAgBgDgDQgDgEgGgOQgjhbAzgrQh8iqCZh7QEAjYGmgo");
	this.shape_5.setTransform(142.833,54.3957);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("As/EqIAAAAIgDgFQgDgDgGgPQgkhaAzgrQAkgeBPgHQApirC1AoQAUiICaAXQBLhiChAvQBgiBDABTQCHiEBaBlQBQiVCFBrQAzgZApgDQBSgFAoBbQgGAkgaAnQgmAyhGARQhOAUhSgXQgsAuhIAVQhNAVhNgVQhAgNhAgyQgbA+gmAjQgrAnhBAWQhEAWhYgLQhOgKhJguQh6Doh5BHQhkAuhCAAQhIAAgfg4g");
	this.shape_6.setTransform(146.0959,75.5033);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#E01B2A").s().p("Aq6CmQifgHAsh+QCgjzI1jGQIqjDFmIyIhPAxQiFhrhPCUQhahkiHCDQjAhShhCBQiggwhMBiQiZgXgVCIQi0gngpCsQhPAGgkAeQh8iqCZh7gAq6CmQEAjYGmgoQmmAokADYg");
	this.shape_7.setTransform(136.033,43.7839);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#5B0B11").ss(3,1,1).p("AEJgUQAJBthIBUQhHBThuAJQhtAIhThHQhUhIgJhtQgIhtBHhUQBIhTBtgJQBtgIBUBHQBTBIAJBtg");
	this.shape_8.setTransform(228.2802,30.0049);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AirDKQhUhIgJhtQgIhtBHhUQBIhTBtgJQBtgIBUBHQBTBIAJBtQAJBthIBUQhHBThuAJIgWABQhgAAhKhAg");
	this.shape_9.setTransform(228.2802,30.0049);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.shape_9},{t:this.shape_8}]},1).wait(1));

	// Layer_2
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#999999").ss(3,1,1).p("ABLkgQhVgNg1BnQhsg6g7AyQg9AzAmBvQgzArgMBCQgJAvA5ApQBTA+BqgaQAKBIBIAZQA5ARAsgoQAegbALgoQAyAfA9gQQAjgIAUgYQAQgRgQgf");
	this.shape_10.setTransform(31.8444,92.2356);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#5B0B11").ss(3,1,1).p("AhIjRQgOBPgsBJQgUAhgQAuQAaAVAhgJQBQhiBGgfQgRAegEApQgOBtCfAoQgYAtAHAQQAGAQADADQADAEAAABIABAA");
	this.shape_11.setTransform(46.625,84.325);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AADEeQhIgZgKhIQhqAahTg+Qg5gpAJgvQAMhCAzgrQgmhvA9gzQA7gyBsA6QA1hnBVANQgOBPgsBJQgTAhgQAvQAZAVAhgJQBQhjBHgfQgRAegEApQgOBtCfAoQgYAtAHAQQAGAQADADIADAFIABAAQAQAfgQARQgUAYgjAIQg9AQgygfQgLAogeAbQgfAcglAAQgQAAgRgFg");
	this.shape_12.setTransform(31.8444,92.2356);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#5B0B11").ss(3,1,1).p("AskBpQBPgZBUAKQBdiBCMhEQCLhFB+AqQB+ArBaBPQAMhLA4g4QA1g0BSgSQBSgUBKAqQBAAiAmBMQAnhcA/gqQAbgQAdgFQAUgEAWAAQAVAAAXAGQBHAQAuBBQAyBIg9BbQgmAzhHARQhOAThRgXQgtAvhIAVQhNAVhNgVQhAgOhAgyQgaA+gnAjQgrAphBAWQhDAVhZgKQhOgKhIgvQh6Dph5BGQjTBig6hrIgBgBQAAgBgDgDQgDgEgGgPQgHgQAYgtQifgpAOhuQAEgoARgfQAFgKAHgJQAcglAxgSQAAAAABAAgAkWnOQoNEggBEXAAxodQJgBbBNDS");
	this.shape_13.setTransform(140.4355,56.7743);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#E01B2A").s().p("Ajyj0QAfCYCVhyQDUBKhCi+QJhBaBNDSQgWAAgUAEQgdAGgbAPQg/AqgnBcQgmhNhBgiQhJgohSASQhSATg1A0Qg4A3gMBMQhchQh8gqQh+griLBFQiMBFhdCBQhUgKhPAZQABkYINkfg");
	this.shape_14.setTransform(136.85,34.9375);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AsGFPIgBAAIgDgFQgDgDgGgQQgHgQAYgtQifgoAOhuQAEgpARgeQAFgLAHgJQAcgkAxgRIABAAQBPgaBUAKQBdiBCMhFQCLhFB+ArQB+AqBaBQQAMhMA4g3QA1g0BSgTQBSgTBKApQBAAiAmBNQAnhcA/gqQAbgQAdgGQAUgEAWABQAVAAAXAFQBHARAuBAQAyBJg9BcQgmAyhHARQhOAUhRgXQgtAuhIAVQhNAUhNgUQhAgNhAgyQgaA+gnAiQgrAohBAWQhDAWhZgLQhOgKhIguQh6Doh5BHQhlAuhCAAQhIAAgeg4g");
	this.shape_15.setTransform(140.4355,71.8094);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#5B0B11").ss(3,1,1).p("AEJgUQAJBthIBUQhHBThuAJQhtAIhThHQhUhIgJhtQgIhtBHhUQBIhTBtgJQBtgIBUBHQBTBIAJBtg");
	this.shape_16.setTransform(54.6802,54.0549);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AirDKQhUhIgJhtQgIhtBHhUQBIhTBtgJQBtgIBUBHQBTBIAJBtQAJBthIBUQhHBThuAJIgWABQhgAAhKhAg");
	this.shape_17.setTransform(54.6802,54.0549);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#5B0B11").ss(3,1,1).p("AsCGKQAcgJAogDQApisC0AnQAViICZAXQBMhiChAwQBgiBDABSQCHiDBaBkQA5hqBUAZQAiAKAlAfQArgWAkgFQAHgBAGgBQBTgFAoBbQgGAjgaAnQgmAzhHARQhOAThRgXQgtAvhIAVQhNAVhNgVQhAgOhAgyQgaA+gnAjQgrAphAAWQhEAVhZgKQhOgKhIgvQh6Dph5BGQjTBig6hrIgBgBQAAgBgDgDQgDgEgGgOQgjhbAzgrQASgPAdgJgALSiTIiIBGALSiTICIhHQgdlnnVgxQnUgwm0IfQn3BWEVG3ACrjOQFskGC7FB");
	this.shape_18.setTransform(145.0367,47.8876);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E01B2A").s().p("AoagNQG0ofHUAxQHVAwAdFnIiJBHIgEgHQhlipiagBIAAAAIAAAAQh8ABidBuIAAAAIgDACIgCACIgGADIAGgDIACgCIADgCIAAAAQCdhuB8gBIAAAAIAAAAQCaABBlCpIAEAHIiIBFIgBAFQhUgZg6BqQhahkiHCDQi/hThhCCQihgwhLBiQiagXgUCIQi1gngpCsQgnADgdAJQkVm4H4hVgALXgdIAAAAg");
	this.shape_19.setTransform(144.4617,36.0633);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("As/ErIAAgBIgDgEQgDgEgGgOQgkhbAzgrQASgPAdgJQAdgJAngDQApisC1AoQAUiICaAXQBLhiChAvQBgiBDABTQCHiEBaBlQA5hrBVAZQAhAKAmAfQAqgWAkgFIAOgCQBSgFAoBbQgGAkgaAnQgmAzhGAQQhOAUhSgXQgsAvhIAUQhNAWhNgWQhAgNhAgyQgbA+gmAjQgrAohBAWQhEAVhYgLQhOgJhJgvQh6Dph5BGQhkAuhCAAQhIAAgfg3g");
	this.shape_20.setTransform(146.0959,75.4998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10}]}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13}]},1).to({state:[{t:this.shape_17},{t:this.shape_16}]},1).to({state:[{t:this.shape_20},{t:this.shape_19},{t:this.shape_18}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-16.6,257.9,139.4);


(lib.hand = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#669900").s().p("Aj1DDQAUglAOg3QCUgzhdiUQBIgUAOg2QAMgwgQgdQBggNBCAlQAlgvBEAXQA0ATABBDQAAAxg8AIQAMAaAHAgQAcCfiCBgQhKAvhQAAQhcAAhmg9g");
	this.shape.setTransform(24.5502,25.5916);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hand, new cjs.Rectangle(0,0,49.1,51.2), null);


(lib.gloves = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape.setTransform(17.05,16.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00FF00").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_1.setTransform(50.35,16.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_2.setTransform(83.65,16.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#33FFFF").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_3.setTransform(116.95,16.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_4.setTransform(150.25,16.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF33CC").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_5.setTransform(183.55,16.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007600").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_6.setTransform(216.85,16.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#0000FF").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_7.setTransform(250.15,16.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#9B0000").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_8.setTransform(283.45,16.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFD5FF").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_9.setTransform(316.75,16.65);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#9513B4").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_10.setTransform(350.05,16.65);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#727200").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_11.setTransform(383.35,16.65);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#666666").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_12.setTransform(416.65,16.65);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AimCmIAAlMIFMAAIAAFMg");
	this.shape_13.setTransform(449.95,16.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gloves, new cjs.Rectangle(0.4,0,466.20000000000005,33.3), null);


(lib.gifts = function(mode,startPosition,loop,reversed) {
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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AFZhaQgFgRgHgSQAdgBAaADQBeAMAkBIQgbBGg3AyQgcAaghAVQgUALgXALQgHAAgIAAIgBAAQgSAAgOgCQgbgCgYgGQhYgXg+hHQAehVBigkQAJBpBhBJQALgTAKgVQAehIgXhRgAjehuQABgSABgTQAcAKAXAOQBRAvAGBQQg2A2hGAZQgjANgnAGQgXACgZABQgHgCgHgDQgBAAAAgBQgPgHgOgHQgXgMgTgPQhKg4gdhYQA9hDBpAEQgiBmA9BnQATgNAQgOQA5g3AKhUg");
	this.shape.setTransform(57.25,23.2538);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AgpB7IgBgBIgdgOQgYgNgTgPQhJg3gdhYQA9hDBoADQghBmA9BoQATgNAPgPQA5g3AJhTIADglQAcAKAWANQBSAvAGBRQg2A1hGAaQgkAMgmAGQgWADgZABIgOgFg");
	this.shape_1.setTransform(27.2,21.0163);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF00FF").s().p("AAQCKIgBAAQgQAAgOgCQgcgCgXgGQhZgXg+hHQAfhVBigkQAIBpBgBJQAMgTAJgVQAehIgXhRQgFgRgHgSQAegBAZADQBeAMAlBIQgcBGg3AyQgbAagiAVQgUALgXALIgHAAIgIAAg");
	this.shape_2.setTransform(87.3,24.465);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#5B0B11").ss(3,1,1).p("AD0AiIgoCjIhGjWIiaBBIg/iAIigAwIAih0ICtgwIA5B3ICag2g");
	this.shape_3.setTransform(60.175,58.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(3,1,1).p("AAfhmQgHgRgKgQQAegGAaAAQBegBAuBDQgSBJgvA5QgYAdgfAZQgSAOgVANQgHACgIABQgBAAAAAAQgRACgPABQgZAAgZgCQhbgLhHg9QAShZBdgyQAXBoBpA7QAJgVAGgVQAVhLgjhNg");
	this.shape_4.setTransform(19.8,13.654);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF00FF").s().p("ACGgRIiaBBIg/iAIigAwIAih0ICtgwIA5B3ICag2IBFClIgoCjg");
	this.shape_5.setTransform(60.175,58.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B51518").s().p("AgvCMQhbgLhHg9QAThZBbgyQAXBoBqA7QAJgVAFgVQAWhLgjhNQgHgRgKgQQAdgGAaAAQBfgBAuBDQgSBJgvA5QgYAdgfAZQgSAOgVANIgPADIgCAAIgfADIgIAAQgWAAgUgCg");
	this.shape_6.setTransform(19.8,13.654);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]},1).to({state:[]},1).wait(1));

	// Layer_1
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").ss(3,1,1).p("ADqjBICIgkICdgqIAtCrIAWBRIigAyIAqCrIhnAcACqB0ICVgwIA2CiIihArIgqidIgYhaIgxi2ICJglIA6CxIiSAqAFyjlIArCxICfgwAJSgTIAwCxIimAsAmsj5ICMAXICfAbIgdCvIgOBRIimgUIghCuIhpgRIilgcIAcihIAPhaIAfi7ICLAXIgUC5IiWgVAplAFICbATIgSCqAisA5IgeC2IipgcAkgjiIgiCzICkAX");
	this.shape_7.setTransform(60.55,56.775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#0099FF").s().p("AhaDVIATipIicgTIAPhbICWAVIAVi4ICKAWIghC0ICkAWIgOBSIingUIggCtg");
	this.shape_8.setTransform(21.925,54.825);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("AlbDkIAhiuICmAUIgeC2gAFXBVIiVAwIgYhaICRgrIg6ivICJglIArCxICfgvIAWBRIigAyIAqCrIhnAbgAppC3IAcigICbATIgSCpgAkqgdIAii0ICfAbIgdCvgAo+hEIAfi7ICLAXIgUC5g");
	this.shape_9.setTransform(58.175,55.05);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF00FF").s().p("AjGBzICVgvIA1CiIigArgABBAfICggyIAvCwIilAtgAkPicICIglIA6CwIiRArgAABjmICcgqIAuCsIifAvg");
	this.shape_10.setTransform(97.475,56.825);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#0033FF").ss(3,1,1).p("AidkuIEBBLICAAmIBIAUIg2DeIAAAAIgTBMIgVBXIgVBXInkh1IA6jHIAih0g");
	this.shape_11.setTransform(59.9625,56.65);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#5B0B11").ss(3,1,1).p("AhSEmIAcBQIAWA8IFRiAIg4hiIhGjbIgtiPIgdhZIg8i+IiKArIh+AoIhVAaIA3CZIAWA9IARAw");
	this.shape_12.setTransform(91.05,40.225);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFCC00").s().p("AggFEIAShMIAAgBQAVAGARAQQAXAYAAAiQAAAigXAYQgNANgOAGgAB8EpQgWgXgBgfQABggAWgWQAXgXAfAAQAgAAAWAXQAWAWAAAgQAAAfgWAXQgWAWggAAQgfAAgXgWgABhAYQgagZAAglQAAglAagaQAagaAlAAQANAAALADIAtCOIgGAGQgaAbglAAQglAAgagbgAigggIgRgwQAVgKAZAAQApAAAdAdQAcAcACAlgAj9kmIBVgaQAHAFAIAHQAdAdAAApQAAApgdAdQgUAUgaAHgAgJjnQgmgmAAg3QAAgTAFgQICKgsIA8C+QggAVgpAAQg2AAgmgng");
	this.shape_13.setTransform(86,37.225);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#A5B7FF").s().p("AkrC6IA6jHICggwIA/CAICahCIBGDXIgVBXgACxhwIiaA2Ig5h3IitAxIAyiuIEBBLICAAmIBIAUIg2DeIAAABg");
	this.shape_14.setTransform(59.9625,56.65);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#E01B2A").s().p("AhRFgQAPgGANgMQAYgYAAgiQAAgigYgYQgRgRgVgFIA2jeIhIgVQgCgmgbgcQgdgdgqAAQgZAAgVALIgWg+QAagGAUgUQAdgdAAgpQAAgpgdgeQgHgHgIgFIB+gnQgFARAAATQAAA2AnAnQAmAmA2AAQAoAAAggVIAcBZQgLgDgNAAQglAAgaAaQgZAbAAAlQAAAlAZAaQAaAaAlAAQAlAAAagaIAGgHIBGDcIA5BhIlSCAgAAuCJQgWAXAAAfQAAAgAWAWQAXAXAfAAQAgAAAWgXQAXgWAAggQAAgfgXgXQgWgWggAAQgfAAgXAWg");
	this.shape_15.setTransform(93.7875,42.3875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(3,1,1).p("AFwAqIgQhPIgRhRIgRhVIgRhUIgQhQIl9BBIAQBMIAPBNIDUgcIALBgIALBVIALBVIAoAJIB9AZIApAIIgShXADcBiQAEALAAANQAAAigYAXQgXAYgiAAQgXAAgSgKIAahyIA0AKAHaCRQgBAYgSASQgTATgcAAQgbAAgUgTQgTgTAAgcQAAgJADgIAGSFkQgEgLAAgMQAAghAYgYQAYgXAhAAQAiAAAXAXQAFAFAEAGAHaCRIB3ATQgRAfACAiQgGAggbAaQglAkhMAYQgPAFgPAEQgrAKgqACQhKADhJgWQAAgHAAgGQAAggAWgXQAXgWAgAAQAfAAAXAWQAWAXAAAgQAAARgGAPAGCCDIBYAOAigiJQAEgRACgTQAbANAUAQIAqgFAhriQQBMA5gEBRQg7AuhKARICBAgIgkCHIgRBDQgRAFgSAEQhbAXhPACQgFAAgFABAo6BjIAxiBICVAkQhCg/gShcQBFg7BoARQguBgAwBvQAUgLARgMIgPh1IBjgNAj0BCQgXAAgYgCQgHgDgHgEQgBgBAAAAQgOgJgNgIQgVgQgSgRAmpEsQgPgHgNgJQg3gnhBhEQgJgKgKgKIAWg6AmpEsIAhhEIi1g3Ah/EsIiegpIgWBDQhDgBgzgZABLE1QgUgMgngLQglgKhHAPACqFdQgvgPgwgZIAbh0Aj0BCIgjBrIDMAzAlNAnIgoBuIjFgyAj0gHQA/gwAVhSAioA5QgkAIgoAB");
	this.shape_16.setTransform(59.25,36.818);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#0099FF").s().p("AAWBwICeApQhcAXhOACIgKAAgAiRCIQg4gmhBhEIC1A3IghBEQgOgIgNgJgAAcAZIAjhpQAngBAlgJICAAhIgkCGgAkGgvIAwiDICWAmQARARAWAPIgpBtg");
	this.shape_17.setTransform(28.525,51.55);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#E621FF").s().p("AA5DdQgngLhGAPIARhCIAjiHIiAggQBKgQA6gvQAEhRhKg5IApgGIDTgcIAMBhIALBVIALBVIg0gKIgaBxIgbB0QgUgMgmgKgAjbi+IBjgMQgVBSg+Awg");
	this.shape_18.setTransform(55.25,43.35);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#B51518").s().p("AhvDrIAhhEIi1g3IgSgUIAWg6IDEAyIAphtIAZARIACABIANAHQAZABAXAAQgXAAgZgBIgNgHIgCgBIgZgRQgWgQgRgRQhChAgShcQBFg7BmARQgtBgAvBwQAUgLASgNQA/gwAUhSQAEgRADgTQAaANAVAQQBLA5gEBRQg7AvhJARQglAHgnABIgjBrIDLAzIgRBDIgiAJIiegpIgWBDQhDgBgzgZg");
	this.shape_19.setTransform(27.8127,43.3099);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#0CAC21").s().p("AiYB9IgBgNQAAggAXgWQAWgXAgAAQAgAAAXAXQAVAWAAAgQAAASgFAOIgSABQhBAAhAgUgABLBuQAAgiAXgXQAYgYAiAAQAhAAAYAYIAJAKQgmAlhMAYIgeAIQgDgKAAgMgAAlgkQgTgTAAgbQAAgKADgIIApAIIBZAOQgCAZgSARQgTAUgbAAQgcAAgUgUgAjcgeIAahyIAzALIApAIQAEALgBANQAAAigXAYQgYAYgiAAQgXAAgRgLg");
	this.shape_20.setTransform(91.6,59.168);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFCC00").s().p("AgJBnQgBgggWgWQgWgXghAAQggAAgWAXQgWAWAAAgIABANQgwgOgwgaIAbhzQASAKAXAAQAhAAAYgYQAYgXAAgiQAAgNgEgLIB7AZQgCAIAAAJQAAAcATATQAUATAbAAQAcAAASgTQATgSABgYIB3ATQgRAfABAiQgFAfgbAaIgJgLQgYgXghAAQgiAAgXAXQgYAYAAAhQAAANADAKQgqAKgpACQAGgOABgSg");
	this.shape_21.setTransform(92.65,60.1);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#3FFF49").s().p("ADADKIh8gZIgogJIC8gtIASBWgAAGgCICxglIARBQIi3ApgAjoiTIF9g9IARBUIirAZIjUAcg");
	this.shape_22.setTransform(74.45,28.95);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#307AFF").s().p("AAhCPIC3gqIAQBRIAAABIi8AugAALgmICsgZIARBUIixAlgAjniiIF9hCIAQBQIl+A+g");
	this.shape_23.setTransform(72.8,22.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11}]},1).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]},1).wait(1));

	// Layer_2
	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#000000").ss(3,1,1).p("AkqnZIB4AAIBfAAIB7AAIBwAAICTAAIAAOzIiTAAIhwAAIh7AAIhfAAIh4AAg");
	this.shape_24.setTransform(57.7,39.825);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FF0000").s().p("AA2HaIAAuzIBvAAIAAOzgAikHaIAAuzIBfAAIAAOzg");
	this.shape_25.setTransform(56.325,39.825);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#00F827").s().p("ACXHaIAAuzICUAAIAAOzgAhTHaIAAuzIB7AAIAAOzgAkqHaIAAuzIB4AAIAAOzg");
	this.shape_26.setTransform(57.7,39.825);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().s("#000000").ss(3,1,1).p("ACqEiIARAtAhFlOIDvJwAi6kcIDIJmICcgo");
	this.shape_27.setTransform(37.8,56.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#336600").ss(3,1,1).p("AGWAAQAACoh3B2QgpApguAbQhZA0hvAAQinAAh3h4Qh3h2AAioQAAinB3h3QAgggAjgXQA6gmBDgPQAugLAwAAQCoAAB3B3QB3B3AACng");
	this.shape_28.setTransform(39.55,59.45);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFCC00").s().p("AiqkLIgPgaQA6gmBDgPIAHAdIDvJwIicAog");
	this.shape_29.setTransform(36.15,54.6375);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#B5EF9A").s().p("AkeEfQh2h3AAioQAAinB2h3QAgggAjgXIAPAaIDJJmICbgoIASAtIgSgtIjvpwIgHgdQAugKAwgBQCoAAB3B3QB3B3gBCnQABCoh3B3QgpAoguAbQhZA0hvgBQinABh3h3g");
	this.shape_30.setTransform(39.55,59.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_26},{t:this.shape_25},{t:this.shape_24}]}).to({state:[{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27}]},1).to({state:[]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.1,-9,131.3,110.5);


(lib.flatsanta = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#BCA07B").ss(2,1,1).p("AA6AAQAAAQgQAMQgSALgYAAQgXAAgRgLQgRgMAAgQQAAgPARgMQARgLAXAAQAYAAARALQARAMAAAPg");
	this.shape.setTransform(139.6993,64.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FED9A7").s().p("AgoAcQgRgMAAgQQAAgPARgMQARgLAXAAQAYAAARALQARAMAAAPQAAAQgQAMQgSALgYAAQgXAAgRgLg");
	this.shape_1.setTransform(139.6993,64.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#630000").ss(2,1,1).p("Ag6gIQA+AuA2gy");
	this.shape_2.setTransform(141.55,84.4963);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#999999").ss(2,1,1).p("AisgdQgJgOgVgEQgZABgOASQgMAOgEAZQAAA9BKAMQB5ATA6hqQBEBtCVgzQBFgnglg/QgCgDgDgCQgkgegvAlQAAAFABAFQAIAvAagOQAIgKgKgPAjNgFQACARALAGQAaAJABgfQAAgLgEgJQgBgCgCgDAipgYQABgCABgDIgFAAAingdQAmhRB0AqQBwgtA6BE");
	this.shape_3.setTransform(140.5677,72.1098);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#BA1118").ss(3,1,1).p("AglgFQAnAFAkAaQgIgqg7gJ");
	this.shape_4.setTransform(131.225,131.25);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#5B0B11").ss(3,1,1).p("AHdp9QAAgxgbgwQglhBhRguQhQgrhegCIh5ACQhNAEhGgUQhUgUhZAYQhEAOg9AvQgvAjgOBIQgGAagKAYQgRApghAjIgEAEQgQARgmApQAWBAA9gfQAehUApgKIADgBAHdp9QAXAAAXALQAlASAQApQATAtgtArIAAAAQgbAXgoABQgtABgqgXQgGAFgIADQgZANghACQgsACgogVQghgQgdgjQgWAfgZAOQgdARgmAEQgoADgugQQgpgPgigjQhBBNg4AjQAAABgBAAQgZAQgXAHQhHAPglgOQgdgKgIgcIAAgCQgBAAgBgDQgBgCgBgJQgDgKAUgVQhSgqAVg6QAHgWANgPQAWgZAkgEQAvgEAsAQQBDg7BVgVQA5gNAvANQAXAGATAMQBAAnAoA3QAQgoAlgXQAZgPAegFQANgCAOAAQAwgBAjAgQAQAPALAUQAKARAFAVQAIgLAIgJQAagdAegMQAQgFASABgAHABUQAKAOAJAOQAqA+AdA9QAOAgAMAfQAZBFAJBCAI/KsQgLAggPAfQggA7g0AmQg7AshVARQgVAFgWACQgFABgFAAQghABgggBQgXAAgWgCQiYgNh1hDQgugbgogiQgpgogbgsABgHDQA0gvg8hjQg8hkh6AlQh5AlgdCOQAAACgBACQguClDMCGQAZAQAdAQAk9GSQABgKACgLQAXh6BFiJ");
	this.shape_5.setTransform(129.925,91.3509);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFCC00").ss(7,1,1).p("ABHgIQgGA9gWA8QAAAAgJACIgGACQgBAAAAAAQAAAAAAABQgBAAAAAAQAAAAAAAAQgBAAAAAAQgBAAgBABQgSAGgZAGQgaAGgCAAQAGiBgehtICKgjQABAFABAFIADAeQAEAtgEArIgCAAIgxAL");
	this.shape_6.setTransform(183.0701,148.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#BCA07B").ss(3,1,1).p("AEeh7QBTCChtBbAj0B8IAAAAQhigsAbiO");
	this.shape_7.setTransform(139.5692,56.8);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#999999").ss(3,1,1).p("AJfoZQBjCHhoAoQBNBUANBJQAFAagEAYQgJBChFA3QgbAWgkATQgXALgZAIQgvAPg3AFQgMAdgOAWQhQB6idg7Qg0gXgugxQijAtgrhGQgcgsAUhZQAAAAABgBQAAgCABgCQgTgBgRgDQkSgkCtkuQgHgNgEgMAmxrkQgtgSgqAyQgzgtgnATQgnAVAHBBQgiARgOAjQgLAZAaAeQAmAsA9gCQgDApAkAWQAdARAdgRQAUgLALgUQAXAXAkgBQAUAAANgLQALgHgFgSAEPHzQACgMAAgJIgBgMQgBgGgDgEQgQgehDADQgCgDgCgDQgOgUgPgKQgSgOgTABQgYACgYAdQgIAKgIANQgTAxAbAYQhoA0A1BwQAGANAIAOQBpBdAuhXIAAAAQAFgJAEgKQAFgPAFgSQBTgdg0hTQAUgFAMgLg");
	this.shape_8.setTransform(124.2963,97.224);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("#000000").ss(3,1,1).p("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");
	this.shape_9.setTransform(110.3958,148.0411);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#DD1B2A").s().p("AgUDmQjMiHAuijIABgEQAdiOB5glQB6glA8BkQA8Bjg0AvQgTgOgSACQgYABgYAeQgIAJgIANQgUAxAbAYQhoAzA1BwQAGANAJAOQgdgQgYgQgAB2hEQgIgrg8gJQA8AJAIArQgkgbgogFQAoAFAkAbIAAAAgAB2hEIAAAAg");
	this.shape_10.setTransform(123.2159,140.7985);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("ADTE9IAAAAgADTE9QAegsgLg9QgEgSgGgOIAAAAIAUgHQANgIAAgRQAAgNgEgJQAEAJAAANQAAARgNAIQANgIAAgRQAAgNgEgJIgCgGIgJgMQgGgGgIgDQgmgMgVAaIgMgGIgEgBIgjgIQgTgCgVADIAAABIAEAKIgEgKIAAAAIAAAAQgRgehCADIgEgGQC3AOCXgbQAZBdAABqIgBAoIABgoQAAhqgZhdICLgjIABAKIADAeQADAsgEAsIAAAAIgyAMIAygMQgGA+gUA8IgJACIgHACIgBAAIAAAAIgBABIAAAAIgBAAIgBABQgTAGgZAGIgcAGQhCAPhEAJQAXghgBgqQAAgOgCgQQgFgSgGgOQAGAOAFASQACAQAAAOQABAqgXAhgAmTEQQgLgRgJgSQgohQgBheQADgnAGgjIBJARIgBAEQguClDMCGQhYgOhagXgAG1ENIAAAAIgJACIAJgCgAG1ENgAHPCTIAAAAgACZBrIAMAGIAAAAIgMgGgACZBrIAAAAgABKBkgAFQhOQgOgCgJgLIgCgDQgHgLACgNQACgJAFgHQADgEAFgDQALgJAPACQAPACAIAMQAJALgCAOIAAABQgCAPgMAJQgKAHgLAAIgGgBgAELj2IgFgBQgLgDgIgJQgHgLAAgNIABgDQACgOALgJQAMgJAPACQAOACAJAMQAJAMgCAOQgCAPgMAJQgJAHgMAAIgFgBg");
	this.shape_11.setTransform(143.726,132.831);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#669900").s().p("AlHG2IAIgSQAGgPAEgSQBTgdg0hTQAUgFAMgLIAQgZQADgMAAgKIgBgLIgEgKQAOgCAOAAIAAAAIABAAIAKAAIACAAIAjAIIAEABIALAGIAAAAIAAAAQAOgRAWgBIAAAAIAAAAQAJAAALAEIABAAIABAAIABABQAIADAGAFIAJAMIADAGQADAJAAANQAAARgNAIIgUAHQgTgvgkgUQAkAUATAvIAAAAQAGAOAEASQALA9geAsQgOAVgYARQgpAbgtAAQgzAAg5gjgAiNDMIAAAAQAVgaAmAMQAIADAGAGQgGgFgIgDIgBgBIgBAAIgBAAQgLgEgJAAIAAAAIAAAAQgWABgOARgAiNDMgAhEDHIAAAAgAjoC/IAAgBQAWgDATACIgCAAIgKAAIgBAAIAAAAQgOAAgOACIAAAAgAC0h7QgEgMgHgPIgLgTQAMgXAAgSIgHgaIgngcQgKgEgLgDQAJgPACgNQBEg3AKhCQADgYgEgbIAFgBIAVADQALAFALALIAFAHQAJARgQAVIABAAIAPAIIAOAIQBEAxgHBQIgCANQgWBdhnAgIgPAEIgFACIgBgEgADtmXIAQAHIgQgHQgXgLgWgCQAWACAXALgADtmXIABgBIgBABgAD0m+IAAAAgADvnFQgLgLgLgFQALAEAKALIAGAIIgFgHg");
	this.shape_12.setTransform(174.4228,123.7305);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FED9A7").s().p("Aj0CYQhjgsAdiQQA3gjBChMQAhAiAqAPQAvARAogDQAlgFAcgRQAagNAWggQAdAkAhAPQAnAVAtgCQAggCAagNQBTCDhtBaIgKACQgkgdgvAlQg6hEhwAsQh0gpgmBRIgFAAQgJgPgVgDQgaABgOASgACTgEQgIAEgCAJQgCAIAFAIQAFAIAJACQAIACAIgFQAHgFACgJQACgIgEgIQgFgHgJgCIgFAAQgGAAgFADgAiTgGQgHAGgCAHQgCAIAFAJQAFAHAIADQAJACAIgGQAIgFABgIQACgJgFgIQgEgGgJgCIgGgBQgFAAgGADg");
	this.shape_13.setTransform(139.5878,54.05);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#B8924C").s().p("AlEDXQi6ibAEkAIAEgjQAIANAGANQAVAuAGAxQAKAvApAHQBdATAFBQQAIArA8gUQBPgZAmBDQApA0BkhZQAsgfA9AWQB1Arg4iJQgjhWBEh2IACgDQA6hZDNAYIgEAWQgGAkgDAnQACBeAoBQQgZArgTAzIgEAMQhPDelcAOIgkABQi7AAiFhfg");
	this.shape_14.setTransform(50.6708,159.9018);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D1AD69").s().p("ArWGKQgmhEhPAZQg8AUgIgrQgGhRhdgSQgpgIgKguQgFgygWgtQgFgOgIgMQAbjRCTiCIAggXIAAAAIAKALIAUAUQAZAYAXAQIABAAIAOAJQAVAKAaADIAUABIAFAAQAigBAmgIIAXgFIAPgEIAFgBQAngJAWAGIAEABQASAGAKAGQARAJARAGIAUAHIAMAEQAjAIAigBIAbgDIAVgEIARgFIAWgIQAagLAPgOQAPgPAEgSQgBgMADgLIAGgNIAEgHQAhgxB1gkIAZgHIARgJQgUBaAcAsQhFCKgXB5QjNgXg6BXIgDAEQhEB2AkBVQA4CLh2grQg8gXgtAfQg/A5goAAQgXAAgPgTgANIjJQBmggAXhdIABgNQBDAfBFAZQi8A9gLCaQgYhJgng8gANIjKQBmgfAWhdIACgOIAAABIgBANQgXBdhmAggALllbIAAAAQAMADAJADIgVgGg");
	this.shape_15.setTransform(110.6,131.3805);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF0000").s().p("AA6DKQgKgFgSgGIAAmYIA+AAIAACRQgdAUgLAhQASAUAWANIAAAkIgOAEIAOA2IAABuQgRgGgRgKgAhICtIAIguIAQhiIgrgHIAAgcQAcgOAXgXQgDgtgugbIgCgBIAAhlIA0AAIAAGbIgPAEIgXAFg");
	this.shape_16.setTransform(52.5,88.7125);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#0099FF").s().p("AgfBcIgOgKIADghIg0gHIgTgTIgLgMIAAABIAEgYIBUALIALhmIATACIAJAFIABABIAIADIATgBIADgBIASADIgSBjIBbANIgIAuIhdgLIgJAwQgZgCgVgKg");
	this.shape_17.setTransform(33.475,99.35);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFCC00").s().p("AC2CAIhUAbIgNgyIBRgYIgfhfIAJABIALABIAGAAIABAAIAJAAIAXgNQAJgFAIgGIAYBhIBZgbIAIAeIgEAGIgGANIhMAZIAOA5IgWAIIgRAFIgVAEgAivChIgTgBIAJgxIBdALIgFAeQgmAIgiABIgGAAgAkACJQgXgQgZgYIA0AHIgEAhIAAAAgAiwBAIAThkIAtAIIAsAHIgQBhgAlLAqIAShoIBOAOIgMBmgAjOgoIAAgBIgKgEIgGgDQgOgHgKgJQgpgfgRgyQAjglA6ACQgTA5AiA6QAKgGAHgHIADgCQAggfAFgvIABgVQAPAFALAHIADABQAtAbAEAtQgXAXgdAOQgIAEgKADQgTAHgWAEIgEAAIgEABIgTABIgIgDg");
	this.shape_18.setTransform(54.525,93.8449);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#00F827").s().p("ABoDcIgTgHIAAhuIANAwIANAyIAGAWIgNgDgAgujeIBEAAIAAGYIgEgBQgVgGgnAIIgEABgABVAJQAUAMAXAGIAMADIg3APgAiRAJIgSgDIAFAAQAVgEAUgGQAJgDAJgEIAAAcgABzhdQgRAHgNAJIAAiRIBSAAIAADfQgvgmgFg4gAimjeIBDAAIAABlQgMgHgOgFIgBAVQgGAvggAfIgCACg");
	this.shape_19.setTransform(53.275,89.225);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FF00FF").s().p("AhICpIgGgWIBTgbIARA1IgZADIgMAAQgdAAgcgHgABFBjIBLgYQgDALABAMQgEASgPAPQgOAOgaALgAhoAwIgPg1IAPgEIA3gPIAIACIAfBeIhRAYgAAhgsIAEgDIgEADQgHAGgJAFIgXAMIgIAAIgBAAIgHAAIgLgBIgIAAIgIgCIgMgCQgXgGgUgMQgXgOgSgVQALghAegUQANgJARgGQAFA3AvAnIAIAGQAGgLAFgLQAQgpgNgtIgGgUQAQgBAOACQA1AHAUAoQgPAogfAcIgOAMIBTgWIAOAxIAMAtIhZAbg");
	this.shape_20.setTransform(72.275,94.6722);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#514329").s().p("AKkgmQgIDOi/AIQALiaC8g8gAqWhgIgNgtICzgiIAjAEIgBAEIgRAJIgZAHQh2AkggAxg");
	this.shape_21.setTransform(153.225,106.85);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("rgba(0,0,0,0.498)").s().p("AmXBMQipgkAAgyQAAgzCpgkQAjgIAngGQgDAcAMAVQgMAdADAmQCIBKAigyQAWApCeAKQBBADAggiIAMgOQBFAJAQgkQAdAkCegRQBBgIAagnQASgcABgVQBFAaAAAhQAAAyipAkQipAkjvAAQjuAAipgkg");
	this.shape_22.setTransform(146.325,221.175);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#2B2A28").s().p("AhFBZQifgKgWgpQgiAyiIhKQgDglAMgdQALATAZAOQBZAkCmAUQBGAQAtgRQAggNAUgfIAFgJIAEAKQBRAHBzgFQBzAFAkhCQAGgLAEgMQAJANgBAQQgBAWgSAcQgaAmhBAIQieASgdglQgQAlhFgJQASgYAAgUIgBgIIABAIQAAAUgSAYIgMANQgcAgg4AAIgMgBg");
	this.shape_23.setTransform(155.0082,220.2161);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#E01B2A").s().p("AhjOKIgMhiQgugbgogiQgpgogbgsQBaAYBYAOQAZAQAdAQQBoBdAuhXIAAAAQBqBABYg4QAYgRAOgVIAAAAQgOAVgXARIgBAAIgBABIAAAAQgpAZgsAAIAAAAIAAAAQgyAAg3ggIgCgBIgBgBIABABIACABQA3AgAyAAIAAAAIAAAAQAsAAApgZIAAAAIABgBIABAAQAXgRAOgVQBEgJBCgPIAcgHQAZgGATgGIABAAIABAAIABgBIAAAAIABAAIAAAAIAHgCIAJgCQgLAggPAfQggA7g0AmQg7AshVARQBVgRA7gsIgWBOQg+gUg8ADQgVAFgWACIgKABIgTAAIgRABIAAAAIgBAAIgagBIgDAAIADAAIAaABIABAAIAAAAIARgBIATAAQgeAHgeAMIgGgTIgsgCQiYgNh1hDQB1BDCYANIgYAxQhvg7h6AcgAB8HLQgOgUgOgLQA0gvg8hjQg8hkh6AlQh5AlgdCOIhJgTIAEgVQAWh6BGiJQArBFCjgtQAtAyA1AWQCdA8BPh6QAPgXAMgcQA3gGAvgPIATAcQAqA+AcA9QAPAgAMAfQAZBFAJBCIiLAkQhkARhyAAQg6AAg/gEgAHLD5QgFAEgDAEQgFAHgCAJQgCANAHAKIACADQAJAMAOACQAPACAMgJQAMgJACgOIAAgBQACgPgJgLQgIgMgPgCIgFAAQgMAAgJAHgAGEBRQgLAJgCAPIgBADQAAANAHAKQAIAKALADIAFABQAOACAMgJQAMgJACgOQACgPgJgMQgJgLgOgCIgGgBQgLAAgKAHgApVo3IA2g6IAEgEQAhgjARgpQAKgYAGgaQAOhIAvgjQA9gvBEgOQBZgYBUAUQBGAUBNgEIB5gCQBeACBQArQBRAuAlBBQAbAwAAAxQgSgBgQAFQgeAMgaAdQgIAJgIALQgFgVgKgRQgLgUgQgPQgjgggwABQgOAAgNACQgeAEgZAQQglAXgQAoQgog3hAgnQgTgMgXgGQgvgOg5AOQhVAVhDA7QgsgQgvAEQgkAEgWAZIgDABQgpAKgeBUQgUAKgQAAQggAAgPgrg");
	this.shape_24.setTransform(129.925,93.6652);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#E5BB40").s().p("AjYBBIgBgCIgPhFQgEgZAZgCIBRgKQAKAAADAJIAJAaIAFANIAAAJQgBAJgKAEIhJApQgLAHgHAAQgIAAgDgKgAiHgeIg1AGQgQACADAQIAKAtQADAOAQgLIAwgbQAJgEgCgKIgJgZQgCgGgGAAIgBAAgACCAuIgbhCQgJgXAYgHIBOgXQAKgDAFAKIANAXIAHANQADAFgBAEQABAIgJAGIhBA0QgLALgIAAQgHAAgEgKgADCg8IgzAPQgQAEAGAQIASAqQAFAOAOgOIArghQAIgGgEgKIgNgXQgCgGgFAAIgDABg");
	this.shape_25.setTransform(151.2204,201.7325);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#333333").s().p("Ah4NSQimgUhZglQgZgOgLgTQgMgVADgcQAEgrAng7QgHg/AUhZIAOgDQB7gcBvA6IAXANQgSAagSApQgJAWgIAhIgJgaQgDgJgKAAIhRAKQgZACAEAZIAPBGIABACQAFASAYgPIBJgpQAKgEABgJQAygdAxABQAhAAAgAOQAzAfAAA3QAAAggTApIgDAIIgFAJQgUAgggANQgXAJgeAAQgcAAgigIgAA4MlIgEgKIADgIQATgpAAggQAAg3gzgfQgggOghAAQgSg9AFhbIANgFQAegNAegHIAJAAQAWgDAVgEQA9gDA9ATIAaAJQgOAcgLAsQgFAXgCAiIgNgXQgFgKgKADIhOAXQgYAHAJAXIAbBDQAIAUAWgVIBBg1QAJgGgBgIQBLg+BVAUQBYAigdB1IgBAIQgEAMgGALQgkBDhzgGQgxADgrAAQg6AAgugFgAA0MbIAAAAgAjlKbIgKguQgDgQAQgCIA1gGQAHAAACAGIAJAaQACAKgJAEIgwAbQgHAFgEAAQgGAAgCgIgABxKFIgSgrQgGgQAQgEIAzgPQAHgCADAHIANAXQAEAKgIAGIgrAiQgHAHgEAAQgFAAgDgHgAAAstQgJgCgFgIQgFgHACgJQACgIAIgGQAHgEAJACQAIACAFAHQAFAIgCAJQgCAIgIAFQgFAEgGAAIgEgBgAkmsuQgJgCgFgIQgEgIABgJQACgIAIgFQAIgFAIACQAJACAFAIQAFAHgCAJQgCAIgIAGQgFAEgGAAIgFgBg");
	this.shape_26.setTransform(155.0113,138.9013);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AAWLGQgIgOgGgNQg1hwBog0QgbgYATgxQAIgNAIgKQAYgdAYgCQATgBASAOQAPAKAOAUIAEAGQBDgDAQAeIAEAKIABALQAAAKgCAMIgQAZQgMALgUAFQA0BThTAdQgFASgFAPIgJASIAAABQgWAqgkAAQgnAAg2gwgAJSC8Qgdg9gqg+IgTgbQgvAPg3AFQgMAcgOAXQhQB6idg7Qg0gXgugxQijAsgrhFQgcgsAUhZIABgBIABgEIgkgEQkSgkCtkuQgHgOgEgLQASAGAZAAIAAAAIAAAAQAZAAAhgGIADgBIADgBIACAAQAXgHAZgQQgZAQgXAHIgCAAIgDABIgDABQghAGgZAAIAAAAIAAAAQgZAAgSgGQgdgLgIgcIAAgBIgBgDIgDgMIAAgCQAAgKARgTQhBghAAgsQAAgLAEgMQAIgWAMgOQAWgZAkgFQAvgDAsAPQBDg7BVgUQA5gOAvANQAWAGAVANQA/AnAoA3QAQgoAmgYQAYgPAfgFQANgCAOABQAvgBAjAgQARAOALAUQAJARAFAVQAIgLAIgJQAagdAegLQARgFARAAQAXAAAXAMQAlASARAoQASAtgsArIAAABQgbAXgpAAIgCAAIgCAAIAAAAIAAAAQgoAAglgTIAAAAIgBAAIAAAAIgCgBIgCgBIgOAIIAOgIIACABIACABIAAAAIABAAIAAAAQAlATAoAAIAAAAIAAAAIACAAIACAAQApAAAbgXIAAgBQBjCIhoAoQBNBUANBIQAFAagEAZQgJBChFA3QgbAVgkAUQgXAKgZAJQAZgJAXgKQAkgUAbgVQgCANgJAOIAAABIAVAGIAnAcIAHAaQAAASgLAXIAKATQAHAOAEANIABAEQAWBLhUAUQgLgggPgggACshlQAdAAAagXIAAgBIABAAIAAAAIACgCIABgBIgBABIgCACIAAAAIgBAAIAAABQgaAXgdAAIAAAAIAAAAQgcAAgdgWIgBAAIABAAQAdAWAcAAIAAAAIAAAAgAAOiYQBcAAAxhVIABgCIACgDIAEAHIABAAIAAAAQAuBEBQAAIAAAAIABAAQAnAAAvgQQAtgZAAglQAAgTgNgWIgFgFIAKgDQBthahTiDQgaAMggACQgtACgngVQghgPgdgjQgWAfgaAOQgcARgmAEQgoADgvgRQgpgPghgiQhCBMg3AkIgBAAQgcCQBjAsIAAAAIAMAAQgLAOgEAaQAAA9BKAMQASACAQAAIAAAAIAAAAgAAOiYQgQAAgSgCQhKgMAAg9QAEgaALgOQAOgSAagBQAVADAJAPIAFAAIgCAFIACgFQAlhRB0AqQBxgtA6BEIABAJIABAGQAGAfAPABIAAAAIABAAQAEAAAFgDIAAAAIABAAIABgBQADgEAAgGQAAgHgFgIQAFAIAAAHQAAAGgDAEIgBABIgBAAIAAAAQgFADgEAAIgBAAIAAAAQgPgBgGgfIgBgGIgBgJQAvglAkAeIAFAFQANAWAAATQAAAlgtAZQgvAQgnAAIgBAAIAAAAQhQAAguhEIAAAAIgBAAIgEgHIgCADIgBACQgxBVhcAAIAAAAIAAAAgAgSjaQAPgBABgYQAAgLgEgJIgDgFIADAFQAEAJAAALQgBAYgPABIgBAAIAAAAQgFAAgFgCIAAAAQgLgGgCgSQACASALAGIAAAAQAFACAFAAIAAAAIABAAgAhPkLgAofmoQgkgWADgpQg9ACgmgsQgageALgZQAOgjAigRQgHhBAngVQAngTAzAtQAqgyAtASQgRApghAjIgDADIg2A7QAVA/A+gfQAehTApgLIACAAQgMAOgIAWQgEAMAAALQAAAsBBAhQgRATAAAKIAAACIADAMIABADIAAABQAFASgLAHQgNALgUAAQgkABgXgXQgLAUgUALQgOAIgPAAQgOAAgPgIgAlknVIAAAAg");
	this.shape_27.setTransform(124.2963,96.0453);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatsanta, new cjs.Rectangle(-1.5,-1.5,223.8,233.9), null);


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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AjJJpQD2n1lso6QDDiuBshfQAzLOEdJUAjJJpQD/DkEKj+Qk8icjNC2g");
	this.shape.setTransform(32,72.4495);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#514329").s().p("AkEgEQDNi2E8CcQiNCFiIAAQh7AAh5hrg");
	this.shape_1.setTransform(37.925,134.6172);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D1AD69").s().p("Ak/mQIEvkOQA0LNEcJVQk8ibjMC2QD1n2lso5g");
	this.shape_2.setTransform(32,67.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol27, new cjs.Rectangle(-1.5,-1.5,67,147.9), null);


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
	this.shape.graphics.f().s("#BA1118").ss(3,1,1).p("AhDgIQBGAIBBAuQgOhKhqgR");
	this.shape.setTransform(47.8,29.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(3,1,1).p("ABWG0QAUglAOg3QCUgzhdiVQBIgUAOg2QAMgwgQgcQBhgNBCAkQBAAkAiBTAGkARQAlguBEAXQA0ASAABDQABAxg8AIQALAaAIAgQAcCgiCBgQieBli/hzAEBgGQgeg1h4AEQgdgqgdgWQBdhUhriyQhriyjbBDQjaBDg0EDQhcFJHWEHQiQjuDShnQgwgrAihXQA5hcA6gEQAggDAhAZAi3GqQC7CmBSic");
	this.shape_1.setTransform(57.6972,51.1312);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DD1B2A").s().p("Ak/h7QA0kDDahDQDahDBsCyQBrCyhdBUQghgZghADQg6AEg5BcQgiBXAwArQjRBnCPDuQnVkHBclJgADTh7QgOhMhrgRQBrARAOBMQhBgwhGgIQBGAIBBAwIAAAAgADTh7IAAAAg");
	this.shape_2.setTransform(33.4592,46.8457);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AjDDxQiQjtDShmQgwgsAihYQA5hbA6gFQAggCAhAZQAdAVAdArQB4gFAeA1QAQAegMAwQgOA2hIAUQBdCTiUAzQgOA4gUAlQgnBLhAAAQhEAAhihWg");
	this.shape_3.setTransform(58.8575,69.5742);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol26, new cjs.Rectangle(-1.5,-1.5,118.4,105.3), null);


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
	this.shape.graphics.f().s("#999999").ss(3,1,1).p("AjDDxQiQjtDShmQgwgsAihYQA5hbA6gFQAggCAhAZQAdAVAdArQB4gFAeA1QAQAegMAwQgOA2hIAUQBdCTiUAzQgOA4gUAlQhRCbi8img");
	this.shape.setTransform(58.8575,69.5742);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#BA1118").ss(3,1,1).p("AhDgIQBGAIBBAuQgOhKhqgR");
	this.shape_1.setTransform(47.8,29.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#5B0B11").ss(3,1,1).p("AEjhMQBdhUhriyQhsiyjaBDQjaBDg0EDQhcFJHVEH");
	this.shape_2.setTransform(33.4592,46.8457);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(3,1,1).p("ABYjfQBAAkAiBTQALAaAIAgQAcCfiCBgQidBli/hzABYjfQAlgvBEAXQA0ATAABDQABAxg8AIAhKj3QBggNBCAl");
	this.shape_3.setTransform(90.8502,75.2416);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AjDDxQiQjtDShmQgwgsAihYQA5hbA6gFQAggCAhAZQAdAVAdArQB4gFAeA1QAQAegMAwQgOA2hIAUQBdCTiUAzQgOA4gUAlQgnBLhAAAQhEAAhihWg");
	this.shape_4.setTransform(58.8575,69.5742);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#DD1B2A").s().p("Ak/h7QA0kDDahDQDahDBsCyQBrCyhdBUQghgZghADQg6AEg5BcQgiBXAwArQjRBnCPDuQnVkHBclJgADTh7QgOhMhrgRQBrARAOBMQhBgwhGgIQBGAIBBAwIAAAAgADTh7IAAAAg");
	this.shape_5.setTransform(33.4592,46.8457);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol25, new cjs.Rectangle(-1.5,-1.5,118.4,105.3), null);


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
	this.shape.graphics.f().s("#5B0B11").ss(3,1,1).p("A/8pDQiVjoEdAnQCZCjXlgvQgGCUAXBkQFyFoH6gNQK/gTAtqNQAGhAgDhEQGRisF7CsQhVA2hAA+A/8pDQCEBQWmBPQDKFAE1B/QGBCdG+hQQFUg6CrjGQDkkIhAlvQD7g6DjBcQkGD6BJFuQAcB0ALBkQAzHhlZCoQp7DQsbALQsaAMqPkMQqQkNirl4QgIgWgIgWQgoiAAAhvQAAhzArhhQAhhIA5g+gEghWgG9QSMMcWogGQPCgeGQnAEgiBgDpQS2LQW5gFQOYgdHRly");
	this.shape.setTransform(217.7624,95.2112);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E01B2A").s().p("AzEJuQqPkMisl4IgPgsQgoiBgBhuQS3LPW4gFQOZgdHQlyQAzHhlYCoQp8DQsaAMIhCAAQrzAAp1kBgEggMgIFQAhhJA6g9QCDBPWmBPQDKFAE1CAQGBCcG+hQQFUg5CsjHQDjkHhAlvQD7g7DkBcQkGD7BIFtQmQHAvBAfIgVAAQ2cAAyEsWg");
	this.shape_1.setTransform(210.3375,102.4897);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFC423").s().p("EgiBAABQAAhyArhhQSMMcWogGQPCgeGQnBQAcBzALBmQnRFyuYAdIgWAAQ2sAAytrMgAAtEGQk1iAjKk/Q2mhPiEhQQiVjoEdAnQCZCjXlgvQgGCUAXBkQFyFnH6gNQK/gTAtqMQAGhAgDhEQGRisF7CsQhVA2hAA+Qjjhcj7A6QBAFvjkEHQirDHlUA6QiXAbiQAAQkZAAj/hog");
	this.shape_2.setTransform(217.7624,71.7145);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#5B0B11").ss(3,1,1).p("A1jClIrmAAIAACkMA7kAAAIGvjxIhehyIlRC/ItXAAIiVAAI96AAICPm7AzLClIiYAAA21kWIBSG7AQIlIIjEHtAKvClIhunt");
	this.shape_3.setTransform(218.225,188.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFC423").s().p("EghJAFJIAAikILmAAIhSm7IF5AAIiPG7Id6AAICVAAIiVAAIhuntIHHAAIjEHtINXAAIFRi/IBeByImvDxgAzLClIiYAAg");
	this.shape_4.setTransform(218.225,188.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(-1.5,-1.5,438.6,224.2), null);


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



(lib.deerleg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#593216").ss(3,1,1).p("ACZDOQgIkWgikVIjrgGQgIEagjEXACZDOQBEBYiKAuQiiA1hgh9QAEgfAEgfACZDOQiUBaisha");
	this.shape.setTransform(17.5501,35.564);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#571D0A").s().p("AivgMIAJg+QCrBZCUhZQBEBXiJAuQgxAQgqAAQhkAAhEhXg");
	this.shape_1.setTransform(17.5501,63.664);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#955425").s().p("AifECQAikWAIkbIDrAGQAiEVAIEWQhKAthQAAQhPAAhWgtg");
	this.shape_2.setTransform(16.825,30.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.deerleg, new cjs.Rectangle(-1.5,-1.5,38.1,74.2), null);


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


(lib.CATSUN = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFF900").s().p("AlbDtIAAofIKaAAQAdBLAABXQAAC6iFCEQiECFi7AAQiIAAhrhGg");
	this.shape.setTransform(37.075,36.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CATSUN, new cjs.Rectangle(2.3,6.3,69.60000000000001,61.400000000000006), null);


(lib.catshadow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AleBXQiSgkAAgzQAAgyCSgkQCRgkDNAAQDOAACSAkQCRAkAAAyQAAAziRAkQiSAkjOAAQjNAAiRgkg");
	this.shape.setTransform(49.7,12.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.catshadow, new cjs.Rectangle(0,0,99.4,24.6), null);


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


(lib.beard = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#BCA07B").ss(3,1,1).p("AHKlAQDEDFibDIQlvC6n2A6Qi+gmgHkG");
	this.shape.setTransform(85.2097,62.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#999999").ss(3,1,1).p("AKHpRQDlDFinBvQHEE6mKFdQhkBQiSAxQg+FflggyQhkgUhjhDQm5DrAFm2Qo3BaDDp3QhEhKAjhCQBJjGCFi1QGEoDPaHQg");
	this.shape_1.setTransform(95.0532,81.4408);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("ABrMoQhkgUhjhDQm5DrAFm2Qo3BaDDp3QhEhKAjhCQBJjGCFi1QGEoDPaHQQDlDFinBvQHEE6mKFdQhkBQiSAxQg2EzkVAAQgoAAgrgGgApkn/Ig1FWQAHEGC+AlQH2g5Fui6QCcjJjFjEIjrheg");
	this.shape_2.setTransform(95.0532,81.4408);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#999999").ss(3,1,1).p("ALKnOQDlDFjcCoQFHD5ljCcQASDdjGgDQjFgEhqBxQhqBwj4iTQj6DBhqkbQlGCRgKokQhEhKAkhBQBJjGCEi1QGFoDPaHQg");
	this.shape_3.setTransform(88.4326,68.3426);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AiOJYQj6DBhqkbQlGCRgKokQhEhKAkhBQBJjGCEi1QGFoDPaHQQDlDFjcCoQFHD5ljCcQASDdjGgDQjFgEhqBxQguAwhJAAQheAAiNhTgAoil8Ig1FWQAHEGC+AlQH2g5Fvi7QCbjIjEjEIjrheg");
	this.shape_4.setTransform(88.4326,68.3426);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#BCA07B").ss(3,1,1).p("AHKlAQDEDFibDIQlsC4n5A8Qi9gmgIkG");
	this.shape_5.setTransform(85.2097,62.3875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#999999").ss(3,1,1).p("ALaoPQDlDFinBvQB9Gyk7FEQiwC/kvARQp/ARktrSQhEhIAjhDQBJjFCFi1QGEoEPaHQg");
	this.shape_6.setTransform(86.7542,74.7796);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AsxAqQhEhIAjhDQBJjFCFi1QGEoEPaHQQDlDFinBvQB9Gyk7FEQiwC/kvARIgdABQppAAkmrCgAoUmzIgyFNQAHEFC+AmQH5g8Fri3QCcjJjEjFQh7gkhug6g");
	this.shape_7.setTransform(86.7542,74.7796);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#999999").ss(3,1,1).p("ALGoQQDlDFinBvQCfBvhRCJQBfCtizBLQA0Cei2AwQgeCwisgzQhNCdifhPQiXB/iuh+QjeBZhzixQinAXgWi0QiCghgNiFQhVhdAsiNQhEhIAjhDQBJjFCFi1QGEoEPaHQg");
	this.shape_8.setTransform(88.7855,74.8817);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("Ah/KuQjeBZhzixQinAXgWi0QiCghgNiFQhVhdAsiNQhEhIAjhDQBJjFCFi1QGEoEPaHQQDlDFinBvQCfBvhRCJQBfCtizBLQA0Cei2AwQgeCwisgzQhNCdifhPQhMBAhSAAQhQAAhXg/gAolm9Ig1FWQAHEFC+AmQH2g6Fui5QCcjJjFjFIjrhdg");
	this.shape_9.setTransform(88.7855,74.8817);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape}]},1).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,-1.5,193.1,165.9);


(lib.ant = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#593216").ss(3,1,1).p("ADYHvQh0hmiViUQjci6gRjhQgKjQDMhxQBQgggGB4QgBBDgjA3Qg8BdB3gQQAvgNARgfQAagqAiAgQAiAfhQBUQhRBUAQCIQAeCUA9hQIAohAQAxg9AMA0QAMAzgrBgQgQCEB8Bs");
	this.shape.setTransform(28.7244,49.4714);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#75421D").s().p("ADYHrQh0hmiViUQjci6gRjhQgKjQDMhxQBQgggGB4QgBBDgjA3Qg8BdB3gQQAvgNARgfQAagqAiAgQAiAfhQBUQhRBUAQCIQAeCUA9hQIAohAQAxg9AMA0QAMAzgrBgQgQCEB8BsQgHAogfAAQgOAAgTgIg");
	this.shape_1.setTransform(28.7244,49.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ant, new cjs.Rectangle(-1.5,-1.5,60.5,102), null);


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

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#82A82A").s().p("EhNBAdMMAAAg6XMCaCAAAMAAAA6Xg");
	this.shape.setTransform(492.95,186.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,985.9,434), null);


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

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AMmEJQgPgBgGgCQgGgBgDgEQgCgCgBgHQgDgPALgGQACgCALgBQAUAAAbgEQAHgBADgDIAEgGIACgHQAEgKAKgFQAJgEALADQAFADAKAIQAKAJABAGQABAGgEAMIAAAOQAAAIgEAEQgDACgHAAIgIABIgGADQgFADgOAAgEBF0ADuIgGgIQgDgDgQgFIgLgGQgPgIgLgIIgHgGQgKgLAEgKQgDgCgCgDQgBgDABgEQADgFAHgCQAEgCAIABQAKACAEABQAFABAEADQAFAEABALQAKABAOARIAJAKIAGAFIAEAHIAFAJQACAHgCAEQgBAFgGACIgEABQgEAAgEgFgEA/NADeQgDgDABgGQABgJANgKQADgCABgDQABgBgBgFQgEgMAFgGIAJgFQAQgFAJAAIAKAAQAKAAALgDIAKgCQAFAAAFACIAKAIQAEAFgEAIQgDAEgHACIgMAGIgLAHIgKAFQgZAPgOAHIgKAEQgGADgFABQgHgBgCgEgEhC9ACzQgJAAgEgEQgHgFADgGQADgIAOABIA0AAQAMAAADADQACADAAAEQAAAEgCADQgFADgLAAIgaABIgSACIgHgBgEhFnACrIgLgEIgJgFIgBgBIAAAAQgFABgDgDQgDgCAAgGQgBgKAEgCIAIgEQAGgBAEgFIAIgIQAFgGAFgBQAFgCAEADQAEACABAGQAAAFgHAHIgOAMIACABIANAFQAFACAKgDQAKgBAGACQADABACAEQACAEgBADQgCAGgMACQgKABgIAAQgMAAgIgDgEhCOACbQgPgEgMgLQgEgCgBgDQgCgDAAgGQgBgLAGgEQAGgDAFAFQAFAFgBAGQACABAHAGIAMAEQAHACACAEQACAEgCAEQgBAFgEACIgFAAIgGgBgAJJCCIgEgGQgEgHAAgEQgBgIAGgIIAKgMIAJgMQAHgKALgLQAAAAABAAQAAgBABAAQAAgBAAAAQAAgBABAAIAAgHQgBgHADgEQAFgGAIADQAFABAGAIIADACIACgDQADgDAEAAQAIAAADABQAKADgCALQgBAIgHAGIgGAGIgDADIgEAHQgJAOgIAEIgLAFQgHADgBAFIgCAHQgBAEgIAFQgHAGgFABIgGABQgEAAgEgDgEg3KAB4QgGgFADgIQACgDAFgCIAHgGIAEgHIAFgNQACgIADgDQADgFALgGQAZgJALgCQAMgBAFAGQACACACAIQACAKgCAGQgCAEgHADIgWAMQgMAHgHAGIgMAMQgJAHgMAAQgJgBgEgEgEBFIABzIgLgBIgKgEQgHgFgEgGIgFgHIgCgFIgFgGIgGgFIgEgGIgHgNQgCgGACgDIACgFIAEgEQAEgFACAAQAEgBAEACIAHAFIANAKQAJAFAEAFIAHAIIAHADQAHAEABAJIAAAEIAEAGQAFAEAAAHQAAAGgHADIgHABgEA/8ABjQgDgEADgGIAFgKIALgTIAIgRIAKgPQAIgKAHgDIAGgBIAagGQAGgBAFAAQAGABABAFQABACgBADIgCAGIgBAHQgBADgFAEIgGAGIgEAGIgKAHIgJAIIgIAJIgMALIgOALQgIAGgFACIgFAAQgGAAgDgFgEhFcABPQgFgCgBgEQgCgHAGgJQAEgFAFgCIAOgBQAGgCAHgOQAEgKAFgIQAJgMAIABQAEAAADADQADAEAAADQAAAEgFAHQgKANgEAKIgEAJIgJAGIgOAGQgHABgDACIgDAEIgEADIgEABIgDgBgEBCxgADQgGgBgDgBIgEgDQgHgHgBgFQgCgHAGgEQAEgDAJgCIATgFQALgFAHgBQABgDgBgHQgBgIACgCQADgFAHgBQAIgBAGAGIAGAFQAIAJAAAFQAAAGABABIAEADIALAJQAEAFABADQACAFgEAEQgEAEgFgBQgHgDgDABQgDAAgDABIgGADIgLABIgLADIgNABgEhDBgATIgGgDQgFgCgCgGQAAgHgCgCIgGgHIgEgEIgDgDIgHgFIgEgCIgNgJQgFgFgBgCQgCgFADgEIgIgJIgDgEIgFgEQgFgCABgHQACgGAGgBIABgBQAIAAAFADQADABADAGIAHAKQADAFAFADIAFAEQAEACACAHIACAEIAHADQAEABABADIABACQAPAHADARIACAEIADAEQADACAAAEQAAAFgDACQgDADgFAAQgDAAgEgCgEgyPgAVQgOgBgFgEQgGgGgDgJQgFgWAKgTQgHgKAFgKQADgEAFgCQAGgBAEACIAEAFIAFADIAKABQAEACADAEIAEAKQAFAKANAJIAMAKQAHAHgBAIQgBAJgKAFQgGADgNABIgHAAIgWgBgAM5gcIgJgQIgEgFIgDgCIgGgFQgKgKgJgMQgFgHgCgFIgDgIIgGgHQgHgGAAgHQAAgEACgDQACgDAEgBQAGgBAIAFIARAOIAPAPIAIAFIAGAIIAMAQQAIAIABAJIAAAMQgCANgHADIgFABQgGAAgFgHgEBBugB0QgBgCAAgJIAAgKQABgCAEgGIANgQIAJgIIAGgIIAIgJIAEgFQADgDAJgBQAGAAAFACQADACAHAJIAFAMIABAJQABAGgDAFQgCADgGACQgFACgEgBIgLgBIgFABQgEABgCAJQgDAHgEAEIgHAEIgKAGQgFADgFAAQgGAAgCgGgEg1KgCkQgOAAgOgCQgFgBgDgDQgFgEADgNIAEgQIACgHIAEgGIABgHIAEgFQAIgJAIgFQAFgEANgGIALgIQAIgDAFAAIAJABIAKgCIAKgBQAJAAADACQAFAEAAAJQgBAGgCACIgGAGQgFAGgEAIIgHAMQgFAIgDADIgJAGIgLAIQgHAHgEAFQgDAFgCACQgDADgGAAIgDgBg");
	this.shape.setTransform(486.7889,80);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F8F8F8").s().p("A7WfVIACgBQASgEAVAAQAYABAHgBIAQgFIAQgGIAGgCQASgGAYAAQAOgBAkABQAeACAUgCQAagDAVgKIAYgNQAPgHAMABQAHABAKAFIAQAHQAOAFASgBIAhgEQAVgDANAAQASABANAGQALAGANAOIABABIAQARIAEADInmABQgwAAgYgDgEgxsAfYIgiAAIgHAAIkOAAIg3gCQgaAAgQACImHAAQADgDADgFIAFgIIAFgIQAEgEAJgHQAPgJAKgCQAFgCALAAIBAAAQANAAAGgBQAIgCALgHIATgLQAHgDAEABQAFABAFAFIAWAUQAMAJAMADQANABANgEQAYgGASgRIARgRQAKgJAKgBIASgBQAIgBALgHQANgHAGgCQAHgCAPAAQANAAAGACQAKADALANIASAVQAPAMAaACIAWgBIAWgBQAagCAPAHQAHADAMAJQALAHAIADQALAFAZAAQAUABANgCIAmgIQAWgFAPACIAVAHIAVAIQAPAEAcAAQgBAIAGAGIADACgAkxe7QAIgEAJgBIAGAAIAEgBQAFAAADgDQAEgCAAgGQABgFgEgCQAcgOAcgCQAegDAaALIATAKIAUALQAOAFAYADQA/AGArgbIARgMQAKgGAIgDQAJgEALAAQAHgBANABQAXAAAGAKIAEAIIAEAIQAEAEANAAIAiABQAVAAALgEQAIgDAFgHQAFgGAAgIQAHABAKgBIARAAQAKAAAHAEQAIAEADAHIACAIIADAIQAFAIALACQAHABAPgBQAZgBAWAGQARAEAPAJQgDADgIAAIrmACQALgMAOgGgEAotAWEIADgBQASgEAUAAQAYABAIgBIAQgFIAQgGIAFgCQATgGAYAAQANgBAkABQAeACAUgCQAbgDAUgKIAZgNQAPgHALABQAHABAKAFIARAHQANAFATgBIAhgEQAVgDAMAAQASABAOAGQAKAGANAOIABABIARARIAEADInmABQgxAAgYgDgAcjWBIgigBIgHABIkOAAIg3gDQgaAAgQADImHAAQADgDADgFIAFgIIAFgIQAEgEAJgHQAPgKAKgCQAFgBALAAIBAAAQANAAAGgCQAIgBALgHIATgLQAHgDAEABQAFAAAFAGIAWATQAMAKAMACQANACANgEQAYgHASgRIARgQQAKgJAKgCIASgBQAIAAALgHQANgIAGgCQAHgCAPAAQANAAAGACQAKADALANIASAVQAPAMAaACIAWgBIAWgBQAagCAPAHQAHADAMAJQALAIAIADQALAFAZAAQAUAAANgBIAmgJQAWgFAPADIAVAGIAVAIQAPAFAcAAQgBAHAGAHIADACgEA44AVqQAIgEAJgBIAGAAIAEgBQAFAAADgDQAEgCAAgGQABgFgEgCQAcgOAcgCQAegDAaALIATAKIAUALQAOAFAYADQA/AGAsgbIARgMQAKgGAIgDQAJgEALAAQAHgBANABQAXAAAGAKIAEAIIAEAIQAEAEANAAIAiABQAVAAALgEQAIgDAFgHQAFgGAAgIQAHABAKgBIARAAQAKAAAHAEQAIAEADAHIACAIIADAIQAFAIALACQAHABAPgBQAZgBAWAGQARAEAPAJQgDADgIAAIrnACQALgMAOgGgEgroAKtIgigBIgHABIkOAAIg3gDQgXAAgPACIgEABImHAAQADgDADgFIAFgIIAFgIQAEgEAJgHQAPgKAKgCQAFgBALAAIBAAAQANAAAGgCQAIgBALgHIATgLQAHgDAEABQAFAAAFAGIAWATQAMAKAMACQANACANgEQAYgHASgRIARgQQAKgJAKgCIASgBQAGAAAIgEIAFgDQANgIAGgCQAHgCAPAAQANAAAGACQAKADALANIASAVQAPAMAaACIAWgBIAWgBQAagCAPAHQAHADAMAJQALAIAIADQALAFAZAAQAUAAANgBIAmgJQAWgFAPADIAVAGIAVAIQAPAFAbAAIABAAQgBAHAGAHIADACgAhjAaIACgBQASgEAVAAQAYABAHgBIAQgFIAPgGIAGgCQASgGAYAAQAOgBAkABQAeACAUgCQAagCAVgKIAYgNQAPgHAMABQAHABAKAFIAQAHQAOAFASgBIAhgEQAVgDANAAQASABANAGQALAGANANIABABIAQARIAEADInlABQgwAAgYgDgAdRAAQAIgDAJgBIAGAAIADgBQAFAAADgDQAEgCABgGQAAgFgDgCQAcgOAbgCQAfgDAZALIAUAKIATALQAPAFAYADQA/AFArgaIARgMQALgGAHgDQAJgEAMAAQAGgBAOABQAWAAAHAKIADAIIAEAIQAEAEANAAIAiABQAWAAAKgEQAIgDAFgHQAGgGAAgIQAGABALgBIARAAQAJAAAHAEQAJAEADAHIACAIIACAIQAFAIALACQAIABAOgBQAZgBAXAFQARAEAPAJQgDADgIAAIroACQALgMAPgGgEggHgDPQAIgDAJgBIAGgBIADAAQAFgBADgDQAEgCABgFQAAgGgDgCQAcgNAbgDQAfgDAZALIAUAKIATALQAPAGAYADQA/AFArgbIARgLQALgHAHgDQAJgDAMAAQAGgBAOAAQAWAAAHAKIADAJIAEAHQAEAEANABIAiAAQAWABAKgFQAIgDAFgGQAGgHAAgIQAGABALAAIARgBQAJABAHADQAJAEADAIIACAIIACAHQAFAJALACQAIABAOgBQAZgCAXAGQARAFAPAJQgDADgIAAIroABQALgMAPgGgEgoqgNlIACgBQASgEAVAAQAYABAHgBIAQgFIAQgGIAGgCQASgGAYAAQAOgBAkABQAeACAUgCQAagDAVgKIAYgNQAPgHAMABQAHABAKAFIAQAHQAOAFASgBIAhgEQAVgDANAAQASABANAGQALAGANAOIABABIAQARIAEADInmABQgwAAgYgDgEg3xgNiIgiAAIgHAAIkOAAIg3gCQgaAAgQACImHAAQADgDADgFIAFgIIAFgIQAEgEAJgHQAPgJAKgCQAFgCALAAIBAAAQANAAAGgBQAIgCALgHIATgLQAHgDAEABQAFABAFAFIAWAUQAMAJAMADQANABANgEQAYgGASgRIARgRQAKgJAKgBIASgBQAIgBALgHQANgHAGgCQAHgCAPAAQANAAAGACQAKADALANIASAVQAPAMAaACIAWgBIAWgBQAagCAPAHQAHADAMAJQALAHAIADQALAFAZAAQAUABANgCIAmgIQAWgFAPACIAVAHIAVAIQAPAEAcAAQgBAIAGAGIADACgAWtxgIACgBQASgDAVAAQAYABAHgCIARgFIAPgGIAGgCQASgFAZgBQANgBAkACQAeABAUgCQAbgDAUgKIAZgNQAOgGAMABQAHAAAKAFIAQAIQAOAEATAAIAggEQAVgEANABQASAAAOAHQAKAFANAOIABABIARARIAEAEInnABQgwAAgYgEgARixiIgjAAIgGAAIkOAAIg4gCQgZAAgRACImHAAQAEgDADgFIAEgIIAGgIQADgEAKgHQAOgJALgCQAFgCALAAIBAAAQANAAAGgBQAIgCALgHIATgLQAHgDAEABQAEABAGAFIAVAUQANAJAMADQAMABANgEQAZgGARgRIASgRQAKgJAKgBIASgBQAHgBAMgHIASgJQAIgCAPAAQAMAAAHACQAJADALANIATAVQAPAMAaACIAWgBIAWgBQAZgCAQAHQAGADANAJQALAHAHADQAMAFAZAAQAUABANgCIAlgIQAXgFAPACIAVAHIAVAIQAPAEAcAAQgBAIAGAGIACACgEA1IgR4QAIgEAKgBIAFAAIAEgBQAFAAADgDQAEgCAAgGQABgFgEgCQAcgNAcgDQAfgDAZALIAUAKIATALQAPAFAXADQA/AGAsgbIARgMQAKgGAIgDQAJgEALAAQAHgBANABQAXAAAGAKIAEAIQACAFACADQAEAEANAAIAiABQAVAAALgEQAIgDAFgHQAGgGAAgIQAGABALgBIARAAQAJAAAHAEQAIAEAEAHIACAIIACAIQAFAIALACQAHABAPgBQAZgBAXAGQAQAEAQAJQgEADgHAAIroACQALgMAOgGgEgnSgXyIACAAQANgDAPAAQARABAFgBIAMgEIALgEIAEgBQANgEASgBQAJgBAaACQAWABAOgCQATgCAPgHIARgJQALgFAIABQAFAAAHAEIAMAFQAKADANAAIAYgDQAPgDAJABQANAAAKAFQAHAEAJAKIABABIAMAMIADACIldABQgiAAgSgDgEgq/gXzIgYAAIjGAAIgogCQgSAAgMACIkYAAIAEgGIAEgFIADgGIAKgIQAKgHAIgBIALgBIAuAAIAOgBQAFgCAIgFIAOgHQAFgDADABQADAAAEAEQALALAEADQAJAHAJACQAJABAJgDQASgEAMgMIANgMQAHgHAHgBIANgBQAFAAAJgFIANgHQAFgBALAAQAJAAAFABQAGACAIAKIAOAPQAKAIATACIAQgBIAPgBQATgBALAFIANAIIAOAIQAIADASAAQAOABAJgBIAbgGQARgEAKACIAPAFIAPAFQALAEAUAAQgBAFAFAFIABABgEA3OgYcIACAAQANgDAPAAQARABAFgBIAMgEIALgEIAEgBQANgEASgBQAJgBAaACQAWABAOgCQATgCAPgHIARgJQALgFAIABQAFAAAHAEIAMAFQAKADANAAIAYgDQAPgDAJABQANAAAKAFQAHAEAJAKIABABIAMAMIADACIldABQgiAAgSgDgEAg8gYdIgZAAIjGAAIgogCQgSAAgMACIkYAAIAFgGIADgFIAEgGIAKgIQAKgHAHgBIAMgBIAuAAIANgBQAGgCAIgFIANgHQAFgDAEABQACAAAEAEQALALAFADQAJAHAIACQAJABAKgDQARgEANgMIAMgMQAHgHAIgBIAMgBQAGAAAIgFIANgHQAGgBAKAAQAJAAAFABQAHACAIAKIANAPQALAIASACIAQgBIAQgBQASgBALAFIAOAIIANAIQAIADASAAQAPABAJgBIAbgGQAQgEALACIAPAFIAPAFQAKAEAUAAQAAAFAEAFIACABgAwo8ZIABAAQAHgBAJAAIANgBIAHgCIAGgCIACgBQAIgCAKAAQAFgBAPABIAVAAQALgCAJgEIAKgFQAGgDAFABIAGACIAHADQAGACAIgBIANgBQAJgCAFABQAIAAAFACQAEADAGAGIAAAAIAHAHIACABIjJABQgUAAgKgCgAh99sIABAAQAHgCAJAAIANAAIAHgCIAGgDIACAAQAIgDAKAAQAFgBAPABIAVAAQALgBAJgEIAJgGQAGgDAFABIAGACIAHADQAGACAIAAIANgCQAJgBAFAAQAIAAAFADQAEACAGAGIAAABIAHAHIACABIjIAAQgUAAgKgBgA/M+gIABAAQAHgCAJAAIANAAIAHgCIAGgDIACAAQAIgDAKAAQAFgBAPABIAVAAQALgBAJgEIAKgGQAGgDAFABIAGACIAHADQAGACAIAAIANgCQAJgBAFAAQAIAAAFADQAEACAGAGIAAABIAHAHIACABIjJAAQgUAAgKgBgEghVgehIgOAAIhyAAIgXgBIgRABIiiAAIADgDIACgDIACgEIAGgEQAFgEAFgBIAGgBIAbAAIAIAAIAHgEIAIgEQADgCACABIAEACIAJAIQAFAEAFABQAFABAFgCQALgCAHgHIAHgHQAEgEAEgBIAIAAQADAAAFgDIAHgEIAJgBIAIABQAEABAFAGIAIAIQAGAFAKABIAJgBIAJAAQALgBAGADIAIAFIAIAEQAFACAKAAIAOAAIAPgDQAKgCAGABIAIACIAJAEQAGACAMAAQgBACADADIABABgEg9ggfBIABAAQAIgBAIAAIANgBIAHgCIAHgCIACgBQAHgCALAAQAFgBAPABIAUAAQAMgCAIgEIAKgFQAGgDAFABIAHACIAHADQAGACAHgBIAOgBQAIgCAGABQAHAAAGACQAEADAFAGIABAAIAGAHIACABIjJABQgUAAgKgCg");
	this.shape_1.setTransform(466.325,307.2625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EBEBEB").s().p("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gKAHgDAEIgGAIIgEAIQgDAFgEADIgaAAQACgFAGgFIADgDQAAAAABAAQAAgBAAAAQABAAAAgBQAAAAAAAAIAAgBIABgHQABgFAJgFIAYgRQAPgMAKgCQAJgCAPgBIA/AAQAMAAAGgBQAEgBAMgIQAIgFAKgEQANgGAIADQAIACAJAIIAMALQAMALAHACQAVAJAbgSQAHgFAMgMIAUgQQAJgIAHAAQAEgBALABQAIgBAMgGIACgBIASgIQANgEASAAQAaACANAKQAFAEAMAPQAKANAIAEQAKAFAWgBIAtgBQAUgBALAFQAIACAPAKQAPAMAJACQAIACAQABQAXAAAOgBIAagGIAagFQAOgDAMADQAGABAJAEIAQAGQAVAHAVAAIAHAAQAIAAAFACQAEACACAGQACAFgCADIACABQADABAEABIAJAAQANABADAIQABADgBACgEgsNAKxIAGgBIAjABgEgx9AKxIAEgBQAQgCAWAAIA4ADgAHKAdIgRgRIgBgBQgNgNgKgGQgOgGgSgBQgMAAgVAEIghADQgTABgNgEIgRgIQgKgFgHgBQgLAAgPAGIgZANQgUAJgbADQgUACgegBQgkgCgNABQgYAAgTAGIgFACIgPAGIgQAFQgIABgYAAQgUgBgSAEIgvAAIACgCQADgEAJgDIAZgIQAVgFAXABQAWAAAFgBQAHgCAWgGQAZgJAhgBQAUgCAoACQAhACAQgFQAVgEAbgPIARgIQAKgEAIABQAGABAIADIAOAGQAUAJAggCIA2gGQASgBAMAEQAMAEASAQIAXAWIAHAJIAHAIgAcnAYQABgJAIgIIADgDIAQgKIAdgSIALgHIARgKQAYgLAagDQAlgDAgAPIAVAKQANAIAIACQATAIAXgBQASAAAZgFQAVgEAJgGQAGgCALgJQAKgIAFgDQAOgHAUgCQANgBAXACQASACAIAEQAFAEAEAGQAEAFgBAHIA0AAQAMAAAEgDQACgDACgFIADgJQAEgHARgBIAZAAQANABALAFQAMAEAIAKQAIALAAAMQAtgFAsAPQAQAFAHAGIABABQAEAFACAFQABAFgBAFgAewgjQgcADgcANQAEACgBAGQAAAFgEACQgDADgFABIgEAAIgGAAQgJABgIADQgOAGgLAMILngCQAIAAADgCQgPgKgRgEQgWgFgZABQgPABgHgBQgLgBgFgJIgDgHIgCgJQgDgHgIgEQgHgDgKgBIgRAAQgKABgHgBQAAAIgFAHQgFAGgIADQgLAFgVgBIgigBQgNAAgEgEIgEgIIgEgIQgGgKgXAAQgNgBgHABQgLABgJADQgIADgKAGIgRAMQgsAag/gGQgYgCgOgFIgUgLIgTgKQgUgJgXAAIgNABgEggxgC2QABgJAIgJIADgDIAQgLIAdgRIALgHIARgKQAYgMAagCQAlgEAgAPIAVALQANAHAIADQATAHAXAAQASgBAZgFQAVgEAJgFQAGgDALgIQAKgJAFgCQAOgIAUgBQANgCAXADQASABAIAFQAFAEAEAFQAEAGgBAGIA0ABQAMAAAEgEQACgCACgGIADgIQAEgHARgBIAZAAQANABALAEQAMAEAIAKQAIALAAAMQAtgEAsAPQAQAFAHAGIABABQAEAFACAFQABAFgBAGgA+ojyQgcACgcAOQAEACgBAFQAAAFgEACQgDAEgFAAIgEABIgGAAQgJABgIADQgOAGgLAMILngBQAIAAADgDQgPgJgRgFQgWgFgZABQgPABgHgBQgLgCgFgIIgDgIIgCgIQgDgHgIgEQgHgEgKgBIgRABQgKAAgHgBQAAAJgFAGQgFAHgIADQgLAEgVgBIgiAAQgNAAgEgEIgEgIIgEgIQgGgLgXABQgNgBgHABQgLAAgJADQgIAEgKAGIgRAMQgsAbg/gGQgYgDgOgGIgUgKIgTgKQgUgJgXAAIgNABgEg2JgNeIgCgBQgGgHAAgIQgcABgPgFIgUgIIgVgHQgPgCgXAFIglAIQgNACgUAAQgagBgLgEQgHgDgMgIQgMgJgGgDQgQgHgZACIgWABIgWABQgagCgPgMIgTgVQgLgNgKgDQgGgCgNAAQgPAAgHACQgGACgMAIQgMAGgHABIgSABQgKABgKAKIgSAQQgRARgZAGQgNAEgMgBQgMgDgNgJIgVgTQgGgGgEgBQgEgBgIADIgSAMQgLAGgIACQgGABgNABIhAAAQgLgBgFACQgLACgOAJQgKAIgDADIgGAIIgEAIQgDAGgEACIgaAAQACgFAGgEIADgDQAAAAABgBQAAAAAAgBQABAAAAAAQAAgBAAAAIAAgBIABgGQABgGAJgFIAYgRQAPgLAKgDQAJgCAPAAIA/AAQAMAAAGgCQAEgBAMgHQAIgGAKgEQANgFAIACQAIACAJAIIAMALQAMALAHACQAVAKAbgTQAHgEAMgNIAUgQQAJgHAHgBQAEgBALABQAIAAAMgGQAQgJAEgBQANgEASAAQAaACANALQAFAEAMAPQAKAMAIAFQAKAFAWgBIAtgBQAUgBALAEQAIACAPALQAPALAJACQAIADAQAAQAXAAAOgBIAagFIAagGQAOgCAMACQAGABAJAFIAQAFQAVAIAVgBQAOAAAGACQAEADACAFQACAFgCADIACABQADACAEAAIAJABQANAAADAJIAAAEgEg4WgNeIAGAAIAjAAgEg+GgNeQARgCAZAAIA4ACgA/8tiIgRgRIgBgBQgNgOgKgGQgOgGgSAAQgMgBgVADIghAEQgTABgNgFIgRgHQgKgFgHAAQgLgCgPAHIgZANQgUAKgbADQgUACgegCQgkgBgNABQgYABgTAFIgFACIgQAGIgQAFQgIABgYgBQgUABgSADIgvAAIACgCQADgEAJgDIAZgIQAVgEAXgBQAWAAAFgBQAHAAAWgJQAagHAhgDQAUgBAoACQAhACAQgEQAVgFAbgOIARgIQAKgFAIABQAGABAIADIAOAHQAUAHAggCIA2gEQASgCAMAEQAMAEASAQIAXAXIAHAJIAHAIgAfbxcIgQgRIgCgBQgNgOgKgGQgNgGgTgBQgMgBgVAEIghAEQgSAAgOgEIgRgIQgKgFgHAAQgLgBgPAGIgZAOQgUAKgbACQgUACgegBQgkgBgNAAQgYABgTAGIgFABIgQAHIgQAEQgIACgYgBQgUAAgSAEIgvAAIACgCQAEgEAIgDIAZgIQAVgFAXAAQAWAAAFgBQAHgBAWgIQAagIAhgCQAUgBAoABQAhACAQgEQAVgEAbgOIARgJQAKgEAIABQAGAAAIADIAOAHQAUAIAggCIA2gFQASgBAMADQAMAEASAQIAXAYIAIAJIAGAIgATKxdIgDgDQgGgGABgHQgcgBgPgEIgVgIIgVgGQgOgDgXAFIgmAIQgNACgUgBQgZAAgLgEQgHgEgMgHQgMgJgHgDQgPgHgaACIgWABIgWABQgagCgOgMIgTgVQgLgNgKgDQgGgCgNAAQgPAAgHACIgTAJQgLAIgIAAIgSABQgKACgKAIIgRARQgSARgYAHQgNAEgNgCQgMgCgMgKIgWgUQgFgFgEAAQgFgBgHACIgTALQgLAIgIABQgGABgNAAIhAAAQgKAAgGACQgKACgOAKQgKAGgEAEIgFAJIgFAIQgDAEgDAEIgbAAQADgGAFgEIADgDQABAAAAgBQABAAAAAAQAAgBAAAAQAAgBAAAAIAAAAIACgHQAAgGAJgFIAZgRQAPgKAKgDQAJgDAPAAIA/AAQAMAAAGgCQAEgBALgIQAIgEALgFQANgFAIACQAHACAKAJIALAKQAMALAHADQAWAIAagRQAIgGAMgLIATgRQAJgHAHgBQAFAAAKAAQAJAAAMgHIAUgJQANgEASABQAZABAOAKQAFAFAMAOQAJAOAJADQAKAFAVAAIAtgBQAUgBALAEQAIADAQAKQAPALAJADQAHACAQAAQAXABAOgCQAMgBAPgFIAZgFQAPgCALACIAQAFIAQAHQAVAHAVAAQANgBAGACQAFADACAFQACAFgDAEIADABQACABAEAAIAKAAQANABACAIIABAGgAQ9xdIAGgBIAiABgALNxdQAQgDAaAAIA3ADgEA0egRgQABgJAJgJIACgCQAGgFAKgGIAdgSIAMgHIARgKQAYgLAagDQAkgDAhAPIAVALQANAHAIACQASAIAYAAQARgBAZgFQAWgDAJgHQAGgCAKgJQAKgIAGgDQAOgHAUgCQANgBAWADQATABAHAEQAGAEAEAGQAEAGgCAGIA0ABQANAAAEgEQACgDABgFIADgIQAFgIAQAAIAaAAQANAAALAEQAMAFAHAKQAJAKgBANQAtgFAtAPQAQAFAHAHIABABQAEAFABAFQACAGgBAEgEA2ngScQgbADgcANQAEACgBAFQgBAGgEACQgDADgFABIgDAAIgGABQgJABgIADQgPAGgLAMILogCQAIAAADgCQgPgJgRgFQgXgGgZACQgOABgHgBQgMgCgFgIIgCgIIgCgIQgDgIgIgEQgHgDgKgBIgRAAQgLABgGgBQAAAIgFAHQgGAGgHADQgLAFgVgBIgjgBQgMAAgEgEQgDgDgBgEIgEgJQgHgKgWAAQgOAAgGABQgMgBgIAEQgIADgLAGIgRAMQgrAbg/gFQgYgDgPgGIgTgLIgUgKQgTgJgYAAIgNABgEghBgXuIgLgMIgBgBQgKgKgHgEQgKgFgNAAQgJgBgPADIgXADQgNABgKgEIgMgFQgHgDgFgBQgJgBgKAFIgSAJQgOAHgUACQgOACgVgBQgagBgJAAQgSABgNAEIgEABIgLAEIgMAEQgGABgRAAQgOgBgNADIgiAAIACgBQACgDAGgDIASgFQAPgEAQAAIAUAAIAVgGQASgHAYgBIArABQAXAAAMgCQAPgDAUgLIAMgFQAHgEAGABQAEABAGACIAJAEQAPAGAXgBIAngEQAMgBAJADQAIADANALIARARIAGAGIAEAGgEgpzgXvIgCgBQgEgFAAgFQgUAAgKgEIgPgFIgPgFQgLgBgQADIgbAGQgJABgPgBQgSABgIgEIgNgIIgOgIQgLgFgSACIgQAAIgQABQgSgBgLgJIgNgPQgIgKgHgBQgFgCgJAAQgKAAgGACIgNAGQgIAFgGAAIgMABQgIABgHAHIgMAMQgNAMgRAEQgKADgJgBQgIgBgJgIQgFgCgLgLQgEgEgCgBQgEgBgFADIgNAHQgIAGgGABIgNABIguAAIgMABQgHABgKAHIgKAIIgEAGIgDAFIgFAGIgTAAQACgDAEgEIACgCIACgCIABgFQAAgEAGgEIASgMQALgIAHgBQAGgCALAAIAtAAQAJgBAEgBQADAAAIgGIANgHQAKgEAFACQAGACAHAGIAIAHQAIAIAFACQAQAHATgNQAFgEAJgJIAOgMQAGgFAFAAIALAAQAGgBAJgEIAOgHQAKgCAMgBQASACAKAHQAEADAIALQAHAJAGADQAHAEAQgBIAggBQAOAAAIACQAGADALAHQALAIAGACQAGACALAAQARAAAKgBIATgEIASgEQALgCAHACIAMAEIALAEQAPAFAPAAQAKAAAEABQADACACAEQABAEgCACIACABIAFABIAHAAQAJAAACAHIAAADgEgvggXvQAMgCASABIAoABgEA9fgYYIgLgMIgBgBQgKgKgHgEQgKgFgNAAQgJgBgPADIgXADQgNAAgKgDIgMgFQgHgDgFgBQgJgBgKAFIgSAJQgOAIgUACQgOABgVgBQgagBgJABQgSAAgNAEIgEABIgLAFIgMADQgGABgRgBQgOABgNACIgiAAIACgCQACgCAGgCIASgGQAPgEAQABIAUgBIAVgHQASgFAYgCIArAAQAXABAMgCQAPgDAUgKIAMgGQAHgDAGAAQAEAAAGADIAJAEQAPAGAXgBIAngEQAMgBAJADQAIADANALIARARIAGAGIAEAGgEAiHgYZIgBgBQgFgFABgFQgUAAgLgDIgPgGIgPgFQgKgBgRADIgbAGQgJABgOAAQgSAAgIgEIgOgIIgNgIQgLgFgTABIgPABIgQABQgTgCgKgIIgOgPQgIgKgGgCQgFgBgJAAQgLAAgFABIgNAHQgJAFgFAAIgNACQgHAAgHAHIgNAMQgMAMgSAFQgJACgJgBQgJgCgJgGQgEgDgLgMQgEgDgDAAQgDgBgFACIgOAIQgIAEgFACIgOABIguAAIgLABQgIACgKAGIgKAIIgDAGIgEAGIgEAFIgTAAQABgDAEgDIADgDIABgCIABgFQAAgEAHgEIASgMQAKgIAHgCQAHgCALAAIAtAAQAJABAEgCQACgBAJgFIANgGQAJgFAGACQAFACAHAFIAIAIQAJAIAFACQAPAGATgNQAGgDAIgJIAOgLQAHgGAFAAIAKAAQAHgBAIgEIAOgHQAKgDANAAQASACAKAHQAEAEAIAKQAHAJAGADQAHAEAPAAIAggBQAPgBAIADQAFACAMAHQAKAIAHACQAFABAMAAQAQABAKgBIATgEIASgEQALgBAIABIALAEIALAEQAQAFAPAAQAJAAAFACQADABACAEQABADgCADIACABIAEABIAHAAQAJABACAGIABADgAcb4ZQAMgBASgBIAoACgAtA8VIgGgGIgBgBQgFgGgEgCQgGgDgHAAQgGAAgIABIgOACQgHAAgGgCIgHgDIgHgCQgFgBgGADIgKAGQgIAEgMABIgUAAQgPgBgFABQgLAAgHADIgCAAIgHACIgHACIgNABQgIAAgIABIgBAAIgSAAIABgBIAFgDIAKgCQAJgCAJgBIAMAAIAMgEQAKgDAOgBIAZABQANAAAHgCQAIgCAMgFIAHgEIAHgBIAGABIAGADQAIADANAAIAXgCQAHgBAFACQAFABAHAHIAKAKIADADIACADgABq9oIgGgHIgBgBQgFgFgEgDQgGgCgHgBQgGAAgIABIgOACQgHAAgGgCIgHgCIgHgCQgFgBgGADIgKAFQgHAEgMABIgUAAQgPAAgFAAQgLABgHACIgCAAIgHADIgHACIgNAAQgIABgIABIgBAAIgSAAIABgBIAFgDIAKgDQAJgCAJAAIAMgBIAMgDQAKgEAOgBIAZABQANABAHgCQAIgCALgGIAHgDIAHgCIAGACIAGACQAIADANAAIAXgCQAHAAAFABQAFACAHAGIAKAKIADAEIACADgA7k+cIgGgHIgBAAQgFgHgEgCQgGgDgHAAQgGAAgIABIgOACQgHABgGgDIgHgDIgHgBQgFgBgGACIgKAGQgIAEgMABIgUAAQgPgBgFABQgLAAgHADIgCABIgHACIgHACIgNAAQgIABgIABIgBAAIgSAAIABgBIAFgDIAKgDQAJgCAJAAIAMgBIAMgDQAKgDAOgCIAZABQANAAAHgBQAIgCAMgGIAHgEIAHgBIAGACIAGACQAIAEANgBIAXgCQAHAAAFABQAFABAHAIIAKAJIADADIACAEgEggogedIgBgBQgCgDAAgCQgLAAgHgCIgIgEIgJgCQgGgBgJACIgQADIgOAAQgKAAgEgCIgIgDIgIgGQgGgCgLABIgJAAIgJABQgLgBgGgGIgIgIQgEgGgEgBIgIgBIgJABIgIAEQgFADgDAAIgHAAQgEABgFAEIgHAHQgHAHgKADQgFABgGAAQgFgBgFgFIgJgIIgDgCQgCAAgDABIgIAFIgIADIgIAAIgaAAIgHABQgEABgGAEIgGAEIgCAEIgCADIgCADIgLAAIADgDIABgBIABgCIABgDQAAgCAEgCIAKgIQAGgEAEgBIAKgBIAaAAIAIgBIAGgDIAHgFQAGgCADABQADABAEAEIAFAEQAFAFADABQAJADAKgHIAJgHIAIgHQADgDADAAIAGAAQAEAAAFgDIAIgEQAGgBAHAAQAKAAAGAFIAHAHQAEAGAEACQAEABAJABIASgBQAIgBAFACQADABAHAFQAGAEAEABIAJABIAQAAIALgDIAKgBQAGgBAFABIAGABIAHADQAJADAIAAIAIABIADADQAAABAAAAQAAAAAAABQAAAAAAABQAAAAAAABIABAAIACABIAEAAQAGgBABAEIAAACgEgj6gedIARgBIAXABgEg53ge8IgHgIIAAAAQgGgGgEgDQgFgCgIAAQgFgBgJACIgNABQgIABgGgCIgHgDIgGgCQgFgBgGADIgKAFQgJAEgLACIgVAAQgPgBgFABQgKAAgIACIgCABIgGACIgHADIgNAAQgJAAgHACIgBAAIgSAAIABgBIAEgEIALgDQAIgBAKAAIALgBIAMgEQALgDANgBIAZABQAOAAAGgBQAJgDALgFIAHgEIAIgCIAGADIAFACQAJADANgBIAWgBQAHgBAFABQAFACAIAHIAJAJIAEAEIACAEg");
	this.shape_2.setTransform(465.97,306.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.instance = new lib.pole();
	this.instance.setTransform(350.9,97.15,0.2946,0.2946,0,0,180,13.9,70.1);

	this.instance_1 = new lib.house();
	this.instance_1.setTransform(787.6,88.85,1,1,0,0,0,20.9,18.8);

	this.instance_2 = new lib.pole();
	this.instance_2.setTransform(823.65,89.6,0.2946,0.2946,0,0,180,13.9,70.1);

	this.instance_3 = new lib.tree();
	this.instance_3.setTransform(51.15,86.75,0.4459,0.4459,0,0,0,32.5,39.9);

	this.instance_4 = new lib.tree();
	this.instance_4.setTransform(154.5,78,0.6923,0.6923,0,0,0,32.5,39.9);

	this.instance_5 = new lib.tree();
	this.instance_5.setTransform(913.1,89.45,0.6923,0.6923,0,0,0,32.5,39.9);

	this.instance_6 = new lib.tree();
	this.instance_6.setTransform(560.15,89.7,0.6923,0.6923,0,0,0,32.5,39.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_3
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("EhJlAlWMAAAhHUIJ5h9QNoijLbCGQRJDZIgiJQGRh2GvAFQEDgEDABNQDABNELA/QELBADLgdQHcg/EMC5QDOBqGOjLQG1jeLsDqQC8A8BogvQCwhQB/gMICGgMQAjgCAhgGMAAABHVg");
	this.shape_3.setTransform(471,317.3387);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,49.4,942,506.9), null);


(lib.sun = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CATSUN();
	this.instance.setTransform(334.85,39.4,1,1,0,0,180,40.1,36.2);
	this.instance.shadow = new cjs.Shadow("rgba(255,255,0,1)",0,0,10);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(230,253,0,0.2)").s().p("EhIvAEQMCHOgMNIAAAjMiDaAVLQgIAFgIAAQhbAAiJpmgEBBBAMEIAAw4IBJAAID6Q4gAFNGCMA5SgM2IAAA8Mg17ARqIgeACQjpAAAwlygAfXJwIfIukIy6QjgEA0yALaILMwOIjnQOgEBIsAAkImAmtIGECPIAAEegEAhegN1ITEAAIJ5D4IAABUg");
	this.shape.setTransform(-79.6,89.213);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sun, new cjs.Rectangle(-545.2,-1.5,932.3000000000001,179.4), null);


(lib.sled2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.part6 = new lib.tail();
	this.part6.name = "part6";
	this.part6.setTransform(468.6,81.35,1.3615,1.3615,-29.9994,0,0,15.2,17);

	this.part0 = new lib.rainbody();
	this.part0.name = "part0";
	this.part0.setTransform(557.8,91.1,1.3615,1.3615,0,0,0,57.7,38.9);

	this.part3 = new lib.lead();
	this.part3.name = "part3";
	this.part3.setTransform(508.75,40.15,1,1,0,0,0,93,31);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.part3},{t:this.part0},{t:this.part6}]}).wait(1));

	// MergedLayer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#5B0B11").ss(3,1,1).p("A/8pDQizhqCZhIQMrLjNflTQB7gwB0BbQFQEJHUgMQK/gTAtqNQAGhAgDhEQGRisF7CsQhVA2hAA+A/8pDQN/LGNKllQCpC1EcByQEcBzG+hQQFUg6CrjGQDkkIhAlvQD7g6DjBcQkGD6BJFuQAcB0ALBkQAzHhlZCoQp7DQsbALQsaAMqPkMQqQkNirl4QgIgWgIgWQgoiAAAhvQAAhzArhhQAhhIA5g+gEghWgG9QSMMcWogGQPCgeGQnAEgiBgDpQS2LQW5gFQOYgdHRly");
	this.shape.setTransform(217.8124,95.2112);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E01B2A").s().p("AzEJuQqPkMisl4IgPgsQgoiBgBhuQS3LPW4gFQOZgdHQlyQAzHhlYCoQp8DQsaAMIhCAAQrzAAp1kBgEggMgIFQAhhJA6g9QN/LFNJllQCpC1EcBzQEcByG+hQQFUg5CsjHQDjkHhAlvQD7g7DkBcQkGD7BIFtQmQHAvBAfIgVAAQ2cAAyEsWg");
	this.shape_1.setTransform(210.3875,102.4897);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFC423").s().p("EgiBAABQAAhyArhhQSMMcWogGQPCgeGQnBQAcBzALBmQnRFyuYAdIgWAAQ2sAAytrMgACSEwQkchzipi1QtKFmt/rGQizhqCZhIQMrLiNflSQB7gwB0BbQFQEIHUgMQK/gTAtqMQAGhAgDhEQGRisF7CsQhVA2hAA+Qjjhcj7A6QBAFvjkEHQirDHlUA6Qi3AhicAAQjgAAinhEg");
	this.shape_2.setTransform(217.8124,71.7145);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#5B0B11").ss(3,1,1).p("A1jCuIrmAAIAACkMA7kAAAIGvjyIhehyIlRDAItXAAIiVAAI96AAICPm8AzLCuIiYAAA29lRIBaH/AQIlAIjEHuAKvCuIhunu");
	this.shape_3.setTransform(218.275,187.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFC423").s().p("EghJAFSIAAikILmAAIhan/IGBBDIiPG8Id6AAIhunuIHHAAIjEHuIiVAAICVAAINXAAIFRjAIBeByImvDygAzLCuIiYAAg");
	this.shape_4.setTransform(218.275,187.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sled2, new cjs.Rectangle(-1.4,-1.5,649,224.2), null);


(lib.sled = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.part6 = new lib.tail();
	this.part6.name = "part6";
	this.part6.setTransform(468.6,81.35,1.3615,1.3615,-29.9994,0,0,15.2,17);

	this.part0 = new lib.rainbody();
	this.part0.name = "part0";
	this.part0.setTransform(557.8,91.1,1.3615,1.3615,0,0,0,57.7,38.9);

	this.part3 = new lib.lead();
	this.part3.name = "part3";
	this.part3.setTransform(508.75,40.15,1,1,0,0,0,93,31);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.part3},{t:this.part0},{t:this.part6}]}).wait(1));

	// MergedLayer_1
	this.instance = new lib.Symbol1();
	this.instance.setTransform(217.85,110.6,1,1,0,0,0,217.8,110.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sled, new cjs.Rectangle(-1.4,-1.5,649,224.2), null);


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

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,49.4,1884,506.9), null);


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


(lib.sack = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.num = new cjs.Text("100", "100px 'Arial'");
	this.num.name = "num";
	this.num.textAlign = "center";
	this.num.lineHeight = 114;
	this.num.lineWidth = 181;
	this.num.parent = this;
	this.num.setTransform(96.5,78.7);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_5
	this.instance = new lib.Symbol28();
	this.instance.setTransform(147.6,118.25,1,1,0,0,0,147.6,95.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// gifts
	this.gifts = new lib.gifts();
	this.gifts.name = "gifts";
	this.gifts.setTransform(96.75,36.8,1,1,0,0,0,59.2,36.8);

	this.timeline.addTween(cjs.Tween.get(this.gifts).wait(1));

	// Layer_6
	this.instance_1 = new lib.Symbol29();
	this.instance_1.setTransform(162.9,44.95,1,1,0,0,0,37.2,15.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sack, new cjs.Rectangle(-1.5,-9,298.2,224.7), null);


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


(lib.raindeerhead = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ant();
	this.instance.setTransform(61.65,-21.85,1,1,0,-25.4507,154.5493,28.7,49.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_3
	this.instance_1 = new lib.ant();
	this.instance_1.setTransform(16.1,-8.45,1,1,0,0,0,28.7,49.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer_1
	this.instance_2 = new lib.Symbol33();
	this.instance_2.setTransform(75,59.1,1,1,0,0,0,75,59.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.raindeerhead, new cjs.Rectangle(-14.1,-80.9,165.5,200.7), null);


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


(lib.os_mn9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sun
	this.instance = new lib.sun();
	this.instance.setTransform(452.65,78.4,1,1,0,0,180,-79.6,87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// sky
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C6E9FD").s().p("EhJlApaMAAAhSzMCTLAAAMAAABSzg");
	this.shape.setTransform(471,265);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn9, new cjs.Rectangle(-13,-10.1,955,540.1), null);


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

	// Layer_4
	this.instance = new lib.flatsanta();
	this.instance.setTransform(119.4,404.25,1,1,0,0,0,110.4,115.4);

	this.instance_1 = new lib.shadow();
	this.instance_1.setTransform(96.8,503.25,1.9434,0.8421,0,0,0,49.8,12.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape.setTransform(475.85,71.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_1.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.instance_2 = new lib.Symbol2();
	this.instance_2.setTransform(470.55,142.6,1,1,0,0,0,471,86.7);

	this.instance_3 = new lib.Symbol7();
	this.instance_3.setTransform(471.45,345.4,1,1,0,0,0,492.9,188.8);

	this.instance_4 = new lib.os_mn9();
	this.instance_4.setTransform(471,262.1,1,1,0,0,0,471,263.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-21.4,-11.3,985.9,623.5), null);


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


(lib.larm = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol26();
	this.instance.setTransform(57.7,51.1,1,1,0,0,0,57.7,51.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.hand = new lib.hand();
	this.hand.name = "hand";
	this.hand.setTransform(90.9,75.25,1,1,0,0,0,24.6,25.6);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(1));

	// Layer_3
	this.instance_1 = new lib.Symbol27();
	this.instance_1.setTransform(81.45,59.9,1,1,0,0,0,32,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.larm, new cjs.Rectangle(-1.5,-14.1,118.4,147.9), null);


(lib.head = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// hat
	this.hat = new lib.hat();
	this.hat.name = "hat";
	this.hat.setTransform(116.1,60.6,1,1,0,0,0,116.1,60.6);

	this.timeline.addTween(cjs.Tween.get(this.hat).wait(1));

	// mouth
	this.instance = new lib.Symbol32();
	this.instance.setTransform(168.8,145.55,1,1,0,0,0,10.1,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// nose
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#BCA07B").ss(3,1,1).p("ABFgSQAFATgQATQgRATgcAHQgcAIgYgIQgYgIgFgUQgFgSAQgTQARgSAcgIQAcgIAYAIQAYAIAFATg");
	this.shape.setTransform(158,111.4875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FED9A7").s().p("AgnAuQgYgIgFgUQgFgSAQgTQARgSAdgIQAbgIAYAIQAYAIAFATQAFATgQATQgRATgdAHQgMAEgNAAQgOAAgMgEg");
	this.shape_1.setTransform(158,111.4875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// moustache
	this.tash = new lib.tash();
	this.tash.name = "tash";
	this.tash.setTransform(162.85,126.35,1,1,0,0,0,44.8,20.9);

	this.timeline.addTween(cjs.Tween.get(this.tash).wait(1));

	// face
	this.beard = new lib.beard();
	this.beard.name = "beard";
	this.beard.setTransform(164,117.2,1,1,0,0,0,95,81.4);

	this.timeline.addTween(cjs.Tween.get(this.beard).wait(1));

	// Layer_2
	this.instance_1 = new lib.Symbol31();
	this.instance_1.setTransform(154.25,93.55,1,1,0,0,0,56.8,36.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.head, new cjs.Rectangle(-1.5,-1.5,262.1,201.7), null);


(lib.frontpair = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.deerleg();
	this.instance.setTransform(17.6,43.65,1,1,0,0,0,17.6,35.6);

	this.instance_1 = new lib.deerleg();
	this.instance_1.setTransform(29.4,35.6,1,1,0,0,0,17.6,35.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.frontpair, new cjs.Rectangle(-1.5,-1.5,49.9,82.2), null);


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
	this.info.lineWidth = 98;
	this.info.parent = this;
	this.info.setTransform(21.45,2);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// Layer_1
	this.instance = new lib.timerclock();
	this.instance.setTransform(1.15,1.35,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(1.1,0,119.9,20.8), null);


(lib.body = function(mode,startPosition,loop,reversed) {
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
	this.head = new lib.head();
	this.head.name = "head";
	this.head.setTransform(62.85,3.65,1,1,4.4878,0,0,167.5,149.2);

	this.timeline.addTween(cjs.Tween.get(this.head).wait(1));

	// MergedLayer_1
	this.instance = new lib.Symbol38();
	this.instance.setTransform(84.5,80.1,1,1,0,0,0,84.5,93.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_4
	this.larm = new lib.larm();
	this.larm.name = "larm";
	this.larm.setTransform(86.1,15.55,0.9999,0.9999,-52.3813,0,0,36.5,22);

	this.timeline.addTween(cjs.Tween.get(this.larm).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.body, new cjs.Rectangle(-103.6,-157.8,326.2,333), null);


(lib.backpair = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.deerleg();
	this.instance.setTransform(17.6,43.65,1,1,0,0,0,17.6,35.6);

	this.instance_1 = new lib.deerleg();
	this.instance_1.setTransform(29.4,35.6,1,1,0,0,0,17.6,35.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.backpair, new cjs.Rectangle(-1.5,-1.5,49.9,82.2), null);


(lib.arm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.Symbol25();
	this.instance.setTransform(57.7,51.1,1,1,0,0,0,57.7,51.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.hand = new lib.hand();
	this.hand.name = "hand";
	this.hand.setTransform(90.9,75.25,1,1,0,0,0,24.6,25.6);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.arm, new cjs.Rectangle(-1.5,-1.5,118.4,105.3), null);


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
	this.clock.setTransform(-50.5,113.65,1,1,0,0,0,17.7,19.8);

	this.timeline.addTween(cjs.Tween.get(this.clock).wait(1));

	// Layer_5
	this.mls = new cjs.Text("000 ", "20px 'Arial'");
	this.mls.name = "mls";
	this.mls.textAlign = "right";
	this.mls.lineHeight = 23;
	this.mls.lineWidth = 42;
	this.mls.parent = this;
	this.mls.setTransform(209.9,92);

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
	this.info.setTransform(-70.85,24);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// text
	this.tClear = new cjs.Text("Clear", "22px 'Arial'");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-140.5,76);

	this.tStart = new cjs.Text("Start", "22px 'Arial'");
	this.tStart.name = "tStart";
	this.tStart.textAlign = "center";
	this.tStart.lineHeight = 25;
	this.tStart.lineWidth = 88;
	this.tStart.parent = this;
	this.tStart.setTransform(-140,35.5);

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
	this.bClear.setTransform(-140.5,88.5,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bClear, 0, 1, 2, false, new lib.os_Symbol1(), 3);

	this.bStart = new lib.os_Symbol1();
	this.bStart.name = "bStart";
	this.bStart.setTransform(-139.5,49.55,1,1,0,0,0,47.5,15.5);
	new cjs.ButtonHelper(this.bStart, 0, 1, 2, false, new lib.os_Symbol1(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bStart},{t:this.bClear}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ingametimer1, new cjs.Rectangle(-245.1,17.2,493.1,99.2), null);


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


(lib.characterinner = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {wait:0,run:90,lose:120,win:135,winLoop:164};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_89 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_119 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_134 = function() {
		this.stop();
	}
	this.frame_189 = function() {
		this.gotoAndPlay("winLoop");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(30).call(this.frame_119).wait(15).call(this.frame_134).wait(55).call(this.frame_189).wait(1));

	// Layer_19
	this.instance = new lib.raindeerhead();
	this.instance.setTransform(128.85,-61.95,0.6425,0.6425,29.9972,0,0,67,124.8);
	this.instance.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(134).to({x:1133.1,visible:true},1).to({x:128.85},25).wait(4).to({regX:67.1,regY:124.7,rotation:8.3004,x:141.25,y:-53.5},13).to({regX:67,regY:124.8,rotation:29.9972,x:128.85,y:-61.95},12).wait(1));

	// Layer_21
	this.instance_1 = new lib.sled2();
	this.instance_1.setTransform(-23.65,-26.65,0.558,0.558,0,0,0,323.8,134.1);
	this.instance_1.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(134).to({x:980.6,visible:true},1).to({x:-23.65},25).wait(30));

	// Layer_22
	this.instance_2 = new lib.backpair();
	this.instance_2.setTransform(84,-31.9,0.6711,0.6711,29.9955,0,0,24.7,7.6);
	this.instance_2.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(134).to({x:1088.25,visible:true},1).to({x:84},25).wait(4).to({regX:24.8,regY:7.5,rotation:-15.0031,x:83.45,y:-33.25},13).to({regX:24.7,regY:7.6,rotation:29.9955,x:84,y:-31.9},12).wait(1));

	// Layer_23
	this.instance_3 = new lib.frontpair();
	this.instance_3.setTransform(127.65,-40.1,0.6506,0.6506,-29.9984,0,0,19.6,0.1);
	this.instance_3.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(134).to({x:1131.9,visible:true},1).to({x:127.65},25).wait(4).to({rotation:15.0003,y:-40.05},13).to({rotation:-29.9984,y:-40.1},12).wait(1));

	// shadow
	this.instance_4 = new lib.catshadow();
	this.instance_4.setTransform(-21,13.2,3.8122,2.0479,0,0,0,49.6,12.4);
	this.instance_4.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(134).to({x:987.1,visible:true},1).to({scaleX:3.8121,scaleY:2.0478,x:-15.15,y:13.25},25).wait(30));

	// sadmouth
	this.sadmouth = new lib.Symbol37();
	this.sadmouth.name = "sadmouth";
	this.sadmouth.setTransform(-13.8,-124.1,0.6158,0.6158,-14.9991,0,0,11.5,14.5);
	this.sadmouth.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.sadmouth).wait(119).to({regX:11.6,regY:14.4,scaleX:0.6157,scaleY:0.6157,rotation:-59.9984,x:-56.75,y:-148.4,visible:true},1).to({rotation:-37.4986,x:-34.35,y:-140.1},7).to({regX:11.5,regY:14.5,scaleX:0.6158,scaleY:0.6158,rotation:-14.9991,x:-13.8,y:-124.1},7).to({rotation:-14.9991,visible:false},1).wait(55));

	// rarm
	this.rarm = new lib.arm();
	this.rarm.name = "rarm";
	this.rarm.setTransform(-65.25,-109.3,0.5593,0.5593,0,0,0,36.8,21.8);

	this.timeline.addTween(cjs.Tween.get(this.rarm).to({regX:36.7,scaleX:0.5592,scaleY:0.5592,rotation:-28.6349,x:-68.95,y:-104.8},29).to({regX:36.8,regY:21.7,scaleX:0.5593,scaleY:0.5593,rotation:-44.9989,x:-70.8,y:-102.2},6).to({regX:36.7,regY:21.8,scaleX:0.5592,scaleY:0.5592,rotation:-28.6349,x:-68.95,y:-104.8},7).to({regX:36.8,regY:21.7,scaleX:0.5593,scaleY:0.5593,rotation:-44.9989,x:-70.8,y:-102.2},7).to({regY:21.8,rotation:0,x:-65.25,y:-109.3},40).to({rotation:-35.9789,x:-65.3,y:-109.35},1).to({rotation:39.0204,x:-64.45,y:-113.45},14).to({rotation:-35.9789,x:-65.3,y:-109.35},15).to({rotation:0,x:-65.25,y:-109.3},1).to({regX:36.7,rotation:37.049,x:-53.95},14).to({regX:36.8,rotation:-35.9789,x:-65.3,y:-109.35},1).to({rotation:39.0204,x:-64.45,y:-113.45},14).to({regX:36.7,scaleX:0.5592,scaleY:0.5592,rotation:14.0199,x:-64.75,y:-178.65},5).to({regX:36.8,scaleX:0.5593,scaleY:0.5593,rotation:-35.9789,x:-65.3,y:-109.35},6).to({regX:36.9,regY:21.7,rotation:-20.9796,x:-65.2,y:-109.5},4).to({rotation:-105.4464,x:-65.25,y:-109.4},13).to({rotation:-20.9796,x:-65.2,y:-109.5},12).wait(1));

	// belly
	this.torso = new lib.body();
	this.torso.name = "torso";
	this.torso.setTransform(-48.2,-83.5,0.5593,0.5593,8.2285,0,0,95.7,112.8);

	this.timeline.addTween(cjs.Tween.get(this.torso).to({rotation:1.9044,x:-48.3,y:-83.55},29).to({rotation:-1.7072,x:-48.2},6).to({rotation:1.9044,x:-48.3},7).to({rotation:-1.7072,x:-48.2},7).to({rotation:8.2285,y:-83.5},40).wait(1).to({regY:112.9,rotation:23.2271},14).to({regY:112.8,rotation:8.2285},15).wait(1).to({rotation:48.4364,x:-48.95,y:-69.9},14).to({rotation:8.2285,x:-48.2,y:-83.5},1).to({regY:112.9,rotation:23.2271},14).to({regX:95.6,regY:112.8,scaleX:0.5592,scaleY:0.5592,rotation:18.2258,x:-48.25,y:-150.15},5).to({regX:95.7,scaleX:0.5593,scaleY:0.5593,rotation:8.2285,x:-48.2,y:-83.5},6).wait(4).to({rotation:-2.4816,x:-48.15},13).to({rotation:8.2285,x:-48.2},12).wait(1));

	// sack
	this.sack = new lib.sack();
	this.sack.name = "sack";
	this.sack.setTransform(-90.05,-138,0.5593,0.5593,0,0,0,192.8,41.5);

	this.timeline.addTween(cjs.Tween.get(this.sack).to({regX:192.7,regY:41.4,rotation:-6.1881,x:-90.1,y:-138.05},29).to({regY:41.5,rotation:-10.4543,x:-90.15,y:-137.95},6).to({regY:41.4,rotation:-6.1881,x:-90.1,y:-138.05},7).to({regY:41.5,rotation:-10.4543,x:-90.15,y:-137.95},7).to({regX:192.8,rotation:0,x:-90.05,y:-138},40).wait(1).to({regX:192.7,rotation:8.2475,x:-80.1,y:-138.9},14).to({regX:192.8,rotation:0,x:-90.05,y:-138},15).wait(1).to({regX:192.6,regY:41.4,rotation:12.4562,x:-57.65,y:-128.1},14).to({regX:192.8,regY:41.5,rotation:0,x:-90.05,y:-138},1).to({regX:192.7,rotation:8.2475,x:-80.1,y:-138.9},14).to({regX:192.6,rotation:5.4983,x:-83.5,y:-205.2},5).to({regX:192.8,rotation:0,x:-90.05,y:-146.85},6).wait(30));

	// rleg
	this.rleg = new lib.leg();
	this.rleg.name = "rleg";
	this.rleg.setTransform(-63.95,-43.15,0.5593,0.5593,-6.978,0,0,44.4,12);

	this.timeline.addTween(cjs.Tween.get(this.rleg).wait(89).to({rotation:-36.9765,x:-26.5,y:-39.55},1).to({regX:44.1,regY:11.7,scaleX:0.5592,scaleY:0.5592,rotation:13.5441,x:-82.4,y:-45.85},14).to({regX:44.4,regY:12,scaleX:0.5593,scaleY:0.5593,rotation:-36.9765,x:-26.5,y:-39.55},15).to({rotation:-6.978,x:-63.95,y:-43.15},1).to({rotation:-6.978},14).to({rotation:-36.9765,x:-26.5,y:-39.55},1).to({regX:44.1,regY:11.7,scaleX:0.5592,scaleY:0.5592,rotation:13.5441,x:-82.4,y:-45.85},14).to({regX:44.2,regY:11.6,rotation:-58.7381,x:-27,y:-117.1},5).to({regX:44.4,regY:12,scaleX:0.5593,scaleY:0.5593,rotation:-36.9765,x:-26.5,y:-39.55},6).wait(30));

	// lleg
	this.lleg = new lib.leg();
	this.lleg.name = "lleg";
	this.lleg.setTransform(-32.55,-45.4,0.5593,0.5593,-16.9746,0,0,44.4,12);

	this.timeline.addTween(cjs.Tween.get(this.lleg).to({regY:11.8,rotation:-16.976,x:-32.6,y:-45.55},29).to({rotation:-16.9755,x:-32.55,y:-45.5},6).to({rotation:-16.976,x:-32.6,y:-45.55},7).to({rotation:-16.9755,x:-32.55,y:-45.5},7).to({regY:12,rotation:-16.9746,y:-45.4},40).to({regY:12.1,rotation:13.0243,x:-82.3,y:-45.3},1).to({regY:12,scaleX:0.5592,scaleY:0.5592,rotation:-38.942,x:-23.25,y:-40.4},14).to({regY:12.1,scaleX:0.5593,scaleY:0.5593,rotation:13.0243,x:-82.3,y:-45.3},15).to({regY:12,rotation:-16.9746,x:-32.55,y:-45.4},1).wait(14).to({regY:12.1,rotation:13.0243,x:-82.3,y:-45.3},1).to({regY:12,scaleX:0.5592,scaleY:0.5592,rotation:-38.942,x:-23.25,y:-40.4},14).to({regX:44.2,regY:11.8,rotation:-74.3463,x:-3.15,y:-125.7},5).to({regX:44.4,regY:12.1,scaleX:0.5593,scaleY:0.5593,rotation:13.0243,x:-82.3,y:-45.3},6).to({rotation:13.0243},4).wait(26));

	// shadow
	this.instance_5 = new lib.shadow();
	this.instance_5.setTransform(-51.7,-12.25,1.1616,1,0,0,0,49.6,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(190));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-210.1,-322.4,1430.8,360.7);


(lib.Character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// bubble
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-199.25,-216.15);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// Layer_1
	this.inner = new lib.characterinner();
	this.inner.name = "inner";
	this.inner.setTransform(-0.35,-0.55,0.8,0.8);

	this.timeline.addTween(cjs.Tween.get(this.inner).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character, new cjs.Rectangle(-199.4,-216.3,372.20000000000005,246.3), null);


(lib.ballOfWool = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(90));

	// Layer_5
	this.instance = new lib.raindeerhead();
	this.instance.setTransform(78.45,-16.05,0.4371,0.4371,29.9989,0,0,67.1,124.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:15.7644,x:149.4,y:-78.1},6).to({regY:124.8,rotation:6.2748,x:203.95,y:-115.45},4).to({rotation:-3.2157,x:260.7,y:-148.65},4).to({regY:124.5,rotation:-7.5118,x:309.05,y:-164.7},3).to({rotation:-10.3768,x:339.1,y:-174.2},2).to({regX:67.2,regY:124.8,rotation:-14.6746,x:389.55,y:-179.25},3).to({regX:67.3,regY:124.7,rotation:-12.6739,x:436.35,y:-175.4},3).to({regY:124.8,rotation:-10.6745,x:483.1,y:-164.3},3).to({regX:67.5,rotation:-15.9141,x:529.7,y:-145},3).to({regX:67.6,regY:124.6,scaleX:0.437,scaleY:0.437,rotation:-22.4426,x:586.25,y:-110.45},4).to({x:647.75,y:-57.15},5).to({regY:124.5,rotation:-14.8413,x:687.65,y:-8.75},4).to({regX:67.7,regY:124.4,rotation:42.542,x:687.75,y:10.9},2).to({regX:68,regY:124.3,rotation:-21.6717,x:734.2,y:-1.45},2).to({x:746.65,y:-9.55},1).to({x:775.85,y:-20.9},2).to({x:808.5,y:-19.4},2).to({x:823.15,y:-14.7},1).to({x:837.7,y:-5.85},1).to({x:862.9,y:13.05},2).to({x:877.65,y:18.55},1).to({regY:124.2,scaleX:0.4369,scaleY:0.4369,rotation:38.3267,x:874.05},1).to({regY:124.1,rotation:19.374,x:908.35,y:19},2).to({regY:123.8,rotation:27.579,x:989.4,y:17.5},5).to({regY:124.1,rotation:19.374,x:1361.8,y:10.3},23).wait(1));

	// Layer_4
	this.instance_1 = new lib.sled2();
	this.instance_1.setTransform(-21.85,6.6,0.3695,0.3695,0,0,0,323.9,134.3);

	this.instance_2 = new lib.sled();
	this.instance_2.setTransform(1253.6,27,0.3695,0.3695,0,0,0,323.9,134.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},89).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true,guide:{path:[-21.8,6.6,121.9,-162.1,276.7,-162.8,431.6,-163.4,588.8,34.5,668.6,-42.4,743.3,35.6,946.9,45.9,1253.6,27.2]}},89).wait(1));

	// Layer_6
	this.instance_3 = new lib.backpair();
	this.instance_3.setTransform(49.4,3.1,0.4445,0.4445,29.9969,0,0,24.6,7.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:112.95,y:-62.65},6).to({rotation:59.996,x:160.2,y:-103.9},4).to({x:215.05,y:-136.15},4).to({x:259.1,y:-156.15},3).to({x:288,y:-161.1},2).to({x:332.6,y:-167.75},3).to({x:380.6,y:-164.75},3).to({x:430.85,y:-152.2},3).to({x:474.9,y:-133.2},3).to({rotation:-15.0024,x:531.25,y:-99.7},4).to({regX:24.7,regY:7.6,scaleX:0.4444,scaleY:0.4444,rotation:-21.8197,x:592.85,y:-45.9},5).to({regY:7.8,scaleX:0.4445,scaleY:0.4445,rotation:-30.0006,x:655.35,y:26.4},6).to({regX:24.8,scaleX:0.4444,scaleY:0.4444,rotation:29.9972,x:677.55,y:11.15},2).to({x:720.55,y:-8.25},3).to({x:752.25,y:-7.85},2).to({x:821.95,y:31.4},5).to({rotation:-15.0001,x:871.25,y:29.85},3).to({regX:24.9,regY:7.9,rotation:44.9986,x:924.25,y:31.4},3).to({regX:25,regY:8,rotation:-15.0011,x:967.45,y:31.35},3).to({regX:25.1,regY:7.9,rotation:29.9987,x:1019.3,y:36},3).to({regX:25.2,scaleX:0.4443,scaleY:0.4443,rotation:-15.0002,x:1066.35,y:34},3).to({rotation:44.9986,x:1117.5,y:34.6},3).to({rotation:0,x:1164.2,y:33.1},3).to({regX:25.4,rotation:29.9999,x:1212,y:30.9},3).wait(8));

	// Layer_7
	this.instance_4 = new lib.frontpair();
	this.instance_4.setTransform(78.3,-2.3,0.4309,0.4309,-29.9998,0,0,19.4,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:141.85,y:-68.05},6).to({regY:0.2,rotation:-59.9992,x:193.65,y:-106.95},4).to({x:248.5,y:-139.2},4).to({regX:19.7,regY:0.1,scaleX:0.4308,scaleY:0.4308,rotation:30.0011,x:319.3,y:-164.95},5).to({rotation:30.0011,x:372.2,y:-176.1},3).to({regX:19.6,regY:-0.1,rotation:45,x:419.4,y:-169.65},3).to({regY:-0.2,rotation:30.0014,x:467.65,y:-159.6},3).to({regX:19.7,regY:-0.1,rotation:-6.9946,x:511.75,y:-140.6},3).to({rotation:-6.9946,x:565.05,y:-100.6},4).to({rotation:-21.994,x:689.1,y:25.45},11).to({regX:19.8,rotation:23.0049,x:710.5,y:8.95},2).to({regX:19.9,rotation:23.0056,x:736.7,y:-5.5},2).to({regX:19.8,rotation:23.0049,x:753.5,y:-10.45},1).to({rotation:8.0044,x:787.4},2).to({regY:0,rotation:-21.9955,x:853.1,y:28.95},5).to({regX:19.9,regY:-0.1,scaleX:0.4307,scaleY:0.4307,rotation:23.0072,x:901.75,y:29.95},3).to({regY:0,rotation:-21.9933,x:952.05,y:30},3).to({regX:20,regY:-0.1,rotation:38.0055,x:998.75},3).to({regY:0.1,rotation:-21.9929,x:1048.5,y:34.15},3).to({regX:20.1,rotation:23.0067,x:1098.25,y:33.5},3).to({scaleX:0.4306,scaleY:0.4306,rotation:-21.9925,x:1146.55,y:31.55},3).to({regX:20.2,rotation:23.0064,x:1194.25,y:28.55},3).to({regX:20.4,regY:0.2,rotation:-21.9941,x:1243.6,y:27.8},3).wait(8));

	// shadow
	this.instance_5 = new lib.catshadow();
	this.instance_5.setTransform(-22.55,54.95,2.3541,1.3561,0,0,0,49.6,12.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regX:49.8,regY:12.5,scaleX:0.9793,scaleY:0.6509,x:290.15,y:68.05},24).to({regX:49.9,regY:12.3,scaleX:2.5553,scaleY:1.3561,x:584.45,y:65.25},22).to({regY:12.4,scaleX:1.8609,scaleY:0.9876,x:666.1,y:65.4},6).to({regY:12.3,scaleX:2.5553,scaleY:1.3561,x:747.65,y:65.25},6).to({x:1250.05},31).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-142.1,-266.1,1556.5,348);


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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-21.4,-11.3,985.9,623.5), null);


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

	// ball
	this.ball = new lib.ballOfWool();
	this.ball.name = "ball";
	this.ball.setTransform(-150.8,291.35);

	this.timeline.addTween(cjs.Tween.get(this.ball).wait(1));

	// cats
	this.character = new lib.Character();
	this.character.name = "character";
	this.character.setTransform(-271.7,157);

	this.timeline.addTween(cjs.Tween.get(this.character).wait(1));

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
	this.gloves = new lib.gloves();
	this.gloves.name = "gloves";
	this.gloves.setTransform(-344.6,-242.25,1,1,0,0,0,166.5,16.6);

	this.hills = new lib.sky();
	this.hills.name = "hills";
	this.hills.setTransform(0,33.9,1,1,0,0,0,0,33.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hills},{t:this.gloves}]}).wait(1));

	// grass
	this.grass = new lib.Symbol4();
	this.grass.name = "grass";
	this.grass.setTransform(-21.9,130.9);

	this.timeline.addTween(cjs.Tween.get(this.grass).wait(1));

	// sun
	this.sun = new lib.sun();
	this.sun.name = "sun";
	this.sun.setTransform(613.5,37.8,1,1,0,0,0,43.9,47.4);

	this.timeline.addTween(cjs.Tween.get(this.sun).wait(1));

	// clouds
	this.clouds = new lib.Symbol3();
	this.clouds.name = "clouds";
	this.clouds.setTransform(731.45,65.35,1,1,0,0,0,724.9,63.8);

	this.timeline.addTween(cjs.Tween.get(this.clouds).wait(1));

	// sky
	this.sky = new lib.Symbol5();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-39.7,6.1,1923.7,606.1);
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