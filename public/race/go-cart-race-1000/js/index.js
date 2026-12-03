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
	this.shape.setTransform(65.2767,13,1.2719,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAAADIAAA+IAAAFQgEBchfAAgAn8AmIAAgFIABAFgAn8AhIAAAAg");
	this.shape_1.setTransform(65.2767,13,1.2719,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-0.9,-1.5,132.4,29), null);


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



(lib.tarmac2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4E4B43").s().p("APBGGIgBgCQgCgDABgCQAAgEACgCIAFgBQADgBADACIADADIABAEQAAADgCACIgFADIgBABgAI6FFIgBgBIgBgBQgCgGABgCIACgCQADgDADAAIAGADIACABIAAACQABAFgBACIgGADIgBABgAC3FCIgEgBIgBgBIgCgHQAAgEAEgCQADgDAEACIACABQADACABAEQABAEgDACIgFADgAvNEgIgBgBIgBgBQgCgEAAgDQABgGAHAAQAEAAACACIACADQAEAFgFAEIgGACgArtEXIgBgBIgCgCIgBgGQAAgDAEgDQADgBAEABIADACQADACAAAEIAAAEQgBACgEABIgBABIgCAAgAPFDzIgIgBQgGgBgHgIQgEgFAAgDQgBgFAFgCQAFgCAEACIAJAHIAMACQAEADAAAFQgBAFgEADIgFABIgDgBgAmLDMIgCgHQAAgCACgEQACgCAFAAIACABIACABIADADQABABAAADQAAADgCACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAABgBAAIgCAAIgHgBgAtkCMIgBgGQgBgEACgDQACgCAFAAIADABIAEADQACADAAADQAAACgDACQAAAAgBABQAAAAgBAAQAAAAAAAAQgBABAAAAIgDAAIgBAAIgGgBgAFfCGIgBAAIgBgCIgCgEIAAgCIABgCQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEgBQAEAAACACIADAEQACAEgEAEIgEACIgCABgAiTBiIgBAAIgBgCQgDgFACgDIABgCQAEgEAFABIAEADIABABIABACQACAGgEACIgDABIgDABgAqjAbIgCgEQgBgEACgCIABgBQADgEAEACIADAAQAEADABADQABAEgDADQgBAAAAABQgBAAAAAAQgBAAAAAAQAAAAgBAAIgCABIgHgCgAGogqIgCgEQgBgDACgDIABgCQADgCAEABIADAAQAEADABADQABAFgDACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAAAgBAAIgCABIgHgCgALihBIgBgBIgBgCQgDgFACgDIACgCQADgDAFABIAEACIABABIABADQACAFgEADIgDABIgDABgAPBhYIgEgBIgBAAIgCgIQAAgEAEgBQADgDAEACIACABQADABABAEQABAFgDACIgFACgAnthvIgCgGQAAgEACgDQACgCAFAAIACABIAFADQABADAAACQAAADgCACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAABgBAAIgCAAIgHgBgABKh0IgEgBIgBAAIgCgIQAAgEAEgCQADgCAFACIABAAQADADACADQABAFgDACIgFACgApFjOIgBAAIgBgBQgDgGACgDIABgCQAEgDAFABIAEADIABABIABABQACAGgEACIgDACIgDABgAIQjXIgBgBIgBgBIgBgHQAAgDAEgCQADgBAEABIACABQAEACAAAFIgBADQgBACgEACIgBAAIgBABgANVjtIgCgGIAAgBIABgDIACgEIAFgBIADAAIACABQADACABAEQABADgCADIgBACIgFABgACnkGIgBgGQgBgDACgDQACgCAFAAIADAAIABABIADADQACACAAADQAAADgDACQAAAAgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAIgDAAIgHgBgAIVlHIgBAAIgBgCIgCgEIAAgBIABgDQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEAAQAEAAACABIADAEQACAFgEADIgEADIgCAAgAivloIgBAAIgBgBQgCgFAAgDQABgFAHAAQAEAAACACIACACQAEAGgFAEIgGACgACZl6IgBgGQgBgDACgCQACgCAFgBIADABIAEADQACADAAACQAAAEgDABQAAAAgBABQAAAAgBAAQAAAAAAAAQgBAAAAAAIgDABIgHgCg");
	this.shape.setTransform(79.095,45.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmac2, new cjs.Rectangle(-18.7,5.8,195.6,78.5), null);


(lib.tarmac = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9B9869").s().p("APBGGIgBgCQgCgDABgCQAAgEACgCIAFgBQADgBADACIADADIABAEQAAADgCACIgFADIgBABgAI6FFIgBgBIgBgBQgCgGABgCIACgCQADgDADAAIAGADIACABIAAACQABAFgBACIgGADIgBABgAC3FCIgEgBIgBgBIgCgHQAAgEAEgCQADgDAEACIACABQADACABAEQABAEgDACIgFADgAvNEgIgBgBIgBgBQgCgEAAgDQABgGAHAAQAEAAACACIACADQAEAFgFAEIgGACgArtEXIgBgBIgCgCIgBgGQAAgDAEgDQADgBAEABIADACQADACAAAEIAAAEQgBACgEABIgBABIgCAAgAPFDzIgIgBQgGgBgHgIQgEgFAAgDQgBgFAFgCQAFgCAEACIAJAHIAMACQAEADAAAFQgBAFgEADIgFABIgDgBgAmLDMIgCgHQAAgCACgEQACgCAFAAIACABIACABIADADQABABAAADQAAADgCACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAABgBAAIgCAAIgHgBgAtkCMIgBgGQgBgEACgDQACgCAFAAIADABIAEADQACADAAADQAAACgDACQAAAAgBABQAAAAgBAAQAAAAAAAAQgBABAAAAIgDAAIgBAAIgGgBgAFfCGIgBAAIgBgCIgCgEIAAgCIABgCQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEgBQAEAAACACIADAEQACAEgEAEIgEACIgCABgAiTBiIgBAAIgBgCQgDgFACgDIABgCQAEgEAFABIAEADIABABIABACQACAGgEACIgDABIgDABgAqjAbIgCgEQgBgEACgCIABgBQADgEAEACIADAAQAEADABADQABAEgDADQgBAAAAABQgBAAAAAAQgBAAAAAAQAAAAgBAAIgCABIgHgCgAGogqIgCgEQgBgDACgDIABgCQADgCAEABIADAAQAEADABADQABAFgDACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAAAgBAAIgCABIgHgCgALihBIgBgBIgBgCQgDgFACgDIACgCQADgDAFABIAEACIABABIABADQACAFgEADIgDABIgDABgAPBhYIgEgBIgBAAIgCgIQAAgEAEgBQADgDAEACIACABQADABABAEQABAFgDACIgFACgAnthvIgCgGQAAgEACgDQACgCAFAAIACABIAFADQABADAAACQAAADgCACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAABgBAAIgCAAIgHgBgABKh0IgEgBIgBAAIgCgIQAAgEAEgCQADgCAFACIABAAQADADACADQABAFgDACIgFACgApFjOIgBAAIgBgBQgDgGACgDIABgCQAEgDAFABIAEADIABABIABABQACAGgEACIgDACIgDABgAIQjXIgBgBIgBgBIgBgHQAAgDAEgCQADgBAEABIACABQAEACAAAFIgBADQgBACgEACIgBAAIgBABgANVjtIgCgGIAAgBIABgDIACgEIAFgBIADAAIACABQADACABAEQABADgCADIgBACIgFABgACnkGIgBgGQgBgDACgDQACgCAFAAIADAAIABABIADADQACACAAADQAAADgDACQAAAAgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAIgDAAIgHgBgAIVlHIgBAAIgBgCIgCgEIAAgBIABgDQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEAAQAEAAACABIADAEQACAFgEADIgEADIgCAAgAivloIgBAAIgBgBQgCgFAAgDQABgFAHAAQAEAAACACIACACQAEAGgFAEIgGACgACZl6IgBgGQgBgDACgCQACgCAFgBIADABIAEADQACADAAACQAAAEgDABQAAAAgBABQAAAAgBAAQAAAAAAAAQgBAAAAAAIgDABIgHgCg");
	this.shape.setTransform(79.095,45.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmac, new cjs.Rectangle(-18.7,5.8,195.6,78.5), null);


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
	this.shape.graphics.f("#FFE938").s().p("AgOAbIgZAxIAMh+IgbAbIAejHIApAAIAfBkIgVgRIAbCTIgWgWIgmDtg");
	this.shape.setTransform(12.25,22.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DF6020").s().p("AglBAIguA1IAgiYIgpAdIAbhtIgxAQIA1iyICIAAIAoCTIgxgOIAxClIgxgjIAICRIgjgdIggCwg");
	this.shape_1.setTransform(11.475,27.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol14, new cjs.Rectangle(0,0,23,55.7), null);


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
	this.shape.graphics.f("#FFE938").s().p("AgVBIIgSAaIASiPIglAYIAljJIAwAAIAXCWIgZgOIAiCCIgdgTIgrDGg");
	this.shape.setTransform(12.1,22.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DF6020").s().p("AgoBfIgoAQIAeiNIg/A6IA0iXIg0AIIA3iiICGAAIAmDWIgngcIAgCNIgpgPIAYBlIg7ghIgfCvg");
	this.shape_1.setTransform(11.425,27.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13, new cjs.Rectangle(0,0,22.9,55.7), null);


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
	this.shape.graphics.f("#FFE938").s().p("AgTA6IgWANIAWh2IgsAAIAoijIAvAAIAoCuIgogEIAaB5IgRgKIgTCMg");
	this.shape.setTransform(12.475,21.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DF6020").s().p("AgaBqIgbAmIgChkIg0AjIApiVIg4A0IA4kDICGAAIA3EXIg7gvIAnCJIgvgnIgnDhg");
	this.shape_1.setTransform(12.3,27.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12, new cjs.Rectangle(0,0,24.6,55.7), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AgDAAQAAgDADAAQAEAAAAADQAAAEgEABQgDgBAAgEg");
	this.shape.setTransform(23.75,2.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgKANQgFgGAAgHQAAgGAFgGQAEgFAGAAQAGAAAFAFQAFAGAAAGQAAAHgFAGQgFAFgGAAQgGAAgEgFg");
	this.shape_1.setTransform(23.175,3.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").p("AAgAAQAAAQgKALQgJAMgNAAQgMAAgKgMQgJgLAAgQQAAgPAJgLQAKgMAMAAQANAAAJAMQAKALAAAPg");
	this.shape_2.setTransform(22.675,3.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgWAbQgJgLAAgQQAAgPAJgLQAKgMAMAAQANAAAJAMQAKALAAAPQAAAQgKALQgJAMgNAAQgMAAgKgMg");
	this.shape_3.setTransform(22.675,3.875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgDAAQAAgEADAAQAEAAAAAEQAAAFgEAAQgDAAAAgFg");
	this.shape_4.setTransform(4.25,3.575);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgKANQgFgFAAgIQAAgHAFgFQAEgFAGAAQAGAAAFAFQAFAFAAAHQAAAIgFAFQgFAFgGAAQgGAAgEgFg");
	this.shape_5.setTransform(3.675,4.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").p("AAgAAQAAAQgKALQgJAMgNAAQgMAAgKgMQgJgLAAgQQAAgPAJgLQAKgMAMAAQANAAAJAMQAKALAAAPg");
	this.shape_6.setTransform(3.175,4.475);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgWAbQgJgLAAgQQAAgPAJgLQAKgMAMAAQANAAAJAMQAKALAAAPQAAAQgKALQgJAMgNAAQgMAAgKgMg");
	this.shape_7.setTransform(3.175,4.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10, new cjs.Rectangle(-2.6,-1,29.5,10.4), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6C685D").s().p("EhJlAd7MAAAg71MCTLAAAMAAAA71g");
	this.shape.setTransform(471,258.5258,1,1.047);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,58.1,942,401), null);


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


(lib.skin = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EAB283").s().p("AjhBkQALgOAKgSQAKgRAKgXQgGACgHAAQghAAgRghQgyhiAdgJQAdgKAGAEIAMAIQAHAEALAYQAKAYAegDIAMgFQAdgOgBgSQgBgPgRgeQgPgcACgTQAHgvBYgYQBNgWBbAGQA8AFBLAaQASAGAOADIABAGQAKA7geAoIgJANQgFAHgBAGQAAAIADAMQAHAggDAlQgEAlgMAbQgbA6gwAhQgoAdhBgCQgtgBgmgPQgLARgMAZQgMAbgHATIigAmg");
	this.shape.setTransform(27.3309,27.7259);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.skin, new cjs.Rectangle(-0.6,0,55.9,55.5), null);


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
	this.shape.graphics.lf(["rgba(0,0,0,0.51)","rgba(0,0,0,0)"],[0,1],46.4,-8.2,46.4,8.2).s().p("AuFBSIAAijIcLAAIAACjg");
	this.shape.setTransform(126.875,18.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadow, new cjs.Rectangle(36.7,10.4,180.39999999999998,16.4), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(4).p("ADom+IAAN9IkDAAIAAoBIjMAAIAAixQBsgPAzgjQA+gtAbhsg");
	this.shape.setTransform(49.6,313.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AgbG/IAAoBIjMAAIAAixQBsgPAzgjQA+gtAbhsIDXAAIAAN9g");
	this.shape_1.setTransform(49.6,313.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(4).p("AFxG/IrkAAQAAhLAag8QAZg7A2g4QArgtDJiKQCGhbAAhVQAAgogggZQgggYgqAAQhEAAghA1QgaApAABLIjqAAQAAi8BmhbQBdhVCyAAQCYAABdBBQBtBLAACRQAAB6htBVQgbAWhiA8QgkAYg7AhQg9AjgUAOIGXAAg");
	this.shape_2.setTransform(101.875,225.125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000C9F").s().p("AlzG/QAAhLAag8QAZg7A2g4QArgtDJiKQCGhbAAhVQAAgogggZQgggYgqAAQhEAAghA1QgaApAABLIjqAAQAAi8BmhbQBdhVCyAAQCYAABdBBQBtBLAACRQAAB6htBVQgbAWhiA8QgkAYg7AhQg9AjgUAOIGXAAIAADVg");
	this.shape_3.setTransform(101.875,225.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(4).p("Al0CEID1AAQAAA/AgAhQAfAiA+AAQA0AAAggeQAfgeAAgrQAAhDg5gUQgfgLhJAAIAAiZQBAAAAjgOQA3gWAAg2QAAgpgdgTQgcgTguAAQhmAAgLBeIjrAAQAAiOBthOQBhhFCWAAQCcAABbBCQBbBDAABxQAABAgYApQgYArg2AaQA6AXAiAwQAiAxAAA/QAACXhoBPQhoBQi1AAQihAAhehQQhlhXAAieg");
	this.shape_4.setTransform(149.375,135.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#005F15").s().p("AkPF5QhlhXAAieID1AAQAAA/AgAhQAfAiA+AAQA0AAAggeQAfgeAAgrQAAhDg5gUQgfgLhJAAIAAiZQBAAAAjgOQA3gWAAg2QAAgpgdgTQgcgTguAAQhmAAgLBeIjrAAQAAiOBthOQBhhFCWAAQCcAABbBCQBbBDAABxQAABAgYApQgYArg2AaQA6AXAiAwQAiAxAAA/QAACXhoBPQhoBQi1AAQihAAhehQg");
	this.shape_5.setTransform(149.375,135.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(4).p("Al9EBIAAjRIGanoIDzAAIAAH3IBuAAIAADCIhuAAIAAC4Ij4AAIAAi4gAAYjMIjRELIDRAAg");
	this.shape_6.setTransform(177.225,46.05);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#E09603").s().p("AAYG4IAAi3ImVAAIAAjRIGanoIDzAAIAAH3IBuAAIAADCIhuAAIAAC3gAi5A/IDRAAIAAkMg");
	this.shape_7.setTransform(177.225,46.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5,p:{x:149.375,y:135.275}},{t:this.shape_4,p:{x:149.375,y:135.275}},{t:this.shape_3,p:{x:101.875,y:225.125}},{t:this.shape_2,p:{x:101.875,y:225.125}},{t:this.shape_1,p:{x:49.6,y:313.975}},{t:this.shape,p:{x:49.6,y:313.975}}]}).to({state:[{t:this.shape_5,p:{x:163.125,y:52.575}},{t:this.shape_4,p:{x:163.125,y:52.575}},{t:this.shape_3,p:{x:115.875,y:178.175}},{t:this.shape_2,p:{x:115.875,y:178.175}},{t:this.shape_1,p:{x:59.6,y:301.975}},{t:this.shape,p:{x:59.6,y:301.975}}]},1).to({state:[{t:this.shape_3,p:{x:144.725,y:92.675}},{t:this.shape_2,p:{x:144.725,y:92.675}},{t:this.shape_1,p:{x:72.6,y:248.975}},{t:this.shape,p:{x:72.6,y:248.975}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(24.4,0,193,360.7);


(lib.os_mn12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFF900").s().p("AhvCBQhghfAAiFQAAhDAYg5IGHAAIAAGzQgrAMgwAAQiGAAhehfg");
	this.shape.setTransform(189.125,21.875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(230,253,0,0.149)").s().p("Eg5nAFsMByBgLkIARgEIv2i1IJBAAIHGCyIAsgKIAAALIgVAGIAMAEIgRgCIgEABIAVABIgbABMgkzANLIm/h2MAqqgLTMhi+AOjgEA5fgF0g");
	this.shape_1.setTransform(-166.35,55.225);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(230,253,0,0.2)").s().p("ArbFzIW3s+Iw7OXgAAsGpIKwt0IldN0gAH6F9IDitIIAANIg");
	this.shape_2.setTransform(128.375,63.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn12, new cjs.Rectangle(-535.1,-1,745,112.5), null);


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


(lib.hat = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4D31EF").s().p("AkOExQgNgHgVgpQgVgsgPg4QgniUAnheQAphnBqg7QBVgvBtgLQCogUBjBaQA+A3AWBqQAJAnAAAhQgBAegIAGQgQAMgygRQhLgag8gEQhbgGhNAVQhYAYgHAvIAAAIIAeBNIABAHQAAASgcAOQgdANgNgLIgcgqQgOgUgdANQgiAQAKAoQAEAVAOAlQACAXgQAIQgHADgGAAQgIAAgHgFg");
	this.shape.setTransform(36.0498,30.9589);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hat, new cjs.Rectangle(0,0,72.1,61.9), null);


(lib.hair_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AjPEVQgEgCgDgDIgDgDQgDgGACgFQgEAGgIACQgIADgGgDQgHgEgCgIQgBgJAGgFQgJAHgQAGIgHABQgCAAgDgEQgQgPADhQQAFgVgBgMIgDgfIgCgXQgBgfAHgWQAIgYARgdIAHgLIgmAAIAZgnQA5hTBNg6QAegXAZgJQAWgJAqgEQA3gEAvACQAjABAaAFQA8ALAXAdQAKALAHAUIANAgQAFAJAMALQAOAMAEAGQANATgIAQQAEAEABAGQACAHgEAFQgDAFgHgBQgHAAgCgGQAAAHgFAEQgGAEgGgBQgNgDgEgPQAAAGgGAEQgFADgGgCQgLgCgDgPQgGALgLgCQgMgBgCgMQgCAGgFAEQgGAEgGAAQgHAAgFgEQgFgEgCgGQgFAJgLAAQgMAAgEgJQgJAOgGADQgHADgEgEIgIgGIgEAAIgEADIgGAGQgDADgEgBQgGAAgEgHQgEgGgBgGQgIANgPABQgIAAgFgEQgHgFAAgHQgDAGgHADQgHADgHgBQgHgCgFgGQgFgFgBgHQgLAOgPAAQgIAAgFgGQgHgGACgIQgFAGgHABQgHACgHgCQgHgCgNgNQgMgKgIgBQgIgBgMAFQgLAGgEAIQgGALAAAcIABAQIAmAAIACAYQABAZAMAYQAIARASAcQAEAGgBAEQgBABgEADIgEADIgGgHIgNgKIgKgIQgFgKgDgFQgGgHgMgBQgMgBgKAFQgKAAgGAIQgFAIABAIQAAAFADALQAIAZAIAPQAEAIAFAGIALAOIAHAMQAEAFAHAEQAGAFAIADQAFABAKAAIAJAAIgQAiQgLATgGAGIgJAMQgDAHAAAIIAAABQgFAEgFAAIgKABQgIAGgHAAIgGgBg");
	this.shape.setTransform(30.0475,27.7345);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hair_3, new cjs.Rectangle(0,0,60.1,55.5), null);


(lib.hair_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A57C07").s().p("AkdDJQgLgCgYgIQAVAHASgRQgMAGgOgGQgIgDgOgLQATABASgHQgTABgMgPQATAKASgKQAGgCAEgEQALAFANgFQAQgIgCgXQgOglgEgVQgIgkAagQQgTAQAtBYQARAiAhAAQAHAAAGgCIgDAGIADAAIgCAEQgHALgUATQgLALgdAJQgXAHgIABIgKABQgMAAgOgEgAD2hbQgLgJgJgLQgbgnAFgVIACgJIAYAIIAVAHQACAgANAZQAIAOAKANQAOAQAKACQgggFgegXgAAIhqQgWgKgMgUQgDgGgGgOQgLgUgCgLIgBgGQATgEAUgCQgBANABAOQADAUAJARQAJAOANAMQAPAOANABQgZgCgTgKgAEWh6QgNgSgCgXQAQADAKgDIAAACIABAQQAFAdAjAWQghgCgTgagAg6h+QgDgJgLgGIgSgLIgSgRIgEgDQANgHASgFIAEAOQADAHAKAJQALAJADAHQAGAJgBAJQAAADgFAGIgEAIQgBgQgDgHgACUh2QAJgKgDgOQgCgMgJgLQgHgJgKgDIgUgFQgcgGgagQIArACQAoADAtAMIADATQACAQgEAOQgEASgMAIQgFADgKgBQgKgBgEACQAHgEAFgFg");
	this.shape.setTransform(32.975,20.4558);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hair_2, new cjs.Rectangle(0,0,66,40.9), null);


(lib.hair_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF4E00").s().p("AjmD3QgFgBgEgGQgEgFAEgEQgKAJgHAEQgOAEgHgJQgHgIAKgTQgGAEgJAAQgIAAgFgGQgGgGACgJQADgJAHgCIAIgBQAFAAADgCQALgEgCgTQgCgQgIgXIgOgnQgIgfAjgtQALgMAigkQAcgeAOgUIAng1QAXgeAXgRQAsgjBEgLQAwgIBPACQAjABATADQAeAEAVAMQAhASAQAgQAOAfgFAmQgCAVgJAKQgFAHgJADQgJACgHgEQgDgBgHgIQgGgGgFgBQgJgDgQAKQgQALgIgDQgIgCgIgOQgJgNgHgCQgLgCgOAQQgQASgKgBQgMAAgNgUQgOgTgNAEQgGACgHAKQgHAKgGACQgJACgRgLQgPgLgIAFQgEACgFALQgEALgFADQgHAEgJgGQgEgDgKgKQgMgMgSgGQgVgHgOAGQgKAFgDAKIgCAVIgIAzQgDAcAAAWQAAAIgDAeIgDgCQgNgKgHgRIgEgKQgGgKgLgCQgKgCgLADIgLAFQgJAJAAAWQAAALACAFIAEAKQAOAfAHALIAIAPQAFAJADADQAGAGALACQAPAFAMgEIABAAIgGAIIgMAYIgKANIgIANQgEAHgCAHQgFgCgDABQgEAAgIAIQgGAGgFAAIgDgBg");
	this.shape.setTransform(30.7281,24.7691);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hair_1, new cjs.Rectangle(0,0,61.5,49.6), null);


(lib.hair_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3D1607").s().p("AjtDrIgcgRQgbgTgPgeQgMgZgFgnQgFgnAWgvQAMgXAjg1QA2hRBQg8QAfgXAXgJQAWgIAqgEQA3gEAvACQAkABAZAFQA8ALAYAcQALAMAKAkQAKAjAMAMQANAfAEAQIAIArQAGAYANAMQgkgNgXgcQgGgGgZgpQgSgdgSgLQApAkgOBJQgOgVgggLQgXgIggABIg4AAQhAgEgJgiQAEAVgGATQgNgigXgcQAGAPgBARQgCARgIANQgEgRgMgOQgNgNgRgHQgSgHgZABQgeACgIAQQgGAMAAAbIACAnQACAaALAYQAFAMAXAjIABABIABAAIABACIADACIAAABIAGAFIAHAGQADADABAFQAAAEgDAGIgIAHIgIAFIgDACIgGABIgGgBQgEgBgDgEIgFgFIgIgHIgUgVIgBgBQgRgPgGgJIgKgQQgGgJgHgFQgIgFgJAAQgKABgIAFQgIAFgEAJQgEAJABAJQABAIAHAPQAKAcAEAGIALARQAQAWALAHQAMAHATACIgCAFIgHAQIgMAUIgBACQgHgCgPgJg");
	this.shape.setTransform(32.6045,24.5917);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hair_0, new cjs.Rectangle(0,0,65.2,49.2), null);


(lib.flatcar2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AAABIQAAgHACgFQAEgKAIgJQAIgKAPgMQAXgTAIgKQAJgMAAgKQAAgKgIgHQgHgHgMAAQgNAAgIAHQgHAIAAANIgSgCQABgUANgKQAMgLAUAAQAVAAAMALQAMAMAAARQAAAIgEAJQgDAIgIAIQgJAJgTAQIgUASIgHAKIBGAAIAAARgAg7BIIAAhvQgGAGgKAGQgLAGgIADIAAgRQAPgHALgKQALgKAEgJIAMAAIAACPg");
	this.shape.setTransform(222.825,91.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(6,1,1).p("AFVAUIgBAIIgDALQAAADgBACIgRBZQgGAfgCAQQgCALAAAEQAAAFAAAFQgDAPgKAJQgOAMgYAAIoBAAQhGAAAAguQAAgigMiBQgDgkgFgsIgTjAAFthjIgTBd");
	this.shape_1.setTransform(164.675,79.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1).p("AD1izQABACAAADQACAIAAAHADdgVQABAFAAAEIAAADQAAAMgBAOQgDAhgLAZQgZAzgqAeQgkAZg6gBQgogBgigNQgLgEgLgGQglgRgbgkQgYgegNglQgBADgBADQgDAIgGAEQgCABgCABQgEACgGAAQgBAAAAAAQgIAAgHgCQgJgDgIgHQgEgFgDgGQgKgQgHgOQgGgMgFgMQgDgIAAgIQgBgRANgR");
	this.shape_2.setTransform(168.9214,48.9042);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").p("AI1j2QAAAPgIAKQgJAKgLAAQgMAAgIgKQgIgKAAgPQAAgOAIgKQAIgKAMAAQALAAAJAKQAIAKAAAOgAJniQQASAFANgBQAigEgIgZQgCgGgHgGQAAAAgLgJQgPgNABgMALjj7QAAAOgIALQgJAKgLAAQgMAAgIgKQgIgLAAgOQAAgOAIgKQAIgKAMAAQALAAAJAKQAIAKAAAOgAK5h3QgXAMglACQgnABghgLQAIAWAWAMQASAJAYgBQAzgCAJgsgAH+gDQgKAOgKAWQgLAYgGARIgDABAFriWQgNAHgMgIQgKgGgEgYQgDgSARgDAjQDUQgbgIgggIQgtgMgtgLQiJghiEgXQgKgBgGgNQgCgEgBgFQgEgMAAgMQAAgJACgHQACgMAIgKQADgGAGgGQAJgIAJgCQAHgDAGABQCJArCNAuQATAGARAGQD5BSAXAUQAeAaATA1AFQgwIAAAAQAKgNAJgQQAJgPAJgVAlZEZQgDgBgEAAQgsgHgrgFQiKgRiCgHQgCAAgBAAQgOgBgJgVQAAgCgBgCQgGgRACgSQAAgFABgEQADgOALgNQACgCACgCQAMgMANABQCNAaCSAfQAOADAOADQBKAPA4AN");
	this.shape_3.setTransform(114.96,65.8844);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2,1).p("AhkBOIAAgBQAAgBABgBQAAgBAAAAQAAgBAAgBQAAAAABgBQAAAAAAgBQAAAAAAAAQAAgBABAAQAAgBAAgBQAAgBABAAIAAAAQAAgBAAAAIABAAIA4gsQABgBABAAQACgBACAAIARgGQABAAAAAAQBFgTBRAGQACAAACAAQAEAAADAAQADAAACABICAAgQADABACAAQACABACAAIASAAQAGgCADgCQAHgFAAgbQAAgegHgjQgUheg3gyQhZhQiWASQhhAKhMAqQheA1gmBcQgiBUAjCEQADAJACAJQAMAnAPAgQASAlAMAGQAMAHANgGQABAAACgBQAMgHgDgTQgMghgEgTQgGgcARgPQAFgEAGgDQABAAAAAAIABAAQACgBADgBQAFgDAFAAIACAAIAKADQAFACAEAGQARAZAGAJIADAEQABABAAAAIABAAQAAABABAAQABABABAAQAIADANgEQABAAACAAIABAAIAAgBIAHgDQABAAAAAAQAHgEAFgDQALgJABgKQAAgBAAgCQAAgBAAgDIAAAAQgBgBAAgBIAAgBQgCgHgFgLIgBgBQAAgBAAAAQgDgHgEgGQgLgTgBgPIABAAQAfgSA0gGQAzgGAZAIQALAEASAKQAOAGAOgBQACgBACAAQANgDARgIQAXgNAGgCQAXgIAagCQAbAAAWAHQAFACAEADQASAMgBAgQAAAFgBAGQgCAOgDAMIgKAXQgDAHgEAGQgBACgCADQgBAAAAAAQgGAJgLAGQgGADgHACQgRAFgTgDQgOgCgJgGQgPgIgQgYQgTgdgUABQgKAAgHAIIgEAGQAAABgBABQAAABAAAAQgBABAAAAQAAABAAAAIgFAPQgCAGgCAHIgGALIgGAGQgJAKgPAGQgXAKgZgDQgagDgRgSQgRgZgIgMQgDgEgDgDAhkBUIAAAAQAAgBAAgBIAAgBQAAgBAAgB");
	this.shape_4.setTransform(165.0498,27.494);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2,1,1).p("AF1BcQAUAAANgYQADgGAEgHQAHgUAAgZQAAgYgHgUQgEgHgDgGQgOgZgTAAAglAAQAAAyg4AjQg4AjhPAAQhPAAg4gjQg4gjAAgyQAAgxA4gjQA4gjBPAAQBPAAA4AjQA4AkAAAwg");
	this.shape_5.setTransform(246.3,91.85);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(1,1,1).p("AgXgdIAngPAAQAtIgngPAgXAAIAuAA");
	this.shape_6.setTransform(285.95,92.825);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").ss(3).p("ARJGFIBmAAQAwAAAigiQAigiAAgwIAAgvQAAgwgigiQgigigwAAIg4AAIgNgMQASgIAMgYQAMgZAAggQAAghgOgZQgNgagUgFIAAgBIgJAAQguAAglATQgkASgMAeQiDhZiTg2Qi9hEjJgFQgFgOgPgDQgLgCgJAFQgJAHgDAKQgJArgHAkADzhyQgYBzgHAtQgDAVAAAGQAAAJgDAEQgFAHgQAAIoBAAQgdAAgJgHQgGgEAAgJQAAgpgRivQgBgLgBgMQgOiRgHg2QAAgLgJgGQgJgHgLABQgKABgHAHQgGAHgBALQiiA3iJBUQgzAggsAiQiXgyicgxQgJgBgKAEQgIADgIAHQgHAGgEAHQgIALgCAMQgCAJAAAIQAAAHABAGQACAMADAJQACAEADAEQAGAJAKABQBvATCQAiIgNAOQhkgVhvgWQhfgSgDAAQgQgBgPAPQAAABgCABQgMAOgDAQQgBAEAAAFQgBAPADAPQABADABADQAEANAHAHQAHAJAKABQABAAACAAQB3AGCKAQQgfAwgRAzIgEAAQgwAAgiAiQgiAiAAAwIAAAvQAAAwAiAiQAiAiAwAAIB4AAQABgBAAAAAnlFmISiAAQAAgCAAgCQAAgBABgB");
	this.shape_7.setTransform(172.0389,91.9188);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(2).p("AOggJQgBAFAAAEQAAAiAlAYQAjAXAxABAOggJQAFgbAfgVQAlgYA0AAIAAA0IAAAdIAAAeIAAA0QgCAAgDAAAiHgHQAhAGAXgEQBYgRBnhSQgBgBgEgIIAAAAIgGgKQgDgFgEgIQgJgRgOgaIgCgCQgBgDgBgCQgDgFgDgEQgFAEhFAbQhCAaABAFQABABACAHQACAGgDABQgFADgCgLQgBgMgEgCQgCgCgGAAQgPABgBAIQAAAEADAGQABADgCACQgBADgDAAQgBAAgDgEQgKgSgFgIQgIgPgMgJQgCgCgDgDQAAgCAAgBQgBgHgDgJQgDgKgFgLQgKgSgLgPQgUgZgzgaQgSgMgMgGQgCAAgCgBQgSgIgHAHQhSBJghA+QgIAPgHAQAOggJQk/jdl7AAIgBAAACWAlQgBAAgBAAQg2gbgggGQgcgEgZADQgVADgaANQgRAIgdATQgeASgSAJIgCgxQAAgRgBgOACYiwIAjATIAXANADShqIgFgDIgZgOIg0gcIgCgCADKiBIg6ggACwAyQgBAAAAAAAQ4BuQgDgCgCgCIgbgYAPXBuIBgAAIABAAIA4AAQAtAAAfAgQAfAfAAAsIAAAvQAAAsgfAgQgfAfgtAAIhgAAAn0lyQihAwihBiIheBAAieiuQgrgqgZgRQgvghgrARQgnAQgDAoQgEAjAYAlQApBDCCAnQARAFAPADAvehfIgWAVAv8FzIhzAAQgsAAgggfQgfggAAgsIAAgvQAAgsAfgfQAgggAsAAIAJAAAwwAAQgiAwgRA1QgCAEgBAFIADAAIBLAAAofFUISdAAAKCDIIyFAA");
	this.shape_8.setTransform(178.275,92.825);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#AE6832").s().p("AhNDSQgJgSgMgPQgTgZgzgaIgegSIgEgBIAAgBQAJgMAKgRQAIgPAJgUQgEACgGAAIgBAAQgLAAgJgEIAAgBQgHgDgFgEIgHgLIgRgdQgLgZgDgQQgBgRANgRIAFgCIAIgCIADAAIABAAIAKACQAFADAEAGIAXAhIADAFIABABIABAAIABABIACABQAIADAMgDIABgBIAAAAIACAAIAAAAIABgBIABAAIAAAAIAHgDIABgBIAMgHQALgIABgKIAAgDIAAgEIAGAHIAZAlQARARAbAEQAZACAWgKQAPgFAJgKIAGgHIAGgKIAAgBIAEgMIAFgPIAAgBIABgBIAAgBIABgDIAEgGQAHgHAKgBQAUAAATAdQAQAXAPAJQAJAGAOACQATACARgEIANgGIABAJIAAADQAAANgBANQgDAhgLAZQgZAzgqAeQgkAZg6gBQgogBgigNQgLgEgLgGQglgRgbgkQgYgegNglIgCAGQgDAIgGAEIgEACIAEgCQAGgEADgIIACgGQANAlAYAeQAbAkAlARQALAGALAEQgKAPgKAWQgLAYgGARIgDABIgJgVgAA4BJQASAJAYAAQAzgCAIgtQgWAMglACQgnACghgLQAHAWAXALgABlAPIAFgBIAAAAQAcgCAAgQIgCgJQgCgGgGgGIgMgKQgOgLAAgMIAAgBIAAABQAAAMAOALIAMAKQAGAGACAGIACAJQAAAQgcACIAAAAIgFABIgBAAIgBAAQgIgBgKgCIgBAAIgEgBIgBgBIABABIAEABIABAAQAKACAIABIABAAIABAAgAi7AIQAFAAAFgDIABgBIgBABQgFADgFAAIgBAAIgBAAQgGAAgFgEQgLgGgEgYIAAgEQAAgOAPgDQgPADAAAOIAAAEQAEAYALAGQAFAEAGAAIABAAIABAAgAiLiSIAAAAIAAgCIAAgCIAAgBIABgCIAAgBIAAgBIABgBIAAgBIAAgBIABgBIAAgBIABgBIAAgBIAAgBIABAAIA4gsIACgBIAEgBIARgFIABgBQBFgTBRAFIAEABIAHABIAFAAICAAhIAFABIABAFIACAPIgIgEQgWgIgcABQgaABgXAJIgcAOQgSAJgMACIgFABQgOACgOgHQgSgJgLgEQgXgJg1AHQg0AFggATIAAgCg");
	this.shape_9.setTransform(168.9214,50.3145);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#0033FF").s().p("AnsI1QgFhohLhMQgTg1gegZQgYgUj5hTIBfhAQCghiChgvIAUC/IAIBQQALCBAAAiQAAAuBHAAIIBAAQAYAAANgLQAKgKADgPIAAgKIACgOIABAAIAIgvIARhZIABgGIACgLIACgHIAFADIAAgeIATheQF7AAE/DdIgBAKQAAAiAlAYQAjAXAyABQgygBgjgXQglgYAAgiIABgKQAFgbAfgVQAlgYA1AAIAAA0IAAAeIAAAeIAAA0IgFAAIAbAYIAEAEIhgAAQg7gyhPAAQhaAAg/A/QgjAjgPAqgAFTEOQg4AjAAAyQAAAyA4AjQA4AjBPAAQBPAAA4gjQA4gjAAgyQAAgxg4gkQg4gjhPAAQhPAAg4AjgAMxE6QgBAAAAABQgBAAAAAAQAAABgBAAQAAABAAAAIAABHQAAAAAAABQABAAAAABQAAAAABABQAAAAABAAQACACADAAIAFgCQABAAAAAAQABgBAAAAQAAgBABAAQAAgBAAAAIAAhHQAAAAAAgBQgBAAAAgBQAAAAgBAAQAAgBgBAAQgCgCgDAAQgDAAgCACgAMXE6QAAAAgBABQAAAAgBAAQAAABAAAAQAAABAAAAIAABHQAAAAAAABQAAAAAAABQABAAAAABQABAAAAAAQACACAEAAQADAAACgCQAAAAABAAQAAgBAAAAQABgBAAAAQAAgBAAAAIAAhHQAAAAAAgBQAAAAgBgBQAAAAAAAAQgBgBAAAAQgCgCgDAAQgEAAgCACgAL9E6QAAAAAAABQgBAAAAAAQAAABAAAAQAAABAAAAIAABHQAAAAAAABQAAAAAAABQAAAAABABQAAAAAAAAQADACADAAQADAAACgCQABAAAAAAQABgBAAAAQAAgBABAAQAAgBAAAAIAAhHQAAAAAAgBQgBAAAAgBQAAAAgBAAQAAgBgBAAQgCgCgDAAQgDAAgDACgALkE6QgBAAAAABQAAAAgBAAQAAABAAAAQAAABAAAAIAABHQAAAAAAABQAAAAAAABQABAAAAABQAAAAABAAIAFACIAGgCQABAAAAAAQAAgBAAAAQABgBAAAAQAAgBAAAAIAAhHQAAAAAAgBQAAAAgBgBQAAAAAAAAQAAgBgBAAQgDgCgDAAQgCAAgDACgALKE6QAAAAgBABQAAAAAAAAQgBABAAAAQAAABAAAAIAABHQAAAAAAABQAAAAABABQAAAAAAABQABAAAAAAQADACADAAQADAAACgCQABAAAAAAQABgBAAAAQAAgBAAAAQAAgBAAAAIAAhHQAAAAAAgBQAAAAAAgBQAAAAgBAAQAAgBgBAAQgCgCgDAAQgDAAgDACgAxNHbIAAgJQASg1AhgxIBYALIgCAJQgpApgUAygAlwHBQgdAAgJgHQgGgEAAgJQAAgpgRiwIAPgfQAhg+BThJQAHgHASAIIAEABIAeASQAzAaATAZQAMAPAJASIAJAVQADAJAAAHIAAADIAGAFQALAJAJAPIAPAaIADAEQABAAABAAQAAAAABgBQAAAAABgBQAAAAAAgBQACgCgBgDQgDgGABgEQABgIAPgBQAFAAACACQAFACABAMQABALAGgDQACgBgBgGIgDgIQgCgFBBgaQBHgbAFgEIAIAQIABABIADAGIABABIAAAAIAPAbIAFAJIAHAMIAGAKIAAAAIAFAJQhnBShZARQgXAEghgGIACAgIACAxIAwgbQAdgTARgIQAZgNAWgDQAYgEAcAFQAhAGA2AbIABAAQgDAVAAAGQAAAJgDAEQgFAHgQAAgAk8DzQApBDCDAnQAQAFAPADQgPgDgQgFQiDgngphDQgUggAAgfIAAgJQADgoAogQIAAAAQAOgGAPAAIAAAAIABAAQAbAAAdAUIAAAAIABABIACABQAZARArAqQgrgqgZgRIgCgBIgBgBIAAAAQgdgUgbAAIgBAAIAAAAQgPAAgOAGIAAAAQgoAQgDAoIAAAJQAAAfAUAggAvdEiIAWgVIBZAWIA8ARQgWADgTAHIiCgcgAlfgOQgMgHgSglQgPgggMgmIgFgTQgjiEAihVQAmhcBeg0QBMgqBigLQCVgRBZBQQA3AxAUBfQAHAjAAAdQAAAcgHAFQgDADgGABIgSAAIgEAAIgFgBIiAghIgFAAIgHgBIgEgBQhQgFhGATIgBABIgRAFIgEABIgCABIg4AsIgBAAIAAABIAAABIgBABIAAABIgBABIAAABIAAABIgBABIAAABIAAABIgBACIAAABIAAACIAAACIAAAAIAAACIAAABQABAOALAUIAHAMIAAABIABABQAFALACAIIAAABIABABIAAABIAAAEIAAADQgBAKgLAIIgMAHIgBABIgHADIAAAAIgBAAIgDABQgNAEgIgDIgCgBIgBgBIgBAAIgBgBIgDgFIgXghQgEgGgFgDIgKgCIgCAAQgFAAgFACIgGACIgBABQgGADgFAEQgRAPAGAbQAEAUAMAhQADASgMAIIgDABQgGACgGAAQgHAAgGgDg");
	this.shape_10.setTransform(176.025,56.3179);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFE938").s().p("ABPB0Ih4ADIAVgOIi8g0ICeAPIglgXIBkAXIgSgWIByAfQgBAEgBAFQAAAPADAPIACAGIgxAGgACggkIh6gIIAWgMIizhHICZAfIgigaIBiAgIgRgYIB/AwQgHALgDAMIgBARIg3ABg");
	this.shape_11.setTransform(29.85,75.525);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#DF6020").s().p("ABDCKIiIARIAhgfIh3gKIAcgVIiLgqICwgIIgngmIB4AmIgTgfIBVAeIgJgkIBtAtIgCACQgMAOgDAQIhzgfIATAWIhjgXIAkAXIidgPIC6A0IgUAOIB4gDIgPAMIAwgGQAEANAHAHQAHAJAKABIADAAIgBABIh6AMgAB/AMIATgeIiLADIAlgbIh0gWIAcgSIiFg3ICwAIIgjgpIBzAyIgQghIBSAmIgFgkIB/BEQgIADgIAHQgHAGgEAHIh/gwIAQAYIhiggIAiAaIiZgfICzBHIgWAMIB6AIIgRALIA2gBIABANQACALADAJg");
	this.shape_12.setTransform(26.725,74.925);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#A0A0A0").s().p("AGECMQhRhRhzAAQgaAAgYAFIg7gRIhZgXQiJgfiEgYQgKgBgGgMQgCgFgBgFQgEgMAAgMQAAgIACgIQACgMAIgKQADgGAGgGQAJgHAJgDQAHgDAGABQCJArCMAuIAkAMQD5BRAXAVQAfAZATA1IgBgBgAgBCDIhXgMQiKgRiCgHIgDAAQgOgBgJgVIgBgEQgGgRACgSQAAgEABgEQADgOALgMIAEgFQAMgMANABQCNAZCSAfIAcAGICBAcQg1ASgrAoIgGgBg");
	this.shape_13.setTransform(79.885,80.75);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#BCBEC0").s().p("AM5CZQgxAAgigiIgLgNIgDgFQgTgcAAgkQAAgrAdghIAEgFQAigiAwAAIABAAQAwgBAiAjQAiAiAAAvQAAAwgiAiQgGAGgHAFQgdAWglABIgDAAgALRAlQABASAHATIABAAQAEAOALANIAFAFIACADQARARATAHQATAHASAAIADAAQARgBARgGIAOgHQALgHAKgKQAQgQAIgTQAGgRABgUQgBgUgGgRQgIgSgQgQQgQgQgTgIIAAAAQgTgIgSAAIgIABQgPABgOAGIAAAAQgRAHgOAMIgFAFQgQAQgGASIgBAAQgHATgBASgAtMBlQgOgEgMgFQgRgKgPgPQgmgmAAg1QAAg0AmgmIABgBQAlglA1AAQAaAAAWAJQAYAJATAUQAmAmAAA0QAAAogVAgQgIAKgJAJQgaAZggAJQgQADgRAAQgRAAgQgDgAtUiCIAAABQgUAHgRAQIgCACQgSASgIAVQgJAUABAVQgBAXAJASQAIAVASASQAOAPAQAHIAJAFQAVAHAUABQAUgBAVgHQAVgJATgSQANgOAIgRIAEgIIABAAQAIgSgBgXQABgVgIgUIgBAAQgIgVgRgSQgLgKgNgHQgIgFgIgDIAAgBQgVgHgUgBQgUABgVAHgAMvBBQgGgDgFgEQgJgJAAgMQAAgMAJgJIAEgEQAHgEAKAAQAMgBAJAJQAJAJAAAMQAAAMgJAJQgJAIgMAAQgFABgFgCgAtCAAQgKgKAAgOQAAgIAEgHQACgEAEgDQAJgKAOAAQANAAAKAKQAEADACAEQAEAHgBAIQABAOgKAKQgKAJgNAAQgOAAgJgJg");
	this.shape_14.setTransform(180.3,116.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#666666").s().p("AM4CLQgSAAgSgHIAIhDIhDAIIgBAAQgHgTAAgSQAAgSAHgSIABAAIBDAHIgIhBIAAgBQAOgFAOgCIAIAAQATAAASAHIAAABIgIBBIBEgHQAGAQAAAUQAAAUgGARIhEgIIAIBDQgRAHgRAAIgDAAgAMnAMIgDADQgJAJAAAMQAAAMAJAJQAEAFAHACQAEACAFAAQANAAAIgJQAJgJAAgMQAAgMgJgJQgIgIgNAAQgKAAgHAFgAtUBSIAJhKIhLAIQgIgSAAgWQAAgVAIgUIBLAJIgJhKIAAAAQAUgIAUAAQAVAAAVAIIAAAAIgJBKIBKgJIAAAAQAIAUAAAVQAAAWgIASIAAAAIhKgIIAJBKQgVAIgVAAQgUAAgUgIgAtCgvQgFAEgBAEQgEAGgBAJQAAAOALAJQAIAJAOAAQAOAAAKgJQAJgJAAgOQAAgJgEgGQgCgEgDgEQgKgKgOAAQgOAAgIAKg");
	this.shape_15.setTransform(180.35,116.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.lf(["rgba(0,0,0,0.51)","rgba(0,0,0,0)"],[0,1],42,-7.3,42,7.3).s().p("AsgBJIAAgBQBhgJBHhGQAdgdATghISiAAIAAgDIACAAQAPAuAlAkQA8A9BVACg");
	this.shape_16.setTransform(181.9125,134.675);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#414042").s().p("AQQESQAVgrAAg0QAAhZg/hAIgPgOIBgAAIABAAIA4AAQAtABAfAgQAfAeAAAtIAAAvQAAAsgfAgQgfAfgtAAgAxvESQgsAAgggfQgfggAAgsIAAgvQAAgtAfgeQAgggAsgBIAJAAIADAAIBLAAQgUAxAAA4QAABZAwBEgAofDzQAdg5AAhFIgBgPISFAAQgNAkAAApQAAAiAJAegADNjOIgZgOIg0gdIgCgBIAMgEQAEgCACgDIAAgCIAAgEQABgCACgCIAEgEIABAAIAjATIAXANIAAAHIAAABIAAAdgADKjiIg6ghg");
	this.shape_17.setTransform(178.275,102.55);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#700707").s().p("AgjAPQgWgMgIgVQAhALAmgBQAlgCAXgMQgJArgzACIgCAAQgWAAgRgIg");
	this.shape_18.setTransform(178.075,56.1763);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#3D1607").s().p("AgGBHIgZgPQgKgHgIgJQAMgIgCgSQgMgggEgUQgGgbARgPQgDAEABAHQgCAGAAAHQABAHAGANQAKAZADAGIAJAMIAAABQAGALAIAIQAGAHAJADQAJAEANABIgBAFIgHAOIgKASIgBACQgHgCgMgIgAAKAlIAAAAgAgFAbQAFAEAFADIABABIAEACQgJgDgGgHgAA3gpIADAAIgCAAg");
	this.shape_19.setTransform(148.5592,50.825);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AA5EqQg4gkAAgyQAAgxA4gjQA4gjBQAAQBPAAA4AjQA3AjAAAxQAAAyg3AkQg4AjhPAAQhQAAg4gjgAl2kMQgIgKAAgOQAAgOAIgLQAIgKAMAAQALAAAJAKQAIALAAAOQAAAOgIAKQgJALgLAAQgMAAgIgLgAlokwQgEAFAAAGQAAAHAEAEQAEAFAGAAQAGAAAEgFQAEgEAAgHQAAgGgEgFQgEgFgGAAQgGAAgEAFgAjIkRQgIgKAAgPQAAgOAIgKQAIgKAMAAQALAAAJAKQAIALAAANQAAAPgIAKQgJAKgLAAQgMAAgIgKgAi6k1QgEAEAAAHQAAAGAEAFQAEAFAGAAQAGAAAFgFQAEgFAAgGQAAgHgEgEQgFgFgGgBQgGABgEAFgAlcksQAAgEADgBQAEABAAAEQAAAEgEAAQgDAAAAgEgAiukyQAAgEAEAAQADAAAAAEQAAAEgDAAQgEAAAAgEg");
	this.shape_20.setTransform(204.175,70.55);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("rgba(43,201,239,0.498)").s().p("AhiBXQgcgDgRgRIgZglIgHgJIAAgBQgCgHgFgLIgBgBIgBgDIgBgBIgRgrIABAAQAfgSA0gGIAEAAIADgBIAFAAIAcgCIAAAAIAAAAQAWAAANAEIABABIAAAAIABAAQALAEASAKQALAEAKABIACAAIAAAAIACAAIACAAIAEgBQANgDARgIIAdgPQAXgIAagCIABAAIACAAIAAAAIABAAQAYAAAUAHIABAAQAFACAEADQARALAAAcIAAAFIgBALIgFAZIAFgZIABgLIAAgFQAAgcgRgLQgEgDgFgCIgBAAQgUgHgYAAIgBAAIAAAAIgCAAIgBAAQgaACgXAIIgdAPQgRAIgNADIgEABIgCAAIgCAAIAAAAIgCAAQgKgBgLgEQgSgKgLgEIgBAAIAAAAIgBgBQgNgEgWAAIAAAAIAAAAIgcACIgFAAIgDABIgEAAQg0AGgfASIgBAAIAAAAQAggTA0gGQA1gGAYAIQALAEASAKQANAGAOgBIAFgBQAMgCASgJIAcgPQAXgIAagBQAcgBAWAHIAIAFQASAMgBAhIgBAKQgCAOgDAMIgKAXIgHANIgDAFIgBAAQgGAIgLAGIgNAFQgRAFgTgDQgNgBgKgHQgPgIgPgYQgUgcgTAAQgLAAgGAJIgEAGIgBACIAAABIgBABIAAABIgFAPIgEANIAEgNIgEAMIAAABIgGALIgGAGQgJAKgOAFQgTAIgTAAIgKgBgAhVgRQgIAKAAANQAAAPAIAKQAJAKALAAQAMAAAIgKQAJgKAAgPQAAgNgJgKQgIgKgMAAQgLAAgJAKgABYgWQgIAKAAANQAAAOAIALQAJAKALAAQAMAAAIgKQAJgLAAgOQAAgNgJgKQgIgKgMAAQgLAAgJAKgAjKgug");
	this.shape_21.setTransform(175.2026,40.5952);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#EAB283").s().p("AjPAvIAAAAIgLgWIARAfIAHAKQgHgHgGgMgAgVAZQgbgDgRgSIgZgkIgGgHIAAAAIgBgCIAHAJIAZAkQARARAcADQAXADAYgKQAOgFAJgKQgJAKgPAGQgTAIgSAAIgKgBgAC7AGQgOgCgJgFQgPgIgQgYQgTgdgUABQgKAAgHAIQAHgIALgBQATgBAUAdQAPAYAPAIQAKAGANABQATADARgFIANgEIAAABIgNAEQgLADgMAAIgNgBgAjrgdQAAgHACgFQAFgEAGgDIABAAIABAAIgBAAIAGgCIgFACQgNAQABASQgDgJAAgGgAhpg+IgBgDIABAEIAAgBg");
	this.shape_22.setTransform(167.4458,46.875);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFF200").s().p("AgXAeIAAgeIAAgdIAAg0QAUAAANAYIAGANQAIAUgBAYIguAAIAuAAQABAZgIAUIgngPIAnAPIgGANQgNAYgUAAgAgXgdIAngPgAAXAAg");
	this.shape_23.setTransform(285.95,92.825);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AOMIDIgJAAQhUgCg8g9QglglgPgvIgBgBIgBABIAAAEIyiAAQgTAhgdAdQhHBHhhAJIgbABQhzAAhRhRQgPgQgNgQIgBACIh4AAQgwAAgigjQgighAAgwIAAgvQAAgwAigjQAighAwAAIAEAAQARgzAfgxQiKgRh3gGIgDAAQgKAAgHgJQgHgHgEgNIgCgGQgDgPABgOQAAgFABgFQADgQAMgNIACgDQAPgOAQABIBiASIDTAqIANgOQiQghhvgUQgKgBgGgJIgFgIQgDgIgCgMIgBgOIACgQQACgNAIgLQAEgHAHgGQAIgHAIgDQAKgDAJAAQCcAxCXAyQAsgiAzgfQCJhVCig3QABgKAGgIQAHgHAKgBQALgBAJAHQAJAGAAALQAHA2AOCRIACAXQARCvAAAqQAAAIAGAEQAJAHAdAAIIBAAQAQAAAFgHQADgEAAgIQAAgHADgUQAHguAYhyIAZANIgCAHIgBAEIgDANIgRBYIgIAvIgCAPIAAAKQgDAOgKAKQgNAMgYAAIoBAAQhHgBAAgtQAAgjgLh/IgIhRIgUjAQihAwigBiIhfBBIgjgMQiNguiJgrQgHgBgHADQgJACgJAIQgFAGgEAFQgHALgDAMQgBAHAAAIQAAANADALQABAFADAFQAFANALABQCDAXCKAhIgWAVIgcgFQiSgfiNgbQgOAAgMAMIgEAEQgLANgCAOQgCAEAAAFQgBASAGARIABADQAIAWAOABIADAAQCCAGCKARQghAygSA1IgDAIIgJAAQgsAAgfAgQggAfAAAtIAAAvQAAAsAgAfQAfAfAsABIB0AAQgwhFAAhYQAAg4AUgxQAUgxApgpIAJgIQArgnA1gTQATgGAWgEQAYgFAaABQBzAABQBQIABABQBLBLAFBoIAAAPQAABFgcA4ISdAAQgKgdAAgjQAAgpAOgjQAPgqAjgjQA/g+BagBQBPABA7AxIAOANQA/BAAABZQAAA0gVAsIBhAAQAsgBAggfQAfgfAAgsIAAgvQAAgtgfgfQgggggsAAIg5AAIgFgEIgagXIAFAAQATAAAOgZIAGgNQAIgTAAgZQAAgZgIgTIgGgOQgOgYgTAAQg1AAglAYQgfAVgFAaQk/jbl7gBIAAAAIgTBdIAAgGIgYgOIAQhPQADgKAJgHQAJgFALACQAPADAFAOQDJAFC9BEQCTA2CDBZQAMgeAkgSQAlgTAuAAIAJAAIAAACQAUAFANAZQAOAZAAAiQAAAggMAYQgMAYgSAIIANANIA4AAQAwAAAiAhQAiAjAAAwIAAAvQAAAwgiAhQgiAjgwAAIhmAAQgOAZgXAXQg+A+hYABIgCAAgAM5DZIgFAGQgdAgAAAsQAAAkAUAcIADAFIALANQAiAjAxgBIACAAQAmgBAdgVQAHgFAGgHQAigiAAgwQAAgwgigiQgjgigvAAIgBAAQgwAAgiAigAszCSIAAABQgmAmAAA1QAAA2AmAmQAPAPARAJQAMAFAOAEQAPAEASAAQARAAAQgEQAggIAagZQAJgJAHgLQAWgfAAgpQAAg1gmgmQgTgTgYgKQgWgIgagBQg1ABgmAkgAOpFJIBDAHQgIAUgQAPQgKAKgLAHIgPAIgANDFzIgCgDIgFgFQgLgNgFgOIBDgHIgIBDQgUgIgQgRgAq4EPIBKAIIgEAJQgIAQgOAOQgSATgVAIgAsKFVQgRgIgOgPQgRgRgJgWIBLgIIgJBKIgJgEgAOwDMQAUAHAQAQQAQAQAIATIhDAIgAMsEGQAHgTAQgQIAFgEQAOgNARgGIAIBCgAqvCFQAIACAIAGQAMAGALALQASARAIAWIhKAJgAtDDFQAJgWARgRIADgDQARgPAUgHIAJBJgAR2CFIgFgEIAFAEgANZAyQgBgBAAAAQgBgBAAAAQgBgBAAAAQAAAAAAgBIAAhGQAAAAAAAAQAAgBABAAQAAgBABAAQAAgBABAAQACgCADAAQADAAACACQABAAAAABQABAAAAABQAAAAAAABQABAAAAAAIAABGQAAABgBAAQAAAAAAABQAAAAgBABQAAAAgBABIgFABQgDAAgCgBgAM/AyQgBgBAAAAQAAgBgBAAQAAgBAAAAQAAAAAAgBIAAhGQAAAAAAAAQAAgBAAAAQABgBAAAAQAAgBABAAQACgCAEAAQADAAACACQAAAAAAABQABAAAAABQAAAAAAABQABAAAAAAIAABGQAAABgBAAQAAAAAAABQAAAAgBABQAAAAAAABQgCABgDAAQgEAAgCgBgAMlAyQAAgBgBAAQAAgBAAAAQAAgBAAAAQAAAAAAgBIAAhGQAAAAAAAAQAAgBAAAAQAAgBAAAAQABgBAAAAQADgCADAAQADAAACACQABAAAAABQABAAAAABQAAAAAAABQABAAAAAAIAABGQAAABgBAAQAAAAAAABQAAAAgBABQAAAAgBABQgCABgDAAQgDAAgDgBgAMMAyQgBgBAAAAQgBgBAAAAQAAgBAAAAQAAAAAAgBIAAhGQAAAAAAAAQAAgBAAAAQAAgBABAAQAAgBABAAQADgCACAAQADAAADACQAAAAABABQAAAAAAABQAAAAABABQAAAAAAAAIAABGQAAABAAAAQgBAAAAABQAAAAAAABQgBAAAAABIgGABIgFgBgALyAyQAAgBgBAAQAAgBAAAAQgBgBAAAAQAAAAAAgBIAAhGQAAAAAAAAQAAgBABAAQAAgBAAAAQABgBAAAAQADgCADAAQADAAACACQABAAAAABQAAAAABABQAAAAAAABQAAAAAAAAIAABGQAAABAAAAQAAAAAAABQgBAAAAABQAAAAgBABQgCABgDAAQgDAAgDgBgACqhaIgGgJIgHgOIgYgqIgBgDIABADIAYAqIAHAOIgHgNIgFgIIgPgbIAAgBIgBgBIgDgFIgBgCIAAgCIgCgFIACgFQAKgNAHgTQAGgRAEgFQAJgKAOAAIABAAIAEgHQAGgJALgEQALgDAKAFQAKAGAEALQADALgGAKIgEAIIAAAEIAAABIAAACIgBAAIgEAEIgCACIAAABIgBABQAAACACAFQACAIgHAGIgEAEQgBACABAGIAAABIgDADIAAAAIgFADQgCACAAADIAAADIgBADQgBADgFABIgMAFIADABIgVAmgAgmnhQgEgEAAgIQAAgGAEgFQAEgEAGgBQAFABAFAEQAEAFAAAGQAAAIgEAEQgFAEgFAAQgGAAgEgEgAgbn0QAAAEAEABQAEgBAAgEQAAgEgEAAQgEAAAAAEgACHnmQgEgFAAgGQAAgIAEgEQAEgFAGAAQAGAAAEAFQAEAEAAAIQAAAGgEAFQgEAFgGgBQgGABgEgFgACTn5QAAADADAAQAEAAAAgDQAAgFgEAAQgDAAAAAFg");
	this.shape_24.setTransform(172.0389,90.5);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FF0000").s().p("AqZFTIAEgIIAAAIgAoLDwIAHABIgIAIgAKYCCIABgDIgCALIgBAGIACgOgADHjmQAIACAOgDIACgBIgBABIAAAAIgCAAIgBABIgLABQgFAAgEgBgACUkbIgDABIgIACQAGgCAFgBgADwkwQgLgUAAgOIARArIAAAAIABADIgHgMg");
	this.shape_25.setTransform(132.1,69.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatcar2, new cjs.Rectangle(0,-1.1,311.7,143.1), null);


(lib.flatcar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AgZghIArgQAgZAAIAzAAAASAyIgrgQ");
	this.shape.setTransform(285.9417,92.8341,0.8932,0.8932);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(6,1,1).p("AF+AXIgCAIIgCAMQgZB4gFAnQgCAMAAAEQAAAGAAAFQgDARgMALQgPANgbAAIo+AAQhPAAAAg0QAAgmgNiQQgEgogFgyIgWjXAGZhvIgVBo");
	this.shape_1.setTransform(164.6649,79.7708,0.8932,0.8932);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").p("AM8kZQAAAQgKALQgJAMgNAAQgNAAgKgMQgJgLAAgQQAAgQAJgLQAKgMANAAQANAAAJAMQAKALAAAQgAJ5kTQAAAQgKALQgJAMgNAAQgNAAgKgMQgJgLAAgQQAAgQAJgLQAKgMANAAQANAAAJAMQAKALAAAQgAKwiiQAUAHAPgCQAmgEgJgcQgCgHgHgHQgBAAgMgKQgRgOABgOAMMiGQgZAOgqACQgrACglgNQAIAZAZANQAVAKAagBQA5gCAKgygAGWioQgOAIgNgJQgMgHgFgbQgCgUATgEAF4g2IAAAAQALgOALgTQAJgQAKgXAI7gDQgLAQgLAYQgNAbgGATIgEABAjpDuQgegJgkgKQgzgNgygMQiagliTgaQgLgCgHgOQgCgEgCgGQgEgNABgOQAAgJABgJQADgNAIgMQAEgGAHgGQAKgJAKgDQAHgDAIABQCZAwCeA0QAVAGATAHQEWBcAbAWQAhAdAVA7AmCE6Qg2gIg0gGQiagTiSgIQgCAAgBAAQgQgBgJgYQgBgCgBgCQgGgTABgVQAAgEACgFQADgQAMgOQACgDADgCQANgNAPAAQCeAeCjAiQAQAEAQADQBTARA+AO");
	this.shape_2.setTransform(114.9671,65.8901,0.8932,0.8932);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1).p("AETjJQABADAAAEQACAIAAAIAD4gXQABAFAAAFIAAADQAAAOgBAPQgEAlgMAcQgbA5gwAiQgoAchBgCQgtgBgmgOQgNgFgLgGQgqgUgfgoQgaghgPgqQgBAEgBADQgEAJgGAFQgCABgCABQgFACgHAAQgKAAgIgCQgKgDgIgJQgFgFgEgGQgKgSgIgRQgHgNgGgNQgEgJAAgJQgBgTAPgT");
	this.shape_3.setTransform(168.9048,48.8936,0.8932,0.8932);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(2,1).p("AhwBeIAAgBQAAgBAAgBIAAgBQAAgBAAgBQAAgBAAgCQAAgBABgBQAAAAAAgBQAAgBAAgBQAAAAABgBQAAAAAAgBQAAAAAAAAQAAgBABgBQAAgBAAAAQAAgBABAAIAAgBQAAgBAAAAQAAAAABAAIA/gxQADgBAEgCIATgGQABAAAAAAQBNgVBbAGQACAAADABQAEAAAEAAQACAAADAAICPAlQADAAADABQACAAACAAIAUAAQAHgBAEgDQAHgGABgeQAAghgIgnQgXhqg+g3QhjhaioAUQhtALhVAvQhpA7gqBnQgnBeAoCUQAOA4AWAsQAUApANAHQANAIAPgGQABgBACgBQANgIgCgVQgOglgEgVQgHgfATgRQAFgEAHgEQABAAAAAAIABAAQADgCADgBQAGgCAGAAIABAAIALACQAGADAFAHQATAcAGAJIAEAFQABABAAABIABAAQAAAAABABQAJAFARgFQACAAABgBQABAAABAAIAHgEQABAAAAAAQAIgEAGgEQAMgKABgLQAAgCAAgBQAAgCAAgDAhwBeIABAAQAjgVA5gGQA6gHAcAJQAMAFAUAKQAQAHAPgBQADgBADAAQAOgDATgKQAagNAGgDQAagJAdgCQAfgBAYAJQAGACAEADQAUAOgBAjQAAAGgBAGQgCAQgEAOIgKAaQgEAHgEAHQgCADgDADQgHAKgMAGQgHAEgIACQgTAGgVgDQgPgCgLgHQgRgKgRgaQgWghgWABQgQABgHAPQgBABgBACQAAAAAAABIAAAAQgFALgGAWIgHAMIgGAHQgLALgQAHQgaALgcgDQgdgEgTgTQgTgcgKgOQgDgEgDgEIAAAAQgBgBAAgBIAAgBQgCgJgGgMIgBgBQAAgBAAAAQgEgHgEgHQgMgWgBgQg");
	this.shape_4.setTransform(165.0667,27.5031,0.8932,0.8932);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2,1,1).p("AgpAAQAAA3g/AoQg+AohZAAQhZAAg+goQg/goAAg3QAAg3A/gnQA+goBZAAQBZAAA+AoQA/AoAAA2gAGiBnQAWAAAPgbQAEgHADgIQAIgWAAgcQAAgbgIgWQgDgIgEgHQgQgbgVAA");
	this.shape_5.setTransform(246.2828,91.8516,0.8932,0.8932);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(2).p("AS5DCIA/AAQAyAAAjAkQAjAjAAAxIAAA1QAAAxgjAkQgjAjgyAAIhsAAAQPA8QAFgfAjgXQApgaA7AAIAAA5IAAAiIAAAiIAAA6QgDAAgCAAAixh8QAAgCAAgBQgBgIgEgKQgDgLgGgMQgLgVgMgRQgWgbg5geQgVgNgNgGQgCgBgDgBQgUgJgHAIQhdBSgkBFQgJARgJASAixh8QgxgugbgUQg1glgwATQgsASgEAtQgDAnAaAqQAuBKCSAsQATAFAQAEQAlAGAagFQBjgSB0hbQgBgCgFgIIAAgBIgHgLQgDgGgEgIQgLgTgQgdIgBgDQgCgDgBgCQgDgFgEgGQgFAFhOAfQhKAcACAGQAAACADAHQACAGgDACQgGADgCgMQgBgOgFgCQgDgCgFAAQgRABgCAJQAAAEAEAIQAAADgBACQgCADgDAAQgBAAgDgEQgLgUgGgKQgJgQgNgKQgDgDgDgDgACqh+IAnAWIAbAOADsgwIgGgDIgcgPIg7ggIgCgCADihKIhBgkAQPA8Qllj2mpAAIAAAAADFB/QgBAAAAAAACoBxQgBAAgBgBQg8gdglgHQgfgGgbAEQgYAEgdAPQgUAJggAUQgiAUgTALIgDg3QgBgTgBgQAS5DCQgEgDgDgCIgCgCIgagYARMDCIBsAAIABAAAQPA8QgBAFAAAGQAAAnApAaQAnAaA4ABAnUnmQAEAAADABAxVgkIgYAYAoxlYQizA2i0BuIhqBIAyxBGQglA3gUA7QgCAFgBAFAx2HnIiBAAQgxAAgjgjQgkgkAAgxIAAg1QAAgxAkgjQAjgkAxAAIAKAAIBYAAApgHEIUrAAALPEnI0QAA");
	this.shape_6.setTransform(178.2865,86.4699,0.8932,0.8932);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").ss(3).p("ATMG0IByAAQA2AAAmgmQAmgmAAg2IAAg1QAAg1gmgnQgmgmg2AAIg+AAIgQgOQAVgIANgbQANgcAAgkQAAglgPgcQgPgdgWgFIAAgCIgKAAQg0AAgpAVQgoAVgNAhQiThkilg8QjThMjhgFQgGgRgRgDQgMgCgKAGQgLAHgCAMQgKAwgIApAEPh/QgaCAgIAzQgEAXAAAHQAAAKgDAFQgGAHgSAAIo+AAQggAAgLgIQgGgEAAgKQAAgugTjEQgBgNgBgNQgQijgHg7QgBgNgKgHQgKgIgMABQgLABgIAJQgHAIgBALQi2A+iZBfQg5AjgxAmQipg4ivg2QgKgCgLAEQgJAEgJAIQgIAHgFAIQgIAMgDAOQgBAJAAAJQAAAIABAHQABANAEAKQACAFADAEQAIAKAKACQB8AVCiAmIgPAPQhvgXh9gYQhqgVgDAAQgSgBgRARQgBABgBABQgOAPgDASQgCAFAAAGQgBAQAEARQABAEABADQAFAOAHAJQAJAKALAAQABAAABAAQCGAICbARQgjA2gUA5IgDAAQg2AAgmAmQgmAnAAA1IAAA1QAAA2AmAmQAmAmA2AAICFAAQABgBABgBAogGRIUxAAQAAgCAAgCQAAgCAAgB");
	this.shape_7.setTransform(172.0474,91.9133,0.8932,0.8932);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFE938").s().p("ABYCCIiGAEIAXgQIjRg7ICwARIgpgZIBwAZIgUgZIB/AjQgBAFAAAFQgBARADARIADAHIg2AHgACygoIiIgKIAZgNIjJhQICtAkIgngeIBuAkIgSgaICOA1QgJAMgDAOQgBAJAAAKIg+ABg");
	this.shape_8.setTransform(29.8335,75.528,0.8932,0.8932);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DF6020").s().p("ABLCbIiZASIAlgiIiEgLIAegYIibgvIDFgJIgrgrICGAsIgVgkIBeAiIgJgoIB6AyIgCACQgOAPgDATIiBgjIAWAZIhwgZIApAZIixgRIDRA6IgWAQICGgDIgRANIA2gHQAFAPAHAIQAJAKALAAIACAAIAAACIiJAOgACOAOIAVgiIibADIApgeIiCgZIAggUIiWg+IDGAKIgngvICAA5IgRgmIBbArIgFgoICOBMQgJADgJAIQgIAHgFAIIiOg1IATAaIhvgkIAnAdIisgjIDJBQIgZANICIAKIgTAMIA+gBIABAOQABANAEAJg");
	this.shape_9.setTransform(26.7296,74.9251,0.8932,0.8932);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A0A0A0").s().p("AGyCdQhahbiBAAQgdAAgbAFIhCgSIhkgaQiagkiTgZQgLgCgHgOIgEgLQgEgNABgOQAAgJABgIQADgOAIgLQAEgHAHgGQAKgJAKgDQAHgDAIACQCZAvCdA0IAoANQEWBcAbAWQAiAcAVA8IgBgBgAhjCGQiagUiSgHIgDgBQgQgBgJgXIgCgEQgGgTABgVIACgJQADgQAMgOIAFgEQANgOAPABQCeAdCjAiIAgAGICQAgQg7AUgwAtQg1gIg0gGg");
	this.shape_10.setTransform(79.8859,80.7533,0.8932,0.8932);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["rgba(0,0,0,0.51)","rgba(0,0,0,0)"],[0,1],46.9,-8.2,46.9,8.2).s().p("AuBBSIAAgBQBtgKBPhOQAgghAVglIUxAAIAAgEIABAAQARA0AqAoQBFBFBgACg");
	this.shape_11.setTransform(182.0604,134.6814,0.8932,0.8932);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#666666").s().p("AObCcQgVAAgVgIIAJhLIhKAJIgBAAQgIgVAAgUQAAgVAIgUIABAAIBKAIIgJhKIAAAAQARgGAQgCIAJAAQAVAAAUAIIAAAAIgJBKIBLgIQAIASAAAXQAAAWgIATIhLgJIAJBLQgTAHgTABIgDAAgAOHAOIgEADQgKAKAAAOQAAANAKAKQAGAGAHACQAFACAGAAQANAAAKgKQAKgKAAgNQAAgOgKgKQgKgKgNAAQgLABgJAGgAu7BcIAKhUIhTAKIAAAAQgJgVAAgYQAAgYAJgWIAAAAIBTAKIgKhTIAAAAQAXgJAXAAQAXAAAXAJIAAAAIgKBTIBTgKIABAAQAIAWAAAYQAAAYgIAVIgBAAIhTgKIAKBUQgXAIgXABQgXgBgXgIgAung0IgGAIQgFAIAAAJQAAAPALALQALAKAPAAQAPAAALgKQALgLAAgPQAAgJgEgIIgHgIQgLgMgPAAQgPAAgLAMg");
	this.shape_12.setTransform(180.3632,116.817,0.8932,0.8932);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#BCBEC0").s().p("AOcCrQg3AAglgmIgNgOIgEgGQgVgggBgoQABgwAfgkIAHgHQAlglA2gBIABAAQA1AAAmAmQAmAmAAA1QAAA2gmAmIgNANQgiAYgqABIgCAAgAMoApQAAAVAIAVIABAAQAGAQALAOIAGAGIADADQARASAWAJQAVAIAVAAIACAAQAUgBASgHQAKgEAHgFQAMgHAMgLQASgSAIgVQAIgUAAgWQAAgWgIgTQgIgVgSgSQgSgSgXgIIAAAAQgUgIgUAAIgJAAQgQACgRAGIAAAAQgTAHgQAPIgEAEQgSASgIAVIgBAAQgIAVAAAUgAuxBxQgPgEgNgHQgUgKgRgRQgrgqAAg7QAAg8ArgqIAAgBQAqgpA8AAQAdAAAZAKQAbAKAVAWQAqAqAAA8QAAAsgXAjQgJAMgKAKQgcAdglAJQgRAEgUAAQgUAAgRgEgAwMgaQAAAYAIAVIABAAQAJAYAUAUQAQAQASAJIAKAEQAXAJAXAAQAWAAAYgJQAYgJAUgUQAQgQAJgTIAEgJIABAAQAIgVAAgYQAAgYgIgWIgBAAQgKgYgTgUQgMgMgOgIQgIgFgKgEIAAAAQgYgJgWAAQgXAAgXAJIAAAAQgXAJgSARIgDADQgUAUgJAYIgBAAQgIAWAAAYgAORBJQgIgDgFgFQgKgKAAgOQAAgOAKgJIAEgEQAJgGALAAQANAAAKAKQAKAJAAAOQAAAOgKAKQgKAJgNAAQgHAAgEgBgAumAAQgLgLAAgPQAAgKAFgHIAGgJQALgLAPAAQAPAAALALIAHAJQADAHAAAKQAAAPgKALQgLAKgPAAQgPAAgLgKg");
	this.shape_13.setTransform(180.2963,116.75,0.8932,0.8932);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#700707").s().p("AgnAQQgZgMgJgYQAlAMArgCQApgCAagNQgKAxg5ACIgDAAQgYAAgTgKg");
	this.shape_14.setTransform(178.0855,56.1685,0.8932,0.8932);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#3D1607").s().p("Aj9CRIgbgRQgMgHgJgLQAOgHgDgWQgNglgFgVQgHgeATgRQgCAGAAAHQgCAHABAGQAAAIAHAPQALAcAEAGQAFAKAFAFIAAABQAHANAIAIQAGAFAHAEIABAAIAFADQAKAFAOABIgBAFIgIAQIgMATIgBADQgHgCgPgKgAjpBsQgLgEgIgIQAIAIALAEgAi3ATIADAAIgCAAIgBAAgAEXhSQABglgUgOIgCgRIgBgGIADABIAVAAIACAJIAJAqQAGAZAMANQgRgGgOgKg");
	this.shape_15.setTransform(170.5207,44.9129,0.8932,0.8932);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("rgba(43,201,239,0.498)").s().p("AhuBhQgfgDgTgUIgcgpIgIgJIAAgCQgCgIgGgMIgBgCIgBgDIgBgBIgTgwIABAAQAjgUA5gHIAEAAQAXgCASAAIAAAAIAAAAQAaAAAQAFQAMAEAUALIABAAIABAAIAAABQALAEALABIABAAIAAAAIACAAIACAAIABgBIAGgBQAOgCATgKIAggQQAagKAdgBIADAAIADAAIAAAAIABAAQAYAAAVAGIABABIACAAIAKAFQATANAAAgIAAAFIgBAMQgCAQgEANQAEgNACgQIABgMIAAgFQAAgggTgNIgKgFIgCAAIgBgBQgVgGgYAAIgBAAIAAAAIgDAAIgDAAQgdABgaAKIggAQQgTAKgOACIgGABIgBABIgCAAIgCAAIAAAAIgBAAQgLgBgLgEIAAgBIgBAAIgBAAQgUgLgMgEQgQgFgaAAIAAAAIAAAAQgSAAgXACIgEAAQg5AHgjAUIgBAAIAAAAQAjgVA7gHQA7gHAbAKQANAEAUALQAOAHAQgCIAFgBQAOgCAUgKIAfgQQAagKAdgBQAfgBAZAIIAJAFQAVAOgCAlIgBALQgCAQgEAOIgKAZIgIAOIgEAGQgIAKgMAGIgOAGQgUAFgVgDQgPgCgKgHQgRgJgSgbQgWgfgVAAQgRAAgGAQIgCADIAAABIAAAAQgFALgGAXIgHALIgGAIQgLAKgPAGQgVAJgVAAIgMgBgAhfgTQgJALAAAPQAAAQAJALQAJAMANAAQANAAAKgMQAJgLAAgQQAAgPgJgLQgKgMgNAAQgNAAgJAMgABjgZQgJALAAAPQAAAQAJALQAJAMANAAQANAAAKgMQAJgLAAgQQAAgPgJgLQgKgMgNAAQgNAAgJAMgAgGAUIAAAAQgEALgHAWIAAABQAGgXAFgLgAjig0g");
	this.shape_16.setTransform(175.2095,40.5825,0.8932,0.8932);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#EAB283").s().p("AhVDrQgKgVgNgQQgWgcg5gdQgVgNgNgHIgEgCIAAAAQALgOAKgTQAKgQAKgXIAEgCQAGgFAEgJIACgHQAPAqAaAhQAfAoAqAUQALAGANAFQgLARgMAYQgMAbgHATIgDABQgEgKgGgNgAA1C5QgtgBgmgOQgNgFgLgGQgqgUgfgoQgaghgPgqIgCAHQgEAJgGAFIgEACQgFACgHAAIgBAAQgMAAgKgFIgBAAQgHgEgFgFIgJgLQgKgSgIgQQgNgbgEgSIAAgCQAAgSAOgSQgOASAAASIAAACQgCgKAAgHQgBgHADgFQAFgFAHgDIABgBIABAAIAGgCIgGACIgBAAIAHgCIAJgCIADgBIABAAIALADQAGADAFAGIAZAmIAEAFIABABIABAAIABABIACABQAJAEANgEIACAAIAAAAIACgBIADgBIAHgDIABgBIAOgIQAMgJABgLIAAgEIAAgEIAGAIIAdApQATAUAeADIAMABIAAAAIABAAQAUAAASgIIABAAIAAAAIABgBQAQgGALgLIAGgIIAHgLIAAgBQAHgWAEgLIAAgBIACgDQAHgQARAAQAVgBAWAgQASAbARAJQAKAHAPACQAVADAUgFIAOgGIAAABIgPAGQgMAEgNAAIgBAAIAAAAIgOgCQgPgCgLgHQgRgJgRgbIgBgBIAAAAIgBgBIAAAAQgUgcgTgBIgBAAIAAAAIgCAAQgQAAgHAPQAHgPAQAAIACAAIAAAAIABAAQATABAUAcIAAAAIABABIAAAAIABABQARAbARAJQALAHAPACIAOACIAAAAIABAAQANAAAMgEIAPgGIABAKIAAADQAAAPgBAOQgEAlgMAcQgbA5gwAiQgmAbg6AAIgJgBgABABSQAUAKAbgBQA5gCAKgyQgaAOgpACQgsACglgNQAJAZAZANgABxAQIAEAAIABAAIACAAQAfgDAAgSQAAgFgCgFQgCgHgHgHIgNgKQgQgNAAgNIAAgCIAAACQAAANAQANIANAKQAHAHACAHQACAFAAAFQAAASgfADIgCAAIgBAAIgEAAIAAAAIAAAAQgKAAgMgDIgCAAIgBgBIgBAAIgBAAIAAgBIAAABIABAAIABAAIABABIACAAQAMADAKAAIAAAAIAAAAgAjQAJQAFAAAGgDIABgBIABAAIgBAAIgBABQgGADgFAAIgBAAIgBAAQgGAAgGgEIgBgBQgMgGgEgbIAAgEQAAgQAQgEQgQAEAAAQIAAAEQAEAbAMAGIABABQAGAEAGAAIABAAIABAAgAj3AOIAAAAIgMgYQAIAQAKASIAJALQgJgIgGgNgAgbgJIgMgBQgegDgTgUIgdgpIgGgIIAAgBIgBgBIAIAJIAcApQATAUAfADQAbADAagLQAPgGALgKQgLALgQAGIgBABIAAAAIgBAAQgSAIgUAAIgBAAIAAAAgAkDgKIAAAAgAh7hSIAAAAgAiFhtIgBgDIABAEIAAgBgAiaijIAAgBIAAgCIAAgCIAAgBIABgCIAAgBIAAgCIABgBIAAgBIAAgBIABgBIAAgCIABgBIAAAAIAAgBIABgBIA/gxIADgBIAEgBIATgGIABgBQBNgWBbAHIAFAAIAIABIAFABICPAkIAGABIABAHIACAQIgJgFQgZgIgfABQgdABgaAKIgfAQQgUAKgOACIgFABQgQACgPgHQgUgLgNgEQgagKg7AHQg7AHgjAVIAAgCg");
	this.shape_17.setTransform(168.7923,50.3177,0.8932,0.8932);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFF200").s().p("AgZAiIAAgiIAAghIAAg6QAVAAAPAbIAHAPQAIAWAAAbIgzAAIAzAAQAAAcgIAWIgrgQIArAQIgHAPQgOAbgWAAgAgZghIArgQgAAaAAg");
	this.shape_18.setTransform(285.9417,92.8341,0.8932,0.8932);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FF0000").s().p("AomJ4QgFh0hUhVQgVg7gigdQgbgWkWhcIBqhIQC0huC0g1IAVDWIAJBaQANCRABAmQAAAzBPAAII9AAQAbAAAPgNQAMgKADgRIABgLIABgRIABABQAEggAbiIIABgEIACgIIAFAEIAAghIAWhqQGoAAFmD3QAFgeAjgXQApgbA7AAIAAA6IAAAiIAAAiIAAA6IgFAAIAaAXIACACIAGAGIhrAAQhDg4hYAAQhkAAhHBHQgnAmgRAvgAF9EvQg/AnAAA3QAAA4A/AoQA/AnBYAAQBZAAA+gnQA/goAAg4QAAg3g/gnQg+gohZAAQhYAAg/AogAQpGZQAAAmApAbQAnAZA4ACQg4gCgngZQgpgbAAgmIABgMIgBAMIAAAAgAOUFfQgDACAAACIAABPQAAACADACQADACADAAIAGgCQABAAAAgBQABAAAAgBQAAAAAAgBQABAAAAgBIAAhPQAAAAgBgBQAAgBAAAAQAAgBgBAAQAAAAgBgBQgDgCgDAAQgDAAgDACgAN4FfQgBABgBAAQAAAAAAABQgBAAAAABQAAABAAAAIAABPQAAABAAAAQAAABABAAQAAABAAAAQABABABAAQABACAFAAQADAAACgCQABAAAAgBQABAAAAgBQAAAAAAgBQAAAAAAgBIAAhPQAAAAAAgBQAAgBAAAAQAAgBgBAAQAAAAgBgBQgCgCgDAAQgFAAgBACgANbFfQgBABAAAAQgBAAAAABQAAAAAAABQgBABAAAAIAABPQAAABABAAQAAABAAAAQAAABABAAQAAABABAAQACACADAAQAEAAADgCQABAAAAgBQABAAAAgBQAAAAAAgBQAAAAAAgBIAAhPQAAAAAAgBQAAgBAAAAQAAgBgBAAQAAAAgBgBQgDgCgEAAQgDAAgCACgAM+FfQgBABAAAAQgBAAAAABQAAAAAAABQgBABAAAAIAABPQAAABABAAQAAABAAAAQAAABABAAQAAABABAAIAGACQAEAAADgCQAAAAAAgBQABAAAAgBQAAAAAAgBQAAAAAAgBIAAhPQAAAAAAgBQAAgBAAAAQAAgBgBAAQAAAAAAgBQgDgCgEAAQgDAAgDACgAMhFfQAAABgBAAQAAAAAAABQgBAAAAABQAAABAAAAIAABPQAAABAAAAQAAABABAAQAAABAAAAQABABAAAAQADACADAAQAEAAADgCQAAAAABgBQAAAAAAgBQABAAAAgBQAAAAAAgBIAAhPQAAAAAAgBQAAgBgBAAQAAgBAAAAQgBAAAAgBQgDgCgEAAQgDAAgDACgAzSIUIADgKQAUg7Amg4QA0AGA1AIIgKAJQgtAugXA4gAmaH2QggAAgLgHQgHgFAAgJQAAgvgTjFIASgiQAkhFBchTQAJgHATAIIAFACQANAHAVANQA5AdAVAcQAOAQAKAVQAGANADAKQAEAKAAAJIAAADQgvgvgdgTQghgZggAAIgBAAIgBAAQgOAAgOAFIgBAAIgCABIgCABQgsARgDAtIgBAJQAAAjAXAlQAuBLCSAsQASAGARADIACAkIADA3IA1gfQAhgVASgJQAdgOAYgEQAbgEAgAFQAlAHA8AeIACAAQgEAYgBAHQAAAKgDAEQgFAHgTAAgAh9GQQgRgDgSgGQiSgsguhLQgXglAAgjIABgJQADgtAsgRIACgBIACgBIABAAQAOgFAOAAIABAAIABAAQAgAAAhAZQAdATAvAvIAHAGQAMAKAKAQIARAeQACADACAAQADABABgDQADgDgBgDQgEgHAAgEQABgJARgBQAGAAADABQAFADABAOQACAMAGgDQADgCgCgHIgEgJQgBgFBJgdQBPgfAGgEIAKAUIADAGIABABIAAAAIARAfIAFAJIAJAOIAGALIAAAAIAFAKQhzBchjATQgLACgOAAQgRAAgVgEgAxSFFIAZgYIBkAZIBDATQgYAEgXAHIiRgfgAmHgQQgOgHgUgqQgVgsgOg3QgoiUAnhfQAphnBqg7QBVgvBugMQCmgTBkBZQA+A3AXBqQAIAoAAAhQgBAfgHAFQgEADgHACIgUAAIgEgBIgGgBIiPgkIgGgBIgIgBIgEAAQhagHhOAWIgBABIgTAGIgHACIg/AxIgBABIAAABIAAAAIgBABIAAACIgBABIgBABIAAABIAAABIgBACIAAABIAAACIAAABIAAABIAAAAIAAgCIAAACIAAAAIAAADIAAABIAAACIAAAAIATAwIAAABIACADIAAABIABACQAFAMADAIIAAACIABABIAAABIAAAEIAAAEQgCALgMAJIgNAIIgBABIgHADIgCAAIgDABIgBAAQgHADgFAAIgCAAIAAAAQgGAAgEgDIgBAAIAAAAIgCgBIAAAAIgCgBIgDgFIgZgmQgFgGgGgDIgLgDIgBAAQgGAAgGADQAGgDAGAAIgDABIgJACIgHACIgBABQgIADgEAFQgUAQAHAfQAFAWANAlQADAVgOAIIgCABQgHADgGAAQgIAAgHgEgAmyiUIgHAAIAHAAgAjci+IAIAOIgIgOQgMgVgBgRQABARAMAVgAkKhrIgCgBIAAAAIABAAQAEADAGAAIAAAAIACAAQAFAAAHgDIABAAIADgBIACAAIgDABIgDABIgBAAQgHACgFAAQgGAAgEgCgAiektIgFABIgCABIAHgCgAiektIAAAAg");
	this.shape_19.setTransform(175.8748,56.3243,0.8932,0.8932);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("ABAFNQg/gnAAg4QAAg3A/gnQA/goBZAAQBYAAA/AoQA+AnAAA3QAAA4g+AnQg/AohYAAQhZAAg/gogADnC0QgLAKAAAQQAAALAFAHQAFAIALADQgNAEgHAKQgHAIAAAOQAAAUANAMQANANAVgBQAVABANgNQANgNAAgSQAAgNgHgKQgHgKgNgEQALgDAFgIQAFgHAAgKQAAgQgLgLQgMgKgSAAQgTAAgLAKgAB4C0QgLAKAAAQQAAALAFAHQAFAIALADQgNAEgHAKQgHAIAAAOQAAAUANAMQANANAVgBQAVABANgNQANgNAAgSQAAgNgHgKQgHgKgNgEQALgDAFgIQAFgHAAgKQAAgQgLgLQgMgKgSAAQgTAAgLAKgAD2EpQgHgDgDgIQgEgHAAgIQAAgMAIgIQAIgIANAAQAMAAAJAJQAIAHAAANQAAANgIAIQgIAIgNAAQgIAAgHgEgACHEpQgHgDgDgIQgEgHAAgIQAAgMAIgIQAIgIANAAQAMAAAJAJQAIAHAAANQAAANgIAIQgIAIgNAAQgIAAgHgEgAD0DeQgGgGAAgKQAAgKAGgGQAHgHAKAAQAKABAHAGQAGAHAAAKQAAAJgGAHQgHAFgKAAQgKABgHgHgACFDeQgGgGAAgKQAAgKAGgGQAHgHAKAAQAKABAHAGQAGAHAAAKQAAAJgGAHQgHAFgKAAQgKABgHgHgAmjksQgJgLAAgRQAAgQAJgLQAJgLANAAQANAAAKALQAJAMAAAPQAAARgJALQgKAMgNAAQgNAAgJgMgAmTlVQgEAFAAAIQAAAHAEAGQAFAFAGAAQAHAAAFgFQAEgGAAgHQAAgIgEgFQgFgFgHAAQgGAAgFAFgAjgkyQgJgMAAgPQAAgQAJgLQAJgMANAAQANAAAKAMQAJALAAAQQAAAPgJAMQgKALgNAAQgNAAgJgLgAjQlbQgEAGAAAHQAAAHAEAGQAFAFAGAAQAHAAAFgFQAEgGAAgHQAAgHgEgGQgFgFgHAAQgGAAgFAFgAmGlRQAAgEAEAAQAEAAAAAEQAAAGgEgBQgEABAAgGgAjDlWQAAgFAEAAQAEAAAAAFQAAAEgEAAQgEAAAAgEg");
	this.shape_20.setTransform(204.1675,70.5483,0.8932,0.8932);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#414042").s().p("ASMEzQAYgxgBg6QAAhkhGhHIgQgPIBrAAIABAAIA/AAQAyAAAjAkQAjAjAAAxIAAA1QAAAxgjAkQgjAjgyAAgAz3EzQgxAAgjgjQgkgkAAgxIAAg1QAAgxAkgjQAjgkAxAAIAKAAIBYAAQgWA2gBBAQAABiA2BNgApgEQQAghAAAhMIgBgRIUQAAQgPAnAAAuQAAAmALAigADmjnIgcgPIg7ggIgCgCIANgEQAFgCACgEIAAgCIAAgFQABgDACgCIAFgEIAAAAIAoAWIAaAOIAAAIIAAABIAAAhgADij+IhBgkg");
	this.shape_21.setTransform(178.2865,102.5479,0.8932,0.8932);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AP4JAIgGAAQhggChFhEQgqgpgRg1IgBgCIAAACIAAAFI0xAAQgVAkggAhQhPBPhtAKIgfABQiAAAhbhaQgRgSgOgSIgCABIiFAAQg2AAgmgmQgmgmAAg2IAAg0QAAg1AmgnQAmgmA2AAIADAAQAUg5Ajg2QibgSiGgIIgCAAQgLAAgJgKQgHgIgFgOIgCgHQgEgRABgRQAAgFACgFQADgSAOgPIACgDQARgQASABIBtAVIDsAvIAPgQQiiglh8gVQgKgCgIgLIgFgJQgEgJgBgNIgBgPQAAgJABgKQADgOAIgMQAFgHAIgHQAJgJAJgDQALgEAKABQCvA2CpA4QAxglA5gkQCZheC2g+QABgMAHgHQAIgJALgBQAMgBAKAHQAKAIABANQAHA7AQCjIACAZQATDEAAAvQAAAJAGAFQALAIAgAAII+AAQASgBAGgGQADgFAAgKQAAgHAEgXQAIg0Aah/IAcAOIgBAJIgDAMQgYB3gGAmIgCARIAAALQgDARgMAKQgPANgbABIo+AAQhPgBAAgzQAAgmgNiPIgJhbIgWjXQi0A2i0BuIhpBIIgogNQieg0iZgvQgIgCgHADQgKADgKAJQgHAGgEAHQgIALgDANQgBAJAAAJQgBAOAEANIAEAKQAHAOALACQCTAaCaAlIgYAYIgggHQijghiegeQgPgBgNANIgFAFQgMAPgDAPIgCAJQgBAVAGAUIACADQAJAYAQABIADAAQCSAHCaATQglA4gUA7IgDAKIgKAAQgyAAgjAkQgjAiAAAyIAAA0QAAAyAjAjQAjAjAyAAICBAAQg2hMAAhiQAAhAAXg2QAWg4AugtIAKgJQAwgtA7gUQAWgHAYgEQAbgFAdAAQCBAABaBaIABABQBUBUAFB0IABASQAABMggA/IUqAAQgKghAAgmQAAguAPgoQARguAngnQBHhGBkAAQBYAABCA3IARAPQBGBHAABkQAAA6gXAwIBsAAQAxAAAkgjQAjgjAAgyIAAg0QAAgygjgiQgkgkgxAAIhAAAIgGgGIgDgBIgagYIAGAAQAWAAAPgbIAHgPQAIgWAAgcQAAgbgIgWIgHgPQgQgbgVAAQg7AAgpAbQgjAXgGAeQllj2mogBIgBAAIgVBpIAAgIIgagOIAShZQACgMALgHQAKgHAMADQARADAGAQQDhAGDTBMQClA8CTBjQANggAogVQApgVA0AAIAKAAIAAABQAWAGAPAdQAPAcAAAlQAAAkgNAbQgNAbgVAJIAQAOIA+AAQA2AAAmAmQAmAnAAA1IAAA0QAAA2gmAmQgmAmg2AAIhyAAQgQAegZAZQhGBFhiABIgDAAgAOcDzIgGAGQggAkAAAyQAAAoAVAfIAEAGIANAPQAmAmA2AAIADAAQAqgBAhgZIAOgMQAmgnAAg1QAAg2gmgmQgngmg1AAIgBAAQg2ABglAlgAuVCkIgBABQgqAqAAA8QAAA7AqArQARARAUAKQANAGAPAEQASAFATAAQAUAAARgFQAlgIAcgdQALgLAIgLQAYgjAAgtQAAg8grgqQgVgWgagKQgagLgdABQg7AAgqApgAQYFvIBLAJQgIAWgSASQgLALgMAHQgIAFgJADgAOnGgIgDgEIgGgGQgLgOgGgQIBKgJIgJBLQgVgIgSgSgAsMEvIBTAKIgEAJQgJATgQAQQgUATgYAKgAtnF+QgTgKgQgPQgUgUgJgYIBTgKIgKBTIgJgEgAQhDkQAWAIASASQASASAIAWIhLAJgAONEmQAIgWASgSIAFgFQAPgOATgHIAJBLgAsCCUQAKADAJAGQANAIAMAMQAUAUAJAYIhTAKgAunDdQAJgYAUgUIADgDQATgRAWgJIAKBTgAT+CVIgGgGIAGAGgAT4CPIAAAAgAJKBPQgNgMAAgTQAAgOAHgJQAIgKANgDQgLgEgGgIQgFgGAAgLQAAgPALgLQAMgKASAAQATAAALAKQAMAMAAAPQAAAKgFAGQgGAIgKAEQANAEAHAJQAHALAAANQAAASgNAMQgNANgVAAQgWAAgNgNgAJYAbQgJAJAAAMQAAAIAEAGQAEAIAHADQAHAFAIAAQAMAAAJgJQAIgIAAgMQAAgNgJgIQgIgJgNAAQgMABgIAHgAJcggQgHAGAAAJQAAAKAHAGQAGAGALAAQAKAAAGgFQAHgGAAgKQAAgJgHgHQgHgHgKAAQgKAAgGAHgAHbBPQgNgMAAgTQAAgOAHgJQAIgKANgDQgLgEgGgIQgFgGAAgLQAAgPALgLQAMgKASAAQATAAALAKQAMAMAAAPQAAAKgFAGQgGAIgKAEQANAEAHAJQAHALAAANQAAASgNAMQgNANgVAAQgWAAgNgNgAHpAbQgJAJAAAMQAAAIAEAGQAEAIAHADQAHAFAIAAQAMAAAJgJQAIgIAAgMQAAgNgJgIQgIgJgNAAQgMABgIAHgAHtggQgHAGAAAJQAAAKAHAGQAGAGALAAQAKAAAGgFQAHgGAAgKQAAgJgHgHQgHgHgKAAQgKAAgGAHgAO/A3QgDgCAAgBIAAhPQAAgCADgBQACgCAEAAQADAAADACQAAAAABAAQAAABABAAQAAABAAAAQAAABAAAAIAABPQAAAAAAAAQAAABAAAAQgBABAAAAQgBABAAAAIgGACQgEAAgCgCgAOiA3QAAAAgBgBQAAAAgBgBQAAAAAAgBQAAAAAAAAIAAhPQAAAAAAgBQAAAAAAgBQABAAAAgBQABAAAAAAQACgCAEAAQAEAAACACQABAAAAAAQABABAAAAQAAABAAAAQAAABAAAAIAABPQAAAAAAAAQAAABAAAAQAAABgBAAQAAABgBAAQgCACgEAAQgEAAgCgCgAOFA3QAAAAgBgBQAAAAAAgBQAAAAgBgBQAAAAAAAAIAAhPQAAAAAAgBQABAAAAgBQAAAAAAgBQABAAAAAAQADgCADAAQAEAAADACQAAAAABAAQAAABABAAQAAABAAAAQAAABAAAAIAABPQAAAAAAAAQAAABAAAAQgBABAAAAQgBABAAAAQgDACgEAAQgDAAgDgCgANpA3QgBAAAAgBQgBAAAAgBQAAAAAAgBQgBAAAAAAIAAhPQAAAAABgBQAAAAAAgBQAAAAABgBQAAAAABAAQADgCADAAQADAAADACQABAAAAAAQABABAAAAQAAABAAAAQAAABAAAAIAABPQAAAAAAAAQAAABAAAAQAAABgBAAQAAABgBAAQgDACgDAAIgGgCgANMA3QAAAAgBgBQAAAAgBgBQAAAAAAgBQAAAAAAAAIAAhPQAAAAAAgBQAAAAAAgBQABAAAAgBQABAAAAAAQADgCADAAQAEAAACACQABAAAAAAQABABAAAAQABABAAAAQAAABAAAAIAABPQAAAAAAAAQAAABgBAAQAAABgBAAQAAABgBAAQgCACgEAAQgDAAgDgCgAC+hlIgHgLIgIgOIgagwIgCgDIACADIAaAwIAIAOIgIgOIgFgJIgRgeIAAgBIgBgBIgDgGIgCgEIgCgGIADgFQALgOAHgXQAHgRAFgGQAJgMAQAAIABAAIAFgIQAGgKANgEQAMgEAMAGQALAGAEANQAEANgHALIgEAJIAAAEIAAAAIgBADIAAABIgFADIgCADIgBABIAAABQgBACACAFQADAKgIAHIgEAEQgCACABAHIAAABIgDADIAAAAIgFAEQgCACgBADIAAAFIAAACQgCADgFADIgOAEIADABIgXArgAgrobQgFgFAAgHQAAgIAFgFQAEgFAHAAQAGAAAFAFQAFAFAAAIQAAAHgFAFQgFAGgGAAQgHAAgEgGgAgeowQAAAFAEAAQAEAAAAgFQAAgFgEAAQgEAAAAAFgACXogQgFgGAAgIQAAgHAFgFQAEgFAHgBQAGABAFAFQAFAFAAAHQAAAIgFAGQgFAEgGAAQgHAAgEgEgACko2QAAAEAEABQAEgBAAgEQAAgFgEABQgEgBAAAFg");
	this.shape_22.setTransform(172.0474,90.5117,0.8932,0.8932);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatcar, new cjs.Rectangle(0,-1.1,311.7,143.1), null);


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
	this.shape.graphics.f("#BCBEC0").s().p("AgWAXQgKgJAAgOQAAgNAKgKQAJgJANAAQAOAAAKAJQAJAKAAANQAAAOgJAJQgKAKgOAAQgNAAgJgKg");
	this.shape.setTransform(0.025,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#666666").s().p("AgoBsIAJhMIhLAJQgIgUAAgVQAAgTAIgWIBLAJIgJhKQAVgJATABQAVgBAUAJIgIBKIBLgJQAHAUAAAVQAAAWgHATIhLgJIAIBMQgUAHgVABQgTgBgVgHg");
	this.shape_1.setTransform(0.025,0);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhQBRQgighABgwQgBguAigiQAhghAvAAQAvAAAiAhQAhAiAAAuQAAAwghAhQgiAigvgBQgvABghgig");
	this.shape_2.setTransform(0.05,0);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BCBEC0").s().p("AhbBcQgmgmAAg2QAAg1AmgmQAmgmA1AAQA2AAAmAmQAmAmAAA1QAAA2gmAmQgmAmg2AAQg1AAgmgmg");
	this.shape_3.setTransform(0.05,0);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AiqCrQhHhHAAhkQAAhjBHhHQBHhGBjAAQBkAABHBGQBHBHAABjQAABkhHBHQhHBGhkABQhjgBhHhGg");
	this.shape_4.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9, new cjs.Rectangle(-24.1,-24.1,48.3,48.3), null);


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
	this.shape.graphics.f("#BCBEC0").s().p("AgZAaQgLgLAAgPQAAgOALgLQALgLAOAAQAPAAALALQALALAAAOQAAAPgLALQgLALgPAAQgOAAgLgLg");
	this.shape.setTransform(0.025,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#666666").s().p("AgtB3IAKhTIhTAKQgJgWAAgYQAAgXAJgWIBTAKIgKhTQAXgJAWAAQAWAAAYAJIgKBTIBTgKQAJAWAAAXQAAAYgJAWIhTgKIAKBTQgYAJgWAAQgWAAgXgJg");
	this.shape_1.setTransform(0.05,0.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhZBaQglglAAg1QAAg0AlglQAlglA0AAQA1AAAlAlQAlAlAAA0QAAA1glAlQglAlg1AAQg0AAglglg");
	this.shape_2.setTransform(0.025,0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BCBEC0").s().p("AhlBmQgrgqAAg8QAAg7ArgqQAqgqA7AAQA7AAArAqQAqAqAAA7QAAA8gqAqQgrAqg7AAQg7AAgqgqg");
	this.shape_3.setTransform(0.05,0.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AjaDbQhbhbAAiAQAAh/BbhbQBbhbB/AAQCBAABaBbQBbBbAAB/QAACAhbBbQhaBbiBAAQh/AAhbhbg");
	this.shape_4.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8, new cjs.Rectangle(-30.9,-30.9,61.9,61.9), null);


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



(lib.col0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000C9F").s().p("AA7DkQhVgNhih1QgogvgJgnQgWhiAniPIAYADIBVAJIAIABQgCAGADBVQACBPgFABIgKABQgHABAAADQgBADAFABQAEAAADgBQAOgDAEADQACABACAGQAGAQgIAEIgFACIgGAAQgDABgCACQgDADACACQABABAEABIAiAEQASACAOAIQAdAPBGAgQA2AhACA0QABAvgoAWQgZANggAAQgNAAgOgCg");
	this.shape.setTransform(18.1795,22.973);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.col0, new cjs.Rectangle(0,0,36.4,46), null);


(lib.col = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AgwCAQiSgsguhLQgagpADgnQAEgtAsgRQAwgUA0AmQAeAVA1AzQAMAKAKAQIAQAdQACADACAAQADABABgDQACgDgBgDQgDgHAAgDQABgJARgBQAGAAADABQAFADABANQACAMAGgDQADgCgCgHIgEgIQgBgFBKgdQBPgfAFgEIAgA6IAZArQhzBchkATQgLACgOAAQgeAAgqgNg");
	this.shape.setTransform(26.4292,14.0767);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.col, new cjs.Rectangle(0,0,52.9,28.2), null);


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


(lib.carStripe = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#27AAE1").ss(7).p("AECgwIBkAEQB8AJB2AZQF5BRCzDXAoSkRQiYAwiZBfQk1C8gLDq");
	this.shape.setTransform(115.6,27.37);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#27AAE1").ss(2).p("AELhDIBfACQB2AHByAXQFqBLC0DXAn7kVQiYAwiaBfQk0C8gLDq");
	this.shape_1.setTransform(113.3342,35.7495);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carStripe, new cjs.Rectangle(-3.5,-3.5,238.2,69.1), null);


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


(lib.carcol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AuHFcQmPgQAAgZQAAkaFojcQC0huC0g2IAWDXQAWDgAAAwQAAA0BPAAII+AAQAbAAAPgNQAPgOAAgZQAAgQAgieIAfibQGvAAFqD9QC0CABfB/QifALj0ALQnmAYmlAFQiLACiFAAQlPAAkhgMg");
	this.shape.setTransform(130.3,35.9918);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.carcol, new cjs.Rectangle(0,0,260.6,72), null);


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


(lib.bodycol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlAEeQg2gQgZgWQgegbgNgtQgLgnAEgwQAJh/A+h0QAlhFBchSQAJgJAXAMQANAGAVANQA5AeAWAbQANARAKAVQAMAYACARIgBAmQgCAYAEAPQAEARALAhQAJAhACBBIADA3IA0gfQAhgUATgJQAdgPAZgEQAbgEAfAGQAlAHA8AdQA5AcAhATQAgASARAPQAaAWAIAcQAEAOgEAIQgGALgUgBQgjgBhhgJQhTgIgyABQheAChhAGIABAYQAAAUgHAGQgGAEgJABQg1AKg0AAQhRAAhQgYg");
	this.shape.setTransform(45.1328,30.9615);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycol, new cjs.Rectangle(0,0,90.3,62), null);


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
	this.shape.graphics.f("#3D672C").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape.setTransform(261.525,12.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_1.setTransform(169.25,12.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_2.setTransform(76.975,12.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6633FF").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_3.setTransform(200.025,12.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A9813F").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_4.setTransform(353.825,12.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#0033CC").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_5.setTransform(107.725,12.375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#666666").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_6.setTransform(415.35,12.375);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF0000").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_7.setTransform(15.425,12.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#00CC00").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_8.setTransform(46.2,12.375);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FA6190").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_9.setTransform(138.475,12.375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#0BAD91").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_10.setTransform(323.075,12.375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#5493D0").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_11.setTransform(384.575,12.375);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#A687CC").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_12.setTransform(292.3,12.375);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#A82900").s().p("AiZB8IAAj3IEzAAIAAD3g");
	this.shape_13.setTransform(230.775,12.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.base, new cjs.Rectangle(0.1,0,430.7,24.8), null);


(lib.asdd5 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Ah7ErQgEAAgCgDIhHhMIgxAAIAAgeIA3AAIAFABQADACADACIBBBEIBEhFQAEgEAHAAICEAAQB8gEADh8IAAjFQAAiDiDgDIgEAAIlOAAIAAgeIFWAAQCZAEAECZIAADNQgDCbieACIgEAAIh3AAIhLBMQgDADgDAAIgEABIgEgBg");
	this.shape.setTransform(25,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AiyDWQgNgOgWgBIgaAAIAAnfIFOAAIAEAAQCNACAACOIAADGQgDCFiGAEIh3AAQgKABgLALIhHBGg");
	this.shape_1.setTransform(24,30.1);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.asdd5, new cjs.Rectangle(0,0,50,60), null);


(lib.asdd4 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.asdd4, new cjs.Rectangle(0,0,14,52), null);


(lib.asdd3 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.asdd3, new cjs.Rectangle(0,0,17,52), null);


(lib.waveHand = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2).p("AgnjYQgCAHADBVQACBPgFABQgGAAgEAAQgHABAAADQgBAEAFAAQAEABADgBQAOgEAEADQACACACAGQAGAQgIAEQgCABgDAAQgFAAgBABQgDAAgCADQgDADACABQABABAEABQAMACAWACQASADAOAHQAdAQBGAfQA2AiACA0QABAvgoAVQgjASgxgHQhVgNhih0QgogwgJgmQgWhiAniPQACAAAWACIBVAKQAEAAAEAAg");
	this.shape.setTransform(18.1795,44.3114);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhCBoIgMgCQABgQgEgMQgDgJAAgZQAAgUgBgJQgDgNgIgaIgFgQQgCgGABgGIABgBQAGgLAIABQAKABAIARIAGAQIABAGQAGATACACQACgCAAgWIABgaIACgWQACgNAHgFQAFgCAFABQAPADgEAgIgBAFQAAAGABAHIAAAEIABAAIAKglQACgQADgGQADgLAKgBQAGgCAFAGQAHAKgHAbIgCAOIAEgOQAKgXAKACQAGAAADAGQAFAGgCAOQAAAIgEARIgBACQgCAIgHAQIgFALQgFAMAAAQQgBAPAFADQADADAIgHQAcgYARAFQAJADADAJQAAAAABABQAAAAAAABQAAAAAAAAQgBABAAAAIgBAGIgCACQgJAHgRARQgUAUgLAIIgKAGQgMAFgCAGIgBABg");
	this.shape_1.setTransform(11.5833,11.2975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.col = new lib.col0();
	this.col.name = "col";
	this.col.setTransform(18.2,44.3,1,1,0,0,0,18.2,22.9);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.waveHand, new cjs.Rectangle(-1.5,0,38.9,68.4), null);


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

	// Layer_5
	this.myNum = new cjs.Text("1", "20px 'Arial'");
	this.myNum.name = "myNum";
	this.myNum.textAlign = "center";
	this.myNum.lineHeight = 24;
	this.myNum.lineWidth = 37;
	this.myNum.parent = this;
	this.myNum.setTransform(204.1,32.35);

	this.timeline.addTween(cjs.Tween.get(this.myNum).wait(1));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(6,1,1).p("AGZhvIgfCaQggCfAAAQQAAAZgPAOQgPANgbAAIo+AAQhPAAAAg0QAAgwgWjgIgWjX");
	this.shape.setTransform(138.9,29.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").p("AGHEEQgQACgNgJQgNgKgEgQQgShZgchPQgdhUgWgRQgggUjLgeQjUgfjEgLQgQgBgJgXQgIgVABgXQABgVAQgTQAQgSARABQCeAeCjAiQFFBDAfAUQA9ApAkB9QASBDAMBVQAEARgKAPQgJAOgRAEg");
	this.shape_1.setTransform(43.2853,55.1917);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D8D8D8").s().p("AGNCJQgIgRgHgNQgjg+gygWQg/galBguQihgXiUgSQgBgGADgJQAGgSAQgOQCWAcCgAhQE+BBAvATQAgAOAcAoQAaAkAHAhIABAHIAAgBg");
	this.shape_2.setTransform(40.6409,43.7425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").p("AGHEEQgQACgNgJQgNgKgEgQQgShZgchPQgdhUgWgRQgggUjLgeQjUgfjEgLQgQgBgJgXQgIgVABgXQABgVAQgTQAQgSARABQCeAeCjAiQFFBDAfAUQA9ApAkB9QASBDAMBVQAEARgKAPQgJAOgRAEg");
	this.shape_3.setTransform(43.2853,55.1917);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A0A0A0").s().p("AFqD9QgNgKgEgQQgShZgchPQgdhUgWgRQgggUjLgeQjUgfjEgLQgQgBgJgXQgIgVABgXQABgVAQgTQAQgSARABQCeAeCjAiQFFBDAfAUQA9ApAkB9QASBDAMBVQAEARgKAPQgJAOgRAEIgEAAIgGAAQgNAAgKgHg");
	this.shape_4.setTransform(43.2853,55.1917);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").p("AFoEuQgQAAgMgLQgMgLgBgQQgJhbgShRQgUhYgUgTQgcgXjHg1QjOg3jDghQgPgDgHgYQgGgVAEgXQAEgVASgRQASgQARADQCZAvCeA0QE7BoAdAYQA4AvAVCBQALBEACBWQACARgLAOQgLANgSACg");
	this.shape_5.setTransform(50.7604,45.5519);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D8D8D8").s().p("AF9CzQgFgSgGgNQgbhBgwgcQg7gik6hSQidgpiSgjQABgGAEgIQAHgRASgMQCSAtCbAyQE0BkAtAaQAeARAYArQAVAmAEAjIAAAHIgBgCg");
	this.shape_6.setTransform(49.345,33.9667);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#000000").p("AFoEuQgQAAgMgLQgMgLgBgQQgJhbgShRQgUhYgUgTQgcgXjHg1QjOg3jDghQgPgDgHgYQgGgVAEgXQAEgVASgRQASgQARADQCZAvCeA0QE7BoAdAYQA4AvAVCBQALBEACBWQACARgLAOQgLANgSACg");
	this.shape_7.setTransform(50.7604,45.5519);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A0A0A0").s().p("AFMEjQgMgLgBgQQgJhbgShRQgUhYgUgTQgcgXjHg1QjOg3jDghQgPgDgHgYQgGgVAEgXQAEgVASgRQASgQARADQCZAvCeA0QE7BoAdAYQA4AvAVCBQALBEACBWQACARgLAOQgLANgSACIgEAAQgQAAgMgLg");
	this.shape_8.setTransform(50.7604,45.5519);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AAzAsQgDgCAAgCIAAhOQAAgDADgBQADgCADAAQADAAADACQABAAAAABQABAAAAABQAAAAABABQAAAAAAABIAABOQAAAAAAABQgBAAAAABQAAAAgBABQAAAAgBABIgGABQgDAAgDgBgAAXAsQgBgBAAAAQgBgBAAAAQAAgBgBAAQAAgBAAAAIAAhOQAAgBAAAAQABgBAAAAQAAgBABAAQAAgBABAAQACgCAEAAQADAAADACQAAAAABABQAAAAAAABQAAAAABABQAAAAAAABIAABOQAAAAAAABQgBAAAAABQAAAAAAABQgBAAAAABQgDABgDAAQgEAAgCgBgAgFAsQgBgBAAAAQAAgBgBAAQAAgBAAAAQAAgBAAAAIAAhOQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBABAAQACgCADAAQADAAADACQABAAAAABQABAAAAABQAAAAABABQAAAAAAABIAABOQAAAAAAABQgBAAAAABQAAAAgBABQAAAAgBABQgDABgDAAQgDAAgCgBgAgiAsQAAgBgBAAQAAgBgBAAQAAgBAAAAQAAgBAAAAIAAhOQAAgBAAAAQAAgBAAAAQABgBAAAAQABgBAAAAQADgCADAAQAEAAADACQAAAAABABQAAAAAAABQAAAAABABQAAAAAAABIAABOQAAAAAAABQgBAAAAABQAAAAAAABQgBAAAAABQgDABgEAAIgGgBgAg+AsQgBgBAAAAQgBgBAAAAQAAgBgBAAQAAgBAAAAIAAhOQAAgBAAAAQABgBAAAAQAAgBABAAQAAgBABAAQACgCAEAAQADAAADACQAAAAABABQAAAAABABQAAAAAAABQAAAAAAABIAABOQAAAAAAABQAAAAAAABQgBAAAAABQgBAAAAABQgDABgDAAQgEAAgCgBg");
	this.shape_9.setTransform(237.925,43.175);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(2).p("ABHhbQg7AAgoAbQgqAbAAAlQAAAmAqAbQAoAbA7AAg");
	this.shape_10.setTransform(264.975,44.6);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF0000").s().p("AgcBBQgqgaAAgnQAAglAqgbQAogbA7AAIAAC3Qg7AAgogbg");
	this.shape_11.setTransform(264.975,44.6);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(1,1,1).p("ABFAZIiJgx");
	this.shape_12.setTransform(269.55,47.1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#000000").ss(1,1,1).p("AhEAZICJgx");
	this.shape_13.setTransform(269.55,42.1);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#000000").ss(1,1,1).p("AhIAAICRAA");
	this.shape_14.setTransform(269.975,44.6);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#000000").ss(2,1,1).p("AAaAAQAAglgPgbQgPgbgVAAIAAC3QAWAAAOgbQAPgbAAgmg");
	this.shape_15.setTransform(274.675,44.6);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFF200").s().p("AgZhbQAVAAAPAbQAPAbAAAlQAAAmgPAbQgOAbgWAAg");
	this.shape_16.setTransform(274.675,44.6);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#000000").ss(2).p("ABxCSIjhAAQgxAAgjgjQgkgjAAgyIAAgzQAAgyAkgjQAjgjAxAAIDhAAQAxAAAkAjQAjAjAAAyIAAAzQAAAygjAjQgkAjgxAAg");
	this.shape_17.setTransform(270.075,71.525);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#414042").s().p("AhwCSQgxAAgjgjQgkgjAAgyIAAgzQAAgyAkgjQAjgjAxAAIDhAAQAxAAAkAjQAjAjAAAyIAAAzQAAAygjAjQgkAjgxAAg");
	this.shape_18.setTransform(270.075,71.525);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#000000").ss(2).p("ABxCSIjhAAQgxAAgjgjQgkgjAAgyIAAgzQAAgyAkgjQAjgjAxAAIDhAAQAxAAAkAjQAjAjAAAyIAAAzQAAAygjAjQgkAjgxAAg");
	this.shape_19.setTransform(38.225,71.525);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#414042").s().p("AhwCSQgxAAgjgjQgkgjAAgyIAAgzQAAgyAkgjQAjgjAxAAIDhAAQAxAAAkAjQAjAjAAAyIAAAzQAAAygjAjQgkAjgxAAg");
	this.shape_20.setTransform(38.225,71.525);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#000000").ss(2).p("AUQhOMgofAAAQgaAAgSATQgSASAAAaIAAAeQAAAbASASQASASAaAAMAofAAAQAaAAASgSQASgSAAgbIAAgeQAAgagSgSQgSgTgaAAg");
	this.shape_21.setTransform(153.525,74.8);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#414042").s().p("A0PBOQgaAAgSgSQgSgSAAgbIAAgeQAAgaASgSQASgTAaABMAofAAAQAagBASATQASASAAAaIAAAeQAAAbgSASQgSASgaAAg");
	this.shape_22.setTransform(153.525,74.8);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#000000").ss(2,1,1).p("ACiAAQAABDgwAvQgvAwhDAAQhCAAgvgwQgwgvAAhDQAAhCAwgvQAvgwBCAAQBDAAAvAwQAwAvAABCg");
	this.shape_23.setTransform(204.6526,43.4904,1.324,0.8309);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AhxByQgwgvAAhDQAAhCAwgvQAvgwBCAAQBDAAAvAwQAwAvAABCQAABDgwAvQgvAwhDAAQhCAAgvgwg");
	this.shape_24.setTransform(204.6526,43.4904,1.324,0.8309);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#000000").ss(2).p("AUXE0Qhfh/i0h/Qlqj+mvAAIggCcQgfCeAAAQQAAAZgPANQgPANgbAAIo+AAQhPAAAAgzQAAgxgWjfIgWjXQi0A2i0BuQloDbAAEaQAAAaGOAQQGTAQHugGQGlgGHmgXQD0gMCfgLg");
	this.shape_25.setTransform(156.3,38.8391);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#000000").ss(3).p("AQvEYQAcAPAcAdQAhAjBABNIB2AAQA2AAAmgmQAmgmAAg2IAAg1QAAg1gmgnQgmgmg2AAIg+AAIgQgOQAVgIANgbQANgcAAgkQAAglgPgcQgPgdgWgFIAAgCIgKAAQg0AAgpAVQgoAVgNAhQiThkilg8QjThMjhgFQgGgRgRgDQgMgCgKAGQgLAHgCAMQhAEyAAAeQAAAKgDAFQgGAHgSAAIo+AAQggAAgLgIQgGgEAAgKQAAgxgVjbQgQijgHg7QgBgNgKgHQgKgIgMABQgLABgIAJQgHAIgBALQi2A+iZBfQg5AjgxAmQipg4ivg2QgTgDgUARQgTARgFAYQgCAQACARQACAUAIAMQAIAKAKACQB8AVCiAmIgPAPQhvgXh9gYQhqgVgDAAQgUgBgRATQgSAUgBAYQgBAQAEARQAFATAJALQAJAKALAAQCHAICcARQgjA2gUA5IgDAAQg2AAgmAmQgmAnAAA1IAAA1QAAA2AmAmQAmAmA2AAICFAAQASgSAag6QAPgmAMgdAppE1QAhAqAlAyIU0AAQAAg+BKgnQAMgGAMgG");
	this.shape_26.setTransform(147.165,43.5691);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#000000").s().p("ATIG0QhAhNghgjQgcgdgcgPQC/gKCEgJQheh/i1iAQlpj9mwAAIgfCbQggCeAAAQQAAAZgPAOQgPANgbAAIo+AAQhPAAAAg0QAAgwgWjgIgWjXQi0A2i0BuQloDdAAEZQAAASDWAOIgbBDQgaA6gSASIiFAAQg2AAgmgmQgmgmAAg2IAAg1QAAg1AmgnQAmgmA2AAIADAAQAUg5Ajg2QicgRiHgIQgLAAgJgKQgJgLgFgTQgEgRABgQQABgYASgUQARgTAUABIBtAVIDsAvIAPgPQiigmh8gVQgKgCgIgKQgIgMgCgUQgCgRACgQQAFgYATgRQAUgRATADQCvA2CpA4QAxgmA5gjQCZhfC2g+QABgLAHgIQAIgJALgBQAMgBAKAIQAKAHABANQAHA7AQCjQAVDbAAAxQAAAKAGAEQALAIAgAAII+AAQASAAAGgHQADgFAAgKQAAgeBAkyQACgMALgHQAKgGAMACQARADAGARQDhAFDTBMQClA8CTBkQANghAogVQApgVA0AAIAKAAIAAACQAWAFAPAdQAPAcAAAlQAAAkgNAcQgNAbgVAIIAQAOIA+AAQA2AAAmAmQAmAnAAA1IAAA1QAAA2gmAmQgmAmg2AAgAojGRQglgyghgqQFEAIF4gFQF3gFGpgTIgYAMQhKAnAAA+g");
	this.shape_27.setTransform(147.165,43.5691);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.col = new lib.carcol();
	this.col.name = "col";
	this.col.setTransform(156.5,38.15,1,1,0,0,0,130.3,36);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_3
	this.stripe = new lib.carStripe();
	this.stripe.name = "stripe";
	this.stripe.setTransform(153.1,40.6,1,1,0,0,0,115.6,31);

	this.timeline.addTween(cjs.Tween.get(this.stripe).wait(1));

	// Layer_2
	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#000000").s().p("Ag2BlQgLgHgEgMQgEgNAGgLIBPiRQAHgLAMgEQANgEALAGQAMAHADAMQAEANgGALIhPCRQgHAMgMADIgKACQgHAAgHgEg");
	this.shape_28.setTransform(166.8367,23.9867);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().s("#000000").ss(2).p("ABHA3IiFhIIASggIBzA+");
	this.shape_29.setTransform(170.5598,27.048);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#414042").s().p("AhCgTIASghIBzA/IAAAqg");
	this.shape_30.setTransform(171,27.2875);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f().s("#000000").ss(2).p("AA6AgIhzg/");
	this.shape_31.setTransform(170.975,26.7875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(-1.5,-1.5,297.4,90.2), null);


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
	this.shape.graphics.f().s("#000000").ss(2).p("AnBBZQgEAwALAnQANAtAeAbQAZAWA2AQQCEAnCGgZQAJgBAGgEQAHgGAAgUIgBgYQBggGBfgCQAygBBTAIQBhAJAjABQAUABAGgLQAEgIgEgOQgIgcgagWQgRgPgggSQghgTg5gcQg8gdglgHQgfgGgbAEQgZAEgdAPQgTAJghAUQghAUgUALIgCg3QgChBgJghQgLghgEgRQgEgPACgYQABgdAAgJQgCgRgMgYQgKgVgNgRQgWgbg5geQgVgNgNgGQgXgMgJAJQhcBSglBFQg+B0gJB/g");
	this.shape.setTransform(45.1328,99.3115);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.col = new lib.bodycol();
	this.col.name = "col";
	this.col.setTransform(45.1,99.25,1,1,0,0,0,45.1,30.9);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11, new cjs.Rectangle(-2.9,67.4,100.4,63.900000000000006), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("ABRB+QgOgEgJgJQgGACgIABQgRABgNgKIgFAAQgHAAgFgBQgNAEgMgDIAAAAQgHAGgJACQgPAFgQgHQgIgDgGgFQgGAAgGgBQgKAIgMACQgQACgPgKQgJgGgFgJQgKgCgJgGQgOgKgEgPQgFgQAHgQQAIgPAOgHQAHgDAHgBIAAgDQACgNAIgJQAJgMAQgEIAAAAQADgHAGgGQAMgNAQgCIAGgBQADgMAJgKQAKgLANgDQANgCANAEIAHgJQAKgLAPgCQAQgBANAHQANAIAGAOIACgBQAOgDANAFQANAEAIAMQAJAMAAAOQAAAGgBAFIACABQAGgCAHAAQAUABANAPQANAPgCASIAEAAQAQAEAKAMQAJANAAARQAAARgLAMQgKAMgRACIgFABQgDAFgGAEQgNAJgQgCQgIAKgLAEQgIADgJAAIgKgBg");
	this.shape.setTransform(262.737,18.3188);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.498)").s().p("EA/VAC7QgNgDgJgKQgHADgIAAQgRABgNgJIgFAAQgHAAgFgCQgNAEgNgDQgHAGgIADQgQAEgQgHQgIgDgFgFIgNAAQgKAIgMABQgQACgOgJQgKgHgFgJQgKgBgJgHQgOgJgEgQQgEgPAHgQQAHgPAOgHQAHgEAHgBIAAgDQACgNAIgKQAKgLAPgEIABAAQADgIAFgGQAMgLAQgDIAHAAQACgMAJgKQAKgLAOgDQANgDAMAEIAHgJQALgKAQgCQAQgCANAIQAMAHAGAPIACgBQAOgEANAFQANAFAJAMQAIALAAANIgBAMIACAAQAGgCAHABQAVAAANAPQAMAPgBATIADABQAQADAKANQAKAMgBARQAAARgKAMQgKAMgRADIgFABIgJAIQgNAJgRgBQgIAJgLAEQgIAEgJAAIgKgCgEgq4AChQgOgDgJgKQgGADgIAAQgRABgNgJIgFAAQgHAAgGgCQgNAEgMgDIAAAAQgHAGgJADQgPAEgQgHQgIgDgGgFQgGABgGgBQgKAIgMABQgQACgPgJQgJgHgGgJQgJgCgJgGQgOgKgEgPQgFgPAHgQQAHgQAPgGQAHgEAHgBIAAgDQACgNAIgKQAJgKAQgEIAAAAQADgIAGgGQAMgMAQgDIAGAAQADgNAJgJQAKgLANgEQANgCAMAEIAIgJQAKgKAQgCQAQgCANAIQANAHAGAOIACAAQAOgEANAFQANAFAIAMQAJALAAAOIgBALIACABQAGgCAHABQAUAAANAOQANAPgCATIAEABQAQADAKANQAJAMAAARQAAARgLAMQgKAMgRADIgFABIgJAIQgNAJgRgBQgHAJgLAEQgIAEgJAAIgKgCgEg8yAByQgNgEgKgJQgGACgIABQgRABgNgKIgFAAQgHAAgGgCQgMAFgNgDQgHAGgIACQgQAFgQgHQgIgDgGgFIgMgBQgKAIgMACQgQACgOgKQgKgGgFgJQgKgCgJgGQgOgKgEgQQgFgPAIgQQAHgOAOgHQAHgDAHgBIAAgEQACgNAIgJQAJgMAQgEQADgHAGgHQAMgMAQgCIAGgBQADgMAJgKQAKgLAOgDQAMgDANAFIAHgJQALgLAQgCQAQgCANAIQAMAIAGAOIACgBQAOgDANAEQANAFAJAMQAIAMAAAOIgBALIACABQAGgCAHAAQAVABANAPQAMAPgBASIADABQAQAEAKALQAKANgBAQQAAASgKALQgLANgQACIgFABIgJAIQgNAJgRgBQgIAJgLAFQgIADgJAAIgKgBgEAo4ABAQgNgEgJgJQgHACgHABQgSABgMgKIgGABQgGAAgGgCQgNAEgMgDIgBAAQgHAGgIACQgPAFgQgHQgIgDgGgFIgMAAQgKAIgNABQgQACgOgKQgKgGgFgJQgKgCgJgGQgOgKgEgOQgEgQAHgPQAHgQAOgHQAHgDAHgBIAAgDQACgNAIgKQAKgMAPgEIABAAQADgHAGgGQALgNAQgCIAHAAQACgNAJgKQALgLANgDQANgCAMAEIAHgJQALgKAQgCQAQgCANAHQAMAIAHAOIABAAQAOgEANAFQANAEAJAMQAIAMABAOIgBALIACABQAGgCAGAAQAVABANAPQAMAPgBATIADAAQARAEAJAMQAKANAAARQgBAQgKAMQgKAMgRADIgFAAQgEAFgFAEQgNAJgRgCQgIAKgLAEQgIADgIAAIgLgBg");
	this.shape_1.setTransform(448.9919,30.1102);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.instance = new lib.os_mn12();
	this.instance.setTransform(844.2,28.55,0.5892,0.5892,0,0,0,43.9,47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#6FD2F7","#60B4D4"],[0,1],0,-86.6,0,86.7).s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape_2.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,942,173.4), null);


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

}).prototype = getMCSymbolPrototype(lib.os_startLine, new cjs.Rectangle(-2.5,-2.5,291.5,370.6), null);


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
	this.instance = new lib.os_mn12();
	this.instance.setTransform(166,48.4,1,1,0,0,180,43.9,47.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// sky
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C6E9FD").s().p("EhJlApaMAAAhSzMCTLAAAMAAABSzg");
	this.shape.setTransform(471,265);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn9, new cjs.Rectangle(0,0,942,530), null);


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


(lib.justgrassBlades = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tarmac();
	this.instance.setTransform(45.45,-7.6,0.5671,0.5671,0,0,0,71.2,27.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.justgrassBlades, new cjs.Rectangle(-5.5,-20,110.9,44.5), null);


(lib.hair = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.hair_0 = new lib.hair_0();
	this.hair_0.name = "hair_0";
	this.hair_0.setTransform(41.4,13.9,1,1,0,0,0,32.6,24.6);

	this.hair_1 = new lib.hair_1();
	this.hair_1.name = "hair_1";
	this.hair_1.setTransform(37.8,17.8,1,1,0,0,0,30.7,24.8);

	this.hair_2 = new lib.hair_2();
	this.hair_2.name = "hair_2";
	this.hair_2.setTransform(37.45,19.85,1,1,0,0,0,33,20.4);

	this.hair_3 = new lib.hair_3();
	this.hair_3.name = "hair_3";
	this.hair_3.setTransform(34.6,15.95,1,1,0,0,0,30.1,27.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_0}]}).to({state:[{t:this.hair_1}]},1).to({state:[{t:this.hair_2}]},1).to({state:[{t:this.hair_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.5,-11.8,69.5,55.5);


(lib.Flame1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol14();
	this.instance.setTransform(41.2,27.8,1,1,0,0,0,11.5,27.8);

	this.instance_1 = new lib.Symbol13();
	this.instance_1.setTransform(41.15,27.8,1,1,0,0,0,11.4,27.8);

	this.instance_2 = new lib.Symbol12();
	this.instance_2.setTransform(41.15,27.8,1,1,0,0,0,12.3,27.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(28.9,0,24.6,55.7);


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

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2).p("ADOhJQgGAEhPAfQhKAdACAFQAAACADAGQACAHgDACQgGADgCgMQgBgNgFgDQgCgBgGAAQgRABgBAJQgBADAEAHQABADgCADQgCADgDgBQgBAAgDgDQgKgUgGgJQgJgQgNgKQg0gzgegVQg0gmgxAUQgsARgDAtQgEAnAaApQAuBLCSAsQA7ASAmgHQBkgTB0hcQgCgDgSgfQgLgUgSggQgBgCgCgDQgCgFgDgFg");
	this.shape.setTransform(26.5834,14.0767);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag2APIAcAzIgBABIgBABQgHAAgTg1gAg2APIgDgHIADgEQALgOAIgWQAGgSAFgGQAKgMAPABQALAAARAGQAHACAGAGQAIAGAFAIQAEAGgDAFIgEAEQgDACgBADQAAACACAFQACAKgIAGIgEADQgBADABAGQgBADgDACIgFAEQgCACAAADIAAAEQgBAFgHADQgNAEgOAHQgOAHgGAGIgcgzgAg2APIAAAAg");
	this.shape_1.setTransform(53.5521,6.7604);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.col = new lib.col();
	this.col.name = "col";
	this.col.setTransform(26.4,14.1,1,1,0,0,0,26.4,14.1);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(-4.8,-1,64.1,31.6), null);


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
	this.info.lineWidth = 94;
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

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-5.5,-4.3,132.3,29), null);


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


(lib.asdd1 = function(mode,startPosition,loop,reversed) {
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
	this.center = new lib.asdd4();
	this.center.name = "center";
	this.center.setTransform(18,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.center).wait(1));

	// Layer_2
	this.left = new lib.asdd3();
	this.left.name = "left";
	this.left.setTransform(2,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.left).wait(1));

	// Layer_3
	this.instance = new lib.asdd5();
	this.instance.setTransform(31,26.5,1,1,0,0,0,0,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.asdd1, new cjs.Rectangle(-0.2,-0.2,81.2,64.8), null);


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


(lib.tarmacall = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.justgrassBlades();
	this.instance.setTransform(84.45,-41.3,1,1,0,0,0,10.8,5.5);

	this.instance_1 = new lib.justgrassBlades();
	this.instance_1.setTransform(776.5,-37.6,1,1,0,0,0,10.8,5.5);

	this.instance_2 = new lib.justgrassBlades();
	this.instance_2.setTransform(548.35,-37.6,1,1,0,0,0,10.8,5.5);

	this.instance_3 = new lib.justgrassBlades();
	this.instance_3.setTransform(372.25,-41.3,1,1,0,0,0,10.8,5.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_1
	this.instance_4 = new lib.tarmac2();
	this.instance_4.setTransform(665.75,214.6,1,1,0,0,0,71.2,27.9);

	this.instance_5 = new lib.tarmac2();
	this.instance_5.setTransform(637.6,115.6,1,1,0,0,0,71.2,27.9);

	this.instance_6 = new lib.tarmac2();
	this.instance_6.setTransform(679.05,342.35,1,1,0,0,0,71.2,27.9);

	this.instance_7 = new lib.tarmac2();
	this.instance_7.setTransform(644.75,31.8,1,1,0,0,0,71.2,27.9);

	this.instance_8 = new lib.tarmac2();
	this.instance_8.setTransform(102.7,201.25,1,1,0,0,0,71.2,27.9);

	this.instance_9 = new lib.tarmac2();
	this.instance_9.setTransform(297.05,170.5,1,1,0,0,0,71.2,27.9);

	this.instance_10 = new lib.tarmac2();
	this.instance_10.setTransform(482.95,208.15,1,1,0,0,0,71.2,27.9);

	this.instance_11 = new lib.tarmac2();
	this.instance_11.setTransform(445.8,114.3,1,1,0,0,0,71.2,27.9);

	this.instance_12 = new lib.tarmac2();
	this.instance_12.setTransform(438.55,307.8,1,1,0,0,0,71.2,27.9);

	this.instance_13 = new lib.tarmac2();
	this.instance_13.setTransform(280.2,302,1,1,0,0,0,71.2,27.9);

	this.instance_14 = new lib.tarmac2();
	this.instance_14.setTransform(112.7,342.35,1,1,0,0,0,71.2,27.9);

	this.instance_15 = new lib.tarmac2();
	this.instance_15.setTransform(827.95,324.35,1,1,0,0,0,71.2,27.9);

	this.instance_16 = new lib.tarmac2();
	this.instance_16.setTransform(829.2,208.15,1,1,0,0,0,71.2,27.9);

	this.instance_17 = new lib.tarmac2();
	this.instance_17.setTransform(826.95,115.6,1,1,0,0,0,71.2,27.9);

	this.instance_18 = new lib.tarmac2();
	this.instance_18.setTransform(451.25,30.25,1,1,0,0,0,71.2,27.9);

	this.instance_19 = new lib.tarmac2();
	this.instance_19.setTransform(824.95,30.25,1,1,0,0,0,71.2,27.9);

	this.instance_20 = new lib.tarmac2();
	this.instance_20.setTransform(125.55,107.4,1,1,0,0,0,71.2,27.9);

	this.instance_21 = new lib.tarmac2();
	this.instance_21.setTransform(271.25,27.4,1,1,0,0,0,71.2,27.9);

	this.instance_22 = new lib.tarmac2();
	this.instance_22.setTransform(107.5,17.55,1,1,0,0,0,71.2,27.9);

	this.instance_23 = new lib.tarmac2();
	this.instance_23.setTransform(107.5,17.55,1,1,0,0,0,71.2,27.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Layer_2
	this.instance_24 = new lib.Symbol7();
	this.instance_24.setTransform(492.9,151.4,1,1,0,0,0,492.9,188.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmacall, new cjs.Rectangle(0,-66.8,942,488.5), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#123807").p("AARA0IAwgKQgjAagpgCQAaAQA4gFQBAgHAXAHAARA0QgLAEgLAAAgHArQALgRAUgLQAagPAcAEQgNAWgXAOQgMAIgNAEAgbgkIAHBZQAOgoAKgTQAQggAVgUQgVA1gbAwQgDAGgDAGAgbgkIgBgGAggA4QAAgBAAgBQgFgGgGgIIAIAOIACAFQAAgBABgCIACABQgBgBgBgCQAHgsgCguAgjA2IADACAh8BJQAwgFAzAIIhcg6IBSAkAgrAoQgagkgOgqg");
	this.shape.setTransform(170.1411,83.4024);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#123807").p("AiBBDQAmgEAkAOQgiggglgmIBMA2QgDgNgYgpQgTgfAEgWQAjAtATA3QACgrADgVQAFgjAKgbQABA1gKAyQAWg+Amg0QgVBFgjA7QAjgvA6gWQAEAXgeAQQgPAIgHAEQgNAIgGAIQAqgRAugHQgPAUgcANQgTAIghAKQAjgHAlABQgRAOgWAHQAIAGAMABQAHABAQgBQAugDAqAR");
	this.shape_1.setTransform(910.446,62.9841);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#123807").p("AiCBEQAfAOAjAEIhAg+QAnASAfAiQgBgwgPgwQATAuAdApQAFhBALhFIABB8QATg0AOgYQAWgpAfgWQgUBXhDA+QAzgfA9gJQgxAlg7AFQA1AAAzgIQgyARg2AMIDAAKAiCBEIg1gdAivBxQAzgIA0gEIg6gh");
	this.shape_2.setTransform(823.4667,85.8015);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#123807").p("AiCBEQAfAOAjAEIhAg+QAnASAfAiQgBgwgPgwQATAuAdApQAFhBALhFIABB8QATg0AOgYQAWgpAfgWQgUBXhDA+QAzgfA9gJQgxAlg7AFQA1AAAzgIQgyARg2AMIDAAKAivBxQAzgIA0gEIg6ghIg1gd");
	this.shape_3.setTransform(713.1167,84.6015);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#123807").p("AivBxQAzgIA0gEIg6ghIg1gdAiCBEQAfAOAjAEIhAg+QAnASAfAiQgBgygPguQAUAvAcAoQAFhCALhEIABB8QASgzAPgZQAXgpAegXQgUBYhCA+QA0ggA7gIQgxAlg7AEQAzAAA1gHQgyARg2AMQA/ADCBAH");
	this.shape_4.setTransform(24.7173,84.602);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#123807").p("AikA4IBMAMQgvgsgjg2IBcBSIgLheQALAtARAsQAFg7AWg9QAIA1gPA1QAZgoAQgUQAagfAegOQgYAygmApQAbgXAQgJQAagQAYgCQgIAVgmAPQgpASgLAOQAsgWAyAFQgkASgoAOIBZgFQgvAKguAUQAwAJA0gEQAmgDAHAAQAZABARAK");
	this.shape_5.setTransform(476.4871,86.9046);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#123807").p("AiHAyIA/AKQgoglgdgsIBNBEIgJhPQAJAmAPAlQAEgzATgyQAGAvgNAqQAWghAMgRQAXgaAYgMQgTApggAjQAVgTAOgHQAWgOAUgBQgGARggAMQgjAQgIAMQAkgTAqAEQgfAQggALIBKgEQgoAIgmARQApAHArgDQAfgCAHAAQAVAAAOAI");
	this.shape_6.setTransform(373.4069,79.4903);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_7.setTransform(912.5212,116.75,1.1775,1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_8.setTransform(912.4917,136.75,1.1775,1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_9.setTransform(853.6474,116.75,1.1775,1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_10.setTransform(853.618,136.75,1.1775,1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_11.setTransform(794.7737,116.75,1.1775,1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_12.setTransform(735.8999,116.75,1.1775,1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_13.setTransform(794.7442,136.75,1.1775,1);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_14.setTransform(735.8705,136.75,1.1775,1);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_15.setTransform(677.0556,116.75,1.1775,1);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#EAE4CC").s().p("Aj5BkIABjHIHyAAIAADHg");
	this.shape_16.setTransform(676.9967,136.75,1.1775,1);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#EAE4CC").s().p("AkoBkIABjHIJQAAIgBDHg");
	this.shape_17.setTransform(618.1438,116.75,0.993,1);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_18.setTransform(559.2712,116.75,1.1775,1);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_19.setTransform(618.1155,136.75,1.1775,1);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_20.setTransform(559.2417,136.75,1.1775,1);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_21.setTransform(500.3974,116.75,1.1775,1);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_22.setTransform(500.368,136.75,1.1775,1);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_23.setTransform(441.5237,116.75,1.1775,1);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_24.setTransform(382.6499,116.75,1.1775,1);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_25.setTransform(441.4942,136.75,1.1775,1);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_26.setTransform(382.6205,136.75,1.1775,1);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_27.setTransform(323.8056,116.75,1.1775,1);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_28.setTransform(264.9319,116.75,1.1775,1);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#EAE4CC").s().p("Aj5BkIABjHIHyAAIAADHg");
	this.shape_29.setTransform(323.7467,136.75,1.1775,1);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_30.setTransform(264.9024,136.75,1.1775,1);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_31.setTransform(206.0581,116.75,1.1775,1);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_32.setTransform(147.1844,116.75,1.1775,1);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_33.setTransform(206.0287,136.75,1.1775,1);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_34.setTransform(147.1549,136.75,1.1775,1);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_35.setTransform(88.3106,116.75,1.1775,1);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_36.setTransform(29.4369,116.75,1.1775,1);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#EAE4CC").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_37.setTransform(88.2812,136.75,1.1775,1);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#9B0D0D").s().p("Aj5BkIAAjHIHzAAIAADHg");
	this.shape_38.setTransform(29.4369,136.75,1.1775,1);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQADgDAEACQAFABACAFQABAHgIAKIgJALIAAAagAgCgaQgGAFABAXQARgQgDgIQgBgEgEgBIgCAAIgCABg");
	this.shape_39.setTransform(837.9113,84.4719);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#000000").s().p("AgJAgIAAgdQgBgDABgLQAAgPAFgEQADgCAEABQAFACACAFQABAGgIALIgKAKIAAAdgAgCgcQgIAGADAWQAQgPgCgJQAAgDgFgCIgCAAg");
	this.shape_40.setTransform(839.9529,84.1719);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#000000").s().p("AgIAiIAAggQgCgCABgLQAAgPAGgFQADgCADABQAGACABAFQACAJgSATIAAAfgAgCgdQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAQAAAAAAAAQAAAAgBAAQAAAAAAABQgBAAAAAAg");
	this.shape_41.setTransform(841.9781,83.9469);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgEQAEgDADABQAGADABAEQABAGgIALQgEAHgFAEIAAAcgAgCgcQgHAGADAXQAPgRgBgIQgBgDgFgBIgCgBg");
	this.shape_42.setTransform(844.0118,83.725);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQADgDAEACQAGACABAEQACAKgSASIAAAagAgCgaQgGAFABAXQARgQgCgIQgBgDgFgCIgCAAg");
	this.shape_43.setTransform(846.0642,83.975);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQADgCAEABQAGADABAEQACAKgSASIAAAcgAgCgcQgGAFABAYQARgRgDgIQgBgEgEAAIgCgBg");
	this.shape_44.setTransform(848.1095,83.4219);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#000000").s().p("AgJAiIAAggIAAgNQAAgPAFgFQADgCAEABQAFACACAFQABAGgIALQgFAIgFADIAAAfgAgCgdQgGAFABAYQAQgQgCgJQgBgEgEAAIgCgBg");
	this.shape_45.setTransform(850.1613,82.7469);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#000000").s().p("AgIAgIAAgdQgCgCABgLQAAgPAGgFQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAg");
	this.shape_46.setTransform(852.1781,82.3219);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAGgEQADgDADACQAGABABAFQACAKgSASIAAAagAgCgaQgHAGADAWQAPgRgBgHQgBgEgFgBIgCAAQAAAAAAAAQAAAAgBAAQAAAAAAAAQgBABAAAAg");
	this.shape_47.setTransform(854.2142,81.7219);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#000000").s().p("AgJAgIAAgdIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAdgAgCgcQgGAFABAXQAQgQgBgIQgBgDgFgCIgCAAg");
	this.shape_48.setTransform(856.2642,80.5107);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#000000").s().p("AgJAiIAAggIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAggAgCgdQgGAFABAYQARgRgDgIQgBgDgEgCIgCAAg");
	this.shape_49.setTransform(858.3095,79.0857);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQADgCAEABQAFACACAFQACAJgTATIAAAcgAgCgcQgGAFABAYQAQgQgCgJQAAgDgFgCIgCAAIgCABg");
	this.shape_50.setTransform(860.3593,77.5719);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#000000").s().p("AAHAfIAAgZQgGgGgDgFQgIgLABgGQABgFAGgCQADgBADACQAIAHgDAaIAAAagAgHgWQgCAIAQARQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_51.setTransform(835.0604,84.4469);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_52.setTransform(833.0066,84.3719);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#000000").s().p("AAHAiIAAggIgJgKQgJgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgBgeQgFACgBADQgCAKAQAPQADgXgHgGIgDgBg");
	this.shape_53.setTransform(830.9547,83.9469);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#000000").s().p("AAHAgIAAgdIgKgKQgIgLACgGQAAgFAGgCQAEgBADACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAKAQAOQACgWgHgGQAAAAAAAAQAAgBgBAAQAAAAAAAAQgBAAAAAAg");
	this.shape_54.setTransform(828.9523,83.9719);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#000000").s().p("AAHAfIAAgaQgTgSADgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_55.setTransform(826.9017,83.7357);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQAAgEAHgDQADgBADADQAIAGgDAaIAAAdgAgCgcQgEABgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_56.setTransform(824.8517,83.175);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#000000").s().p("AAHAiIAAgfQgFgEgEgHQgJgLACgHQABgEAGgCQADgBADADQAIAGgDAaIAAAggAgCgdQgEABgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_57.setTransform(822.8047,82.5);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQADgXgHgGIgDgBIgBAAQgFACgBADg");
	this.shape_58.setTransform(820.7566,82.0719);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgFgGQgIgLACgHQAAgEAGgCQAEgCADADQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAIAQAQQADgWgIgGIgCgBg");
	this.shape_59.setTransform(818.7523,81.475);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#000000").s().p("AAHAgIAAgdIgKgKQgIgLACgGQAAgFAHgCQACgBAEACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAJAQAPQACgXgGgFQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAAAAAAAg");
	this.shape_60.setTransform(816.7041,80.2719);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#000000").s().p("AAHAiIAAggQgTgSADgJQAAgEAHgDQADgBADACQAIAHgDAaIAAAggAgCgdQgEABgBADQgCAIAQARQACgXgGgGIgDgBg");
	this.shape_61.setTransform(814.6517,79.05);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#000000").s().p("AAHAgIAAgdQgSgSACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgCgdQgEACgBADQgCAKAQAOQACgXgGgFIgDgBg");
	this.shape_62.setTransform(812.6064,77.5719);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#000000").s().p("AgDA1QgHgCgCgGQgBgHAKgMIAMgOIAAhAIADAAIAABBQAEAegKAIQgCACgEAAgAgJAtQAAAEAHACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_63.setTransform(860.3728,66.725);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#000000").s().p("AgDAsQgHgCgCgFQgBgIAKgMQAHgJAGgEIAAgwIACAAIAAAxQAEAdgKAJQgDACgDAAgAgJAkQABAFAGABQAEABADgCQAEgEABgNQABgKgBgHQgVAUACAJg");
	this.shape_64.setTransform(858.0249,68.9);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#000000").s().p("AgDAqQgIgDgBgFQgCgMAXgVIAAgqIADAAIAAArQADAegJAIQgCACgEAAgAgKAiQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_65.setTransform(855.7105,70.375);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgrIACAAIAAAsQAEAegKAIQgDADgDAAgAgJAiQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_66.setTransform(853.3708,71.675);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#000000").s().p("AgDArQgHgCgCgGQgBgHAKgMQAHgIAGgFIAAguIACAAIAAAvQAEAdgKAIQgDADgDAAgAgJAjQABAEAGACQAEACADgDQAEgEABgNQABgJgBgJQgWAUADAKg");
	this.shape_67.setTransform(851.0377,72.8);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#000000").s().p("AgDArQgIgDgBgFQgBgHAKgMIAMgOIAAgsIADAAIAAAtQAEAegKAIQgCACgEAAgAgKAjQACAEAGACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_68.setTransform(848.7228,73.475);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgqIACAAIAAArQAEAegKAIQgCACgEAAgAgJAiQAAADAHADQAEABADgDQAHgGgCgcQgWAUADAKg");
	this.shape_69.setTransform(846.3729,74.025);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#000000").s().p("AgDApQgIgCgBgFQgCgMAXgVIAAgqIADAAIAAAqQADAegJAJQgDACgDAAgAgKAhQABAEAGACQAEACADgDQAIgHgCgbQgWATACAKg");
	this.shape_70.setTransform(844.0605,74.425);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#000000").s().p("AgDAqQgHgBgCgHQgBgGAKgNIAMgOIAAgqIADAAIAAArQAEAegKAJQgCABgEABgAgJAiQABAEAGACQADABADgCQAIgHgCgbQgWATADAKg");
	this.shape_71.setTransform(841.7228,74.85);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgVIAAgrIACAAIAAArQAEAegKAJQgCABgEAAgAgJAiQAAADAHADQAEACADgDQAEgFABgMQABgKgBgIQgWAUADAKg");
	this.shape_72.setTransform(839.3729,75.05);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#000000").s().p("AgCAnQgGgCgBgFQgCgJASgUIAAgpIACAAIAAAqQADAbgIAHQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAgAgHAgQABADAEACQACAAADgBQAGgFgCgZQgQARACAJg");
	this.shape_73.setTransform(837.3066,74.875);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgNQAFgHAHgEIAAgnIADAAIAAAnQADAdgJAIQgDADgDgBgAgKAfQACAEAGACQADABADgCQAIgHgCgcQgVAVABAJg");
	this.shape_74.setTransform(835.2627,74.9);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgNQAHgIAGgDIAAgnIACAAIAAAnQAEAdgKAIQgDADgDgBgAgJAfQABAEAGACQADABAEgCQAHgHgCgcQgVAVACAJg");
	this.shape_75.setTransform(833.0249,74.9);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#000000").s().p("AgDAnQgIgCgBgFQgCgNAXgTIAAgmIADAAIAAAmQAEAdgKAIQgDADgDAAgAgKAfQACAEAGABQADACADgDQAIgGgCgcQgVAUABAKg");
	this.shape_76.setTransform(830.8706,74.75);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIgBglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_77.setTransform(828.7708,74.475);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgDACgDAAgAgKAfQABAEAGACQAEABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_78.setTransform(826.6105,74.125);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgCACgEAAgAgKAfQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_79.setTransform(824.6605,73.725);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgCACgEAAgAgKAfQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_80.setTransform(824.6605,73.725);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_81.setTransform(822.5358,73.325);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgCgMAYgUIAAglIACAAIAAAmQAEAdgKAIQgDACgDAAgAgJAeQABAFAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAJg");
	this.shape_82.setTransform(820.5396,72.75);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMQAGgJAGgEIAAgmIADAAIAAAnQADAdgJAIQgEACgCAAgAgKAfQABAEAGACQAEABADgCQAIgIgCgbQgWAUACAKg");
	this.shape_83.setTransform(818.6627,72);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_84.setTransform(816.7729,71.125);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_85.setTransform(814.9896,70.025);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgMIAMgNIAAglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAAEAHACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_86.setTransform(813.2228,68.975);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#000000").s().p("AgCAiQgHgCAAgEQgCgKASgSIAAghIACAAIAAAhQADAagIAHQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAgAgHAbQABADAEACQADAAACgBQAGgFgCgYQgQARACAIg");
	this.shape_87.setTransform(812.2064,67.275);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#000000").s().p("AiBAGIgWgHIAXgGQA6gQBGAAQBHAAA7ARIAWAGIgWAGQg3AShKAAQhJAAg5gSgAh+AAQA9ANBDAAQBDAAA6gNQg/gMhBAAQhBAAg8AMg");
	this.shape_88.setTransform(836.525,65.675);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#000000").s().p("Ai/BIQg8gcgEgnIgBgFQABgsBKggQBMggBpAAQBqAABMAgQBKAgAAAsIAAAFQgEAng8AcQglASgyAJQgzAKg2AAQhwAAhPglgAiyhKQhLAfAAArIAAAFQAEAlA7AcQAlARAyAKQAyAJA1AAQA2AAAygJQAygKAlgRQA7gcAEglIAAgFQAAgrhLgfQhKgghpAAQhoAAhKAggAh+AwQgzgRgOgaQgDgFAAgIQAAgfA6gVQA6gWBRAAQBRAAA6AWQA6AVAAAfQAAAIgEAFQgNAag1ARQg5AShGAAQhJAAg4gSgAiHg7Qg5AVAAAeQAAAHADAFQANAZAzAQQA3ASBJAAQBHAAA3gRQA0gRANgZQADgFAAgHQAAgeg5gVQg4gVhRAAQhQAAg6AVg");
	this.shape_89.setTransform(836.4,60.225);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#000000").s().p("Ai+BHQg8gcgEgmIAAgFQAAgrBKggQBLggBpABQBqgBBKAgQBLAgAAArIAAAFQgEAlg8AdQhNAkhyAAQhxAAhNgkgAiIg7Qg5AVAAAfQAAAFADAHQANAZAzARQA2ASBKAAQBIAAA3gRQA2gSAMgZQAEgHAAgFQAAgfg6gVQg5gWhSAAQhQAAg6AWg");
	this.shape_90.setTransform(836.425,60.2);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#000000").s().p("AiyBlQglgRgUgWQgTgWgCgYIAAiWIADAAIAAABQAEAlA7AcQAlARAyAKQAyAJA1AAQA2AAAygJQAygKAlgRQA7gcAEglIAAgBIACAAIAACWQgBAYgTAWQgVAWgkARQhKAihpAAQhoAAhKgigAj9APQABAYAUAVQAUAWAjAQQBKAjBnAAQBoAABKgjQBKgiACgxIAAiKQgKAhg0AYQglASgyAJQgzAKg2AAQhwAAhPglQgzgYgLghg");
	this.shape_91.setTransform(836.4,74.125);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#515151").s().p("AiyBkQhKgjgCgyIAAiUQAEAmA8AcQBNAkBxAAQByAABNgkQA8gdAEglIAAAAIAACUQgCAyhKAjQhLAihoAAQhnAAhLgig");
	this.shape_92.setTransform(836.425,74.125);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#000000").s().p("AAAACIAAgDIABAAIAAADg");
	this.shape_93.setTransform(810.875,75.6);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#000000").s().p("AADgHQhJAAguASIgBgCQAugTBKABQBAgBAzATIgBACQgzgSg/AAg");
	this.shape_94.setTransform(836.325,61.3);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#000000").s().p("AADgHQhJAAguARIgBgBQAwgTBIABQA9gBA2ATIgBABQgzgRg/AAg");
	this.shape_95.setTransform(836.325,58.7);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#000000").s().p("AADgHQhKgBgtATIgBgDQAvgRBJgBQA/ABA0ARIgBADQgzgTg/ABg");
	this.shape_96.setTransform(836.325,56.15);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#000000").s().p("AB+BCQg6gRhGAAQhEAAg6AQIAAAAQg0gRgNgZQgEgHAAgHQAAgeA7gWQA6gWBQAAQBRAAA7AWQA5AWAAAeQABAHgEAHQgNAag2ARgAB+A/QA0gQAOgZQADgHAAgGQAAgdg5gVQg5gVhRAAQhQAAg5AVQg5AVAAAdQAAAGADAHQANAZAyAQQA7gQBDAAQBDAAA9AQg");
	this.shape_97.setTransform(836.65,58.475);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#333333").s().p("AgCAwQhEAAg6AQQgzgRgNgZQgEgIAAgFQAAgeA6gVQA6gWBQAAQBSAAA5AWQA5AVAAAeQAAAFgDAIQgNAZg2ASQg7gRhFAAg");
	this.shape_98.setTransform(836.65,58.475);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f().s("#000000").ss(3).p("AEAhSQAAgthLggQhLgghqAAQhpAAhMAgQhLAgAAAtIAACbIABAAQACAbAXAXIASANQAUAPAOAGQA+AeBaAEIAaABQAsAAArgIIApgJIACgBIATgFIACgBIAcgLIAMgHQAKgFAKgGIABgBQALgHAIgIIABgBQAXgYABgagABugfQgzAMg4AAQg7AAgzgMQA0gJA3AAQA2AAA4AJg");
	this.shape_99.setTransform(836.4,68.5);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#000000").s().p("AgZC/QhagEg/geQgNgGgVgPIgSgOQgXgWgCgbIgBAAIAAibQABgtBKggQBMgfBpgBQBqABBMAfQBKAgAAAtIAACaQgBAbgXAWIgCACQgHAIgLAHIgBABIgTALIgNAHIgdALIgBABIgTAFIgCABIgpAJQgrAIgsAAgAhqgfQAyANA7AAQA4AAAzgNQg3gJg3AAQg3AAgzAJg");
	this.shape_100.setTransform(836.4,68.5);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQADgDAEACQAFABACAFQABAHgIAKIgJALIAAAagAgCgaQgGAFABAXQARgQgDgIQgBgEgEgBIgCAAIgCABg");
	this.shape_101.setTransform(281.7113,81.5219);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#000000").s().p("AgJAgIAAgdQgBgDABgLQAAgPAFgEQADgCAEABQAFACACAFQABAGgIALIgKAKIAAAdgAgCgcQgIAGADAWQAQgPgCgJQAAgDgFgCIgCAAg");
	this.shape_102.setTransform(283.7529,81.2219);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#000000").s().p("AgIAiIAAggQgCgCABgLQAAgPAGgFQADgCADABQAGACABAFQACAJgSATIAAAfgAgCgdQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAQAAAAAAAAQAAAAgBAAQAAAAAAABQgBAAAAAAg");
	this.shape_103.setTransform(285.7781,80.9969);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgEQAEgDADABQAGADABAEQABAGgIALQgEAHgFAEIAAAcgAgCgcQgHAGADAXQAPgRgBgIQgBgDgFgBIgCgBg");
	this.shape_104.setTransform(287.8118,80.775);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQADgDAEACQAGACABAEQACAKgSASIAAAagAgCgaQgGAFABAXQARgQgCgIQgBgDgFgCIgCAAg");
	this.shape_105.setTransform(289.8642,81.025);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQADgCAEABQAGADABAEQACAKgSASIAAAcgAgCgcQgGAFABAYQARgRgDgIQgBgEgEAAIgCgBg");
	this.shape_106.setTransform(291.9095,80.4719);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#000000").s().p("AgJAiIAAggIAAgNQAAgPAFgFQADgCAEABQAFACACAFQABAGgIALQgFAIgFADIAAAfgAgCgdQgGAFABAYQAQgQgCgJQgBgEgEAAIgCgBg");
	this.shape_107.setTransform(293.9613,79.7969);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#000000").s().p("AgIAgIAAgdQgCgCABgLQAAgPAGgFQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAg");
	this.shape_108.setTransform(295.9781,79.3719);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAGgEQADgDADACQAGABABAFQACAKgSASIAAAagAgCgaQgHAGADAWQAPgRgBgHQgBgEgFgBIgCAAQAAAAAAAAQAAAAgBAAQAAAAAAAAQgBABAAAAg");
	this.shape_109.setTransform(298.0142,78.7719);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#000000").s().p("AgJAgIAAgdIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAdgAgCgcQgGAFABAXQAQgQgBgIQgBgDgFgCIgCAAg");
	this.shape_110.setTransform(300.0642,77.5607);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#000000").s().p("AgJAiIAAggIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAggAgCgdQgGAFABAYQARgRgDgIQgBgDgEgCIgCAAg");
	this.shape_111.setTransform(302.1095,76.1357);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQADgCAEABQAFACACAFQACAJgTATIAAAcgAgCgcQgGAFABAYQAQgQgCgJQAAgDgFgCIgCAAIgCABg");
	this.shape_112.setTransform(304.1593,74.6219);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#000000").s().p("AAHAfIAAgZQgGgGgDgFQgIgLABgGQABgFAGgCQADgBADACQAIAHgDAaIAAAagAgHgWQgCAIAQARQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_113.setTransform(278.8604,81.4969);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_114.setTransform(276.8066,81.4219);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#000000").s().p("AAHAiIAAggIgJgKQgJgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgBgeQgFACgBADQgCAKAQAPQADgXgHgGIgDgBg");
	this.shape_115.setTransform(274.7547,80.9969);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#000000").s().p("AAHAgIAAgdIgKgKQgIgLACgGQAAgFAGgCQAEgBADACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAKAQAOQACgWgHgGQAAAAAAAAQAAgBgBAAQAAAAAAAAQgBAAAAAAg");
	this.shape_116.setTransform(272.7523,81.0219);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#000000").s().p("AAHAfIAAgaQgTgSADgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_117.setTransform(270.7017,80.7857);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQAAgEAHgDQADgBADADQAIAGgDAaIAAAdgAgCgcQgEABgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_118.setTransform(268.6517,80.225);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#000000").s().p("AAHAiIAAgfQgFgEgEgHQgJgLACgHQABgEAGgCQADgBADADQAIAGgDAaIAAAggAgCgdQgEABgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_119.setTransform(266.6047,79.55);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQADgXgHgGIgDgBIgBAAQgFACgBADg");
	this.shape_120.setTransform(264.5566,79.1219);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgFgGQgIgLACgHQAAgEAGgCQAEgCADADQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAIAQAQQADgWgIgGIgCgBg");
	this.shape_121.setTransform(262.5523,78.525);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#000000").s().p("AAHAgIAAgdIgKgKQgIgLACgGQAAgFAHgCQACgBAEACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAJAQAPQACgXgGgFQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAAAAAAAg");
	this.shape_122.setTransform(260.5041,77.3219);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#000000").s().p("AAHAiIAAggQgTgSADgJQAAgEAHgDQADgBADACQAIAHgDAaIAAAggAgCgdQgEABgBADQgCAIAQARQACgXgGgGIgDgBg");
	this.shape_123.setTransform(258.4517,76.1);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#000000").s().p("AAHAgIAAgdQgSgSACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgCgdQgEACgBADQgCAKAQAOQACgXgGgFIgDgBg");
	this.shape_124.setTransform(256.4064,74.6219);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#000000").s().p("AgDA1QgHgCgCgGQgBgHAKgMIAMgOIAAhAIADAAIAABBQAEAegKAIQgCACgEAAgAgJAtQAAAEAHACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_125.setTransform(304.1728,63.775);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#000000").s().p("AgDAsQgHgCgCgFQgBgIAKgMQAHgJAGgEIAAgwIACAAIAAAxQAEAdgKAJQgDACgDAAgAgJAkQABAFAGABQAEABADgCQAEgEABgNQABgKgBgHQgVAUACAJg");
	this.shape_126.setTransform(301.8249,65.95);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#000000").s().p("AgDAqQgIgDgBgFQgCgMAXgVIAAgqIADAAIAAArQADAegJAIQgCACgEAAgAgKAiQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_127.setTransform(299.5105,67.425);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgrIACAAIAAAsQAEAegKAIQgDADgDAAgAgJAiQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_128.setTransform(297.1708,68.725);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#000000").s().p("AgDArQgHgCgCgGQgBgHAKgMQAHgIAGgFIAAguIACAAIAAAvQAEAdgKAIQgDADgDAAgAgJAjQABAEAGACQAEACADgDQAEgEABgNQABgJgBgJQgWAUADAKg");
	this.shape_129.setTransform(294.8377,69.85);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#000000").s().p("AgDArQgIgDgBgFQgBgHAKgMIAMgOIAAgsIADAAIAAAtQAEAegKAIQgCACgEAAgAgKAjQACAEAGACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_130.setTransform(292.5228,70.525);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgqIACAAIAAArQAEAegKAIQgCACgEAAgAgJAiQAAADAHADQAEABADgDQAHgGgCgcQgWAUADAKg");
	this.shape_131.setTransform(290.1729,71.075);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#000000").s().p("AgDApQgIgCgBgFQgCgMAXgVIAAgqIADAAIAAAqQADAegJAJQgDACgDAAgAgKAhQABAEAGACQAEACADgDQAIgHgCgbQgWATACAKg");
	this.shape_132.setTransform(287.8605,71.475);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#000000").s().p("AgDAqQgHgBgCgHQgBgGAKgNIAMgOIAAgqIADAAIAAArQAEAegKAJQgCABgEABgAgJAiQABAEAGACQADABADgCQAIgHgCgbQgWATADAKg");
	this.shape_133.setTransform(285.5228,71.9);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgVIAAgrIACAAIAAArQAEAegKAJQgCABgEAAgAgJAiQAAADAHADQAEACADgDQAEgFABgMQABgKgBgIQgWAUADAKg");
	this.shape_134.setTransform(283.1729,72.1);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#000000").s().p("AgCAnQgGgCgBgFQgCgJASgUIAAgpIACAAIAAAqQADAbgIAHQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAgAgHAgQABADAEACQACAAADgBQAGgFgCgZQgQARACAJg");
	this.shape_135.setTransform(281.1066,71.925);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgNQAFgHAHgEIAAgnIADAAIAAAnQADAdgJAIQgDADgDgBgAgKAfQACAEAGACQADABADgCQAIgHgCgcQgVAVABAJg");
	this.shape_136.setTransform(279.0627,71.95);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgNQAHgIAGgDIAAgnIACAAIAAAnQAEAdgKAIQgDADgDgBgAgJAfQABAEAGACQADABAEgCQAHgHgCgcQgVAVACAJg");
	this.shape_137.setTransform(276.8249,71.95);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#000000").s().p("AgDAnQgIgCgBgFQgCgNAXgTIAAgmIADAAIAAAmQAEAdgKAIQgDADgDAAgAgKAfQACAEAGABQADACADgDQAIgGgCgcQgVAUABAKg");
	this.shape_138.setTransform(274.6706,71.8);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIgBglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_139.setTransform(272.5708,71.525);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgDACgDAAgAgKAfQABAEAGACQAEABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_140.setTransform(270.4105,71.175);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgCACgEAAgAgKAfQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_141.setTransform(268.4605,70.775);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgCACgEAAgAgKAfQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_142.setTransform(268.4605,70.775);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_143.setTransform(266.3358,70.375);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgCgMAYgUIAAglIACAAIAAAmQAEAdgKAIQgDACgDAAgAgJAeQABAFAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAJg");
	this.shape_144.setTransform(264.3396,69.8);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMQAGgJAGgEIAAgmIADAAIAAAnQADAdgJAIQgEACgCAAgAgKAfQABAEAGACQAEABADgCQAIgIgCgbQgWAUACAKg");
	this.shape_145.setTransform(262.4627,69.05);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_146.setTransform(260.5729,68.175);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_147.setTransform(258.7896,67.075);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgMIAMgNIAAglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAAEAHACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_148.setTransform(257.0228,66.025);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#000000").s().p("AgCAiQgHgCAAgEQgCgKASgSIAAghIACAAIAAAhQADAagIAHQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAgAgHAbQABADAEACQADAAACgBQAGgFgCgYQgQARACAIg");
	this.shape_149.setTransform(256.0064,64.325);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#000000").s().p("AiBAGIgWgHIAXgGQA6gQBGAAQBHAAA7ARIAWAGIgWAGQg3AShKAAQhJAAg5gSgAh+AAQA9ANBDAAQBDAAA6gNQg/gMhBAAQhBAAg8AMg");
	this.shape_150.setTransform(280.325,62.725);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#000000").s().p("Ai/BIQg8gcgEgnIgBgFQABgsBKggQBMggBpAAQBqAABMAgQBKAgAAAsIAAAFQgEAng8AcQglASgyAJQgzAKg2AAQhwAAhPglgAiyhKQhLAfAAArIAAAFQAEAlA7AcQAlARAyAKQAyAJA1AAQA2AAAygJQAygKAlgRQA7gcAEglIAAgFQAAgrhLgfQhKgghpAAQhoAAhKAggAh+AwQgzgRgOgaQgDgFAAgIQAAgfA6gVQA6gWBRAAQBRAAA6AWQA6AVAAAfQAAAIgEAFQgNAag1ARQg5AShGAAQhJAAg4gSgAiHg7Qg5AVAAAeQAAAHADAFQANAZAzAQQA3ASBJAAQBHAAA3gRQA0gRANgZQADgFAAgHQAAgeg5gVQg4gVhRAAQhQAAg6AVg");
	this.shape_151.setTransform(280.2,57.275);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#000000").s().p("Ai+BHQg8gcgEgmIAAgFQAAgrBKggQBLggBpABQBqgBBKAgQBLAgAAArIAAAFQgEAlg8AdQhNAkhyAAQhxAAhNgkgAiIg7Qg5AVAAAfQAAAFADAHQANAZAzARQA2ASBKAAQBIAAA3gRQA2gSAMgZQAEgHAAgFQAAgfg6gVQg5gWhSAAQhQAAg6AWg");
	this.shape_152.setTransform(280.225,57.25);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#000000").s().p("AiyBlQglgRgUgWQgTgWgCgYIAAiWIADAAIAAABQAEAlA7AcQAlARAyAKQAyAJA1AAQA2AAAygJQAygKAlgRQA7gcAEglIAAgBIACAAIAACWQgBAYgTAWQgVAWgkARQhKAihpAAQhoAAhKgigAj9APQABAYAUAVQAUAWAjAQQBKAjBnAAQBoAABKgjQBKgiACgxIAAiKQgKAhg0AYQglASgyAJQgzAKg2AAQhwAAhPglQgzgYgLghg");
	this.shape_153.setTransform(280.2,71.175);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#515151").s().p("AiyBkQhKgjgCgyIAAiUQAEAmA8AcQBNAkBxAAQByAABNgkQA8gdAEglIAAAAIAACUQgCAyhKAjQhLAihoAAQhnAAhLgig");
	this.shape_154.setTransform(280.225,71.175);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#000000").s().p("AAAACIAAgDIABAAIAAADg");
	this.shape_155.setTransform(254.675,72.65);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#000000").s().p("AADgHQhJAAguASIgBgCQAugTBKABQBAgBAzATIgBACQgzgSg/AAg");
	this.shape_156.setTransform(280.125,58.35);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#000000").s().p("AADgHQhJAAguARIgBgBQAwgTBIABQA9gBA2ATIgBABQgzgRg/AAg");
	this.shape_157.setTransform(280.125,55.75);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#000000").s().p("AADgHQhKgBgtATIgBgDQAvgRBJgBQA/ABA0ARIgBADQgzgTg/ABg");
	this.shape_158.setTransform(280.125,53.2);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#000000").s().p("AB+BCQg6gRhGAAQhEAAg6AQIAAAAQg0gRgNgZQgEgHAAgHQAAgeA7gWQA6gWBQAAQBRAAA7AWQA5AWAAAeQABAHgEAHQgNAag2ARgAB+A/QA0gQAOgZQADgHAAgGQAAgdg5gVQg5gVhRAAQhQAAg5AVQg5AVAAAdQAAAGADAHQANAZAyAQQA7gQBDAAQBDAAA9AQg");
	this.shape_159.setTransform(280.45,55.525);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#333333").s().p("AgCAwQhEAAg6AQQgzgRgNgZQgEgIAAgFQAAgeA6gVQA6gWBQAAQBSAAA5AWQA5AVAAAeQAAAFgDAIQgNAZg2ASQg7gRhFAAg");
	this.shape_160.setTransform(280.45,55.525);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f().s("#000000").ss(3).p("AEAhSQAAgthLggQhLgghqAAQhpAAhMAgQhLAgAAAtIAACbIABAAQACAbAXAXIASANQAUAPAOAGQA+AeBaAEIAaABQAsAAArgIIApgJIACgBIATgFIACgBIAcgLIAMgHQAKgFAKgGIABgBQALgHAIgIIABgBQAXgYABgagABugfQgzAMg4AAQg7AAgzgMQA0gJA3AAQA2AAA4AJg");
	this.shape_161.setTransform(280.2,65.55);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#000000").s().p("AgZC/QhagEg/geQgNgGgVgPIgSgOQgXgWgCgbIgBAAIAAibQABgtBKggQBMgfBpgBQBqABBMAfQBKAgAAAtIAACaQgBAbgXAWIgCACQgHAIgLAHIgBABIgTALIgNAHIgdALIgBABIgTAFIgCABIgpAJQgrAIgsAAgAhqgfQAyANA7AAQA4AAAzgNQg3gJg3AAQg3AAgzAJg");
	this.shape_162.setTransform(280.2,65.55);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAagAgCgaQgGAFABAXQARgQgDgIQgBgDgEgCIgCAAg");
	this.shape_163.setTransform(611.6595,107.4357);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQADgCAEABQAFACACAFQACAJgTATIAAAcgAgCgcQgGAFABAYQAQgQgCgJQAAgDgFgCIgCAAIgCABg");
	this.shape_164.setTransform(613.7093,107.1219);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#000000").s().p("AgJAiIAAggQgBgCABgLQAAgPAFgEQADgEAEACQAFACACAEQABAHgIALQgFAHgFADIAAAggAgCgdQgIAGADAXQAQgRgCgIQgBgDgEgBIgCgBg");
	this.shape_165.setTransform(615.7529,106.9);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#000000").s().p("AgJAgIAAgdIAAgOQAAgPAGgEQADgCADABQAGACABAFQABAGgIALQgEAHgFADIAAAdgAgCgcQgHAGADAWQAQgPgCgJQgBgDgFgCIgCAAIgCABg");
	this.shape_166.setTransform(617.7618,106.7219);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQAEgCADABQAGACABAFQACAJgSASIAAAagAgCgaQgGAFABAXQAQgQgBgIQgBgDgFgCIgCAAg");
	this.shape_167.setTransform(619.8142,106.9469);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#000000").s().p("AgJAgIAAgdIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAdgAgCgcQgGAFABAXQARgQgDgIQgBgDgEgCIgCAAg");
	this.shape_168.setTransform(621.8642,106.4107);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#000000").s().p("AgJAiIAAggIAAgOQAAgPAFgEQADgCAEABQAFACACAEQACAKgSASIAAAggAgCgdQgGAFABAYQAQgRgCgIQgBgDgEgCIgCAAg");
	this.shape_169.setTransform(623.9095,105.7357);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#000000").s().p("AgJAgIAAgdQgBgCABgLQAAgPAFgFQADgCAEABQAFACACAFQABAGgIALQgFAHgFAEIAAAcgAgCgcQgIAGADAXQAQgQgCgJQgBgEgEAAIgCgBg");
	this.shape_170.setTransform(625.9529,105.2719);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAGgEQACgCAEABQAGACABAEQABAHgIALQgEAGgFAEIAAAagAgCgaQgHAGADAWQAQgQgCgIQgBgDgFgCIgCAAIgCABg");
	this.shape_171.setTransform(627.9618,104.6857);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQAEgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgGAGABAXQARgQgCgJQgBgDgFgCIgCAAIgCABg");
	this.shape_172.setTransform(630.0142,103.4719);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#000000").s().p("AgJAiIAAggIAAgOQAAgPAFgEQADgCAEABQAGACABAFQACAJgSASIAAAggAgCgdQgGAFABAYQARgQgCgJQgBgDgFgCIgCAAg");
	this.shape_173.setTransform(632.0642,102.0469);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgEQADgDAEABQAFACACAFQACAKgSASIAAAcgAgCgcQgGAFABAYQARgRgDgIQgBgDgEgBIgCgBg");
	this.shape_174.setTransform(634.1095,100.525);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#000000").s().p("AAHAfIAAgaQgSgSACgKQABgEAGgCQADgCADADQAIAHgDAaIAAAagAgCgbQgEACgBADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_175.setTransform(608.8064,107.425);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#000000").s().p("AAHAgIAAgcQgFgEgEgHQgJgLACgGQABgFAGgCQAEgBACADQAIAGgDAaIAAAdgAgBgcQgFABgBADQgCAJAQAQQADgXgHgGIgDgBg");
	this.shape_176.setTransform(606.7547,107.3357);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#000000").s().p("AAHAiIAAgfQgSgTACgJQABgFAGgCQADgBADACQAJAHgEAaIABAggAgHgZQgCAJAQAQQADgXgHgGQAAAAgBAAQAAgBAAAAQgBAAAAAAQgBAAAAAAIgBAAQgFACgBADg");
	this.shape_177.setTransform(604.7368,106.8969);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQABgFAGgCQACgBAEACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgXgGgGIgDgBIgCAAQgEACgBADg");
	this.shape_178.setTransform(602.7017,106.9219);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#000000").s().p("AAHAfIAAgaQgTgSADgJQABgFAGgCQADgBADACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAJAQAPQACgWgGgGIgDgBg");
	this.shape_179.setTransform(600.6517,106.6969);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#000000").s().p("AAHAgIAAgdQgSgSACgJQAAgFAHgCQADgBADACQAIAHgDAaIAAAdgAgCgdQgEACgBADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_180.setTransform(598.6064,106.1719);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#000000").s().p("AAHAiIAAggIgJgKQgJgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgBgeQgFACgBADQgCAKAQAPQACgYgGgFIgDgBg");
	this.shape_181.setTransform(596.5547,105.4969);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#000000").s().p("AAHAgIAAgcQgFgEgEgHQgJgLACgGQABgEAGgDQADgBADADQAJAGgEAaIAAAdgAgBgcQgFABgBADQgCAJAQAQQADgXgHgGIgDgBg");
	this.shape_182.setTransform(594.5148,105.025);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgFgGQgIgLACgHQAAgEAHgCQADgBADACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAHAQARQADgWgHgGIgDgBg");
	this.shape_183.setTransform(592.5023,104.4357);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#000000").s().p("AAHAgIAAgcIgKgLQgIgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgXgGgGIgDgBIgCAAQgFACAAADg");
	this.shape_184.setTransform(590.4541,103.2219);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#000000").s().p("AAHAiIAAggQgSgSACgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAggAgCgeQgEACgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_185.setTransform(588.4064,102.0357);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_186.setTransform(586.3566,100.5219);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#000000").s().p("AgDA1QgHgCgCgGQgCgLAYgWIAAhBIACAAIAABCQAEAdgKAJQgDACgDABgAgJAtQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_187.setTransform(634.1208,89.7);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#000000").s().p("AgDAtQgHgCgCgGQgCgMAYgVIAAgwIACAAIAAAwQAEAfgKAIQgCACgEAAgAgJAlQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_188.setTransform(631.7896,91.85);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#000000").s().p("AgDApQgIgBgBgGQgBgHAKgNIAMgNIAAgqIADAAIAAArQAEAegKAIQgDADgDgBgAgKAhQACAFAGACQADABADgDQAIgGgCgcQgWATACAKg");
	this.shape_189.setTransform(629.4728,93.35);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#000000").s().p("AgDAqQgHgCgCgFQgBgIAKgMQAHgJAGgEIAAgsIACAAIAAAsQAEAegKAIQgDADgDAAgAgJAiQABAEAGACQADABAEgCQAHgHgCgcQgVAVACAJg");
	this.shape_190.setTransform(627.1249,94.625);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#000000").s().p("AgDArQgIgCgBgFQgCgMAXgVIAAguIADAAIAAAvQADAdgJAJQgDACgDAAgAgKAjQABAEAGADQAEAAADgCQAIgGgCgcQgWATACAKg");
	this.shape_191.setTransform(624.8105,95.75);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#000000").s().p("AgDArQgHgCgCgGQgBgHAKgNIAMgNIAAgsIADAAIAAAsQAEAegKAJQgDACgDAAgAgJAiQABAFAGABQADACADgDQAIgGgCgcQgWATADAKg");
	this.shape_192.setTransform(622.4728,96.475);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgMAYgVIAAgrIACAAIAAArQAEAegKAJQgDACgDABgAgJAiQABAEAGABQAEACADgDQAEgEABgNQABgJgBgIQgWATADALg");
	this.shape_193.setTransform(620.1229,97);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#000000").s().p("AgDApQgIgCgBgGQgCgMAXgUIAAgqIADAAIAAArQADAdgJAJQgDACgDAAgAgKAhQABAEAHACQADABADgCQAIgHgCgbQgWATACAKg");
	this.shape_194.setTransform(617.8105,97.4);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgBgHAKgMQAHgJAGgEIAAgsIACAAIAAAsQAEAegKAIQgDADgDAAgAgJAiQABAEAGACQADABADgCQAIgHgCgcQgWAUADAKg");
	this.shape_195.setTransform(615.4728,97.825);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#000000").s().p("AgDAqQgHgDgCgFQgCgMAYgVIAAgqIACAAIAAArQAEAegKAIQgDACgDAAgAgJAhQABAFAGABQAEACADgDQAEgEABgNQABgJgBgIQgWAUADAJg");
	this.shape_196.setTransform(613.1396,98.05);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#000000").s().p("AgCAnQgGgCgBgFQgCgHAJgKIAJgLIAAgqIACAAIAAAqQADAbgIAHQAAAAgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAgAgHAgQABADAFACQACABACgDQAHgFgDgYQgQAQACAKg");
	this.shape_197.setTransform(611.0547,97.85);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMIAMgNIAAglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgKAfQACAEAGACQADABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_198.setTransform(609.0228,97.875);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_199.setTransform(606.7729,97.875);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgBgHAKgMIAMgNIAAglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgKAfQACAEAGACQADABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_200.setTransform(604.6228,97.725);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgBgIAKgMQAHgIAGgDIAAgmIACAAIAAAmQAEAdgKAIQgDACgDAAgAgJAeQABAFAGABQADACADgCQAIgHgCgcQgWAUADAJg");
	this.shape_201.setTransform(602.5228,97.45);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgBgHAKgNQAGgIAGgEIAAglIADAAIAAAmQADAcgJAJQgDADgDAAgAgKAfQABAEAHABQADACADgDQAIgGgCgcQgWATACALg");
	this.shape_202.setTransform(600.3627,97.1);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgBgHAKgNIAMgMIAAgmIADAAIAAAnQADAdgJAIQgDADgDgBgAgKAeQACAFAGACQADABADgDQAIgGgCgcQgWATACAKg");
	this.shape_203.setTransform(598.4127,96.7);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgBgHAKgNIAMgMIAAgmIADAAIAAAnQADAdgJAIQgDADgDgBgAgKAeQACAFAGACQADABADgDQAIgGgCgcQgWATACAKg");
	this.shape_204.setTransform(598.4127,96.7);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAglIACAAIAAAmQAEAcgKAJQgDADgDAAgAgJAfQABAEAGABQAEACADgDQAEgEABgNQABgJgBgIQgWATADALg");
	this.shape_205.setTransform(596.2896,96.3);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMQAGgJAGgEIAAgmIADAAIAAAnQADAdgJAIQgEACgCAAgAgKAfQABAEAGACQAEABADgCQAFgFABgMQAAgKgBgIQgUAVABAJg");
	this.shape_206.setTransform(594.3127,95.7);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgDACgDAAgAgKAfQABAEAHACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_207.setTransform(592.4105,94.975);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgBgIAKgMQAHgIAGgDIAAgnIACAAIAAAnQAEAcgKAJQgDADgDgBgAgJAeQABAFAGACQADABAEgCQAEgFABgMQABgKgBgIQgWATADAKg");
	this.shape_208.setTransform(590.5249,94.1);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgDACgDAAgAgKAfQABAEAGACQAEABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_209.setTransform(588.7605,92.975);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgIAKgMQAHgIAGgDIAAgmIACAAIAAAmQAEAdgKAIQgDACgDAAgAgJAeQABAFAGABQADACADgCQAIgHgCgcQgWAUADAJg");
	this.shape_210.setTransform(586.9728,91.95);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#000000").s().p("AgCAiQgGgCgBgFQgCgKASgSIAAggIACAAIAAAhQADAagIAHQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAgAgHAbQABAEAEAAQACABADgBQAGgFgCgZQgQASACAIg");
	this.shape_211.setTransform(585.9564,90.275);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#000000").s().p("AiBAGIgWgHIAWgGQA8gQBFAAQBFAAA8ARIAXAGIgXAGQg4AShIAAQhJAAg5gSgAh+AAQA6ANBGAAQBCAAA7gNQg+gMhBAAQg/AAg/AMg");
	this.shape_212.setTransform(610.3,88.65);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#000000").s().p("AhoBjQgxgJglgRQg9gegEgmIAAgFQgBgsBMggQBLggBpAAQBqAABLAgQBMAgAAAsIAAAFQgFAmg9AeQgkARgyAJQgyAKg3AAQg2AAgygKgAizhKQhKAfAAArIABAFQADAlA8AcQAkARAyAKQAyAJA1AAQBzAABLgkQA8gcAEglIAAgFQAAgrhLgfQhKgfhpAAQhoAAhLAfgAh+AwQgzgRgNgaQgEgFAAgIQAAgfA6gVQA6gWBQAAQBSAAA6AWQA6AVAAAfQAAAIgDAFQgOAag2ARQg1AShKAAQhIAAg4gSgAiHg7Qg4AWAAAdQAAAHACAFQANAZAzAQQA1ASBKAAQBIAAA3gRQA1gRANgZQACgFAAgHQAAgdg4gWQg6gVhRAAQhPAAg6AVg");
	this.shape_213.setTransform(610.15,83.175);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#000000").s().p("Ai+BHQg8gbgEgnIAAgFQAAgrBKggQBLggBpAAQBpAABLAgQBLAgAAArIAAAFQgEAmg8AcQhMAlhzAAQhyAAhMglgAiIg7Qg5AVAAAeQAAAHADAGQANAYAzASQA5ASBHAAQBJAAA2gSQA1gQANgaQAEgGAAgHQAAgeg6gVQg5gWhSAAQhQAAg6AWg");
	this.shape_214.setTransform(610.175,83.175);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#000000").s().p("AiyBkQglgRgTgVQgUgWgBgYIAAgDIAAiUIACAAIABABQADAmA8AcQAkARAyAJQAyAKA1AAQBzAABLgkQA8gcAEgmIAAgBIADAAIAACXQgDAyhLAiQhLAkhogBQhoABhKgkgAj9AQQABAXAUAWQATAVAkAQQBLAjBmAAQBnAABMgjQAjgQATgVQAUgWABgXIAAiMQgKAhg1AaQgkARgyAJQgyAKg3AAQg2AAgygKQgxgJglgRQg0gZgLgig");
	this.shape_215.setTransform(610.15,97.1);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#515151").s().p("AiyBkQhKgjgCgxIAAiVQAEAnA8AbQBMAlByAAQBzAABMglQA8gcAEgmIAAAAIAACVQgCAxhKAjQhLAihoAAQhnAAhLgig");
	this.shape_216.setTransform(610.175,97.075);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#000000").s().p("AAAACIAAgBIAAgCIABAAIAAADg");
	this.shape_217.setTransform(584.625,98.575);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#000000").s().p("AADgHQhIAAgvASIgBgDQAwgRBIgBQA9ABA2ARIgBADQgzgSg/AAg");
	this.shape_218.setTransform(610.075,84.25);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#000000").s().p("AADgIQhHABgwARIgBgCQAvgRBJAAQA/AAA0ARIgBACQg1gRg9gBg");
	this.shape_219.setTransform(610.075,81.7);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#000000").s().p("AADgHQhIAAgvARIgBgCQAugRBKAAQBAAAAzARIgBACQgzgRg/AAg");
	this.shape_220.setTransform(610.075,79.1);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#000000").s().p("AB/BCQg+gRhCAAQhFAAg5AQIgBAAQg0gRgNgZQgEgHABgIQAAgeA5gVQA7gWBQAAQBRAAA6AWQA7AVAAAeQgBAIgDAHQgNAZg2ASIAAAAgAB/A/QA0gQANgZQADgHAAgHQAAgcg5gVQg6gWhQAAQhQAAg5AWQg5AVAAAcQAAAHADAHQAMAYAzAQQA5gPBGAAQBFAAA7AQg");
	this.shape_221.setTransform(610.4,81.45);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#333333").s().p("AgBAwQhGAAg5AQQg0gRgMgZQgDgHgBgHQABgdA5gVQA5gWBRAAQBSAAA5AWQA6AVAAAdQAAAHgEAHQgNAag1AQQg8gQhEAAg");
	this.shape_222.setTransform(610.4,81.45);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f().s("#000000").ss(3).p("AEAhSQAAgthLggQhLgghqAAQhpAAhMAgQhLAgAAAtIAACaIABABQABAbAYAXIASANQAUAPAOAGQBAAeBYAEIAaABQApAAAugIIArgJIASgGIACgBIAdgLIAKgFIACgBIAVgNQAKgHAIgIIACgCQAXgXABgagABugfQgvAMg9AAQg6AAgzgMQA5gJAyAAQA2AAA4AJg");
	this.shape_223.setTransform(610.15,91.475);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#000000").s().p("AgaC/QhYgEhAgeQgOgGgUgPIgSgNQgXgXgCgbIAAgBIAAiaQgBgtBMggQBLggBpAAQBqAABLAgQBMAgAAAtIAACaQgCAagWAXIgCACQgJAIgKAHIgVANIgCABIgKAFIgcALIgCABIgSAGIgsAJQguAIgpAAgAhrgfQA0AMA5AAQA9AAAvgMQg3gJg3AAQgyAAg5AJg");
	this.shape_224.setTransform(610.15,91.475);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#000000").s().p("AAAAHIgGgNQgGgOADgFQADgEAEAAQAFgBADAEQAGAIgLAYIAKAXIgCABgAgEgbIgDADQgDAHAKAUQAKgUgGgIQgCgCgEAAg");
	this.shape_225.setTransform(606.4971,80.4719);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#000000").s().p("AgBAFIgGgMQgFgOADgGQACgEAEAAQAFAAADADQAGAJgKAYIALAaIgCABgAgFgcQAAAAgBAAQAAAAAAABQgBAAAAAAQAAABAAAAQgEAIALAUQAIgVgFgHQgCgDgEAAg");
	this.shape_226.setTransform(608.2438,79.3969);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#000000").s().p("AgBAEIgHgMQgFgOADgGQADgEAEAAQAFAAADADQAGAJgLAYIAMAcIgCABgAgFgdIgDACQgCAEADAKQADAIAEAGQAIgVgFgHQgCgDgEAAg");
	this.shape_227.setTransform(610.0438,78.3969);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#000000").s().p("AgBAFQgCgCgEgKQgFgOADgGQABgDAFgBQAFAAADAEQAGAIgKAYIALAaIgCABgAgDgcIgCAAIgCACQgEAIALAUQAIgVgFgHQgCgDgCAAIgCABg");
	this.shape_228.setTransform(611.8438,77.3972);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#000000").s().p("AAAAHIgHgNQgFgOADgFQACgEAEAAQAGgBACAEQAGAIgKAYIAKAXIgCABgAgEgbIgDADQgEAHALAUQAJgVgFgHQgCgCgEAAg");
	this.shape_229.setTransform(613.8188,76.8219);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#000000").s().p("AgBAFIgGgMQgFgOADgGQABgEAFAAQAFgBADAEQAGAJgLAYIAMAaIgCABgAgFgcIgCACQgEAHALAVQAIgVgFgHQgCgDgEAAg");
	this.shape_230.setTransform(615.4938,75.515);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#000000").s().p("AgBAEIgHgMQgFgOADgGQACgEAFAAQAFAAADADQAGAJgLAYIAMAcIgCABgAgDgdIgCAAQgBAAAAAAQgBAAAAABQAAAAAAAAQgBABAAAAQgEAIAMAUQAHgVgEgHQgCgDgDAAIgBABg");
	this.shape_231.setTransform(617.0938,74.0969);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#000000").s().p("AgBAFIgGgMQgFgOADgGQABgDAFgBQAFgBADAFQAGAIgKAYIALAaIgCABgAgDgcIgCAAIgCACQgEAIALAUQAIgVgFgHQgCgCgCAAIgCAAg");
	this.shape_232.setTransform(618.7938,72.8909);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#000000").s().p("AAAAHIgHgNQgFgNADgGQACgDAFgBQAFgBADAEQAGAIgLAYIAKAYIgCABgAgCgbIgCABIgDACQgDAIAKAUQAIgWgEgHQgCgCgDAAIgBAAg");
	this.shape_233.setTransform(620.4438,71.5409);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#000000").s().p("AgBAFIgGgMQgFgOADgGQABgEAFAAQAFAAADADQAGAJgKAYIALAaIgCABgAgFgcIgCACQgCAEADAKQACAIAEAGQAIgVgFgHQgCgDgEAAg");
	this.shape_234.setTransform(621.8438,69.6219);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#000000").s().p("AgBAEIgGgMQgGgOADgGQACgDAFgBQAFgBADAFQAGAIgLAYIAMAdIgCAAgAgDgdIgCAAIgDACQgDAIALAUQAIgVgFgHQgDgCgCAAIgBAAg");
	this.shape_235.setTransform(623.1471,67.4909);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#000000").s().p("AgBAFIgGgMQgFgOADgGQABgEAFAAQAFAAADADQAGAJgKAYIALAaIgCABgAgFgcIgCACQgEAIALAUQAIgVgFgHQgCgDgEAAg");
	this.shape_236.setTransform(624.4438,65.3219);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#000000").s().p("AAIAEQgZgKgBgJQgBgFAEgEQAFgDADABQAJADAIAZIAKAYIgCABgAgLgXIgCABQgDADAAADQACAKAVAHQgHgWgIgDg");
	this.shape_237.setTransform(604.5409,81.2607);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#000000").s().p("AAHACQgYgIgCgLQgBgEAFgEQADgDAEABQAJADAIAZIALAbIgCABgAgMgZIgCACQgDADAAADQACAJAVAIQgHgXgIgCIgBAAIgCAAg");
	this.shape_238.setTransform(602.6225,81.9875);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#000000").s().p("AAHABQgZgIgCgLQAAgEAEgEQAEgEAEACQAJADAIAZIAMAdIgCABgAgMgaIgCABQgEADABAEQACAJAVAIQgIgXgHgCg");
	this.shape_239.setTransform(600.5725,82.3775);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#000000").s().p("AAHACQgGgBgHgFQgMgGgBgGQgBgGAFgDQADgDAEABQAJADAIAZIALAbIgCABgAgMgYIgCABQgDACAAAEQABAJAWAIQgGgWgJgDIgBAAIgCABg");
	this.shape_240.setTransform(598.7225,83.2);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#000000").s().p("AAIAEQgYgKgCgJQgBgFAFgEQADgDAEABQAJADAIAaIAKAXIgCABgAgLgXIgCABQgDADAAAEQABAIAWAIQgHgWgIgCIgCgBIgBABg");
	this.shape_241.setTransform(596.7417,83.7875);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#000000").s().p("AAHACQgYgKgCgJQgBgFAFgDQADgDAEABQAJADAIAZIALAbIgCABgAgMgZIgCACQgDADAAADQABAIAWAJQgGgWgJgDIgBAAIgCAAg");
	this.shape_242.setTransform(594.6667,84.0875);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#000000").s().p("AAGABQgGgBgHgFQgLgGgCgHQgBgFAFgEQADgDAEACQAKADAHAZIANAdIgCABgAgNgaIgBABQgEADABAEQABAIAVAJQgFgXgJgCIgBAAIgDAAg");
	this.shape_243.setTransform(592.5167,84.275);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#000000").s().p("AAHACQgYgKgCgJQgBgFAFgDQADgEAEACQAJADAIAZIALAbIgCAAgAgMgZIgCABQgEADABAEQABAIAWAJQgGgXgJgCg");
	this.shape_244.setTransform(590.4667,84.6525);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#000000").s().p("AAIAEQgYgKgCgJQgBgFAFgEQAEgDADACQAJACAIAaIAKAXIgCABgAgLgXIgCABQgDADAAAEQABAIAWAIQgHgWgIgCg");
	this.shape_245.setTransform(588.3417,84.9);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#000000").s().p("AAHACIgNgFQgMgHgBgGQgBgGAEgDQAEgDAEABQAJADAIAZIALAbIgCABgAgMgZIgCACQgEADABADQABAIAWAJQgGgWgJgDIgBAAIgCAAg");
	this.shape_246.setTransform(586.0159,84.5875);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#000000").s().p("AAGABQgYgKgCgJQgBgFAFgDQADgDAEABQAJADAIAZIANAdIgDABgAgNgaIgCABQgDAEAAADQACAJAVAIQgGgWgIgDIgCAAIgCAAg");
	this.shape_247.setTransform(583.6659,84.2875);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#000000").s().p("AAHADQgYgJgCgLQgBgEAFgFQAEgCADABQAJADAIAZIALAaIgCABgAgMgZIgCACQgDADAAADQACAJAVAIQgIgXgHgCg");
	this.shape_248.setTransform(581.1725,83.7);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#000000").s().p("AAAAwQgHgJANgeIgZg7IADgBIAZA8QAPAagGALQgCAEgDABIgDABIgDAAQgGAAgBgEgAABAvQACAEAGgBQAFgBACgEQAEgIgMgZQgMAaAFAJg");
	this.shape_249.setTransform(621.5238,55.0173);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#000000").s().p("AgEApQgHgKAOgdIgSgsIACgBIASAsQAPAagFAMQgCADgDABIgEABIgCAAQgFAAgDgDgAgCAnQACAEAGgBQAFAAACgEQAFgKgOgYQgMAbAGAIg");
	this.shape_250.setTransform(620.2238,57.9341);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#000000").s().p("AgFAmQgHgKAOgcIgQgoIACgBIAQApQAPAZgFALQgCADgDACIgEABIgCAAQgFAAgDgEgAgDAlQADADAFgBQAEAAADgEQADgIgMgaQgMAbAGAJg");
	this.shape_251.setTransform(618.6738,60.2083);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#000000").s().p("AgFAnQgHgKAOgdIgQgoIACgBIAQApQAQAZgGAMQgCADgDABIgDABIgEAAQgEAAgDgDgAgDAlQADAEAFgBQAFgBACgDQAFgKgOgYQgMAbAGAIg");
	this.shape_252.setTransform(617.0337,62.2923);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#000000").s().p("AgEAnQgHgKANgdIgRgqIACgBIASArQAPAagGALQgBAEgDABIgEABIgCABQgFAAgDgFgAgCAmQACADAGAAQAFgBABgEQAGgKgOgXQgNAaAHAJg");
	this.shape_253.setTransform(615.3238,64.2525);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#000000").s().p("AgEAnQgHgKANgdIgQgpIACgBIARAqQAPAZgGAMQgCAEgCAAIgEABIgEABQgDAAgDgEgAgCAlQACAEAGgBQAFgBABgDQAGgKgOgYQgMAbAGAIg");
	this.shape_254.setTransform(613.4488,65.8173);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#000000").s().p("AgFAmQgEgGAFgQQADgKADgGIgQgoIACgBIAQApQAPAZgFALQgCADgDACIgEABIgCAAQgFAAgDgEgAgDAlQACADAGgBQAFAAACgEQAEgIgNgZQgMAaAGAJg");
	this.shape_255.setTransform(611.5238,67.2091);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#000000").s().p("AgFAlQgHgJAOgdIgQgnIACgBIAQAoQAPAZgFAMQgCACgDACIgEABIgCABQgFAAgDgFgAgDATQgDANADAEQADAEAFgBQAEgBADgDQAEgJgNgZQgDAJgDAJg");
	this.shape_256.setTransform(609.5238,68.5083);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#000000").s().p("AgEAmQgHgJANgdIgQgoIACgBIARApQAPAZgGALQgBADgEACIgDABIgEAAQgEAAgCgEgAgCAlQACAEAFgBQAFgBACgEQAEgIgMgZQgMAaAGAJg");
	this.shape_257.setTransform(607.5488,69.8173);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#000000").s().p("AgFAmQgGgJANgdIgQgoIACgBIAQApQAQAZgGALQgCADgDACIgDABIgCAAQgGAAgDgEgAgDAlQADAEAFgCQAFAAACgEQAFgKgOgXQgLAbAFAIg");
	this.shape_258.setTransform(605.4837,70.9028);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#000000").s().p("AgBAjQgGgIAJgZIgPgmIACgBIAQAmQANAYgFAJIgDAEIgDAAIgDAAQgEAAgBgDgAAAAiQACACAEAAQAEAAABgDQAEgHgLgWQgIAXAEAHg");
	this.shape_259.setTransform(603.3329,71.585);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#000000").s().p("AgGAkQgHgKAOgcIgOgjIACgBIAOAjQAPAZgFAMQgCACgDACIgEABIgCAAQgFAAgDgDgAgEAiQACAEAGgBQAFgBACgDQAEgJgNgYQgMAaAGAIg");
	this.shape_260.setTransform(601.6238,72.3841);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgFALQgCAEgDABIgEABIgDAAQgEAAgDgEgAgEAiQADAEAFgBQAEgBADgEQAEgIgNgYQgMAZAGAJg");
	this.shape_261.setTransform(599.5738,73.2673);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgFALQgBADgEACIgEABIgDAAQgEAAgDgEgAgEAiQADAEAFgBQAEgBADgEQAEgIgNgYQgMAZAGAJg");
	this.shape_262.setTransform(597.5238,73.9673);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#000000").s().p("AgGAkQgHgLAOgbIgOgjIACgBIAOAjQAPAZgFAMQgCADgDABIgEABIgDAAQgFAAgCgDgAgEAiQACAEAGgBQAGgBABgDQAEgJgNgYQgMAaAGAIg");
	this.shape_263.setTransform(595.4988,74.5341);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgGALQgBAEgDABIgEABIgDAAQgEAAgDgEgAgEAiQADADAFAAQAFgBABgEQAGgKgOgWQgMAbAGAHg");
	this.shape_264.setTransform(593.3587,75.0673);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgjIACAAIAOAjQAPAZgGALQgBADgDACIgEABIgBAAQgGAAgDgEgAgEAiQACAEAGgCQAFAAABgEQAGgKgOgWQgMAaAGAIg");
	this.shape_265.setTransform(591.4087,75.4528);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgjIACAAIAOAjQAPAZgGALQgBADgDACIgEABIgBAAQgGAAgDgEgAgEAiQACAEAGgCQAFAAABgEQAGgKgOgWQgMAaAGAIg");
	this.shape_266.setTransform(591.4087,75.4528);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgGALQgBAEgDABIgEABIgDAAQgEAAgDgEgAgEAiQACADAGAAQAFgBABgEQAGgKgOgWQgMAbAGAHg");
	this.shape_267.setTransform(589.3087,75.9173);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgFALQgCAEgDABIgEABIgDAAQgEAAgDgEgAgEAiQADAEAFgBQAEgBADgEQAEgIgNgYQgMAZAGAJg");
	this.shape_268.setTransform(587.2488,76.1673);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgGALQgBAEgDABIgEABIgDAAQgEAAgDgEgAgEAiQACADAGAAQAFgBABgEQAGgKgOgWQgMAbAGAHg");
	this.shape_269.setTransform(585.2087,76.2173);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#000000").s().p("AgGAjQgHgKAOgcIgOgiIACgBIAOAjQAPAZgFALQgCADgDACIgEABIgDAAQgFAAgCgEgAgEAiQADAEAFgBQAFgBACgEQAEgIgNgYQgMAZAGAJg");
	this.shape_270.setTransform(583.1488,76.1591);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgFAMQgCACgDACIgEABIgCAAQgGAAgCgEgAgEAiQADADAFAAQAFgBABgDQAFgKgNgXQgLAaAFAIg");
	this.shape_271.setTransform(581.072,75.8333);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#000000").s().p("AgGAjQgHgJAOgdIgOgiIACgBIAOAjQAPAZgFALQgBADgEACIgEABIgDAAQgEAAgDgEgAgEAiQADAEAFgBQAEgBADgEQAEgIgNgYQgMAZAGAJg");
	this.shape_272.setTransform(579.0238,75.5673);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#000000").s().p("AgDAfQgGgJAKgYIgMgeIACgBIAMAfQANAXgFAJQAAAAgBABQAAAAAAABQgBAAAAABQgBAAAAAAIgDABIgCAAQgEAAgCgDgAgCAQQgCAKADADQABADAFAAQAEgBAAgCQAEgGgLgXQgCAIgCAIg");
	this.shape_273.setTransform(577.2426,74.435);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#000000").s().p("Ah5AsQAxgmA/gZQBAgdA+gHIAXgDIgSAPQguAohBAaQhGAeg5AEIgXACgAgFgJQg8AZgyAiQA8gLA9gaQA/gaAwgiQg+AMg8Aag");
	this.shape_274.setTransform(598.4,63.45);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#000000").s().p("AiTCOQhCgDgUgiIgCgEQgRgqA4g7QA5g5BhgqQBhgpBSgBQBSAAARAqIACAEQALAlgsAzQg5A+hpAtQhiAqhRAAIgLAAgACIiKQhRAAhgApQhgAqg5A4Qg4A6ARApIACAEQATAhBCACQBTAEBpgtQBogsA5g/QAsgxgLgkIgCgEQgSgohOAAIgCAAgAitBQQgGgFgDgGQgMgdAtgqQAtgqBLggQBKggA+gDQA+gCAMAcQACAIAAAGQgCAdgrAlQgqAjhEAeQhDAcg6AGIgUABQgmAAgSgPgABqhtQg9ADhJAgQhKAfgtAqQgsApALAcQAEAGAFAEQAUASA2gFQA5gEBDgdQBCgdAsgkQApgkADgcQAAgIgDgFQgKgZgzAAIgLAAg");
	this.shape_275.setTransform(596.1862,58.5845);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#000000").s().p("AiTCNQhCgDgTghIgCgFQgRgpA4g6QA5g5BhgqQBggpBRgBQBSAAARApIACAFQALAkgsAyQg5A+hpAtQhiAqhQAAIgLAAgABqhuQg9ADhKAgQhLAggsAqQgtApAMAcQAEAIAFADQAVATA2gGQA5gEBEgdQBCgdArgkQAqgkADgdQAAgGgCgIQgLgZgzAAIgMAAg");
	this.shape_276.setTransform(596.1781,58.5845);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#000000").s().p("AhnDCQhTgDgVgtIg7iLIACgBIAAABQATAhBCACQBTAEBpgtQBogrA5hAQAsgxgLgkIgBgBIACgBIA8CLQAIAXgKAcQgJAbgbAeQg3A9hgApQhZAmhOAAIgLAAgAjOCPIABACQAVAsBRADQBSACBfgoQBggqA2g8QA2g7gRguIg2iBQADAjgmArQg5A/hpAsQhoAthWgDQg5gDgXgag");
	this.shape_277.setTransform(599.4953,68.2852);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#515151").s().p("AhnDAQhSgDgWgsIgBgCIg5iIQASAhBDADQBUADBpgsQBpgsA4g/QAsgzgLgkIA6CHIABADQARAug2A8Qg3A9hgApQhZAnhNAAIgLgBg");
	this.shape_278.setTransform(599.5127,68.3102);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#000000").s().p("AgBAAIABgBIACACIgCABg");
	this.shape_279.setTransform(578.725,82.75);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#000000").s().p("AhsAtQAkgjBEgcQA6gZA3gDIAAACQg2ADg6AZQhEAcgjAjg");
	this.shape_280.setTransform(596.875,60.475);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#000000").s().p("AhsAuQAlglBDgbQA3gZA5gDIABACQg2ADg6AZQhFAdgiAig");
	this.shape_281.setTransform(595.875,58.1);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#000000").s().p("AhsAtQAlgjBEgdQA5gYA3gDIAAACQg4ADg3AZQhEAbgkAkg");
	this.shape_282.setTransform(594.825,55.725);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#000000").s().p("AisBZQgGgFgDgHQgMgcAtgrQAtgqBLggQBKggA+gCQA+gDAMAcQACAIAAAHQgCAdgrAjIAAABIgBAAQg7AHhBAcQg+AbgvAlIgBAAIgUABQgmAAgSgOgABrhkQg9ADhJAfQhKAggtApQgsAqALAbQAEAHAFAEQAUARA2gEQAvglA+gbQA+gbA/gJQApgiADgcQAAgJgDgFQgKgYgyAAIgMAAg");
	this.shape_283.setTransform(596.0529,57.7098);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#333333").s().p("AirBYQgFgDgEgIQgMgcAtgqQAsgpBLggQBKggA9gDQA+gDAMAcQACAIAAAGQgDAdgqAjQg+AIg/AbQg8AagxAmIgXABQgjAAgRgOg");
	this.shape_284.setTransform(596.0517,57.6985);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f().s("#000000").ss(3).p("ADOiuQgSgphSAAQhRAAhhAqQhiApg4A7Qg5A7ASAoIA8COIABABQAMAYAfAMIAVAGQAZAFAPAAQBFADBTgfIAZgKQAsgTAhgWIASgLIABgCIAggZIAfgfIABgCQAFgGAIgMIABgCQAHgKAEgLIABgCQAMgegJgZIg7iKgABbhFQgnAdg2AYQg6AXgwAHQAtgbAygWQAxgVA3gNg");
	this.shape_285.setTransform(599.2109,66.0345);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#000000").s().p("AhkDYQgPAAgZgFIgVgGQgfgMgMgYIgBgBIg8iOQgSgoA5g7QA4g7BigpQBhgqBRAAQBSAAASApIABAEIA7CKQAJAZgMAeIgBACQgEALgHAKIgBACIgNASIgBACIgfAfIggAZIgBACIgSALQghAWgsATIgZAKQhMAchCAAIgKAAgAgNgjQgyAWgtAbQAwgHA6gXQA2gYAngdQg3ANgxAVg");
	this.shape_286.setTransform(599.2109,66.0345);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQADgDADACQAGACABAEQACAKgSASIAAAagAgCgaQgGAFACAXQAQgQgCgIQgBgDgEgCIgDAAg");
	this.shape_287.setTransform(95.1936,66.875);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAGACABAFQACAGgJALIgJAKIAAAdgAgCgcQgHAGADAWQAQgOgCgKQgBgDgFgCIgCAAg");
	this.shape_288.setTransform(97.2453,66.5719);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#000000").s().p("AgIAiIAAggQgEgaAJgHQADgCADABQAGACABAFQACAJgSATIAAAfgAgCgdQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAQAAAAAAAAQAAAAgBAAQAAAAAAABQgBAAAAAAg");
	this.shape_289.setTransform(99.2833,66.3469);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgGQADgDADABQAHADAAAEQACAGgIALQgFAHgFAEIAAAcgAgCgcQgGAGACAXQAQgRgCgIQAAgDgFgBIgCgBg");
	this.shape_290.setTransform(101.2977,66.1357);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQACgCAEABQAHACAAAEQADAKgTASIAAAagAgCgaQgGAFACAXQAQgQgCgIQAAgDgFgCIgCAAg");
	this.shape_291.setTransform(103.3483,66.3857);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgGQADgDADABQAHADAAAEQACAKgSASIAAAcgAgCgcQgGAFACAYQAQgRgCgIQgBgDgEgBIgDgBg");
	this.shape_292.setTransform(105.3936,65.825);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgGQADgEADACQAGACABAEQACAHgJALQgEAHgFADIAAAggAgCgdQgGAFACAYQAQgRgCgIQgBgDgEgBIgDgBg");
	this.shape_293.setTransform(107.4453,65.15);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAIgCABg");
	this.shape_294.setTransform(109.4934,64.7219);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQADgDAEACQAGACAAAEQACAHgIALQgFAGgFAEIAAAagAgBgaQgIAGADAWQAQgQgCgIQgBgEgEgBIgCAAIgCABg");
	this.shape_295.setTransform(111.4977,64.1219);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAHACAAAFQADAJgTASIAAAdgAgCgcQgGAFACAXQAQgPgCgJQAAgDgFgCIgCAAQgBAAAAAAQAAAAAAAAQgBAAAAABQgBAAAAAAg");
	this.shape_296.setTransform(113.5483,62.9219);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgHQACgCAEABQAHACAAAEQACAKgSASIAAAggAgCgdQgGAFACAYQAQgRgCgIQgBgDgEgCIgDAAg");
	this.shape_297.setTransform(115.5936,61.4857);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgGAFACAYQAQgQgCgJQgBgDgEgCIgDAAIgCABg");
	this.shape_298.setTransform(117.6434,59.9719);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#000000").s().p("AAHAfIAAgaQgGgFgDgGQgIgKABgHQABgFAGgBQADgCADADQAIAHgDAaIAAAagAgHgWQgCAIAQAQQACgXgGgFIgDgBIgCAAQgEABgBAEg");
	this.shape_299.setTransform(92.3604,66.8719);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#000000").s().p("AAHAgIAAgcQgFgEgEgHQgJgLACgGQABgFAGgCQADgBADADQAIAGgDAaIAAAdgAgCgcQgEABgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_300.setTransform(90.3047,66.775);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#000000").s().p("AAHAiIAAgfQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgHgZQgCAJAQAQQADgXgHgGIgDgBIgBAAQgFACgBADg");
	this.shape_301.setTransform(88.2566,66.3469);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAJAHgEAaIAAAdgAgHgYQgCAJAQAQQACgXgGgGQgBAAAAAAQAAAAAAAAQgBgBAAAAQgBAAAAAAIgCAAQgEACgBADg");
	this.shape_302.setTransform(86.2499,66.3719);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#000000").s().p("AAHAfIAAgaQgTgSADgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_303.setTransform(84.2017,66.1357);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#000000").s().p("AAHAgIAAgcQgSgSACgKQAAgEAHgDQAEgBACADQAIAGgDAaIAAAdgAgCgcQgEABgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_304.setTransform(82.1564,65.5857);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#000000").s().p("AAHAiIAAggQgFgDgEgHQgJgLACgHQABgEAGgCQAEgBACACQAIAHgDAaIAAAggAgCgeQgEACgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_305.setTransform(80.1047,64.9357);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgBgcQgFAAgBAEQgCAJAQAQQADgXgHgGIgDgBg");
	this.shape_306.setTransform(78.0566,64.4719);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgFgGQgIgLACgHQAAgEAGgCQAEgCADADQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAIAQAQQADgWgIgGIgCgBg");
	this.shape_307.setTransform(76.0523,63.875);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQABgFAGgCQACgBAEACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAJAQAQQACgXgGgGQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAAAAAAAg");
	this.shape_308.setTransform(74.0017,62.6719);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#000000").s().p("AAHAiIAAggQgTgSADgKQAAgDAHgDQADgBADACQAIAHgDAaIAAAggAgCgdQgEABgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_309.setTransform(71.9517,61.45);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#000000").s().p("AAHAgIAAgcQgGgFgDgGQgIgLABgGQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgCgdQgEACgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_310.setTransform(69.9104,59.9719);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#000000").s().p("AgDA1QgHgCgCgGQgBgHAKgMIAMgOIAAhAIADAAIAABBIABAQQgBARgGAFQgCACgEAAgAgJAtQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_311.setTransform(117.6656,49.125);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#000000").s().p("AgDAsQgHgCgCgFQgCgLAYgWIAAgwIACAAIAAAxIABAQQgBARgGAFQgCACgEAAgAgJAkQAAAEAHADQAEAAADgCQAEgEABgNQABgJgBgIQgWATADAKg");
	this.shape_312.setTransform(115.3136,51.3);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#000000").s().p("AgDAqQgHgDgBgFQgDgMAYgVIAAgqIACAAIAAArIABAQQgBARgGAFQgCACgEAAgAgJAiQAAADAHADQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_313.setTransform(112.9884,52.775);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgBgHAKgMQAHgJAGgEIAAgsIACAAIAAAsQABADAAANQgBARgGAFQgDADgDAAgAgJAiQABAEAGACQADABADgCQAIgHgCgcQgWAUADAKg");
	this.shape_314.setTransform(110.6719,54.075);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#000000").s().p("AgDArQgHgCgCgGQgBgHAKgMQAHgIAGgFIAAguIACAAIAAAvIABAQQgBAQgGAFQgDADgDAAgAgJAjQABAEAGACQAEACADgDQAEgEABgNQABgJgBgJQgWAUADAKg");
	this.shape_315.setTransform(108.3156,55.2);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#000000").s().p("AgDAqQgIgCgBgFQgBgHAKgNIAMgNIAAgsIADAAIAAAtIABAQQgBARgGAFQgCACgEAAgAgKAiQACAEAGADQADABADgDQAIgGgCgcQgWATACAKg");
	this.shape_316.setTransform(106.0156,55.9);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgqIACAAIAAArQABADAAANQgBARgGAFQgCACgEAAgAgJAiQAAADAHADQAEABADgDQAHgGgCgcQgWAUADAKg");
	this.shape_317.setTransform(103.6699,56.425);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#000000").s().p("AgDApQgHgBgBgGQgDgMAYgVIAAgqIACAAIAAAqIABARQgBAQgGAGQgCACgEAAgAgJAhQABAFAGABQAEACADgDQAHgGgCgcQgVATACAKg");
	this.shape_318.setTransform(101.3384,56.825);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgBgHAKgMIAMgOIAAgrIADAAIAAAsIABAQQgBARgGAFQgDADgDAAgAgJAiQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_319.setTransform(99.0156,57.275);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgqIACAAIAAArQABADAAANQgBARgGAFQgCACgEAAgAgJAiQABAEAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_320.setTransform(96.6699,57.475);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#000000").s().p("AgCAmQgFgBgCgFQgCgKATgTIAAgpIACAAIAAApIAAAQQAAAOgFAEQgBABAAAAQgBAAgBABQAAAAgBAAQAAAAgBAAgAgGAfQAAAEAFACQADABABgCQAGgGgBgYQgQARACAIg");
	this.shape_321.setTransform(94.5907,57.3);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#000000").s().p("AgDAnQgHgDgBgFQgCgHALgMIAMgNIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_322.setTransform(92.5406,57.325);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQABACAAANQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQADAAAEgCQAHgGgCgcQgWAUADAKg");
	this.shape_323.setTransform(90.3199,57.325);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMIAMgNIAAglIADAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgKAfQACAEAGACQADABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_324.setTransform(88.1656,57.175);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIgBgmIADAAIAAAmIABAQQgBARgGAFQgDACgDABgAgJAfQABAEAGABQADACADgDQAIgGgCgcQgWATADALg");
	this.shape_325.setTransform(86.0636,56.9);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f("#000000").s().p("AgDAnQgIgCAAgGQgDgMAYgUIAAgmIACAAIAAAmIABAQQgBARgGAFQgDACgDABgAgJAfQABAEAGACQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_326.setTransform(83.8884,56.55);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#000000").s().p("AgDAnQgHgDgBgFQgDgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_327.setTransform(81.9384,56.125);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f("#000000").s().p("AgDAnQgHgDgBgFQgDgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_328.setTransform(81.9384,56.125);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_329.setTransform(79.8136,55.725);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgBgIAKgMQAHgIAGgDIAAgmIACAAIAAAmIABAPQgBAQgGAGQgDACgDAAgAgJAeQABAFAGABQAEACADgCQAEgEABgNQABgKgBgIQgWAUADAJg");
	this.shape_330.setTransform(77.8156,55.15);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f("#000000").s().p("AgDAnQgHgDgBgFQgCgHALgMQAGgJAGgEIAAgmIACAAIAAAnIABAPQgBARgGAFQgDACgDABgAgJAfQABAEAGACQAEABADgCQAHgIgCgaQgVATACAKg");
	this.shape_331.setTransform(75.9406,54.4);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#000000").s().p("AgDAmQgHgBgCgGQgCgMAYgUIAAglIACAAIAAAlQABADAAANQgBARgGAFQgDADgDAAgAgJAfQABAEAGABQADACADgDQAIgGgCgcQgWATADALg");
	this.shape_332.setTransform(74.0699,53.55);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_333.setTransform(72.2675,52.425);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgMIAMgNIAAglIADAAIAAAlIABAQQgBAQgGAGQgDADgDAAgAgJAfQABAEAGABQADACADgDQAIgGgCgcQgWATADALg");
	this.shape_334.setTransform(70.5156,51.4);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f("#000000").s().p("AgCAiQgGgDgBgEQgCgKASgSIAAggIADAAIAAAhIAAANQAAAPgFAEQgBABAAAAQgBAAgBABQAAAAgBAAQAAAAgBAAgAgGAbQABADAEABQACABACgBQAGgFgBgZQgRASADAIg");
	this.shape_335.setTransform(69.4905,49.725);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#000000").s().p("AiBAGIgWgHIAXgGQA6gQBGAAQBHAAA7ARIAWAGIgWAGQg3AShKAAQhJAAg5gSgAh+AAQA6ANBGAAQBDAAA6gNQg/gMhBAAQhBAAg8AMg");
	this.shape_336.setTransform(93.825,48.075);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f("#000000").s().p("Ai+BIQg9gcgEgnIAAgFQgBgsBLggQBMggBpAAQBqAABLAgQBMAgAAAsIgBAFQgEAng9AcQgkASgyAJQgyAKg3AAQhxAAhNglgAizhKQhKAfAAArIAAAFQAFAlA6AcQAlARAyAKQAyAJA1AAQBzAABLgkQA8gcAEglIAAgFQAAgrhLgfQhKgghpAAQhoAAhLAggAh+AwQg0gRgMgaQgEgFAAgIQAAgfA6gVQA6gWBQAAQBSAAA6AWQA6AVAAAfQAAAIgEAFQgMAag2ARQg5AShHAAQhIAAg4gSgAiHg7Qg4AVAAAeQAAAHACAFQANAZAzAQQA4ASBHAAQBJAAA1gRQA1gRAOgZQACgFAAgHQAAgeg4gVQg5gVhSAAQhQAAg5AVg");
	this.shape_337.setTransform(93.7,42.625);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#000000").s().p("Ai+BHQg8gbgEgnIAAgFQAAgsBKgfQBLggBpAAQBqAABKAgQBLAfAAAsIAAAFQgEAmg8AcQhMAlhzAAQhyAAhMglgAiIg8Qg5AWAAAeQAAAGADAHQANAZAzAQQA2ASBKAAQBIAAA3gRQA1gQANgaQAEgHAAgGQAAgeg6gWQg5gVhSAAQhQAAg6AVg");
	this.shape_338.setTransform(93.725,42.625);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f("#000000").s().p("AiyBlQglgRgUgWQgTgWgBgYIAAiWIACAAIAAABQAFAlA6AcQAlARAyAKQAyAJA1AAQBzAABLgkQA8gcAEglIAAgBIADAAIAACWQgBAYgVAWQgTAWglARQhKAihpAAQhpAAhJgigAj9APQADAxBJAjQBKAiBnAAQBnAABLgiQBJgjADgxIAAiKQgKAhg1AYQgkASgyAJQgyAKg3AAQhxAAhNglQg0gYgLghg");
	this.shape_339.setTransform(93.7,56.525);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#515151").s().p("AiyBkQhKgjgCgxIAAiVQAEAnA8AbQBMAlByAAQBzAABMglQA8gcAEgmIAAAAIAACVQgCAxhKAjQhLAihoAAQhnAAhLgig");
	this.shape_340.setTransform(93.725,56.525);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f("#000000").s().p("AAAACIAAgDIABAAIAAADg");
	this.shape_341.setTransform(68.175,58);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f("#000000").s().p("AADgHQhJAAguASIgBgCQAwgTBIABQA9gBA2ATIgBACQgzgSg/AAg");
	this.shape_342.setTransform(93.625,43.7);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#000000").s().p("AADgHQhJAAguARIgBgBQAwgTBIABQA9gBA2ATIgBABQgzgRg/AAg");
	this.shape_343.setTransform(93.625,41.1);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f("#000000").s().p("AADgHQhIgBgvATIgBgDQAvgRBJgBQA/ABA0ARIgBADQg1gTg9ABg");
	this.shape_344.setTransform(93.625,38.55);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#000000").s().p("AB+BCQg6gRhFAAQhEAAg6AQIgBAAQg0gRgNgZQgDgHgBgHQAAgeA6gWQA7gWBQAAQBRAAA6AWQA7AWAAAeQgBAHgDAHQgNAag2ARgAB+A/QA1gQANgZQADgHAAgGQAAgdg5gVQg5gVhRAAQhQAAg5AVQg5AVAAAdQAAAGADAHQAMAYAzARQA6gQBFAAQBCAAA9AQg");
	this.shape_345.setTransform(93.95,40.875);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f("#333333").s().p("AgBAwQhFAAg6AQQgzgRgNgZQgDgIgBgFQABgeA5gVQA5gWBRAAQBRAAA6AWQA5AVABAeQgBAFgDAIQgNAag2ARQg7gRhEAAg");
	this.shape_346.setTransform(93.95,40.875);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f().s("#000000").ss(3).p("AEBhSQAAgthLggQhMgfhqAAQhpAAhLAfQhLAgAAAtIAACbIAAAAQACAbAXAXIASANQAVAPANAGQA/AdBaAFIAZAAQAsAAArgGIApgKIACAAIAVgGIApgSIAUgMQALgIAIgIIABgBQAXgXACgbgABugeQgwALg7AAQg6AAgzgMQA0gJA2AAQA3AAA3AKg");
	this.shape_347.setTransform(93.7,50.9);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f("#000000").s().p("AgaC/QhZgEg/geQgNgGgVgPIgSgOQgYgWgBgbIAAAAIAAibQgBgtBLggQBMgfBpgBQBqABBLAfQBMAgAAAtIAACaQgCAbgXAWIgBACQgJAIgKAHIgVANIgoARIgVAGIgCABIgpAJQgrAIgsgBgAhrgfQA0ANA5AAQA8AAAwgNQg3gJg3AAQg3AAg0AJg");
	this.shape_348.setTransform(93.7,50.9);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#000000").s().p("AgIAfIAAgaQgEgaAJgHQADgDADACQAGACABAEQACAHgJALQgEAGgFAEIAAAagAgCgaQgHAGADAWQAQgQgCgIQgBgDgFgCIgCAAg");
	this.shape_349.setTransform(92.6852,86.675);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f("#000000").s().p("AgJAgIAAgdQgCgaAIgHQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgGAGACAXQAPgRgBgIQAAgDgFgCIgDAAQAAAAAAAAQAAAAAAAAQgBAAAAABQgBAAAAAAg");
	this.shape_350.setTransform(94.7001,86.3719);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgHQADgCADABQAHADAAAEQADAJgTATIAAAfgAgCgdQgGAGACAXQAQgQgCgJQgBgDgEgBIgCgBg");
	this.shape_351.setTransform(96.7483,86.1469);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQACgCAEABQAHACAAAEQACAKgSASIAAAdgAgCgcQgGAFACAXQAQgQgCgIQgBgDgEgCIgDAAg");
	this.shape_352.setTransform(98.7936,85.9607);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQACgCAEABQAGACABAEQACAHgJALQgEAGgFAEIAAAagAgCgaQgGAFACAXQAQgQgCgIQgBgDgEgCIgDAAg");
	this.shape_353.setTransform(100.8453,86.1857);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgGQADgDADABQAGACABAFQACAGgJALQgEAHgFAEIAAAcgAgCgcQgHAGADAXQAQgQgCgJQgBgDgFgBIgCgBg");
	this.shape_354.setTransform(102.8953,85.625);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgGQADgEAEACQAGADAAADQACAHgIALQgFAHgFADIAAAggAgBgdQgIAGADAXQAQgRgCgIQAAgDgFgBIgCgBIgCABg");
	this.shape_355.setTransform(104.8977,84.95);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAGACABAFQACAGgIALIgKALIAAAcgAgCgcQgGAGACAXQAQgQgCgJQAAgDgFgCIgCAAIgDABg");
	this.shape_356.setTransform(106.9459,84.5219);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQADgDADACQAHACAAAEQADAKgTASIAAAagAgCgaQgGAFACAXQAQgQgCgIQgBgDgEgCIgDAAg");
	this.shape_357.setTransform(108.9983,83.925);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAGACABAFQACAGgJALIgJAKIAAAdgAgCgcQgGAFACAXQAQgOgCgKQgBgDgEgCIgDAAg");
	this.shape_358.setTransform(111.0453,82.7219);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgHQACgCAEABQAGACABAEQACAHgJALQgEAHgFADIAAAggAgCgdQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAg");
	this.shape_359.setTransform(113.0953,81.2969);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#000000").s().p("AgIAgIAAgdQgEgaAJgHQADgCADABQAGACABAFQACAJgSATIAAAcgAgBgcQgIAGADAXQAQgQgCgJQgBgDgFgCIgCAAQAAAAAAAAQAAAAAAABQgBAAAAAAQAAAAAAAAg");
	this.shape_360.setTransform(115.1001,79.7719);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f("#000000").s().p("AAHAfIAAgaQgTgSADgKQABgFAGgBQACgCAEADQAIAHgDAaIAAAagAgHgWQgCAHAQARQADgWgHgGIgDgBIgCAAQgEABgBAEg");
	this.shape_361.setTransform(89.8517,86.6719);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQAAgEAHgDQADgBADADQAIAGgDAaIAAAdgAgCgcQgFABAAADQgCAJAQAQQACgXgGgGIgDgBg");
	this.shape_362.setTransform(87.8017,86.575);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f("#000000").s().p("AAHAiIAAgfQgGgFgDgGQgIgLABgGQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgHgZQgCAIAQARQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_363.setTransform(85.7604,86.1469);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_364.setTransform(83.7066,86.1719);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f("#000000").s().p("AAHAfIAAgaIgJgKQgJgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAagAgBgbQgFACgBADQgBAJAPAPQADgWgHgGIgDgBg");
	this.shape_365.setTransform(81.6547,85.9469);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#000000").s().p("AAHAgIAAgdQgFgDgFgHQgIgLACgHQAAgEAGgCQAEgBADACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAJAQAPQADgWgIgGIgCgBg");
	this.shape_366.setTransform(79.6523,85.4107);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f("#000000").s().p("AAHAiIAAggQgTgSADgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAggAgCgeQgFACAAADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_367.setTransform(77.6017,84.7357);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#000000").s().p("AAHAgIAAgcQgSgSACgKQAAgEAHgDQADgBADACQAIAHgDAaIAAAdgAgCgcQgEAAgBAEQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_368.setTransform(75.5564,84.2719);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgEgGQgJgLACgHQABgEAGgCQAEgBACACQAIAHgDAaIAAAagAgCgbQgEACgBADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_369.setTransform(73.5047,83.6857);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQADgXgHgGIgDgBIgBAAQgFACgBADg");
	this.shape_370.setTransform(71.4566,82.4719);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f("#000000").s().p("AAHAiIAAggQgFgDgFgHQgIgLACgHQAAgEAGgCQAEgBADACQAIAHgDAaIAAAggAgCgeQgFACAAADQgCAIAQARQADgXgIgGIgCgBg");
	this.shape_371.setTransform(69.4523,81.2857);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAJAQAQQACgXgGgGIgDgBIgCAAQgFACAAADg");
	this.shape_372.setTransform(67.4017,79.7719);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#000000").s().p("AgDA0QgHgBgBgGQgDgMAYgVIAAhBIACAAIAABCIABAQQgBAQgGAGQgDADgDgBgAgJAsQABAFAGACQAEABADgDQAHgGgCgcQgVATACAKg");
	this.shape_373.setTransform(115.1384,68.95);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#000000").s().p("AgDAsQgHgCgCgFQgBgHAKgNIAMgNIAAgwIADAAIAAAxIABAQQgBAQgGAGQgCACgEAAgAgJAkQABAFAGACQAEAAACgCQAIgGgCgcQgWATADAKg");
	this.shape_374.setTransform(112.8156,71.1);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgqIACAAIAAArIABAQQgBARgGAFQgCACgEAAgAgJAiQABAEAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_375.setTransform(110.4636,72.575);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#000000").s().p("AgDAqQgIgCAAgGQgCgHALgMQAGgJAGgEIAAgsIACAAIAAAsIABAQQgBARgGAFQgCADgEAAgAgJAiQABAEAGACQAEABADgCQAHgHgCgcQgVAUACAKg");
	this.shape_376.setTransform(108.1406,73.875);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f("#000000").s().p("AgDArQgHgCgCgFQgBgIAKgMQAGgIAHgFIAAguIACAAIAAAvQABACAAAOQgBAQgGAFQgDADgDAAgAgJAjQABAEAGACQADACADgDQAIgGgCgdQgVAVACAJg");
	this.shape_377.setTransform(105.8219,75);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#000000").s().p("AgDAqQgHgBgCgGQgCgMAYgVIAAgsIACAAIAAAtIABAQQgBARgGAFQgCACgEAAgAgJAiQABAFAGACQAEABADgDQAEgEABgMQABgKgBgIQgWATADAKg");
	this.shape_378.setTransform(103.4675,75.7);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f("#000000").s().p("AgDAqQgIgDgBgFQgBgHAKgMIAMgOIAAgqIADAAIAAArIABAQQgBARgGAFQgCACgEAAgAgKAiQACAEAGACQADABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_379.setTransform(101.1656,76.225);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#000000").s().p("AgDApQgHgBgCgGQgCgMAYgVIAAgqIACAAIAAAqQABAEAAANQgBAQgGAFQgDADgDAAgAgJAhQABAEAGACQAEABADgCQAEgEABgNQABgJgBgJQgWAUADAKg");
	this.shape_380.setTransform(98.8199,76.65);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f("#000000").s().p("AgDAqQgIgCAAgGQgDgMAYgVIAAgrIACAAIAAAsIABAQQgBARgGAFQgDADgDAAgAgJAiQABAEAGACQAEABADgCQAHgHgCgcQgVAUACAKg");
	this.shape_381.setTransform(96.4884,77.075);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgBgHAKgMIAMgOIAAgqIADAAIAAArIABAQQgBARgGAFQgCACgEAAgAgJAiQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_382.setTransform(94.1656,77.275);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f("#000000").s().p("AgCAmQgGgBgBgFQgBgHAIgKIAJgMIAAgpIADAAIAAApIAAAQQAAAOgFAFQgBAAAAAAQgBAAgBABQAAAAgBAAQAAAAgBAAgAgHAfQABAEAFACQACAAACgBQAGgGgBgYQgQASABAHg");
	this.shape_383.setTransform(92.0882,77.1);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_384.setTransform(90.0175,77.125);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMIAMgNIAAglIADAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgKAfQACAEAGACQAEABACgDQAIgGgCgcQgWAUACAKg");
	this.shape_385.setTransform(87.8156,77.125);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_386.setTransform(85.6175,76.975);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f("#000000").s().p("AgDAnQgIgCAAgGQgDgMAYgUIAAgmIACAAIAAAnIABAPQgBARgGAFQgDACgDABgAgJAfQABAEAGABQAEACADgDQAHgGgCgcQgVATACALg");
	this.shape_387.setTransform(83.5384,76.7);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAgmIACAAIAAAnQABACAAANQgBARgGAFQgDACgDABgAgJAfQABAEAGACQADABAEgDQAEgDABgNQABgKgBgIQgWAUADAKg");
	this.shape_388.setTransform(81.3699,76.35);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQABACAAANQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_389.setTransform(79.4199,75.925);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQABACAAANQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_390.setTransform(79.4199,75.925);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgMAYgUIAAgmIACAAIAAAmIABAQQgBARgGAFQgDACgDAAgAgJAfQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_391.setTransform(77.3136,75.55);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgBgIAKgMQAHgIAGgDIAAgmIACAAIAAAmIABAPQgBAQgGAGQgDACgDAAgAgJAeQABAFAGABQADACADgCQAIgHgCgcQgWAUADAJg");
	this.shape_392.setTransform(75.3156,74.95);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAgmIACAAIAAAnQABACAAANQgBARgGAFQgCACgEABgAgJAfQAAAEAHACQADAAAEgBQAHgHgCgbQgWATADAKg");
	this.shape_393.setTransform(73.4199,74.2);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#000000").s().p("AgDAnQgIgCAAgGQgCgHALgNIAMgMIAAglIACAAIAAAmIABAPQgBARgGAFQgCADgEAAgAgJAfQABAEAGABQAEACADgDQAHgGgCgcQgVATACALg");
	this.shape_394.setTransform(71.5406,73.35);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQABACAAANQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_395.setTransform(69.7699,72.225);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#000000").s().p("AgDAnQgIgCAAgGQgDgMAYgUIAAglIACAAIAAAlIABAQQgBAQgGAGQgDADgDAAgAgJAfQABAEAGABQAEACADgDQAHgGgCgcQgVATACALg");
	this.shape_396.setTransform(67.9884,71.2);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f("#000000").s().p("AgCAiQgGgDgBgEQgBgGAIgLQAEgIAFgDIAAggIADAAIAAAhIAAANQAAAPgGAEQAAABgBAAQAAAAgBABQAAAAgBAAQgBAAAAAAgAgHAbQABADAFABQABACADgCQAHgGgDgYQgPASABAIg");
	this.shape_397.setTransform(66.9882,69.525);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#000000").s().p("AiBAGIgWgHIAWgGQA8gQBFAAQBGAAA8ARIAWAGIgWAGQg3AShKAAQhJAAg5gSgAh+AAQA6ANBFAAQBDAAA7gNQg+gMhCAAQhCAAg7AMg");
	this.shape_398.setTransform(91.325,67.875);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f("#000000").s().p("AhoBjQgygJglgSQg8gcgEgnIAAgFQAAgsBKggQBMggBpAAQBqAABMAgQBKAgABAsIgBAFQgEAng9AcQhNAlhyAAQg1AAgzgKgAizhKQhKAfAAArIAAAFQAEAlA7AcQBMAkByAAQA3AAAxgJQAygKAkgRQA7gcAFglIAAgFQAAgrhLgfQhKgfhpAAQhoAAhLAfgAh+AwQg0gRgNgaQgDgFAAgIQAAgfA6gVQA6gWBRAAQBRAAA6AWQA6AWAAAeQAAAHgEAGQgMAag3ARQg1AShJAAQhJAAg4gSgAiHg7Qg5AVAAAeQAAAHADAFQANAZAzAQQA3ASBJAAQBIAAA2gRQA1gRAMgZQAEgFgBgHQAAgeg4gVQg5gVhRAAQhQAAg6AVg");
	this.shape_399.setTransform(91.2,62.425);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#000000").s().p("Ai+BHQg8gcgEgmIAAgFQAAgsBLgfQBLggBoAAQBqAABLAgQBKAfAAAsIAAAFQgEAng8AbQhMAlhzAAQhxAAhNglgAiHg8Qg6AWAAAeQAAAHAEAGQAMAYA0ASQA4ASBIAAQBHAAA3gSQA1gQANgaQAEgGAAgHQAAgeg6gWQg5gVhRAAQhRAAg5AVg");
	this.shape_400.setTransform(91.175,62.425);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f("#000000").s().p("AizBlQgjgSgVgWQgTgVgBgZIAAiWIACAAIAAACQAEAlA7AcQBMAkByAAQA3AAAxgJQAygKAkgRQA7gcAFglIAAgCIADAAIAACUIgBACQgBAZgTAVQgVAWgkASQhLAihoABQhngBhMgigAj9APQABAXATAWQAUAVAkARQBLAjBmAAQBmAABMgjQBJgiADgxIAAiKQgLAhg0AYQhNAkhyAAQg1AAgzgJQgygKglgRQg0gZgKggg");
	this.shape_401.setTransform(91.2,76.35);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#515151").s().p("AiyBkQhKgjgCgxIAAiVIAAAAQAEAmA8AcQBNAlBxAAQBzAABMglQA8gbAEgnIAACVQgCAxhKAjQhLAihoAAQhnAAhLgig");
	this.shape_402.setTransform(91.175,76.325);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#000000").s().p("AAAACIAAgDIABAAIAAADg");
	this.shape_403.setTransform(65.675,77.8);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#000000").s().p("AAEgHQhKAAguASIgBgCQAwgTBJABQA9gBA1ATIgBACQgzgSg+AAg");
	this.shape_404.setTransform(91.1,63.5);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#000000").s().p("AAEgHQhLAAgtASIgBgDQAwgSBJAAQA9AAA1ASIgBADQgygSg/AAg");
	this.shape_405.setTransform(91.1,60.925);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#000000").s().p("AAEgHQhJgBgvATIgBgDQAvgRBKgBQA+ABA0ARIgBADQg1gTg8ABg");
	this.shape_406.setTransform(91.1,58.35);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#000000").s().p("AB+BCQg+gRhBAAQhFAAg5AQIgBAAQg1gRgMgZQgDgHgBgHQAAgeA7gWQA6gWBQAAQBRAAA7AWQA5AWAAAeQAAAHgDAHQgNAag3ARgAB+BAQA1gRAMgZQAEgHAAgGQAAgdg5gVQg5gVhRAAQhQAAg5AVQg6AVAAAdQAAAGAEAHQANAYAyARQA7gQBEAAQBDAAA8ARg");
	this.shape_407.setTransform(91.45,60.675);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#333333").s().p("AgBAwQhGAAg5AQQgzgRgNgZQgDgGAAgHQAAgeA5gVQA6gWBQAAQBSAAA5AWQA5AVAAAeQAAAHgDAGQgNAag1ARQg8gRhEAAg");
	this.shape_408.setTransform(91.425,60.675);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f().s("#000000").ss(3).p("AEBhSQAAgthLggQhMgghqAAQhpAAhLAgQhLAgAAAtIAACbQABAaAYAYIASANQAVAPANAGQA/AdBZAFIAaABQApAAAugIIApgJIACgBIASgFIADgBIAogRIAUgMIABgBQAMgIAHgHIABgCQAYgYAAgZQABgBAAiVIgBAAgABugfQgwAMg7AAQg6AAgzgMQAzgJA3AAQA2AAA4AJg");
	this.shape_409.setTransform(91.2,70.725);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#000000").s().p("AgaC/QhagFg/gdQgNgGgUgPIgSgNQgYgYgBgaIAAibQAAgtBKggQBMggBpAAQBqAABMAgQBKAgABAtIgBAEIABAAIgBCWQgBAZgXAYIgBACQgHAHgMAIIgBABIgUAMIgpARIgCABIgSAFIgCABIgpAJQguAIgpAAgAhrgfQAzAMA7AAQA7AAAwgMQg4gJg2AAQg4AAgzAJg");
	this.shape_410.setTransform(91.2,70.725);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQADgDADACQAGACABAEQACAHgJALQgEAGgFAEIAAAagAgCgaQgGAFACAXQAQgQgCgIQgBgDgEgCIgDAAg");
	this.shape_411.setTransform(93.8453,107.425);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#000000").s().p("AgIAgIAAgdQgEgaAJgHQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAg");
	this.shape_412.setTransform(95.8833,107.1219);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgHQADgCAEABQAGADAAAEQACAGgIALQgFAIgFADIAAAfgAgBgdQgIAGADAXQAQgQgCgJQgBgDgEgBIgCgBIgCABg");
	this.shape_413.setTransform(97.8977,106.8969);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQACgCAEABQAHACAAAEQADAKgTASIAAAdgAgCgcQgGAFACAXQAQgQgCgIQAAgDgFgCIgCAAg");
	this.shape_414.setTransform(99.9483,106.7107);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQACgCAEABQAHACAAAEQACAKgSASIAAAagAgCgaQgGAFACAXQAQgQgCgIQgBgDgEgCIgDAAg");
	this.shape_415.setTransform(101.9936,106.9357);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgGQADgDADABQAGACABAFQACAGgJALQgEAHgFAEIAAAcgAgCgcQgGAFACAYQAQgQgCgJQgBgDgEgBIgDgBg");
	this.shape_416.setTransform(104.0453,106.375);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f("#000000").s().p("AgIAhIAAgfQgDgaAIgHQADgDADACQAGACABAFQACAGgJALQgEAIgFADIAAAegAgCgdQgHAGADAXQAQgRgCgIQgBgDgFgCIgCAAg");
	this.shape_417.setTransform(106.0953,105.7);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#000000").s().p("AgJAgIAAgdQgCgaAIgHQADgCAEABQAFACABAFQACAJgSATIAAAcgAgBgcQgIAGADAXQAQgQgCgJQAAgDgGgCIgCAAQAAAAAAAAQAAAAgBABQAAAAAAAAQAAAAAAAAg");
	this.shape_418.setTransform(108.1001,105.2719);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f("#000000").s().p("AgIAfIAAgaQgDgaAIgHQADgDADACQAHACAAAEQADAKgTASIAAAagAgCgaQgGAFACAXQAQgQgCgIQAAgDgFgCIgCAAg");
	this.shape_419.setTransform(110.1483,104.675);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAHACAAAFQADAJgTASIAAAdgAgCgcQgGAFACAXQAQgPgCgJQgBgDgEgCIgDAAg");
	this.shape_420.setTransform(112.1983,103.4719);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#000000").s().p("AgIAiIAAggQgDgaAIgHQACgCAEABQAGACABAFQACAGgJALQgEAHgFADIAAAggAgCgdQgGAFACAYQAQgQgCgJQgBgDgEgCIgDAAg");
	this.shape_421.setTransform(114.2453,102.0469);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#000000").s().p("AgIAgIAAgdQgDgaAIgHQADgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgHAGADAXQAQgQgCgJQgBgDgFgCIgCAAIgCABg");
	this.shape_422.setTransform(116.2934,100.5219);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f("#000000").s().p("AAHAfIAAgaIgKgLQgIgKACgHQABgFAGgBQADgCADADQAIAHgDAaIAAAagAgHgWQgCAIAQAQQACgXgGgFIgDgBIgCAAQgEABgBAEg");
	this.shape_423.setTransform(91.0041,107.4219);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#000000").s().p("AAHAgIAAgcQgSgSACgKQAAgEAHgDQADgBADADQAIAGgDAaIAAAdgAgCgcQgEABgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_424.setTransform(88.9564,107.325);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f("#000000").s().p("AAHAiIAAgfQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgHgZQgCAJAQAQQACgYgGgFIgDgBIgBAAQgFACgBADg");
	this.shape_425.setTransform(86.9066,106.8969);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#000000").s().p("AAHAgIAAgcQgSgTACgJQABgFAGgCQADgBADACQAJAHgEAaIAAAdgAgHgYQgCAJAQAQQADgXgHgGQAAAAgBAAQAAAAAAAAQgBgBAAAAQgBAAAAAAIgBAAQgFACgBADg");
	this.shape_426.setTransform(84.8667,106.9219);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f("#000000").s().p("AAHAfIAAgaIgKgKQgIgLACgGQAAgFAGgCQAEgBADACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAHAQARQADgWgHgGQAAAAgBgBQAAAAgBAAQAAAAgBAAQAAAAAAAAg");
	this.shape_427.setTransform(82.8523,106.6969);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#000000").s().p("AAHAgIAAgdQgTgSADgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAdgAgCgdQgFACAAADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_428.setTransform(80.8017,106.1607);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f("#000000").s().p("AAHAiIAAggQgSgSACgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAggAgCgeQgEACgBADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_429.setTransform(78.7564,105.4857);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#000000").s().p("AAHAgIAAgcQgFgEgEgHQgJgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgCgcQgEABgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_430.setTransform(76.7047,105.0219);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgEgGQgJgLACgHQABgEAGgCQAEgBACACQAIAHgDAaIAAAagAgBgbQgFACgBADQgCAIAQAQQADgWgHgGIgDgBg");
	this.shape_431.setTransform(74.6547,104.4357);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQABgFAGgCQADgBADACQAJAHgEAaIAAAdgAgHgYQgCAJAQAQQADgXgHgGQgBAAAAAAQAAAAAAAAQgBgBAAAAQgBAAAAAAIgBAAQgFACgBADg");
	this.shape_432.setTransform(72.6499,103.2219);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#000000").s().p("AAHAiIAAggQgTgSADgKQAAgEAHgCQAEgBACACQAIAHgDAaIAAAggAgCgeQgFACAAADQgCAIAQARQACgYgGgFIgDgBg");
	this.shape_433.setTransform(70.6017,102.0357);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#000000").s().p("AAHAgIAAgcIgKgLQgIgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgHgYQgCAIAQARQACgYgGgFIgDgBIgCAAQgEACgBADg");
	this.shape_434.setTransform(68.5541,100.5219);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#000000").s().p("AgDA1QgIgCgBgGQgBgHAKgMIAMgOIAAhAIADAAIAABAIABARQgBARgGAFQgDACgDABgAgKAtQACAEAGABQADACADgDQAIgGgCgcQgWATACALg");
	this.shape_435.setTransform(116.3156,89.7);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#000000").s().p("AgDAtQgHgCgCgGQgCgMAYgVIAAgwIACAAIAAAwQABADAAAOQgBARgGAFQgCACgEAAgAgJAlQAAADAHACQAEACADgDQAHgHgCgbQgWATADALg");
	this.shape_436.setTransform(113.9699,91.85);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#000000").s().p("AgDAqQgHgCgBgGQgDgMAYgVIAAgqIACAAIAAArIABAQQgBARgGAFQgCACgEAAgAgJAiQABAEAGACQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_437.setTransform(111.6384,93.325);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgMAXgUIAAgsIADAAIAAAsIABAQQgBARgGAFQgDADgDAAgAgJAiQABAEAGACQADABADgCQAIgHgCgcQgWAUADAKg");
	this.shape_438.setTransform(109.3134,94.625);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#000000").s().p("AgDAsQgHgCgCgGQgBgIAKgMQAGgIAHgFIAAguIACAAIAAAuQABAEAAANQgBAQgGAGQgDACgDAAgAgJAjQABAEAGACQAEABADgCQAEgEABgNQABgKgBgHQgVAUACAJg");
	this.shape_439.setTransform(106.9719,95.75);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#000000").s().p("AgDArQgHgCgBgGQgDgMAYgVIAAgsIACAAIAAAsIABARQgBAQgGAGQgCACgEAAgAgJAjQABAEAGABQAEACADgDQAHgGgCgcQgVATACALg");
	this.shape_440.setTransform(104.6384,96.45);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgCgLAYgWIAAgqIACAAIAAArQABADAAANQgBARgGAFQgCACgEAAgAgJAiQAAADAHADQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_441.setTransform(102.3199,96.975);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#000000").s().p("AgDApQgHgBgCgHQgCgMAYgVIAAgpIACAAIAAAqIABAQQgBARgGAGQgDACgDAAgAgJAhQABAEAGACQAEABADgCQAEgFABgMQABgJgBgIQgWATADAKg");
	this.shape_442.setTransform(99.9675,97.4);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#000000").s().p("AgDAqQgIgCgBgGQgBgHAKgMIAMgOIAAgrIADAAIAAAsIABAQQgBARgGAFQgDADgDAAgAgKAiQACAEAGACQADABADgCQAIgHgCgcQgWAUACAKg");
	this.shape_443.setTransform(97.6656,97.825);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#000000").s().p("AgDApQgHgBgCgGQgCgLAYgWIAAgqIACAAIAAArQABADAAANQgBAQgGAGQgDACgDAAgAgJAhQABAFAGABQADACAEgDQAHgGgCgcQgWAUADAJg");
	this.shape_444.setTransform(95.3199,98.05);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f("#000000").s().p("AgCAnQgGgCgBgFQgBgHAIgKIAJgMIAAgpIADAAIAAAqIAAAOQAAAPgFAFQgBAAAAAAQgBAAgBABQAAAAgBAAQAAAAgBAAgAgGAgQAAADAFABQADACABgDQAGgFgBgYQgRARADAJg");
	this.shape_445.setTransform(93.2444,97.85);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#000000").s().p("AgDAnQgHgDgBgFQgDgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_446.setTransform(91.1884,97.875);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABACgDQAIgGgCgcQgWAUADAKg");
	this.shape_447.setTransform(88.9636,97.875);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#000000").s().p("AgDAnQgHgDgBgFQgDgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_448.setTransform(86.7884,97.725);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgNIAMgMIAAglIADAAIAAAmIABAPQgBAQgGAGQgDACgDAAgAgKAeQACAFAGABQADACADgCQAIgHgCgcQgWAUACAJg");
	this.shape_449.setTransform(84.7156,97.45);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#000000").s().p("AgDAnQgHgDgCgFQgCgMAYgUIAAglIACAAIAAAmIABAPQgBAQgGAGQgDACgDAAgAgJAeQABAFAGABQAEACADgCQAEgEABgOQABgJgBgIQgWAUADAJg");
	this.shape_450.setTransform(82.5175,97.1);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#000000").s().p("AgDAnQgHgCgBgGQgDgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_451.setTransform(80.5884,96.675);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#000000").s().p("AgDAnQgHgCgBgGQgDgMAYgUIAAglIACAAIAAAmIABAPQgBARgGAFQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAHgGgCgcQgVAUACAKg");
	this.shape_452.setTransform(80.5884,96.675);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f("#000000").s().p("AgDAmQgHgBgCgGQgCgMAYgUIAAglIACAAIAAAmQABACAAANQgBARgGAFQgDADgDAAgAgJAfQABAEAGABQAEACADgDQAHgGgCgcQgWATADALg");
	this.shape_453.setTransform(78.4699,96.3);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgMQAHgJAGgEIAAgmIACAAIAAAnQABACAAANQgBARgGAFQgDACgDABgAgJAfQABAEAGACQADABAEgDQAEgDABgNQABgKgBgIQgWAUADAKg");
	this.shape_454.setTransform(76.4719,95.7);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f("#000000").s().p("AgDAnQgHgCgCgFQgCgMAYgVIAAglIACAAIAAAmIABAQQgBAQgGAFQgCADgEAAgAgJAfQAAADAHADQAEAAADgCQAEgDABgOQABgJgBgIQgWAUADAKg");
	this.shape_455.setTransform(74.5675,94.95);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIgBgmIADAAIAAAnIABAPQgBARgGAFQgDADgDgBgAgJAeQABAFAGACQADABADgDQAIgGgCgcQgWATADAKg");
	this.shape_456.setTransform(72.7136,94.1);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQABACAAANQgBARgGAFQgCACgEAAgAgJAfQAAADAHADQAEABADgDQAEgEABgNQABgJgBgIQgWAUADAKg");
	this.shape_457.setTransform(70.9199,92.975);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#000000").s().p("AgDAnQgIgDAAgFQgCgHALgNIAMgMIAAgmIACAAIAAAnIABAPQgBAQgGAGQgCADgEgBgAgJAeQABAFAGACQAEABADgDQAHgGgCgcQgVATACAKg");
	this.shape_458.setTransform(69.1406,91.95);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f("#000000").s().p("AgCAiQgGgDgBgEQgCgJASgTIAAggIADAAIAAAhIAAANQAAAPgFAEQgBABAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAgAgHAbQABADAFABQABACADgCQAGgGgBgYQgQASABAIg");
	this.shape_459.setTransform(68.1358,90.275);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#000000").s().p("AiBAGIgWgHIAXgGQA6gQBGAAQBHAAA7ARIAWAGIgWAGQg3AShKAAQhJAAg5gSgAh+AAQA5ANBGAAQBDAAA7gNQg9gMhDAAQhBAAg8AMg");
	this.shape_460.setTransform(92.475,88.625);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f("#000000").s().p("AhoBjQgygJgkgSQg9gcgEgnIAAgFQgBgsBLggQBMggBpAAQBqAABLAgQBMAgAAAsIgBAFQgEAng9AcQgkASgyAJQgyAKg3AAQg1AAgzgKgAizhKQhKAfAAArIAAAFQAFAlA6AcQAlARAyAKQAyAJA1AAQA3AAAygJQAxgKAkgRQA8gcAEglIAAgFQAAgrhLgfQhKgfhpAAQhoAAhLAfgAh+AwQg0gRgMgaQgEgFAAgIQAAgfA6gVQA6gWBQAAQBSAAA6AWQA6AVAAAfQAAAGgDAHQgNAag2ARQg2AShKAAQhHAAg5gSgAiHg7Qg5AVAAAeQAAAFADAHQANAZAzAQQA4ASBHAAQBJAAA1gRQA1gRAOgZQACgFAAgHQAAgeg4gVQg5gVhSAAQhQAAg5AVg");
	this.shape_461.setTransform(92.35,83.175);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#000000").s().p("Ai+BHQg8gcgEgmIAAgFQAAgsBKgfQBMggBoAAQBpAABLAgQBMAfAAAsIgBAFQgFAng7AbQhMAlhzAAQhyAAhMglgAiIg8Qg5AWAAAeQAAAGADAHQANAYAzASQA5ASBHAAQBJAAA2gSQA2gQANgaQADgHAAgGQAAgeg5gWQg6gVhSAAQhQAAg6AVg");
	this.shape_462.setTransform(92.35,83.175);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f("#000000").s().p("AiyBkQglgQgUgWQgTgWgBgYIAAiXIACAAIAAABQAFAmA6AcQAlARAyAJQAyAKA1AAQA3AAAygKQAxgJAkgRQA8gcAEgmIAAgBIADAAIAACXQgBAYgVAWQgUAWgkAQQhLAkhogBQhoABhKgkgAj9AQQABAXAUAVQATAWAkAQQBKAjBnAAQBnAABLgjQAkgQATgWQAUgVABgXIAAiMQgKAig1AYQgkARgyAKQgyAKg3AAQg1AAgzgKQgygKgkgRQg1gYgKgig");
	this.shape_463.setTransform(92.35,97.1);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#515151").s().p("AiyBkQhKgjgCgxIAAgDIAAiSIAAAAQAEAmA8AcQBMAlByAAQBzAABMglQA7gbAFgnIABAAIAACSIgBADQgCAxhKAjQhLAihoAAQhnAAhLgig");
	this.shape_464.setTransform(92.35,97.075);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f("#000000").s().p("AAAACIAAgDIABAAIAAADg");
	this.shape_465.setTransform(66.825,98.55);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#000000").s().p("AADgHQhJAAguARIgBgCQAwgRBIgBQA9ABA2ARIgBACQgzgRg/AAg");
	this.shape_466.setTransform(92.275,84.25);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f("#000000").s().p("AADgIQhKABgtARIgBgCQAvgRBJAAQA/AAA0ARIgBACQgzgRg/gBg");
	this.shape_467.setTransform(92.275,81.7);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#000000").s().p("AADgIQhIABgvARIgBgCQAvgRBJAAQA/AAA0ARIgBACQg1gRg9gBg");
	this.shape_468.setTransform(92.275,79.1);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f("#000000").s().p("AB+BCQg8gRhDAAQhEAAg6AQIgBAAQg0gRgNgZQgDgHAAgHQgBgeA6gWQA7gWBQAAQBRAAA6AWQA7AWAAAeQgBAGgDAIQgNAag2ARgAB+BAQA1gRANgZQADgHAAgGQAAgdg5gVQg5gVhRAAQhQAAg5AVQg5AVgBAdQABAFADAIQAMAYAzARQA6gQBFAAQBDAAA8ARg");
	this.shape_469.setTransform(92.6,81.425);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#333333").s().p("AgBAwQhGAAg5AQQg0gRgMgZQgDgIgBgFQABgeA5gVQA5gWBRAAQBRAAA6AWQA5AVABAeQgBAFgDAIQgNAag2ARQg7gRhEAAg");
	this.shape_470.setTransform(92.6,81.425);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f().s("#000000").ss(3).p("AEBhSQAAgthLggQhMgghqAAQhpAAhMAgQhLAgAAAtIAACbQADAbAXAXIASANQAUAPAOAGQA+AdBaAFIAaABQApAAAugIIApgJIACgBIASgFIACgBIAqgRIAUgNQAKgHAJgIIABgCQAXgYACgZIAAiWIgBAAgABugfQgwAMg7AAQg6AAg0gMQA0gJA3AAQA2AAA4AJg");
	this.shape_471.setTransform(92.35,91.475);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#000000").s().p("AgaC/QhagFg+gdQgNgGgVgPIgSgNQgXgXgCgbIAAibQgBgtBLggQBMggBpAAQBqAABLAgQBMAgAAAtIgBAEIABAAIAACWQgCAZgXAYIgBACQgJAIgKAHIgVANIgoARIgDABIgSAFIgCABIgpAJQguAIgpAAgAhrgfQA0AMA5AAQA8AAAwgMQg3gJg3AAQg2AAg1AJg");
	this.shape_472.setTransform(92.35,91.475);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgPAFgEQADgCAEABQAGACABAEQACAKgSASIAAAagAgCgaQgGAFABAXQAQgQgCgIQAAgDgFgCIgCAAg");
	this.shape_473.setTransform(640.8642,93.2469);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQADgCAEABQAFACACAFQABAGgIALQgFAHgFAEIABAcgAgCgcQgGAFABAYQAQgQgCgJQgBgEgEAAIgCgBg");
	this.shape_474.setTransform(642.9113,92.9219);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f("#000000").s().p("AgJAiIAAggQgBgCABgMQAAgPAFgEQADgCAEABQAFACACAEQABAHgIALQgFAHgFADIAAAggAgCgdQgIAGADAXQAQgRgCgIQgBgDgEgCIgCAAg");
	this.shape_475.setTransform(644.9529,92.7357);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#000000").s().p("AgJAgIAAgdIAAgOQAAgOAGgFQADgCADABQAGACABAFQABAGgIALQgEAHgFADIAAAdgAgCgcQgHAGADAWQAQgOgCgKQgBgDgFgCIgCAAQAAAAAAAAQAAAAAAAAQgBAAAAABQAAAAgBAAg");
	this.shape_476.setTransform(646.9618,92.5219);

	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f("#000000").s().p("AgJAfIAAgaIAAgOQAAgOAFgFQAEgCADABQAGACABAFQABAGgIALQgEAGgFAEIAAAagAgCgaQgGAGABAWQARgPgCgJQgBgDgFgCIgCAAQAAAAAAAAQAAAAAAAAQgBAAAAAAQgBABAAAAg");
	this.shape_477.setTransform(649.0118,92.7469);

	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#000000").s().p("AgJAgIAAgdIAAgOQAAgPAFgEQADgCAEABQAGACABAFQACAJgSASIAAAdgAgCgcQgGAFABAXQAQgQgBgIQgBgDgFgCIgCAAg");
	this.shape_478.setTransform(651.0642,92.2219);

	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.f("#000000").s().p("AgJAiIAAggIAAgOQAAgPAFgEQADgCAEABQAFACACAFQACAJgSASIAAAggAgCgdQgGAFABAYQAQgRgCgIQAAgDgFgCIgCAAg");
	this.shape_479.setTransform(653.1095,91.5469);

	this.shape_480 = new cjs.Shape();
	this.shape_480.graphics.f("#000000").s().p("AgJAgIAAgdQgBgCABgLQAAgPAFgEQADgDAEABQAFACACAFQABAGgIALQgFAHgFAEIAAAcgAgCgcQgIAGADAXQAQgQgCgJQgBgDgEgBIgCgBg");
	this.shape_480.setTransform(655.1529,91.075);

	this.shape_481 = new cjs.Shape();
	this.shape_481.graphics.f("#000000").s().p("AgIAfIAAgaQgCgDABgLQAAgPAGgEQACgCAEABQAGACABAEQACAHgJALQgEAGgFAEIAAAagAgCgaQgHAGADAWQAQgPgCgJQgBgDgFgCIgCAAg");
	this.shape_481.setTransform(657.18,90.4857);

	this.shape_482 = new cjs.Shape();
	this.shape_482.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgFQAEgCADABQAGACABAFQACAJgSATIAAAcgAgCgcQgHAGADAXQAPgRgBgIQgBgDgFgCIgCAAIgCABg");
	this.shape_482.setTransform(659.2142,89.2719);

	this.shape_483 = new cjs.Shape();
	this.shape_483.graphics.f("#000000").s().p("AgJAiIAAggIAAgNQAAgPAFgFQADgCAEABQAGACABAFQABAGgIALIgJALIAAAfgAgCgdQgGAGABAXQARgQgCgJQgBgDgFgCIgCAAIgCABg");
	this.shape_483.setTransform(661.2618,87.8469);

	this.shape_484 = new cjs.Shape();
	this.shape_484.graphics.f("#000000").s().p("AgJAgIAAgdIAAgNQAAgPAFgEQADgDAEABQAGADABAEQACAKgSASIAAAcgAgCgcQgGAFABAYQARgRgDgIQgBgDgEgBIgCgBg");
	this.shape_484.setTransform(663.3095,86.325);

	this.shape_485 = new cjs.Shape();
	this.shape_485.graphics.f("#000000").s().p("AAHAfIAAgaQgFgEgEgGQgJgLACgHQABgEAGgCQAEgBACACQAIAHgDAaIAAAagAgCgbQgEACgBADQgCAIAQAQQACgXgGgFIgDgBg");
	this.shape_485.setTransform(638.0047,93.2357);

	this.shape_486 = new cjs.Shape();
	this.shape_486.graphics.f("#000000").s().p("AAHAgIAAgdQgFgDgEgHQgJgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgBgdQgFACgBADQgBAJAPAPQADgWgHgGIgDgBg");
	this.shape_486.setTransform(635.9547,93.1719);

	this.shape_487 = new cjs.Shape();
	this.shape_487.graphics.f("#000000").s().p("AAHAiIAAgfQgFgEgFgHQgIgLACgHQAAgEAGgCQAEgBADADQAIAGgDAaIAAAggAgCgdQgFABAAADQgCAJAQAQQADgXgIgGIgCgBg");
	this.shape_487.setTransform(633.9523,92.7);

	this.shape_488 = new cjs.Shape();
	this.shape_488.graphics.f("#000000").s().p("AAHAgIAAgcQgFgEgFgHQgIgLACgGQAAgEAHgDQADgBADADQAIAGgDAaIAAAdgAgCgcQgFABAAADQgCAJAQAQQACgXgGgGIgDgBg");
	this.shape_488.setTransform(631.9041,92.725);

	this.shape_489 = new cjs.Shape();
	this.shape_489.graphics.f("#000000").s().p("AAHAfIAAgZIgKgLQgIgLACgGQABgFAGgCQADgBADACQAIAHgDAaIAAAagAgHgWQgCAJAQAQQACgXgGgGIgDgBIgCAAQgEACgBADg");
	this.shape_489.setTransform(629.8541,92.4969);

	this.shape_490 = new cjs.Shape();
	this.shape_490.graphics.f("#000000").s().p("AAHAgIAAgcQgGgFgDgGQgIgLABgGQABgFAGgCQADgBADACQAIAHgDAaIAAAdgAgCgdQgEACgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_490.setTransform(627.8104,91.9719);

	this.shape_491 = new cjs.Shape();
	this.shape_491.graphics.f("#000000").s().p("AAHAiIAAgfQgSgTACgJQABgFAGgCQADgBADACQAIAHgDAaIAAAggAgBgeQgFACgBADQgCAJAQAQQADgXgHgGIgDgBg");
	this.shape_491.setTransform(625.7566,91.2969);

	this.shape_492 = new cjs.Shape();
	this.shape_492.graphics.f("#000000").s().p("AAHAgIAAgdQgFgDgEgHQgIgLABgHQABgEAGgCQAEgBACACQAJAHgEAaIABAdgAgBgdQgFACgBADQgCAIAQAQQADgWgHgGIgDgBg");
	this.shape_492.setTransform(623.7392,90.8607);

	this.shape_493 = new cjs.Shape();
	this.shape_493.graphics.f("#000000").s().p("AAHAfIAAgaIgKgKQgIgLACgGQAAgFAHgCQACgBAEACQAIAHgDAaIAAAagAgCgbQgFACAAADQgCAJAQAPQACgXgGgFQAAAAgBgBQAAAAgBAAQAAAAgBAAQAAAAAAAAg");
	this.shape_493.setTransform(621.7041,90.2469);

	this.shape_494 = new cjs.Shape();
	this.shape_494.graphics.f("#000000").s().p("AAHAgIAAgcQgTgTADgJQAAgEAHgDQADgBADADQAIAGgDAaIAAAdgAgCgcQgFABAAADQgCAJAQAQQACgXgGgGIgDgBg");
	this.shape_494.setTransform(619.6517,89.025);

	this.shape_495 = new cjs.Shape();
	this.shape_495.graphics.f("#000000").s().p("AAHAiIAAggQgSgSACgJQAAgFAHgCQADgBADACQAIAHgDAaIAAAggAgCgeQgEACgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_495.setTransform(617.6064,87.8469);

	this.shape_496 = new cjs.Shape();
	this.shape_496.graphics.f("#000000").s().p("AAHAgIAAgcQgFgEgEgHQgJgLACgGQABgFAGgCQADgBADADQAIAGgDAaIAAAdgAgBgcQgFABgBADQgCAJAQAQQACgYgGgFIgDgBg");
	this.shape_496.setTransform(615.5547,86.325);

	this.shape_497 = new cjs.Shape();
	this.shape_497.graphics.f("#000000").s().p("AgDA1QgHgCgCgGQgBgHAKgMQAGgJAHgEIAAhCIACAAIAABCQAEAegKAIQgDADgDgBgAgJAtQABAEAGACQADABADgCQAIgHgCgcQgWAUADAKg");
	this.shape_497.setTransform(663.3249,75.5);

	this.shape_498 = new cjs.Shape();
	this.shape_498.graphics.f("#000000").s().p("AgDAsQgIgBgBgGQgCgMAXgVIAAgwIADAAIAAAxQADAegJAIQgDACgDAAgAgKAkQABAFAGACQAEABADgDQAFgEABgMQAAgKgBgIQgVATACAKg");
	this.shape_498.setTransform(661.0105,77.65);

	this.shape_499 = new cjs.Shape();
	this.shape_499.graphics.f("#000000").s().p("AgDAqQgIgDgBgFQgBgHAKgNIAMgNIAAgrIADAAIAAAsQAEAegKAIQgDACgDAAgAgKAhQACAFAGABQADACADgDQAIgGgCgcQgWAUACAJg");
	this.shape_499.setTransform(658.6728,79.15);

	this.shape_500 = new cjs.Shape();
	this.shape_500.graphics.f("#000000").s().p("AgDAqQgHgCgCgFQgCgMAYgVIAAgsIACAAIAAAsQAEAegKAJQgCACgEAAgAgJAiQAAAEAHACQAEABADgCQAEgEABgNQABgKgBgHQgWATADAKg");
	this.shape_500.setTransform(656.3229,80.425);

	this.shape_501 = new cjs.Shape();
	this.shape_501.graphics.f("#000000").s().p("AgDArQgIgCgBgFQgCgMAXgVIAAguIADAAIAAAuQADAegJAJQgDACgDAAgAgKAjQABAEAGACQAFABACgCQAIgHgCgbQgWATACAKg");
	this.shape_501.setTransform(654.0105,81.575);

	this.shape_502 = new cjs.Shape();
	this.shape_502.graphics.f("#000000").s().p("AgDArQgHgCgCgGQgCgMAXgVIAAgsIADAAIAAAtQAEAdgKAJQgDACgDAAgAgJAiQABAFAGABQADACADgDQAIgGgCgcQgWATADAKg");
	this.shape_502.setTransform(651.6706,82.275);

	this.shape_503 = new cjs.Shape();
	this.shape_503.graphics.f("#000000").s().p("AgDAqQgHgDgCgFQgCgMAYgVIAAgqIACAAIAAArQAEAegKAIQgDACgDABgAgJAhQABAFAGACQAEABADgCQAEgFABgMQABgKgBgIQgWAUADAJg");
	this.shape_503.setTransform(649.3358,82.8);

	this.shape_504 = new cjs.Shape();
	this.shape_504.graphics.f("#000000").s().p("AgDApQgIgCgBgGQgBgHAKgMQAGgIAGgFIAAgqIADAAIAAArQADAdgJAIQgDADgDAAgAgKAhQABAEAHACQADACADgDQAIgGgCgdQgWAUACAKg");
	this.shape_504.setTransform(647.0127,83.2);

	this.shape_505 = new cjs.Shape();
	this.shape_505.graphics.f("#000000").s().p("AgDAqQgHgCgCgFQgBgIAKgMQAGgJAHgEIAAgsIACAAIAAAsQAEAegKAIQgDADgDAAgAgJAiQABAEAGACQADABADgCQAIgHgCgcQgVAVACAJg");
	this.shape_505.setTransform(644.6728,83.625);

	this.shape_506 = new cjs.Shape();
	this.shape_506.graphics.f("#000000").s().p("AgDAqQgHgCgCgGQgBgIAKgLQAHgJAGgFIAAgrIACAAIAAAsQAEAdgKAJQgDADgDAAgAgJAiQABAEAGABQAEACADgDQAEgEABgNQABgJgBgIQgWATADALg");
	this.shape_506.setTransform(642.3377,83.85);

	this.shape_507 = new cjs.Shape();
	this.shape_507.graphics.f("#000000").s().p("AgCAnQgGgCgBgFQgCgGAJgLQAEgIAFgEIAAgpIACAAIAAAqQADAbgIAHQAAAAAAAAQgBAAAAABQgBAAgBAAQAAAAgBAAgAgHAgQABADAFACQACAAACgBQAHgGgDgYQgPASABAIg");
	this.shape_507.setTransform(640.2547,83.65);

	this.shape_508 = new cjs.Shape();
	this.shape_508.graphics.f("#000000").s().p("AgDAnQgIgCgBgGQgBgHAKgMIAMgNIAAglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgKAfQACAEAGACQADABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_508.setTransform(638.2228,83.675);

	this.shape_509 = new cjs.Shape();
	this.shape_509.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgCgLAYgVIAAglIACAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQABAEAGACQAEABADgDQAEgEABgMQABgKgBgIQgWAUADAKg");
	this.shape_509.setTransform(635.9729,83.675);

	this.shape_510 = new cjs.Shape();
	this.shape_510.graphics.f("#000000").s().p("AgDAnQgHgCgCgGQgBgHAKgMIAMgNIAAglIADAAIAAAmQAEAdgKAIQgCACgEAAgAgJAfQABAEAGACQADABADgDQAIgGgCgcQgWAUADAKg");
	this.shape_510.setTransform(633.8228,83.525);

	this.shape_511 = new cjs.Shape();
	this.shape_511.graphics.f("#000000").s().p("AgDAnQgHgCgCgFQgBgIAKgMQAHgJAGgEIAAglIACAAIAAAmQAEAdgKAIQgDADgDAAgAgJAfQABAEAGABQADACADgDQAIgGgCgcQgVAVACAJg");
	this.shape_511.setTransform(631.7249,83.25);

	this.shape_512 = new cjs.Shape();
	this.shape_512.graphics.f("#000000").s().p("AgDAnQgIgDgBgEQgBgIAKgMQAGgJAGgEIAAgmIADAAIAAAnQADAdgJAIQgDACgDABgAgKAfQACAEAGABQADACADgDQAIgGgCgcQgVAVABAJg");
	this.shape_512.setTransform(629.5627,82.9);

	this.shape_513 = new cjs.Shape();
	this.shape_513.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgTIAAgmIADAAIAAAmQAEAdgKAIQgDACgDAAgAgKAeQACAFAGABQADACADgCQAIgHgCgcQgWAUACAJg");
	this.shape_513.setTransform(627.6206,82.5);

	this.shape_514 = new cjs.Shape();
	this.shape_514.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgTIAAgmIADAAIAAAmQAEAdgKAIQgDACgDAAgAgKAeQACAFAGABQADACADgCQAIgHgCgcQgWAUACAJg");
	this.shape_514.setTransform(627.6206,82.5);

	this.shape_515 = new cjs.Shape();
	this.shape_515.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgBgHAKgMQAGgJAGgEIAAgmIADAAIAAAnQADAcgJAJQgEACgCABgAgDAPQgIALABAFQABAEAGACQAEABADgDQAFgDABgNQAAgKgBgIQgHAHgFAHg");
	this.shape_515.setTransform(625.5127,82.1);

	this.shape_516 = new cjs.Shape();
	this.shape_516.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgDACgDAAgAgKAfQABADAGADQAEAAADgCQAIgHgCgbQgWAUACAKg");
	this.shape_516.setTransform(623.5105,81.525);

	this.shape_517 = new cjs.Shape();
	this.shape_517.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAglIADAAIAAAmQADAdgJAIQgCACgEAAgAgKAfQABADAHADQADABADgDQAIgGgCgcQgWAUACAKg");
	this.shape_517.setTransform(621.6105,80.775);

	this.shape_518 = new cjs.Shape();
	this.shape_518.graphics.f("#000000").s().p("AgDAnQgHgCgCgFQgBgIAKgNQAGgIAHgDIAAgmIACAAIAAAmQAEAdgKAIQgDACgDAAgAgJAfQABAEAGABQAEACADgDQAEgDABgOQABgJgBgIQgVAUACAKg");
	this.shape_518.setTransform(619.7249,79.9);

	this.shape_519 = new cjs.Shape();
	this.shape_519.graphics.f("#000000").s().p("AgDAnQgIgDgBgFQgCgMAXgUIAAgmIADAAIAAAnQADAcgJAJQgEADgCgBgAgKAeQABAFAGACQAEABADgDQAIgGgCgcQgWATACAKg");
	this.shape_519.setTransform(617.9605,78.8);

	this.shape_520 = new cjs.Shape();
	this.shape_520.graphics.f("#000000").s().p("AgDAnQgHgCgCgFQgBgIAKgNQAGgIAHgEIAAglIACAAIAAAmQAEAdgKAIQgDADgDAAgAgJAfQABAEAGABQADACADgDQAIgGgCgcQgWATADALg");
	this.shape_520.setTransform(616.1728,77.75);

	this.shape_521 = new cjs.Shape();
	this.shape_521.graphics.f("#000000").s().p("AgCAiQgGgCgBgFQgCgJASgTIAAggIACAAIAAAhQADAagIAHQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAgAgHAbQABADAEACQACAAADgBQAGgFgCgZQgQARACAJg");
	this.shape_521.setTransform(615.1566,76.075);

	this.shape_522 = new cjs.Shape();
	this.shape_522.graphics.f("#000000").s().p("AiBAFIgWgGIAXgGQA7gQBEAAQBFAAA+ARIAWAGIgWAGQg6AShHAAQhKAAg4gTgAh+AAQA7AMBEABQBCAAA8gNQg+gMhCAAQhAAAg9AMg");
	this.shape_522.setTransform(639.5,74.45);

	this.shape_523 = new cjs.Shape();
	this.shape_523.graphics.f("#000000").s().p("Ai+BJQg9gdgEgnIAAgFQAAgsBKggQBMggBpAAQBqAABMAgQBKAgAAAsIAAAFQgEAng8AdQglARgyAJQgyAKg3AAQhyAAhMgkgAiyhKQhLAfAAArIAAAFQAEAlA8AcQAkASAyAJQAyAKA1AAQBxAABOglQA7gcAEglIAAgFQAAgrhLgfQhJgfhqAAQhoAAhKAfgAh+AwQgzgRgOgZQgDgIAAgGQAAgfA6gVQA6gWBRAAQBRAAA6AWQA6AVAAAfQAAAIgEAGQgNAag1AQQg3AShIAAQhJAAg4gSgAiHg7Qg5AWAAAdQAAAHADAGQANAYAzARQA3ASBJAAQBFAAA5gSQA0gQANgZQADgGAAgHQAAgdg5gWQg5gVhQAAQhQAAg6AVg");
	this.shape_523.setTransform(639.35,68.975);

	this.shape_524 = new cjs.Shape();
	this.shape_524.graphics.f("#000000").s().p("Ai+BIQg8gdgEgmIAAgFQAAgsBKgfQBLgfBpgBQBqABBKAfQBLAfAAAsIAAAFQgEAmg8AdQhNAkhyAAQhyAAhMgkgAiIg8Qg5AWAAAeQAAAGADAHQANAZAzAQQA5ASBHAAQBJAAA2gRQA1gRANgZQAEgHAAgGQAAgeg6gWQg5gVhSAAQhQAAg6AVg");
	this.shape_524.setTransform(639.375,69);

	this.shape_525 = new cjs.Shape();
	this.shape_525.graphics.f("#000000").s().p("AiyBlQglgSgUgVQgTgWgBgZIAAgCIAAiUIACAAIAAABQAEAmA8AcQAkASAyAJQAyAKA1AAQBxAABOglQA7gcAEgmIAAgBIACAAIAACWQgCAzhLAjQhLAihoAAQhnAAhLgigAj9APQABAYAUAVQAUAWAjAQQBKAjBnAAQBpAABJgjQAkgQATgWQAVgVAAgYIAAiKQgKAgg0AaQglARgyAJQgyAJg3AAQhyABhMgkQg0gagLggg");
	this.shape_525.setTransform(639.35,82.9);

	this.shape_526 = new cjs.Shape();
	this.shape_526.graphics.f("#515151").s().p("AiyBkQhKgjgCgyIAAiUQAEAmA8AcQBMAkByAAQByAABNgkQA8gdAEglIAAAAIAACUQgCAyhKAjQhLAihoAAQhnAAhLgig");
	this.shape_526.setTransform(639.375,82.925);

	this.shape_527 = new cjs.Shape();
	this.shape_527.graphics.f("#000000").s().p("AAAACIAAgBIAAgCIABAAIAAADg");
	this.shape_527.setTransform(613.825,84.375);

	this.shape_528 = new cjs.Shape();
	this.shape_528.graphics.f("#000000").s().p("AADgIQhJABguARIgBgCQAvgSBJABQA/gBA0ASIgBACQgzgRg/gBg");
	this.shape_528.setTransform(639.275,70.1);

	this.shape_529 = new cjs.Shape();
	this.shape_529.graphics.f("#000000").s().p("AADgIQhHAAgwASIgBgCQAvgSBJAAQA/AAA0ASIgBACQg1gSg9AAg");
	this.shape_529.setTransform(639.275,67.5);

	this.shape_530 = new cjs.Shape();
	this.shape_530.graphics.f("#000000").s().p("AADgHQhIAAgvASIgBgDQAugRBKgBQBAABAzARIgBADQgzgSg/AAg");
	this.shape_530.setTransform(639.275,64.9);

	this.shape_531 = new cjs.Shape();
	this.shape_531.graphics.f("#000000").s().p("AgCAxQhDAAg7AQIAAAAQgzgRgOgZQgEgIAAgHQAAgdA7gWQA6gWBQAAQBRAAA7AWQA5AWAAAdQABAIgEAHQgOAag1ARIgBAAQg8gRhEAAgAB+BAQA2gSAMgYQADgGAAgIQAAgcg5gVQg5gWhRAAQhPAAg6AWQg5AVAAAcQAAAIADAGQAMAYAzAQQA7gPBDAAQBGAAA6ARg");
	this.shape_531.setTransform(639.6,67.25);

	this.shape_532 = new cjs.Shape();
	this.shape_532.graphics.f("#333333").s().p("AgCAwQhCAAg8AQQgzgQgNgZQgEgJAAgGQAAgdA6gVQA6gVBQgBQBSABA5AVQA5AVAAAdQAAAGgDAJQgNAZg2ARQg7gRhFAAg");
	this.shape_532.setTransform(639.6,67.25);

	this.shape_533 = new cjs.Shape();
	this.shape_533.graphics.f().s("#000000").ss(3).p("AEBhSQAAgthLggQhMgghqAAQhpAAhLAgQhLAgAAAtIAACaIAAABQACAbAYAXIARANQAUAPAOAGQBAAeBZAEIAAAAIAZABQAuAAApgIIA+gPIACgBIApgRQAHgEAMgIIABgBQALgHAIgIIACgCQAWgXACgagABugfQgxANg6AAQg8AAgxgNQA4gJAyAAQA3AAA3AJg");
	this.shape_533.setTransform(639.35,77.275);

	this.shape_534 = new cjs.Shape();
	this.shape_534.graphics.f("#000000").s().p("AgZC/IAAAAQhZgEhAgeQgNgGgVgPIgRgNQgYgXgCgbIAAgBIAAiaQAAgtBKggQBMggBpAAQBqAABMAgQBKAgAAAtIAACaQgBAagXAXIgCACQgIAIgKAHIgBABIgTAMIgqARIgBABIg+APQgpAIguAAgAhqgfQAxANA8AAQA6AAAxgNQg4gJg2AAQgzAAg3AJg");
	this.shape_534.setTransform(639.35,77.275);

	this.shape_535 = new cjs.Shape();
	this.shape_535.graphics.f("#2F871A").s().p("EhJlAGOIAAsbMCTLAAAIAAMbg");
	this.shape_535.setTransform(471,96.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_535},{t:this.shape_534},{t:this.shape_533},{t:this.shape_532},{t:this.shape_531},{t:this.shape_530},{t:this.shape_529},{t:this.shape_528},{t:this.shape_527},{t:this.shape_526},{t:this.shape_525},{t:this.shape_524},{t:this.shape_523},{t:this.shape_522},{t:this.shape_521},{t:this.shape_520},{t:this.shape_519},{t:this.shape_518},{t:this.shape_517},{t:this.shape_516},{t:this.shape_515},{t:this.shape_514},{t:this.shape_513},{t:this.shape_512},{t:this.shape_511},{t:this.shape_510},{t:this.shape_509},{t:this.shape_508},{t:this.shape_507},{t:this.shape_506},{t:this.shape_505},{t:this.shape_504},{t:this.shape_503},{t:this.shape_502},{t:this.shape_501},{t:this.shape_500},{t:this.shape_499},{t:this.shape_498},{t:this.shape_497},{t:this.shape_496},{t:this.shape_495},{t:this.shape_494},{t:this.shape_493},{t:this.shape_492},{t:this.shape_491},{t:this.shape_490},{t:this.shape_489},{t:this.shape_488},{t:this.shape_487},{t:this.shape_486},{t:this.shape_485},{t:this.shape_484},{t:this.shape_483},{t:this.shape_482},{t:this.shape_481},{t:this.shape_480},{t:this.shape_479},{t:this.shape_478},{t:this.shape_477},{t:this.shape_476},{t:this.shape_475},{t:this.shape_474},{t:this.shape_473},{t:this.shape_472},{t:this.shape_471},{t:this.shape_470},{t:this.shape_469},{t:this.shape_468},{t:this.shape_467},{t:this.shape_466},{t:this.shape_465},{t:this.shape_464},{t:this.shape_463},{t:this.shape_462},{t:this.shape_461},{t:this.shape_460},{t:this.shape_459},{t:this.shape_458},{t:this.shape_457},{t:this.shape_456},{t:this.shape_455},{t:this.shape_454},{t:this.shape_453},{t:this.shape_452},{t:this.shape_451},{t:this.shape_450},{t:this.shape_449},{t:this.shape_448},{t:this.shape_447},{t:this.shape_446},{t:this.shape_445},{t:this.shape_444},{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440},{t:this.shape_439},{t:this.shape_438},{t:this.shape_437},{t:this.shape_436},{t:this.shape_435},{t:this.shape_434},{t:this.shape_433},{t:this.shape_432},{t:this.shape_431},{t:this.shape_430},{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421},{t:this.shape_420},{t:this.shape_419},{t:this.shape_418},{t:this.shape_417},{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372},{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313},{t:this.shape_312},{t:this.shape_311},{t:this.shape_310},{t:this.shape_309},{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302},{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_8
	this.shape_536 = new cjs.Shape();
	this.shape_536.graphics.f("#EAC409").s().p("EBEYAAuIgdABIhIgBIhIgBIgZACIg4gBIg/gBIg1ABIgpABIgqgCIhWABIgOgBIgPAAIgKABIgRABQg2AAgUgCQgVgCgmAAQgtACgjAAIgYABIgigBQgJgCgMAAQgMAAgGACIgNAAIglgBQgMAAgPACIgcABIhCAAIgmgCIhFgBIglABIglAAIi4gBIgQgBIgOgBIg8ADIg2ACIhogDIgfABIgaABIhAAAIgRgBIgPAAIgTAAIgWAAIgGAAIgTAAIgYAAIgWABIgQgBIglABIhigCIgxAAIgzgBIgrACIgvgCIgbABIhOABIgDAAIgBAAIgQABIgUgBIgIAAIgVABIgOAAIgsgBIg5ABIgWgBIgIAAIgUABIgPgBIgBAAIgEAAIhOgBIgagBIgwACIgqgCIgzABIgyAAIhiACIglgBIgPABIgXgBIgXAAIgUAAIgFAAIgXAAIgTAAIgPAAIgQABIhBAAIgagBIgfgBIhnADIg3gCIg7gDIgPABIgPABIi5ABIglAAIglgBIhFABIgmACIhBAAIgcgBQgPgCgMAAIglABIgOAAQgGgCgMAAQgLAAgJACIgjABIgYgBQgjAAgtgCQglAAgUACQgVACg1AAIgRgBIgLgBIgOAAIgPABIhVgBIgrACIgogBIg1gBIg/ABIg4ABIgZgCIhIABIhIABIgegBIgxABIgsgBIgrgBIgIAAIgMABIhxgBIgQABIgMgBIgEABIgHAAIgJgBIgFABIgMgBIgeAAIgaABIhBAAIgQgBIgPAAIhDAAIgXAAIgWABIgTgBIgSgBIhbAAIhugBIgmABIgNgBIgOAAIggAAIghABIhOABIgaAAIgWAAIgVABIg/gBIgoABIgQgBQgHgCgGAAQgHAAgGACIgVABIgPgBIgSAAIgTgCIgRAAIhmACIgrgCIgzABIgxAAIhiACIgogBIgwgCIgjACIhOgBIhOgBIiOAEIg3gCIg8gDIgPABIgOABIi6ABIgkAAIglgBIhGABIglACIhCAAIgcgBQgPgCgMAAIglABIgNAAQgGgCgMAAQgLAAgKACIgiABIgYgBQgkAAgsgCQgmAAgVACQgVACg1AAIgRgBIgKgBIgPAAIgPABIhVgBIgqACIgogBIg1gBIg/ABIg4ABIgZgCIhIABIhIABIgegBIgyABIgrgBIgsgBIgHAAIgNABIhwgBIgQABIgMgBIgFABIgGAAIgaAAIAAgfIAaAAIAGAAIAFgBIAMABIAQgBIBwABIANAAIAHgBIAsABIArABIAygBIAeABIBIgBIBIgBIAZACIA4gBIA/gCQAiAAATACIAoABIAqgCIBVABIAPgBIAPgBIAKACQAHABAKAAQA1AAAVgCQAVgCAmAAQAsACAkAAIAYABIAigCIAVAAIASAAIANABIAlgBIAbACIAcABIBCAAIAlgBIBGgCIAlABIAkAAIC6gBIAOgBIAPgBIA8ADIA3ACICOgEIBOABIBOABIAjgBIAwABQAiACAGgBIBigCIAxAAIAzgBIArABIBmgBIARABIATAAIASABIAPABIAVgBIANgBIANABIAQABIAogBIA/ACIAVgBIAWgCIAaABIBOgBIAhgBIAgAAIAOAAIANABIAmgBIBuABIBbAAIASABIATABIAWgBIAXgBIBDABIAPABIAQAAIBBAAIAagBIAegBIAMACIAOAAIAHAAIAEgBIAMABIAQgBIBxABIAMAAIAIgBIArABIAsABIAxgBIAeABIBIgBIBIgBIAZACIA4gBIA/gCQAjAAASACIAoABIArgCIBVABIAPgBIAOgBIALACQAGABALAAQA1AAAVgCQAUgCAlAAQAtACAjAAIAYABIAjgCIAUAAIASAAIAOABIAlgBIAbACIAcABIBBAAIAmgBIBFgCIAlABIAlAAIC5gBIAPgBIAPgBIA7ADIA3ACIBngDIAfABIAaABIBBAAIAQAAIAPgBIATAAIAXAAIAFAAIAUgBIAXABIAXABIAPAAQAgABAFgBIBigCIAyAAIAzgBIAqABIAwAAIAaAAIBOABIAEAAIABAAIAPABIAUgBIAIABIAWABIA5gCIAsABIAOABIAVgBIAIgBIAUABIAQgBIABAAIADAAIBOgBIAbAAIAvAAIArgBIAzABIAxAAIBiACQAFABAggBIAQAAIAWgBIAYgBIATABIAGAAIAWAAIATAAIAPABIARAAIBAAAIAagBIAfgBIBoADIA2gCIA8gDIAOABIAQABIC4ABIAlAAIAlgBIBFACIAmABIBCAAIAcgBIAbgCIAlABIANgBIASAAIAVAAIAiACIAYgBQAjAAAtgCQAmAAAVACQAUACA2AAQAKAAAHgBIAKgCIAPABIAOABIBWgBIAqACIApgBQARgCAkAAIA/ACIA4ABIAZgCIBIABIBIABIAdgBIAyABIArgBIArgBIAIABIAMAAIBxgBIARABIALgBIAFABIAGAAIAaAAIAAAfIgaAAIgGAAIgFgBIgLABIgRgBIhxABIgMgBIgIAAIgrABIgrABgEBEYgALIgdABIhIgBIhIgBIgZACIg4gBIg/gBIg1ABIgpABIgqgCIhWABIgOgBIgPAAIgKABIgRABQg2AAgUgCQgVgCgmAAQgtACgjAAIgYABIgigBIgVgBIgSABIgNAAIglgBQgMAAgPACIgcABIhCAAIgmgCIhFgBIglABIglAAIi4gBIgQgBIgOgBIg8ADIg2ACIhogDIgfABIgaABIhAAAIgRgBIgPAAIgTAAIgWAAIgGAAIgTAAIgYAAIgWABIgQgBIglABIhigCIgxAAIgzgBIgrACIgvgBIgbAAIhOABIgDAAIgBAAIgQABIgUgBIgIAAIgVABIgOAAIgsgBIg5ABIgWgBIgIAAIgUABIgPgBIgBAAIgEAAIhOgBIgaAAIgwABIgqgCIgzABIgyAAIhiACIglgBIgPABIgXgBIgXAAIgUAAIgFAAIgXAAIgTAAIgPAAIgQABIhBAAIgagBIgfgBIhnADIg3gCIg7gDIgPABIgPABIi5ABIglAAIglgBIhFABIgmACIhBAAIgcgBQgPgCgMAAIglABIgOAAIgSgBIgUABIgjABIgYgBQgjAAgtgCQglAAgUACQgVACg1AAIgRgBIgLgBIgOAAIgPABIhVgBIgrACIgogBIg1gBIg/ABIg4ABIgZgCIhIABIhIABIgegBIgxABIgsgBIgrgBIgIAAIgMABIhxgBIgQABIgMgBIgEABIgHAAIgJgBIgFABIgMgBIgeAAIgaABIhBAAIgQgBIgPAAIhDAAIgXAAIgWABIgTgBIgSgBIhbAAIhugBIgmABIgNAAIgOgBIggABIghAAIhOABIgaAAIgWAAIgVABIg/gBIgoABIgQgBIgNgBIgNABIgVABIgPgBIgSAAIgTgBIgRgBIhmACIgrgCIgzABIgxAAIhiACIgogBIgwgBIgjABIhOgBIhOgBIiOAEIg3gCIg8gDIgPABIgOABIi6ABIgkAAIglgBIhGABIglACIhCAAIgcgBQgPgCgMAAIglABIgNAAIgSgBIgVABIgiABIgYgBQgkAAgsgCQgmAAgVACQgVACg1AAIgRgBIgKgBIgPAAIgPABIhVgBIgqACIgogBIg1gBIg/ABIg4ABIgZgCIhIABIhIABIgegBIgyABIgrgBIgsgBIgHAAIgNABIhwgBIgQABIgMgBIgFABIgGAAIgaAAIAAgfIAaAAIAGAAIAFgBIAMABIAQgBIBwABIANAAIAHgBIAsABIArABIAygBIAeABIBIgBIBIgBIAZACIA4gBIA/gBIA1ABIAoABIAqgCIBVABIAPgBIAPAAIAKABQAHABAKAAQA1AAAVgCQAVgCAmAAQAsACAkAAIAYABIAigBIAVgBIASABIANAAIAlgBIAbACIAcABIBCAAIAlgBIBGgCIAlABIAkAAIC6gBIAOgBIAPgBIA8ADIA3ACICOgEIBOABIBOABIAjgBIAwABQAiACAGgBIBigCIAxAAIAzgBIArACIBmgCIARABIATABIASAAIAPABIAVgBIANgBIANABIAQABIAogBIA/ACIAVgBIAWgBIAaAAIBOgBIAhgBIAgAAIAOAAIANABIAmgBIBuABIBbAAIASABIATABIAWgBIAXAAIBDAAIAPABIAQAAIBBAAIAagBIAeAAIAaABIAHAAIAEgBIAMABIAQgBIBxABIAMAAIAIgBIArABIAsABIAxgBIAeABIBIgBIBIgBIAZACIA4gBIA/gBIA1ABIAoABIArgCIBVABIAPgBIAOAAIALABQAGABALAAQA1AAAVgCQAUgCAlAAQAtACAjAAIAYABIAjgBIAUgBIASABIAOAAIAlgBIAbACIAcABIBBAAIAmgBIBFgCIAlABIAlAAIC5gBIAPgBIAPgBIA7ADIA3ACIBngDIAfABIAaABIBBAAIAQAAIAPgBIATAAIAXAAIAFAAIAUAAIAXAAIAXABIAPAAQAgABAFgBIBigCIAyAAIAzgBIAqACIAwgBIAaAAIBOABIAEAAIABAAIAPABIAUgBIAIABIAWABIA5gCIAsABIAOABIAVgBIAIgBIAUABIAQgBIABAAIADAAIBOgBIAbAAIAvABIArgCIAzABIAxAAIBiACQAFABAggBIAQAAIAWgBIAYAAIATAAIAGAAIAWAAIATAAIAPABIARAAIBAAAIAagBIAfgBIBoADIA2gCIA8gDIAOABIAQABIC4ABIAlAAIAlgBIBFACIAmABIBCAAIAcgBIAbgCIAlABIANAAIASgBIAVABIAiABIAYgBQAjAAAtgCQAmAAAVACQAUACA2AAQAKAAAHgBIAKgBIAPAAIAOABIBWgBIAqACIApgBIA1gBIA/ABIA4ABIAZgCIBIABIBIABIAdgBIAyABIArgBIArgBIAIABIAMAAIBxgBIARABIALgBIAFABIAGAAIAaAAIAAAfIgaAAIgGAAIgFgBIgLABIgRgBIhxABIgMgBIgIAAIgrABIgrABg");
	this.shape_536.setTransform(471,97.025);

	this.timeline.addTween(cjs.Tween.get(this.shape_536).wait(1));

	// Layer_4
	this.shape_537 = new cjs.Shape();
	this.shape_537.graphics.f("#72919D").s().p("EBGyABIQAegGAOgTIAUggQAPgXAQgTQAngPAuAEIAABugAwsBIQADgTACggQAGhFAIgKQAKgNA7AAQAXAAAFAbQACAKABAyQABAlAIATgA2wBIIAKgKQAMgFAVAEQAUAFAIgGQAEgDAGgTQAFgPANAAQAhgBAKAPQAFAKgCAYIAAABgEg5GABIIAPgDQApgLATAAQAjAAAUALIAGADgEg8VABIQAbgOATAAQALAAApALIAPADgEhJlABIIAAhuIAxACIAVATQAbAYAfAkQAUATAaAKg");
	this.shape_537.setTransform(471,75.85);

	this.timeline.addTween(cjs.Tween.get(this.shape_537).wait(1));

	// Layer_1
	this.instance = new lib.tarmacall();
	this.instance.setTransform(469.4,298.25,1,1,0,0,0,469.4,182.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,27.7,942,509.50000000000006), null);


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

	// Layer_2
	this.part1 = new lib.Symbol2();
	this.part1.name = "part1";
	this.part1.setTransform(1411,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.part1).wait(1));

	// MergedLayer_1
	this.part0 = new lib.Symbol2();
	this.part0.name = "part0";
	this.part0.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.part0).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,27.7,1882,509.50000000000006), null);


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

	// Layer_5
	this.instance = new lib.flatcar2();
	this.instance.setTransform(117.7,336.25,0.7742,0.7742,0,0,0,170.7,79);

	this.instance_1 = new lib.flatcar();
	this.instance_1.setTransform(133.6,460.2,0.8737,0.8737,0,0,0,170.6,79);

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
	this.instance_2 = new lib.Symbol2();
	this.instance_2.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.instance_3 = new lib.os_mn9();
	this.instance_3.setTransform(471,262.1,1,1,0,0,0,471,263.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.shape_2},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-15.4,-1.2,957.4,538.4000000000001), null);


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
	this.mls.setTransform(226.95,92.05);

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


(lib.head = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// outlines
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").p("Ag7h0QgPAIgNgIQgMgIgEgbQgDgTATgEABpAwQgLARgMAZQgMAbgHATIifAmIAHiwQALgOAKgSQAKgRAKgX");
	this.shape.setTransform(26.623,68.6951);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1).p("AEWiwQAAgJgCgJQAAgDgBgEAkIhMQgVAbAMAdQAMAbATAhQATAhAmgKQACgBACgBQAGgEAEgJQABgDABgEQAPApAaAiQAfAoAqAUQALAFAMAFQAnAOAtACQBBACAogdQAwghAbg6QAMgbAEgmQACgVgCgV");
	this.shape_1.setTransform(40.3315,54.8941);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(2).p("AhwBeQgBgFABgEQAHgvBYgYQBNgVBbAGQA8AEBLAaQASAGAOADQAYAEALgIQAHgGABgeQAAghgIgnQgXhqg+g3QhjhaioAUQhtALhVAvQhpA7gqBnQgnBeAoCUQAOA4AWAsQAUApANAHQANAIAPgGQAQgIgCgXQgOglgEgVQgJgoAhgQQABAAAAAAQAcgNAOAUQAcAqABAAQAJAJAUgGQAFgCAHgDQAdgOgBgSQAAgCgBgDAhwBeQAjgVA6gGQA6gHAcAJQAMAFAUAKQAQAHAPgBQADgBADAAQAOgDATgKQAagNAGgDQAagJAdgCQAfgBAYAJQAGACAEADQAXAQgFAtQgGAvgXAdQgIAKgLAGQgHAEgIACQgTAGgVgDQgPgCgLgHQgRgKgRgaQgWghgWABQgSABgHATQgFALgGAWQgMAagcALQgaALgcgDQgdgEgTgTQgTgcgKgOQgDgEgEgEQgDgOgOgaQgMgWgBgQg");
	this.shape_2.setTransform(36.0498,30.9589);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// glass
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(43,201,239,0.498)").s().p("AhuBhQgegDgTgUIgdgpIgHgJIAAAAIgfhMQAkgVA6gHQA7gHAcAKQAMAEAUALQAPAHAPgCIAGgBQAOgCATgKIAggQQAagKAdgBQAfgBAYAIQAiAMgGA3QgGAtgXAeQgMAPgWAHQgTAFgVgDQgPgCgLgHQgRgJgRgbQgWgfgWAAQgSAAgGATQgFALgGAXQgMAZgcALQgVAJgVAAIgMgBg");
	this.shape_3.setTransform(47.3897,45.6019);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// face
	this.instance = new lib.Symbol10();
	this.instance.setTransform(48.7,46.05,1,1,0,0,0,11.8,4.2);
	this.instance.alpha = 0.6016;

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").p("AghAlQAUAHANgCQAngEgKgcQgCgHgHgGQgBAAgMgKQgQgOABgO");
	this.shape_4.setTransform(52.2417,53.9485);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").p("ABLgZQgZANgqACQgqACglgMQAIAYAZAMQAVAKAZAAQA5gCAKgxg");
	this.shape_5.setTransform(50.4753,63.0802);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#700707").s().p("AgnAQQgZgMgJgYQAlAMArgCQApgCAagNQgKAxg5ACIgDAAQgYAAgTgKg");
	this.shape_6.setTransform(50.625,63.0512);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.instance}]}).wait(1));

	// hat
	this.hat = new lib.hat();
	this.hat.name = "hat";
	this.hat.setTransform(36.1,30.9,1,1,0,0,0,36.1,30.9);

	this.timeline.addTween(cjs.Tween.get(this.hat).wait(1));

	// hair
	this.hair = new lib.hair();
	this.hair.name = "hair";
	this.hair.setTransform(33.3,45.65,1,1,0,0,0,34.1,18);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// skin
	this.skin = new lib.skin();
	this.skin.name = "skin";
	this.skin.setTransform(40.6,58.35,1,1,0,0,0,27.7,27.7);

	this.timeline.addTween(cjs.Tween.get(this.skin).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.head, new cjs.Rectangle(-1,-1,77.9,88.4), null);


(lib.flames = function(mode,startPosition,loop,reversed) {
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
	this.flame1 = new lib.Flame1();
	this.flame1.name = "flame1";
	this.flame1.setTransform(26.15,33.45,0.7948,0.9067,97.6036,0,0,41.2,27.9);

	this.timeline.addTween(cjs.Tween.get(this.flame1).wait(1));

	// Layer_1
	this.flame0 = new lib.Flame1();
	this.flame0.name = "flame0";
	this.flame0.setTransform(35.7,14.7,0.7947,0.9066,103.3112,0,0,41.2,27.9);

	this.timeline.addTween(cjs.Tween.get(this.flame0).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flames, new cjs.Rectangle(0,0,62.4,45.8), null);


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


(lib.Character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {wait:0,run:25,win:43,lose:61};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_24 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_42 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_60 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_70 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(24).call(this.frame_24).wait(18).call(this.frame_42).wait(18).call(this.frame_60).wait(10).call(this.frame_70).wait(1));

	// number
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-253.05,-157.4);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(71));

	// wheel0
	this.wheel0 = new lib.Symbol8();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-193.8,-32.15);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(71));

	// wheel1
	this.wheel1 = new lib.Symbol9();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-10.55,-25.3);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(71));

	// waveHand
	this.waveHand = new lib.waveHand();
	this.waveHand.name = "waveHand";
	this.waveHand.setTransform(-138,-77,1,1,0,0,0,27.4,57.6);
	this.waveHand.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.waveHand).to({y:-79.4},4).to({y:-77},4).to({y:-79.4},4).to({y:-77},4).to({y:-79.4},4).to({y:-77},4).wait(1).to({y:-78.8},4).to({y:-75.85},4).to({y:-78.75},4).to({y:-77},5).to({visible:true},1).to({regX:27.3,rotation:-14.9992,x:-138.15,y:-79.2},4).to({regX:27.2,rotation:10.0971,x:-138.2,y:-76.75},4).to({regX:27.3,rotation:-14.9992,x:-138.15,y:-79.2},4).to({regX:27.4,rotation:0,x:-138,y:-77},5).to({visible:false},1).to({y:-72.95},9).wait(1));

	// rightArm
	this.rightHand = new lib.Symbol6();
	this.rightHand.name = "rightHand";
	this.rightHand.setTransform(-119.8,-70.05,1,1,0,0,0,25.6,14.8);

	this.timeline.addTween(cjs.Tween.get(this.rightHand).to({y:-72.45},4).to({y:-70.05},4).to({y:-72.45},4).to({y:-70.05},4).to({y:-72.45},4).to({y:-70.05},4).wait(1).to({regX:25.5,regY:14.7,rotation:5.2479,x:-122.5,y:-70.2},4).to({regX:25.6,regY:14.8,rotation:0,x:-119.8,y:-68.9},4).to({regY:14.7,rotation:9.6788,x:-122.8,y:-69.25},4).to({regY:14.8,rotation:0,x:-119.8,y:-70.05},5).to({visible:false},1).wait(17).to({visible:true},1).to({rotation:44.9994,x:-129.9,y:-55.8},9).wait(1));

	// car
	this.car = new lib.Symbol17();
	this.car.name = "car";
	this.car.setTransform(-112.05,-57.2,1,1,0,0,0,147.2,43.6);

	this.timeline.addTween(cjs.Tween.get(this.car).to({y:-59.6},4).to({y:-57.2},4).to({y:-59.6},4).to({y:-57.2},4).to({y:-59.6},4).to({y:-57.2},4).wait(1).to({y:-59},4).to({y:-56.05},4).to({y:-58.95},4).to({y:-57.2},5).wait(1).to({y:-59},4).to({y:-56.05},4).to({y:-58.95},4).to({y:-57.2},5).wait(1).to({y:-53.15},9).wait(1));

	// body
	this.body = new lib.Symbol11();
	this.body.name = "body";
	this.body.setTransform(-117.85,-95.45,1,1,0,0,0,43.4,65.2);

	this.timeline.addTween(cjs.Tween.get(this.body).to({y:-97.85},4).to({y:-95.45},4).to({y:-97.85},4).to({y:-95.45},4).to({y:-97.85},4).to({y:-95.45},4).wait(1).to({y:-97.25},4).to({y:-94.3},4).to({y:-97.2},4).to({y:-95.45},5).wait(1).to({y:-97.25},4).to({y:-94.3},4).to({y:-97.2},4).to({y:-95.45},5).wait(1).to({y:-91.4},9).wait(1));

	// head
	this.head = new lib.head();
	this.head.name = "head";
	this.head.setTransform(-135.15,-84.9,1,1,0,0,0,20.8,75.4);

	this.timeline.addTween(cjs.Tween.get(this.head).to({y:-87.3},4).to({y:-84.9},4).to({rotation:6.9958,y:-87.25},4).to({rotation:0,y:-84.9},4).to({y:-87.3},4).to({y:-84.9},4).wait(1).to({y:-86.7},4).to({rotation:7.9507,x:-136.95,y:-83.75},4).to({rotation:0,x:-135.15,y:-86.65},4).to({y:-84.9},5).wait(1).to({y:-86.7},4).to({regX:20.7,regY:75.3,rotation:-7.0487,x:-137,y:-83.85},4).to({regX:20.8,regY:75.4,rotation:0,x:-135.15,y:-86.65},4).to({y:-84.9},5).wait(1).to({rotation:44.9994,x:-140.55,y:-81.35},9).wait(1));

	// holdHand
	this.holdHand = new lib.Symbol6();
	this.holdHand.name = "holdHand";
	this.holdHand.setTransform(-119.8,-70.05,1,1,0,0,0,25.6,14.8);

	this.timeline.addTween(cjs.Tween.get(this.holdHand).to({y:-72.45},4).to({y:-70.05},4).to({y:-72.45},4).to({y:-70.05},4).to({y:-72.45},4).to({y:-70.05},4).wait(1).to({regY:14.7,rotation:-2.5135,x:-118,y:-72.45},4).to({regY:14.8,rotation:0,x:-119.8,y:-68.9},4).to({rotation:-4.9852,x:-117.2,y:-72.95},4).to({rotation:0,x:-119.8,y:-70.05},5).wait(1).to({regY:14.7,rotation:-2.5135,x:-118,y:-72.45},4).to({regY:14.8,rotation:0,x:-119.8,y:-68.9},4).to({rotation:-4.9852,x:-117.2,y:-72.95},4).to({rotation:0,x:-119.8,y:-70.05},5).wait(1).to({y:-66},9).wait(1));

	// flames
	this.flames = new lib.flames();
	this.flames.name = "flames";
	this.flames.setTransform(-274.6,-78.25,1,1,0,0,0,31.2,22.9);
	this.flames.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.flames).to({y:-80.65},4).to({y:-78.25},4).to({y:-80.65},4).to({y:-78.25},4).to({y:-80.65},4).to({y:-78.25},4).to({visible:true},1).to({y:-80.05},4).to({y:-77.1},4).to({y:-80},4).to({y:-78.25},5).wait(1).to({y:-80.05},4).to({y:-77.1},4).to({y:-80},4).to({y:-78.25},5).to({visible:false},1).to({y:-74.2},9).wait(1));

	// shadow
	this.shadow = new lib.shadow();
	this.shadow.name = "shadow";
	this.shadow.setTransform(-64.9,-2.15,1,1,0,0,0,162.4,25.8);
	this.shadow.cache(35,8,184,20);

	this.timeline.addTween(cjs.Tween.get(this.shadow).wait(71));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-305.7,-166.5,342.3,165.4);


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

	// bg
	this.bg = new lib.os_mn8();
	this.bg.name = "bg";
	this.bg.setTransform(471,268.1,1,1,0,0,0,471,268.1);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-15.4,-7,962.4,544.2), null);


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

	// cats
	this.character = new lib.Character();
	this.character.name = "character";
	this.character.setTransform(-215.7,96.8,1,1,0,0,0,-68.2,-90.2);

	this.timeline.addTween(cjs.Tween.get(this.character).wait(1));

	// lines
	this.base = new lib.base();
	this.base.name = "base";
	this.base.setTransform(-235.85,-115.65);

	this.winLine = new lib.os_startLine();
	this.winLine.name = "winLine";
	this.winLine.setTransform(983,338.4,1,1,0,0,0,0,183.7);

	this.trackStart = new lib.os_startLine();
	this.trackStart.name = "trackStart";
	this.trackStart.setTransform(221,154.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.trackStart},{t:this.winLine},{t:this.base}]}).wait(1));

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

	// sky
	this.sky = new lib.Symbol5();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6C685D").s().p("EhJlAfQMAAAg+fMCTLAAAMAAAA+fg");
	this.shape.setTransform(471,334.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.sky}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(17.8,149.4,1864.2,387.80000000000007);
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