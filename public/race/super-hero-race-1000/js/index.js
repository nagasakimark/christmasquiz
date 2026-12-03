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
	this.shape.setTransform(61.1975,13,1.2035,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAAADIAAA+IAAAFQgEBchfAAgAn8AmIAAgFIABAFgAn8AhIAAAAg");
	this.shape_1.setTransform(61.1975,13,1.2035,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-1.5,-1.5,125.4,29), null);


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



(lib.Symbol191 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#663300").s().p("AkQAiQCXizByAVQBwAWgwAlQgvAmgIALQATgPBWgzQBWg0BgAhQBgAhhdA5QhdA3gQgMQgRgMmAAZQhkBSgQAAQgQAABOhdg");
	this.shape.setTransform(53.3613,12.7208);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("AgSE2Qh/hMglhOQgkhOgVhiQgUhkAviaQAviaBfBJQBeBJAuAvQAEACBDgUQgSCQAmBGIBHCIQAjBCg2giIgMgHIgBgCQhDhDgdAVQgLAIgXAcIAAgBQgGAKgDALQgJAfAQAdQAPAdAfAJQAKADAKAAQANAXAMAqIASA9QAPAQgqAGIgGABQgtAAh1hGg");
	this.shape_1.setTransform(24.5612,83.6341);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#663300").s().p("AiUEOQhGgKhqg2Qh9hBgchAQgPgjAghKQAghLCKhOQCLhPDcgFQDdgGBoA3QBnA2gRBWQgIArgVA5Qg9gtgYgKQgwgWA2A4QA3A4gNAgQgEAKgLAGQgJAEgEgCIg4gYQg7gag4gVQg1gUg6AIIguAMQDABNAIACQgMAHgZAJQg0ARhTACQhVAChpgjIhegmQgHgIA1BmQAtBkglAAIgEgBg");
	this.shape_2.setTransform(56.5061,38.016);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol191, new cjs.Rectangle(0,0,104.8,121.6), null);


(lib.Symbol189 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#11202E").s().p("AmtIXIgJgFQArgIAegVQAngeACiXQAqCxg7AcQglAQgYAAQgQAAgLgGgAo2HRIghgIQAagGA1gYQAzgYAYgwQAXgwgOg0QgPg0gRgUQgOgQgCAAQAcACAbAbQAbAbAFAyQAFAygUA0QgUAzgwAWQgoASgiAAIgMgBgAkugNQAkhxBQgVQgqAig7B0QghBCgMAgQAMg5ASg5gAG0nRQhQgrhcggQCsAhA6AnQA5AmAaAwQAFAIARBhQgsh+h3g+g");
	this.shape.setTransform(79.85,77.4403);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AnoHMQiFg/gklBQgklADXivQDXivEHAHQEIAHDPCwQDPCvgRDEQgRDDghBxIABgfQAChNgRhEQgRhEg7hsQg7hthwgaQhwgaiIgWQh8CrhWBrQhVBsgaBmQgEATgDARQgWgJgNAKQgiAYgJAgQgJAfAPAdQAPAdAgAJQAWAGAWgEQAFA3hEBIIAUApQhphCiFg/g");
	this.shape_1.setTransform(79.8563,58.8866);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AlHGuQjLgnAIiKIgrgUQiAg8gNg4QgEgRAHgOIAHgKQABACAOAMQAUAQAXAKQBJAeBJgvQBJgwgOi+QgFg9gNhBQgLg3gDABIFph2QhGB+gFB6QgbAWgIAcQgJAfAQAdQAPAdAfAJQALAmATAlQAUBGDdA9QBNAnhNB0Qi6B2imAAQgrAAgqgIgAF8EwQhNgQgKgBQgJgBADg7QACg8ANAAIDQhUQgBACAmApQAlAqBOhMQBPhNg1CPQg2CPhYAJQghAEgfAAQg1AAgxgKgAnRk/IAAAAIAAAAg");
	this.shape_2.setTransform(70.8985,104.9795);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol189, new cjs.Rectangle(0,0,146.2,148.8), null);


(lib.Symbol187 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF3300").s().p("AhgKqQgHgGgBgHQAAAAAAAAQgBAAAAAAQAAAAAAAAQgBABAAAAIgFABQgZADgUgUIAAAAQgGgBgEgCQgKAFgIgBQgYAFgTgVQgLgJgDgMQgHgCgEgDQgJAGgKACQgaACgRgUQgVgQgEgfQgDgBgCgCIgBAAQgXADgUgQQgWgVgGgZIAAAAIgCgCIgCAAQgYAEgVgOQgYgOgIgaQgGgFABgGQgTgHgRgKQgugbgOgxQgFgTABgQQgGgDgDgEQgmgegGgxIgCgMIgIgUQgbgegEgxQgFgzAZgrQgBgCAEgDQgNgWAAgeQgDgzAfguQAQgVATgQIAAgEQgBgeASgeQANgQASgJIgBgIQgCg1AegtQAbgiAkgOQACgTALgQQASgXAagGIAVACQAGgZAOgXQAfgmAtgHQAdgEAYAMQAGgFAEgJQAfgoAugEQAmgGAhAYQAGgSAMgMQAegnAtgGQArgGAjAgIAOAQQAZgWAhgGQAugGAfAeIAIAHQAXgSAdgFQAsgHAjAeIAQATQADgCAGgBQAqgHAjAdQAPAPAJARQAbACAZAXQAdAaAIAqQAVAAARAPQAVATAEAeQgBAWgFATQAMABALALQAUASAEAfQACAfgRAXQgEAEgCAEIABABQAOAQAEAaQAAAWgHATIABAIIAEADQATASAFAeQAAAfgPAZQgEADgBAGIAEAEQARBFhAgTQgIgHgBgNQgBgHACgIQgTABgOgOQgVgUgCgfQgDgNAEgNQgBAAAAAAQAAAAgBAAQAAAAAAAAQAAABAAAAQgJABgHgLQgEgFgBgGQgLgEgIgHQgOgKgCgRQgYAFgUgTQgMgJgDgLQgIAEgJABQgKABgHgBQgEASgLASQgRAYgZADQgYADgSgNIgKAQQgQAYgbACQgbAFgUgSQgIgGgDgHQgFAAgEADQAAAZgPAVQgQAZgaADQgcADgUgSQgHgDgDgEQgBAAAAAAQgBABAAAAQgBAAAAAAQAAAAgBABQgHALgGANQgdAogqAIQAAAAgBAAQAAAAAAAAQAAAAAAAAQgBAAAAAAQgBAngWAjQgKAQgMAJQgBACABADQAEAfgSAZQgSAZgYAGIgNABIAHAXQATABASANQAVATAEAfQADAcgOAYQg2gxgZASQgiAYgJAgQgJAgAQAdQAPAcAfAJQAdAJAcgKIAEgCQASgIAIgpQALAQADAYQAEAfgSAZQgLARgPAIQADAAABADQAUAVAGAfQgBAegOAaQgEAJgHAEIACAKQABAKgGAIQgFAJgJACIgEAAQgIAAgEgEg");
	this.shape.setTransform(69.4,71.2,1,1,0,0,0,-0.4,2.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DB2C00").s().p("AA8CPQgHgCgGgDQgOgIgJgPIgBgCIgFADIgCABQgUAMgXgHQgIgCgGgEIgCgCQgLAJgQAAQgTABgOgNQgPgOgBgTQgBgFABgEIgJABQgTABgPgOQgOgNgCgSIAAgCQgBgQAJgNQgKgLgDgPIAAgBQgYgEgNgVQgIgOgBgPIAIgBQAlgGAhAYQAGgSAMgMQAegnAugGQAsgGAhAgIAPAQQAYgWAigGQAtgGAgAeIAIAHQAWgRAagGIABAEQAGAXgJASIgBACIgBABQgHAMgKAIIADAGQAEAGACAHQAEAPgEARQgHAWgSAMIgCAAIgBAAIABAFQAEAMgCAMIgCAIQgGAXgTALIgCABQgOAIgQgBQgIASgQALIgCAAQgMAHgNAAQgJAAgKgDg");
	this.shape_1.setTransform(74.858,7.4941);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF3300").s().p("AjbBgIgIABQAAgIABgIIABgDIAAgDQgBgYARgTIAEgFIgEgFIgDgFQgFgIgDgJIgBgNIABgOQABgIADgGQAIgOANgLQATgNAXAEIACABIAAAAIACgEQAGgOAPgLQAUgNAWAEIACABQARADALALQARgIATACIADABQAUAFAMASIAJgHIAQgGQAYgGAXANQAUAMAHAYIACALQAIgIAMgEIAGgCQAKgCAKABIAMACIANAGIAMAIQALAMAFAQQAGAWgJAUIgCABIAAAAIACAEQAKAIAFALIABAFQgbAFgVARIgIgHQgggegtAGQgiAGgYAWIgPgQQghgggsAGQguAGgeAnQgMAMgGASQghgYglAGg");
	this.shape_2.setTransform(74.694,-10.9371);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#DB2C00").s().p("AhjDLIADgGQAAgCADgDQgMgXgBgeQgDgzAfguQAQgVATgQIABgEQgBgdASgeQANgQARgJIgBgIQgCg1AegtIANgPQAIADAHAGIACABQASAQAAAZQABAHgCAGQgDARgLANIgCACIAFADIABACQATAQABAYQAAAIgCAHIgBADQANAHAFAPQAHASgIARQgIASgSAIQgEACgEAAIAEAIQAHASgIASQgIASgRAIIgBAAQgPAHgQgFQgHAOgNAHIAAABQADAYgPATQgQASgYAEIgDABIgDABQgKAEgLAAQgIAAgHgCg");
	this.shape_3.setTransform(3.4807,51.262);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF3300").s().p("AgnDwQgQgCgOgJQgTgOgEgWIAAgDIAAAAIgEgBQgPgBgPgKQgTgPgEgWIAAgCQgCgRAHgOQgOgOgDgSIgBgDQgCgWANgRIgJgHQgGgFgFgIQgOgTAFgaQAFgXAUgOIAJgGQgKgFgHgKIgEgFQgFgIgDgKQgBgGAAgHIABgOIAEgOQAHgOAOgKQAUgNAVACIACACIAAAAIADgEQAFgMAJgIIAGgFQATgNAVACIACABIACABQANACALAIIAEgGIAKgJQANgJARgCQAYgBARANIABACIAAAAIAEgCQAKgHANgDIAHAAQAYgCARAOIACACQAMALAFAPQAKABAIAEIgNAOQgeAuACA0IABAJQgSAIgNARQgSAdABAdIAAAFQgTAQgQAVQgfAuADAzQAAAdANAYQgEACABACIgDAGIgKgDIgGgDIgDAGIgFAEQgFAIgJAGIgLAGIgNADIgJABIgGgBg");
	this.shape_4.setTransform(-10.2812,50.2125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol187, new cjs.Rectangle(-28.5,-22.3,168.1,159.5), null);


(lib.Symbol176 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF4504").s().p("AgMCgQgZgGgcgOQhRgngMhZQgKhUgEhbIAIAXQAPAoAuAaQA1AeAogVQAogVAtgBQAsgBAkA6QATAegBAhQgCAbgRAbQgjA8gvAJQgVAIgZAAQgTAAgTgEg");
	this.shape.setTransform(84.1304,29.6495);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF4504").s().p("AiWEQQgNgWgBgNIgCgSIAJANQASAZAsAIQArAIAbgxQAagxgYhWQgZhWgeg/QgehAArhbQArhbBbgGQBBgEAhAwQhNghg9BxQhGCAA9CPQA8CQhAA2IgIAHQgqgigWAPQgbAUgLAYQgsgUgMgVg");
	this.shape_1.setTransform(57.675,50.7309);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("Ah+B5QhXhPhVhaIAeASQA0AdBLgKQBXgLAdg1QAbg1AyglQAygkBbAgQAyARAaAiQAWAdAGAqQALBZgtAtQgeAuhBAZQgiAOgrAIQgcAFgaAAQhcAAhHhAg");
	this.shape_2.setTransform(94.942,19.4045);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF4504").s().p("AjuFKQg9gjgBhYIgBgSQAFAzArAhQArAhAVgcQAVgdACgNQADgNgJgNQgngqgPg9QgPg+ANhRQAOhSBHhaQBHhaCDgjQCEgiBvBAQlhA+AhEFQAfEGhfApQg0AXgpAAQgkAAgbgQg");
	this.shape_3.setTransform(38.875,50.0245);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF4504").s().p("AE5ELQCyiBm8hvQm8hugZAXQgaAXAVhPQAUhPBmgxQBmgxCAApQB/AoClBTQClBSAhBdQAhBegQBLQgNA5g/AAQgTAAgYgFg");
	this.shape_4.setTransform(97.9682,27.1912);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF6600").s().p("AhXHtQBJBKAngXQBCgmgbg2QgXgshnhBQhphAhEi8QhEi6A+jaQA+jaCIhAQCCg+ByApQA4AIANAmQAMAmhGAuQhGAugHAVQgJgMgjBRQgkBRAsCXQAtCWgtAJQgmAHACAZQgRgGgMAIQgiAYgIAgQgJAgAQAdQAOAcAfAJQAdAJAcgKIAEgCQAPgGAHgcQBoCdAIB0QAIB6ibArQgVADgTAAQh/AAgMiMg");
	this.shape_5.setTransform(48.5844,70.0245);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF4504").s().p("AgOGnQhzgfgwg1Qgxg0AAg1QgBg1AggbQATgRAsARQhCBDAtApQAwAsArhAQArhAgChGQgMhcgFhaQgFhcAehPQAdhQBPg5QAogdAjgTQgGBSARCQIgFADQgiAYgJAgQgJAfAPAdQAPAdAgAJQAJACAIABIAEAXQA0E4hQBRQg6A7hMAAQgdAAgegIg");
	this.shape_6.setTransform(34.4369,97.7172);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF6600").s().p("Ah/DlQhcg2ANhgQANhfBOgWIAJgCQgFAEAAAFQgBAXAJAfQALAmAmAMQAnALArgYQAmgVADiJQAAgugDgvQgDgpgCgBQgHgGBmgLIA1gFQgLAvADDCQADC/h4A1Qg8AagzAAQg2AAgugbg");
	this.shape_7.setTransform(20.8386,90.0876);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol176, new cjs.Rectangle(0,0,141.7,140.9), null);


(lib.Symbol174 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AlOKRQAKgcgLgcQgLgch5jaQh6jaAvlAQAqkcEEhXQBZhECBglQElgpCMCUQCMCVAFC4Qg0gghhgJIhviwIBUCvQg3gBhDAaIhyinIBKC4QglAQgpAZIiUiWIB4CnIgGAEQg8AmgrAtIh9iaIBeC/Qg1BDgQBQQhEgggqhUQA6B/AKBIQgtgjgVAPQgiAYgJAgQgJAgAPAdQAPAcAgAJQAcAJAdgKIAEgCQAFgCAEgFQAJAmAPArQAjBmB5AcQhzBMiPApQhUAYgfAAQgVAAAFgMg");
	this.shape.setTransform(55.5945,66.8743);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol174, new cjs.Rectangle(0,0,111.2,133.8), null);


(lib.Symbol144 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#241E1E").s().p("AgBBMQggAAgXgXQgMgLgFgMQAKACAMABQAhAAAVgXQAWgWgBggQgBgRgFgOQASAFAOAPQAXAWABAgQACAggXAWQgWAXgfAAIgBAAg");
	this.shape.setTransform(56.2531,18.9901,0.8,0.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#241E1E").s().p("AgTBFQgegJgRgcQgIgOgCgNQAJAFALAEQAgAJAagRQAcgPAHgfQAEgQgBgQQAQAKAKASQAQAcgIAeQgHAggcAQQgRALgUAAQgJAAgMgEg");
	this.shape_1.setTransform(45.3201,30.2035,1,1,-15.4749);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#241E1E").s().p("Ag2AjQgWgYAAgfQAAgQAFgNQAFAKAIAIQAXAYAgAAQAfAAAWgYQAMgMAGgOQAJARAAAUQAAAfgXAYQgWAXggAAQgfAAgXgXg");
	this.shape_2.setTransform(31.4325,41.3315,1,1,-30.2467);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#241E1E").s().p("Ag2AjQgWgYAAgfQAAgPAFgOQAFAKAIAIQAXAYAgAAQAfAAAWgYQAMgMAGgOQAJARAAAUQAAAfgXAYQgWAXggAAQgfAAgXgXg");
	this.shape_3.setTransform(15.075,46.2625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#241E1E").s().p("AiYDOQADhWDrj6IABgBQAggjAPg/IAIg7QAvA7h7C+Qg9BfhGBTQgkAtgeA6IgXAvQgBgCADhRg");
	this.shape_4.setTransform(28.9272,61.075);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#241E1E").s().p("ADgCwQgrgwg0gmQhCgvh4g9Qhqg4gvg+QgOgTgJgTIgGgMQAPATB8BCQCmBZAdASQA6AlA7BaQAWAhAFAPQACAGgDAAQgDAAgLgLg");
	this.shape_5.setTransform(90.9385,46.1962);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 1
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#241E1E").s().p("AicFQQAFgeAAgQQACgrBAhvQBUiKAohIQAzhbAhhlIAWhWQAjBKg9CPQgnBeiEDfQhhCmgFAFIgBAAQgDAAACgRg");
	this.shape_6.setTransform(42.5683,72.07);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#241E1E").s().p("AgQBMQgQghgBgsQABguAQggQAHgNAIgIQAJAJAIAQQARAhABAsQgBAtgRAgQgGANgIAJQgJgJgJgQg");
	this.shape_7.setTransform(12.6,31.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#241E1E").s().p("AgQBLQgQggAAgsQAAgtAQghQAHgNAHgHQAKAIAIAQQARAgABAtQgBAugRAgQgGAMgIAJQgJgJgJgRg");
	this.shape_8.setTransform(28.3,25.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#241E1E").s().p("AgQBMQgQghgBgsQABguAQggQAHgNAIgIQAJAJAJAQQAQAhABAsQgBAugQAgQgHANgIAHQgJgHgJgRg");
	this.shape_9.setTransform(41.1,15.6);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AkKJnQgygHg+grQhEgvgohAQgvhLgZhVQgZhVAKhJQAJhKAQhTQAKg3AahAQgtgXgZgrQgthPAwhmQAyhnByhCQBzhCBxAJQByAJAtBPQAMAUAGAWQCggNDdCdQBVA8A2A7IAIAJQBOBZAGBUQAKCOggAsQgogojXiEQikhlgqgdQgHAlg5CSQhAClg7BJQhFBXghBJQgJAWgIAWQgSgGgMAIQgiAYgJAgQgJAgAQAdQAHAOAMAJQgIACgKAAIgOAAg");
	this.shape_10.setTransform(60.4665,61.5416);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AkeDcQhuh+CAhjQgXBlApAWQBEAiAegzQAZgsALhjQAKhkBYhdQBWhcEOA9Qi9AZguDpQguDnhwA0QgkARgmAAQhMAAhRhIg");
	this.shape_11.setTransform(-8.4796,38.9883);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#241E1E").s().p("Aj5D7QhvgXgkhxQgkhxAShFQARhEAtgeQAsgdAnAMQAaAIAJAuQhcgUgLA8QgLBABNACQBOABA6gnQBGg8BJg1QBLg2BTgTQBTgRBbAjQAtASAkAUQhyA+jSC9QjTDAhwAAQgMAAgLgCg");
	this.shape_12.setTransform(-16.7639,32.3984);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AjfCeQhthIgFhqQgDhrBXgoQBYgqA8A2IAHAGQgGgCgEADQgUALgWAaQgbAeALAmQAMAnAsAXQAnAUB0hHQAmgZA1gLQApgKCPBRQAkAcgmgOQhvgBihBrQheBAhOAAQg0AAgtgdg");
	this.shape_13.setTransform(-14.4494,9.0957);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol144, new cjs.Rectangle(-58.9,-9.5,179.9,132.6), null);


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
	this.shape.graphics.f("#F5BA6E").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape.setTransform(25.4378,45.4737);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol103, new cjs.Rectangle(0,0,50.9,91), null);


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
	this.shape.graphics.f("#F5BA6E").s().p("Aj4GcQgdgRgSgdQgxhPB/idICjjJICjjLIgFgTQgCgHADgGQACgHAAgEIgBgMQgDgwAJgHQAIgGAIAEIAGAxIABgBQAOgKASgDIAAgBIAAABIAKAAIAihIQAJgBAFAIQAHAKgSAsIgEAKQAFABAFADIABAAIAAgDIAmgvQAJAAAEAKQAEALgaAnIgHAKIgFAGIACACIBAgbQAHAFgBAKQgCALgrAVIgLAFIgGADIAAAFIAAAAIA7gGQAGAHgFAJQgFAKgvAHQgFABgLAPQgKAOgNAFIgcAMQhLCghYB+Qi4FUgtAKIgIABQgPAAgWgMg");
	this.shape.setTransform(30.9961,42.3798);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol101, new cjs.Rectangle(0,0,62,84.8), null);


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
	this.shape.graphics.f("#000000").s().p("AhYhFQgyi7gchVQArAqBJCUQDIFJAPgBQAOgCg5BOQg5BPgvAKQABAAhrmbg");
	this.shape.setTransform(16.739,34.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol100, new cjs.Rectangle(0,0,33.5,68.4), null);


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
	this.shape.graphics.f("#56350D").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCNgOBHQgfhphkh4QhAAzhQgkIAHAtIg/gcIgJBOIg3gnQgxBHhdAOIAOg5QgZAjg8AkQg9AlgigOQgjgPgLANQgIAJgCAZQgCARAWBvQAKA3AMA0IgEAKQgQAGgJAYQg/g+gbAUQgiAYgJAgQgJAgAPAdQAPAcAgAJQAeAJAfgMQAGgDAFgHIABAMQAHBwgtAAQgGAAgGgCg");
	this.shape.setTransform(62.55,60.85,1,1,0,0,0,1.8,3.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol99, new cjs.Rectangle(0,0,121.6,114.4), null);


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
	this.shape.graphics.rf(["rgba(157,201,204,0.318)","rgba(75,126,218,0.208)"],[0,1],6.5,65.7,0,6.5,65.7,473.7).s().p("AAVWrIAAAAIgBgBIABgCMAeSgtTIJdAAMgnvAtTMAzrgtTIQNAAMhD4AtWMBKRgknIAALbMhKQAZMMBKQgOxIAAJ7MhKOAE3gAASWrMhD5gtWIQLAAMAzvAtWgAANWrMhKzgZYIAArgMBK3Ak4gEhKmARyIAAp+MBKxAO3gEgnegWrIJeAAMAeTAtVgAAUWoMAC9gtTIGDAAMgJAAtUgAPt2rIG+AAMgWWAtTgAASWlMgI/gtQIGDAAMAC9AtSgA2C2rIG8AAMAPUAtJg");
	this.shape.setTransform(477.45,145.175);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#6FB2B5","#403184"],[0,1],14.1,185.1,0,14.1,185.1,753.5).s().p("EhJlAUFMAAAgoJMCTLAAAMAAAAoJg");
	this.shape_1.setTransform(478.45,132.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol98, new cjs.Rectangle(0,0,954.9,290.4), null);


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
	this.shape.graphics.f("#2B6FBA").s().p("AgiCzQgWiFi8gKQgeAEgGALQgNgvASi3IIwAAQACAkgBAXQgGB0gPAFQiXA3hDB8g");
	this.shape.setTransform(28.6146,79.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#49C9D6").s().p("AkYEzIABgDIAMhwIAFguIABgHQAvgaAogxQBThoAAiUQAAg2gKgvQBjgfBmAXQgMAzAAA6QAACUBTBoQAqA0AzAbIAAABIAGA1QAIA/ACAsIAAADg");
	this.shape_1.setTransform(29.05,30.7556);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("ACqCNQhThoAAiUQAAg5AMgzIAIABQAbAGAaAKIAaAKIBDFTIAEAZIADAYIADAYQgzgagqg1gAkDDEIAEgdIAGgrQARiAAYihIAagPQAYgMAYgJQAQgGAQgFQAKAwAAA1QAACUhTBoQgoAygvAaIADgVg");
	this.shape_2.setTransform(29.15,23.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol97, new cjs.Rectangle(0,0,57.3,97.6), null);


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
	this.shape.graphics.f("#2B6FBA").s().p("AgkCyQiOgJhNhYQgmhjAQiiIIwAAQACBZgQBIQgQBHhoA9QhoA9guAHg");
	this.shape.setTransform(28.8419,79.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F7B135").s().p("AkYEzIANhzIAFguIAIg4IAGgsQARh/AYiiIAagOQAYgNAYgJQB3gtB6AdQAbAGAaAKIAaAKIBDFSIAEAaIAGAxIAGA1QAIBCACAsg");
	this.shape_1.setTransform(29.05,30.7606);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol96, new cjs.Rectangle(0.6,0,56.5,97.7), null);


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
	this.shape.graphics.f("#D31F3A").s().p("Aj/GGQglhhAOibIgBAAIABgHIAAgDQATjEA2liQC/hxDLBXIBDFTQAVCaAFBTIABAKIAAAAQABBSgPBFQgQBIhoA9QhoA9gfAAIgyAEQiOgJhNhYg");
	this.shape.setTransform(28.8572,48.6997);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol95, new cjs.Rectangle(0.6,0,56.6,97.4), null);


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
	this.shape.graphics.f("#241E1E").s().p("Aj+GGQgehNADhyIgCAAIACgfIADgeIAAgBIAAgFIABgDIgCAAIAHg1IADggIABgFIAKhMIALhZQATiRAXiXIAYgNQAkgTAlgMQBlghBoAVQAhAHAjANIAYAJIBDFUIAFAnIAMBuIABAJIAFA8IACATIgEhGIAFAzIABATIAAAKIABAIIAAALIAAAeIgBAMIgBAAQgEAwgJAqQgPBIgzAsQgzAsiIAaIg0AMQiOgJhMhYg");
	this.shape.setTransform(28.825,48.7009);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol94, new cjs.Rectangle(0.4,0,56.9,97.4), null);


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
	this.shape.graphics.f("#CC0000").s().p("Aj/GGQgehPADh3IgBAAIACgYIACgeIAAgBIABgFIAAgDIgBAAIAGg1IAEggIAAgFIAKhMIAMhZQATiRAXiXIAYgNQAkgTAkgMQBmghBnAVQAiAHAiANIAZAJIBDFUIAFAnIAMBuIAAAJIAGA8IABATIgEhGIAFAzIABATIABAKIAAAIIABALIgBAeIAAAFIgCAAQgCA0gKAtQgQBIhJA0QhJA0hfARIgwAFQiOgJhNhYg");
	this.shape.setTransform(28.8625,48.7009);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol93, new cjs.Rectangle(0.5,0,56.8,97.4), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AEVAyIAAAAIgCAAIgGAAIgFAAIAAgDIAAgBIABhVIAHAAIAEAoIACATIABAUIgEhGIADAfIACATIABAdQAAAAAAAAQAAAAAAABQAAAAgBAAQAAAAgBAAIgCAAgAB1AyIgBhcIBkACIABBagAgiAyIABhfIBiACIADBdgAigAyIgZgBIABhgIBkABIgBBggAkYAwIABgIIgCAAIAHg0IAEggIAAgFIAlABIgCBgg");
	this.shape.setTransform(29,57.6479);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("ADKAyIgBhbIAyACIgBBVIgBAAIABAAIAAAEgAA2AyIgDhdIAyAAIABBdgAhkAyIAChgIAyABIgBBfgAj6AwIAChgIAyABIgCBgg");
	this.shape_1.setTransform(30.475,57.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2B6FBA").s().p("Aj+GMQgnhlAQiiIB7AAIBLAAIAyAAIBnAAIAwAAIBkAAIAwAAIAEAAIAJAHQABBFgKA7IgFAaQgQBJhAAuQhBAvhgAXQgPADgxAGQiOgJhMhXgAEZCFIACAAIAAABIgCgBgAEPArIgygBIhkgCIgyAAIhjgCIgygBIhkgCIgygBIgkAAIAKhNIDmieQgGgIgDgKIglAMIitBMQATiRAXiYIAYgNICXC1IAGgIQAJgJALgEIhoi/QBlghBoAWIg7DRIAGAGIAGAHIBzjLIAYAKIAzEAIi2gZQgBAHgEAHIDKBZIABAFIAFAoIAMBtIABAJgAARi1IgZDZIBMAAIgijdQgIAEgJAAg");
	this.shape_2.setTransform(28.4441,49.2509);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#2663A6").s().p("AAPAqQAJAAAIgEIAiDeIhMAAgAj1BcICthMIAlgMQADAKAGAIIjmCeIALhYgAA3AOQAEgHABgHIC2AZIAPBOgAizjZQAkgTAlgMIBoC/QgLAEgJAJIgGAIgAAugsIgGgGIA7jRQAhAHAjAMIhzDLIgGgHg");
	this.shape_3.setTransform(28.625,26.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol92, new cjs.Rectangle(0.2,0,57,98.5), null);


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
	this.shape.graphics.f("#CC0000").s().p("Aj/GGQgihYAIiHIgBAAIADgdIAAgFIABgEIgCAAIAHg1QAcjvAnkDQDAhxDKBXIBDFTQANBcAMCRIgEhGQAEAoACAeIAAAKIABAdIgBAAQgBBBgNA5QgPBIhPAxQhOAyhJATIg8AIQiOgJhMhYg");
	this.shape.setTransform(28.9025,48.6997);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol91, new cjs.Rectangle(0.6,0,56.699999999999996,97.4), null);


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
	this.shape.graphics.f("#6633CC").s().p("Aj/BTQgmhjAQiiIAAgBIIuAAIACAAQACBZgQBIQgQBIhIAxQhJAwhPASIhBAKQiOgJhNhXg");
	this.shape.setTransform(28.8443,79.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00BB2E").s().p("AkXE0IAGg1QAdjwAnkCQC/hxDLBXIBDFSQANBcALCSIouAAIAAABg");
	this.shape_1.setTransform(28.875,30.7997);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol90, new cjs.Rectangle(0.6,0,56.5,97.4), null);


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
	this.shape.graphics.f("#FEB93A").s().p("AkSgnIAHg4QC4A0B3BYQBzh0BzgwQAFAQAEAkQhwAwhwCLQiNhvi4gwg");
	this.shape.setTransform(28.925,60.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F52F30").s().p("AgiDZQgWiEi8gLQgeAFgGAKQgOgzAXjkQC4AwCNBwQBwiMBwgwQAKBegCArQgGBygPAGQiXA4hDB8g");
	this.shape_1.setTransform(28.6121,75.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#058FE8").s().p("AkKC4QAViyAokKQDAhxDKBXIBDFSQAGArAFBBQhzAwhzB1Qh3hZi4g0g");
	this.shape_2.setTransform(28.825,32.4997);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol89, new cjs.Rectangle(0,0,57.3,97.6), null);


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
	this.shape.graphics.f("#51AD84").s().p("AkYEFIAGhFIEMhJQgtigiuiFIASh7QC/hxDLBXIAXB2QiOCfgLCmIDaBJQAGA9AAAmIkJBGg");
	this.shape.setTransform(29.1,36.1747);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Aj/BTQgmhjAQijIIwAAQACBZgQBIQgQBIg/AvQhAAvhUAYIhOAHQiOgJhNhXg");
	this.shape_1.setTransform(28.8419,79.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AA5B+QALilCOifIArDcQAPBqAHBHgAjiinQCuCFAuCgIkMBIQAQiUAgjZg");
	this.shape_2.setTransform(29.125,35.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol88, new cjs.Rectangle(0.6,0,56.699999999999996,97.4), null);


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
	this.shape.graphics.f("#2B6FBA").s().p("AgkDbQiOgKhNhXQgmhjAajgIAAgEIAWADIIIgRQAJCogPBHQgQBJg5A0Qg5A1heAWg");
	this.shape.setTransform(28.8673,75.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F52F30").s().p("AkREUQAVi7AtksQDAhxDKBWIBDFTQANBbAHBCIgBAAIoHASIgWgDIgBADg");
	this.shape_1.setTransform(29.025,27.6497);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol87, new cjs.Rectangle(1.1,0,55.6,97.6), null);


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
	this.shape.graphics.f("#464980").s().p("ABEDhIgBgGQggjeCqjmIA0EJQAQB0AABWgAkQDhIABgJQASimAmkAQChB+ATEvIABACIAAABIjuACIAAgDg");
	this.shape.setTransform(28.7258,34.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F52F30").s().p("AgjHmQiOgJhMhXQgnhlATjYIADAAIgBAJIgBADIDugCIAAgBIAAgCQgUkvihh+IALhKQDAhxDKBXIAPBJQiqDmAgDeIABAGIDNAJIAEgGQAICHgPBEQgPBIg+A0Qg+AzhVAZg");
	this.shape_1.setTransform(28.7209,48.7747);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol86, new cjs.Rectangle(0.7,0,56,97.6), null);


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
	this.shape.graphics.f("#F9B236").s().p("AEZAoIoxAAIAAAAIAIhPIABAAIIhAAIABAAQAFAuABAhg");
	this.shape.setTransform(29.025,58.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D31F3A").s().p("Aj/BQQglhiAOieIIxAAQABBVgPBGQgQBIhBA0QhBA1hgATIg/ABQiOgJhNhXg");
	this.shape_1.setTransform(28.8382,79.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2B6FBA").s().p("AkQEPQAUi6AskiQDAhxDKBWIBDFTQANBfAHBFg");
	this.shape_2.setTransform(29.125,27.0497);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol85, new cjs.Rectangle(0.6,0,56.6,97.4), null);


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
	this.shape.graphics.f("#000000").s().p("Aj/BTQgmhjAQijIIwAAQACBZgQBIQgQBIg1AmQg2Amh3AkIg/ANQiOgJhNhXg");
	this.shape.setTransform(28.8419,79.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#241E1E").s().p("AkYEzQAUjEA1lhQC/hxDLBWIBDFTQAWCbAEBSg");
	this.shape_1.setTransform(29.05,30.7497);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol84, new cjs.Rectangle(0.6,0,56.5,97.4), null);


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
	this.shape.graphics.f("#F29025").s().p("Ag2EhQgQgGgOgOQgbgbgBglIACgBIgCgDIAAAEQgLACgMAAQgVAAgSgIQgQgGgOgOQgcgdAAgnQAAgWAJgSQAGgQANgMIAFgFQgYgLgUgUQgognAAg5QAAg4AogpQAogoA5AAIABAAIABAAIADgGQAGgIAIgJIAFgEQATgSAZgEQAJgCAKAAQAKAAAKACQAggVAoAAQA5AAAoAoQApAoAAA5QAAAMgCAMQAJgCAKAAQAfAAAYASIANAKQAbAbABAmIAAAEQAAAXgKATIgGAKQAEAMAAANIAAAEQAAAYgKAUQgHANgLALIgNAKQgLAJgNAEQAHARABATIAAADQAAAYgKAUQgHAMgLAMIgNALQgPAKgRAFQgLACgMAAQgVAAgSgHIgOgJQgGAKgIAIIgNAKQgYASgeAAQgVAAgSgIgAgnBvIAAgEIgBAAg");
	this.shape.setTransform(28.425,29.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol82, new cjs.Rectangle(0,0,56.9,59.4), null);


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
	this.shape.graphics.f("#F7B135").s().p("AAFAfIgGgGIgMgKQgJAOgGAAQgDAAgDgEIgDgCIADgGIACgEIALAFIAIgKIAKgNIAKgRIgDAAIgHABIgIABQgJADgJAGIAHgLQAKgHAKgDQAJgEAIAAQAGAAAGADQAFACADAEQADAEAAAEQAAADgDAGQgDAFgKAFQgJAFgNABQAKAIAHAIIgGAOIgGgFgAgDADQALgCAPgOQgCgFgFgDQgHAHgMARg");
	this.shape.setTransform(44.525,4.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgeAfQgNgNAAgSQAAgRANgNQANgNARAAQASAAANANQANANAAARQAAASgNANQgNANgSAAQgRAAgNgNg");
	this.shape_1.setTransform(44.5,4.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F7B135").s().p("Ag/AUQgIAAgGgGQgGgGAAgIQAAgHAGgGQAGgGAIAAIB/AAQAIAAAGAGQAGAGAAAHQAAAIgGAGQgGAGgIAAg");
	this.shape_2.setTransform(29.225,17.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F7B135").s().p("Ag/AUQgIAAgGgGQgGgGAAgIQAAgHAGgGQAGgGAIAAIB/AAQAIAAAGAGQAGAGAAAHQAAAIgGAGQgGAGgIAAg");
	this.shape_3.setTransform(29.225,9.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F7B135").s().p("Ag/AUQgIAAgGgGQgGgGAAgIQAAgHAGgGQAGgGAIAAIB/AAQAIAAAGAGQAGAGAAAHQAAAIgGAGQgGAGgIAAg");
	this.shape_4.setTransform(29.225,9.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F7B135").s().p("Ag/AUQgIAAgGgGQgGgGAAgIQAAgHAGgGQAGgGAIAAIB/AAQAIAAAGAGQAGAGAAAHQAAAIgGAGQgGAGgIAAg");
	this.shape_5.setTransform(29.225,2.05);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F7B135").s().p("AgvhOIBbgCIAECfIhbACg");
	this.shape_6.setTransform(41.575,42.075);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F7B135").s().p("AgvBPIAEifIBbACIgECfg");
	this.shape_7.setTransform(16.625,42.075);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F7B135").s().p("AkiAhIAPhqQEZAzERgzIAMBvQiYAkiNAAQiWAAiKgpg");
	this.shape_8.setTransform(29.125,41.877);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol81, new cjs.Rectangle(0,0,58.3,50.2), null);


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
	this.shape.graphics.f("#3366FF").s().p("AgfAfQgNgMAAgTQAAgRANgOQAOgNARAAQASAAANANQAOAOAAARQAAATgOAMQgNAOgSAAQgRAAgOgOg");
	this.shape.setTransform(36.1,33.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3366FF").s().p("AgfAfQgNgMAAgTQAAgRANgOQAOgNARAAQATAAAMANQAOAOAAARQAAATgOAMQgMAOgTAAQgRAAgOgOg");
	this.shape_1.setTransform(22.35,33.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#3366FF").s().p("AgfAfQgNgNAAgSQAAgRANgOQAOgNARAAQASAAANANQAOAOAAARQAAASgOANQgNAOgSAAQgRAAgOgOg");
	this.shape_2.setTransform(36.1,19);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3366FF").s().p("AgfAfQgNgNAAgSQAAgRANgOQAOgNARAAQATAAAMANQAOAOAAARQAAASgOANQgMAOgTAAQgRAAgOgOg");
	this.shape_3.setTransform(22.35,19);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3366FF").s().p("AgfAgQgNgOAAgSQAAgRANgOQAOgNARAAQASAAANANQAOAOAAARQAAASgOAOQgNANgSAAQgRAAgOgNg");
	this.shape_4.setTransform(36.1,4.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#3366FF").s().p("AgfAgQgNgOAAgSQAAgRANgOQAOgNARAAQATAAAMANQAOAOAAARQAAASgOAOQgMANgTAAQgRAAgOgNg");
	this.shape_5.setTransform(22.35,4.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F7B135").s().p("AkiAhIAPhqQEZAzERgzIAMBvQiYAkiNAAQiWAAiKgpg");
	this.shape_6.setTransform(29.125,47.327);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol80, new cjs.Rectangle(0,0,58.3,54.8), null);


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
	this.shape.graphics.f("#FF9900").s().p("AhNgBIA2gQIhIhBICIA/IgkAaIBbBMg");
	this.shape.setTransform(29.7,13.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhKBKQgegfAAgrQAAgqAeggQAggeAqAAQArAAAfAeQAfAgAAAqQAAArgfAfQgfAfgrAAQgqAAgggfg");
	this.shape_1.setTransform(27.9,12.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AhYBZQglglAAg0QAAgzAlglQAkglA0AAQA0AAAkAlQAmAlAAAzQAAA0gmAlQgkAlg0AAQg0AAgkglgAhKhKQgeAgAAAqQAAArAeAfQAgAfAqAAQArAAAfgfQAfgfAAgrQAAgqgfggQgfgegrAAQgqAAggAeg");
	this.shape_2.setTransform(27.9,12.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BD0000").s().p("AAyC9QgSAAgMgNQgJgIgDgLQgDALgGAIQgMAMgRABIg8gBQgSAAgOgNQgPgNgDgTQgBgGAAgEQAFANALALQAPAMASABIA9AAQASAAAMgMQAEgHADgHQAAgGABgEIABAEIABgEIABAJQADAIAHAHQAMANASAAIA9ABQASgBAPgMQAKgLAFgNIgBAKQgDATgOANQgOANgRAAgAA0BDQgUAAgOgQQgKgLgDgOQgEAOgHALQgNAQgUAAIhDgBQgUAAgRgQQgSgRgEgZIgBgMQAFAQANAOQARARAVAAIBFAAQAVAAANgRQAGgJADgIQAAgHABgGQAAADABACIABgFIACAMQADAKAHAIQAPARAUABIBGAAQAUAAARgRQAMgNAGgRIgBAMQgEAZgQASQgQAQgUAAgAA3hcQgXAAgRgWQgLgOgEgTQgDATgJAOQgQAWgXAAIhOAAQgXgBgUgVQgVgYgGghIgBgSQAHAYAQASQAUAXAYAAIBQAAQAYAAAPgXQAIgMAEgNQgBgJACgIIABAHIAAgHIACARQAEANAIAMQARAXAYAAIBRABQAYgBAUgXQAPgSAGgYIgBASQgFAigTAYQgTAVgXAAg");
	this.shape_3.setTransform(27.425,25.325);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AkRgBIAAg1IB5AyIgUgnQCvBGCzhJIgTAqIBohOIAHBAIijBiIALg6QhwAphugmIALA5g");
	this.shape_4.setTransform(27.375,46.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol79, new cjs.Rectangle(0,0,54.8,54.8), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("Ag9A+QgZgaAAgkQAAgjAZgaQAagaAjAAQAkAAAZAaQAaAaAAAjQAAAkgaAaQgZAZgkAAQgjAAgagZg");
	this.shape.setTransform(20.6,8.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#BD0000").s().p("AAyC9QgSAAgMgNQgJgIgDgLQgDALgGAIQgMAMgRABIg8gBQgSAAgOgNQgPgNgDgTQgBgGAAgEQAFANALALQAPAMASABIA9AAQASAAAMgMQAEgHADgHQAAgGABgEIABAEIABgEIABAJQADAIAHAHQAMANASAAIA9ABQASgBAPgMQAKgLAFgNIgBAKQgDATgOANQgOANgRAAgAA0BDQgUAAgOgQQgKgLgDgOQgEAOgHALQgNAQgUAAIhDgBQgUAAgRgQQgSgRgEgZIgBgMQAFAQANAOQARARAVAAIBFAAQAVAAANgRIAJgRQAAgHABgGQAAADABACIABgFIACAMQADAKAHAIQAPARAUABIBGAAQAUAAARgRQAMgNAGgRIgBAMQgEAZgQASQgQAQgUAAgAA3hcQgXAAgRgWQgLgOgEgTQgDATgJAOQgQAWgXAAIhOAAQgXgBgUgVQgVgYgGghIgBgSQAHAYAQASQAUAXAYAAIBQAAQAYAAAPgXQAIgMAEgNQgBgJACgIIABAHIAAgHIACARQAEANAIAMQARAXAYAAIBRABQAYgBAUgXQAPgSAGgYIgBASQgFAigTAYQgTAVgXAAg");
	this.shape_1.setTransform(20.125,21.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol77, new cjs.Rectangle(0,0,40.3,40.5), null);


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
	this.shape.graphics.f("#009C27").s().p("AAyC9QgSAAgMgNQgJgIgDgLQgDALgGAIQgMAMgRABIg8gBQgSAAgOgNQgPgNgDgTQgBgGAAgEQAFANALALQAPAMASABIA9AAQASAAAMgMQAEgHADgHQAAgGABgEIABAEIABgEIABAJQADAIAHAHQAMANASAAIA9ABQASgBAPgMQAKgLAFgNIgBAKQgDATgOANQgOANgRAAgAA0BDQgUAAgOgQQgKgLgDgOQgEAOgHALQgNAQgUAAIhDgBQgUAAgRgQQgSgRgEgZIgBgMQAFAQANAOQARARAVAAIBFAAQAVAAANgRIAJgRQAAgHABgGQAAADABACIABgFIACAMQADAKAHAIQAPARAUABIBGAAQAUAAARgRQAMgNAGgRIgBAMQgEAZgQASQgQAQgUAAgAA3hcQgXAAgRgWQgLgOgEgTQgDATgJAOQgQAWgXAAIhOAAQgXgBgUgVQgVgYgGghIgBgSQAHAYAQASQAUAXAYAAIBQAAQAYAAAPgXQAIgMAEgNQgBgJACgIIABAHIAAgHIACARQAEANAIAMQARAXAYAAIBRABQAYgBAUgXQAPgSAGgYIgBASQgFAigTAYQgTAVgXAAg");
	this.shape.setTransform(20.125,18.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol76, new cjs.Rectangle(0,0,40.3,38), null);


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
	this.shape.graphics.f("#F52F30").s().p("AAAAkIggAMIADgjIgWgZIAigIIASgcIARAdIAiAJIgXAZIACAig");
	this.shape.setTransform(48.5,8.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FEB93A").s().p("AiOgTIAKg5IEHAKIAMA5IiSBWg");
	this.shape_1.setTransform(48.475,10.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F52F30").s().p("AixgcIALhPIFKAOIAOBQIi2B5gAiOgbICLBgICRhWIgLg4IkHgKg");
	this.shape_2.setTransform(48.5,10.825);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#C72627","#F52F30"],[0,1],-6.6,0,6.7,0).s().p("AgqCBQgJgCgPACIBjkVQAOAJAUAJIhHEXQgWgSgQgCg");
	this.shape_3.setTransform(23.375,57.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FEB93A").s().p("AinB6QgmgqgfghQgdgggWgNIAPg8QARAMATAVQAfAgAmArQAeAXAzgVQAmgQAsglIAEgEIAFBDIgJAIQgsAngmAPQgYALgUAAQgWAAgPgNgACtBVQgkgegRgLIgPgIIgGhKQAKAEALAHQARALAkAcQBDAzApguQAUgWAKgZIANAdIgDAIQgHAtghAlQgUAXgZAAQgcAAgjgbgAnuAWQgFgFgBgKIgBgHIAWgqQAWADAsgQQAygTAdgEIgcBOQgWAGgdALQgkANgVAAQgQAAgIgIgAF8gGIgehCIAUAMQAhATAjgNQAjgNAQhDQAXAtgRAmQgRAmgaAGQgNADgUAAQgRAAgWgCg");
	this.shape_4.setTransform(50.1903,77.9011);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F52F30").s().p("AisD3QglgrggghQgTgVgRgMIBIkXQA+AbCXATQggAFACABIAdAFIgKETIgGAEQgrAmgnAQQgYAKgUAAQgVAAgQgMgACoDRQgjgdgSgLQgLgHgJgEIgSjqQBMADAogYIBxEHQgKAZgUAXQgTAWgaAAQgcAAgjgbgAnkCaQAcg0BZi/QBajBAABHQAAAcAnAYIhkEVQgeAEgyATQgkANgVAAIgJAAgAFtCIIgUgMIh5kBQAIgSAAgXQABiHA+BSQA+BRA1BQQA0BPAWAxQgQBDgjANQgOAGgNAAQgVAAgUgMg");
	this.shape_5.setTransform(50.65,58.2171);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F2B037").s().p("AgHADQAigdAggHQAOgDASAHIAFBKQgUgKgRADQgdAHghAagAk/ACQgRgCgjAJIAdhOQAOgCAJACQARACAVASIgPA8QgNgHgKgCgAEugVQAIgRACgSQADgMAGgBQAFgCAPAIIAeBBIgOgBQgbgCgJACQgEACgCAEg");
	this.shape_6.setTransform(51.05,77.0179);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#C72627","#F52F30"],[0,1],-77.7,27,-81.9,1.4).s().p("AiihwQAmAGAfABIASDqQgRgGgOADQggAGgkAfgAAWh9QAWgOAKgWIB5EBQgQgIgEACQgHABgCAMQgDASgHARg");
	this.shape_7.setTransform(67.675,61.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol75, new cjs.Rectangle(0,0,100.4,91.4), null);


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
	this.shape.graphics.f("#428C6B").s().p("AAXAqIgEgEQgEgDgEgCIgLABIgKgBQgEACgFADIgDAEIgOAAQADgGAGgFIAFgEIgFgDQgLgJAAgOQAAgNALgKIAFgEIgFgDQgHgFgCgHIAOAAIADAFQAFAEAFACQAFgBAEAAQAFAAAFABQAFgCAEgEIAFgFIANAAQgDAHgGAFIgFADIAFAEQALAKAAANQAAAOgLAJIgFADIAFAEQAFAFAEAGgAAKAXQAFgCAEgEQAJgHAAgJQAAgJgJgHQgEgDgEgCIgLABIgKgBQgEACgFADQgHAHAAAJQAAAJAHAHQAFAEAFACQAFgBAEAAQAFAAAFABg");
	this.shape.setTransform(4.95,7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgiA3QgPgOAAgVIAAgoQAAgVAPgOQAOgPAUAAQAVAAAOAPQAOAOAAAVIAAAoQAAAVgOAOQgOAQgVAAQgUAAgOgQg");
	this.shape_1.setTransform(4.95,7.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol74, new cjs.Rectangle(0,0,9.9,14.1), null);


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
	this.shape.graphics.f("#FF9900").s().p("AiOgJIAMg5IEHgKIAKA5IiLBgg");
	this.shape.setTransform(17.875,10.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("AiygNIAQhQIFJgOIAMBPIiuCIgAiChJIgMA4ICSBWICLhgIgJg4g");
	this.shape_1.setTransform(17.85,10.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AgvAyQgUgVAAgdQAAgcAUgUQAUgVAbAAQAcAAAUAVQATAUAAAcQAAAdgTAVQgUAUgcAAQgbAAgUgUg");
	this.shape_2.setTransform(20.7,34.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol73, new cjs.Rectangle(0,0,35.7,41.3), null);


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
	this.shape.graphics.f("#000000").s().p("AALBjIACgFIACgGQAFgQACgSQADgVgBgZIgBgHIgBgIIAAgEIgBgBIgCgDIgCgDIgEgDIgDgCIABADIACAEIABABIAAABQgBAYgKAUIAAABIAAAAIgBAAIgBgBIAAgBIgBAAIAAAAIAAABIgBABIAAAAIgBAAIgBgBIgDgIQgDgIgBgKIgDgSIAAgBIABgBIACgEIABgDQgFADgDAEIgCACIgCACIgBABIAAACIAAAEIAAACIgBAWIAAAWQACAcAIAXIABADIACAEIgBgBQgLgVgFgaIgDgbIAAgaIAAgHIAAgGIABgBIABgBIAEgCIAFgDIAEgFIgBAAIAAAAIgDABQgGAAgEAFIgFAFIgEAEIgHAHIgIAFIgJAFQAAABABAAQAAAAAAABQAAAAAAAAQAAABAAAAIAAACIgBAKIABALIAEARIAGARIACAHIAEAIIgBgCQgQgZgGgfQgCgKgBgKIAAgEIABgBIABAAIABABIAAAAIADABIABAAIAFgDIAGgFQAGgDAFgGIAKgLIADgCIADAAIAGgBIAFAAIAAgBIAAAAQgHgGgHADIgXAIIgBAAIAAgBIgJgFIgBgCIAAgBIABgGIACgOIAEgNIAEgLIAGgLIACgEIABgBIAAgBIAAABIgFAPIgEAPIgBANIgBAOIAAABIABABIAAACIABAAIAGgCIAYgGIACgBIABACIAGAEIgBgBIgBgCIgCgDIgCgCIgHgCIgIAAIgCAAIAAABIgBABIgBAAIgHgEIgBgBIAAgCIABgEIAAgEQADgQAHgPIACgBIABgCIACgBIgBAAQgGAOgCAOIgBAFIACAGIABABIABAAIALACIAKAEIACABIACACQABADADADIABgDIACgBIADgBIgCAEIgBADIABAAIABgBIABAAIABAAIAAABIABgBIABAAIABAAIABABIABAAIgBgDIgCgDIAEAAIACAEIABgBIAAAAIACgEIACgCIAAgBIACgBIAKgEIAGgBIAGgBIABAAIABgBIABgGIAAgFQgBgOgIgOIAAgBIABABIABABIACADIACAEQAGANADAMIAAAFIABAEIAAADIgCABIgCACIgEABIgBABIgBgBIAAgBIgCAAIgIAAIgHACIgCACIgCACIgBADIgBABIADgCIACgCIACgBIACAAIAdAHIACABIAAAAIAAgBIAAgCQABgHgBgGIgBgOIgEgPIgEgNIgBgDIAAAAIABABIABABIADAGIADAGIAGAQQADAKABAIIABAFIABAFIAAABIAAABIAAABIgBACIgJAGIAAAAIgBAAIgLgEIgMgEIgCAAIgCgBQgDAAgDABIgCACIgCABIAAABIADAAIAFABIACAAIADAAIABAAIABABIAIAJIAIAIQAJAHAHAEIACABQAAAAABAAQAAAAABAAQAAAAAAAAQABAAAAgBIABAAIABAAIAAgBIABAAIAAABIAAAAIABAGIgBAGQgEAjgUAiIgBAAIABgBIAGgRIAGgRIADgMIABgLIgBgNIAAgBIABgCIgGgDIgEgDQgLgHgIgKIgHgFQAAgBAAAAQgBAAAAgBQgBAAAAAAQgBAAAAAAIgHgCIAHAHIADACIACACIABAAIAAABIABALIAAAJQABAQgCAQQgCAQgDAOQgFAQgHANIgBADg");
	this.shape.setTransform(7.15,9.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol72, new cjs.Rectangle(0,0,14.3,19.8), null);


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
	this.shape.graphics.f("#F9B236").s().p("AgpA9QAnAEAogIIgnAugAgOAbQgMgIgJgDQgKgBgJADQgIACgDAGIgDAEIgaggIB2AKQATACAOAHQAOAGgcAHQgbAFgMABIgIABIgKgKgABfgYQgJgLgMgDQgLgEgkgEIghgDIgngBQgXgCACgTQADgSAUgDQAQgDAVAAQATAAAOAEQAOAEAFANQAFAKAAAIIA9ACIgBgnIAgAjIgpAsQgCgFgFgFgAiBgnIgKgLQgHgHAMgRQALgRAQgFQAPgFAIAAQgkAagEApIgFgFg");
	this.shape.setTransform(16.0826,11.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D31F3A").s().p("AiLghIgDgEQgRgSACgWQADgXAmgLIABgBIADAAQCFgaBhAbIAFACQAOAFAOAMQAOALgNAWQgOAXg3BCQg4BEgaAcgAABBgIAoguQgpAIgmgEgAggAKQAJACAMAJIAKAJIAIgBQAMgBAbgFQAcgGgOgHQgOgHgTgBIh2gKIAaAfIADgEQADgFAIgDQAGgCAGAAIAHABgAgohjQgUAEgDASQgCASAXACIAnABIAhAEQAkADALAEQAMAEAJAKQAFAFACAFIApgsIgggjIABAnIg9gBQAAgIgFgKQgFgNgOgFQgOgEgTAAQgVAAgQADgAhohnQgQAGgLAQQgMARAHAHIAKALIAFAGQAEgqAkgaQgIAAgPAFg");
	this.shape_1.setTransform(15.7956,12.6123);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol71, new cjs.Rectangle(0,0,31.6,25.2), null);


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
	this.shape.graphics.f("#000000").s().p("AAbA1QgKgIgOAAQgOAAgLAIIgFAGIAAgBQAAgGgHgHQgIgHgLgEQgKgDgIACIgCABQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAgBABIABgDQAAgHgHgGIgDgBQgGgEgIAAQgJAAgGAFIABgCQAEgEAAgHQAAgGgEgEQgFgFgHAAQgGAAgGAFIgCACQAFgZAkgSQATgJAXgFQADANANALQANAKALADQgBgGACgKIAEgTIACgEQADAJADADQADAEADAAQAFAAADgEQACgDADgJIADAFQACAFABAQIABANQAJgEAMgJQANgKADgOQAVAFATAJQAiARAFAYQgDgDgGAAQgHAAgEAEIgCACQgEAEAAAFQABAEABADIgBAAQgEgCgHAAQgIAAgGAGIgCACQgEAEAAAGIABADIgFgCIgBgBQgIgCgLADQgKAEgIAHQgIAHAAAGIABACIgHgHg");
	this.shape.setTransform(29.35,8.6625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F7B135").s().p("AhmA7QgqgZAAgiQAAghAqgYQArgZA7AAQA8AAAqAZQArAYAAAhQAAAigrAZQgqAYg8AAQg7AAgrgYg");
	this.shape_1.setTransform(29.875,8.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F7B135").s().p("AgvhOIBbgCIAECfIhbACg");
	this.shape_2.setTransform(41.575,38.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F7B135").s().p("AgvBPIAEifIBbACIgECfg");
	this.shape_3.setTransform(16.625,38.175);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F7B135").s().p("AkiAhIAPhqQEZAzERgzIAMBvQiYAkiNAAQiWAAiKgpg");
	this.shape_4.setTransform(29.125,37.977);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol70, new cjs.Rectangle(0,0,58.3,46.3), null);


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
	this.shape.graphics.f("#F5BA6E").s().p("AhHKUQg0gaAAgmQAAglA0gaIAMgGIgBifIgDAAIgOgEQiqgriMirQgcghgagmIAbApQgUgYgRgZQhYh/gXiJQgIhEAHhFQAZjmEfhYQEehYCiB1QCjB2BWCAQBWB/AjCzIAAAHQAGBohEBkQgiBAhRBBQh2BUh+AUIAACPQAPAFAPAIQAzAaAAAmQAAAlgzAaQg0AbhIAAQhIAAgzgbg");
	this.shape.setTransform(56.7391,68.674);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol53, new cjs.Rectangle(0,0,113.5,137.4), null);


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
	this.shape.graphics.f("#663300").s().p("AmVCvQEEgsgSiGIgBgJQgNiBBghjQBihkCNAZQCNAZBTB2QAuBEgtBwQgiBThUBtQhfB5idAAQisAAj2iSg");
	this.shape.setTransform(40.85,78.05,1,1,0,0,0,0.3,-0.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFF00").s().p("AiVCFQgmgpAShGQARhCA/g4QA/g3BFgKQBGgKAlAqQAmAqgRBGQgSBCg/A4Qg/A3hFAKQgNACgLAAQg1AAgegjg");
	this.shape_1.setTransform(84.2975,84.8592);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#663300").s().p("AkIJTQjOg4h5lTQh6lTDdj0QDcj1EMAOQEMANC7ByQC8BxgDDHQgDDGgfAbQgGgYgKgYQg6hZhmhxIgFgFQAGAJAEAKIABADIAAACQAZBHhFBcQA0hmgigtQgNgRgagJIgDARQgaBxjDA1IACAAQCghTgqhSQgqBchaAvQguAYg5ALIBQiVQgxBLg4AsQhGA4hTAJIAEgVQgIAKgDAYQgCASAWBuQALA4ALA0IgDAKQgRAFgHAYQhAg+gcATQgiAYgJAgQgJAgAQAdQAPAcAfAJQAdAJAcgKIAEgCQAJgEAHgNIADAgQAQCKgiAWQgNAJgTAAQgdAAgpgVg");
	this.shape_2.setTransform(145.75,113.75,1,1,0,0,0,2,1.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF00").s().p("AiVCFQgmgpAShGQARhCA/g4QA/g3BFgKQBGgKAlAqQAmAqgRBGQgSBCg/A4Qg/A3hFAKQgNACgLAAQg1AAgegjg");
	this.shape_3.setTransform(164.05,52.25,1,1,0,-25.4933,154.5067,-0.1,0.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#663300").s().p("AmVCvQEEgsgSiGIgBgJQgNiBBghjQBihkCNAZQCNAZBTB2QAuBEgtBwQgiBThUBtQhfB5idAAQisAAj2iSg");
	this.shape_4.setTransform(200.05,27.45,1,1,0,-25.4933,154.5067,0.5,0.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol52, new cjs.Rectangle(0,0,244.5,174.2), null);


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
	this.shape.graphics.f("#000000").s().p("Al9GoIgWCoQgNgLgMgXQgaguAAg4QAAg5gnA+QgUAfgTArIgBkEQAOhhhhDgIBQkmIhrAtQADgXAHgXQAPguASgDQATgCgkgdIgpgbIBOgYQg8hQgHiBIB+B5QhKh7A4hKIAZBWQACg8AuhhQAthjBqhFQBqhFgQAvQgQAugYAqQDzkBEsCgIh+BGQD4gwCkCtIiAAIIB4BeQB0BfgPgEQhMgeh7ADQgFAKBlBWQrDgog0BcQg0BbCmFGQgkgngagNIgGgFQhDhDgdAUQgiAYgJAgQgJAgAQAdQAPAcAfAJQAJADAJABIgNCDIgMBug");
	this.shape.setTransform(65.8664,64.1399);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol51, new cjs.Rectangle(0,0,131.8,128.3), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F29025").s().p("Ag2EiQgQgIgOgNQgbgbgBgmIACAAIgCgDIAAADQgLADgMAAQgVAAgSgHQgQgIgOgNQgcgcAAgoQAAgWAJgSQAGgPANgOIAFgEQgYgKgUgVQgogmAAg6QAAg5AogoQAogoA5AAIABAAIABAAIADgFQAGgJAIgJIAFgFQATgQAZgFQAJgCAKAAQAKAAAKACQAggVAoAAQA5AAAoAoIAHAHQggAXgJAfQgJAfAQAdQAPAdAfAIQAdAJAcgKIAEgCQANgFAHgWIANAIIANALQAbAbABAmIAAAEQAAAYgKASIgGAKQAEAMAAAOIAAADQAAAYgKAUQgHANgLALIgNALQgLAHgNAFQAHARABASIAAAEQAAAYgKATQgHAOgLALIgNAKQgPALgRAFQgLACgMAAQgVAAgSgIIgOgIQgGAJgIAJIgNAKQgYASgeAAQgVAAgSgHgAgnBvIAAgEIgBAAg");
	this.shape.setTransform(28.425,115.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FC8F2A").s().p("AjvI7Qjngfh5lTQh6lSDdj1QDcj1EMAOQEMAOC7BxQC8BygDDHQgDDFgfAbQgGgXgKgYQg6hZhmhxIgFgGQAGAKAEAKIABACIAAACQAZBIhFBcQA0hmgigtQgNgRgagJIgDARQgaBxjDA1IACgBQCghSgqhTQgqBchaAwQguAXg5AMIBQiWQgxBLg4AtQhGA4hTAIIAEgUQgIAJgDAZQgCARAWBvQALA3ALA0IgDAKQgRAGgHAYQg/g+gcAUQgiAYgJAgQgJAfAQAdQAPAdAfAJQAdAIAcgKIAEgCQAJgDAGgMIADAeQAQCKgiAWQgJAFgKAAQgbAAgfgrg");
	this.shape_1.setTransform(67.8,62.85,1,1,0,0,0,2,1.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol50, new cjs.Rectangle(0,0,129.4,144.8), null);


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
	this.shape.graphics.f("#E0A333").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCNgOBHQgHgXgKgYQg5hZhmhxIgFgGQAFAKAEAKIABACIABACQAZBIhFBbQA0hlgigtQgOgRgZgJIgDARQgbBxjCA0IABgBQCghRgphTQgqBchbAwQgtAWg5ANIBQiWQgyBLg3AtQhHA4hSAIIADgUQgIAJgCAZQgCARAWBvQAKA3AMA0IgEAKQgQAGgJAXQg+g9gcAUQgiAYgJAgQgJAfAQAdQAPAdAfAJQAdAIAcgKIAEgCQAGgCAFgHIABAMQAHBwgtAAQgGAAgGgCg");
	this.shape.setTransform(106.3,60.85,1,1,0,0,0,1.8,3.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0A333").s().p("Ah6McQAfh0ALiJQALiJgDgDQgDgChaB7QhbB7gCgIQgCgHAniqQAmiqgDgEQgDgClEFCICpkxQBDh+gCgCQgDgDiWAaQhOANgeAJQDIhVC2ijQC1ilApm1QAom2CRINQAcBmAcBUQgYgMgOAKQgiAYgJAgQgJAgAPAdQAPAcAgAJQAcAJAdgKIAEgCQAKgFAHgOQBcDYBeANIAADUQhQACiqEbQipEcgYgeQgYgfAgizQAfi0gDgDQgDgDiNEWQhkDDgPAAQgGAAAJgig");
	this.shape_1.setTransform(54.125,123.649);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol49, new cjs.Rectangle(0,0,165.3,206.7), null);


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
	this.shape.graphics.f("#D36010").s().p("AleEHQgNgTgBgYQABgaANgSQANgRASAAQATAAANARQANASAAAaQAAAYgNATQgNASgTAAQgSAAgNgSgAj6BnQgGgFgBgJQABgJAGgFQAGgGAJAAQAJAAAGAGQAGAFABAJQgBAJgGAFQgGAGgJAAQgJAAgGgGgAgOAnQgKgJAAgOQAAgNAKgJQAKgJAPAAQAOAAALAJQAKAJAAANQAAAOgKAJQgLAKgOAAQgPAAgKgKgAl3ADQgKgFAAgIQAAgJAKgFQALgGAPAAQAOAAALAGQALAFAAAJQAAAIgLAFQgLAGgOAAQgPAAgLgGgAD/hRQgGgJAAgNQAAgMAGgJQAGgJAGAAQAIAAAFAJQAGAJgBAMQABANgGAJQgFAJgIAAQgGAAgGgJgAjbhbQgQgLAAgRQAAgQAQgMQASgLAXAAQAYAAAQALQARAMAAAQQAAARgRALQgQAMgYAAQgXAAgSgMgAFgitQgGgIAAgLQAAgMAGgHQAFgJAJAAQAJAAAFAJQAGAHAAAMQAAALgGAIQgFAIgJAAQgJAAgFgIgAALitQgIgIAAgLQAAgMAIgHQAIgJAMAAQANAAAIAJQAJAHgBAMQABALgJAIQgIAIgNAAQgMAAgIgIgACojtQgEgHAAgLQAAgKAEgHQAFgIAHAAQAHAAAFAIQAFAHAAAKQAAALgFAHQgFAHgHABQgHgBgFgHg");
	this.shape.setTransform(54.05,43.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F87821").s().p("AoAGbQgGgJAAgNQAAgMAGgKQAFgIAIgBQAIABAFAIQAGAKAAAMQAAANgGAJQgFAJgIAAQgIAAgFgJgAo1DnQgGgHAAgKQAAgKAGgHQAHgHAKABQAKgBAHAHQAHAHAAAKQAAAKgHAHQgHAHgKAAQgKAAgHgHgAoTgGQgIgJAAgOQAAgNAIgKQAIgJALAAQAMAAAHAJQAIAKAAANQAAAOgIAJQgHAIgMAAQgLAAgIgIgAmIjLQgLgOAAgTQAAgTALgOQAMgNAPAAQAQAAALANQALANAAAUQAAATgLAOQgLANgQAAQgPAAgMgNgAjkj9QgKgMAAgSIABgKQgHAHgKAAQgKAAgHgHQgHgIAAgKQAAgKAHgHQAHgIAKAAQAKAAAHAIQAHAHAAAKIAAABIACgDQAKgNAPAAQAPAAALANQAKANAAASQAAARgKAMQgLANgPAAQgPAAgKgNgAFqkKQgMgXAAghQAAghAMgXQAMgXARABQASgBAMAXQAMAXAAAhQAAAhgMAXQgMAWgSAAQgRAAgMgWgAIakCQgGgIAAgJQAAgKAGgIQAGgHAIAAQAJAAAFAHQAGAIAAAKQAAAJgGAIQgFAIgJgBQgIABgGgIgABHlcQgKgMAAgSQAAgRAKgMQAKgMAOAAQAOAAAKAMQAKAMAAARQAAASgKAMQgKAMgOAAQgOAAgKgMg");
	this.shape_1.setTransform(57.225,42);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D36010").s().p("Al6GdQgPgPAAgVQAAgUAPgQQAQgOAWAAQAWAAAQAOQAPAQAAAUQAAAVgPAPQgQAOgWAAQgWAAgQgOgAneGOQgIgIgBgMQABgLAIgIQAKgHAMgBQANABAJAHQAJAIAAALQAAAMgJAIQgJAIgNAAQgMAAgKgIgApIFDQgGgIAAgLQAAgMAGgIQAGgGAHgBIgBgKQAAgLAEgIIgEABQgGAAgEgHQgFgGAAgJQAAgIAFgHQAEgGAGAAQAFAAAFAGQAEAHAAAIIgBAJQAJgJAOAAIAGAAQADgHAGgGQAMgNASAAQAQAAANANQAMAMAAARQAAARgMAMQgNANgQAAQgHAAgGgCQgCAGgFAGQgLALgOAAIgHgBQgBALgGAHQgHAIgKAAQgJAAgIgIgAnOCtQgRgTgBgaQABgZARgTQASgSAaAAQAZAAARASQAHAHAEAIIAAgBQAAgNAJgKQAJgIAMgBQANABAKAIQAIAKABANQgBAOgIAKQgKAJgNAAQgMAAgJgJIgDgEIABAKQAAAagSATQgRASgZAAQgaAAgSgSgAlvAaQgJgLABgPQgBgRAJgLQAJgLANAAQANAAAIALQAJALAAARQAAAPgJALQgIAMgNAAQgNAAgJgMgAHkgaQgHgIAAgLQAAgMAHgIQAGgGAHgBQgVAAgQgZQgLgRgDgWQgHgCgGgMQgEgIgBgKQgGAEgIAAQgPAAgLgSQgLgTAAgYQAAgaALgSQALgRAPAAQARAAAKARQAMASAAAaIAAAAQAEACAEAGQAFgIAFgFQgBgGAAgHIAAgKQgLgPAAgUQAAgWANgPQAMgQARAAQASAAANAQQAKAMACAQQALAEAJAJQARARAAAXQAEABADAEQADAHAAAIQAAAIgDAGQgEAGgEAAQgEAAgEgGIAAgCIgIAJQgIAJgLAFQAEAPAAASQAAAjgPAYQgNAWgSADQAJAAAHAHQAIAIAAAMQAAALgIAIQgHAIgKAAQgKAAgIgIgAHKmCQgGgHAAgKQAAgKAGgHQAHgGAKAAQAKAAAHAGQAHAHAAAKQAAAKgHAHQgHAHgKAAQgKAAgHgHg");
	this.shape_2.setTransform(74.9,77.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F87821").s().p("AnXEGQgLACgMABQgmAAgcgbQgbgZAAglQAAgkAbgaQAWgUAdgEQgUgVAAgdQAAgfAWgVQAXgXAgABQAggBAXAXQAWAVAAAfQAAAZgPAUQATAgAAAsQAAAugVAgQgUAhgeAAQgQAAgNgKgAGRDEQgKgMAAgQQAAgOAIgLQglAAgagZQgbgaAAgkQAAgaAOgVQgegIgYgUQgQgOgJgQQgOAEgPAAQgtAAghghQgggiAAguQAAguAggiQAhghAtAAQAtAAAgAhQAMAMAIAPQAXgJAcAAQA3AAAmAjQAnAiAAAxQAAAwgnAjIgDADIAMAKQASARAGAWIAEgFQARgRAWAAQAXAAARARQAQARAAAYQAAAZgQASQgKAKgNAEIAAABQAAASgNANQgNAOgTAAQgTAAgNgOQgNgNAAgSIAAgFQgHAHgJAEQAFADAEAEQALAMAAAQQAAAQgLAMQgKAMgPAAQgPAAgLgMgAlmAoQgcgfAAgrQAAgtAcgfQAcggAoABQAogBAcAgQAcAfAAAtQAAArgcAfQgcAggoAAQgoAAgcgggAi3hlQgSgUAAgcQAAgcASgTQARgVAYAAQAZAAARAVQASATAAAdQAAAbgSAUQgRAUgZAAQgYAAgRgUg");
	this.shape_3.setTransform(61.325,28.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F87821").s().p("AmIHMQgUgMgHgYQgIgXAJgWQAFgKAHgIIgPgTQgYgNgJgZQgIgaAMgXQAKgVAVgJIAHgDIAEgJIgVgJQgtgagRgzQgRgzAWgvQAWguAvgQQAfgKAeAHQgWgVgKghQgRgzAVgvQAWgvAvgQQAvgPAuAZQATALAOAQQAFgJAIgHQgPgsASgpQASgpAogNQApgOAnAXQANAHAKAKQAAgcAMgbQAVgvAvgQQAvgPAtAZQAtAaARAzQAEANACAMIAbgCQgCgPABgNQADgcAQgGQAQgFATAWQATAVAMAjIADAKQAVgMAcgJQAogNAgAAQAfABAFANQAEAOgYATQAMAGAEANQAGASgQAUQgLANgOAJQAFAJAEANQAMAkgKAgQgJAfgaAJQgYAHgYgQQgDAQgJAQQgTAigoANQgnANglgQQghgOgLgfQgNAIgPAFIgBAAQAKAMAFAPQAJAdgMAbQgNAbgcAJQgbAJgagPQgJgEgGgGQAHAbgKAZQgLAcgZAIQgaAIgYgPQgSgLgJgRIgHACQAKAdgOAaQgNAcgdAJQgcAJgcgOQgGgCgEgEQgEA/gQAeQgRAeghALQgUAHgTgDQAHAJAEAMQAIAagJAXQgHAWgUAHQgNAEgOgFQADASgHARQgKAVgUAHQgHACgIAAQgNAAgNgHgAlGEWIACAAIgEgEIACAEgAFkkNIADgEIgDAAIAAAEg");
	this.shape_4.setTransform(52.74,52.0611);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D36010").s().p("AA4EhQgMgXAAgfIAAgEIAFgJIgEgDIgBAMQgPAUgUABQgUgBgPgUQgPgVAAgeQABgbALgTIgFAAQgfAAgXgSQgWgTgBgZQABgPAHgNIAAAAQgKACgKAAQgeAAgWgWQgUgXAAgfQAAggAUgXQAWgXAeABQAIgBAIACIAIAHIACgEIgKgDIgHgGQgkgiAAgwQAAgwAkgjQAkghA1gBQAyABAlAhQAlAjAAAwQAAAqgbAfIAIAFQAKgCALABQAlAAAaAPQAbAQAAAVQAAAWgbAPQgMAHgOAEIABAPIAIgBQAVAAAOAMQAPANAAASQAAASgPANQgOANgVAAIgFAAQAMAUAAAcQAAAhgSAXQgGAIgIAGQAFAPAAASQAAAfgNAXQgMAWgRABQgRgBgMgWg");
	this.shape_5.setTransform(100.8332,37.9867,1,1,-33.7376);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D36010").s().p("AiTEbQgfgPAAgUQAAgSAXgNQABgWAZgPQALgGANgEIAAgBQgYALgdAAQgoAAgdgUQgdgUABgdQgBgcAdgVQAIgFAIgEQgRgbAAgiQAAgtAcggQAdggApAAQAPAAAOAFQAHgKALgGQgIgPAAgSQABgnAfgbQAfgbAsAAQAhAAAbAQQAEgVAUgQQAbgWAmAAQAmAAAbAWQAbAWAAAeQAAAfgbAVQgbAWgmAAQgXAAgTgIQgCAkgdAZQgfAbgtAAIgPAAQAFASAAAWQAAArgTAeIAAABQAFAFAEAHIAAAAQgUgHgMAJQgiAYgJAgQgJAfAPAdQAPAdAgAJQAaAIAagIIAAAGQAAAGgBAFQAGAIAAAKQAAAUgfAPQgdAPgsAAQgsAAgegPgAhgA8QAJAIAKAEIAFAHIAFgEQgGgBgEgCIgMgKIgGgEIgFgCIAEAEg");
	this.shape_6.setTransform(40.75,83.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol48, new cjs.Rectangle(0,0,134,120.4), null);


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
	this.shape.graphics.f("#FF0000").s().p("AhvAlIgWAHQBOicC9ArQhSCUhPAAQgqAAgqgqg");
	this.shape.setTransform(71.4342,61.3625,1,1,-39.4914);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AhvAlIgWAHQBOicC9ArQhSCUhPAAQgqAAgqgqg");
	this.shape_1.setTransform(60.0125,56.6884);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FC8F2A").s().p("AjRIzQkzgfhXk8QhXk7DnjrQDmjrDogEQDpgDCrBtQCrBtAlDEQAOBNgCBDIgoBjQg/ifg2g1QhYA1hPglIAHAvIg/geIgIBTIg2gpQgxBJhcAQIAOg8QgZAkg8AnQg7AngjgPQgigPgLANQgHAKgDAaQgCASAWB0IAUBoIgHAAIgGgGQhDhDgcAUQgiAYgJAgQgJAgAPAdQAPAcAgAJQAcAJAdgKIAEgCQAGgDAEgGIgXBBQAFAJgLA0IgEAIIgNgEIgEALIAEgLg");
	this.shape_2.setTransform(140.6202,82.1446);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhACqQAQg3gcANQg3gOAcgpQAHgVAHgNIgdgBQg1gDATgSIAbgQQANgKAAgNQgBgbhIgFQhJgGAQgpQAEgNANgPIALgMQACABCogXICogXQA8gEAkAnQAfAhgFAnQgIBAigB4QhsBTgbAAQgMAAAFgSgAghAjIgFACQAggDAXgWQgaAQgYAHgAjWiNIAAAAIAAAAg");
	this.shape_3.setTransform(175.5482,50.1222);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FC8F2A").s().p("AmVCvQEEgsgSiGIgBgJQgNiBBghjQBihkCNAZQCNAZBTB2QAuBEgtBwQgiBThUBtQhfB5idAAQisAAj2iSg");
	this.shape_4.setTransform(40.85,31.9,1,1,0,0,0,0.3,-0.2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF0000").s().p("AiVCFQgmgpAShGQARhCA/g4QA/g3BFgKQBGgKAlAqQAmAqgRBGQgSBCg/A4Qg/A3hFAKQgNACgLAAQg1AAgegjg");
	this.shape_5.setTransform(84.2975,38.7092);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol47, new cjs.Rectangle(0,0,203.4,139.6), null);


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
	this.shape.graphics.f("#FC8F2A").s().p("AjRIzQkzgfhXk8QhXk7DnjrQDmjrDogEQDpgDCrBtQCrBtAlDEQAOBNgCBDIgoBjQg/ifg2g1QhYA1hPglIAHAvIg/geIgIBTIg2gpQgxBJhcAQIAOg8QgZAkg8AnQg7AngjgPQgigPgLANQgHAKgDAaQgCASAWB0IATBlIgFAAIgFgFQhDhDgdAUQgiAYgJAgQgJAgAQAdQAPAcAfAJQAdAJAcgKIAEgCQAFgDAFgEIgYBBQAFAJgLA0IgEAIIgNgEIgEALIAEgLg");
	this.shape.setTransform(62.7702,57.3946);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol46, new cjs.Rectangle(0,0,125.5,114.8), null);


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
	this.shape.graphics.f("#FC8F2A").s().p("AiBB8QgvhYgCg/QAKAHBCAeQBMAiABADQAJg3AMgYQALgXACgbQACgaAQAyQAQAyACAEQACAEBBhOQBChPABADQACADgLBYQgKBWADAEQAAABhuAoQhGAahjA+QgEgOgJgSg");
	this.shape.setTransform(39.9154,15.5445);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FC8F2A").s().p("Ag/CcIhbgcQAMAABIgNQBRgRACACIgxhjQgyhiAFACQAEACA6A3IA8A3QADACAJhlQAIhmACACQAEACAqBOQAqBNAEACQABAAhCBfQhDBhAHAOIAAAAQgFAAhYgbg");
	this.shape_1.setTransform(15.5257,29.9373);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FC8F2A").s().p("AjRIzQkzgfhXk8QhXk7DnjrQDmjrDogEQDpgDCrBtQCrBtAlDEQAOBNgCBDIgoBjQg/ifg2g1QhYA1hPglIAHAvIg/geIgIBTIg2gpQgxBJhcAQIAOg8QgZAkg8AnQg7AngjgPQgigPgLANQgHAKgDAaQgCASAWB0QAJA2ALAzIgFAAIgGgGQhDhDgcAVQgiAYgJAgQgJAfAPAdQAPAdAgAJQAcAIAdgKIAEgCIAGgEIgVA7QAFAJgLA0IgEAIIgNgEIgEALIAEgLg");
	this.shape_2.setTransform(66.3702,66.2946);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol45, new cjs.Rectangle(0,0,129.1,123.7), null);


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
	this.shape.graphics.f("#FF6600").s().p("AkCBuQCQgQgCgaQgEgggsguQgXgsARgsQARgsATgeQBAgjAwgDIChgOQBvBRAHA4QAHA3gTAwQgUAxgfA6QggA6iEAlQgaAHgaAAQhuAAh+hzg");
	this.shape.setTransform(25.9175,129.735);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6600").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCMgOBIQgdhghNhmQhhhGg/gYQhAgYg7ACQg7ADgogHQiNBvgtA3QgtA3gNAXQgNAYgGANQgGAMgCAZQgCARAWBvQAKA3AMA0IgEAKQgPAGgJAVQg+g8gbAUQgiAYgJAgQgJAfAPAdQAPAdAgAJQAcAIAdgKIAEgCQAFgCAEgFIABALQAHBwgtAAQgGAAgGgCg");
	this.shape_1.setTransform(67.1325,58.5792);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("AggDXQgMgKgLgRQgJgOgMAKQgMAKg4gGQg4gGAphqQAohqhViDIgxhAIAXAAIAHAGQBWBSBHArQBGArBJBPQBIBPBpAlIgCAwQgBANACAEIgegJQgxgOgkAYQgWAPgNgJQgHgGgJgUQgIgTgHgBQgLgCgUAbQgWAfgXAAQgOAAgOgLg");
	this.shape_2.setTransform(88.4625,28.5778);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol44, new cjs.Rectangle(0,1.4,127.9,150.79999999999998), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF6600").s().p("Al9GoIgWCoQgNgLgMgXQgaguAAg4QAAg5gnA+QgUAfgTArIgBkEQAOhhhhDgIBQkmIhrAtQADgXAHgXQAPguASgDQATgCgkgdIgpgbIBOgYQg8hQgHiBIB+B5QhKh7A4hKIAZBWQACg8AuhhQAthjBqhFQBqhFgQAvQgQAugYAqQDzkBEsCgIh+BGQD4gwCkCtIiAAIIB4BeQB0BfgPgEQhMgeh7ADQgFAKBlBWQrDgog0BcQg0BbCmFGQgkgngagNIAAAAIgGgGQhDhDgdAVQgiAYgJAgQgJAfAQAdQAPAdAfAJQAJACAJABIgNCEIgMBug");
	this.shape.setTransform(65.8664,64.1399);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol43, new cjs.Rectangle(0,0,131.8,128.3), null);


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
	this.shape.graphics.f("#261806").s().p("AjKLHIAAAAIAAAAgAj8KcQADADg1ABQgpABgHACQACgFAEgbQADgdACgDIhFAMQg+AMgEAEQAMgVAXgYQAXgYgMgNQhFgVgZgCQgsgEgHABQAZgYAWgZQAKgLAMAAIhfggIA9gxIhdgIIBMhAIgcgOQgegPgDAAIAMgTQANgTAEADIhzhkIAegXQAfgXAEADIgDgIIAXgOIhNgWIgQAJIAKgKIgOALQAQgTAGAAIArgpIgggKQgCgEgEADIAWgSIgkgkIABgFIAugUIgeghIAvgIIgigmIA2gPIgKhNQAAgCgOgIQgPgIAAgGIBPAEIgygwIgFgCIADgBIgFgEIAHAEIBKgKIgghEIgbgLIAZAIIgCgDIAFAEIA1ARIgYgsIBDAFIgPgpIAHgDIACgRQADgjAEADIARAdQAPAZADADQADADALhDQALhDAEACIAOAaQALAWADACQADAEAPgtQAPguADACIBIBHQADADAZhGQAahHACACIAZAaIAaAYQACAEAXgjQAWgkACADIAzAyQACADAhgjQAhgjADADQADADAAAaQABAZADADQACADAogfQAoggADADIASAgQAPAdACADQADADA6gYQA6gZADAEQADADAEAaQAEAZADACQADAEAogOQAogOADADQACADAFAsQAEArADADQADAEArggQAsgfADACQADADAAAdQABAdADADQADADAlAIQAkAIADACQADAEgHAPQgGAOACADQAEADAdAPQAdAPADADQACADgJATQgLASAEADQAFAGBLAfQgUAJgOAPQgNAPADADIAqAuQAmAqgHAAQgGgBgfAJQgeAJgFAFIBmBOIhegKIAAAIIABADIA8BrIg0gLQgBA+gLA0Qgehqhlh3QhAAyhQgkIAIAuIhAgdIgIBOIg3gmQgyBGhdAQIAPg6QgaAig9AkQg8AlgigOQgjgOgLAMQgHAKgDAYQgBALAIAtIA1BFIgpAAIABADIAQBQIAqA4Ig9gDIABADIgEAKQg/g8gbATQgiAYgJAgQgJAgAQAdQAPAcAfAJQAcAJAdgKIAEgCQAFgCAEgFIACAJIABAQIBVCNIheg1QgIARgRgDQgoCNAGAGg");
	this.shape.setTransform(75.1,73.4,1,1,0,0,0,3.6,2.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol42, new cjs.Rectangle(0,0,143,142.2), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC8F2A").s().p("AjRIzQkzgfhXk8QhXk7DnjrQDmjrDogEQDpgDCrBtQCrBtAlDEQAOBNgCBDIgoBjQg/ifg2g1QhYA1hPglIAHAvIg/geIgIBTIg2gpQgxBJhcAQIAOg8QgZAkg8AnQg7AngjgPQgigPgLANQgHAKgDAaQgCASAWB0IATBiIgEAAIgEgEQhDhDgdAVQgiAYgJAgQgJAfAQAdQAPAdAfAJQAdAIAcgKIAEgCIAHgEIgXBAQAFAJgLA0IgEAIIgNgEIgEALIAEgLg");
	this.shape.setTransform(62.7702,57.3946);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol41, new cjs.Rectangle(0,0,125.5,114.8), null);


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
	this.shape.graphics.f("#381B1D").s().p("Ai7JtQgFgEgBgGIgEABIgFAAQgbABgTgUIgBAAIgKgDQgJADgLAAQgbABgTgTQgKgJgFgLIgKgGQgKAEgMABQgcABgTgUQgTgSAAgcIgFgDIgBAAQgbABgTgTQgUgTAAgdIAAAAIgBgCIgBAAQgcABgTgTQgUgTAAgdIACgKQgPgIgMgMQggggAAgvQAAgRAEgOIgIgIQggggAAgvIABgLIgGgTQgcgfAAgsQAAguAggjIAEgDQgLgWAAgbQAAgvAggjQASgTAVgJIAAgEQAAgcATgWQAOgOASgFIgBgHQAAgvAggjQAcgeAmgFQAFgSAMgNQAUgVAbgBQALAAALADQAHgXARgTQAhgiAtgCQAegBAYANIALgOQAhgjAugBQAogCAfAZQAHgOALgNQAhgiAsgCQAugCAgAgQAIAIAGAJQAagTAigBQAtgCAgAfIAHAIQAYgPAdgBQAugCAgAgQAJAIAGAKIAJgBQAugCAgAhQAOAOAIARQAdAGAXAWQAdAcADApQAWABAQARQAUATAAAcQAAAUgKARQANAEAKALQAUATAAAdQAAAdgUAUIgFAGIAAACQAOARAAAYQAAAUgJAQIAAAIIADADQAUATAAAcQAAAcgUAVIgGAHQAJAJAAAOQAAAOgJAKQgEAEgEADIAAAAQAIAIAAAKQAAAKgIAHQgGAHgKAAQgGABgFgDIgFAKIgCgDIABgLQgGgHAAgKQAAgJAHgIIAAgBIgHgGQgKgJAAgOQAAgHADgFQgTgDgOgOQgTgUAAgbQAAgNAEgLIgEAAQgIAAgHgKQgDgFgBgGQgKgEgJgHQgMgLgCgPQgaAAgSgSQgJgJgFgKQgIACgJAAQgKAAgIgBQgEARgOAPQgTAUgbABQgYABgSgOQgEAIgHAHQgTAUgbABQgcACgTgUQgGgGgEgHIgJACQgDAZgRASQgTAVgbABQgcABgTgTIgIgKIgFACQgHALgKALQggAigsACIgCAAQgEAlgbAcQgLANgOAJIAAAFQAAAcgUAVQgTAVgbABIgMAAIAEAWQAUADAPAPQAUATAAAcQAAAdgUAVIgLAJIAHAgIAJAIQARARADAXQhDhEgdAVQgiAYgJAgQgJAgAQAdQAPAcAfAJQAdAIAcgKQAEALAAANQAAAcgUAVQgGAHgHAEIABAIQAAAKgHAHQgGAHgKABIgBAAQgJAAgGgHg");
	this.shape.setTransform(70.575,62.7459);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol40, new cjs.Rectangle(0,0,141.2,125.5), null);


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
	this.shape.graphics.f("#000000").s().p("AgZAAIAFAAQATAEAOgJQAIgFAFgHQgFASgOAKQgJAGgKAAg");
	this.shape.setTransform(71.75,10.4,1,1,0,0,0,0.4,-0.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgYAAIAFAAQASADAOgJQAIgEAEgHQgDASgQAKQgIAFgKABg");
	this.shape_1.setTransform(73.85,11.4,1,1,0,0,0,0.4,-0.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgLACIgIABQgNAAgMgIg");
	this.shape_2.setTransform(33.65,24.65,1,1,0,0,0,0,0.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgZAIQAHACAJgCQARgEALgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_3.setTransform(32.75,26.85,1,1,0,0,0,-0.1,0.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_4.setTransform(7.45,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_5.setTransform(36.1,13.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_6.setTransform(66.8,1.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_7.setTransform(66.5542,28.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol38, new cjs.Rectangle(3.1,0,72.9,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol37, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgZAAIAFAAQATAEAOgJQAIgFAFgHQgFASgOAKQgJAGgKAAg");
	this.shape.setTransform(71.75,10.4,1,1,0,0,0,0.4,-0.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgYAAIAFAAQASADAOgJQAIgEAEgHQgDASgQAKQgIAFgKABg");
	this.shape_1.setTransform(73.85,11.4,1,1,0,0,0,0.4,-0.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgLACIgIABQgNAAgMgIg");
	this.shape_2.setTransform(33.65,24.65,1,1,0,0,0,0,0.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgZAIQAHACAJgCQARgEALgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_3.setTransform(32.75,26.85,1,1,0,0,0,-0.1,0.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_4.setTransform(7.45,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_5.setTransform(36.1,13.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_6.setTransform(66.8,1.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_7.setTransform(66.5542,28.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol36, new cjs.Rectangle(3.1,0,72.9,45.7), null);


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
	this.shape.graphics.f("#000000").s().p("AgZAAIAFAAQATAEAOgJQAIgFAFgHQgFASgOAKQgJAGgKAAg");
	this.shape.setTransform(71.75,10.4,1,1,0,0,0,0.4,-0.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgYAAIAFAAQASADAOgJQAIgEAEgHQgDASgQAKQgIAFgKABg");
	this.shape_1.setTransform(73.85,11.4,1,1,0,0,0,0.4,-0.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgLACIgIABQgNAAgMgIg");
	this.shape_2.setTransform(33.65,24.65,1,1,0,0,0,0,0.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgZAIQAHACAJgCQARgEALgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_3.setTransform(32.75,26.85,1,1,0,0,0,-0.1,0.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_4.setTransform(7.45,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_5.setTransform(36.1,13.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_6.setTransform(66.8,1.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_7.setTransform(66.5542,28.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol35, new cjs.Rectangle(3.1,0,72.9,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol34, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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
	this.shape.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgLACIgIABQgNAAgMgIg");
	this.shape.setTransform(71.75,9.9,0.9996,0.9996,0,-44.4885,135.5115,-0.4,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgZAIQAHACAJgCQARgEALgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_1.setTransform(73.95,11.2,0.9996,0.9996,0,-44.4885,135.5115,-0.3,0.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgMACIgHABQgNAAgMgIg");
	this.shape_2.setTransform(33.65,24.65,1,1,0,0,0,0,0.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgZAIQAIACAIgCQASgEAKgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_3.setTransform(32.75,26.85,1,1,0,0,0,-0.1,0.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_4.setTransform(7.45,42.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_5.setTransform(36.1,13.6625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_6.setTransform(66.8,1.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_7.setTransform(66.5542,28.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_8.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol33, new cjs.Rectangle(3.1,0,72.9,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol32, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol31, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgZAAIAFAAQATAEAOgJQAIgFAFgHQgFASgOAKQgJAGgKAAg");
	this.shape_5.setTransform(71.75,10.4,1,1,0,0,0,0.4,-0.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgYAAIAFAAQASADAOgJQAIgEAEgHQgDASgQAKQgIAFgKABg");
	this.shape_6.setTransform(73.85,11.4,1,1,0,0,0,0.4,-0.4);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgLACIgIABQgNAAgMgIg");
	this.shape_7.setTransform(33.65,24.65,1,1,0,0,0,0,0.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgZAIQAHACAJgCQARgEALgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_8.setTransform(32.75,26.85,1,1,0,0,0,-0.1,0.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol30, new cjs.Rectangle(3.1,0,72.9,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol29, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.55,43.15,1,1,0,0,0,0.1,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol28, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape.setTransform(7.45,42.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_1.setTransform(36.1,13.6625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_2.setTransform(66.8,1.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_3.setTransform(66.5542,28.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_4.setTransform(53.0419,18.3303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol27, new cjs.Rectangle(3.1,0,69.5,45.7), null);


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
	this.shape.graphics.f("#2B6FBA").s().p("AhGAFICJgxIADAlQhDAdg7AXg");
	this.shape.setTransform(92.9,4.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("AgsCbQg+gXgWg6QgXg6Aeg5QAeg6BAgaIANgFICOgfIALApQizAogkAuQgnAxARAuQATAvAxATIAJADIAAAgQgMgCgLgFg");
	this.shape_1.setTransform(13.8679,41.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2B6FBA").s().p("AgtAOIACgCIgHgRQAngfAugGIALAeIgCABIAHASQgvADgmAhg");
	this.shape_2.setTransform(58.2524,18.025,0.7843,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#2B6FBA").s().p("AhACAQg3gVgVg0QgUg0Abg0QAbg0A6gYQA6gWA3AUQA3AWAUA0QAVA0gbAzQgaA0g8AXQgeAMgdAAQgbAAgagJgAgnhjQgvASgVAqQgVApAQApQARAqAsARQArARAugTQAvgSAWgqQAVgpgQgqQgQgqgsgQQgVgIgWAAQgXAAgZAKg");
	this.shape_3.setTransform(74.4588,14.3194);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#2B6FBA").s().p("AhHCOQg+gXgWg6QgXg6Aeg6QAeg6BAgaQBBgZA9AXQA9AYAWA6QAYA6geA5QgdA6hCAZQgiAOggAAQgeAAgdgLgAgrhvQg0AVgYAvQgXAtARAuQATAuAxATQAwATAzgVQA0gUAZguQAXgugSgvQgSgugxgTQgXgIgYAAQgZAAgcAKg");
	this.shape_4.setTransform(42.309,26.4625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAJgDAKQgDgJAAgJQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAJgCAJQgEgKgGgJg");
	this.shape_5.setTransform(12.95,47.5,1,1,0,0,0,0,1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#651E1A").s().p("AgzAZIACgFQAPgVAegPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape_6.setTransform(41.35,18.0125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#651E1A").s().p("AgCABQgfACgVAJIgDgKQAYgNAfAAQAgAAAYANIADADIgEAHQgXgMggABg");
	this.shape_7.setTransform(72.05,5.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgOQAKgKASgHQARgIAPAAQAPAAAEAHQADAIgKAKQgLALgcgBQgbAAgMACIgJADQAAAAABgBg");
	this.shape_8.setTransform(71.8042,32.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_9.setTransform(58.2919,22.6803);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol26, new cjs.Rectangle(0,0,100,57.8), null);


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
	this.shape.graphics.f("#651E1A").s().p("AgzAZIACgFQAOgVAfgPQAbgOAbACIACAKQgXABgdANQgdALgPAWg");
	this.shape.setTransform(36.1,13.6625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#651E1A").s().p("AgCABQggACgUAJIgDgKQAYgNAfAAQAhAAAXANIAEADIgFAHQgYgMgfABg");
	this.shape_1.setTransform(66.8,1.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.498)").s().p("AguAUIAOgNQAKgKASgIQARgIAPAAQAPgBAEAIQADAIgKAKQgLAKgcAAQgbAAgMACIgJADQAAAAABgBg");
	this.shape_2.setTransform(66.5542,28.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#01090B").s().p("AicB0QgTgNgLgYQgKgZAEgWQADgXARgHQAQgGATAMQATAMAKAZQALAZgEAWQgEAXgQAHQgGACgGAAQgLAAgMgIgACQgTQgRgLgJgWQgKgWADgUQAEgVAOgGQAPgGARALQARALAKAXQAJAWgDAUQgEAUgOAHQgFACgGAAQgKAAgLgIg");
	this.shape_3.setTransform(53.0419,18.3303);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgZAAIAFAAQATAEAOgJQAIgFAFgHQgFASgOAKQgJAGgKAAg");
	this.shape_4.setTransform(71.75,10.4,1,1,0,0,0,0.4,-0.4);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgYAAIAFAAQASADAOgJQAIgEAEgHQgDASgQAKQgIAFgKABg");
	this.shape_5.setTransform(73.85,11.4,1,1,0,0,0,0.4,-0.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgZAIQAIACAJgCQARgEAKgPIADgEIAEAVQgHAHgLACIgIABQgNAAgMgIg");
	this.shape_6.setTransform(33.65,24.65,1,1,0,0,0,0,0.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgZAIQAHACAJgCQARgEALgOIADgFIAEAVQgIAHgLACIgHABQgNAAgMgIg");
	this.shape_7.setTransform(32.75,26.85,1,1,0,0,0,-0.1,0.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("rgba(0,0,0,0.498)").s().p("AAgAQQgOgPgSAAQgRAAgNAPQgHAIgDALQgDgIAAgKQAAgUANgQQANgPARAAQASAAAOAPQAMAQAAAUQAAAKgCAIQgEgLgGgIg");
	this.shape_8.setTransform(7.55,43.15,1,1,0,0,0,0.1,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol25, new cjs.Rectangle(3.1,0,72.9,45.7), null);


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
	this.shape.graphics.f("#49C9D6").s().p("Am6COIgagbQACAAAlgZQAkgYB3g1QB4g0BqAkQAzAQAeAVIAagNQAEglAag1QAxhmB5gwQB5gxArgJQArgKACgBIABAlQAFDshpBLQhpBNhpABQgUABgQgCQgKgFgJgJIgZAHQABATgEAPQgKANgPAOQhIBJiAAXQgPACgPAAQh1AAiSiTgAicArQg3AHgjAeQgjAgAEAlQAFAlAqAWQAqAVA2gHQA4gHAjgfQAjgfgFglQgFgmgqgWQgegPgmAAQgNAAgPACgAEgiYQgvAEgqAiQgsAigOAtQgOAsAYAeQAYAdAugDQAvgEAsgiQArgiAOgtQAOgsgYgeQgVgagnAAIgLAAg");
	this.shape.setTransform(46.9136,28.928);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol24, new cjs.Rectangle(0,0,93.9,57.9), null);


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
	this.shape.graphics.f("#000000").s().p("AlAJVQhygVg2gUQg3gVgggWQghgXgdgdQjUlfgEjpQANAXASAWQBHBRCDAbQAxAKBjANQBwAPCvATIBaANIIwhoQAWgwATg6QAohxAYhLQAUhCAJgiQAXhcgZhWQgIgXgJgUQCCCBBCCvQBCCwAHAfQAHAggDAqQgDApgVBOIgaBdIgrA3QgQAVgCAGIjXjNIm0BSIAHABIh1AeIgBFuIgFAvQgdgUgoAAQgpAAgeAgQgNANgHAOQg3gJhQgOg");
	this.shape.setTransform(85.3792,61.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("Ap/BbQALlBDFi6QDGi7EVABQEXAAC8CzQC8C0hVE1IgohLIjhjPInXB3IgBFuIgFAvQgcgUgpAAQgpAAgeAgQgfAfAAAnQAAAoAdAbQAcAbAlABIgxBuQmNi9AMlDg");
	this.shape_1.setTransform(101.7538,95.2874);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.1,1,1).p("AgCABIAFgC");
	this.shape_2.setTransform(100.275,108.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol23, new cjs.Rectangle(0,0,170.8,155.7), null);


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
	this.shape.graphics.f("#000000").s().p("Ak/CDQghh1A2g5QA3g8CDAgQBUAVAeADQAQgbAghAQA5hzBdARQBdARAcBMQAbBNgnBCQgoBChngYQhWgVg5gBQggApgrBUQgrBThfAKIgOABQhTAAgghsgAjlAGQgQAYgBATQgBATARAoIASAiQAcAaAZgBQAagCAUgPQAVgPAKgXQALgYAjg6IALgUQg/gcg+AAIgBAAQg9AAgRAYgACoiUQgWAGgQAQQgRARg3BKIgBAFQAeAOAyANQAyAMAegFQAegEAIgXQAHgYgIgYIgMgiQgKgYgWgMQgOgJgOAAQgHAAgHACg");
	this.shape.setTransform(33.2526,23.9207);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol22, new cjs.Rectangle(0,0,66.5,47.8), null);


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
	this.shape.graphics.f("#B8B4B5").s().p("AnJDBIgMgbIDwCUIAvB3gAF6ClIgmhSIBegpIBaCfgAoDA5QgSgxgNgrIDXDegAowhyIgGgFQgLg2gCgvIEPFbgAo0lnQALgnAVgiID4HwgAH/gjIgFh1IALgFIA7BEIgEACIABBbIAHATgADDgpIgQgVIgFgHQgogwg0gaQg3gdhEgGQBWhfB1g1IADACIAOAJQA0AoAsAtQBYBeAyB6IhWAlg");
	this.shape.setTransform(58.025,86.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8A8688").s().p("Am0g0IgGgHIAHgoIA6BtICOG6IgQAMQgPAMgNANQiokGALkXgAlKAWIhXikQAlhHAwg7IAAAAQBOAFA9AjQAuAaAkArIAGAIIATAZICbBJICuhjIBFA7IALAmIg1CoIi0g8IiMhTIj1DVgAkyBkIAYAsIDajEIgXgwgABIgkIAlBQICTAkIhaiegAD5kVIgLgPQgUhWg/hBQgWgXgcgUQBegHBNARIA6B9IBsBMIiGBCg");
	this.shape_1.setTransform(84.85,98.9351);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#938E91").s().p("ADYETQhOglhMgIIgagCIgBgBIAAAAIkooHIAwgBQAWACAhAQIC2EuIiEkTQAhAVAnAdIADAGIBeDBIg4ilQAoAiAmApIA+C4IgkiZQAsA3AoBBQBMB9gIBCQgDAUgJAOIAFAHIgmgTg");
	this.shape_2.setTransform(112.2339,29.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#7E7A7B").s().p("AkUENIg7huIgBgDIABgBIASgmIBYClIAjCdIA+EPIgCACgAjNFoIDajKIAXAxIjaDFgAqTD/IgIgTIC7CPgArVA5IgGgcIDqDsgArqiQQADgYAEgWIAAgDIEdGkgALoB9IjJiNIhshMIg6h8QAQADAQAFIAKAQIAXArIExETgAHJoNIAaAfIAlCagADXrHQAXAKAcARICEEUgAFVp0IADgBQASANASAQIA4Cmg");
	this.shape_3.setTransform(74.775,72.9625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#9C9899").s().p("Al6FiIgEgNIgPgNIgvh4IjxiTIgWgzICzB9Ii7iOIgQgoIC4CAIjXjeIgNguIAEAJIgBgGIgBgCIDkDOIjqjrIAEgEID7DxIkOlbQgCghACgeIEkFzIkdmlIAAAEIAEgfIADAAIEYGoIj3nxIARgaIFVIIIAFAHQgKEXCoEGQgeAdgUAgQhAhagmh5gAjyDDID0jVICNBSIC0A8IA1ioIgMgmIgGgSIgChcIAFgCICGhCIDJCOIBkBHQihhrg5ghIgCgCQjAAoAGBMQABAQAJAQIhFC6IjVhDQgGgRgRgJQgSgLgdAAQhBAWg2AuQgYAUgVAYQgmAqgdA3IA2CwQgMAKgKALIgdATgAgihzIgSgZIgHgHQgkgsgtgaQg9gjhOgFIAVgYIACgCQBFAGA3AcQAzAbAoAwIAFAGIAQAWICEBAIBVglQgyh6hYheQgrgug0goIgNgJIADgEIAhgJQBbgWBQgGQAcAVAWAXQA+BAAUBWIALAPIgKAEIAFB1IivBjgAK7h1IkxkUIgXgrIgIgPIAZACQBMAIBPAkIAmATIAxAmQBHAxAtA9QAtA9AEB+g");
	this.shape_4.setTransform(79.5679,97.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol21, new cjs.Rectangle(0,0,159.2,153.9), null);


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
	this.shape.graphics.f("#FF9900").s().p("AhOgCIA2gPIhIhCICKA/IgkAaIBbBOg");
	this.shape.setTransform(88.25,28.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("AA0FMQAAgagLgXQgMgXgHgDIgvg7Qg3hCglgYQgmgagCggIAFgcIAjAJQAgAIgMgHQgRgIgeg3Qgfg8gHguIgKhoIBzBoIgWgnQgdgzgigxQgjgzAChQIAIhFQE6HCAxAdQAfASgRB2QgJA7gOA3IgOCoIhWA5QgPh5AAgZg");
	this.shape_1.setTransform(19.6229,47.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AqKBbQAMlBDFi6QDFi7EWABQEWAAC9CzQC8C0gwEVIhOgrIjWjoIicAzIhVg+IgiBoIi1A3IgfGZQgdgUgoAAQgpAAgfAgQgeAfAAAnQAAAoAdAbQAbAbAmABIgyBuQmMi9ALlDg");
	this.shape_2.setTransform(72.6825,68.1374);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(0.1,1,1).p("AgCACIAFgD");
	this.shape_3.setTransform(70.175,81);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol19, new cjs.Rectangle(0,0,137.8,128.5), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhACqQAQg3gcANQg3gOAcgpQAHgVAHgNIgdgBQg1gDATgSIAbgQQANgKAAgNQgBgbhIgFQhJgGAQgpQAEgNANgPIALgMQACABCogXICogXQA8gEAkAnQAfAhgFAnQgIBAigB4QhtBTgaAAQgMAAAFgSgAjWiNIAAAAIAAAAg");
	this.shape.setTransform(24.5982,72.7222);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("AqFCbQALlCDFi6QDFi6EWAAQEWABC9CzQBxBsAcCPIibBbIi0i8QicBKkmBNIAKGCIgFAwQgNgKgRgFQgSgGgVAAQgpAAgeAgQgZAZgFAfIifBdQi+igAIjhg");
	this.shape_1.setTransform(86.1589,53.9999);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.1,1,1).p("AgCACIAFgC");
	this.shape_2.setTransform(84.075,73.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol18, new cjs.Rectangle(0,0,150.8,108), null);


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
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AgCACIAFgC");
	this.shape.setTransform(62.575,73.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9900").s().p("Al8ikICehIIB+BdIB/gdIARiKIBSgQIFIE2Ig4ASIh8hyIouC+IgZDMIiYAtg");
	this.shape_1.setTransform(79.325,51.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CC0000").s().p("AqJBbQALlBDFi6QDFi7EWABQEWAAC9C0QC8CzgwEVIhNgrIidiSInlCpIg3D/IgFAvQgdgUgoAAQgpAAgeAfQgfAgAAAnQAAAoAdAbQAbAaAmACIgxBuQmNi9AMlDgAjukBIhMHrICXgtIAZjLIIui/IB9B0IA3gUIlHk2IhTAQIgQCKIiAAdIh+hdg");
	this.shape_2.setTransform(65.0959,60.3499);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(0,0,130.2,120.7), null);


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
	this.shape.graphics.f("#261806").s().p("AhlAcQAGgbAVgUQAfgdAqAAQAqAAAfAdQAeAcAAAog");
	this.shape.setTransform(120.4155,69.9422,1,1,0,-15.9399,164.0601);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#261806").s().p("AhlAcQAGgbAVgUQAfgdAqAAQAqAAAfAdQAeAcAAAog");
	this.shape_1.setTransform(87.85,80.15,1.099,1.099,-15.8115,0,0,0.7,1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00BB2E").s().p("ApsEdQgehECGjSQCGjRFtiGQFriGD+DWIgFACIAMAFIABAAIASAQIgDBuQkCgijBBWQjBBUg1AaQg1AZh7BdQh7BcitCMgAjGinQAqgXArgTQgxARgkAZgAg9joIAugQIAbgKQgqAIgfASg");
	this.shape_2.setTransform(92.0198,94.2183);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#261806").s().p("ApCJFIABgBQALgQAGADQAAgBgIgFQAFgIAJgGIgTgDQgBAAAAAAQAAAAAAAAQAAABAAAAQAAAAABAAQgFALgDANIgageIgpgGIgKAIQABgEAEgFQgGAFgCAFQADgSAHACQAIgTAJgTQgUgEgTgCQgFgDgCADIAIgPQgQgEgSgBQgEADgEAGQgBgFAEgFQgFAFgBAHQAAgUAIAAIACgGIgVgKIgCgFIAjgTQAAAAAAAAQAAgBAAAAQAAAAAAAAQAAgBAAAAIgogHQgFgDgBABQACgGAEgGQgEgCgEgBIALgEIg8geQgDgEABgCIAmgZQgagOgXgOIAwgPIgzgjIA3gXQgPgogIgpQgCgDgQgIQgUgIAAgIIBfgFIhLg7IgJgEIAEgBQgEgEgDgCIAKAFQAqgNAvgKIhKhqQgOgEgbgOIAkAMIgCgDIAHAEQAnANAoALQgbglgaglQAsABAyADIgmhIQADgFAFAAQgDgOAAgQQgHhCAHAHIAiA0QAdArAHAGQADAEgBh3QAHh8AKAGQACAFATAqQAQAlAIAGQACAFAWhPQAchSAGAHQAtA8A5A/QADAFAsh3QA6h0AIAGQABAHAXAjIAdAoQABAEArg2QArg2ADAFQAVAmAdApQADADAxg0QAug1AEAHQABAEgFAnQgEAkAEAFQAEAFAwgvQAugvABAHIARAwQARAsAFAHQADADA9gaQA6gZADAIQADAEAOAnQALAmAGAFQADAEAqgIQApgMADAGQAFAFAYBBQAUA+AFAIQAFAEAqgiQAmgkADAGQAHAEANApQAOApADAEQAFAGAwASQAvAPAGAEQADAGgDASQgGASAEAEQAFAFAmAXQAlAUADAFQAFADgOAWQgPAUADAGQAFAGA8AZQALADAMAHQgTAHgQAJIgPAKIgVAQQgYgLgbgJQgCADAAACQACADAcAOIAbAPQABADgYAQQgZAOABAEQAEADApAOQAGAAALAEQgXAFgSAIIgUAIIgNAFQj+jVlsCFQlsCFiGDSQiGDSAeBEIgFgHIgBASQgGAJgEAMIgngwgALBA/IATgCIgBASIgSgQg");
	this.shape_3.setTransform(82.325,62.9588);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FF9900").ss(0.1,1,1).p("AgCAAIAFAA");
	this.shape_4.setTransform(240.25,15.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol16, new cjs.Rectangle(0,0,241.6,133.1), null);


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
	this.shape.graphics.f("#0033CC").s().p("AgWARIgcgUIAggPIALggIAXAYIAjABIgRAdIAKAhIgigGIgbAUg");
	this.shape.setTransform(37.975,16.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC33").s().p("AmGB6QFQiXgOi2QBVClFPgqIAnBGQmGABmGDlg");
	this.shape_1.setTransform(39.1,21.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol15, new cjs.Rectangle(0,0,78.2,42.5), null);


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
	this.shape.graphics.f("#51AD84").s().p("AkxBgQgUhpA4gxQA4gxB1AmQBKAXAbAGQARgXAkg2QBAhkBUAWQBTAWASBGQAQBGgpA3QgrA4hcgcQhNgZg0gEQgiAigvBHQgvBIhYACIgEAAQhUAAgThogAi2gDQgSAIgGAUQgFAVAKAVIAOAdQAKAUAUAIQAUAJASgJQASgJAGgWQAFgUgKgVIgOgdQgKgUgVgIQgJgDgIAAQgLAAgJAFgACoh2QgUAEgLASQgKASAGAWIAIAgQAGAVATAMQASANATgEQAUgEAKgSQAKgSgFgWIgIgfQgGgWgTgNQgNgJgPAAIgJABg");
	this.shape.setTransform(31.1319,19.9906);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol14, new cjs.Rectangle(0,0,62.3,40), null);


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
	this.shape.graphics.f("#2B6FBA").s().p("Ak/CDQghh1A2g5QA3g8CDAgQBUAVAeADQAQgbAghAQA5hzBdARQBdARAcBMQAbBNgnBCQgoBChngYQhWgVg5gBQggApgrBUQgrBThfAKIgOABQhTAAgghsgAjlAGQgQAYgBATQgBATARAoIASAiQAcAaAZgBQAagCAUgPQAVgPAKgXQALgYAjg6IALgUQg/gcg+AAIgBAAQg9AAgRAYgACoiUQgWAGgQAQQgRARg3BKIgBAFQAeAOAyANQAyAMAegFQAegEAIgXQAHgYgIgYIgMgiQgKgYgWgMQgOgJgOAAQgHAAgHACg");
	this.shape.setTransform(33.2526,23.9207);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13, new cjs.Rectangle(0,0,66.5,47.8), null);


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
	this.shape.graphics.f("#CC0000").s().p("AodCUIgLgHQCPAVCCglQEghTBphLIAAAAQAYgRAOgSIAAAAIAJgJIAAgBQBQhXDCAmQA0AKBCguIgLATQg5Aug3gKQi0gjhLBPIAAAAIgHAJIAAAAQgPATgbATIAAAAQhrBNkkBUQhHAUhHAAQg/AAg/gQg");
	this.shape.setTransform(70.65,92.5671);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AkQCFIAAAAQgUgQgQgVIgCgEIAAgFQAHgYAMgXIAAAAQAqhKBNgRQBOgQBEA1QAVAPAPAUIACAEIAAAEQgHAagMAXQgpBLhOAQQgTAEgSAAQg5AAg0gogAiCCWQBFgOAlhDQAKgTAGgVQgNgPgRgNIAAAAQg9guhFAOQhEAOglBCIAAAAQgKATgGAUQANAQARANIAAAAQA8AvBFgOgAB3AdIgsgQQgDgBgCgDQgCgDAAgDIADgPQAUhdA8gqIAAAAQA/gtBDAiQAOAHAMAJIAEAFIAAAFQgIA4gEANQgRA7g1AaIAAAAQgeAQgfAAQgYAAgZgJgACjiDIAAABQg3AmgSBUIgBAGIAkAMQAyASAtgYIAAABQAugXAOgyQADgNAHgwIgSgLQgYgMgYAAQgfAAgeAVg");
	this.shape_1.setTransform(84.5076,73.5021);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F52F30").s().p("AnNIbQhxgbg6jBQg7jABkkUQBjkVEChaQA1gSA4gJQBggBB2ACQB2ACC1BfQC1BgA/EbQBAEbhyAkQgmAVg8gLQi8gkhNBTIgHAJQgPASgaATQhpBNkiBTQhkAchNAAQggAAgcgFgAAUCVQhIAPgoBHQgLAXgHAXQAPATAUAQQBAAyBIgQQBKgPAnhHQAMgWAGgYQgPgTgUgPQgxgng3AAQgRAAgQAEgAFbAzQg5AogTBZIgDAOIAsAQQA2ATAxgZQAxgZAQg3QAEgNAHg3QgLgIgNgHQgbgNgaAAQgiAAghAXg");
	this.shape_2.setTransform(65.4992,54.4215);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12, new cjs.Rectangle(0,0,131,109), null);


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
	this.shape.graphics.f("#000000").s().p("AnxFtQg2kChJjNIhairQgPh3BwBrIEoEpQgDgFAHgRQAOglAuhRQAvhRB5hLQB4hLCTAhIjOlJQgPiMB7B8QAqAkBHBEQDdDUBoCKQBnCKBgDDQh6gshWBAQhWA/gbAgQgcAggKAnQgKAnhhgjQhhgkjdBxQjRCghZCzQhOhng2kCg");
	this.shape.setTransform(71.7114,72.6058);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11, new cjs.Rectangle(0,0,143.4,145.2), null);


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
	this.shape.graphics.f("#CC0000").s().p("AhnA3QgXgOgCgXQgCgWANgOQANgOACAuQABAvCChRQCChRgmBAQglBAguASQgtATgkACIgMAAQgdAAgTgLg");
	this.shape.setTransform(12.9902,6.6198);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10, new cjs.Rectangle(0,0,26,13.3), null);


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
	this.shape.graphics.f("#CC0000").s().p("AhWBPQgTgCgOgTQgNgTAIgZQAIgYAegXQAdgWAugRQAugQBGAYQBHAXiXAZQiXAYAdAjQAdAkgRAAIgBAAg");
	this.shape.setTransform(12.7706,7.9063);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9, new cjs.Rectangle(0,0,25.6,15.8), null);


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
	this.shape.graphics.f("#FF9900").s().p("AA0FMQAAgagLgXQgMgWgHgEIgvg7Qg3hBglgZQgmgagCggIAFgcIAjAJQAgAIgMgHQgRgIgeg3Qgfg8gHgtIgKhpIBzBpIgWgpQgdgygigyQgjgyAChPIAIhGQE6HBAxAdQAfAUgRB1QgJA6gOA4IgOCpIhWA4QgPh5AAgZg");
	this.shape.setTransform(19.6229,47.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(0,0,39.3,95.5), null);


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

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("A4wnHMAxhAAAQCWAAAACWIAAJjQAACWiWAAMgxhAAAQiWAAAAiWIAApjQAAiWCWAAg");
	this.shape.setTransform(173.5,45.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("A4wHIQiWAAAAiWIAApjQAAiWCWAAMAxhAAAQCWAAAACWIAAJjQAACWiWAAg");
	this.shape_1.setTransform(173.5,45.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(-2,-2,351,95.2), null);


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
	this.shape.graphics.f("#FF6600").s().p("AAHDYQiHgMgqgzQgpg0gdgsQgcgtgDg3QgCg4BehjIChgRQAwgFBEAXQAYAaAZAoQAZAogPAwQgjA1ADAgQACAaCRgKQh5Cfh/AAIgRgBg");
	this.shape.setTransform(27.1968,21.6918);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,54.4,43.4), null);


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


(lib.stopSign = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AkuEvQh+h+AAixQAAixB+h9QB9h+CxAAQCxAAB+B+QB9B9AACxQAACxh9B+Qh+B9ixAAQixAAh9h9g");
	this.shape.setTransform(48.9,48.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CE0000").s().p("AlZFbQiPiQgBjLQABjJCPiQQCQiPDJgBQDLABCQCPQCOCQABDJQgBDLiOCQQiQCOjLABQjJgBiQiOg");
	this.shape_1.setTransform(48.95,48.95);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_3
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CE0000").s().p("AhPF7IAAr1ICgAAIAAL1g");
	this.shape_2.setTransform(48.55,121.65);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_4
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.439)").s().p("AhUMeIAApwQiUgYhxhwQiQiOAAjLQAAjLCQiPQCPiQDKAAQDLAACPCQQCQCPgBDLQABDLiQCOQhzB0ibAWIAAJug");
	this.shape_3.setTransform(58.7,78.275);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.stopSign, new cjs.Rectangle(0,-1.5,107.7,161.1), null);


(lib.staticDog = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// MergedLayer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#865900").ss(1,1,1).p("ACokcIAAABQADAEACADADkh7QAKAkAJAqAgnB+QATAXAVAVQBFBBBnAmQAgAMAjgBAhwDAQAUAsAeAlAg8CbQAIgTANgKQAOgMAUgBAj2BpQAJgGAKgHQBRg/AEit");
	this.shape.setTransform(164.9,68.5037);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C30000").s().p("AAXB9QhVhtgXh5QAbgCAfgUQAZB4BYBoQgOAfgdAAQgKAAgKgDg");
	this.shape_1.setTransform(143.025,91.7724);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D00000").s().p("Ag2gHIgEgDIADgBQAtgWAKAgQAwgnALA4QgSAFgRAAQgqAAgkgcg");
	this.shape_2.setTransform(180.125,102.5054);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#343434").s().p("AhBAgIgGgDIgDgCIgBgBIgDgFQgCgGAAgLIABgHQACgGAIgEQAKgIANgDIAJgBQA6gJA1AGIAEABQABAAABAAQAAABAAAAQABAAAAABQAAAAAAABIgBADIgDACIgEAAIgXABIgWACIgLABQgRADgSAJQgJAEgFAEIgJAKIgFAHIgGAGQgFAEgFAAIgDAAgAAFgVIACAAIgCAAg");
	this.shape_3.setTransform(192.05,76.3891);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AiQBlQgSgYAAgoQAAgmAUgcQAVgcAdAAQAdAAAVAcQAUAcAAAmQAAAogXAYQgYAXgdABIgBAAQgcAAgRgYgAh4AGQgMAMAAAQQAAARAMALQAMAMAQAAQAQAAAMgMQAMgLAAgRQAAgQgMgMQgMgLgQAAQgQAAgMALgAAoAiQgRgYAAgmQAAgoAUgcQATgaAbgCIAEAAQAdAAAUAcQAVAcAAAoQAAAhgSAXIgGAGQgXAYgdAAIgBAAQgcAAgSgYgAA7guQgLAMAAARQAAAQALALQAMALAQAAQARAAALgLQAMgLAAgQQAAgRgMgMQgLgLgRAAQgQAAgMALgAh2AhQgEgEAAgHQAAgGAEgEQAFgFAGAAQAGAAAFAFQAEAEAAAGQAAAHgEAEQgFAEgGAAQgGAAgFgEgAA+gTQgFgEAAgGQAAgGAFgFQAEgEAGAAQAHAAAEAEQAEAFAAAGQAAAGgEAEQgEAFgHAAQgGAAgEgFg");
	this.shape_4.setTransform(173.275,53.3255);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#DC9300").s().p("ACFGiQhqgpg8hJQgfgkgTgsQATAsAfAkQguASgYAnQhZhpgZh4IASgMQBShAADitQgDCthSBAIgSAMQgfAUgbACQgvACgig1Qggg/gJhFQASAPAXAAQAlAAAagrQAbgsAAg9QAAg+gbgrQgMgUgOgLQAVgVAbgSQBZg5BXBgQAEAMAFAMIAFACQgCAmgwArIARBKIAAAAQAMhdA6gtQAngcA1AZQAghPB1BRQgig/gkAFQgmAEgUgGIgNgFQgCgXAEgWQAhg0A/gLQgMANAAAQQAAAeAoAWQApAVA5AAQAfAAAagGQASAeANAnQAUA3ADAuQgRAGgNASQgSAZAAAkQAAAXAHATQggAbgrgIQASAuA4AMQA3AMgHAUIgEgCIgTgEQgcgEgbABQgcgBgbAEQhEAKAPA4QARAzAqAvQAaASAXgBQAWACAagTIAQgUIgEAXQgMAxgnARQgeALgdABQgjABghgNQhmglhFhCQgWgVgSgXQANgLAUgCQgUACgNALQASAXAWAVQAMBdBQBCIAEAEQAzAoA/gQQANgEAOgGQACAQgJAIQgkAYgoAAQgYAAgbgIgAgfC7QAIgTANgLQgNALgIATgAgdiWQgVAcAAAoQAAAoASAYQASAXAcgBQAcAAAYgXQAYgXAAgoQAAgogVgcQgUgcgdAAQgdAAgUAcgAETgNQgIgrgKgkQAKAkAIArgACcjZQgVAdAAAnQAAAoASAYQASAYAcAAQAdgBAYgYIAFgGQATgWAAgjQAAgngVgdQgVgbgdAAIgDAAIgFgIIAAAAIAAAAIAFAIQgbABgTAagAghEwIAAAAgAgKCdIAAAAgADKj0IAAAAg");
	this.shape_5.setTransform(162.0142,65.3801);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#007200").s().p("AhnCGIgEgCQgGgMgEgMQggheAvh+QAIAIAMAFQAJAEAJABQg/B2AnBXIADAGIACAEQgDAOgKAAIgHgBgAAJBcIgBgLIAAgEQgBhoBfhrQAFALAJAJQAHAHAIAEQhQBGgOBJQgEAWABAXIABAGQgGAJgHAAQgGAAgHgIg");
	this.shape_6.setTransform(164.1728,25.0985);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#C28100").s().p("AmIDCQgHgxAEg0QAPhjBDhEQAOALAMAUQAaArAAA9QAAA9gaAsQgbArglAAQgWAAgTgPgAFcCRQAAgkATgZQAMgSARgGQAEA/gaAuQgJAKgJAIQgIgTAAgXgAC8h8QgpgWAAgeQAAgQAMgNQARgDASAAQBgALA1BYQgaAGgfAAQg6AAgogVg");
	this.shape_7.setTransform(161.4535,43.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AB4GlQgXACgagTQgqgvgRgyQgOg4BDgLQAbgEAcABQAbgBAcAEIATAFIAEABQApAQgMAtQgOAogdAmIgQAUQgXARgVAAIgEgBgABAD9IgKACQgMADgLAHQgIAFgCAGIgBAIQAAAKACAGIADAFIACABIACADIAGACQAHABAGgEIAGgHIAFgHIAJgKQAFgEAJgEQATgJARgDIALgBIAXgDIAWAAIAEAAIADgCIABgDQAAgBAAAAQAAgBgBAAQAAgBAAAAQgBAAAAgBIgFgBQgVgCgWAAQghAAgjAFgABqEBIACAAIgCABgAjPBvQgLgLAAgRQAAgQALgMQAMgMARAAQAQAAAMAMQALAMAAAQQAAARgLALQgMAMgQAAQgRAAgMgMgAjMA9QgEAEAAAGQAAAHAEAEQAEAEAGAAQAHAAAEgEQAEgEAAgHQAAgGgEgEQgEgFgHAAQgGAAgEAFgAgaA7QgMgMAAgQQAAgRAMgMQALgKAQAAQAQAAAMAKQAMAMAAARQAAAQgMAMQgMALgQAAQgQAAgLgLgAgYAIQgEAFAAAGQAAAGAEAEQAFAFAGAAQAGAAAFgFQADgEAAgGQAAgGgDgFQgFgEgGAAQgGAAgFAEgAgDl0QgDgHAAgMQAAgLADgHQACgIADAAQAEAAACAIQACAFABAIIAAAFQAAAMgDAHQgCAIgEAAQgDAAgCgIgAjXl4QgFgGgEgKQgEgLAAgIQgBgIAEgCQADgBAFAHQAEAEADAHIACAFQAEALABAIQAAAIgDABIgCABQgDAAgEgGg");
	this.shape_8.setTransform(181.949,48.4031);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#990000").s().p("ABHHiQgLgggtAWIgDABQhPhCgMhdQBFBCBlAlQAhAMAjgBQgbANAZAyQgOAGgNADQgLg4gwAmgABMmYIgCgFQgIgPAAgXQAAgVAIgQIABgDQAOgDASADIACADQAHAPAAATIAAADQAAAXgHAPIgEAGIgOAAQgIAAgHgBgABVnSQgDAIAAALQAAALADAIQACAHAEABQAEgBACgHQADgIAAgLIAAgGQgBgHgCgGQgCgIgEAAQgEAAgCAIgAiDmeQgMgMgIgUQgIgVABgRIABgEQALgHASgFIADADQAMAMAHASIABADQAIAUgBARIgBAHQgGAEgHABQgHAEgHABIgFgEgAiIneQgEACABAIQAAAJAEAKQAEAKAFAGQAGAHADgCQADgBAAgIQgBgIgEgKIgCgGQgDgGgEgFQgEgGgDAAIgBAAg");
	this.shape_9.setTransform(173.0132,54.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#009900").s().p("AisEFIgQhLQAvgrADgmQAPAGAEgTIgCgEIgDgGQApgfA4gDIAAAEIABALQAOARAMgSIgBgGIANAFQAUAHAlgFQAlgFAiA/Qh1hQggBOQg2gZgnAcQg5AtgMBegAhkh7QgJgBgJgEQgLgFgJgIQgKgKgGgOQgKgbALgaQALgaAbgKQAagKAaAMQAKAEAIAGQgRABgNADQgSAEgLAIQgfATAEAvQAcARAdgGQAIgBAHgDQAGgCAHgEQAKgFAMgIIgEAJQgMAagaALQgMAEgMAAIgKgBgABfiEQgIgEgHgHQgJgJgFgKQgGgOAAgPQAAgcAUgVQAUgTAdgBQAcABATATQAJAJAEAIQgQgFgOgCQgRgDgOADQgkAHgNAtQAVAaAdAGQAHABAIAAIAOAAQAMgCAOgEIgIAIQgTAUgcAAQgTAAgPgJg");
	this.shape_10.setTransform(167.75,27.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFDF").s().p("ACBAqQAIgPAAgXIAAgDQgBgSgHgPIgCgDQAOACAQAFQAHAOAAAQQAAAYgNARQgNADgMACIADgGgAAvAQQANgsAkgHIgCADQgHAQAAAUQAAAXAHAPIADAFQgegGgUgZgAijAiQgEguAegUIAAAEQgCARAIAUQAIAUANAMIAEAEQgHABgIAAQgVAAgVgMgAhOAcQACgRgIgTIgBgDQgIgSgMgMIgDgDQAOgCARgBQAMAKAGARQAIAUgGAVQgLAIgKAGIAAgHg");
	this.shape_11.setTransform(170.9518,8.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#865900").ss(3,1,1).p("AAOARQAHgHgCgVAgSAMQANgFgFgX");
	this.shape_12.setTransform(138.9972,132.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#C28100").s().p("AgoBRQADgGgCgNIAFABQANADAFAQQAGAPgFATIgCAFQgZgNACgbgAA0BSQgNgDgGgLQgHgMAEgMQADgNALgGQAFgDAFgBQAAAXAFASQADALAFAKIgFABIgKgCgAg4gkQgMgxADgiQAIgCAHACQAQAEAHAWQAHAWgHAaQgHAZgPAPIgHgfg");
	this.shape_13.setTransform(136.0855,121.6179);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#DC9300").s().p("AAmCWQAFgGAAgOIAAgJIAAAJQAAAOgFAGQgJAKgZgPQAKgEAAgNIgCgMIACAMQAAANgKAEQgIAEgSgHIABgFQAFgSgFgQQgGgPgMgEIgFAAQgBgXgKgtQAPgPAHgYQAHgbgHgVQgGgWgRgEQgHgCgHABQADglAVgTIByBLQgUBIABAxQgGABgEADQgLAHgEAMQgDANAGALQAHAMAMADQAIACAHgBIAEAGQAOAWgSATQgGADgGAAQgHAAgEgFg");
	this.shape_14.setTransform(136.6186,119.4863);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#865900").ss(3,1,1).p("AAUgIQgFgIgVgEAAHAWQgCgOgYgB");
	this.shape_15.setTransform(120.85,126.95);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#C28100").s().p("ABOA0QgFgEgNgCIACgFQAGgLARgBQAQgBARAKIAFACQgNAPgQAAQgIAAgIgDgAgnAlQgygBghgMQAAgIAEgGQAIgOAYgBQAWAAAYAMQAXANAKATIgggCgAA8gZQgLgGgEgNQgBgFAAgFQAXAFATABQAKAAAMgDQAAAIgEAHQgHALgMAEIgIABQgJAAgIgFg");
	this.shape_16.setTransform(108.25,127.7087);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#DC9300").s().p("AAABFQgJgTgXgNQgXgNgXAAQgXABgJAPQgDAGgBAIQgigNgOgZIBnhbQA/AmAxANQgBAFACAFQADANAMAFQALAHANgDQAMgEAHgKQAEgHAAgIIAHgBQAZgJAOAXQADAQgLAFQAHALgUAUQABAKgLAQIgFgCQgQgKgRABQgQABgHALIgCAFQgVgFgvgCgACNAsQgCgOgZgBQAZABACAOgACaANQgFgIgWgEQAWAEAFAIg");
	this.shape_17.setTransform(107.424,124.725);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#DC9300").s().p("AASBKQgEgUgPgQQgTgTgYgDQgPgCgLAGQgzgugchIQASAQAUAPIADACIgCADQAEAOANANQAMANAPAEQAOADAHgHIABgCIABABQBZAwBoAMIgZA+Qg7gGgwgTg");
	this.shape_18.setTransform(64.425,99.825);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#C28100").s().p("AgYAQQAMgGANACQAYADATATQAQAQAFAUQgzgUgmgigAgUgWQgOgEgNgNQgNgNgEgOIACgDQAfAYAhARIgBACQgEAFgIAAIgJgBg");
	this.shape_19.setTransform(59.775,100.225);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#DC9300").s().p("AjuCBQAHgjATgdQAfgtA0ANQBlAaATBiIguAUQhmgFhRgrgADViAQAJgqArgFQAwgGAwAcQADBLhoBSQhDgxAUhTgAlTgUQgPgBgFgNQgCgLABgLIAAgHQACgaAOgZIAGgKIAKgMQAPAVASAJQAMAGAogNIABAAQgKApggAcQgSAQgRAFQgIADgIAAIgEAAg");
	this.shape_20.setTransform(109.4729,113.0213);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#004E00").s().p("AjsB4QgUgBgFgRQgDgQAAgPIAAgIIAAgBQADgaANgcIAGgLQAKgSALgLQAUAcAXALQANAGAZgJIASgHQABAJgBAJQgFArgkAeQgXAVgWAHQgMAEgLAAIgFAAgAjnAEIgGAKQgOAZgCAZIAAAHQAAAMACALQAEANAPAAQAKABAKgDQARgFASgQQAggcALgpIAAgBIAAgBIgCABIAAAAQgoAOgMgGQgSgJgPgVIgKAMgAAEA3IgEgEQAiARAfgBQAbgBASgeQAkgfAMgnQARgdAbAWQgTgIgMAWQgNAogjAfQgTAdgbACIgDAAQggAAgmgUgABDgTIAGADQAJAGAFAIIgFAMQgCgRgNgMgADXggQAFgYgNgNQgFgEgHgDQALgDAKACQAJABAHAHIgEgBQgJgBgLADQAGADAFAEQAOANgHAbIgLgLgAD5g3IgBgCIAAgHQABgOgFgHIgDgEQgEgGgIgDIgBgBQAEgLAVANQgCgNgLgJIAEABQATALACASQgUgNgFALIACABQAHADAFAGIACAEQAFAHAAAOQABAOgGAEQgBgIgGgJg");
	this.shape_21.setTransform(98.75,100.1833);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#009900").s().p("AhvCdQg8gQgjA1QgVAegIAlIgegUQgtgggmguQgWgdgDggQgIhLBYhiIAMgMIAKAUIgDAEQgUAeALAQQALAPAkgHQAkgIAogcQAogbAUgeQAUgegLgRQgLgQgkAIIgIADQgMgOgLgKQAugfA1gZIALAYIgCADQgWAeAKAQQAKARAkgHQAkgFApgZQApgaAWgdQAWgegKgQQgEgGgFgCQDRAFAyD6IAAACQgxgYgxAGQgxAGgLAvQgVBcBDA3QhWBBiYBGQgZhmhvgdgAlNAGIgGANQgNAbgDAbIAAABIAAAIQAAAPACAPQAGARAUABQANABAPgEQAWgHAXgVQAjgeAGgrQABgJgBgKIgSAHQgZAKgNgGQgYgMgTgcQgLAMgKAQgAhigGQgeAoAeAYIAIAEIAEAEQAnAVAigCQAagBATgdQAjggAMgnQANgWATAIIAMAMIAAgEIAMALQAHgagOgNQgFgEgHgEQALgDAKACIAEABIAFAHQAGAIABAIQADgDABgIIABACQAGAJABAHQAFgDAAgPQAAgNgFgIIgDgDQgEgHgIgCIgBgBQAFgMAUAOQgCgSgTgLIgEgBIgJgGQghgMggAeQgkAiANAVIgBAAQgnATgPAeQgGgIgJgFIgFgDIgHgFQgOgHgOAAQgUAAgUAOgAjjAZIAAgBIACAAIgBAAIAAABg");
	this.shape_22.setTransform(107.8918,99.1);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#007200").s().p("AieCqQg0gNgfAtQgTAdgHAjIgNgIQAIgkAVgeQAjg1A8AQQBvAcAaBmIgTAJQgThihlgagACsAEQALgvAxgGQAxgGAxAYQACAHAAAIQgwgcgwAGQgrAFgJApQgUBTBDAyIgNAKQhDg4AVhbgAiHA8IgIgEQgegYAegoQAigZAiARIAHAGQAMAKACATIAGgNQAQgeAmgTIABgBQgMgUAjgiQAggeAhALIAJAHQALAJABANQgUgOgEAMIABAAQAIAEAEAGIADAEQAEAHAAAOIAAAHQAAAIgEADQgBgIgGgJIgFgGQgHgHgKgCQgJgCgLADQAHADAEAFQAOAMgFAYIgBAEIgMgMQgcgXgQAdQgNAngiAgQgTAdgbABIgDAAQgdAAgggPgAlIgPQgLgQAUgfIADgDQAIASAFAUQBcgNAvhKQgNgVgOgSIAIgCQAkgIALAQQALAQgUAfQgUAegoAbQgoAcgkAIQgLADgJAAQgTAAgIgLgAh2ifQgKgRAWgdIACgDQAHASAFAVQBcgJAyhHQgJgSgLgQIgFgGIAIgCQAagEAMAGQAGADADAFQAKARgWAdQgWAegpAZQgoAZglAGIgRACQgVAAgIgMg");
	this.shape_23.setTransform(112.3548,99.3196);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#CC0000").s().p("AhrCKIgKgUQgIgOgJgNQgpg5hGggQgcgNAlgIQCLghBYBMIAEADQAKAKAMAOQAOARANAWQguBJhcAOQgFgVgIgSgABogEIgLgYQgGgNgIgMQglg6hEglQgbgPAmgGQCMgaBUBSQANANAMAPIAFAHQALAPAJASQgzBGhcAJQgFgUgHgSg");
	this.shape_24.setTransform(91.4969,78.8976);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#007200").s().p("AgCAgQgcgHgSgNQgRgMACgLQADgLAWgDIACAAQgFALgGAKQApAiAzgIQAEgOACgMIAFADQARALgDAMQgCALgWADIgNAAQgQAAgTgEgAjYAYQgcgGgSgNQgRgMACgLQADgMAWgCIACgBQgFALgGAKQApAjA0gIQAEgPACgMIAFADQARAMgDALQgCALgWADIgNABQgQAAgUgFgAChAHQgVgHAAgMQAAgLAUgJIACgBQgCAMgEAMQAyAWAvgUQABgPgCgNIAFACQAVAHAAAMQAAALgUAIQgUAIgdABIgDAAQgaAAgTgHg");
	this.shape_25.setTransform(37.76,117.245);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#CC0000").s().p("AgrA+QAHgKAFgLIAIgYIACgHQAJgngNgsQgFgSATAOQA3AnALA0QACANAAANIgBAWQgCANgFAPIgSABQgoAAgigdgAkBA3QAHgKAFgLQAFgNAEgOIABgEQAJgngNgtQgFgRATANQA6ApAJA3QACALAAAKIgBAXQgCANgFAOIgSACQgpAAgigdgAChA5QAEgMABgLQADgQgBgQIAAgBQgBgogYgnQgKgQAWAIQBCAZAYAzQAFAKADAJIAEAWQABAOAAAPQgXAKgXAAQgZAAgagNg");
	this.shape_26.setTransform(37.3313,110.4546);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#009900").s().p("Am1gBQgVhAB+gBQgDANgGAOIgDAAQgVADgDALQgDALASANQASAMAbAHQAcAHAWgDQAVgDADgLQADgLgSgMIgEgDIABgXQAAgLgBgKQBDAGBEAAIgJAYIgDABQgVACgDAMQgDALASAMQASANAbAGQAcAHAWgDQAVgDADgLQADgLgSgMIgEgDIABgWQAAgOgCgMQA4gEA4gIQABAQgDAQIgCABQgUAIAAAMQABALAUAHQAUAIAdgBQAdAAAUgHQAUgJgBgMQAAgLgUgIIgFgCIgEgWQgDgLgFgKQB7gZB6gwQBoBtiABCQhXBmihAVQh8AThiAAQkbAAg2igg");
	this.shape_27.setTransform(46.9052,117.8882);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#865900").ss(3,1,1).p("AAOARQAHgHgCgVAgSAMQANgFgFgX");
	this.shape_28.setTransform(142.9472,124.2);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#C28100").s().p("AgoBRQADgGgCgNIAFABQANADAFAQQAGAPgFATIgCAFQgZgNACgbgAA0BSQgNgDgGgLQgHgMAEgMQADgNALgGQAFgDAFgBQAAAXAFASQADALAFAKIgFABIgKgCgAg4gkQgMgxADgiQAIgCAHACQAQAEAHAWQAHAWgHAaQgHAZgPAPIgHgfg");
	this.shape_29.setTransform(140.0355,113.0679);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#DC9300").s().p("AAmCWQAFgGAAgOIAAgJIAAAJQAAAOgFAGQgJAKgZgPQAKgEAAgNIgCgMIACAMQAAANgKAEQgIAEgSgHIABgFQAFgSgFgQQgGgPgMgEIgFAAQgBgXgKgtQAPgPAHgYQAHgbgHgVQgGgWgRgEQgHgCgHABQADglAVgTIByBLQgUBIABAxQgGABgEADQgLAHgEAMQgDANAGALQAHAMAMADQAIACAHgBIAEAGQAOAWgSATQgGADgGAAQgHAAgEgFg");
	this.shape_30.setTransform(140.5686,110.9363);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f().s("#865900").ss(3,1,1).p("AAUgIQgGgJgUgEAAGAWQgCgOgXgB");
	this.shape_31.setTransform(117.65,117.5);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#C28100").s().p("ABNA0QgEgEgNgCIACgFQAGgLARgBQARgBAQAKIAFACQgNAPgQAAQgIAAgJgDgAgoAlQgxgBghgMQABgIADgGQAJgOAWgBQAYAAAXAMQAXANAKATIghgCgAA8gZQgLgGgDgNQgCgFABgFQAWAFATABQALAAALgDQAAAIgFAHQgGALgNAEIgHABQgJAAgIgFg");
	this.shape_32.setTransform(105.05,118.2587);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#DC9300").s().p("AAABFQgJgTgXgNQgXgNgXAAQgXABgJAPQgDAGgBAIQgigNgOgZIBnhbQA/AmAxANQgBAFACAFQADANAMAFQALAHANgDQAMgEAHgKQAEgHAAgIIAHgBQAZgJAOAXQADAQgLAFQAHALgUAUQABAKgLAQIgFgCQgQgKgRABQgQABgHALIgCAFQgVgFgvgCgACNAsQgCgOgZgBQAZABACAOgACaANQgFgIgWgEQAWAEAFAIg");
	this.shape_33.setTransform(104.224,115.275);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("rgba(0,0,0,0.498)").s().p("AnyBIQjPgeAAgqQAAgpDPgeQDOgdEkAAQElAADPAdQDOAeAAApQAAAqjOAeQjPAdklAAQkkAAjOgdg");
	this.shape_34.setTransform(104.525,128.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#DC9300").s().p("AB4IKQhqgpg8hJQguASgYAnQgSAogtgMQhWhtgXh6QgvACgig1Qggg/gJhGQgHgxAEgzQAOhkBDhEQAVgVAbgSQBZg5BXBgQggheAuh/QgKgKgGgPQgKgaAMgaQALgaAagKQAagKAaALQAKAFAIAGQALALAGAQQAJAVgGAVIgEAKQgLAagaAKQgRAHgQgDQg/B3AmBXQApgfA4gDQgBhpBehrQgGgNAAgPQAAgdAUgUQAUgUAdAAQAcAAAUAUQAIAIAEAJQAIAPAAARQAAAXgNARIgHAIQgUAUgcAAQgTAAgPgJQhQBGgOBKQAhg0A/gLQAQgDATAAQBgALA0BYQASAeANAnQAUA3ADAuQAEA+gbAuQgIAKgKAIQggAbgrgIQASAvA4AMQA3AMgHAUQApAPgMAtQgOAogdAmIgEAXQgMAxgnARQgeALgdABQgbANAZAxQACAQgJAIQgkAZgoAAQgZAAgagJg");
	this.shape_35.setTransform(163.3294,54.9551);

	this.timeline.addTween(cjs.Tween.get(this.shape_35).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.staticDog, new cjs.Rectangle(2.9,1.9,202,137.2), null);


(lib.star = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFE607").s().p("AgbAnIg6gHIAhgvIgLg4IA3AQIAygcIACA5IAqAnIg2ATIgZA0g");
	this.shape.setTransform(8.575,8.425);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.star, new cjs.Rectangle(0,0,17.2,16.9), null);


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


(lib.flatguy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC8F2A").s().p("ABwDZIgGACIgCgEIgBAAQgFgZADgEIgLgeQgFgHgDgOIgGgTIAKg2QALg4gBgIQgBgMgEgFQgFgHgRAIQgQAHgdgTQgcgTgMgRIAHAdQgtgIgXgjIgaATIgEgnIgfAOIAEgXQgmASgqgZQgaAZgfBNIgEgKIgPgmQgBggAHglQACgPAFgNIAAACQAygGAtACQBCAEA4AZQBcApAaANQAZAMA7AsQAoAdAxAnIA2ArIAHgKQgvB9iFANIACAGgAAdjZIgNgFQAUAEAQAJIgXgIg");
	this.shape.setTransform(56.8438,55.175);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.498)").s().p("AjxA8QhkgZAAgjQAAgiBkgZQA1gNBBgGIgBAGIheAxQgaAKgHAQIAGAIQAQAWAcAAIAHAAQATgCAhgEIAhgHQA+gLAnABIACAAIAAgBQAVgMgHgfQgFgZAAgYQBdAABKALIAAANIhVA/QgZAOgEASIAHAHQAUAUAcgFIAHgCQASgEAggKIAfgMQA8gVAmgGIACgBIABAAQAQgOgHgXQAhAQAAATQAAAjhkAZQhkAYiOAAQiNAAhkgYg");
	this.shape_1.setTransform(40.325,198.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#6633CC").s().p("AB9EGQgEgPgCgBIgBAKIgBAKIgJgSQgBAagBAAQgCAAgNgkQgEAfgCAAQgCAAgEgaIgCADIgKAMQgBABgDhDIAAAAIgjjhIgegEIgBAFIgvDCIgDAJIgQBJIgCgKIgCgHQgDgFgIAOQgIAOgBgBIgHgcIgJANQgIANgBgCQAAACgGgSIgGAPIgMgTIgIANIgHANQgBAAAAgRQAAgQgBgCIgEAKIgEAIIgEgTQgHAZgBAAQgCgBgEglQgJAZgEADIgBAAQgCgBAEgaIgQALQgBABAOhBIAAAAIAZjpQACggAOgXQgHgOgDgPQgKgxABg+IABAAIF1AAQAGAWAHAUQADBFgOAyQAFAKABANQACAgAAAcIAEDGIABAKIADBLQgFgLgEgEQgCgCgDAEIgDAJIgFAPIgOgZQgBAAgFAPQgEAOgBgBIgKgNIgCAPIgRgPIgEAOIgEAPQgBgBgEgQg");
	this.shape_2.setTransform(49.9717,157.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00B32C").s().p("AANCGIgBAAIgCAAIgJgDIgygsIgSgZIAAgBQgJgbgCgaQAQANAUgBIAIgBQgSgCgOgPQgIgHgFgKQABgxAXgtQAFgDAGgBIgJAAIAAAAIAOgWIABABIBgBgIADAEIAQAWIADAFQgHgHgJgEQgXgMgWAKIgHAEQASgFASAJQAKAFAIAHIgUAIIgaCAIAAAAIgHgCg");
	this.shape_3.setTransform(33.9,89.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC0000").s().p("AAVAgQgRgBgWgJQgWgJgSgeQgSgfA/AnQA+AmAAgWQABgWAHAHQAGAHgBAKQgBALgLAHQgJAFgNAAIgHAAg");
	this.shape_4.setTransform(42.4007,70.8825);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D17E22").s().p("AASAJQgFgBgNAAQgNAAgFgFQgFgEABgEQACgEAHAAQAIABAHADQAJAEAFAEIAGAHQABAAAAAAIgFgBg");
	this.shape_5.setTransform(39.9577,60.395);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#01090B").s().p("AA7A7QgIgEgCgKQgBgLAEgMQAFgMAJgGQAKgFAIACQAHAEACAKQACALgFAMQgFAMgJAGQgGAEgGAAIgFgBgAhUgGQgGgDgCgJQgCgKAFgLQAEgLAJgFQAIgFAHADQAHACACAKQACAKgGALQgEAKgIAGQgGADgEAAIgGgBg");
	this.shape_6.setTransform(46.45,55.5938);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF9966").s().p("ABWA7QgKgKAAgOQAAgOAKgKQAKgKANAAQAOAAAKAKQAJAKAAAOQAAAOgJAKQgKALgOAAQgNAAgKgLgAiGgKQgHgKAAgPQAAgOAHgKQAGgKAKAAQAJAAAGAKQAHAKAAAOQAAAPgHAKQgGAKgJAAQgKAAgGgKg");
	this.shape_7.setTransform(43.95,65.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#00B02B").s().p("AA8DgIgOgbQgIgUgFgVQgHgcgCghQgNARg5hmIgFgIIgFgKIgOgaIAHAGQAVAPAXgHIAIgCQgSABgRgLQgVgPgHgbQgIgbAMgYQAIgSAQgJIgIACQgXAHgKAXQgIARACASIgHgTQgNgqAKgQQAUgfATgXQAOgSAuATQAMAGAQAIQAoAWAXBQQATA7ACA4QADA6gOA5QgOAIgHAQQgLAXAHAaIgLAWIgBgCgABFgdQAPAVgCAbQgDAcgSASQgOAPgSACIAJABQAXACASgTQASgSACgcQACgbgPgVQgOgUgYgCIgJgBQASAFAMARg");
	this.shape_8.setTransform(66.3341,114.0372);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#651E1A").s().p("ABLAXQgOgFgLgBIACgFQAMgBAOAHQAPAHAHALIAAACIgDACQgHgKgPgHgAhGghQgQAAgLAFIgCgDIACgBQALgHAQAAQAPAAALAHIgBAEQgKgEgPgBg");
	this.shape_9.setTransform(47.075,50.75);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#261806").s().p("AD/ElIgBgJIgCADQAIgSgQgmQgNgggdgtQgYgmgoghQgggbgrgXQgtgYg3gUQiLgzhrA3QgbANgZAVIgGgDIgJgEQgJgDgLgDIAIgCQAUgGACgCQAAgCgMgGQgLgIAAgBIANgHIAOgIIgBgDIgYAKIgKgIIgHgFQgIgEgJgEIALgEQAdgMACgDQACgDgHgKQgHgKACgCQACgCARgKQATgLACgCQACgCgDgJQgBgIABgDQADgCAWgIQAYgIACgDIAIgWQAHgUADgBQACgDASARQAUAQACgBQADgEAJgeQAMgfACgDQACgDATAGQAVAEACgCQACgDAGgSIAHgVQACgDAcAMQAdAMACgBIAKgZIAIgXQABgDAWAWQAXAXACgCQABgDAAgRIgDgVQACgDAWAZQAXAZACgBIAYgmQABgDAVAbQAVAaAAgDIAPgTQAKgRAAgDQAEgDAdA4QAVA5ABgCQAcgeAWgeQACgDANAoQAMAmABgDQADgDAHgRIAKgXQAGgDADA8QAAA5ABgCIARgYIARgZQADgDgDAgIgBAOQAAAAABABQAAAAABAAQAAAAAAABQABAAAAABIgSAjIAtgCIgaAjIAngLIADgCIgBABIASgGIgUAJIgkAyQAXAFATAHIAFgCIgCACIABAAIgEACIgkAdIAtACQAAAEgJAEQgIAEgBABQgDAUgIATIAaAMIgYAQIAXAHIgYAOIASAMQABABAAAAQAAAAgBABQAAAAAAAAQAAABgBAAIgcAOIAFACIgEACIADAGQAAAAAAAAQgBAAAAAAQAAAAgBAAQAAAAgBABIgTADIAAABIARAJIgBACIgKAFIABADQADAAABAKQAAgEgDgCIABAFIgDgFQgJABgIACIAEAHQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAAAIgTADIAIASQADgBABAJIgCgEIABADIgFgEIgTAEIgNAOIgEgMIAAAAIgJABIAHAHIgDADQACgBAFAHIABABIgTAXQgCgGgDgEgAhQBZQAHgVATgKQATgLAWAGQAUAGAMAUQAIANgBAPgAjpAhQAFgMANgHQATgJATAFQAUAGAKARQALARgGAUgAlcAdIAJABIgIAIg");
	this.shape_10.setTransform(63.65,30.3039);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#009C27").s().p("AEbF8QgVgPgHgbIAAgCQgHgaALgWQAHgRAOgIQAFgDAHgCIAIgBQgQAIgJATQgKAWAHAcQAHAbAVAPQAQALATgCIgIADQgHACgHAAQgQAAgOgKgAhADrQgJgJgCgNIAAgHQACAJAHAHQALAJAMAAIAqAAQALAAAJgJQAEgFACgFIABgGIABACIABgBIABAFIAFAKQAIAIANAAIApAAQANAAAKgJQAIgHADgJIAAAGQgCAOgLAJQgKAIgMABIgqAAQgLAAgIgJQgFgFgCgIQgCAIgGAFQgJAJgLAAIgpABQgMAAgKgJgADdDXIgJgBQASgCAOgOQASgTADgcQABgcgPgVQgMgRgRgEIAJAAQAXACAOAVQAPAUgBAcQgCAcgTATQgQAQgUAAIgEAAgAhKCVQgLgMgCgRIgBgJQAEAMAJAJQALAMAOAAIAwgBQAMAAALgMQAFgGACgGIABgJIABAEIABgEQAAAEAAAFIAHAMQAJAMAOAAIAwAAQAMAAAKgJIAFAJIgEAEQgMALgOABIguAAQgNAAgKgLQgFgHgDgKQgCAKgGAHQgKALgNABIgvAAQgOAAgLgLgAB3BnIgHgFQgPgOgFgXIgEgMIgUAAQgPAAgLgPQgHgKgDgNQgCANgIAKQgMAPgOAAIg2AAQgQAAgNgOQgOgQgDgXIgBgMQAEAQALAMQAOAPAQABIA4gBQAQAAALgQQAGgIADgIIAAgLIABAFIABgFIABALQADAIAEAJQAMAPAPAAIAMAAIAHAUQgCgTAJgRQAKgWAXgGIAHgCQgQAIgHASQgMAXAIAbQAGAbAVAPQASAMARgCIgIADQgGACgHAAQgPAAgPgLgAjbhrIgGgFQgSgSgCgcQgCgcAPgVQAOgVAYgCIAAAAIAJAAQgHACgFADQgKAFgIALQgPAVACAcQABAQAHAMQAFAKAHAIQAPAPASACIgIABIgFAAQgRAAgOgLgAhciAQgTgJgSAEIAIgEQAWgKAXAMQAIAFAIAGIADADIgBAAIgQAGQgJgIgJgFgAkDkhQAIgYgMgaQgMgagXgLQgSgJgSAFIAIgFQAWgJAWALQAYAMALAZQALAagIAYQgGAZgVAKIgIADQAPgLAFgUg");
	this.shape_11.setTransform(48.05,100.7834);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#00BB2E").s().p("AAENqIgGgGQADgTAYgNIBVhBIABgNIADhfIACgDQAEAaACAAQACAAAEgeQANAjACAAQABAAABgaIAJASIABgKIABgJQACAAAEAQQAEAQABAAIAEgOIAEgPIARAPIACgPIAKAOQABABAEgPQAFgPABAAIAOAZIAFgOIADgJIgCALQgFAgADAfQADAeALAeIADAHQAHAXgRAPIAAABIgDAAQglAGg8AWIggALQgfAKgTAFIgGABIgLABQgVAAgQgQgAkxNKIgGgHQAHgSAbgJIBegyIABgGQAIglANhEQAEgDAJgZQAEAlACABQABAAAHgZIAEAUIAEgJIAEgJQABABAAAQQAAARABAAIAHgNIAIgNIAMATIAGgPQAGASAAgBQABABAIgNIAJgNIAHAcQABABAIgOQAIgOADAFIACAHIgEAKIgEANQgKAfgCAeIgBAMQgBAYAGAaQAHAegWANIgBABIgCAAQgmgBg/AMIghAGQggAFgUABIgGAAIgBAAQgcAAgQgWgAF7GHIgPg0IgHgCQgMgEgIgIIgBgBIgKAhQgGABgEgFQgFgGAIggIACgIIAAgHQgBgFABgFIAGgMQgpgbgZgqIALgWIABACQAHAbAVAOQAUAPAXgGIAIgDQgSACgRgMQgVgPgGgbQgIgbALgXQAJgTAPgIIgIACQgGACgFADQAOg5gDg5IADAhQBQBVgDCBIARALQAIAFAGALQAFALAEABQAeAKADAIQACAGgFAFIgngLIgBAAIAAADIAEACIAHAGQAaATAAAIQAAAHgGACIgogaIgBABIACAEIAEAIQANAegEAHQgEAGgGgBIgUgkIAAgCIgBAAQgDABgEAAIABAHQAHAhgFAFQgDAEgEAAIgDgBgAiMCLQAIhlAJg+IAVhpIAAAAIAZiAIAUgIIAQgFIABAAQAQgFAPgDIgFAFQgSATAEASQAGATAYAGIAIACQAWAEAbgHQAdgJASgRIAAglQAtAKArAaIABAHQgtgTgPASQgTAXgUAfQgKAQANAqIgMAAQgQAAgLgQQgFgIgCgJIgBgMIgBAFIgBgFIgBAMQgDAJgFAIQgMAQgRAAIg2AAQgRAAgNgQQgLgMgEgRIABANQADAXANAQQAOAPAPAAIA2AAQAPAAAMgQQAHgJADgNQADANAGAKQALAPAQAAIAUAAIADAMQAGAWAOAOIAOAaIAGALQgKAIgMAAIgwABQgOAAgJgMIgHgMQAAgFgBgFIgBAFIAAgFIgBAJQgDAHgFAGQgKAMgOAAIgvAAQgOAAgLgLQgIgKgEgMIAAAJQADARALAMQALAKAOABIAugBQANAAAKgKQAHgIACgJQACAJAGAIQAJAKAOAAIAugBQAOAAAMgKIAEgFQA5BlANgRQACAhAHAcgAg6A/QADANAJAKQAKAIAMAAIAoAAQAMAAAJgJQAGgGACgHQACAHAFAGQAIAIALABIAqgBQAMAAAKgJQAKgJACgNIABgHQgDAJgIAIQgKAIgNABIgpAAQgNAAgIgJIgGgJIAAgFIgBABIgBgDIgBAGQgCAFgEAFQgJAJgMABIgpAAQgNAAgKgJQgHgHgDgKIAAAHgAkKleQhQgsggiaIgUgIQgIgEgHgKQgIgJgDgBQghgFgDgHQgDgGAEgFIAoAEIAAgEIgEgBIgIgEQgdgOgBgIQgBgHAFgDIAsASIABgBIgDgEIgFgHQgSgbADgIQACgGAHAAIAaAgIAAACIAAAAQAEgCAEAAIgDgIQgNgeAFgGQAEgGAGABIAXAxIAHAAIAAgBIAAABQANACAJAHIABABIAEgiQAGgDAFAFQAGAEgCAhIgBAJIACAHQACAEgBAFIgEANQBcApAhCCQARAGASAMIgOAWQgXABgOAVQgPAVACAcQACAcASASIAFAFQADAaAIAbQgkg1gnhdgAkYoNQAXALALAaQAMAZgHAZQgGATgOALIAIgDQAVgKAGgYQAIgZgMgZQgLgagXgLQgWgMgWAKIgIAEQAGgBAGAAQAMAAAMAGgAjSk1QgCgcAPgVQAIgLAKgGQgXAtgBAxQgGgNgBgPgAFRouQgygogngdQg7gtgagMQgZgMhegpQg2gZhDgEQgtgDgyAHIAAgCIgBgzIAIgIIABAAIAGgCIgDgBQAZgVAbgOQBqg3CLAzQA4AVAtAYQAqAXAgAbQAoAhAZAmQAdAtANAgQAQAmgIASIgdApIgHAKIg1grgAB2sbQgTAKgGAVIBrASQABgPgIgNQgMgUgVgGQgIgCgIAAQgNAAgNAHgAgptHQgNAHgGAMIBbAlQAFgUgKgRQgKgRgTgGQgHgCgHAAQgMAAgMAGgACHs3IAWAIQgPgIgVgEIAOAEg");
	this.shape_12.setTransform(46.2665,115.7048);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F2B05C").s().p("AACD/IgHgBQgZgGgGgTQgEgSASgTIAFgFQAJgIAKgFIAAgwIgLgCIhpgwQgngfgQgfQghgvADgzIAAAAIAAgDQAIgqANgjIAFAKQAehNAagZQAqAZAmgSIgDAXIAegOIAEAnIAZgTQAYAjAsAIIgHgdQANARAdATQAcATARgHQARgIAFAHQADAFABAMQABAJgKA4IgLA2IAHATQADANAEAHIALAeQgCAEAFAZQgrAggwANIgGABIgDABIgBAAIgCBDIAAAmQgSARgdAIQgRAFgPAAQgJAAgIgCgAhoAAQASAeAWAJQAWAJASABQASABAJgGQALgHACgLQAAgLgGgHQgGgHgBAXQAAAWg/gnQgjgVgKAAQgHAAAIAOgAA3gYQgKAKAAAOQAAANAKAKQAKAKANAAQAOAAAJgKQAKgKAAgNQAAgOgKgKQgJgLgOAAQgNAAgKALgAimhfQgGAKAAAOQAAAOAGAKQAHAKAJAAQAKAAAGgKQAHgKAAgOQAAgOgHgKQgGgKgKAAQgJAAgHAKgAA8iDQgJAGgFAMQgFAMACALQACAKAIAEQAHADAKgGQAJgGAFgMQAFgMgCgLQgCgKgIgEIgGgBQgFAAgGAEgAg0hOIAEABIgGgHQgFgFgJgEQgIgDgIgBQgHAAgCAEQgBAEAFAFQAFAFANAAQAOAAAFABgAhSi/QgJAFgEALQgFALACAKQACAJAGADQAHADAIgFQAJgGAEgKQAFgLgCgKQgBgKgHgCIgGgBQgEAAgFADgAA0irIgCAFQALAAAOAGQAPAGAHALIADgCIAAgCQgHgLgPgHQgMgGgLAAIgDAAgAhGjZQAPABAKAEIABgFQgLgGgPAAQgQAAgLAHIgCABIACADQAKgFAOAAIADAAg");
	this.shape_13.setTransform(47.0911,69.1594);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatguy, new cjs.Rectangle(0,0,103.3,207.3), null);


(lib.flatBat = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC0000").s().p("AgxAbQgLgHgBgLQgBgKAGgHQAHgHABAWQAAAUA0geIAKgGQA/gngSAfQgNAWgPAKIgMAHQgWAJgRABIgHAAQgNAAgJgFg");
	this.shape.setTransform(63.3993,78.4325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9966").s().p("AiEA7QgJgKAAgOQAAgOAJgKQAKgKAOAAQANAAAKAKQAJAKAAAOQAAAOgJAKQgKALgNAAQgOAAgKgLgABngKQgGgKAAgPQAAgOAGgKQAHgKAJAAQAKAAAHAKQAGAKAAAOQAAAPgGAKQgHAKgKAAQgJAAgHgKg");
	this.shape_1.setTransform(61.85,73.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D17E22").s().p("AgVAKIAGgHQAFgEAJgEQAHgDAIgBQAHAAACAEQABAEgFAEQgFAFgNAAQgNAAgFABIgFABQAAAAABAAg");
	this.shape_2.setTransform(65.8423,67.945);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#01090B").s().p("AhLA4QgGgFgEgHIABgBIgBgHIAFgEIgCgKIgBACQgDAFgFACQgCgIABgIQACgKAIgEQAHgCAKAFQAJAGAFAMQAFAMgCALQgCAKgIAEIgFABQgGAAgGgEgAhZAlIAAAAIAAAAgABGgIQgJgGgEgKQgFgLACgKQABgKAHgCQAHgDAIAFQAJAFAEALIACADQgHACgHgBIgCgBIAGAJIAGgBIAEAGIACAAIgBAEQgCAJgGADIgGABQgEAAgFgDgABcgeIABgBIAAABIgBAAg");
	this.shape_3.setTransform(59.3469,63.1438);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#651E1A").s().p("AhjAmIAAgCQAHgLAPgHQAOgHAMABIACAFQgLAAgOAHQgPAFgHALgABHghQgPABgKAEIgBgEQALgHAPAAQAQAAALAHIACABIgCADQgLgFgQAAg");
	this.shape_4.setTransform(58.725,58.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EDA64E").s().p("AAPAIQgGgIgJAAQgIAAgGAIQgDAEgCAFQgBgEAAgFQAAgJAGgIQAGgHAIAAQAJAAAGAHQAGAIAAAJIgBAJQgBgFgEgEg");
	this.shape_5.setTransform(37.375,74.625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F2B05C").s().p("AgyEEQgdgIgSgRIAAgmIgChDIgDgBIgHgBQgwgMgrghQAEgBADgEQAJgMgCglIAAgFQAIgLABgfIgFgGQAEgLAHgDIACgEIgLg0QgKg1ABgJQABgMAEgEQAFgGARAHQAQAHAdgSQAegSAMgRIgHAcQAtgHAYgiIAZASIAEglIAfANIgEgVQAnARAfgYQAwA5APAzIABgFIACAFIAVBNIAAADQADAlgRAiQgHgFgIAAQgMgBgKADQgKACgCACIAAgHQAAgMgOgOQgOgPgUABQgTAAgOAOQgOANAAAUQABAOAIALQg1AfAAgUQgBgXgGAHQgGAHAAALQACALALAHQAJAGASgBQASgBAWgJIAMgHQAGACAGAAQASgBAJgFQAJgFACgDIABgBIgBADQAAALAFAJIABABIABAAIAQgPIAKgLIABgBIANgLIgEAJQgKATgTAUIAAAAIgMALIgOAMIgDACIgCABIgCABIhfArIgOADIAAAwIALAGIAIAGIAFAGQASATgEASQgGATgZAGIgHABQgIACgJAAQgPAAgRgFgAhkgQQgKAKAAANQAAAOAKAKQAJAKAOAAQANAAAKgKQAKgKAAgOQAAgNgKgKQgKgLgNAAQgOAAgJALgACHhXQgHAKAAAOQAAAOAHAKQAGAKAKAAQAJAAAHgKQAGgKAAgOQAAgOgGgKQgHgKgJAAQgKAAgGAKgAhFhHQAKAGAHgDQAIgEACgKQACgLgFgMQgFgMgJgGQgKgGgHADQgIAEgCAKQgBAIACAIIgGACIgIAAQAIAFAIgBIAAAAQgFAFgHACQgEABgEgBQAIAFAJgCQAEAAADgDQAEAHAGAFgABFhVQgJAEgFAFIgGAHIAEgBQAFgBAOAAQANAAAFgFQAFgFgBgEQgCgEgHAAQgIABgIADgABEi5QgHACgBAKQgCAKAFALQAEAKAJAGQAIAFAHgDQAGgDACgJIABgEIAIgDQAHgFACgJQgCADgEADQgFADgHAAIAAgBQAGgFACgHIgGAFIgDACIgCgDQgEgLgJgFQgFgDgEAAIgGABgAhNidQgPAHgHALIAAACIADACQAHgLAPgGQAOgGALAAIgCgFIgDAAQgLAAgMAGgABijMIACgDIgCgBQgLgHgQAAQgPAAgLAGIABAFQAKgEAPgBIADAAQAOAAAKAFgACEAyIACgCIgCACIAAAAg");
	this.shape_6.setTransform(58.7126,75.9094);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F7B135").s().p("AA3CXQg3AEg2gEIAAAIIhAgCIAAgNQglgHgkgKIgIgCIABgGIALgWIAXgqIABAAIAvAHIABgPIA/ACIAAASQA0ADA1gDIAAgSIA/gCIABAPQAkgEAkgHIADAAIAIBNIgFACQgnAIglAGIAAANIhAACgAhAg9QgRgJgHgLIAAgBIAKgUIACABQADAEAAAEQAAAFgDADIgBABQAFgDAGAAQAFAAAEACIADABQAEAEAAAFIAAACIACgCIABgBQAFgBAHACQAIACAFAFQAFAFAAAEIAAABIAEgEQAHgGAJAAQAKAAAHAGIAFAFIAAgCQAAgEAFgFQAFgFAIgCQAHgCAFABIABABIADABIAAgCQAAgEACgDIACgBQAEgEAFAAIAIABIABAAIgBgFQAAgDACgDIABgCQADgDAFAAQAEAAADACQgEgQgYgMQgMgGgPgDQgCAJgJAHQgIAGgHADIAAgJQgBgLgBgDIgCgEQgCAHgCACQgCACgDAAQgDAAgBgCIgEgJIgBADIgDANQgCAHABAEQgIgCgJgHQgJgHgCgKQgPAEgNAGIgEACIAFgOIAAAAQAdgRAoAAQAqAAAdARQAdAQAAAYQAAAXgdARQgdARgqAAQgoAAgdgRg");
	this.shape_7.setTransform(54.275,125.675);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#241E1E").s().p("AitJeIgQgFQgPgIgLgLIAAgBQgRgSAAgXIAEi/IABgIQgBgdADgfQABgNAEgLIAHAVQA1A8BhAGIANgCIAAAAIgnC9IgIAnIgGAOQgIAMgOAIQgNAFgOAAQgKAAgLgDgABWJIQgRgEgOgIIgFgDQgRgNgFgTIgujCIgCgIIABAAQBRgZAlgaQAagSAMgdQAOAXACAfIADAwIAJCiIACAeIgDAPQgEAOgMALQgSAOgbAAIgRgBgAkuDbIhFgUIgMgEQAkh3AphSQBEi6Ajg4QALgTAHgEIABAAIAAgBIABAAIAAAAIADgBIABgGIAAgCQArgZAtgLIABAmQARARAdAIQAbAIAWgFIAHgBQAagGAFgTQAFgSgTgTIgFgGQAbAGAbAKIABgCQAOgWAVgZIAOgSIAKgMIAKgMIAlguIAEgFIAdglIAHgJIAqg7IAng5IAJAGIBBApIAEACQggA8gmA5IgNAVIgIANIgMAQIgDAIQhQCRgqA3QgWAegLADIgCAAIARBWIANBjQglAGgjAFIgBgPIg/ACIAAASQg0ACg1gCIAAgSIg/gCIgBAOIgvgGIAJgRIgKARIgXApIgLAWIg/B2gAhmhOQAdAQApAAQAoAAAdgQQAegRAAgYQAAgXgegRQgdgRgoAAQgpAAgdARIADgRIgEARIgEAPIgKAYIgJAVIgMAYIAMgYQAHALARAKg");
	this.shape_8.setTransform(58.1,127.4113);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("ABfQsIgGgCQgTgEgggLIgfgLQg7gWglgGIgDAAIgBAAQgTgRANgdIAFgQQAGgVAAgVIAAgzQAAgYgEgWIgDgYQALALAPAIIAQAGQAZAGAXgJQANgHAIgNIAGgNIAIgoQACBkADBUIACAeIBUBAQAZAOAEATIgHAGQgQAQgVAAIgLgBgAGaQRIgGgBQgUgBgggFIgigGQg+gLgmAAIgCAAIgBAAQgWgOAHgfQAHgegFgcIgBgDIgHgwQgDgXgIgWQgFgLgIghIAFAEQAOAIARAEIARABQAbAAASgPQAMgKAEgOIADgQIgCgeIAFAHQAUBwATBcIAEARIBeAyQAbAJAHASIgHAHQgPAXgcAAIgBAAgAh0IwQgCgOgGgMQgOgcgvgeIgBgFIAAgHQACgFgCgFIgGgMIAKgSIADABIA/h3IgBAHIAHACQAkAKAmAHIAAANIA/ACIAAgIQA1AEA5gEIAAAIIBAgCIAAgNQAlgGAmgIIAGgCIgJhNIgCAAIgNhkIgRhVIACgBQALgCAWgfQAYA4AbBPQBAC5gDDAQgzhKgVAiQgaAfgOAVIgDgvQgCgfgOgXQgMAcgaASQglAbhSAYIgBAAIgdAHIgBABIAAgBIgNADQhggHg1g8IgHgVQgEALgBAOQgDAfABAdIgBAHIgHAQIgBgKgAj4DiQCAj+AggaQAMgKARgKIgBAGIgDABIAAAAIgBABIAAAAIgBAAQgHAFgLASQgjA4hEC5QgpBUgkB3IAMADIgDAHIgRALQgIAFgGALQgEALgFABIgIADIgPACIiPAXQCUh+BAh+gABmB9QgHgGgKAAQgKAAgHAGIgEAEIAAgBQAAgEgFgFQgFgFgIgCQgHgCgFABIgBABIgDACIABgCQAAgFgEgEIgDgBQgEgCgGAAQgFAAgFADIAAgBQAEgDAAgFQAAgEgEgEIgCgBIAKgZIADgCQANgGAQgEQACAKAJAHQAJAHAIACQgBgEACgHIACgNIABgDIAFAJQACACACAAQADAAADgCQABgCACgHIACAEQACADABALIAAAJQAHgDAHgGQAKgHACgJQAOADANAGQAXAMAFAQQgEgCgDAAQgFAAgDADIgBACQgCADAAADIABAFIgBAAIgIgBQgFAAgEAEIgCABQgDADAAAEIABACIgDgBIgBgBQgGgBgGACQgIACgGAFQgEAFAAAEIAAACIgFgFgACQhyIgIgGQAmACAZASIgBABQgbgKgbgFgAkzoeQgah8gjhkIgrhSQgIg5A2AzICPCQQgCgDAEgJQAHgRAVgnQAXgnA6glQA6gkBHARIhjifQgHhDA7A7QAUASAiAgQBqBnAyBCQAuA9ArBWIAHAOQg7gWgpAfIgMAJQgfAYgMANQgNAPgFATQgFATgugRQgvgRhqA2QhFA1gqA5QgTAagNAbIAAAAQgmgxgah8gAAWmJQAFABADgBQAIgBAEgFIAAgBIAAAAQgIACgHgFIAIAAIAFgCQAFgDADgFIABgCIACALIgEADIAAAHIgBACQgDACgEABIgEAAQgHAAgGgEgADhnLIgFgGIgFABIgGgJIABAAQAIACAGgCIADgCIAGgGQgCAIgFAFIgCABIACAAQAGAAAFgEQAEgCACgDQgCAJgHAFIgIADIgBAAg");
	this.shape_9.setTransform(46.1,106.8812);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(0,0,0,0.498)").s().p("AjxA8QhkgZAAgjQAAgYA1gUIgFAQQgNAcAUARIAAAAIADAAQAlAGA8AWIAfAKQAgAMATAEIAGACQAcAFAUgVIAHgFQgEgUgYgNIhVg/IgBgeQBHgKBWAAIAIAAIAAAEQAFAcgHAeQgGAeAVANIABAAIACAAQAmAAA/AMIAhAFQAhAGATABIAGABQAdAAAQgXIAGgHQgHgRgbgJIhegyIgDgRQA6AGAwAMQBkAZAAAiQAAAjhkAZQhkAZiOgBQiNABhkgZg");
	this.shape_10.setTransform(65.475,206.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#56350D").s().p("AlYErIAugmIAAAAIAOgGIAUgJQgDgNgKgRIACAAQgGgLAAgMQAAgQAMgMQAMgMAQAAIADABIgBgBQgCgCgGgJQgFgIAAgSQAAgUANgOQAHgFAGgDQg1gpggg+QAOgbATgaQAqg5BFg0QBrg3AuARQAuASAFgUQAFgSANgQQALgNAggYIAMgJQApgfA6AWIgHgOQAdArAFBAQAFA+gFAjIAAAAIgBAFQgQgzgvg5QggAYgmgRIADAVIgegNIgEAlIgagSQgYAhgsAIIAHgcQgNARgdARQgdASgRgHQgQgGgFAFQgFAFgBAMQAAAJAKA1IAKA0IgBAEQgIADgDAKQgegcgOAJQgQAMgFAOQgEAQAHAOQAHANAQAFQAPAEAOgGQADgBACgDIAAAFQADAkgJAMQgDAEgEACQgFABgFgCIgHgCIAAAFQAAATgPAPQgOAOgMAAIgGAAQABACACAJQAEALgCAMQgBAMgLAMQgMALgQABIABADQgMADgMAGIAAACIADAUIACAKQgFABgFAAIAAA4gAFKChIAEgIIALgQIgBABIgLAZgADIBbIAAAAQATgTAKgTQAJgOAHgOQAFACAEAFQAMALAAARIAEgCIABAEIgdAkQgIADgIAAQgPAAgLgKg");
	this.shape_11.setTransform(52.85,72.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF3333").s().p("AjdCfQgIgUgFgVIgCgKIgCgUIAAgCQAMgGAMgCQAdgGAiANIAKAGQAJAJgJAPIghA0IgFAEQgGAEgHACIgHACQgPAAgHgUgAlVBeQgCgHABgIIABgHIAbg2QAIgPAMADQAHAAAEAFQATAZAMAUQAJARAEANIgUAKIgOAFQgTAFgSADIgIABQgTAAgEgQgADfgUQAAgHAFgEQASgOAQgKIglAuQgDgFABgGgAEnhlQgGgdAMghIAHgKQAJgJAOAJIANAIIgpA7IgIAJIAAgEg");
	this.shape_12.setTransform(50.395,88.8013);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F5BA6E").s().p("AmEIbQgFgFAHghIABgHQgEAAgDgBIgBAAIAAACIgUAkQgGABgEgGQgEgHANgeIAEgIIACgEIgBgBIgoAaQgGgCAAgHQAAgIAagTIAHgGIAEgCIAAgDIgBAAIgnALQgFgFACgGQACgHAXgIIAIgDQAEgBAFgLQAGgLAIgFIARgLIACgHIBGAUIgKASIAGAMQABAFgBAFIAAAHIABAFIABADQAIAggFAGQgEAFgGgBIgKghIgBABQgIAIgMAEIgHACIgPA0IgDAAQgEAAgDgDgAjYDmIAJgRIgJARgAiMBcIAAABIgNAXIANgYgAh1AhIAEgSIgEASgAEWjYIAJgNIgJAPgAB9kOIgBgCQgFgJAAgKIABgEIgBABQgCADgJAFQgJAGgSAAQgGAAgGgBQAPgLANgXQASgfg+AoIgKAGQgIgMgBgPQAAgTAOgOQAOgOATAAQAUAAAOAOQAOAPAAAMIAAAGQACgBAKgDQAKgDAMABQAIABAHAFQgGANgKAOIAEgIIgNALIgBABIgKALIgRAPgAB8kQIACgCIgCACgAjlkkQgPgEgHgOQgIgOAEgPQAFgPAQgMQAOgJAeAdIAFAFQgBAhgIALQgDADgDABQgIADgJAAQgGAAgGgCgAjNlHQADAEACAFIABgIQAAgLgGgHQgGgHgJAAQgJAAgGAHQgHAHAAALQAAAEACAEQABgFAEgEQAGgHAJAAQAJAAAGAHgAEsmaIAYgdIgEgNQgBgFACgEIACgHIgBgJQgCghAGgEQAFgFAGADIAEAiIABgBQAJgHANgCIAAgBIAAABIAHAAIAXgxQAGgBAEAGQAFAGgNAeIgDAIQAEAAAEACIAAAAIAAgCIAaggQAHAAACAGQADAIgSAbIgFAHIgDAEIABABIAsgSQAFADgBAHQgBAIgdAOIgIAEIgEABIAAAEIAogEQAEAFgDAGQgDAHghAFQgDABgIAJQgHAKgIAEIgUAIIgOAcgACpnjIAAgBIACAFIgCgEg");
	this.shape_13.setTransform(59.5335,108.1819);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatBat, new cjs.Rectangle(0,0,105.8,214.9), null);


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


(lib.dogtail = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C28100").s().p("AiXgsQBIAbA5BHQBbBzAACjQAACPhFBqQiHk1gQk8gAAijEQgrhOAAhwQAAhwArhPIASgDQAjDtBBDfIgLADQg+AAgthPg");
	this.shape.setTransform(15.3875,90.175);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DC9300").s().p("AkhHIQBGhqAAiPQAAijhchyQg5hIhIgbQgVmmDAmzQAJCZAVCTIADAVIgSADQgsBPAABwQAABwAsBOQAtBPA+AAIALgDIABADQCwJcGSH6Il5CfQjlkbh+kgg");
	this.shape_1.setTransform(44.2988,102.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dogtail, new cjs.Rectangle(0,0,88.6,205.4), null);


(lib.dogspike = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007200").s().p("An4CrQjRhVAAh2QAAh3DRhUIAXgJQgWB5gpB5QH7D4HwjRQAHiYgOiLQAbAJAaAKQDRBUAAB3QAAB2jRBVQjRBUkoAAQknAAjRhUg");
	this.shape.setTransform(73.55,152.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AmXK0QAoh5AXh5QAfiogEinQgKmojxmaQhhikDdBWQMyE7CwK3QAbBtAMB2QAOCMgICYQjiBgjlAAQkPAAkUiIg");
	this.shape_1.setTransform(59.854,82.7757);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dogspike, new cjs.Rectangle(0,0,145,177.8), null);


(lib.dogpaw = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#865900").ss(3,1,1).p("AhqBlQBFg0hHiDABhBPQAdg2gth8");
	this.shape.setTransform(81.5682,132.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C28100").s().p("AhXHjQAFghgahOQAOgDANAAQBRAAA3BTQA5BUAAB2IgBAhQipghgdirgAFHEkQg5g5AAhRQAAhQA5g5QAYgXAcgOQAnCHA5BoQAeA3AwA1QgoAWgxAAQhQAAg5g5gAl0i6QiRkPgjjPQAngWAuAAQBpAABKB2QBKB2AACnQAACehCByQgphRgzheg");
	this.shape_1.setTransform(42.7125,77.2875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DC9300").s().p("ABBNfIAAgBIABgiQAAh2g5hTQg4hThQAAQgOAAgNADQgriCiBj+QBChyAAidQAAinhLh3QhKh2hpABQgtAAgoAVQgmjfBaiVIMiEJQgHHFBVEqQgcAOgYAYQg5A5AABQQAABRA5A5QA5A4BQAAQAxAAAogVIAgAjQB3BphNCOQhQBCg+goQAMgWAAggQAAgygchMQAcBMAAAyQAAAggMAWQgmBIimgzQAigZAAgtQAAgugkhDQAkBDAAAuQAAAtgiAZQgsAghkAAIgaAAg");
	this.shape_2.setTransform(47.3684,59.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dogpaw, new cjs.Rectangle(-13.7,-26.5,122.2,172.6), null);


(lib.dogHead = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#007200").s().p("Ap8MzQgMgFgNgGQknpuFDtxQA0AyBIAfQA4AZA4AIQmBLXDsIUQAPAgAQAgQgSBWg8AAQgTAAgYgJgAA2I1QgDgvAAguQgFqBJDqSQAeBCA3A3QArArAyAcQqDIuAzJYIADAhQglA5gqAAQgmAAgrgwg");
	this.shape.setTransform(221.7648,-294.0023);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AKFB/QgQgwAAhEQAAhDAQgwQAQgwAWAAQAWAAAPAwQAMAkADAvIABAgQAABEgQAwQgPAwgWAAQgWAAgQgwgAqLBlQgggngZg+QgYhAgDgyQgDgzAVgIQAUgIAgAoQAYAdAUArIANAeQAZA/ACAyQADAygVAIIgHACQgTAAgaghg");
	this.shape_1.setTransform(263.5614,-392.0924);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#990000").s().p("AKyEdQgugBgsgIQgJgPgIgSQgthfAAiGQAAiGAthfQAFgLAGgJQBVgTBsARIALAWQAqBZADB7IAAARQAACGgtBfQgKAVgKARQgpAEgmAAIgJAAgAKMhRQgPAwAABDQAABEAPAwQAQAwAWAAQAWAAAQgwQAQgwAAhEIgBghQgDgugMgkQgQgwgWAAQgWAAgQAwgAqjDtQhMhJgxh9Qgwh9AHhoQABgMACgLQBJgxBqgWQAKAGAJAKQBIBEAvBxIAGARQAxB8gIBpQgCAXgEATQgoAVgoAOQgrAQgsAIQgOgKgOgNgArGiWQgUAIACAzQADAyAZA/QAYA/AgAnQAgAnAVgIQAUgIgCgyQgDgygYg/IgNgeQgUgrgYgdQgbghgTAAIgHABg");
	this.shape_2.setTransform(262.8309,-394.3975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFDF").s().p("AMaEAQAthfAAiGIAAgRQgDh6gqhaIgMgVQBUAMBiAjQAtBXAABnQAACNhRBrQhRAXhKAJQALgQAKgWgAEjBhQBPkRDbguQgGAKgFAKQgsBfAACGQAACGAsBfQAJATAJAOQi2gih7iegAvtDNQgZkbC8h6QgDALgBAMQgHBoAxB9QAxB9BLBJQAPANAOAKQguAJgtAAQiGAAiBhNgAnfCsQAIhogxh9IgGgQQgvhyhIhEQgJgJgJgHQBTgSBngEQBJBBAmBhQAzCDgkCAQhEA0hBAjQAEgUABgXg");
	this.shape_3.setTransform(263.2779,-395.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#009900").s().p("AyGRyQEkkFAKjrQBhAmAYhyQgQgggOghQD7i9FagQQAAAuADAuQBZBlBHhuIgDghQAhAOAsAOQB/AnDkgcQDkgcDNGEQrOnxjGHiQlJiajxCqQljEUhII/gAppr1Qg4gJg3gZQhJgfg0gyQg/g9gihZQg/ihBHieQBFifCig/QChg+CfBFQA9AdAwApQhnADhTASQhqAXhJAwQi8B7AaEbQCsBoC1gjQAsgIArgQQAogPAogUQBCgjBDgzQgJAegNAdQhGCgihA+QhMAehMAAQgcAAgcgEgAJHsrQgygcgrgrQg3g4gehCQglhPAAhfQAAitB6h7QB7h6CtAAQCtAAB6B6QAxAxAdA4QhhgjhVgNQhrgRhWATQjaAthPESQB6CfC2AhQArAIAvABQAqABAtgFQBKgIBSgYQgUAZgXAYQh6B6itAAQhwAAhbgzg");
	this.shape_4.setTransform(243.75,-276.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// MergedLayer_1
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#865900").ss(5,1,1).p("AV6p7QA4DdA2EEALs9JQCjAnCVD+AjyN/QBzCPCFB+QGrGRJwDoQDIBLDWgGAlyQzQAvh0BRhAQBVhFB9gLA3nL/QA2gjA5grQJWnShZ2kAq0UWQB4EPC9Df");
	this.shape_5.setTransform(226.2,-40.1742);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(5,1,1).p("AF5iOIrxEd");
	this.shape_6.setTransform(195.5,-232.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#343434").s().p("AmRDCQgVgDgRgMQgKgHgHgIQgGgBgFgFQgLgJgGgVQgMgmAAhAQAAggAGgRQAMgjAwgeQBDgsBOgSIA5gKQFlg2FEAiQATACAJAFQAPAIABAOQAAAJgHAIIAAAAQgFAJgMADQgJADgRgBQg+gDhMAGQgtADhcALQgvAFgVADQhoAShyA3Qg3AagfAZQgcAYgcAlIgfArQgTAZgSANQgeAXgiAAIgNAAgAAdiIIAAADIAQgEIgQABg");
	this.shape_7.setTransform(392.6,20.4477);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("At6JtQhtiUAAjzQAAjyB+isQB+irCzAAQCyAAB+CrQB+CsAADyQAADziRCRQiRCRiwADIgHAAQisAAhriRgArlAlQhHBHAABlQAABlBHBHQBHBIBmAAQBkAABIhIQBHhHAAhlQAAhlhHhHQhIhGhkAAQhmAAhHBGgAD4DUQhtiUAAjyQAAjzB+isQB2ihCkgKIAWgBQCzAAB+CsQB+CsAADzQAADUhvCKQgQATgSASQiRCQixADIgHAAQirAAhriQgAFskcQhHBHAABlQAABlBHBGQBIBIBkAAQBlAABIhIQBHhGAAhlQAAhlhHhHQhIhHhlAAQhkAAhIBHgArVDKQgbgbAAgmQAAgmAbgbQAbgaAlAAQAnAAAbAaQAaAbAAAmQAAAmgaAbQgbAbgnAAQglAAgbgbgAF8h3QgbgbAAgmQAAgmAbgbQAagaAmAAQAmAAAbAaQAbAbAAAmQAAAmgbAbQgbAbgmAAQgmAAgagbg");
	this.shape_8.setTransform(277.5,-120.972);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AK8UnQiJAKighyQkAkihsk1QhXlYGbg/QCogZCpAFQCqgECoAZQBAAKA1ARIAbAJQD6BghHETQhVD1izDqQguA8g1A8QiSBoh/AAIgZgBgAFnEhIg6AKQhOAShDAsQgwAegMAjQgGARAAAhQAABAAMAmQAGAVALAJQAFAFAHABQAGAIAKAHQARAMAVADQApAFAkgcQASgNATgZIAfgrQAcglAdgYQAegZA3gbQBzg3BogSQAWgDAugFQBcgLAugDQBMgGA9ADQASABAIgDQAMgDAFgJIAAAAQAHgIAAgJQAAgOgQgIQgIgFgUgCQh+gNiEAAQjOAAjZAhgAJoE5IAQgBIgQAEgA0ZpGQhHhHAAhlQAAhlBHhHQBIhHBlAAQBlAABHBHQBHBHAABlQAABlhHBHQhHBIhlAAQhlAAhIhIgA0Jt7QgbAbAAAmQAAAmAbAbQAbAbAmAAQAmAAAbgbQAagbAAgmQAAgmgagbQgbgagmAAQgmAAgbAagAjHuIQhHhHAAhlQAAhlBHhHQBIhHBlAAQBkAABHBHQBHBHAABlQAABlhHBHQhHBIhkAAQhlAAhIhIgAi3y9QgbAbAAAmQAAAmAbAbQAbAbAmAAQAmAAAbgbQAagbAAgmQAAgmgagbQgbgagmAAQgmAAgbAag");
	this.shape_9.setTransform(333.884,-24.5766);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#C30000").s().p("ACLL+QoNqciNrtQClgJDAh6QCYLbIiKFQhXC9i2AAQg4AAhAgRg");
	this.shape_10.setTransform(92.05,114.8248);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D00000").s().p("AlNgvIgagUIAPgHQEViGBDDEQEljsBCFdQhtAchnAAQkDAAjdiwg");
	this.shape_11.setTransform(319.55,180.5671);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#990000").s().p("ADDHKQhEjEkUCGIgOAHQntmVhLo5QGqGRJvDmQDJBMDVgHQihBRCaEvQhXAmhTAVQhClekmDsg");
	this.shape_12.setTransform(300.025,133.475);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#C28100").s().p("EglnASkQgpkpAYk/QBapmGZmeQBXBDBKB5QCiEKAAF4QAAF5iiELQiiEKjlAAQiKAAhyhggEAhaAN8QAAjdBvidQBPhvBmggQAZGBijEWQg0BBg5AwQgthzAAiMgASBsAQj5iBAAi4QAAhjBIhTQBmgTBzgBQJMBJFCIXQigAmi9AAQlgAAj5iDg");
	this.shape_13.setTransform(205.057,-181.95);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#DC9300").s().p("EAM0AoBQqLj8l3m8Qi8jfh4kPQB4EPC8DfQkXBtiWDvQojqGiXrcQA2giA4gsQIJmVAAx3QAAisgLi9QALC9AACsQAAR3oJGVQg4Asg2AiQjAB7imAIQkeAPjRlGQjDmCg7muQBxBhCKAAQDlAACikLQCikKAAl5QAAl5iikLQhJh5hYhCQCCiECjhvQJQl4I5LIILxkeQDAoKH3hcQhIBTAABjQAAC4D5CBQD5CCFfAAQC9AACgglQBuC4BPDvQB4FVATEbQhnAghPBvQhvCcAADdQAACNAtBzQjFClkGgxQBtEfFVBKQFUBJgsB6IgbgJQg0gRhBgKQiogaipAFQiqgGioAaQmcA/BZFYQBrE0EAEjQCgByCKgKQCJALCghyQA1g8Avg9QgJBKgQBAQhMEsjvBrQi6A/iyAGQjVAHjJhMQpwjnmqmRQiHh/hyiPQBVhFB9gKQh9AKhVBFQhQBBgvBzQAvhzBQhBQByCPCHB/QBLI5HtGWIAZAUQE1D3GBhiQBTgVBXgmQAKBfg5A1QjaCTj5AAQiUAAifg0gAi2ubQh+CsAADzQAADzBtCUQBtCSCvgDQCxgDCRiPQCRiRAAjzQAAjzh+isQh+isizAAQixAAh+CsgAaahVQg2kFg4jdQA4DdA2EFgAO801Qh+CsAADzQAADzBtCUQBtCUCwgDQCxgDCRiRQASgSAQgTQBviKAAjVQAAjzh+isQh+irizAAIgWABQiVj+ikgoQCkAoCVD+QikAKh2CggAjOdJIAAAAgAhBPDIAAAAgATW3fIAAAAg");
	this.shape_14.setTransform(208.4268,-47.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	// Layer_2
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#DC9300").s().p("EALiAx/QqLj8l3m8QkXBtiWDvQhxD3kUhLQoOqciNruQkeAPjRlGQjDmCg7mvQgpkpAXk9QBapoGZmdQCCiECjhwQIllcIRJLQjFpBEesLQg/g9gjhZQg+ihBGieQBGifChg+QChg/CfBGQA+AcAwApQBIBBAmBhQAzCDglCBQgIAfgNAdQhHCfigA+QhoAphogPQmALYDsIUQD8i+FYgQQgFqCJDqSQglhQAAhfQAAitB7h6QB6h7CtAAQCtAAB7B7QAwAwAdA4QAtBWAABpQAACNhQBrQgTAZgXAXQh7B6itAAQhwAAhbgzQnsGrhVHEQDLk9F9hGQBmgTBygBQJNBJFBIXQBuC4BPDvQB4FVATEbQAYGAijEWQg0BBg5AwQjFClkGgxQBtEgFVBKQFUBJgsB6QD7BghHETQhWD1iyDqQgJBJgQBBQhMErjvBsQi6A/iyAGQihBQCaEwQAKBeg5A1QjaCUj5AAQiUAAifg1g");
	this.shape_15.setTransform(216.6309,-110.875);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dogHead, new cjs.Rectangle(-38.3,-436,509.90000000000003,650.3), null);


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



(lib.ddg14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.ddg14, new cjs.Rectangle(0,0,99.4,24.6), null);


(lib.ddg13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#009900").s().p("EgnwAMQQkXm0TtjAQfXkwa/zPQMMHxqSJIQlyLeueFrQ1nJEtzABQt/AAl9pUg");
	this.shape.setTransform(259.5,137.9512);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ddg13, new cjs.Rectangle(0,0,519,275.9), null);


(lib.ddg12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#004E00").s().p("AkqGSQhagVhHgwQhihDAZhvQAhhZA0hOIAaglIAEgFQBjiGCbhmQAhgWAkgVQBug+BhgWQAIDRBWCIQAwBKCiAgQA2ALBDAGQgeA0gjAtIgBACQilDOkbAuQhbAQhQAAQhRAAhGgQgAg7j/QgfANggASQiZBYhcB7QgNARgNAUQglA5gYBBQgTBUBLAyQAyAjBAAQQBrAaCRgYQECgqC4i6IAAgBIAEgEIgJgCIgCAAQj5g0gwhIQhBhngGifQgsALgyAWg");
	this.shape.setTransform(67.422,76.6688);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DC9300").s().p("ATEHMQC1i6DwBuQEQB9CkErQjkGSsjBkQjCnZFwl5gAyHS1QoKlgkdnnQCWifDBhZQEviJDlDqQHBHLjUI9QiVgTicgXgA9vqyQhAgPgygjQhLgyAThUQAYhBAlg6QANgTANgSQBch7CZhYQAggSAfgOQAygVAtgLQAGCfBBBnQAwBJD5A0IAHAHQi4C6kDAqQhFALg9AAQhCAAg4gOg");
	this.shape_1.setTransform(229.307,178.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#009900").s().p("AreXNQC/prnqn2QkKkQlgChQjMBdiiChQgyhegqhjQiGk6gwlrQgbjbBYi4QDFmeMMjtQP5kPR9DjQFaBPEzCQQRIK4ohXEIgFANQi1kckVh+QkWh/jSDXQmQGaCtH9QjiAWkMAAQoAAAqbhRgA62xrQgkAUghAWQibBnhjCGIgEAEIgaAlQg0BPghBaQgZBuBiBDQBHAwBaAVQCKAgC5gfQEbguCljOIABgCQAjgtAeg0QhDgGg2gLQiighgwhKQhViJgJjQQhhAWhvA+gAzEq7IACAAIAJACIgEAEIAAABg");
	this.shape_2.setTransform(229.8005,156.5421);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#007200").s().p("ARfjzQDSjXEWB/QEVB/C1EaQgRAsgXAoQikkqkQh9Qjwhti1C5QlwF4DCHZIhmALQitn9GQmZgAuKJZQDUo9nBnKQjljrkvCLQjBBYiWCfQgYgpgWgpQCiigDMheQFgihEKEQQHqH3i/JqIh9gQg");
	this.shape_3.setTransform(234.525,243.3568);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ddg12, new cjs.Rectangle(0,0,459.6,313.1), null);


(lib.ddg11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007200").s().p("ApWE9QiyhkiJjnQhPjeEhh1QD/gSB4DBQA/B+g/B+QDHiiE+AeIAGgEQgCiOErg/QEGg4CKCkQBDB3gxBjQg+iGg6AuIADAGQAbApAGAvQACANAAAOQAAA1gqBJQgrBMgoADQARgqAAhCQAAhZhAg7QgtgohEgTQAcAlAKAnQAgBzh5B1Qg5lEjbB1QjBCqkYA1QhoAyhaAAQhPAAhEgng");
	this.shape.setTransform(93.1009,35.5516);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#004E00").s().p("ApWE9QiyhkiJjnQhPjeEhh1QD/gSB4DBQA/B+g/B+QDHiiE+AeIAGgEQgCiOErg/QEGg4CKCkQBDB3gxBjQg+iGg6AuIADAGQAbApAGAvQACANAAAOQAAA1gqBJQgrBMgoADQARgqAAhCQAAhZhAg7QgtgohEgTQAcAlAKAnQAgBzh5B1Qg5lEjbB1QjBCqkYA1QhoAyhaAAQhPAAhEgng");
	this.shape_1.setTransform(97.1009,43.5516);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ddg11, new cjs.Rectangle(0,0,190.2,79.1), null);


(lib.ddg9 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.ddg9, new cjs.Rectangle(0,0,50,60.2), null);


(lib.ddg8 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.ddg8, new cjs.Rectangle(0,0,14,52), null);


(lib.ddg7 = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.ddg7, new cjs.Rectangle(0,0,17,52), null);


(lib.ddg5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.ddg5, new cjs.Rectangle(0,0,99.4,24.6), null);


(lib.ddg4 = function(mode,startPosition,loop,reversed) {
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
	this.frame_1 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(23));

	// pants
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#241E1E").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape.setTransform(18.3433,27.0375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_1.setTransform(18.3433,27.0375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#464980").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_2.setTransform(18.3433,27.0375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F52F30").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_3.setTransform(18.3433,27.0375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_4.setTransform(18.3433,27.0375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F5BA6E").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_5.setTransform(18.3433,27.0375);
	this.shape_5._off = true;

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#6633CC").s().p("ABDEWIgKgSIgQAaQgBAAgHgUQgIAYgBgBQgBABgLgRQgMgTAAABIgJAmQgBABgLgTQgLgSgDAGQgEAHgCAQIgXhjIgDgNIhAkGQgLgmgHgqQgIgpAWgfQAVgfA5gRQATgJAVADQAjgBAgAbQAvAoAFBFIAiE9IgBAAQATBZgCgBIgUgPQAFAkgDAAQgEABgOgnQgGAygCACQgCAAgKgiIgFAbIgFgNQgFgMgBAAQgBACAAAWQAAAWgBAAIAAAAQgBAAgKgRg");
	this.shape_6.setTransform(19.9908,29.8151);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF9900").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_7.setTransform(18.3433,27.0375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CC0000").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_8.setTransform(18.3433,27.0375);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#3366FF").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_9.setTransform(18.3433,27.0375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#00FF33").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_10.setTransform(18.3433,27.0375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F7B135").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_11.setTransform(18.3433,27.0375);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#339933").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_12.setTransform(18.3433,27.0375);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("Ah+irIACgDQAPgVAfgPIBrGpIgyAOgAgKjkIAEABQAegCAdAVIBLGNIguAMg");
	this.shape_13.setTransform(18.875,23.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#3366FF").s().p("AiDgaQgLgmgHgqQgIgnAUgeIBpGQIgjAJgAhYjWQAOgHARgFQARgIATACIBcGtIg0AOgAAqjUIAIAGQAvAoAFBFIAyEQIgjAJg");
	this.shape_14.setTransform(19.9681,23.6479);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF3333").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_15.setTransform(18.3433,27.0375);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#49006D").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_16.setTransform(18.3433,27.0375);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AAbEKQgXgFgSgLQgdgTgHgdIhAkGQgLgmgIgqQgIgpAWgfQAWgfA4gRQATgJAVADQAjgBAgAbQAwAoAEBFIASFEQAAALgDAKQgFATgRAPQgZATgkABQgNAAgKgCg");
	this.shape_17.setTransform(18.3433,27.0375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_14},{t:this.shape_13}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_17}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(5).to({_off:false},0).to({_off:true},1).wait(7).to({_off:false},0).to({_off:true},1).wait(4).to({_off:false},0).wait(2).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.8,0.3,30.499999999999996,59.1);


(lib.ddg3 = function(mode,startPosition,loop,reversed) {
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
	this.frame_23 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(1));

	// pants
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ACGD6IgJAAQgZgCgqgHIgrgHQhQgPgxAAIgDAAIgBAAQgcgRAJgoQAIgogGgkIgKhCQgFgdgKgcQgKgdgch7QBLh/BlCOQAcCgAcB+IB6BBQAiALAJAYIgIAJQgUAdgkAAIgBAAg");
	this.shape.setTransform(35.725,70.2455);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DD2547").s().p("ABwDEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgGgXIAAgBQgIhEAfgaIABgCIABgEQAGgOAOgFQAOgGAOAGQAHADAEAFQAxgCATBBIgBADIACgDQATBsAPBHIB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_1.setTransform(35.9769,74.0439);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F52F30").s().p("AB0DEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgIgZQgYg7AxgiIABgCIABgEQAGgOAOgFQAOgGAOAGQAGADAFAFQA1AGATA8IAAACQAPBlAQBJIB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_2.setTransform(35.5867,74.0439);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#2B6FBA").s().p("ABzDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgIgZQgRg2AqgnIAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQAzAJAUA5IAAACQARBlAPBJIB6BBQAiALAJAYIgIAJQgUAdgkAAIgBAAg");
	this.shape_3.setTransform(35.7292,74.0439);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#51AD84").s().p("AB1DEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIAAAAQgcgRAIgoQAJgogDgoQgDgmgNgnIgIgZIACABQghg3A4gnIABgCIABgEQAGgOAOgFQAOgGAOAGQAHADAEAFQA1ACATBAIAAACQAPBlAQBJIB6BBQAjALAJAYIgIAJQgVAdgjAAIgCAAg");
	this.shape_4.setTransform(35.4546,74.0439);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F52F30").s().p("ABzDEIgJAAQgZgCgqgHIgqgHQhRgQgxABIgDAAIgBAAQgcgRAJgoQAIgogDgoQgDgmgMgnIgIgZQgSg+ArgfIAAgCIACgEQAGgOANgFQAOgGAOAGQAGADAFAEIABABQA2ADARA/IABACQAQBlAPBJIB6BBQAiALAJAYIgIAJQgUAdgkAAIgBAAg");
	this.shape_5.setTransform(35.7212,74.0439);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CC0000").s().p("AB0DEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgZg/AxgfIAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA4AFAGAdQAGAdAHA1QAIA1AUBJIB6BBQAiALAJAYIgIAJQgUAdgkAAIgBAAg");
	this.shape_6.setTransform(35.6295,74.0439);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF0000").s().p("AB1DEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgGgXIAAgBQgghLA3gTIABgCIABgEQAGgOAOgFQAOgGAOAGQAHADAEAFQA1gFATBHIAAACQAPBlAQBJIB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_7.setTransform(35.4762,74.0439);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF9900").s().p("AByDEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIAAAAQgdgRAJgoQAJgogDgoQgDgmgNgnIgGgXIAAgBQgThMAqgSIABgCIABgEQAGgOAOgFQAOgGAOAGQAHADAEAFQA6AFAOA9IAAACQAQBlAPBJIB6BBQAjALAJAYIgIAJQgVAdgjAAIgCAAg");
	this.shape_8.setTransform(35.7632,74.0439);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF9900").s().p("AB3DEIgIAAQgZgCgrgHIgqgHQhQgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgIgZQgkhdA9AAIABgCIABgEQAGgOAOgFQAOgGAOAGQAGADAFAFQA3AAARBCIAAACQAPBlAQBJIB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_9.setTransform(35.2956,74.0439);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#00BB2E").s().p("AB0DEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgIgZQgYhSAxgLIABgCIABgEQAGgOAOgFQAOgGAOAGQAGADAFAFQAyAAAWBCIAAACQAPBlAQBJIB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_10.setTransform(35.5858,74.0439);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#2B6FBA").s().p("ABzDEIgJAAQgZgCgqgHIgqgHQhRgQgxABIgDAAIgBAAQgcgRAJgoQAIgogDgoQgDgmgMgnIgGgXIAAgBQgWhMAtgSIAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA2AFARA9IABACQAQBlAPBJIB6BBQAiALAJAYIgIAJQgUAdgkAAIgBAAg");
	this.shape_11.setTransform(35.7199,74.0439);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFCC00").s().p("AByDEIgIAAQgZgCgrgHIgpgHQhRgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgGgXIAAgBQgSg6ApgkIABgCIABgEQAGgOAOgFQAOgGAOAGQAGADAFAFQA4AFAQA9IAAACQAQBlAPBJIB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_12.setTransform(35.7996,74.0439);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#339933").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_13.setTransform(36.0381,74.0439);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#56350D").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_14.setTransform(36.0381,74.0439);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#2B6FBA").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_15.setTransform(36.0381,74.0439);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF9900").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_16.setTransform(36.0381,74.0439);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF3300").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_17.setTransform(36.0381,74.0439);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#CC0000").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_18.setTransform(36.0381,74.0439);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("ABwDEIgJAAQgZgCgrgHIgpgHQhRgQgyABIgCAAIgBAAQgcgRAIgoQAJgogDgoQgDgmgMgnIgGgXIgBgBQgEgoAcg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIAAACQAQBlAQBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_19.setTransform(36.0381,74.0439);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FF0000").s().p("ABwDEIgJAAQgZgCgqgHIgqgHQhRgPgxAAIgDAAIgBAAQgcgRAJgoQAIgogDgnQgDgngMgnIgGgXQgEgpAbg2IAAgCIACgEQAGgOANgFQAOgGAOAGQAHADAFAFQA6ATANAvIABADQAQBkAPBJIB6BBQAiALAJAYIgIAJQgVAdgjAAIgBAAg");
	this.shape_20.setTransform(35.2492,74.1439);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_20}]},1).wait(1));

	// foot
	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#00BB2E").s().p("AB3DEIgIAAQgZgCgrgHIgqgHQhQgQgyABIgDAAIgBAAQgcgRAJgoQAJgogDgoQgDgmgNgnIgGgRIgNgnQgJgcAXgSIAXgSIABgEQAGgOAOgFQAOgGAOAGQAGADAFAFQAsADAZA8IABAIQAVBzAMA4IB6BBQAjALAJAYIgIAJQgVAdgkAAIgBAAg");
	this.shape_21.setTransform(35.2927,74.0439);
	this.shape_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_21).wait(6).to({_off:false},0).to({_off:true},1).wait(17));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(15.8,45.3,39.900000000000006,50);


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


(lib.cape = function(mode,startPosition,loop,reversed) {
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
	this.frame_18 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(18).call(this.frame_18).wait(6));

	// cape
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AASGpQhhgUgkBYQAAgEgCgLQgDgTgJgSQgbg3h4hCQgxgHhTAOIjQAhQDYi3Bdi3QC5lyAugmQBFg5CRgeQCmgiBDBPQBCBPBcEMQBcEMgEEXQhKhrgeAxQhGBSgKAhQiLhig4AIQgkAGg0A1QglAmgGAKQgZhLhAgMg");
	this.shape.setTransform(61.7314,51.2135);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B01A30").s().p("AoCFsQCijbA8h4QC5lwBrheQBrheAwAPQAwAQgMAAQA9AkAiAoQBDBPBbENQA9CyAKFRQkrBQjkAAQk+AAi4ibg");
	this.shape_1.setTransform(65.2,52.9701);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D31F3A").s().p("AG8gfQhbkMhDhPQgigpg9gkQAMAAgwgPQgwgQhrBeQhrBei5FxQg8B4iiDaQgbgXgYgaQCjjbA8h4QCRkfA7hXQARgYAKgJQBFg5CRgeQCngiBCBPIAPAUQA+BaBSDtQBAC8AHFrIgzAOQgKlQg9izg");
	this.shape_2.setTransform(65.2,48.401);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EB8D00").s().p("AoCFsQCijbA8h4QC5lwBrheQBrheAwAPQAwAQgMAAQA9AkAiAoQBDBPBbENQA9CyAKFRQkrBQjkAAQk+AAi4ibg");
	this.shape_3.setTransform(65.2,52.9701);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AG8gfQhbkMhDhPQgigpg9gkQAMAAgwgPQgwgQhrBeQhrBei5FxQg8B4iiDaQgbgXgYgaQCjjbA8h4QCRkfA7hXQARgYAKgJQBFg5CRgeQCngiBCBPIAPAUQA+BaBSDtQBAC8AHFrIgzAOQgKlQg9izg");
	this.shape_4.setTransform(65.2,48.401);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E00000").s().p("AoCFsQCijbA8h4QC5lwBrheQBrheAwAPQAwAQgMAAQA9AkAiAoQBDBPBbENQA9CyAKFRQkrBQjkAAQk+AAi4ibg");
	this.shape_5.setTransform(65.2,52.9701);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF0000").s().p("AG8gfQhbkMhDhPQgigpg9gkQAMAAgwgPQgwgQhrBeQhrBei5FxQg8B4iiDaQgbgXgYgaQCjjbA8h4QCRkfA7hXQARgYAKgJQBFg5CRgeQCngiBCBPIAPAUQA+BaBSDtQBAC8AHFrIgzAOQgKlQg9izg");
	this.shape_6.setTransform(65.2,48.401);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D99B2F").s().p("AoCFsQCijbA8h4QC5lwBrheQBrheAwAPQAwAQgMAAQA9AkAiAoQBDBPBbENQA9CyAKFRQkrBQjkAAQk+AAi4ibg");
	this.shape_7.setTransform(65.2,52.9701);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F7B135").s().p("AG8gfQhbkMhDhPQgigpg9gkQAMAAgwgPQgwgQhrBeQhrBei5FxQg8B4iiDaQgbgXgYgaQCjjbA8h4QCRkfA7hXQARgYAKgJQBFg5CRgeQCngiBCBPIAPAUQA+BaBSDtQBAC8AHFrIgzAOQgKlQg9izg");
	this.shape_8.setTransform(65.2,48.401);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D47F00").s().p("ADmIjIgJgKQgUgXgVgVIgEgEQgRgRgTgRIgegaQgbgVgYgNQg6gigrAPIgEACQhIAXhOA9IAAAAIgMAJIgJAHQgcAYgVAWIgBgEIgBgGQgIgggKggIgDgJIgJgXQgNgkgOgYQgIgOgJgKQgRgUgUgCQgUgDgpAHQgyAIhSAXIgwANIgLADIhEAUQgRAGgCACQAGgPADgTIABgGIABgLQADgngPgaQgHgLgKgJQgNgKgTgIQgPgGgTgEQCChID3kDQDFjPAzhNQAyhNAYgZQA3hWBjANQAVgOBSA2QCoCmDTEyQCuD8BgBtQgagDgTACQg1AFgEApIAAAOQADA+gEAhIgEATQgDALgFABIgCAAIgHgFIgCgBIgngaIghgTIgogTIgegNQhJgcgxAKQgXADgSAOQgZARgVATQghAdgVAhIgEAFIgOAYQgLAWADAHIgQgUg");
	this.shape_9.setTransform(77.525,61.2548);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#49006D").s().p("AOGHWQgggJgegFIgNgDIgXgDQhhhtiuj9QjSkxipinQhRg1gVANQhkgNg3BXQgXAYgzBNQgzBNjEDPQj3EDiDBJQgagGgigEIgLgBIgsgEIgLgBIgfgDQAqgBBGgtQB/hSDcjnQFTlmAGgdIAEgOQAEgQAGgDQBfg4BfABQBfgBBrA3IATAVQBZBpDuFbQELGEBVAxIALAJQgdgJgdgIg");
	this.shape_10.setTransform(77.475,47.2998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_2},{t:this.shape_1}]},1).to({state:[{t:this.shape_2},{t:this.shape_1}]},1).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).to({state:[]},1).to({state:[{t:this.shape_2},{t:this.shape_1}]},1).to({state:[]},1).to({state:[{t:this.shape_2},{t:this.shape_1}]},2).to({state:[{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.shape_8},{t:this.shape_7}]},1).to({state:[]},2).to({state:[{t:this.shape_10},{t:this.shape_9}]},5).to({state:[]},1).wait(6));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.5,-1.4,192,119.4);


(lib.bubble4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("ALDE7QgQAGgUADQg8AOgLgKQgLgKANg8QAUhEhHgCQgbgDgdgKQgdgKgUAMQgQANgFAdQgFAcgEAbQgIAvgmgeQg4gdgJgUQgJgTASg7QAliEAeiFQAJhRBKAOQBGgSgXBEQgSBDgNBEQgLAUAQAKQA9AOA+AHQAWgEgEgZQANhGAKhIQAAgnAmAQQA0ASALAQQALAQgHA3QgQCWgNCYQgDAcgPAGgAEFjaQAYAOAUATQAUATgEAaQgIAWgaAKQgbALgYAMQgOAEgMgNQhMgog+AyQgeAcgKArQgJAqAQAkQAjBDBPgcQAcgKApAMQAoAMAQAXQAHAWgSAMQgkAyhBAWQhAAXg+gOQhvgjgYiLQgDgbAAgNQAGiFBShPQBRhPB3AJQAnACAgAUgAM4D5QgwALAOgtQAiiZAbiZQAGgpAhAXQA0AXAHARQAIARgTA1QggBpgeBpQgKAxgqgLgAL0FsQAKgzA+ADQAcgCAFAdQgPA0g5gEQgfAFgCgggAiekXQBKgBAHAJQAIAKgTBGQgeCGg6B8QgmBdhiAUQirAYgEjoQAVh/AbipQAEgeAaANQACABADABQBBAOALASQALARgPBAQgQBbgOBbQgOAwAuAUQA1ALAQgyQAohlAEhsQgBg9A8AGgAn6hwQgTBThIBHQhIBJh8gNQhrgNglhkQgpiMBPh0QBPh1CMgHQBKABAzAkQA0AlAOA/QAIBJgZBFgAqxkTQg3ALgoAwQgpAwgBA3QAGBpBngUQBqgeATh5QAGhqhnAKg");
	this.shape.setTransform(116.1543,76.8653);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F81D25").s().p("AL0FsQAKgzA+ADQAcgCAFAdQgPA0g5gEIgIABQgXAAgCgcgAJYFIQgLgKANg8QAUhEhHgCQgbgDgdgKQgdgKgUAMQgQANgFAdIgJA3QgIAvgmgeQg4gdgJgUQgJgTASg7QAliEAeiFQAJhRBKAOQBGgSgXBEQgSBDgNBEQgLAUAQAKQA9AOA+AHQAWgEgEgZQANhGAKhIQAAgnAmAQQA0ASALAQQALAQgHA3QgQCWgNCYQgDAcgPAGQgQAGgUADQgiAIgTAAQgNAAgFgEgAAoEAQhvgjgYiLQgDgbAAgNQAGiFBShPQBRhPB3AJQAnACAgAUQAYAOAUATQAUATgEAaQgIAWgaAKQgbALgYAMQgOAEgMgNQhMgog+AyQgeAcgKArQgJAqAQAkQAjBDBPgcQAcgKApAMQAoAMAQAXQAHAWgSAMQgkAyhBAWQgnAOgnAAQgYAAgYgFgAMWDXQAiiZAbiZQAGgpAhAXQA0AXAHARQAIARgTA1QggBpgeBpQgKAxgqgLQgJACgHAAQgdAAALgkgAnngcIAwkoQAEgeAaANIAFACQBBAOALASQALARgPBAQgQBbgOBbQgOAwAuAUQA1ALAQgyQAohlAEhsQgBg9A8AGQBKgBAHAJQAIAKgTBGQgeCGg6B8QgmBdhiAUQgQACgOAAQiNAAgEjSgAsZBmQhrgNglhkQgpiMBPh0QBPh1CMgHQBKABAzAkQA0AlAOA/QAIBJgZBFQgTBThIBHQg9A+hkAAQgRAAgSgCgAqxkTQg3ALgoAwQgpAwgBA3QAGBpBngUQBqgeATh5QAFhhhWAAIgQABg");
	this.shape_1.setTransform(116.1543,76.8653);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AL0FsQAKgzA+ADQAcgCAFAdQgPA0g5gEIgIABQgXAAgCgcgAJYFIQgLgKANg8QAUhEhHgCQgbgDgdgKQgdgKgUAMQgQANgFAdIgJA3QgIAvgmgeQg4gdgJgUQgJgTASg7QAliEAeiFQAJhRBKAOQBGgSgXBEQgSBDgNBEQgLAUAQAKQA9AOA+AHQAWgEgEgZQANhGAKhIQAAgnAmAQQA0ASALAQQALAQgHA3QgQCWgNCYQgDAcgPAGQgQAGgUADQgiAIgTAAQgNAAgFgEgAAoEAQhvgjgYiLQgDgbAAgNQAGiFBShPQBRhPB3AJQAnACAgAUQAYAOAUATQAUATgEAaQgIAWgaAKQgbALgYAMQgOAEgMgNQhMgog+AyQgeAcgKArQgJAqAQAkQAjBDBPgcQAcgKApAMQAoAMAQAXQAHAWgSAMQgkAyhBAWQgnAOgnAAQgYAAgYgFgAMWDXQAiiZAbiZQAGgpAhAXQA0AXAHARQAIARgTA1QggBpgeBpQgKAxgqgLQgJACgHAAQgdAAALgkgAnngcIAwkoQAEgeAaANIAFACQBBAOALASQALARgPBAQgQBbgOBbQgOAwAuAUQA1ALAQgyQAohlAEhsQgBg9A8AGQBKgBAHAJQAIAKgTBGQgeCGg6B8QgmBdhiAUQgQACgOAAQiNAAgEjSgAsZBmQhrgNglhkQgpiMBPh0QBPh1CMgHQBKABAzAkQA0AlAOA/QAIBJgZBFQgTBThIBHQg9A+hkAAQgRAAgSgCgAqxkTQg3ALgoAwQgpAwgBA3QAGBpBngUQBqgeATh5QAFhhhWAAIgQABg");
	this.shape_2.setTransform(114.1543,81.8653);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2,1,1).p("Ax9kfIHghNIiWlKIGGCCIAyk2IEOC0IEDjwIDSDSIIIh4IjcFyIEsAeIkiDwIHgDlImaAyICMGkInWk2IhuGuIkYleIjHCgIiqi0Ij6D6IDSAKIocGuIDcksIigAeIEinWIksgeICWj5g");
	this.shape_3.setTransform(115.025,93.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#01FFFF").s().p("ArFJ7IigAeIEinWIksgeICWj5ImkjLIHghNIiWlKIGGCCIAyk2IEOC0IEDjwIDSDSIIIh4IjcFyIEsAeIkiDwIHgDlImaAyICMGkInWk2IhuGuIkYleIjHCgIiqi0Ij6D6IDSAKIocGug");
	this.shape_4.setTransform(115.025,93.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bubble4, new cjs.Rectangle(-1,-1,232.1,189), null);


(lib.bubble2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("Ap7FHQg/AmhFAPQhFAPhHAHQgXABgDgYQg8jOg+jMQgHgdAagJQBRgwBdgIQBSgLAwBDQAUAlgMAfQgMAdgZAcQgLAIABAOQAkAEAlAIQByAdACB2QgCA7gzAfgAiaAZQANBJgnBOQgfBCg9AoQg+AnhEgEQiEgLgpiiQgbh3A1hgQA0hhBrggQBngZBDA1QBDA1gBBqQAAANAAAZgAkdhRQglgeg5AeQgwAcgXA6QgXA6APA1QASAwAlAOQAlANAqgcQBJgxAEhZQgBhMglgegADfj+QA6AkAUBOQAjCPhHCDQgiA6hCAfQhBAfhAgLQiDgfgZilQgDgbAAgPQADhvA4hKQA4hKBegVQBOgPA7AkgADNhrQgHgdgdgUQgwgYguAfQgtAdgWA4QgUA4AMAyQARA0AoANQAoAOArggQBFgxADhZQgBgdgGgdgAMpBeQggAigQgsQgvhZgyhcQgSAPgIAVQgHAWgQARQgegYgnggQgLBqgIBhQAFA0gzgTQhSgagQgYQgRgZAMhWQAOiQAQiQQgGgeAcgGQASgCATgFQATgFARAVQAkAyAwA9QAShCAPg1QAFgeAhgHQA5gRAYA3QBKCWBQCSQAYAhghAXQgpAegiAlgAP8jZQAEBBACBBQgGA2g4AFQgSgDADgQQgXiogXioQgEgNAIgFQAvgBAtAOQAYALgHAaQAABDAABDQACAAACAAgAQhAtQAAAXgXAVQgWAVgXADQgdgCABgaQAHg3A3gGQAcgFAGAagAtRgxQgQAHgTAFQgSAFABAbQABAQACAUQADATAWAAQA2gFALg7QAAgkgpABgAsCCyQgUAFgZACQgZADgFAgQgDARACAWQABAXAdAFQAlABAigYQAhgZABgZQgHgsg0AIg");
	this.shape.setTransform(127.0508,105.7198);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F4E920").s().p("AulF7Qg8jOg+jMQgHgdAagJQBRgwBdgIQBSgLAwBDQAUAlgMAfQgMAdgZAcQgLAIABAOQAkAEAlAIQByAdACB2QgCA7gzAfQg/AmhFAPQhFAPhHAHIgCAAQgVAAgDgXgAsCCyQgUAFgZACQgZADgFAgQgDARACAWQABAXAdAFQAlABAigYQAhgZABgZQgFglgmAAIgQABgAtRgxQgQAHgTAFQgSAFABAbQABAQACAUQADATAWAAQA2gFALg7QAAgjgnAAIgCAAgAmSE9QiEgLgpiiQgbh3A1hgQA0hhBrggQBngZBDA1QBDA1gBBqIAAAmQANBJgnBOQgfBCg9AoQg4Akg9AAIgNgBgAl7hRQgwAcgXA6QgXA6APA1QASAwAlAOQAlANAqgcQBJgxAEhZQgBhMglgeQgSgPgYAAQgXAAgdAPgAAkDzQiDgfgZilQgDgbAAgPQADhvA4hKQA4hKBegVQBOgPA7AkQA6AkAUBOQAjCPhHCDQgiA6hCAfQgwAXgvAAQgRAAgRgDgABLiVQgtAdgWA4QgUA4AMAyQARA0AoANQAoAOArggQBFgxADhZQgBgdgGgdQgHgdgdgUQgVgKgVAAQgaAAgaARgAHhCeQhSgagQgYQgRgZAMhWQAOiQAQiQQgGgeAcgGQASgCATgFQATgFARAVQAkAyAwA9IAhh3QAFgeAhgHQA5gRAYA3QBKCWBQCSQAYAhghAXQgpAegiAlQggAigQgsQgvhZgyhcQgSAPgIAVQgHAWgQARIhFg4QgLBqgIBhQAEAmgaAAQgKAAgOgFgAPBBVQAHg3A3gGQAcgFAGAaQAAAXgXAVQgWAVgXADQgdgCABgagAO1gvIgulQQgEgNAIgFQAvgBAtAOQAYALgHAaIAACGIAEAAIAGCCQgGA2g4AFQgSgDADgQg");
	this.shape_1.setTransform(127.0508,105.7198);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AulF7Qg8jOg+jMQgHgdAagJQBRgwBdgIQBSgLAwBDQAUAlgMAfQgMAdgZAcQgLAIABAOQAkAEAlAIQByAdACB2QgCA7gzAfQg/AmhFAPQhFAPhHAHIgCAAQgVAAgDgXgAsCCyQgUAFgZACQgZADgFAgQgDARACAWQABAXAdAFQAlABAigYQAhgZABgZQgFglgmAAIgQABgAtRgxQgQAHgTAFQgSAFABAbQABAQACAUQADATAWAAQA2gFALg7QAAgjgnAAIgCAAgAmSE9QiEgLgpiiQgbh3A1hgQA0hhBrggQBngZBDA1QBDA1gBBqIAAAmQANBJgnBOQgfBCg9AoQg4Akg9AAIgNgBgAl7hRQgwAcgXA6QgXA6APA1QASAwAlAOQAlANAqgcQBJgxAEhZQgBhMglgeQgSgPgYAAQgXAAgdAPgAAkDzQiDgfgZilQgDgbAAgPQADhvA4hKQA4hKBegVQBOgPA7AkQA6AkAUBOQAjCPhHCDQgiA6hCAfQgwAXgvAAQgRAAgRgDgABLiVQgtAdgWA4QgUA4AMAyQARA0AoANQAoAOArggQBFgxADhZQgBgdgGgdQgHgdgdgUQgVgKgVAAQgaAAgaARgAHhCeQhSgagQgYQgRgZAMhWQAOiQAQiQQgGgeAcgGQASgCATgFQATgFARAVQAkAyAwA9IAhh3QAFgeAhgHQA5gRAYA3QBKCWBQCSQAYAhghAXQgpAegiAlQggAigQgsQgvhZgyhcQgSAPgIAVQgHAWgQARIhFg4QgLBqgIBhQAEAmgaAAQgKAAgOgFgAPBBVQAHg3A3gGQAcgFAGAaQAAAXgXAVQgWAVgXADQgdgCABgagAO1gvIgulQQgEgNAIgFQAvgBAtAOQAYALgHAaIAACGIAEAAIAGCCQgGA2g4AFQgSgDADgQg");
	this.shape_2.setTransform(123.0508,108.7198);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(2,1,1).p("AtuwSIFeHMIiCgoID1EdIoNlZIDcgoIlvkcgADOnnQA4hICGg1Iivh9QgKBEhKBcgAkCsOIgUj1IhnAugALRtZIAZDDIDNlKIBQC+Il8FPIAeiHIi8DBgAQ+I9Im4jcIEnFFgAnPOCIA3jaQBjCuCrgGQiiBhgwBig");
	this.shape_3.setTransform(109.675,104.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F4E920").s().p("AnPOCIA3jZQBjCuCrgIQiiBigwBigAKGFgIG4DdIiRBogAuqqqIDcgnIlvkdIDPgkIFeHMIiCgnID1EdgALRtYIAZDDIDNlKIBQC+Il8FOIAeiHIi8DBgACJpAQBKhdAKhEICvB9QiGA1g4BJgAl9vVIBngtIAUD0g");
	this.shape_4.setTransform(109.675,104.25);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(2,1,1).p("AynmyQgOgCgOgDAynmyQgTgHgTgIAynmyQPbCrjhmCQGrEZGIpZQi4HrHuAnQiBGiKTBlQqmgUASH0QkfhWg1HwQixlal0CSQAikBpSBhQFbkFm/ifQHclcqwkUg");
	this.shape_5.setTransform(123,106.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF1E26").s().p("AlSMCQAikBpSBhQFbkFm/ifQHclcqwkUQPaCrjgmCQGrEZGIpZQi4HrHuAnQiCGiKUBlQqmgUASH0QkfhWg1HwQixlal0CSg");
	this.shape_6.setTransform(124.925,106.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bubble2, new cjs.Rectangle(-1,-1,248,210.5), null);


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


(lib.braid_yellow = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AAmCLQgTgygLg3IgFgoIAAgEQBRgqBkAnIAVANQASASgSAeIhEBsIgLAJQgNAJgOAEQgIACgHAAQgeAAgQgpgAjRAEQgEgNABgQIADgPIA4hwQAQgfAaAFQANAAAJALQBKBgAQA9IgpASQg0ATg1AJIgSABQglAAgJghg");
	this.shape.setTransform(20.2,37.6,1,1,0,0,0,-1.1,-0.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FC8F2A").s().p("AjADLIBfhQQgGgOAAgQQAAgbATgUQAQgPAUgDQgNgUAAgYQAAgiAYgZQAZgYAhAAIAHACIgCgCQgGgGgLgSQgKgSAAglQAAgoAbgdQAdgcAoAAQAiAAAYATQACAQAIAOQAKAUATAKQABAJAAAJQAAApgeAeQgeAdgZAAIgOAAQAEADAFAVQAGAVgCAaQgCAYgZAZQgYAXghABQAGANAAAOQAAAcgUATQgRATgaABIAAB0g");
	this.shape_1.setTransform(24.1,27.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.braid_yellow, new cjs.Rectangle(0,0,43.4,55.9), null);


(lib.braid = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF3333").s().p("AATBFQgKgZgFgbIgDgUIAAgCQApgVAyAUIAKAGQAJAJgJAPIgiA2IgFAEQgHAFgHACIgHABQgPAAgIgVgAhoACQgCgGAAgIIACgIIAcg4QAIgPANACQAGAAAFAGQAlAwAHAeIgUAJQgaAJgaAFIgJABQgTAAgEgRg");
	this.shape.setTransform(10.05,18.75,1,1,0,0,0,-0.6,-0.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#56350D").s().p("AhfBlIAvgnQgDgHAAgJQAAgNAKgKQAHgIALgBQgHgKAAgLQAAgRAMgNQAMgMARAAIADABIgBgBIgIgMQgFgJAAgSQAAgVANgOQAOgOAVAAQAUAAAOAOQAOAOAAAVQABAUgQAPQgOAPgNgBIgHAAQACACACALQADAKgBANQAAAMgNAMQgMAMgQAAQACAGAAAHQABAOgKAKQgJAKgNAAIAAA6g");
	this.shape_1.setTransform(12.05,13.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.braid, new cjs.Rectangle(0,0,21.7,28), null);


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
	this.instance = new lib.star();
	this.instance.setTransform(55.15,8.4,1,1,0,0,0,8.6,8.4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AkrAhIAUhoQEsA5D5g0IAeBjQiNAniWAAQiVAAifgng");
	this.shape.setTransform(56.5,32.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#245D9C").s().p("Ag/EMIARn9IBvH+IgzABQglAAgogCgABzkNIAzBkIDaGDQhMAVhMANgAl/DYIC6nRIgtHxQhFgNhIgTg");
	this.shape_1.setTransform(54.5,60.715);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2B6FBA").s().p("AgljxIgQH+QhYgFhbgQIAtnwIi6HRQhQgWhRgeIEOmyIGEAAIB2IKQhTANhUAEgACwipICGhkIDhG3QhGAchIAVg");
	this.shape_2.setTransform(53.525,60.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol83, new cjs.Rectangle(0,0,107.1,87.8), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhrBrQgsgsAAg/QAAg+AsgtQAtgsA+AAQA/AAAsAsQAtAtAAA+QAAA/gtAsQgsAtg/AAQg+AAgtgtgAhXhYQgkAlAAAzQAAAzAkAkQAkAkAzAAQAzAAAkgkQAkgkAAgzQAAgzgkglQgkgjgzAAQgzAAgkAjg");
	this.shape.setTransform(19.75,19.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AiMCLQg5g5AAhSQAAhSA5g5QA7g6BRAAQBSAAA5A6QA6A5ABBSQgBBSg6A5Qg5A7hSAAQhRAAg7g7gAhrhrQgsAsAAA/QAAA/AsAsQAtAtA+AAQA/AAAsgtQAtgsAAg/QAAg/gtgsQgsgsg/AAQg+AAgtAsgAhXBWQgkgkAAgyQAAgzAkglQAkgjAzAAQAzAAAkAjQAkAlAAAzQAAAygkAkQgkAlgzAAQgzAAgkglgAhDhEQgbAcAAAoQAAAmAbAcQAdAcAmAAQAnAAAcgcQAcgcAAgmQAAgogcgcQgcgbgnAAQgmAAgdAbg");
	this.shape_1.setTransform(19.75,19.775);

	this.instance = new lib.star();
	this.instance.setTransform(20.35,19.4,0.7988,0.7988,-31.3536,0,0,8.6,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol78, new cjs.Rectangle(0,0,39.5,39.6), null);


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
	this.instance = new lib.Symbol99();
	this.instance.setTransform(65.35,57.1,1,1,0,0,0,60.8,57.1);

	this.braidLeft = new lib.braid();
	this.braidLeft.name = "braidLeft";
	this.braidLeft.setTransform(40.8,107.85,2,2,0,0,0,20.4,1.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.braidLeft},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol39, new cjs.Rectangle(0,0,126.1,161), null);


(lib.Symbol5a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.star();
	this.instance.setTransform(814,221.6,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_1 = new lib.star();
	this.instance_1.setTransform(435.25,154.7,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_2 = new lib.star();
	this.instance_2.setTransform(339.55,145,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_3 = new lib.star();
	this.instance_3.setTransform(298.55,48.9,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_4 = new lib.star();
	this.instance_4.setTransform(220.5,52.55,1,1,0,0,0,8.6,8.4);

	this.instance_5 = new lib.star();
	this.instance_5.setTransform(634.55,229.3,1,1,0,0,0,8.6,8.4);

	this.instance_6 = new lib.star();
	this.instance_6.setTransform(243.55,148.65,1,1,0,0,0,8.6,8.4);

	this.instance_7 = new lib.star();
	this.instance_7.setTransform(732.2,152.3,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_8 = new lib.star();
	this.instance_8.setTransform(825.9,117.05,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_9 = new lib.star();
	this.instance_9.setTransform(712.2,53.85,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_10 = new lib.star();
	this.instance_10.setTransform(890.35,169.1,1,1,40.0005,0,0,8.6,8.4);

	this.instance_11 = new lib.star();
	this.instance_11.setTransform(893.75,35.7,1,1,0,0,0,8.6,8.4);

	this.instance_12 = new lib.star();
	this.instance_12.setTransform(722.6,216.1,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_13 = new lib.star();
	this.instance_13.setTransform(105.1,241.5,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_14 = new lib.star();
	this.instance_14.setTransform(28.1,18.45,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_15 = new lib.star();
	this.instance_15.setTransform(77.1,157.05,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_16 = new lib.star();
	this.instance_16.setTransform(587.15,39.35,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_17 = new lib.star();
	this.instance_17.setTransform(423.2,233.5,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_18 = new lib.star();
	this.instance_18.setTransform(256.95,219.2,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_19 = new lib.star();
	this.instance_19.setTransform(147.1,107.5,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_20 = new lib.star();
	this.instance_20.setTransform(47.15,91.5,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_21 = new lib.star();
	this.instance_21.setTransform(42.15,197.5,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_22 = new lib.star();
	this.instance_22.setTransform(159.15,183.2,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_23 = new lib.star();
	this.instance_23.setTransform(459.2,61.5,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_24 = new lib.star();
	this.instance_24.setTransform(595.2,145.45,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_25 = new lib.star();
	this.instance_25.setTransform(544.2,204.2,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_26 = new lib.star();
	this.instance_26.setTransform(106.15,32.45,1,1,29.9999,0,0,8.6,8.3);

	this.instance_27 = new lib.star();
	this.instance_27.setTransform(661.55,113.75,1,1,0,0,0,8.6,8.4);

	this.instance_28 = new lib.star();
	this.instance_28.setTransform(786.75,56.15,1,1,40.0005,0,0,8.6,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// MergedLayer_1
	this.instance_29 = new lib.Symbol98();
	this.instance_29.setTransform(469.95,141.05,1,1,0,0,0,477.4,145.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5a, new cjs.Rectangle(-7.4,-4.1,954.9,290.3), null);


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
	this.instance = new lib.star();
	this.instance.setTransform(814,221.6,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_1 = new lib.star();
	this.instance_1.setTransform(435.25,154.7,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_2 = new lib.star();
	this.instance_2.setTransform(339.55,145,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_3 = new lib.star();
	this.instance_3.setTransform(298.55,48.9,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_4 = new lib.star();
	this.instance_4.setTransform(220.5,52.55,1,1,0,0,0,8.6,8.4);

	this.instance_5 = new lib.star();
	this.instance_5.setTransform(634.55,229.3,1,1,0,0,0,8.6,8.4);

	this.instance_6 = new lib.star();
	this.instance_6.setTransform(243.55,148.65,1,1,0,0,0,8.6,8.4);

	this.instance_7 = new lib.star();
	this.instance_7.setTransform(732.2,152.3,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_8 = new lib.star();
	this.instance_8.setTransform(825.9,117.05,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_9 = new lib.star();
	this.instance_9.setTransform(712.2,53.85,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_10 = new lib.star();
	this.instance_10.setTransform(890.35,169.1,1,1,40.0005,0,0,8.6,8.4);

	this.instance_11 = new lib.star();
	this.instance_11.setTransform(893.75,35.7,1,1,0,0,0,8.6,8.4);

	this.instance_12 = new lib.star();
	this.instance_12.setTransform(722.6,216.1,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_13 = new lib.star();
	this.instance_13.setTransform(105.1,241.5,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_14 = new lib.star();
	this.instance_14.setTransform(28.1,18.45,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_15 = new lib.star();
	this.instance_15.setTransform(77.1,157.05,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_16 = new lib.star();
	this.instance_16.setTransform(587.15,39.35,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_17 = new lib.star();
	this.instance_17.setTransform(423.2,233.5,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_18 = new lib.star();
	this.instance_18.setTransform(256.95,219.2,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_19 = new lib.star();
	this.instance_19.setTransform(147.1,107.5,0.3993,0.3993,40.0974,0,0,8.6,8.3);

	this.instance_20 = new lib.star();
	this.instance_20.setTransform(47.15,91.5,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_21 = new lib.star();
	this.instance_21.setTransform(42.15,197.5,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_22 = new lib.star();
	this.instance_22.setTransform(159.15,183.2,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_23 = new lib.star();
	this.instance_23.setTransform(459.2,61.5,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_24 = new lib.star();
	this.instance_24.setTransform(595.2,145.45,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_25 = new lib.star();
	this.instance_25.setTransform(544.2,204.2,0.599,0.599,40.0751,0,0,8.7,8.3);

	this.instance_26 = new lib.star();
	this.instance_26.setTransform(106.15,32.45,1,1,29.9999,0,0,8.6,8.3);

	this.instance_27 = new lib.star();
	this.instance_27.setTransform(661.55,113.75,1,1,0,0,0,8.6,8.4);

	this.instance_28 = new lib.star();
	this.instance_28.setTransform(786.75,56.15,1,1,40.0005,0,0,8.6,8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// MergedLayer_1
	this.instance_29 = new lib.Symbol98();
	this.instance_29.setTransform(469.95,141.05,1,1,0,0,0,477.4,145.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(-7.4,-4.1,954.9,290.3), null);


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

	// Layer_13
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#251B4B").s().p("ACaWwQHKgEEhgHQGagJFRgSIMJgsQHAgTFLAYQjXgCjnAFQkPAFl8ASIqMAhQoIAZmOAAQjRAAiugHgA/DUtQidgCiAgIQiLgJj4gcQkQgghzgJQk/gZmRANQjwAHngAhQNihtNmBiIC0AVQBsANBIAGQB5ALCWAEQBbACC0ACIRkAIIvTAFIiGAAIiWgBgAyTKDQERgMIjgIQHhgQFLhEIBsgXQA/gNAugGQBRgLBpABQA4AACCAGQJJAYMxgBQDIAABXABQCfABB/AIQBrAGDPATQDUAVBlAGQGjAZGfgxQgTAKguAIQkTAtmGgXQhtgGjggUQjfgThvgGQjngOlYAAQmBADi/gCQixgCklgKQljgMh0gCQhogDg/ABQhdAChLAKQgvAGhAAMIhwAWQlfBGnCARQiZAFjzAAQi2AAjngDgA+7IYQgkgHhcgYQhRgVgvgJQhAgMhPgFQg3gDhYgCQodABkOgFQnZgJlLg6QFPAsG5AKQCPADJ+AAQBtAAA8ADQBdAEBJANQA0AJBTAWQBkAbAiAHQDQAtEngTQCpgLFSgiQDNgPFEADIHLAEIo+AJQkcAFiOAKQlQAginAKQhSAFhLAAQjBAAiVgggAr8idQCZgTBKgGQB/gKBkADQBWACB3AOIDKAZQD6AeCdgWQAegFBCgMQA/gNAhgEQBJgKBcAAQA6gBBsAFIOEAmQH5AVD9AIQD3AICVgDQDbgFCwgcQBjgPDIgnQCwgdB+AKIpJBOQi7AZhfAHQhxAIiMgBQhYgBilgGQxDgmofgaQh8gFg5AAQhlgBhQALQgfAFg/AMQg/AMggAEQihAXkCgdQlPgnhVgBQh4gCjwAYIp+BAgEgsigT9QhEgBhigKIikgUQjsgYmTANQnXAPipgHQCsgMDYgFQCCgDEDgCQCjgCBSACQCIACBsAJICeARQBgAKA/ACQA8ACBJgDICEgIIEBgSQCQgJBwgCQC8gFF4AFQFRAADfggQgjAVgyAIQgiAGg7ACQiDAEphAFQnEADkeAYIhuAJQg5AEgsAAIgJAAgAM21kQg0gFhKgNIh9gWQjXgkjdgCQDLgPDJAkIB5AYQBJAPAxAGQBQAJBqgEIC7gLQCRgIC2gBQB0gBDUACIMTAJQC1ACBagBQCXgCB5gIQBwgIDhgXQDIgRCKAOIjRAOQl/AajbAIQnVATqygSQj2gGhJAAQi0gCiKAIQiAAJhBADQgxADgrAAQg3AAgugEg");
	this.shape.setTransform(481.15,339.5742);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_12
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#392F75","#403583","#000000"],[0,0.482,1],-1.7,185.7,1.4,-296.1).s().p("EhJlAedMAAAg84MCTLAAAMAAAA84g");
	this.shape_1.setTransform(471,342.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_8
	this.bubble2 = new lib.bubble2();
	this.bubble2.name = "bubble2";
	this.bubble2.setTransform(890.25,99.45,0.2006,0.2006,0,0,0,123.2,104.5);

	this.bubble4 = new lib.bubble4();
	this.bubble4.name = "bubble4";
	this.bubble4.setTransform(79.1,100.5,0.215,0.215,0,0,0,115.1,93.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bubble4},{t:this.bubble2}]}).wait(1));

	// Layer_9
	this.instance = new lib.stopSign();
	this.instance.setTransform(80.45,120.9,0.6821,0.6821,-7.8096,0,0,49.1,80);

	this.instance_1 = new lib.stopSign();
	this.instance_1.setTransform(886.4,119.05,0.7272,0.7272,7.1854,0,0,49.1,79.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_10
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.008)").s().p("EhJlAAyIAAhjMCTLAAAIAABjg");
	this.shape_2.setTransform(471,5);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_11
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F8EADD").s().p("AgfAhIAAhBIA/AAIAABBg");
	this.shape_3.setTransform(12.621,198.548,0.5414,0.5414);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F8EADD").s().p("AgfAgIAAhAIA/AAIAABAg");
	this.shape_4.setTransform(12.621,188.2605,0.5414,0.5414);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_5.setTransform(12.3503,183.929,0.5414,0.5414);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F8EADD").s().p("AggAgIAAg+IBAAAIAAA+g");
	this.shape_6.setTransform(17.9,177.7565,0.5414,0.5414);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_7.setTransform(29.5411,172.667,0.5414,0.5414);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_8.setTransform(18.4415,172.667,0.5414,0.5414);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_9.setTransform(12.8917,172.667,0.5414,0.5414);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_10.setTransform(13.4331,167.5233,0.5414,0.5414);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_11.setTransform(24.5327,162.1089,0.5414,0.5414);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_12.setTransform(25.0742,156.153,0.5414,0.5414);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_13.setTransform(36.1737,156.153,0.5414,0.5414);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_14.setTransform(30.624,156.153,0.5414,0.5414);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_15.setTransform(13.9746,156.153,0.5414,0.5414);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_16.setTransform(36.1737,150.7385,0.5414,0.5414);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_17.setTransform(30.624,150.7385,0.5414,0.5414);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_18.setTransform(25.0742,145.3241,0.5414,0.5414);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_19.setTransform(36.1737,145.3241,0.5414,0.5414);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_20.setTransform(19.5244,145.3241,0.5414,0.5414);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_21.setTransform(25.0742,138.5561,0.5414,0.5414);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_22.setTransform(13.9746,138.5561,0.5414,0.5414);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_23.setTransform(25.6156,133.1417,0.5414,0.5414);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_24.setTransform(36.7152,133.1417,0.5414,0.5414);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_25.setTransform(14.516,133.1417,0.5414,0.5414);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_26.setTransform(31.1654,127.4565,0.5414,0.5414);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_27.setTransform(14.516,127.4565,0.5414,0.5414);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_28.setTransform(26.157,122.5835,0.5414,0.5414);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_29.setTransform(37.2566,116.6276,0.5414,0.5414);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_30.setTransform(31.7068,116.6276,0.5414,0.5414);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_31.setTransform(20.6073,116.6276,0.5414,0.5414);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F8EADD").s().p("AgfAgIAAhAIA/AAIAABAg");
	this.shape_32.setTransform(15.0575,116.6276,0.5414,0.5414);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#3E225D").s().p("AlBRqMAAAgjTIKEAAMAAAAjTg");
	this.shape_33.setTransform(25.2893,170.6017,0.5416,0.5416);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFB741").s().p("Ag5AjIAAhFIByAAIAABFg");
	this.shape_34.setTransform(65.9337,149.1558,0.5414,0.5414);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFB741").s().p("Ag5AjIAAhFIBzAAIAABFg");
	this.shape_35.setTransform(87.3207,157.2774,0.5414,0.5414);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFB741").s().p("Ag4AjIAAhFIByAAIAABFg");
	this.shape_36.setTransform(95.4423,151.863,0.5414,0.5414);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFB741").s().p("Ag5AjIAAhFIBzAAIAABFg");
	this.shape_37.setTransform(87.3207,151.863,0.5414,0.5414);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFB741").s().p("Ag5AjIAAhFIByAAIAABFg");
	this.shape_38.setTransform(74.326,154.5702,0.5414,0.5414);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFB741").s().p("Ag4AjIAAhFIByAAIAABFg");
	this.shape_39.setTransform(66.2044,154.5702,0.5414,0.5414);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFB741").s().p("Ag4AjIAAhFIBxAAIAABFg");
	this.shape_40.setTransform(94.3594,137.5148,0.5414,0.5414);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFB741").s().p("Ag4AjIAAhFIByAAIAABFg");
	this.shape_41.setTransform(80.8234,137.5148,0.5414,0.5414);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFB741").s().p("Ag5AjIAAhFIBzAAIAABFg");
	this.shape_42.setTransform(72.7017,137.5148,0.5414,0.5414);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#311F39").s().p("AmUHlIAAvJIMpAAIAAPJg");
	this.shape_43.setTransform(80.7774,150.6074,0.5416,0.5416);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_44.setTransform(47.4875,181.0621,0.5414,0.5414);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_45.setTransform(48.0289,174.4023,0.5414,0.5414);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_46.setTransform(48.0289,167.905,0.5414,0.5414);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_47.setTransform(54.2555,160.1895,0.5414,0.5414);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_48.setTransform(47.2168,153.4214,0.5414,0.5414);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_49.setTransform(61.565,153.4214,0.5414,0.5414);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_50.setTransform(54.2555,147.1948,0.5414,0.5414);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_51.setTransform(46.6753,140.1561,0.5414,0.5414);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_52.setTransform(61.0236,140.1561,0.5414,0.5414);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_53.setTransform(60.7528,114.4375,0.5414,0.5414);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_54.setTransform(53.1726,120.9349,0.5414,0.5414);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_55.setTransform(46.946,127.9736,0.5414,0.5414);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_56.setTransform(53.7141,127.9736,0.5414,0.5414);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_57.setTransform(61.2943,127.9736,0.5414,0.5414);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_58.setTransform(68.333,140.2914,0.5414,0.5414);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_59.setTransform(68.8745,133.5234,0.5414,0.5414);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_60.setTransform(68.8745,127.0261,0.5414,0.5414);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_61.setTransform(68.8745,120.5288,0.5414,0.5414);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_62.setTransform(45.8632,109.0231,0.5414,0.5414);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_63.setTransform(52.6312,109.0231,0.5414,0.5414);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_64.setTransform(60.2114,109.0231,0.5414,0.5414);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_65.setTransform(68.8745,99.981,0.5414,0.5414);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_66.setTransform(45.8632,94.8373,0.5414,0.5414);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_67.setTransform(60.2114,93.4837,0.5414,0.5414);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_68.setTransform(68.8745,93.4837,0.5414,0.5414);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#351B40").s().p("Ak8QIMAAAggPIJ5AxIAAfeg");
	this.shape_69.setTransform(56.7813,137.2698,0.5416,0.5416);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_70.setTransform(137.6818,190.9453,0.5414,0.5414,0,0,180);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_71.setTransform(137.1404,184.2859,0.5414,0.5414,0,0,180);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_72.setTransform(137.1404,177.789,0.5414,0.5414,0,0,180);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_73.setTransform(130.9142,170.0738,0.5414,0.5414,0,0,180);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_74.setTransform(137.9525,163.3062,0.5414,0.5414,0,0,180);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_75.setTransform(123.6051,163.3062,0.5414,0.5414,0,0,180);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_76.setTransform(130.9142,157.0799,0.5414,0.5414,0,0,180);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_77.setTransform(138.494,150.0416,0.5414,0.5414,0,0,180);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_78.setTransform(124.1465,150.0416,0.5414,0.5414,0,0,180);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_79.setTransform(124.4172,124.3245,0.5414,0.5414,0,0,180);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_80.setTransform(131.997,130.8214,0.5414,0.5414,0,0,180);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_81.setTransform(138.2233,137.8598,0.5414,0.5414,0,0,180);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_82.setTransform(131.4556,137.8598,0.5414,0.5414,0,0,180);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_83.setTransform(123.8758,137.8598,0.5414,0.5414,0,0,180);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_84.setTransform(116.8375,150.1769,0.5414,0.5414,0,0,180);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_85.setTransform(116.2961,143.4093,0.5414,0.5414,0,0,180);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_86.setTransform(116.2961,136.9123,0.5414,0.5414,0,0,180);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_87.setTransform(116.2961,130.4154,0.5414,0.5414,0,0,180);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_88.setTransform(139.3061,118.9104,0.5414,0.5414,0,0,180);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_89.setTransform(132.5384,118.9104,0.5414,0.5414,0,0,180);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_90.setTransform(124.9586,118.9104,0.5414,0.5414,0,0,180);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_91.setTransform(116.2961,109.8958,0.5414,0.5414,0,0,180);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_92.setTransform(139.3061,104.7524,0.5414,0.5414,0,0,180);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_93.setTransform(124.9586,103.3989,0.5414,0.5414,0,0,180);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_94.setTransform(116.2961,103.3989,0.5414,0.5414,0,0,180);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#351B40").s().p("Ak8QIMAAAggPIJ5AyIAAfdg");
	this.shape_95.setTransform(128.3886,147.169,0.5415,0.5415,0,0,180);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_96.setTransform(94.2784,144.9802,0.5415,0.5415);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#F8EADD").s().p("AgfAgIAAhAIA/AAIAABAg");
	this.shape_97.setTransform(94.2784,134.8005,0.5415,0.5415);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_98.setTransform(94.0076,130.4687,0.5415,0.5415);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_99.setTransform(99.5577,124.2417,0.5415,0.5415);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_100.setTransform(111.1994,119.0977,0.5415,0.5415);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_101.setTransform(100.0992,119.0977,0.5415,0.5415);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_102.setTransform(94.5491,119.0977,0.5415,0.5415);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_103.setTransform(95.0906,113.9537,0.5415,0.5415);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_104.setTransform(106.1908,108.539,0.5415,0.5415);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_105.setTransform(106.7323,102.5828,0.5415,0.5415);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_106.setTransform(117.8325,102.5828,0.5415,0.5415);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_107.setTransform(112.2824,102.5828,0.5415,0.5415);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_108.setTransform(95.6321,102.5828,0.5415,0.5415);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_109.setTransform(117.8325,97.1681,0.5415,0.5415);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_110.setTransform(112.2824,97.1681,0.5415,0.5415);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_111.setTransform(106.7323,91.7533,0.5415,0.5415);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_112.setTransform(117.8325,91.7533,0.5415,0.5415);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_113.setTransform(101.1822,91.7533,0.5415,0.5415);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_114.setTransform(106.7323,84.9849,0.5415,0.5415);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_115.setTransform(95.6321,84.9849,0.5415,0.5415);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_116.setTransform(107.2737,79.5702,0.5415,0.5415);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_117.setTransform(118.374,79.5702,0.5415,0.5415);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#F8EADD").s().p("AgfAhIAAhAIA/AAIAABAg");
	this.shape_118.setTransform(96.1735,79.5702,0.5415,0.5415);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_119.setTransform(112.8238,73.8847,0.5415,0.5415);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#F8EADD").s().p("AgfAgIAAhAIA/AAIAABAg");
	this.shape_120.setTransform(96.1735,73.8847,0.5415,0.5415);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_121.setTransform(107.8152,69.0115,0.5415,0.5415);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_122.setTransform(118.9154,63.1094,0.5415,0.5415);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_123.setTransform(113.3653,63.1094,0.5415,0.5415);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_124.setTransform(102.2651,63.1094,0.5415,0.5415);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_125.setTransform(96.715,63.1094,0.5415,0.5415);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#3E225D").s().p("AlCRqMAAAgjTIKFAAMAAAAjTg");
	this.shape_126.setTransform(106.9552,117.0339,0.5416,0.5416);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_127.setTransform(648.4963,143.9012,0.5415,0.5415);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_128.setTransform(648.4963,133.6132,0.5415,0.5415);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_129.setTransform(648.2256,129.2814,0.5415,0.5415);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#F8EADD").s().p("AggAfIAAg9IBBAAIAAA9g");
	this.shape_130.setTransform(653.7757,123.1222,0.5415,0.5415);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_131.setTransform(665.4173,118.0459,0.5415,0.5415);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_132.setTransform(654.3171,118.0459,0.5415,0.5415);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_133.setTransform(648.767,118.0459,0.5415,0.5415);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_134.setTransform(649.3085,112.9019,0.5415,0.5415);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_135.setTransform(660.4087,107.4871,0.5415,0.5415);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_136.setTransform(660.9502,101.5309,0.5415,0.5415);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_137.setTransform(672.0504,101.5309,0.5415,0.5415);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_138.setTransform(666.5003,101.5309,0.5415,0.5415);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#F8EADD").s().p("AgfAhIAAhAIA/AAIAABAg");
	this.shape_139.setTransform(649.85,101.5309,0.5415,0.5415);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_140.setTransform(672.0504,96.1162,0.5415,0.5415);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_141.setTransform(666.5003,96.1162,0.5415,0.5415);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_142.setTransform(660.9502,90.7015,0.5415,0.5415);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_143.setTransform(672.0504,90.7015,0.5415,0.5415);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_144.setTransform(655.4001,90.7015,0.5415,0.5415);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_145.setTransform(660.9502,83.933,0.5415,0.5415);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#F8EADD").s().p("AgfAhIAAhAIA/AAIAABAg");
	this.shape_146.setTransform(649.85,83.933,0.5415,0.5415);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_147.setTransform(661.4917,78.5183,0.5415,0.5415);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_148.setTransform(672.5919,78.5183,0.5415,0.5415);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#F8EADD").s().p("AgfAhIAAhBIA/AAIAABBg");
	this.shape_149.setTransform(650.3915,78.5183,0.5415,0.5415);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_150.setTransform(667.0418,72.8328,0.5415,0.5415);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_151.setTransform(650.3915,72.8328,0.5415,0.5415);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_152.setTransform(662.0331,67.9596,0.5415,0.5415);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_153.setTransform(673.1333,62.0034,0.5415,0.5415);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_154.setTransform(667.5832,62.0034,0.5415,0.5415);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#F8EADD").s().p("AgfAhIAAhAIA/AAIAABAg");
	this.shape_155.setTransform(656.483,62.0034,0.5415,0.5415);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_156.setTransform(650.9329,62.0034,0.5415,0.5415);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#3E225D").s().p("AlCRqMAAAgjTIKFAAMAAAAjTg");
	this.shape_157.setTransform(661.1565,115.9588,0.5416,0.5416);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_158.setTransform(640.3911,134.9999,0.5415,0.5415);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_159.setTransform(639.8497,128.2314,0.5415,0.5415);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#FFFF00").s().p("AgnAnIAAhNIBPAAIAABNg");
	this.shape_160.setTransform(639.8497,121.8014,0.5415,0.5415);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_161.setTransform(633.6227,114.1531,0.5415,0.5415);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_162.setTransform(640.6619,107.3847,0.5415,0.5415);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_163.setTransform(626.3128,107.3847,0.5415,0.5415);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_164.setTransform(633.6227,101.1578,0.5415,0.5415);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_165.setTransform(641.2034,94.1186,0.5415,0.5415);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_166.setTransform(626.8543,94.1186,0.5415,0.5415);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_167.setTransform(627.1251,68.3986,0.5415,0.5415);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_168.setTransform(634.7057,74.8963,0.5415,0.5415);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_169.setTransform(640.9326,81.9355,0.5415,0.5415);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_170.setTransform(634.1642,81.9355,0.5415,0.5415);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_171.setTransform(626.5836,81.9355,0.5415,0.5415);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_172.setTransform(619.5444,94.254,0.5415,0.5415);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_173.setTransform(619.0029,87.4856,0.5415,0.5415);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_174.setTransform(619.0029,80.9879,0.5415,0.5415);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_175.setTransform(619.0029,74.4902,0.5415,0.5415);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_176.setTransform(642.0156,62.9839,0.5415,0.5415);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_177.setTransform(635.2472,62.9839,0.5415,0.5415);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_178.setTransform(627.6665,62.9839,0.5415,0.5415);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_179.setTransform(619.0029,53.9142,0.5415,0.5415);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_180.setTransform(642.0156,48.7838,0.5415,0.5415);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_181.setTransform(627.6665,47.4301,0.5415,0.5415);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_182.setTransform(619.0029,47.4301,0.5415,0.5415);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#351B40").s().p("Ak9QIIAA/dIJ7gyMAAAAgPg");
	this.shape_183.setTransform(631.4113,91.214,0.5416,0.5416);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#FFB741").s().p("Ag4AjIAAhFIByAAIAABFg");
	this.shape_184.setTransform(771.7738,127.2985,0.5415,0.5415);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FFB741").s().p("Ag4AjIAAhFIBxAAIAABFg");
	this.shape_185.setTransform(793.162,135.4206,0.5415,0.5415);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#FFB741").s().p("Ag5AjIAAhFIByAAIAABFg");
	this.shape_186.setTransform(801.2841,130.0059,0.5415,0.5415);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#FFB741").s().p("Ag4AjIAAhFIBxAAIAABFg");
	this.shape_187.setTransform(793.162,130.0059,0.5415,0.5415);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#FFB741").s().p("Ag5AjIAAhFIBzAAIAABFg");
	this.shape_188.setTransform(780.1666,132.7133,0.5415,0.5415);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#FFB741").s().p("Ag5AjIAAhFIByAAIAABFg");
	this.shape_189.setTransform(772.0445,132.7133,0.5415,0.5415);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#FFB741").s().p("Ag5AjIAAhFIBzAAIAABFg");
	this.shape_190.setTransform(800.2011,115.6569,0.5415,0.5415);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#FFB741").s().p("Ag5AjIAAhFIByAAIAABFg");
	this.shape_191.setTransform(786.6643,115.6569,0.5415,0.5415);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#FFB741").s().p("Ag4AjIAAhFIBxAAIAABFg");
	this.shape_192.setTransform(778.5422,115.6569,0.5415,0.5415);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#311F39").s().p("AmUHlIAAvJIMpAAIAAPJg");
	this.shape_193.setTransform(786.6114,128.7288,0.5416,0.5416);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#FDAF4A").s().p("AhoA/IAAh8IDRAAIAAB8g");
	this.shape_194.setTransform(847.5003,138.6857,0.5416,0.5416);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#FDAF4A").s().p("AhoA/IAAh9IDRAAIAAB9g");
	this.shape_195.setTransform(847.5003,129.4786,0.5416,0.5416);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#FDAF4A").s().p("AhmA/IAAh9IDNAAIAAB9g");
	this.shape_196.setTransform(874.4447,139.2273,0.5416,0.5416);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#FDAF4A").s().p("AhoA+IAAh7IDRAAIAAB7g");
	this.shape_197.setTransform(861.8391,129.2078,0.5416,0.5416);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#311F39").s().p("An4DcIAAm3IPxAAIAAG3g");
	this.shape_198.setTransform(856.9647,133.676,0.5416,0.5416);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#F8EADD").s().p("AgfAhIAAhBIA/AAIAABBg");
	this.shape_199.setTransform(839.338,149.5158,0.5415,0.5415);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#F8EADD").s().p("AgfAgIAAhAIA/AAIAABAg");
	this.shape_200.setTransform(839.338,139.2279,0.5415,0.5415);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_201.setTransform(839.0673,134.8961,0.5415,0.5415);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#F8EADD").s().p("AggAfIAAg9IBAAAIAAA9g");
	this.shape_202.setTransform(844.6174,128.7368,0.5415,0.5415);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_203.setTransform(856.259,123.6605,0.5415,0.5415);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_204.setTransform(845.1588,123.6605,0.5415,0.5415);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_205.setTransform(839.6087,123.6605,0.5415,0.5415);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_206.setTransform(840.1502,118.5165,0.5415,0.5415);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_207.setTransform(851.2504,113.1018,0.5415,0.5415);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_208.setTransform(851.7919,107.1456,0.5415,0.5415);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_209.setTransform(862.8921,107.1456,0.5415,0.5415);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_210.setTransform(857.342,107.1456,0.5415,0.5415);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_211.setTransform(840.6917,107.1456,0.5415,0.5415);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_212.setTransform(862.8921,101.7308,0.5415,0.5415);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_213.setTransform(857.342,101.7308,0.5415,0.5415);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_214.setTransform(851.7919,96.3161,0.5415,0.5415);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_215.setTransform(862.8921,96.3161,0.5415,0.5415);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_216.setTransform(846.2418,96.3161,0.5415,0.5415);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_217.setTransform(851.7919,89.5477,0.5415,0.5415);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_218.setTransform(840.6917,89.5477,0.5415,0.5415);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_219.setTransform(852.3334,84.1329,0.5415,0.5415);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#F8EADD").s().p("AggAhIAAhAIBAAAIAABAg");
	this.shape_220.setTransform(863.4336,84.1329,0.5415,0.5415);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_221.setTransform(841.2332,84.1329,0.5415,0.5415);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_222.setTransform(857.8835,78.4475,0.5415,0.5415);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_223.setTransform(841.2332,78.4475,0.5415,0.5415);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_224.setTransform(852.8748,73.5742,0.5415,0.5415);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_225.setTransform(863.975,67.618,0.5415,0.5415);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_226.setTransform(858.4249,67.618,0.5415,0.5415);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_227.setTransform(847.3247,67.618,0.5415,0.5415);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_228.setTransform(841.7746,67.618,0.5415,0.5415);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#3E225D").s().p("AlBRqMAAAgjTIKEAAMAAAAjTg");
	this.shape_229.setTransform(851.9982,121.5734,0.5416,0.5416);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_230.setTransform(828.6411,141.2499,0.5415,0.5415);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_231.setTransform(828.0997,134.4814,0.5415,0.5415);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FFFF00").s().p("AgnAnIAAhNIBPAAIAABNg");
	this.shape_232.setTransform(828.0997,128.0514,0.5415,0.5415);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_233.setTransform(821.8727,120.4031,0.5415,0.5415);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_234.setTransform(828.9119,113.6347,0.5415,0.5415);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_235.setTransform(814.5628,113.6347,0.5415,0.5415);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_236.setTransform(821.8727,107.4078,0.5415,0.5415);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_237.setTransform(829.4534,100.3686,0.5415,0.5415);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_238.setTransform(815.1043,100.3686,0.5415,0.5415);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_239.setTransform(815.3751,74.6486,0.5415,0.5415);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_240.setTransform(822.9557,81.1463,0.5415,0.5415);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_241.setTransform(829.1826,88.1855,0.5415,0.5415);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_242.setTransform(822.4142,88.1855,0.5415,0.5415);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_243.setTransform(814.8336,88.1855,0.5415,0.5415);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_244.setTransform(807.7944,100.504,0.5415,0.5415);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_245.setTransform(807.2529,93.7356,0.5415,0.5415);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_246.setTransform(807.2529,87.2379,0.5415,0.5415);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_247.setTransform(807.2529,80.7402,0.5415,0.5415);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_248.setTransform(830.2656,69.2339,0.5415,0.5415);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_249.setTransform(823.4972,69.2339,0.5415,0.5415);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_250.setTransform(815.9165,69.2339,0.5415,0.5415);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_251.setTransform(807.2529,60.1642,0.5415,0.5415);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_252.setTransform(830.2656,55.0338,0.5415,0.5415);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_253.setTransform(815.9165,53.6801,0.5415,0.5415);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_254.setTransform(807.2529,53.6801,0.5415,0.5415);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#351B40").s().p("Ak9QIIAA/dIJ7gyMAAAAgPg");
	this.shape_255.setTransform(819.6613,97.464,0.5416,0.5416);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_256.setTransform(899.5784,130.6802,0.5415,0.5415);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#F8EADD").s().p("AgfAhIAAhAIA/AAIAABAg");
	this.shape_257.setTransform(899.5784,120.5275,0.5415,0.5415);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_258.setTransform(899.3076,116.1958,0.5415,0.5415);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#F8EADD").s().p("AggAgIAAg/IBAAAIAAA/g");
	this.shape_259.setTransform(904.8577,109.9688,0.5415,0.5415);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_260.setTransform(916.4994,104.8248,0.5415,0.5415);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_261.setTransform(905.3992,104.8248,0.5415,0.5415);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_262.setTransform(899.8491,104.8248,0.5415,0.5415);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_263.setTransform(900.3906,99.6808,0.5415,0.5415);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_264.setTransform(911.4908,94.2661,0.5415,0.5415);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_265.setTransform(912.0323,88.3099,0.5415,0.5415);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_266.setTransform(923.1325,88.3099,0.5415,0.5415);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_267.setTransform(917.5824,88.3099,0.5415,0.5415);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_268.setTransform(900.9321,88.3099,0.5415,0.5415);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#F8EADD").s().p("AggAhIAAhBIBAAAIAABBg");
	this.shape_269.setTransform(923.1325,82.8951,0.5415,0.5415);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_270.setTransform(917.5824,82.8951,0.5415,0.5415);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_271.setTransform(912.0323,77.4804,0.5415,0.5415);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#F8EADD").s().p("AggAgIAAhAIBAAAIAABAg");
	this.shape_272.setTransform(923.1325,77.4804,0.5415,0.5415);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_273.setTransform(906.4822,77.4804,0.5415,0.5415);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#F8EADD").s().p("AggAhIAAhBIBBAAIAABBg");
	this.shape_274.setTransform(912.0323,70.712,0.5415,0.5415);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#F8EADD").s().p("AgfAhIAAhBIBAAAIAABBg");
	this.shape_275.setTransform(900.9321,70.712,0.5415,0.5415);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#F8EADD").s().p("AgfAgIAAhAIBAAAIAABAg");
	this.shape_276.setTransform(912.5737,65.2973,0.5415,0.5415);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#F8EADD").s().p("AggAgIAAhAIBBAAIAABAg");
	this.shape_277.setTransform(923.674,65.2973,0.5415,0.5415);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#F8EADD").s().p("AgfAgIAAhAIA/AAIAABAg");
	this.shape_278.setTransform(901.4735,65.2973,0.5415,0.5415);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#F8EADD").s().p("AggAhIAAhAIBBAAIAABAg");
	this.shape_279.setTransform(918.1238,59.6118,0.5415,0.5415);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#F8EADD").s().p("AgfAhIAAhAIA/AAIAABAg");
	this.shape_280.setTransform(901.4735,59.6118,0.5415,0.5415);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#F8EADD").s().p("AgfAhIAAhAIBAAAIAABAg");
	this.shape_281.setTransform(913.1152,54.7385,0.5415,0.5415);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#F8EADD").s().p("AggAgIAAg/IBBAAIAAA/g");
	this.shape_282.setTransform(924.2154,48.8094,0.5415,0.5415);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#F8EADD").s().p("AgfAgIAAg/IBAAAIAAA/g");
	this.shape_283.setTransform(918.6653,48.8094,0.5415,0.5415);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_284.setTransform(907.5651,48.8094,0.5415,0.5415);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#F8EADD").s().p("AgfAgIAAg/IA/AAIAAA/g");
	this.shape_285.setTransform(902.015,48.8094,0.5415,0.5415);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#3E225D").s().p("AlCRqMAAAgjTIKFAAMAAAAjTg");
	this.shape_286.setTransform(912.2552,102.7339,0.5416,0.5416);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_287.setTransform(870.4568,151.7789,0.5415,0.5415);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_288.setTransform(870.9983,145.1459,0.5415,0.5415);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_289.setTransform(870.9983,138.6482,0.5415,0.5415);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_290.setTransform(877.2252,130.9322,0.5415,0.5415);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_291.setTransform(870.1861,124.1638,0.5415,0.5415);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_292.setTransform(884.5351,124.1638,0.5415,0.5415);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_293.setTransform(877.2252,117.9368,0.5415,0.5415);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_294.setTransform(869.6446,110.8977,0.5415,0.5415);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_295.setTransform(883.9936,110.8977,0.5415,0.5415);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_296.setTransform(883.7229,85.1777,0.5415,0.5415);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_297.setTransform(876.1423,91.6754,0.5415,0.5415);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_298.setTransform(869.9153,98.7145,0.5415,0.5415);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_299.setTransform(876.6837,98.7145,0.5415,0.5415);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_300.setTransform(884.2644,98.7145,0.5415,0.5415);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_301.setTransform(891.3035,111.033,0.5415,0.5415);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_302.setTransform(891.845,104.2646,0.5415,0.5415);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_303.setTransform(891.845,97.7669,0.5415,0.5415);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_304.setTransform(891.845,91.2693,0.5415,0.5415);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_305.setTransform(868.8324,79.763,0.5415,0.5415);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_306.setTransform(875.6008,79.763,0.5415,0.5415);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_307.setTransform(883.1814,79.763,0.5415,0.5415);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_308.setTransform(891.845,70.7203,0.5415,0.5415);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_309.setTransform(868.8324,65.5763,0.5415,0.5415);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_310.setTransform(883.1814,64.2227,0.5415,0.5415);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#FFFF00").s().p("AgnAoIAAhPIBPAAIAABPg");
	this.shape_311.setTransform(891.845,64.2227,0.5415,0.5415);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#351B40").s().p("Ak8QIMAAAggPIJ5AyIAAfdg");
	this.shape_312.setTransform(879.7412,107.9905,0.5416,0.5416);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_312},{t:this.shape_311},{t:this.shape_310},{t:this.shape_309},{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302},{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,942,537.1), null);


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
	this.instance.setTransform(1412,86.7,1,1,0,0,0,471,86.7);

	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,0,1883,537.1), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AgdA5IAAhYIAMAAIAAAHQAEgEAGgCQAFgDAFAAQAMAAAGAJQAHAJAAAPQAAAIgDAGQgBAHgFAEQgDAFgGACQgFADgFAAQgFAAgEgCQgEAAgEgDIAAAbgAgIgUIgJAFIAAAkIAHADIAIABQAIAAAGgGQAEgGAAgMQAAgMgDgFQgEgHgJAAQgDABgFACgAH+AaQgJgJAAgQQAAgPAJgJQAIgKAOAAQANAAAJAKQAIAJAAAPQAAAQgIAJQgJAKgNAAQgOAAgIgKgAIGgRQgFAGAAAMQAAAMAFAHQAFAGAJAAQAIAAAGgGQAFgHAAgMQAAgMgFgGQgFgGgJAAQgJAAgFAGgACRAeQgHgHAAgJQABgHADgEQADgEAGgDQAGgDAIAAIASgBIAAgDIgBgFIgEgFIgFgCIgIAAIgJABIgLADIAAAAIAAgLIAJgCIALAAIANAAQAFACADACQAFADACAEQABAFAAAGIAAArIgLAAIAAgGIgDADIgGACIgGACIgJACQgIgBgGgFgACsAAIgMACQgEABgDADQgDADAAAFQAAAFAEADQADADAHAAQAGAAAEgCIAJgFIAAgSIgLAAgAhiAaQgJgJABgQQgBgPAJgJQAIgKAOAAQANAAAJAKQAIAJAAAPQAAAQgIAJQgJAKgNAAQgOAAgIgKgAhagRQgFAGAAAMQAAAMAFAHQAFAGAJAAQAIAAAGgGQAFgHAAgMQAAgMgFgGQgFgGgJAAQgJAAgFAGgAqKAgQgHgDgGgGQgFgFgDgJQgDgJAAgJQAAgLADgIQADgJAGgFQAEgHAIgCQAHgDAJgBQAKABAHADQAIACAFAHQAGAFACAIQAEAJAAALQAAAJgEAJQgCAJgGAFQgFAHgIACQgHADgKABQgJgBgHgDgAqOgjQgHAJgBARQABAQAHAJQAIAKANgBQANABAHgKQAIgJAAgQQAAgRgIgJQgHgJgNAAQgNAAgIAJgAHLAhQgGgCgFgEQgEgFgCgGQgDgHAAgIQABgPAIgJQAJgKAPABQAFgBAGACIAJAEIAAAMIAAAAIgKgGQgGgCgEAAQgKAAgGAHQgFAFAAAMQAAAMAFAGQAGAHAKgBIAGgBIAGgCIAFgCIADgCIAAAAIAAAMIgKADQgEACgGAAQgHAAgGgCgAEVAhQgGgCgEgEQgEgFgCgGQgDgHAAgIQAAgPAJgJQAJgKAPABQAFgBAFACIAKAEIAAAMIgBAAIgKgGQgFgCgFAAQgJAAgGAHQgGAFABAMQgBAMAGAGQAFAHAKgBIAHgBIAGgCIAFgCIACgCIABAAIAAAMIgKADQgFACgFAAQgIAAgGgCgADdAeQgGgGABgMIAAgiIgIAAIAAgJIAIAAIAAgTIALAAIAAATIAWAAIAAAJIgWAAIAAAdIAAAIQAAADABADIAEADIAHABIAGgBIADgBIABAAIAAAKIgGABIgHABQgKAAgFgFgAiPAeQgGgGAAgMIAAgiIgIAAIAAgJIAIAAIAAgTIALAAIAAATIAXAAIAAAJIgXAAIAAAdIAAAIQABADABADIAEADIAHABIAFgBIAEgBIABAAIAAAKIgHABIgHABQgKAAgEgFgAjbAhIgPgFIAAgPIABAAQAGAGAJADQAJADAHAAQALAAAGgEQAGgEAAgHQAAgFgDgDQgCgCgHgCIgJgCIgLgBQgMgDgFgGQgGgGABgKQAAgLAJgHQAJgGAOgBQAJABAIACQAHABAHADIAAAOIgBAAQgFgFgJgCQgIgDgIAAQgJAAgGAEQgFAEAAAFQAAAGACADQADADAHACIALACIAMACQAKADAEAFQAFAFAAAJQAAAEgCAGQgCAFgFADQgEAEgHACQgGACgJAAQgKAAgHgCgAlhAaQgJgJAAgQQAAgPAJgJQAIgKAPAAQAOAAAGAIQAIAIAAAOIAAAFIgwAAQAAAGABAEQACAFADADQADADAEABQAEABAFAAQAIAAAGgCIAKgFIABAAIAAAMIgMADIgMACQgRAAgJgJgAlZgTQgFAFAAAJIAlAAQAAgJgFgFQgEgEgIAAQgJAAgGAEgAKYAhIAAgkIgBgIIgBgGIgEgEQgDgBgEgBQgFABgEACIgKAGIABADIAAAEIAAAoIgLAAIAAgkIgBgIQAAgEgCgCQgBgDgDgBQgCgBgFgBQgEABgFACIgJAGIAAAvIgLAAIAAhAIALAAIAAAIQAGgFAEgDQAGgCAGAAQAGAAAFADQAFADACAFQAHgGAFgCQAFgDAHAAQALAAAFAHQAFAHAAALIAAApgAGVAhIAAgQIAOAAIAAAQgAFxAhIAAgkIgBgIIgCgGQgBgDgDgBQgDgBgFgBQgEABgFACQgEACgFAEIAAAvIgLAAIAAhaIALAAIAAAiQAFgFAFgDQAGgCAGAAQAKAAAGAHQAFAGABAMIAAApgABlAhIgRgxIgRAxIgKAAIgShAIAMAAIAMAyIAQgyIAJAAIARAyIAMgyIALAAIgRBAgAmGAhIAAgkIAAgIIgCgGQgCgDgCgBQgDgBgEgBQgFABgEACQgGACgEAEIAAAvIgLAAIAAhAIALAAIAAAIQAFgFAGgDQAFgCAGAAQAKAAAGAHQAGAGgBAMIAAApgAnSAhIAAhAIALAAIAABAgAnzAhIAAhaIALAAIAABagAoUAhIAAgkIAAgIIgCgGQgCgDgCgBQgDgBgEgBQgFABgEACQgFACgFAEIAAAvIgLAAIAAhAIALAAIAAAIQAFgFAGgDQAFgCAGAAQALAAAFAHQAGAGAAAMIAAApgAkfABIAAgKIAkAAIAAAKgAnSgqIAAgLIALAAIAAALg");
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
	this.instance = new lib.flatguy();
	this.instance.setTransform(853.8,377.1,1,1,0,0,0,51.6,103.7);

	this.instance_1 = new lib.flatBat();
	this.instance_1.setTransform(74.2,385.75,1,1,0,0,0,52.9,107.4);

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

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.instance_2}]}).wait(1));

	// Layer_2
	this.sky = new lib.Symbol5a();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-7.4,-4.1,954.9,541.2), null);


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


(lib.mouthShow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {sad:1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer_1
	this.instance = new lib.Symbol10();
	this.instance.setTransform(13,6.6,1,1,0,0,0,13,6.6);

	this.instance_1 = new lib.Symbol9();
	this.instance_1.setTransform(15.15,7.95,1,1,0,0,0,12.8,7.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,27.9,15.9);


(lib.monstertail = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.dogspike();
	this.instance.setTransform(84.5,156.7,0.5931,0.5931,0,0,0,72.7,89);

	this.instance_1 = new lib.dogspike();
	this.instance_1.setTransform(213.05,129.45,0.5931,0.5931,0,0,0,72.7,89);

	this.instance_2 = new lib.dogspike();
	this.instance_2.setTransform(323.4,89.25,0.5931,0.5931,-14.9987,0,0,72.6,89);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_1
	this.instance_3 = new lib.ddg13();
	this.instance_3.setTransform(259.5,138,1,1,0,0,0,259.5,138);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monstertail, new cjs.Rectangle(0,0,519,275.9), null);


(lib.monsterdogbody = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ddg11();
	this.instance.setTransform(258.3,259.9,1,1,0,0,0,95.1,39.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_4
	this.instance_1 = new lib.dogspike();
	this.instance_1.setTransform(158.15,93.6,1,1,-2.9607,0,0,72.5,89);

	this.instance_2 = new lib.dogspike();
	this.instance_2.setTransform(317.55,88.9,1,1,0,0,0,72.5,88.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Layer_1
	this.instance_3 = new lib.ddg12();
	this.instance_3.setTransform(229.8,265.35,1,1,0,0,0,229.8,156.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.monsterdogbody, new cjs.Rectangle(0,0,459.6,421.9), null);


(lib.handRight = function(mode,startPosition,loop,reversed) {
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
	this.frame_23 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(1));

	// sleve
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#241E1E").s().p("AjPFFQA0itA8h6QCHlwArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIhsDMg");
	this.shape.setTransform(24.6725,36.0309);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("AjPFFQA0itA8h6QCHlwArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIhsDMg");
	this.shape_1.setTransform(24.6725,36.0309);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#464980").s().p("AjPFFQA0itA8h6QCHlwArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIhsDMg");
	this.shape_2.setTransform(24.6725,36.0309);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F52F30").s().p("AhdgFIAdhOICfBhIgjBGg");
	this.shape_3.setTransform(26.475,34.4375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#2B6FBA").s().p("Ah+BRQBfjyAhgOQARgHAeAKQAgAMAWAaQA+BFhiCwIgjBEg");
	this.shape_4.setTransform(32.735,17.9434);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AjPFFQA0itA8h6QCHlwArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIhsDMg");
	this.shape_5.setTransform(24.6725,36.0309);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FEB93A").s().p("AhvBtQAkh5ALiDICwBeIhnDBg");
	this.shape_6.setTransform(15.1125,57.625);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#009C27").s().p("AgvBeIgMgEQAaADAZgRQAegWAJgnQALgngQghQgMgcgWgLIALACQAhAKAOAhQARAigLAmQgKAngfAVQgUAQgXAAQgKAAgJgDg");
	this.shape_7.setTransform(16.545,59.3556);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#009C27").s().p("AgvBfIgMgEQAaACAZgRQAdgVAKgoQALgmgQgiQgMgbgWgMIAKADQAiAJAOAhQARAigMAmQgJAogfAVQgUAPgXAAQgJAAgKgCg");
	this.shape_8.setTransform(40.3612,19.141);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#009C27").s().p("AgVBKQgagcgDgoQgDgoAWgeQAVgeAhgDIANAAQgaAHgQAYQgWAfADAnQADApAaAbQAUAVAbADIgNACIgFAAQgfAAgXgYg");
	this.shape_9.setTransform(23.307,33.8608);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF9900").s().p("AiABBQAYg9AZgzQAbhIAXg7QAiAiBkgeQgHBIAfAPIhbClIgYAtQgrAJgrAvQAQhShIggg");
	this.shape_10.setTransform(23.0625,43.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#CC0000").s().p("AjPFFQAehkAhhSQBIAggQBSQArgvAsgJIhVCfgABZhgQhjAfgjgjQBdjyAjgOQARgHAdAKQAgAMAXAaQA+BFhjCxIgiA8QgfgPAHhIg");
	this.shape_11.setTransform(24.6725,36.0309);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF0000").s().p("AhhBEQAdhcAehOICHBDIhJCKg");
	this.shape_12.setTransform(13.65,61.675);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AhXABQAOgjAPghICSBAIgEAHIgjBAg");
	this.shape_13.setTransform(18.4875,51.275);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#2B6FBA").s().p("AijC+IAZg2QCHlxAqgRQARgHAeAKQAgAMAWAZQA+BFhiCwIh5Dbg");
	this.shape_14.setTransform(29.01,25.4934);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF9900").s().p("AgpARIAigUIhGALIAIgTIB2gUIggAmIA9gFIgOAeg");
	this.shape_15.setTransform(13.825,61.025);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#CC0000").s().p("AjPFFQAcheAfhOQAOgkAOghIAZg2QCHlwArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh5DaIgEAHIhsDMg");
	this.shape_16.setTransform(24.6725,36.0309);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("Ag7AAIAOgvIBpA0IgYArg");
	this.shape_17.setTransform(12.025,67.075);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D31F3A").s().p("AjPFFQA0itA8h6QCHlwArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIhsDMg");
	this.shape_18.setTransform(24.6725,36.0309);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AAlg8IACgCQAMAAgHAMQg7AtgfBEQAThLBAgwg");
	this.shape_19.setTransform(-8.6308,84.175);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AARhFIABgDQAMgEgEAOQgrA+gJBKQgEhOAvhBg");
	this.shape_20.setTransform(-5.6785,90.3306);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AAJhHIABgDQAMgFgCAPQgkBAAABMQgOhNAnhGg");
	this.shape_21.setTransform(-0.1417,94.5609);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgOhGIAAgCQAIgJAEAOQgJBKAcBGQgphDAKhQg");
	this.shape_22.setTransform(6.796,96.0777);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#2B6FBA").s().p("AgcCfQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgPQAIgQALgHIAIgEQANg1AchNICLA4IhGByIAFAKQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgUBMIgEAAQgGAAgFgFg");
	this.shape_23.setTransform(8.0528,74.5429);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFCC00").s().p("AidBnQCZkfAlgPQARgHAdAKQAgAMAXAZQA+BFhjCwQgDAGgmBvg");
	this.shape_24.setTransform(29.685,20.3559);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#339933").s().p("AhqCQQAaicAKiDICxBeIhoDBg");
	this.shape_25.setTransform(15.6625,57.625);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#F52F30").s().p("AhqCQIAFgfIAOhiQALhSAGhMIAlAUICMBKIhoDBg");
	this.shape_26.setTransform(15.6625,57.625);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#2B6FBA").s().p("AilC8QAOggAPgdQCHlxAqgRQARgHAeAKQAgAMAWAZQA+BFhiCwIh9DjIgFAKg");
	this.shape_27.setTransform(28.8475,26.3559);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FF9900").s().p("AhqCzIAFgfIAOhiIAgjkICiCkIhoDBg");
	this.shape_28.setTransform(15.6625,54.125);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#49006D").s().p("AilC8QAOggAPgdQCHlxAqgRQARgHAeAKQAgAMAWAZQA+BFhiCwIh9DjIgFAKg");
	this.shape_29.setTransform(28.8475,26.3559);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FF3300").s().p("AidBnQCZkfAlgPQARgHAdAKQAgAMAXAZQA+BFhjCwQgDAGgmBvg");
	this.shape_30.setTransform(29.685,20.3559);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FF9900").s().p("AidBnQCZkfAlgPQARgHAdAKQAgAMAXAZQA+BFhjCwQgDAGgmBvg");
	this.shape_31.setTransform(29.685,20.3559);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#000000").s().p("AgWg7QAJgEAMABQALABAOAFQAgAMAWAZQANAOAGASIjBAyQAzhxAXgJg");
	this.shape_32.setTransform(35.225,6.3782);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FF0000").s().p("AhzDpQA0itA8h4QAhhdAdhHIA5gUIi/Hpg");
	this.shape_33.setTransform(15.4625,45.1625);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#241E1E").s().p("Ai7EqIC/npIg4AVQAXg6ATgqIDBgzQAXBJhPCNIh9DhIhsDMg");
	this.shape_34.setTransform(26.6621,39.8375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[]},1).to({state:[{t:this.shape_27},{t:this.shape_26}]},1).to({state:[{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[]},1).to({state:[{t:this.shape_1}]},1).to({state:[]},1).to({state:[{t:this.shape_34},{t:this.shape_33},{t:this.shape_32}]},1).wait(1));

	// Layer_2
	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#00B02B").s().p("Ah+iRQAih0A6ggQBlg3AcAiQAcAiAcAtQAdAshhCzQhgCxgKgRQgSBmguBOQh1jhBOj4g");
	this.shape_35.setTransform(32.5868,31.5898);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#00BB2E").s().p("AiiHIQgIgIALgvIABgLQgFABgFgCIgBAAIAAADIgdA0QgJACgFgJQgHgKAUgrQADgFACgHIADgGIgCgCIg6AmQgIgDgBgKQABgMAmgcIAKgHIAGgEIgBgFIAAAAIg6AQQgGgGACgJQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQgFi9B0h6QAak2Blg4QBmg3AbAiQAcAiAdAtQAcAthhCyQhhCxgUgbQgODJiHBbIAJARQACAHgBAHIgBAKIADAMQAMAvgIAIQgGAIgJgDIgOgvIgCABQgLAMgRAGIgBABIAAgBIgKACIgVBMIgEABQgGAAgFgFg");
	this.shape_36.setTransform(21.4571,44.8826);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#666666").s().p("Ag4CHIg7gtQgTgPgDgZIgBgLQABgOAIgNQAEASAKAPQAIALALAJIA7AtQAbAVAggCQgNAOgVADIgJABQgUAAgPgMgAgTBXIg7gtQgLgJgGgOQgEgHgBgJIgBgBQgCgXAOgTIAdglQAPgTAXgDIABAAQAKgBAIABQANADAMAJIA6AtQAUAPADAYQADAXgPAUIgcAlQgQASgYAEIgIAAQgSAAgQgMgABihCIg6gtQgbgUggABQANgMATgDIABAAQAYgDATAPIA7AtQATAPADAYQADAVgKARQgGgigbgVg");
	this.shape_37.setTransform(33.1333,101.5831);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#333333").s().p("AhKCeIg7gtQgdgWgEgmQgDgTAFgQQAEgQALgOIBkiBQAWgdAkgFQAlgFAdAXIA7AtQAdAWAEAlQAGAlgXAdIhjCBQgXAdgkAFIgBAAIgMABQgdAAgYgTgAiKAnIABALQADAZATAPIA7AtQATAPAZgEQAVgDANgOQggACgbgVIg7gtQgLgJgIgLQgKgPgEgSQgIANgBAOgAg8hNIgdAlQgOATACAXIABABQABAJAEAHQAGAOALAJIA7AtQATAPAXgDQAYgEAQgSIAcglQAPgUgDgXQgDgYgUgPIg6gtQgMgJgNgDQgIgBgKABIgBAAQgXADgPATgAAohvIA6AtQAbAVAGAiQAKgRgDgVQgDgYgTgPIg7gtQgTgPgYADIgBAAQgTADgNAMIAFAAQAdAAAZATg");
	this.shape_38.setTransform(33.1228,101.5507);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#663300").s().p("AgTAMIAEgOIAKgDIAAACIABgCQAKgEAJgGIARANIAHAZQAJACAGgIIACgCIBxBYIgaAjgAhngzIAIgDIAAAAIABAGIgDABgAiohmIAagjIAwAlIgBADQgIAQgFACIgVAHg");
	this.shape_39.setTransform(10.475,83.6);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#339933").s().p("AgXChQgIgIAKgvIACgLQgFABgGgCIgBAAIABADIgeA0QgJACgFgJQgGgKATgrQADgFACgHIAEgGIgCgCIg6AmQgJgDAAgKQAAgMAmgcIALgHIAFgEIAAgFIgBAAIg5AQQgHgGADgJQADgLAtgPQAGgCAHgPQAIgQAMgHIAZgQQARg/ATg7IB2AxIhCB2IAJARQADAHgCAHIAAAKIADAMQAMAvgIAIQgGAIgJgDIgPgvIgBABQgLAMgSAGIAAABIAAgBIgKACIgUBMIgFABQgFAAgFgFg");
	this.shape_40.setTransform(7.6278,74.3929);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FF3300").s().p("Ai2EIQAihlAphZQB6luArgRQARgHAdAKQAgAMAXAZQA+BFhjCxIh8DiIg9Bug");
	this.shape_41.setTransform(27.1725,31.3684);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#8A8A8A").s().p("AgsAzQgTgVAAgeQAAgdATgVQATgWAZAAQAaAAATAWQATAVAAAdQAAAegTAVQgTAWgaAAQgZAAgTgWg");
	this.shape_42.setTransform(34.45,106.025);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#525252").s().p("AhmBfQgzgyAAhGQAAgpARgiQAxgtBEABQBHAAAzAxQAzAzAABHQAAAogQAhQgyAthEAAQhHABgzgzg");
	this.shape_43.setTransform(34.775,105.15);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#333333").s().p("AB+BLQgBhHgzgyQgzgyhHAAQhEAAgxAsQAMgZAWgVQAzgyBJAAQBGAAA0AyQAzAyAABHQAABHgzAyIgGAFQARghAAgpg");
	this.shape_44.setTransform(37.65,100.2625);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#333333").s().p("AgUAMIAEgOIAKgDIAAACIABgCQALgEAIgGIAQAMIAIAaQAJACAGgIIACgCIByBYIgaAjgAhng0IAHgCIAAAAIABAGIgCABgAiohmIAagjIAwAlIgCADQgIAQgFACIgUAHg");
	this.shape_45.setTransform(10.475,83.6);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#F52F30").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape_46.setTransform(19.9878,45.5237);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#000000").s().p("Ag4DpQgIgHAKgvIACgLQgFAAgGgCIgBAAIABADIgeA1QgJABgFgJQgGgJATgsQADgFACgGIAEgGIgCgCIg6AmQgJgEAAgKQAAgLAmgcIALgIIAFgDIAAgFIgBAAIg5AQQgHgGADgKQADgLAtgPQAGgCAHgQQAIgQAMgHIAZgQQAniPAzh6ICCBKIgFAJIh/DkIAJARQADAHgCAHIAAALIADAMQAMAugIAIQgGAIgJgCIgPgwIgBABQgLANgRAFIAAACIAAgCIgKADIgVBMIgFAAQgFAAgFgFg");
	this.shape_47.setTransform(10.9278,67.1429);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#000000").s().p("AiTHBQgIgHALgvIABgLQgFAAgFgCIgBAAIAAADIgdA1QgJABgFgJQgHgJAUgsQADgFACgGIADgGIgCgCIg6AmQgIgEgBgKQABgLAmgcIAKgIIAGgDIgBgFIAAAAIg6AQQgGgGACgKQAEgLAtgPQAFgCAIgQQAIgQALgHIAagQQAuirBBiLQB6lvArgSQARgHAdAKQAgAMAXAaQA+BFhjCxIh9DhIh+DlIAJARQACAHgBAHIgBALIADAMQAMAugIAIQgGAIgJgCIgOgwIgCABQgLANgRAFIgBACIAAgCIgKADIgVBMIgEABQgGAAgFgGg");
	this.shape_48.setTransform(19.9878,45.5237);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_36},{t:this.shape_35}]},6).to({state:[]},1).to({state:[{t:this.shape_39},{t:this.shape_38},{t:this.shape_37}]},3).to({state:[]},1).to({state:[{t:this.shape_41},{t:this.shape_40}]},3).to({state:[{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42}]},1).to({state:[{t:this.shape_46}]},1).to({state:[]},1).to({state:[{t:this.shape_47}]},3).to({state:[{t:this.shape_48}]},1).to({state:[]},1).wait(2));

	// arm
	this.hand = new lib.Symbol103();
	this.hand.name = "hand";
	this.hand.setTransform(19.95,45.55,1,1,0,0,0,25.4,45.5);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(24));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.3,-1.2,67.6,120.9);


(lib.handLeft = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(24));

	// sleve
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#241E1E").s().p("Ai0FAQgegRgSgdQgxhOCAieIChjIIB1iqIBxBIQhCB8hSB3Qi4FTgtAKIgIABQgQAAgVgNg");
	this.shape.setTransform(23.4698,95.566);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("Ai0FAQgegRgSgdQgxhOCAieIChjIIB1iqIBxBIQhCB8hSB3Qi4FTgtAKIgIABQgQAAgVgNg");
	this.shape_1.setTransform(23.4698,95.566);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#464980").s().p("Ai0FAQgegRgSgdQgxhOCAieIChjIIB1iqIBxBIQhCB8hSB3Qi4FTgtAKIgIABQgQAAgVgNg");
	this.shape_2.setTransform(23.4698,95.566);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F52F30").s().p("AhXgaIAkgyICLBhIgfA4g");
	this.shape_3.setTransform(21.6375,96.075);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#2B6FBA").s().p("AhOClQgegRgSgdQgkg6A7hjQAWgkAigqIAsg8ICPBnIgkBAQhpCyggAHIgIABQgQAAgVgMg");
	this.shape_4.setTransform(13.2698,111.116);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ai0FAQgegRgSgdQgxhOCAieIChjIIB1iqIBxBIQhCB8hSB3Qi4FTgtAKIgIABQgQAAgVgNg");
	this.shape_5.setTransform(23.4698,95.566);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FEB93A").s().p("AiGAoIAIAAICTitIByBIQg1BihABhg");
	this.shape_6.setTransform(34.175,75.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#009C27").s().p("AgWBaQgfgOgJgjQgLgkARgkQAQglAhgRQAggRAgAOIALAGQgagGgbANQggAQgQAmQgRAkALAkQAHAcAWAQIgMgFg");
	this.shape_7.setTransform(33.2839,75.9089);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#009C27").s().p("AgWBaQgfgOgJgjQgLgkARgkQAQglAhgRQAggRAgAOIALAGQgagGgbANQggAQgQAmQgRAkALAkQAHAcAWAQIgMgFg");
	this.shape_8.setTransform(3.4839,111.9089);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#009C27").s().p("AglBiIgNgCQAbgDAUgVQAagbADgoQADgogWgeQgQgZgZgGIAMAAQAhACAVAfQAWAegDAoQgDAogbAbQgWAYgfAAIgFAAg");
	this.shape_9.setTransform(22.099,99.2983);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF9900").s().p("AiKAhIAHgKQAUgbgNAIQBrh5AdglQANAVByg0QgeBHAdAqIggAvIhQCPIgKARIAAgBIhOA0QgRiFg7gUg");
	this.shape_10.setTransform(22.225,96.325);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#CC0000").s().p("Ai0FAQgegRgSgdQgxhOCAieIAGgHIgHAKQA6AUARCEIBPgzQhqC3ghAHIgIABQgQAAgVgNgAB+ixQhyA0gMgVIAMgQIB1iqIBxBIQg1Bjg/BgQgegpAehHg");
	this.shape_11.setTransform(23.4698,95.566);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF0000").s().p("AhmAYIBdiHIBwBIQgpBMgvBLg");
	this.shape_12.setTransform(37.3625,73.4875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AhUgKIAcgjIAYgiIB1BXQgXAkgYAkg");
	this.shape_13.setTransform(30.35,83.825);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#2B6FBA").s().p("AhxDaQgdgRgSgdQgxhOB/idICGimIB7BaIgOAUQi4FTgtAKIgHAAQgQAAgWgMg");
	this.shape_14.setTransform(16.7073,105.791);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF9900").s().p("AAQAGIANAmIhjg2IANgUIAxAdIAAgyIBPBXIgKAQg");
	this.shape_15.setTransform(35.925,74.475);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#CC0000").s().p("Ai0FAQgegRgSgdQgxhOCAieICGilIAbgjIB1iqIBxBIQgpBNgvBLQgXAkgYAjIgNAUQi4FTgtAKIgIABQgQAAgVgNg");
	this.shape_16.setTransform(23.4698,95.566);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("Ag5gRIAgglIBTBBIgYAsg");
	this.shape_17.setTransform(42.525,65.925);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D31F3A").s().p("Ai0FAQgegRgSgdQgxhOCAieICGilIAbgjIA2hPIABAAIA+hbIBxBIQgXArgYAqIABABIgKAQIgBgBIgfAzQgXAkgYAjIgNAUQi4FTgtAKIgIABQgQAAgVgNg");
	this.shape_18.setTransform(23.4698,95.566);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AgzAqQBCgiAqg9QggBHhIAjIgDACQgLgDAKgKg");
	this.shape_19.setTransform(65.1424,53.5);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgkA4QA1g0AWhHQgJBNg6A4IgCACIgDAAQgIAAAFgMg");
	this.shape_20.setTransform(63.325,46.9129);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AgdA8QAvg5ANhKQAABOgzA+IgCACIgDABQgIAAAEgMg");
	this.shape_21.setTransform(58.5136,41.7257);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgKBEQAVhHgPhKQAcBJgYBNIAAADQgCACgDAAQgEAAgBgKg");
	this.shape_22.setTransform(52.3058,38.889);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#2B6FBA").s().p("AiSBQIBahkIgDgLQgBgHACgGIADgLIgBgMQgDgwAJgGQAHgHAJAEIAFAxIACAAQANgKARgDIABgBIAAABIAKAAIAjhHQAIgCAGAJQAGAJgTAsIgDALQAFAAAFADIABAAIAAgDIAnguQAIAAAEAKQAFAKgcAoIgGAKIgFAFIACACIBAgbQAHAGgBAKQgDALgqAVIgMAFIgGACIgBAFIABAAIA7gFQAGAHgEAJQgGAKgvAGQgGABgKAOQgKAOgNAFIgIADQgWAygpBHg");
	this.shape_23.setTransform(46.3563,60.0888);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFCC00").s().p("AhhCwQgegRgSgdQgwhNChjwIC9BzQipD7goAJIgIAAQgQAAgVgMg");
	this.shape_24.setTransform(15.1756,109.991);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#339933").s().p("Ah/AZIAAAAICoisIBXBFQgvBkgmB+g");
	this.shape_25.setTransform(34.2375,77.225);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#F52F30").s().p("Ah/AZIAAAAICoisIBXBFQgOAegNAgQgfBLgbBZg");
	this.shape_26.setTransform(34.2375,77.225);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#2B6FBA").s().p("Ah3DjQgegRgSgdQgxhPCAicICTi4IB6BYIgaAnQi4FTgtAKIgIABQgQAAgVgMg");
	this.shape_27.setTransform(17.3698,104.941);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FF9900").s().p("Ah4gWICniiIBKBJQgPAegMAgQgcBDgvCng");
	this.shape_28.setTransform(33.4,81.9);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#49006D").s().p("Ah3DjQgegRgSgdQgxhPCAicICNixIAGgHIB6BYIgaAnIgOAaQisE5grAKIgIABQgQAAgVgMg");
	this.shape_29.setTransform(17.3698,104.941);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FF3300").s().p("AhhCwQgegRgSgdQgwhNChjwIC9BzQipD7goAJIgIAAQgQAAgVgMg");
	this.shape_30.setTransform(15.1756,109.991);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FF9900").s().p("AhhCwQgegRgSgdQgwhNChjwIC9BzQipD7goAJIgIAAQgQAAgVgMg");
	this.shape_31.setTransform(15.1756,109.991);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FF0000").s().p("AiYBzICIioIBzipIA2AiIkpGbg");
	this.shape_32.setTransform(26.4,84.6125);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#000000").s().p("AAGB5QgdgRgSgdIgBgDQgphHBiiFIAoEHIgEABIgIABQgQAAgVgMg");
	this.shape_33.setTransform(4.7715,115.541);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#241E1E").s().p("AjOAzIAWgdIAagfIAIBrIEpmcIA8AmQhCB8hSB3QiwFDgxAZg");
	this.shape_34.setTransform(26.9625,97.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[]},1).to({state:[{t:this.shape_27},{t:this.shape_26}]},1).to({state:[{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[]},1).to({state:[{t:this.shape_1}]},1).to({state:[]},1).to({state:[{t:this.shape_34},{t:this.shape_33},{t:this.shape_32}]},1).wait(1));

	// Layer_2
	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#00B32C").s().p("AhMC/QgagEgeg6Qgeg5BmiEQBJhgBFgtQBZCDgxCdQg9Bcg1AMQgvALgWAAQgVAAAGgLg");
	this.shape_35.setTransform(9.6568,106.5074);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#00BB2E").s().p("AkIGSQgagEgeg5Qgeg5BmiFQBliFBdghQAwi9CFg7IgGgTQgBgHACgGQADgHAAgEIgBgMQgEgwAJgHQAIgGAIAEIAGAxIACgBQANgKASgDIABgBIAAABIAKAAIAihIQAIgBAGAIQAGAKgSAsIgEAKQAGABAFADIABAAIAAgDIAmgvQAJAAADAKQAFALgbAnIgHAKIgEAGIABACIBAgbQAIAFgCAKQgCALgqAVIgLAFIgGADIgBAFIABAAIA7gGQAFAHgEAJQgFAKgvAHQgGABgKAPQgLAOgMAFIgcAMQgwDfhzA/Qh+EphhAVQgwALgWAAQgVAAAGgLg");
	this.shape_36.setTransform(28.4837,85.3462);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#F9B236").s().p("AhegzQAhgFAIgkIIaIaQgDAiglAHgAkbgfIiyiEIAwgEIgDgoICNBzQAOAMAPAFQAdAIAagaIAPgPQgDgIAAgLIgBgCIjejfIAwAAIAAgrIDCDEIAWAUIAMgBQAKAAAJADIAMgMQAmgmglguIh3iSIAvAEIAEgoICCCuQAuA/gzA0IgkAkIAAADQAAAGgCAHIgJgKQgJAlggAEIAIAIIgJABIgDAAIgnAnQgbAbgeAAQgcAAgegXgAiRiSQgJAIAAAMQAAAKAIAIQAIAHALABQALgBAIgHQAIgIgBgLQAAgLgHgIQgIgIgLABIgBAAQgKAAgHAHgAnkjjIArgDIAEArIgsAEgAmjl2IAAgrIArgBIAAAsgAjkm7IADgrIAsAEIgEAsg");
	this.shape_37.setTransform(44.025,47.025);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#BF8929").s().p("ACjDNIgIgIQAggEAJglIAJAKIAWAWQgIAkggAFgACGCrQgIgHAAgLQAAgLAJgIQAHgIALAAQALAAAIAIQAHAIAAALQABALgIAHQgIAIgLABQgLgBgIgIgAjiAiIBXgIIAEAuIADApIgwAEIgmADgAjLA1IAEAsIArgEIgEgrgAh4hIIgoAAIAAhWIBXgBIAAAtIAAAqgAiKiIIABArIArAAIAAgsgABEiKIgngEIAHhWIBXAGIgFAwIgDAogAA0iiIArAEIAEgrIgsgEg");
	this.shape_38.setTransform(15.9,18.95);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FF3300").s().p("AiKEFQgegRgSgdQgxhOCAidIChjJIAqg0IBoBgQgfA1ghAwQi4FTgtAKIgIABQgQAAgVgNg");
	this.shape_39.setTransform(19.2573,101.466);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#339933").s().p("AihBmIB7iXIgGgSQgBgHACgHQADgHAAgDIgBgNQgEgvAJgHQAIgHAIAEIAGAyIACgBQAMgLASgCIABgCIAAACIAKgBIAihHQAIgCAGAJQAGAJgSAsIgEALQAGAAAFAEIABAAIAAgEIAmguQAJAAADAJQAFALgbAoIgHAKIgEAFIABACIBAgbQAIAFgCAKQgCALgqAVIgLAGIgGACIgBAFIABAAIA7gFQAFAHgEAJQgFAKgvAHQgGABgKAOQgLAPgMAEIgcALQguBkg0BXg");
	this.shape_40.setTransform(45.0513,63.8638);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#F52F30").s().p("Aj4GcQgdgRgSgdQgxhPB/idICjjJICjjLIgFgTQgCgHADgGQACgHAAgEIgBgMQgDgwAJgHQAIgGAIAEIAGAxIABgBQAOgKASgDIAAgBIAAABIAKAAIAihIQAJgBAFAIQAHAKgSAsIgEAKQAFABAFADIABAAIAAgDIAmgvQAJAAAEAKQAEALgaAnIgHAKIgFAGIACACIBAgbQAHAFgBAKQgCALgrAVIgLAFIgGADIAAAFIAAAAIA7gGQAGAHgFAJQgFAKgvAHQgFABgLAPQgKAOgNAFIgcAMQhLCghYB+Qi4FUgtAKIgIABQgPAAgWgMg");
	this.shape_41.setTransform(30.2461,86.4298);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FF9900").s().p("Aj4GcQgdgRgSgdQgxhPB/idICjjJICjjLIgFgTQgCgHADgGQACgHAAgEIgBgMQgDgwAJgHQAIgGAIAEIAGAxIABgBQAOgKASgDIAAgBIAAABIAKAAIAihIQAJgBAFAIQAHAKgSAsIgEAKQAFABAFADIABAAIAAgDIAmgvQAJAAAEAKQAEALgaAnIgHAKIgFAGIACACIBAgbQAHAFgBAKQgCALgrAVIgLAFIgGADIAAAFIAAAAIA7gGQAGAHgFAJQgFAKgvAHQgFABgLAPQgKAOgNAFIgcAMQhLCghYB+Qi4FUgtAKIgIABQgPAAgWgMg");
	this.shape_42.setTransform(30.2461,86.4298);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#000000").s().p("AjKCbIAogxICkjLIgFgSQgBgHACgHQACgHAAgDIAAgNQgEgvAIgHQAIgHAIAEIAGAyIACgBQANgLASgCIABgCIAAACIAKgBIAihHQAIgCAGAJQAGAJgSAsIgEALQAGAAAFAEIABAAIAAgEIAmguQAJAAADAJQAFALgbAoIgHAKIgEAFIABACIBAgbQAIAFgCAKQgCALgqAVIgLAGIgGACIgBAFIABAAIA7gFQAFAHgEAJQgFAKgvAHQgGABgKAOQgLAPgMAFIgcALQhKCdhVB9g");
	this.shape_43.setTransform(40.9888,68.6513);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_36},{t:this.shape_35}]},6).to({state:[]},1).to({state:[{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37}]},7).to({state:[]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[]},1).to({state:[{t:this.shape_43}]},2).to({state:[]},2).wait(2));

	// arm
	this.hand = new lib.Symbol101();
	this.hand.name = "hand";
	this.hand.setTransform(30.25,86.45,1,1,0,0,0,31,42.4);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(24));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.8,-3.9,99.39999999999999,132.8);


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


(lib.dogMonster = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {waiting:0,start:23};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_22 = function() {
		this.gotoAndPlay("waiting");
	}
	this.frame_94 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(22).call(this.frame_22).wait(72).call(this.frame_94).wait(1));

	// head
	this.head = new lib.dogHead();
	this.head.name = "head";
	this.head.setTransform(167.3,188.55,0.1981,0.1981,0,0,0,59.3,100.2);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:59.6,regY:100.5,rotation:14.9985,y:188.6},10).to({regX:59.3,regY:100.2,rotation:0,y:188.55},12).to({regX:59.5,regY:100.7,rotation:-15.218,x:227.85,y:126.25},4).to({x:268.95,y:126.55},4).to({regX:59.8,rotation:35.7603,x:303.85,y:145.55},4).to({regX:60.1,rotation:28.02,x:333.85,y:189.8},6).to({regX:60.2,scaleX:0.198,scaleY:0.198,rotation:2.7868,x:354,y:161.35},3).to({regY:101,scaleX:0.1981,scaleY:0.1981,rotation:-22.2277,x:374.1,y:132.85},3).to({regY:101.1,scaleX:0.198,scaleY:0.198,rotation:4.5531,x:420.1,y:139.35},5).to({regX:60.5,regY:101,rotation:31.6717,x:466,y:145.75},5).to({regX:61,regY:101.5,rotation:-3.9947,x:508.3,y:199.8},7).to({regX:61.1,regY:101.9,scaleX:0.1979,scaleY:0.1979,rotation:-22.7664,x:515.9,y:174.75},1).to({regY:101.5,rotation:-19.2915,x:538.45,y:147.95},3).to({regY:102,scaleX:0.1978,scaleY:0.1978,rotation:-4.9655,x:583.35,y:130.2},5).to({regX:61.4,regY:102.2,scaleX:0.1977,scaleY:0.1977,rotation:-1.1986,x:615.85,y:132.25},4).to({regX:61,regY:101.5,scaleX:0.198,scaleY:0.198,rotation:37.497,x:644.1,y:163.8},5).to({regX:61.4,scaleX:0.1976,scaleY:0.1976,rotation:7.3813,x:680,y:198.3},4).to({regY:101.7,rotation:2.7617,x:686.9,y:192.55},1).to({regX:61.6,regY:101.9,rotation:-1.761,x:699.9,y:174.85},1).to({regX:61.5,regY:101.8,scaleX:0.1977,scaleY:0.1977,rotation:-10.9396,x:725.95,y:139.15},2).to({regX:61.1,scaleX:0.198,scaleY:0.198,rotation:0.2871,x:843.5,y:126.1},5).wait(1));

	// frontRight
	this.leg1 = new lib.dogpaw();
	this.leg1.name = "leg1";
	this.leg1.setTransform(166.95,212,0.1981,0.1981,14.9974,0,0,32.8,-7.2);

	this.timeline.addTween(cjs.Tween.get(this.leg1).wait(22).to({regX:33.4,regY:-7.3,rotation:-60.0006,x:230.55,y:152},4).to({rotation:-60.0006,x:262.6,y:150.15},4).to({rotation:8.9566,x:285.05,y:173.15},4).to({regY:-7.2,rotation:-21.0432,x:330.15,y:218.95},6).to({regY:-7,scaleX:0.198,scaleY:0.198,rotation:-3.5386,x:360.5,y:187.65},3).to({regX:33.1,rotation:13.7236,x:384.4,y:156.25},3).to({regX:33.2,regY:-6.9,rotation:3.0439,x:423.45,y:151.05},5).to({regX:33.8,regY:-7.1,rotation:-7.3676,x:451.7,y:165.35},5).to({regX:34,regY:-7,rotation:-1.3293,x:500.1,y:225},7).to({regX:34.5,regY:-6.8,scaleX:0.1977,scaleY:0.1977,rotation:26.1793,x:526.45,y:192.05},1).to({regX:33.9,regY:-6.3,scaleX:0.1976,scaleY:0.1976,rotation:-71.8365,x:547.55,y:172.85},3).to({regX:34.6,regY:-6.4,scaleX:0.1977,scaleY:0.1977,rotation:-58.9475,x:578.65,y:155.2},5).to({regX:34.9,regY:-6.2,rotation:-11.7939,x:610.5,y:156.3},4).to({regX:34,regY:-7.2,scaleX:0.198,scaleY:0.198,rotation:46.8927,x:619.15,y:179.2},5).to({regX:34.4,regY:-7,scaleX:0.1976,scaleY:0.1976,rotation:16.8861,x:669.65,y:219},4).to({regX:34.6,scaleX:0.1975,scaleY:0.1975,rotation:7.2776,x:678.85,y:223.3},1).to({regX:34.4,regY:-6.7,scaleX:0.1977,scaleY:0.1977,rotation:-21.2626,x:734.85,y:163.75},3).to({regY:-7,scaleX:0.1979,scaleY:0.1979,rotation:-35.3097,x:846.95,y:156.6},5).wait(1));

	// backRight
	this.leg2 = new lib.dogpaw();
	this.leg2.name = "leg2";
	this.leg2.setTransform(117.45,228.45,0.1981,0.1981,-60.0012,0,0,31.3,-9.9);

	this.timeline.addTween(cjs.Tween.get(this.leg2).wait(22).to({regX:31.8,regY:-10.3,rotation:45,x:173.95,y:162},4).to({regX:31.9,regY:-10.6,rotation:75.0015,x:207.6,y:144.95},4).to({regX:32.7,regY:-10.3,rotation:38.2207,x:241.85,y:138.85},4).to({regY:-10.1,rotation:8.2206,x:274.05,y:209.25},6).to({regX:32.8,scaleX:0.1978,scaleY:0.1978,rotation:23.0843,x:304.9,y:202.9},3).to({regX:32.9,scaleX:0.198,scaleY:0.198,rotation:38.22,x:335.7,y:183.75},3).to({regX:33,scaleX:0.1978,scaleY:0.1978,rotation:65.1986,x:365,y:151.5},5).to({regY:-10.6,scaleX:0.198,scaleY:0.198,rotation:92.124,x:403.5,y:130.9},5).to({regX:33.2,regY:-10.8,scaleX:0.1977,scaleY:0.1977,rotation:86.9033,x:429.15,y:151.85},3).to({regX:33.9,regY:-10.7,scaleX:0.198,scaleY:0.198,rotation:23.1626,x:444.8,y:205},4).to({regX:34.4,regY:-10.5,scaleX:0.1976,scaleY:0.1976,rotation:-33.2041,x:480.1,y:223.6},1).to({regX:34,regY:-10.6,rotation:37.5975,x:498.65,y:197.85},3).to({regX:34.2,regY:-10.7,scaleX:0.1977,scaleY:0.1977,rotation:55.6709,x:524,y:163},5).to({regX:34.5,rotation:75.9863,x:558.4,y:138},4).to({regX:34.1,regY:-11,scaleX:0.198,scaleY:0.198,rotation:101.3835,x:601.25,y:122.85},5).to({regX:34.6,regY:-11.2,scaleX:0.1978,scaleY:0.1978,rotation:31.1017,x:618.3,y:188.5},4).to({regX:34.8,regY:-10.9,scaleX:0.1975,scaleY:0.1975,rotation:31.0602,x:621.25,y:206.95},1).to({regX:35.2,regY:-11.2,scaleX:0.1972,scaleY:0.1972,rotation:60.8567,x:636.75,y:218.5},1).to({regX:34.8,regY:-11.3,scaleX:0.1975,scaleY:0.1975,rotation:30.856,x:681,y:186.45},2).to({regX:34.4,regY:-10.8,scaleX:0.198,scaleY:0.198,rotation:64.1795,x:791.15,y:166.05},5).wait(1));

	// dogtail
	this.tail = new lib.dogtail();
	this.tail.name = "tail";
	this.tail.setTransform(95.85,210,0.1981,0.1981,-45,0,0,70.5,202.2);

	this.timeline.addTween(cjs.Tween.get(this.tail).to({regX:70.9,regY:202.6,scaleX:0.1978,scaleY:0.1978,rotation:-14.9027,x:95.9,y:210.05},10).to({regX:70.5,regY:202.2,scaleX:0.1981,scaleY:0.1981,rotation:-45,x:95.85,y:210},12).to({rotation:-60.6689,x:159.6,y:134.65},4).to({x:202.65,y:112.45},4).to({rotation:29.3311,x:249,y:107.2},4).to({regX:70.6,regY:202.9,rotation:-8.1569,x:270.3,y:182.95},6).to({regX:70.7,regY:203.2,scaleX:0.1978,scaleY:0.1978,rotation:-34.3141,x:285,y:178.5},3).to({regX:70.8,regY:203.1,scaleX:0.1981,scaleY:0.1981,rotation:-60.386,x:311.45,y:165.15},3).to({regY:203.3,scaleX:0.1978,scaleY:0.1978,rotation:-33.3504,x:354.35,y:122.8},5).to({regX:70.9,regY:203.5,scaleX:0.1981,scaleY:0.1981,rotation:-6.4806,x:414.45,y:101.7},5).to({regX:71,regY:203.3,scaleX:0.198,scaleY:0.198,rotation:-3.7868,x:443.7,y:122.55},3).to({regX:70.9,regY:204.1,rotation:-0.4415,x:446.1,y:177.3},4).to({regX:70.8,regY:204.6,scaleX:0.1979,scaleY:0.1979,rotation:-42.4684,x:454.35,y:208.9},1).to({regY:204.2,scaleX:0.1977,scaleY:0.1977,rotation:-26.0626,x:472.95,y:181.05},3).to({regX:70.9,scaleX:0.1978,scaleY:0.1978,rotation:-58.1666,x:508.5,y:134.65},5).to({regX:71,regY:204.5,scaleX:0.1977,scaleY:0.1977,rotation:-11.0238,x:554.6,y:109.7},4).to({regX:71.2,regY:204.1,scaleX:0.198,scaleY:0.198,rotation:47.7795,x:624.55,y:102},5).to({regX:71.4,regY:204,scaleX:0.1976,scaleY:0.1976,rotation:32.8235,x:626.3,y:128.95},2).to({regY:204.2,scaleX:0.1977,scaleY:0.1977,rotation:17.8587,x:621.05,y:163.6},2).to({regX:71.5,scaleX:0.1975,scaleY:0.1975,rotation:13.2687,x:621.65,y:177.85},1).to({regX:71.9,regY:204.8,rotation:-21.4495,x:623.3,y:190.9},1).to({regX:71.8,regY:204.2,scaleX:0.1977,scaleY:0.1977,rotation:-0.4556,x:660.9,y:164.4},2).to({regX:71.2,scaleX:0.198,scaleY:0.198,rotation:10.5722,x:775.2,y:139.25},5).wait(1));

	// body
	this.body = new lib.monsterdogbody();
	this.body.name = "body";
	this.body.setTransform(125.6,193.45,0.1981,0.1981,-31.4473,0,0,229.7,211.2);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(22).to({regY:211.5,rotation:-14.9974,x:193.8,y:128.75},4).to({regX:229.9,scaleX:0.1978,scaleY:0.1978,rotation:30.4467,x:277.5,y:128.2},8).to({regX:230.1,regY:211.6,scaleX:0.1977,scaleY:0.1977,rotation:4.6931,x:302.75,y:188.5},6).to({regX:229.8,regY:212,scaleX:0.1974,scaleY:0.1974,rotation:-9.533,x:306.8,y:187.3},1).to({regX:230.2,regY:211.6,scaleX:0.1975,scaleY:0.1975,rotation:-34.8147,x:342.5,y:147.6},5).to({regX:230.4,regY:211.8,scaleX:0.1973,scaleY:0.1973,rotation:-8.5167,x:389.2,y:120.9},5).to({regX:230.2,regY:211.6,rotation:30.5489,x:443.1,y:122.35},5).to({regX:230.6,regY:211.7,scaleX:0.1971,scaleY:0.1971,rotation:14.047,x:478.5,y:187.85},7).to({regX:230.3,regY:211.9,scaleX:0.1972,scaleY:0.1972,rotation:-43.1277,x:482.45,y:187.6},1).to({regX:230.5,regY:212.1,scaleX:0.1971,scaleY:0.1971,rotation:-15.322,x:544.75,y:129.2},8).to({regY:211.8,scaleX:0.1974,scaleY:0.1974,rotation:65.4164,x:636.5,y:135.4},9).to({regX:230.8,regY:211.7,scaleX:0.1977,scaleY:0.1977,rotation:21.2661,x:652.65,y:176.4},4).to({regX:231.2,scaleX:0.1976,scaleY:0.1976,rotation:10.994,x:654.25,y:187.2},1).to({regX:230.6,regY:212,scaleX:0.1977,scaleY:0.1977,rotation:-10.5615,x:657.8,y:188.2},1).to({regX:229.7,regY:211.5,scaleX:0.1981,scaleY:0.1981,rotation:-14.9974,x:809.4,y:132.1},7).wait(1));

	// tail
	this.mtail = new lib.monstertail();
	this.mtail.name = "mtail";
	this.mtail.setTransform(101.45,215.55,0.1981,0.1981,13.9817,0,0,474.4,61.4);

	this.timeline.addTween(cjs.Tween.get(this.mtail).wait(22).to({regY:61.5,rotation:-8.5046,x:162.4,y:137.6},4).to({x:197.6,y:122.15},4).to({regX:474.8,regY:61.4,rotation:90.4502,x:240.55,y:115.95},4).to({regX:474.9,regY:61.2,rotation:69.6454,x:262.8,y:198.3},6).to({regX:475.2,regY:61.3,scaleX:0.1978,scaleY:0.1978,rotation:33.5638,x:290.5,y:186.75},3).to({regX:474.9,regY:61.2,scaleX:0.1981,scaleY:0.1981,rotation:-2.601,x:318.15,y:175.3},3).to({regX:475.4,regY:61.7,scaleX:0.1977,scaleY:0.1977,rotation:19.0782,x:352.55,y:134.85},5).to({regX:475.3,regY:61.2,scaleX:0.198,scaleY:0.198,rotation:70.7427,x:406.65,y:109},5).to({regY:61.3,scaleX:0.1978,scaleY:0.1978,rotation:71.21,x:428.35,y:125.2},3).to({regX:475.8,regY:61.4,scaleX:0.198,scaleY:0.198,rotation:71.7284,x:439.1,y:190.3},4).to({regX:476.3,scaleX:0.1976,scaleY:0.1976,rotation:25.6724,x:456.15,y:216.8},1).to({regX:475.7,regY:61.2,rotation:15.3855,x:472.75,y:192.9},3).to({regX:475.9,regY:61.5,scaleX:0.1978,scaleY:0.1978,rotation:-2.0072,x:514.65,y:141.2},5).to({regX:476.5,regY:61.6,scaleX:0.1975,scaleY:0.1975,rotation:48.8711,x:543.3,y:115.05},4).to({regX:475.8,regY:61.1,scaleX:0.198,scaleY:0.198,rotation:79.0019,x:621.15,y:107.3},5).to({regX:475.7,regY:61,scaleX:0.1978,scaleY:0.1978,rotation:84.9596,x:621.9,y:135.25},2).to({regX:476.2,regY:61.1,rotation:90.6806,x:615.9,y:169.9},2).to({regX:476.3,regY:60.9,scaleX:0.1977,scaleY:0.1977,rotation:81.6866,x:615.75,y:183.55},1).to({regX:476.8,regY:60.6,scaleX:0.1974,scaleY:0.1974,rotation:42.4724,x:626.45,y:196.15},1).to({regX:476.7,regY:60.8,scaleX:0.1976,scaleY:0.1976,rotation:53.9671,x:652.15,y:169.5},2).to({regX:475.9,regY:61.1,scaleX:0.1979,scaleY:0.1979,rotation:41.7971,x:777.95,y:145.5},5).wait(1));

	// frontLeft
	this.leg3 = new lib.dogpaw();
	this.leg3.name = "leg3";
	this.leg3.setTransform(169.65,205,0.1981,0.1981,14.9974,0,0,27,12.1);

	this.timeline.addTween(cjs.Tween.get(this.leg3).wait(22).to({regX:26.9,regY:12.7,rotation:-75.0058,x:231.35,y:152.75},4).to({x:265.9,y:153},4).to({regX:27.2,regY:12.8,rotation:-15.0051,x:293.65,y:176.15},4).to({regY:12.5,rotation:-30.0061,x:330.15,y:219.2},6).to({regY:12.8,scaleX:0.1979,scaleY:0.1979,rotation:-12.535,x:357.25,y:187.85},3).to({regX:26.9,regY:12.7,scaleX:0.198,scaleY:0.198,rotation:4.7644,x:384.3,y:156.4},3).to({regY:13.1,scaleX:0.1979,scaleY:0.1979,rotation:-5.7559,x:423.45,y:151.25},5).to({regX:27.8,regY:12.9,scaleX:0.198,scaleY:0.198,rotation:-16.3275,x:451.7,y:165.55},5).to({regX:27.7,regY:13.2,rotation:-10.2914,x:500.05,y:225.2},7).to({regX:27.6,regY:13.7,scaleX:0.1976,scaleY:0.1976,rotation:2.1555,x:524.05,y:191},1).to({regY:13.5,scaleX:0.1975,scaleY:0.1975,rotation:-80.8578,x:547.65,y:172.85},3).to({regX:27.9,regY:13.8,scaleX:0.1978,scaleY:0.1978,rotation:-67.9565,x:578.8,y:155.35},5).to({regX:28.2,regY:14.2,scaleX:0.1976,scaleY:0.1976,rotation:-20.8082,x:610.9,y:156.25},4).to({regX:27.7,regY:13.3,scaleX:0.198,scaleY:0.198,rotation:37.9308,x:618.95,y:179.35},5).to({regX:28.2,regY:13.8,scaleX:0.1976,scaleY:0.1976,rotation:7.8636,x:669.5,y:219.3},4).to({regY:13.9,rotation:-1.5399,x:678.65,y:223.6},1).to({regY:14,scaleX:0.1975,scaleY:0.1975,rotation:-11.0355,x:697.45,y:203.8},1).to({regX:28.7,regY:14.1,scaleX:0.1976,scaleY:0.1976,rotation:-30.274,x:734.95,y:164},2).to({regX:27.9,regY:13.8,scaleX:0.1979,scaleY:0.1979,rotation:-44.2754,x:847.05,y:156.9},5).wait(1));

	// backLeft
	this.leg4 = new lib.dogpaw();
	this.leg4.name = "leg4";
	this.leg4.setTransform(120.55,220.55,0.1981,0.1981,-60.0012,0,0,33.1,29.6);

	this.timeline.addTween(cjs.Tween.get(this.leg4).wait(22).to({regX:33.6,regY:28.9,rotation:29.9988,x:179.5,y:159.8},4).to({regX:33.8,regY:28.8,rotation:60.005,x:213.45,y:145.8},4).to({regX:34.4,regY:29.1,rotation:0,x:243.35,y:152.8},4).to({x:284.35,y:217.65},6).to({regY:29.3,scaleX:0.1979,scaleY:0.1979,rotation:14.8238,x:314.05,y:202.4},3).to({regX:34.6,regY:29.1,scaleX:0.198,scaleY:0.198,rotation:29.9984,x:343.6,y:186.95},3).to({regX:34.8,regY:29,scaleX:0.1977,scaleY:0.1977,rotation:56.9292,x:369.95,y:157.25},5).to({regX:34.5,regY:28.8,scaleX:0.198,scaleY:0.198,rotation:83.9006,x:405.6,y:139.1},5).to({regX:34.9,scaleX:0.1977,scaleY:0.1977,rotation:69.3984,x:425.25,y:163.95},3).to({regX:34.6,regY:28.9,scaleX:0.198,scaleY:0.198,rotation:14.938,x:454.3,y:211.6},4).to({regY:29.2,scaleX:0.1978,scaleY:0.1978,rotation:-41.2184,x:480.75,y:223.65},1).to({regX:34.8,regY:28.8,scaleX:0.1976,scaleY:0.1976,rotation:-7.4192,x:502.45,y:206.6},3).to({regX:35.1,regY:28.9,scaleX:0.1977,scaleY:0.1977,rotation:32.4044,x:527.9,y:162.95},5).to({regX:35.2,regY:29,scaleX:0.1975,scaleY:0.1975,rotation:59.4287,x:558.5,y:144.05},4).to({regX:35,regY:28.7,scaleX:0.198,scaleY:0.198,rotation:93.159,x:596.75,y:133.55},5).to({regX:35.2,regY:28.2,scaleX:0.1979,scaleY:0.1979,rotation:22.8523,x:626.85,y:199.55},4).to({regX:35.6,regY:28.4,scaleX:0.1976,scaleY:0.1976,rotation:22.7866,x:629.05,y:216.7},1).to({regX:35.8,regY:28.8,scaleX:0.1974,scaleY:0.1974,rotation:22.5837,x:641.85,y:222.05},1).to({regX:35.9,regY:28.4,scaleX:0.1976,scaleY:0.1976,rotation:22.5828,x:686.35,y:192.6},2).to({regX:35,regY:28.5,scaleX:0.198,scaleY:0.198,rotation:55.9523,x:794.15,y:170.2},5).wait(1));

	// Layer_4
	this.instance = new lib.ddg14();
	this.instance.setTransform(127,236.65,1.7264,1,0,0,0,49.7,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(22).to({regX:49.8,scaleX:1.1619,x:198.35},4).to({x:283.2,y:236.8},8).to({regX:49.9,scaleX:1.8462,x:310.8,y:236.95},6).to({regX:50,scaleX:1.0055,x:372.6},8).to({regX:49.9,scaleX:1.2202,x:390},3).to({regX:50,scaleX:1.9703,x:482.75,y:237.3},12).to({scaleX:1.2404,x:550.95},9).to({regY:12.4,scaleX:1.3409,x:657.2,y:237.4},9).to({regX:50.1,regY:12.5,scaleX:1.8821,x:657.35,y:237.5},5).to({x:784},8).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,2.3,925.3,256.7);


(lib.ddg6 = function(mode,startPosition,loop,reversed) {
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
	this.center = new lib.ddg8();
	this.center.name = "center";
	this.center.setTransform(18,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.center).wait(1));

	// Layer_2
	this.left = new lib.ddg7();
	this.left.name = "left";
	this.left.setTransform(2,22.5,1,1,0,0,0,0,22.5);

	this.timeline.addTween(cjs.Tween.get(this.left).wait(1));

	// Layer_3
	this.instance = new lib.ddg9();
	this.instance.setTransform(31,26.5,1,1,0,0,0,0,26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ddg6, new cjs.Rectangle(-0.2,-0.2,81.2,64.8), null);


(lib.ddg2 = function(mode,startPosition,loop,reversed) {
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
	this.frame_23 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(1));

	// frame16details
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC8F2A").s().p("Al1DKQgMgDgIgIIgMgRIgEgOQgCgOAGgQQAKgXAZgMQAYgKAXAGQAZAHAKAWQAKAWgKAXQgHARgpgDQgKgCACgWQACgUATAEQASAFgGgNQgGgNgPgFQgOgEgPAHQgPAHgFANQgGAOAGAOQAGAMAOAFQChArAnhMQAqhNAjhZQAjhbA5AeQA6AfgqBkQgqBkh7A4Qg5Abg3AAQg+AAg6ghgAB1ABQhVgVAKg0QAJg0BLAWQBKAWBFALQBEAMA0h6IgCACIABgDQAEgLgFgKQgFgKgMgEQgMgDgLAGQgMAGgEAMQgEALAFAKQAFALAGgPQAGgOAPAJQAOAJgEAIQgSAbgOgDQgUgFgJgRQgIgRAHgTQAHgTATgKQATgJAUAEQANADAJAJIAGAKIAFAQQABAJgDAJQgQBkheAyQhDAjg9AAQgbAAgagHg");
	this.shape.setTransform(144.5689,158.2509);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(15).to({_off:false},0).to({_off:true},1).wait(8));

	// Layer_3
	this.mouthShow = new lib.mouthShow();
	this.mouthShow.name = "mouthShow";
	this.mouthShow.setTransform(147.55,160.8,1,1,0,0,0,13,6.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.298)").s().p("AhlgmQBpAYBigNQgjBCgxAAQg0AAhDhNg");
	this.shape_1.setTransform(126.925,186.2456);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.mouthShow}]}).wait(24));

	// hat
	this.instance = new lib.Symbol11();
	this.instance.setTransform(97.4,70.45,1,1,0,0,0,71.7,72.6);

	this.instance_1 = new lib.Symbol12();
	this.instance_1.setTransform(118.15,106.95,1,1,0,0,0,65.5,54.5);

	this.instance_2 = new lib.Symbol13();
	this.instance_2.setTransform(137.6,129.1,1,1,0,0,0,33.2,23.9);

	this.instance_3 = new lib.Symbol14();
	this.instance_3.setTransform(137.65,127.6,1,1,0,0,0,31.1,20);

	this.instance_4 = new lib.Symbol15();
	this.instance_4.setTransform(119.8,82.8,1,1,0,0,0,39.1,21.2);

	this.instance_5 = new lib.Symbol16();
	this.instance_5.setTransform(141.4,80.1,1,1,0,0,0,120.3,66.5);

	this.instance_6 = new lib.Symbol17();
	this.instance_6.setTransform(113.6,114.15,1,1,0,0,0,65,60.4);

	this.instance_7 = new lib.Symbol18();
	this.instance_7.setTransform(102.5,107.75,1,1,0,0,0,75.4,54);

	this.instance_8 = new lib.Symbol19();
	this.instance_8.setTransform(109.9,110.15,1,1,0,0,0,68.9,64.2);

	this.instance_9 = new lib.Symbol21();
	this.instance_9.setTransform(94.35,78.3,1,1,0,0,0,79.5,77);

	this.instance_10 = new lib.Symbol22();
	this.instance_10.setTransform(137.6,129.1,1,1,0,0,0,33.2,23.9);

	this.instance_11 = new lib.Symbol23();
	this.instance_11.setTransform(96.3,96.6,1,1,0,0,0,85.4,77.8);

	this.instance_12 = new lib.Symbol24();
	this.instance_12.setTransform(131.9,122.6,1,1,0,0,0,46.9,28.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B8B4B5").s().p("ABIA3QhyhbiagTQAogFArAAQCxAACFBWIh2AjIgHgGg");
	this.shape_2.setTransform(116.5125,62.0125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8A8688").s().p("AjBB7QAihaA+hEQAOgQAQgPQAhgfAigYQAtgfAwgUQA8gZBCgKIgfAKQhIAbg+AvQgTAPgTARIgJAIQhvBpglCiIhNAYQAKgsAPgpg");
	this.shape_3.setTransform(83.6125,68.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#9C9899").s().p("AnZCsQANg6AWgzQAfhHAyg6QARgUASgRQAhgfAjgYQAdgUAggQQBOgoBagMQAogGAsAAQAWAAAXACIBBAIIAZAFQAZAGAXAIQBqAjBUBQQAZAZAiA7IvUEVIAQhRgAicjSQgxAVgtAfQgjAYghAfQgPAPgOAPQg/BGgiBZQgPAogKAtIBNgYQAlihBwhqIAJgJQATgQATgPQA+gvBIgbIAfgLQhCALg7AYgAh2ibQCZATBzBdIAIAFIB1gjQiEhXiyAAQgrAAgoAFg");
	this.shape_4.setTransform(108.7,71.9999);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#9C9899").s().p("Ag0B4IABgIIAcAEQAaABgKgDQgOgEgegqQgggrgLgjIgThOIAlAaIgEgHIBFAuIgWgcQgdgkghgkQgdgfgKg3QDPDXAjAOQAbANAABfQAAApgEApQhJhPhugLg");
	this.shape_5.setTransform(63.925,47.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B8B4B5").s().p("ABFD5IAvgHIgCgWIACgLQADgpABgpQAAhfgcgMQgjgOjPjXIgCgOIAAgbQDwD7AlAPQAcANAABeQgBAvgEAuIABAXIhPAMg");
	this.shape_6.setTransform(65.475,47.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#8A8688").s().p("ABmEdQgLgOgGgBIgtgqQgxgtghgQQghgOgGgaIABgXIAEABIAZADQAaABgLgDQgNgEgegqQgggrgLgiIgUhTIBBAsIATBNQALAkAhAsQAdApAOAFQAKADgagCIgcgDIAAAIQBuAKBIBPIgBALIABAWIguAHIABACIgTADIgBgCgAgsglIgRgWQgdgkghgkQghgjgJhAIgBg4IBBBFIABAbIACAOQALA2AdAfQAgAkAdAkIAVAcg");
	this.shape_7.setTransform(60.3,44.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#B8B4B5").s().p("AAXEJIgCgCIAwAAIACgXIADgKQAJgoAHgpQANhegZgPQgggUitjzIAAgNIADgcQDJEcAjAVQAZAQgOBeQgHAugMAsIgCAYg");
	this.shape_8.setTransform(137.909,31.9625);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#8A8688").s().p("AA7EwIgBgCQgIgPgFgDIgmgwQgrg0gegUQgegUgCgaIAEgWIADABIAZAHQAaAGgKgGQgNgGgYgtQgagwgFgkIgIhUIA6A1IAIBQQAFAkAaAwQAYAtAMAHQAKAFgZgGIgcgHIgCAIQBrAaA9BZIgDAKIgCAXIgvAAIABACgAgmgmIgOgZQgXgogbgoQgcgoABhAIAHg4IA2BOIgDAcIAAANQACA3AZAkQAbAoAWAoIASAfg");
	this.shape_9.setTransform(132.2857,28.075);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#9C9899").s().p("AhNBwIABgIIAcAHQAaAGgKgFQgNgHgYgtQgZgwgGgjIgIhQIAiAeIgEgHIA+A5IgRggQgXgogcgoQgYgkgCg3QCtDzAgAUQAZAPgNBeQgHApgKAoQg9hYhqgbg");
	this.shape_10.setTransform(136.2367,32.2625);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("Ag/BwIgBAAQg1AAgTghQgSggAagvIABAAIgBAAQgaguASggQATggA1AAIABAAIAAgBQAbguAkAAQAlAAAbAuIABABQA1AAATAgQASAggaAuIAAAAQAaAvgSAgQgTAhg1AAIgBAAQgbAuglAAQgkAAgbgugAgjBtQAQARATAAQAUAAAQgRQgSgCgSgHQgRAHgSACgAAtBPIgPAJIAVABQAGgJAEgKIgQAJgAgzBZQALAAALgBIgPgJIgQgJQAEAKAFAJgABXAyQgEATgGASQAWgHAKgRQAKgSgGgWQgLAOgPANgAhsA/QAKARAXAHQgHgSgEgTQgPgNgLgOQgGAWAKASgAgkg/QgSALgPANQgDATAAAUQAAAVADATQAPANATAKQASAKARAHQASgHASgKQATgLAOgMQAEgTAAgVQAAgVgEgSQgOgNgSgLQgTgKgSgHQgRAHgTAKgABbAAIAAASIAMgSQgFgJgHgIIAAARgAhmAAQAFAJAHAJIAAgSIAAgSQgHAKgFAIgABXgwQAPAMALAPQAGgYgKgRQgKgRgWgGQAGARAEAUgAhsg+QgKARAGAYQALgPAPgMQAEgUAHgRQgXAGgKARgAg9hEIAQgKIARgJQgMgCgLAAQgGAKgEALgAAdhXIARAJIAPAJIgJgUQgMAAgLACgAgkhsQASACASAHQATgHASgCQgRgSgUAAQgTAAgRASgAgaAcQgKgMAAgQQAAgQAKgMQALgLAPABQAQgBAKALQALAMAAAQQAAAQgLAMQgKAMgQAAQgPAAgLgMg");
	this.shape_11.setTransform(128.725,103.65);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#2B6FBA").s().p("ApdARQAOkhE+gSQE8gSC+h3QC+h3BVCDQBWCCANDmIgJgJIgngKQAUAVAIAfQAQBFgpA4QgrA4hcgcQhNgZg0gEQgjAigvBHQgvBIhYACQhXACgThqQgGggABgaIgIALIhiBzQgPgDgQAAQgpAAgeAgQgfAfAAAnQAAAYAKAUIhTBhQkVixAOkjgABhBNQgSAJgGAUQgFAVAKAVIAOAdQAKAUAUAIQAUAJASgJQASgJAGgWQAFgUgKgVIgOgdQgKgUgVgJQgJgDgIAAQgLAAgJAFgAHAglQgUAEgLASQgKARAGAWIAIAgQAGAVATANQASANATgEQAUgEAKgTQAKgSgFgWIgIgfQgGgVgTgNQgOgJgOAAIgJABg");
	this.shape_12.setTransform(109.6917,119.4943);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#49006D").s().p("AAJgiQBFhRgLAtQgMAtADgHQABgHAMBQIACAJQhEAahNAMQAWg0A7hGg");
	this.shape_13.setTransform(141.475,66.8996);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#49006D").s().p("AgdB1QgMgugPhQQgPhRADAGQAFAGgZgnQgZgnBbA3QBPAvAmAqQhgBJgQBKQgJgFgDgNg");
	this.shape_14.setTransform(80.8306,89.491);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#49006D").s().p("Am6COIgagbQACAAAlgZQAkgYB3g1QB4g0BqAkQAzAQAeAVIAagNQAEglAag1QAxhmB5gwQB5gxArgJQArgKACgBIABAlQAFDshpBLQhpBNhpABQgUABgQgCQgKgFgJgJIgZAHQABATgEAPQgKANgPAOQhIBJiAAXQgPACgPAAQh1AAiSiTgAicArQg3AHgjAeQgjAgAEAlQAFAlAqAWQAqAVA2gHQA4gHAjgfQAjgfgFglQgFgmgqgWQgegPgmAAQgNAAgPACgAEgiYQgvAEgqAiQgsAigOAtQgOAsAYAeQAYAdAugDQAvgEAsgiQArgiAOgtQAOgsgYgeQgVgagnAAIgLAAg");
	this.shape_15.setTransform(133.7136,123.228);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#49006D").s().p("AhshaQCAgoBZAbQgYAugaBIQgSAzgOAwQhwhtgXhfg");
	this.shape_16.setTransform(129.5197,66.1109,0.9997,0.9997,60.198);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AAHCwIAAAAIAAAAIAAAAgAhDBeQgwgzgnhjQgchZgCgBIAPgDQAigFBEgNQBFgPBjANIBUAPQg1AahDCbQgiBNgYBIIhKhSgAC5iaIAAAAIAAAAg");
	this.shape_17.setTransform(128.4052,68.967,0.9997,0.9997,60.198);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#49006D").s().p("AhshaQCAgoBZAbQgYAugaBIQgSAzgOAwQhwhtgXhfg");
	this.shape_18.setTransform(77.15,100.306);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AAHCwIAAAAIAAAAIAAAAgAhDBeQgwgzgnhjQgchZgCgBIAPgDQAigFBEgNQBFgPBjANIBUAPQg1AahDCbQgiBNgYBIIhKhSgAC5iaIAAAAIAAAAg");
	this.shape_19.setTransform(79.0751,102.6933);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#2B6FBA").s().p("Am6COIgagbQACAAAlgZQAkgYB3g1QB4g0BqAkQAzAQAeAVIAagNQAEglAag1QAxhmB5gwQB5gxArgJQArgKACgBIABAlQAFDshpBLQhpBNhpABQgUABgQgCQgKgFgJgJIgZAHQABATgEAPQgKANgPAOQhIBJiAAXQgPACgPAAQh1AAiSiTgAicArQg3AHgjAeQgjAgAEAlQAFAlAqAWQAqAVA2gHQA4gHAjgfQAjgfgFglQgFgmgqgWQgegPgmAAQgNAAgPACgAEgiYQgvAEgqAiQgsAigOAtQgOAsAYAeQAYAdAugDQAvgEAsgiQArgiAOgtQAOgsgYgeQgVgagnAAIgLAAg");
	this.shape_20.setTransform(133.7136,123.228);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FF0000").s().p("AgjGrQgThrA3gwQA3gxB1AlQBKAYAcAGQASgYAjg2QBBhjBTAWQBTAVASBGQARBGgqA4QgrA5hcgdQhNgYg0gFQgiAigvBIQgwBHhXADIgDAAQhUAAgUhogABXFGQgSAJgGAVQgFAVAKAUIAPAdQAKAVAUAIQAUAIASgJQASgJAFgVQAGgVgKgUIgPgdQgKgVgUgIQgJgDgIAAQgLAAgKAEgAG2DTQgUAEgKASQgKATAGAWIAIAfQAGAWASANQASAMAUgEQAUgDAKgTQAKgSgGgWIgIgfQgGgXgSgMQgOgKgOAAIgKABgAnUjwQgIALgPAGQgZALgZgLQgYgKgLgYQgLgZALgZQAJgZAZgLQAZgLAZALQAZAKALAYQAEAJABAJQDBAnBdCbIhQAjQgliKi6gogACum5QgEgIgCgIQgGgXANgVQANgWAXgFQAYgGAUAMQAVANAGAXQAGAYgMAVQgNAVgXAFQgNAEgNgDQhuCCA0BDIhGAFQgchgB0iFg");
	this.shape_21.setTransform(110.6033,94.5046);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#241E1E").s().p("AlQBpQgWh0A+g1QA9g2CBApQBRAaAeAHQATgaAng8QBHhtBcAYQBbAYAUBNQASBNgtA8QgwA/hlggQhVgbg5gFQglAmgzBOQg1BPhgADIgEAAQhdAAgVhzgAkNg6Qg4AwATBqQAUBqBYgCQBXgDAwhHQAvhIAhgiQA0AFBNAYQBcAdArg5QAqg3gRhGQgShGhTgVQhTgWhBBjQgjA2gSAYQgbgGhKgYQgygQgnAAQg0AAgfAcg");
	this.shape_22.setTransform(137.7017,127.6111);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]},2).to({state:[{t:this.shape_12},{t:this.shape_11}]},1).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13}]},1).to({state:[]},1).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]},2).to({state:[{t:this.shape_20}]},1).to({state:[]},1).to({state:[{t:this.shape_22},{t:this.shape_21}]},1).wait(1));

	// faceFeatures
	this.instance_13 = new lib.Symbol25();
	this.instance_13.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_14 = new lib.Symbol26();
	this.instance_14.setTransform(130.6,135.3,1,1,0,0,0,50,28.9);

	this.instance_15 = new lib.Symbol27();
	this.instance_15.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_16 = new lib.Symbol28();
	this.instance_16.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_17 = new lib.Symbol29();
	this.instance_17.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_18 = new lib.Symbol30();
	this.instance_18.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_19 = new lib.Symbol31();
	this.instance_19.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_20 = new lib.Symbol32();
	this.instance_20.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_21 = new lib.Symbol33();
	this.instance_21.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_22 = new lib.Symbol34();
	this.instance_22.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_23 = new lib.Symbol35();
	this.instance_23.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_24 = new lib.Symbol36();
	this.instance_24.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_25 = new lib.Symbol37();
	this.instance_25.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_26 = new lib.Symbol38();
	this.instance_26.setTransform(130,137.45,1,1,0,0,0,43.9,26.7);

	this.instance_27 = new lib.Symbol22();
	this.instance_27.setTransform(137.6,129.1,1,1,0,0,0,33.2,23.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13}]}).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13},{t:this.instance_27}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({_off:true},1).wait(14).to({_off:false},0).wait(9));

	// hair
	this.instance_28 = new lib.Symbol39();
	this.instance_28.setTransform(112.25,139,1,1,0,0,0,63.1,80.5);

	this.instance_29 = new lib.Symbol40();
	this.instance_29.setTransform(109.5,110.5,1,1,0,0,0,70.5,62.8);

	this.instance_30 = new lib.Symbol41();
	this.instance_30.setTransform(115.4,117.05,1,1,0,0,0,62.8,57.4);

	this.instance_31 = new lib.Symbol42();
	this.instance_31.setTransform(112.65,117,1,1,0,0,0,71.5,71.1);

	this.instance_32 = new lib.Symbol43();
	this.instance_32.setTransform(116.2,122.35,1,1,0,0,0,65.8,64.2);

	this.instance_33 = new lib.Symbol44();
	this.instance_33.setTransform(111.35,133.2,1,1,0,0,0,64,76.1);

	this.instance_34 = new lib.Symbol45();
	this.instance_34.setTransform(113.5,112.65,1,1,0,0,0,64.5,61.9);

	this.instance_35 = new lib.Symbol46();
	this.instance_35.setTransform(115.4,117.05,1,1,0,0,0,62.8,57.4);

	this.instance_36 = new lib.Symbol47();
	this.instance_36.setTransform(76.45,104.7,1,1,0,0,0,101.7,69.8);

	this.instance_37 = new lib.Symbol48();
	this.instance_37.setTransform(120.7,117.1,1,1,0,0,0,67,60.2);

	this.instance_38 = new lib.Symbol49();
	this.instance_38.setTransform(92.65,161.9,1,1,0,0,0,82.7,103.4);

	this.instance_39 = new lib.Symbol50();
	this.instance_39.setTransform(113.1,128.9,1,1,0,0,0,64.7,72.4);

	this.instance_40 = new lib.Symbol51();
	this.instance_40.setTransform(116.2,122.35,1,1,0,0,0,65.8,64.2);

	this.instance_41 = new lib.Symbol52();
	this.instance_41.setTransform(92.65,92.55,1,1,0,0,0,122.2,87);

	this.instance_42 = new lib.braid_yellow();
	this.instance_42.setTransform(94.9,191.5,1,1,-45,0,0,21.7,28);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FC8F2A").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCNgOBHQgfhphkh4QhAAzhQgkIAHAtIg/gcIgJBOIg3gnQgxBHhdAOIAOg5QgZAjg8AkQg9AlgigOQgjgPgLANQgIAJgCAZQgCARAWBvQAKA3AMA0IgEAKQgQAGgIAXQhAg+gbAUQgiAYgJAgQgJAfAPAdQAPAdAgAJQAcAIAdgKIAEgCQAGgCAFgHIABANQAHBwgtAAQgGAAgGgCg");
	this.shape_23.setTransform(116.25,119.35,1,1,0,0,0,1.8,3.7);

	this.instance_43 = new lib.Symbol191();
	this.instance_43.setTransform(110.3,116.2,1,1,0,0,0,54.6,60.8);

	this.instance_44 = new lib.Symbol176();
	this.instance_44.setTransform(109.7,139.3,1,1,0,0,0,70.9,70.4);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AghAZIgqgeIAvgXIARgwIAjAlIA0ABIgZAsIAPAyIgzgJIgpAeg");
	this.shape_24.setTransform(124.675,88.675);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FF3300").s().p("Al1APQC/hYB7iMQC/AnCxgWIBBDEQlcAektC4g");
	this.shape_25.setTransform(123.725,95.65);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#663300").s().p("AjLI6Qg7gPALAAQjmhxhekLQhokoDpjfQDpjfDrgEQDrgDCkBpQCkBoASDjQALCMgOBIQgdhghNhmQhhhGg/gYQhAgYg7ACQg7ADgogHQiNBvgtA3QgtA3gNAXQgNAYgGANQgGAMgCAZQgCARAWBvQAKA3AMA0IgEAKQgpAOAJB/QAHBwgtAAQgGAAgGgCg");
	this.shape_26.setTransform(114.4825,115.6792);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#663300").s().p("ACJDAQhigHhjiiQhiigiVAiQC5h5BbAtQBbAsAjBJQAkBHAfAaQAlAeApgtQAZgbguhGQB7AngvB8Qg4BqhaAAIgMAAg");
	this.shape_27.setTransform(183.4228,98.2482);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#854200").s().p("AgkB2QjShThmgPQAVgYAegaQA6g0BDgKQBDgJBHAUQBFATBGAZQA2AOA6gXQA5gXgbgtQgYgqg/AoQgGglAQgMQAagVAqAKQApAKAhAvQAgAvAFBdQAEBfhNAwQgaAQgsAAQhXAAibg+g");
	this.shape_28.setTransform(187.7874,86.5888);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#663300").s().p("AgDCSQiXgjhSAfQgZAVATgeQBVhlAhgFQArgFAjAHQBrAWAXgbQAagcgCghQgCgggcgPQgYgNgSgDQgEgBgEAEIAEgHQAeg5BNAGQBNAGAbBSQAaBQg+BUQgrA8hXAAQglAAgrgLg");
	this.shape_29.setTransform(181.8611,70.2463);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#663300").s().p("AiyDZQA3BZAsgNQBJgWgOg6QgMgxg+hPQg/hPgBh/QgBh/DriPQh1CVCADHQCADGgtB0QgsByigAHQingPAXigg");
	this.shape_30.setTransform(59.5344,164.575);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#854200").s().p("AhoF9Qhog5gkg+Qgjg+AMg0QALg0AlgSQAXgMAnAaQhQAyAiAyQAlA2A4g0QA5g1APhEQAJhbAQhaQAPhaAvhHQAvhHBaglQAugTAngLQgnB8gTEaQgVE8hgA9QgyAggzAAQgxAAgygbg");
	this.shape_31.setTransform(40.7828,166.8209);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#663300").s().p("AjmDBQhNhLAjhaQAjhZBQgEIAKAAQgGADgBAFQgHAWACAiQACAmAiAUQAkAUAwgOQApgLAiiFQALgsAdgtQAYgjCggpQAsgFglAQQhQBNgpC8QgpC8iAAYQggAGgdAAQhYAAg6g3g");
	this.shape_32.setTransform(33.693,153.321);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FF9900").s().p("AkwiDIB+g6IBlBKIBmgXIANhuIBCgNIEGD4IgsAPIhkhcIm+CYIgUCkIh5Akg");
	this.shape_33.setTransform(125.875,90.175);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#CC0000").s().p("Ak5gCQAAABEWhcQEWhcAAABQAAABBHA9QAaAWARALQhMAPkGBgQlnCFgQAeIAri7g");
	this.shape_34.setTransform(124.425,96.037);

	this.instance_45 = new lib.Symbol189();
	this.instance_45.setTransform(110.05,135.6,1,1,0,0,0,73,74.4);

	this.instance_46 = new lib.Symbol187();
	this.instance_46.setTransform(104.9,116.5,1,1,0,0,0,69.8,68.6);

	this.instance_47 = new lib.Symbol174();
	this.instance_47.setTransform(111.3,129.15,1,1,0,0,0,55.6,66.8);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFD41").s().p("AgdAcQgLgLAAgRQAAgQALgLQAMgLARAAQASAAAMALQALALABAQQgBARgLALQgMALgSAAQgRAAgMgLg");
	this.shape_35.setTransform(141.477,59.6589,0.9997,0.9997,33.7784);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#F7B135").s().p("Ag3A3QgWgWAAghQAAggAWgWQAXgXAgAAQAhAAAXAXQAWAWAAAgQAAAhgWAWQgXAXghAAQggAAgXgXg");
	this.shape_36.setTransform(141.1437,58.8658,0.9994,0.9994,33.7784);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#235B99").s().p("AjwgyIDQAxIAEAJIjUA9gAAbAMIALgWIDLg6IAACDg");
	this.shape_37.setTransform(141.6713,58.2568,0.9994,0.9994,33.7784);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#2B6FBA").s().p("AAXAMIAEgIIDWAzIAAA6gAjwA9IDUg9IAGAMIjaBlgAjwg6IAAg2IDEBOIAMAZgAAugiIDDhOIAAAkIjLA6g");
	this.shape_38.setTransform(141.2268,58.9214,0.9994,0.9994,33.7784);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#235B99").s().p("AhSANIAAgZIClihIgKFbg");
	this.shape_39.setTransform(149.9553,63.6161,0.9997,0.9997,33.7784);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#235B99").s().p("AhSitIClChIAAAZIibChg");
	this.shape_40.setTransform(132.6143,53.2195,0.9997,0.9997,33.7784);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFD41").s().p("AgdAcQgLgLAAgRQAAgQALgLQAMgLARAAQASAAAMALQALALABAQQgBARgLALQgMALgSAAQgRAAgMgLg");
	this.shape_41.setTransform(68.9839,103.2016,0.9998,0.9998,-77.9427);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#F7B135").s().p("Ag3A3QgWgWAAghQAAggAWgWQAXgXAgAAQAhAAAXAXQAWAWAAAgQAAAhgWAWQgXAXghAAQggAAgXgXg");
	this.shape_42.setTransform(68.3743,103.8054,0.9996,0.9996,-77.9415);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#235B99").s().p("AjwgyIDQAxIAEAJIjUA9gAAbAMIALgWIDLg6IAACDg");
	this.shape_43.setTransform(67.6132,103.5406,0.9996,0.9996,-77.9415);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#2B6FBA").s().p("AAXAMIAEgIIDWAzIAAA6gAjwA9IDUg9IAGAMIjaBlgAjwg6IAAg2IDEBOIAMAZgAAugiIDDhOIAAAkIjLA6g");
	this.shape_44.setTransform(68.3952,103.7076,0.9996,0.9996,-77.9415);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#235B99").s().p("AhSANIAAgZIClihIgKFbg");
	this.shape_45.setTransform(69.5225,93.8599,0.9998,0.9998,-77.9427);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#235B99").s().p("AhSitIClChIAAAZIibChg");
	this.shape_46.setTransform(66.2815,113.819,0.9998,0.9998,-77.9427);

	this.instance_48 = new lib.Symbol144();
	this.instance_48.setTransform(112.6,99,1,1,0,0,0,60.5,61.6);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#663300").s().p("AixEiQgfitA9hSQhGA8AGhWQAGhUAlgxQAkgxBRgVQgYABgjgWQgkgWAogpQAogoAxAAQAxAAAhAZIgDgXQgNhsA0gCQAzgBArBPQAsBPhCA4QgBgCgtACIgJAAQgTA9gxBpQhYDHgPA9QgJAjAAA8QABA8grAwQgJALgJAAQgfAAgYiJg");
	this.shape_47.setTransform(66.4536,105.6821);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#663300").s().p("AkQAiQCXizByAVQBwAWgwAlQgvAmgIALQATgPBWgzQBWg0BgAhQBgAhhdA5QhdA3gQgMQgRgMmAAZQhkBSgQAAQgQAABOhdg");
	this.shape_48.setTransform(109.9113,70.0708);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#663300").s().p("AgSE2Qh/hMglhOQgkhOgVhiQgUhkAviaQAviaBfBJQBeBJAuAvQAEACBDgUQgSCQAmBGIBHCIQAjBCg2giIgNgIIAAgMIgGgGQhDhDgcAUQgiAYgJAgQgJAgAPAdQAPAcAgAJIAKADIABABQAVATASA/IASA9QAPAQgqAGIgGABQgtAAh1hGg");
	this.shape_49.setTransform(81.1112,140.9841);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#663300").s().p("AiUEOQhGgKhqg2Qh9hBgchAQgPgjAghKQAghLCKhOQCLhPDcgFQDdgGBoA3QBnA2gRBWQgIArgVA5Qg9gtgYgKQgwgWA2A4QA3A4gNAgQgEAKgLAGQgJAEgEgCIg4gYQg7gag4gVQg1gUg6AIIguAMQDABNAIACQgMAHgZAJQg0ARhTACQhVAChpgjIhegmQgHgIA1BmQAtBkglAAIgEgBg");
	this.shape_50.setTransform(113.0561,95.366);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28}]}).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[{t:this.instance_33}]},1).to({state:[{t:this.instance_34}]},1).to({state:[{t:this.instance_35}]},1).to({state:[{t:this.instance_36}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_39}]},1).to({state:[{t:this.instance_40}]},1).to({state:[{t:this.instance_41}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.shape_23},{t:this.instance_42}]},1).to({state:[{t:this.instance_43}]},1).to({state:[{t:this.instance_44}]},1).to({state:[{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24}]},1).to({state:[{t:this.instance_45},{t:this.shape_34},{t:this.shape_33}]},1).to({state:[{t:this.instance_46}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_48},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35}]},1).to({state:[{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47}]},1).wait(1));

	// face
	this.face = new lib.Symbol53();
	this.face.name = "face";
	this.face.setTransform(134.4,132.65,1,1,0,0,0,68.4,55.6);

	this.timeline.addTween(cjs.Tween.get(this.face).wait(24));

	// Layer_4
	this.braidLeft = new lib.braid();
	this.braidLeft.name = "braidLeft";
	this.braidLeft.setTransform(156.4,150.4,2,2,-90.2929,0,0,20.3,1.4);

	this.instance_49 = new lib.Symbol3();
	this.instance_49.setTransform(173.9,162.35,1,1,0,0,0,27.2,21.7);

	this.instance_50 = new lib.Symbol6();
	this.instance_50.setTransform(152.5,66.05,1,1,0,0,0,19.6,47.8);

	this.instance_51 = new lib.Symbol82();
	this.instance_51.setTransform(162.95,140.45,1,1,0,0,0,28.4,29.7);

	this.instance_52 = new lib.braid_yellow();
	this.instance_52.setTransform(156.35,178.2,1,1,-45,0,0,21.7,28);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FF6600").s().p("AhPD8Qhbg3gMiDQgLiCCqhaQCqhaAkghQALAZhmCMIhHBiQgbAaAAAVQAAAyAcAdQAdAcAmgJQAhgHAUgMQAEgDABgGIACAJQATBOhOA6QgoAegsAAQgoAAgtgag");
	this.shape_51.setTransform(157.4451,173.3768);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FF4504").s().p("AgzCzQhAgrgjhQQgihQAfhfQAKgiAQgYQAOgVAGABQADAAAfBSQAkBUAfAhQAcAiAoADQAnACASg7QAXAVAUAvQAaA7hLA9Qg3AcgsAAQgkAAgdgTg");
	this.shape_52.setTransform(164.1511,169.7932);

	this.instance_53 = new lib.Symbol100();
	this.instance_53.setTransform(175.1,121.05,1,1,0,0,0,16.8,34.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.braidLeft}]}).to({state:[]},1).to({state:[{t:this.instance_49}]},4).to({state:[]},1).to({state:[{t:this.instance_50}]},3).to({state:[]},1).to({state:[{t:this.instance_51}]},1).to({state:[]},1).to({state:[{t:this.instance_52}]},3).to({state:[]},1).to({state:[{t:this.shape_52},{t:this.shape_51}]},1).to({state:[]},1).to({state:[{t:this.instance_53}]},3).to({state:[]},1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.5,-2.3,291.3,267.5);


(lib.ddg1 = function(mode,startPosition,loop,reversed) {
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
	this.frame_17 = function() {
		/* this.stop();*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(7));

	// details
	this.instance = new lib.Symbol70();
	this.instance.setTransform(26.4,47.6,1,1,0,0,0,29.1,23.2);

	this.instance_1 = new lib.Symbol71();
	this.instance_1.setTransform(26.55,26.25,1,1,0,0,0,15.8,12.6);

	this.instance_2 = new lib.Symbol72();
	this.instance_2.setTransform(25.85,34.55,1,1,0,0,0,7.2,9.9);

	this.instance_3 = new lib.Symbol73();
	this.instance_3.setTransform(28.85,44.2,1,1,0,0,0,17.9,20.6);

	this.instance_4 = new lib.Symbol74();
	this.instance_4.setTransform(27.05,29,1,1,0,0,0,5,7);

	this.instance_5 = new lib.Symbol75();
	this.instance_5.setTransform(27.5,70.2,1,1,0,0,0,50.2,45.6);

	this.instance_6 = new lib.Symbol76();
	this.instance_6.setTransform(26.65,38.7,1,1,0,0,0,20.1,18.9);

	this.instance_7 = new lib.Symbol77();
	this.instance_7.setTransform(26.65,37.5,1,1,0,0,0,20.1,20.2);

	this.instance_8 = new lib.Symbol78();
	this.instance_8.setTransform(28.45,29.95,1,1,0,0,0,19.8,19.8);

	this.instance_9 = new lib.Symbol79();
	this.instance_9.setTransform(26.65,40.85,1,1,0,0,0,27.4,27.4);

	this.instance_10 = new lib.Symbol80();
	this.instance_10.setTransform(26.4,42.45,1,1,0,0,0,29.1,27.4);

	this.instance_11 = new lib.Symbol81();
	this.instance_11.setTransform(26.4,45.6,1,1,0,0,0,29.1,25.1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#2B6FBA").s().p("AgpgSIBTh5IAAEXg");
	this.shape.setTransform(44.025,6.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#2B6FBA").s().p("AgqiTIBVB/IhNCog");
	this.shape_1.setTransform(6.8,8.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("ABhAvIAIAtIjRAEgABUgaIAIAqIi0AHgABGhfIAIArIi0AHg");
	this.shape_2.setTransform(43.025,41);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AhiAxIDLAlIjRAJIAGgugAhagYICvAmIi1AEIAGgqgAhQheICvAnIi1AEIAGgrg");
	this.shape_3.setTransform(10.275,43.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#999999").s().p("AAXBQIAAABIhbgCIADifIArABIAAgBIBbACIgECfgAAnAwIAChfIg2gBIAAABIgagBIgCBfIA2ABIAAAAg");
	this.shape_4.setTransform(28.55,63.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#993300").s().p("AkiAhIAPhqQEZAzERgzIAMBvQiYAkiNAAQiWAAiKgpg");
	this.shape_5.setTransform(26.425,62.377);

	this.instance_12 = new lib.Symbol83();
	this.instance_12.setTransform(24.9,74.05,1,1,0,0,0,53.5,43.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F9B236").s().p("AA0BAQgEgTgHgPQgQgkgXAAQgWAAgQAkQgHAPgEATIggAAIAGgXQAKgjAUgjQAUgkARACQAPADAbAoQAbAmAKAeIAHAQg");
	this.shape_6.setTransform(28.3125,62.3197);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFD547").s().p("ABNBLIgGgQQgLgdgbgnQgagogQgCQgQgCgUAkQgUAjgKAiIgGAXIgEAAQgBgMAKghQAKgiAUgkQAUgkAQACQAQADAaAoQAbAmALAeQALAdAFAJg");
	this.shape_7.setTransform(28.5652,61.1947);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CC922C").s().p("AAhAvQgOglgTAAQgTAAgOAlIgKAXIglgJQgFgGAOgbIAfg+QARgkAOACQAOACAWAoQAXAmAUAZQATAZgLgBIglAJIgIgXg");
	this.shape_8.setTransform(28.6203,62.7447);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F9B236").s().p("AkYAbIAIhPQEjAyD+gyQAHAvABAgQiLAaiNAAQiLAAiOgag");
	this.shape_9.setTransform(26.625,61.5596);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#851A00").s().p("AAtCrQgQAAgLgMQgIgIgDgJQgCAJgGAIQgKALgPAAIg2AAQgRgBgNgLQgNgMgCgRQgCgFAAgEQAFAMAKAJQANAMAQAAIA3AAQAQAAALgLQAEgGACgGQAAgFABgDIABADIABgEIACAIQACAHAGAGQAKAMASAAIA2ABQAQgBANgLQAKgJAEgNIgBAJQgCASgNAMQgNALgPAAgAAvA9QgTgBgMgOQgJgKgCgMQgEAMgGAKQgMAOgRAAIg9AAQgSgBgQgOQgPgPgFgWIAAgMQAEAPAMAMQAPAQAUAAIA9AAQATAAAMgPIAIgQQgBgGACgFQgBACACACIABgEIABAKQAEAJAFAIQANAPATABIA/AAQASAAAPgPQALgMAFgPIgBALQgDAWgPAQQgOAOgSABgAAxhSQgUAAgPgVQgKgMgDgRQgEARgIANQgOATgVABIhFgBQgWAAgSgUQgSgVgFgeIgCgQQAGAWAPAQQASAVAVAAIBIAAQAWAAAOgVQAHgLADgLQAAgJABgHIABAHIABgHIABAPQADAMAIALQAPAVAWAAIBIAAQAWAAASgVQAOgQAFgWIAAARQgGAegRAVQgRAUgUAAg");
	this.shape_10.setTransform(26.65,30.975);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgQAEQACgHAHgFQAHgGAHAAQAHgBAEAFIghAaQgEgFADgHg");
	this.shape_11.setTransform(46.7269,56.9477);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFE828").s().p("AgGAeQgMgDgIgLIgDgHIgBgCQgCgHACgGQADgMALgHQALgHAMADQANAEAIAKIACAEIAAABQAEAJgCAIQgDANgLAGQgIAFgJAAIgHgBg");
	this.shape_12.setTransform(47.0989,57.725);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFF554").s().p("AgvAHQAFgSARgLQASgKATAFQAVAFALAQIAEAGIABABIgJADIgFgFQgJgNgQgEQgPgEgPAIQgOAIgDAPQgCAJACAJIgJADQgEgLADgMg");
	this.shape_13.setTransform(46.9558,55.9302);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F9B236").s().p("AgIAYQgRgEgJgNIgEgHIAIgDIADAGQAIALAMADQAMADAMgHQALgGADgMQACgJgEgJIAAgBIAIgBQAEALgCALQgEAPgOAIQgKAGgKAAIgJgCg");
	this.shape_14.setTransform(47.1864,59.014);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#C48C2B").s().p("AgLAqQgUgFgMgRIgFgKIgBgDIAKgDQgDgIACgJQAEgQAOgIQAOgIAPAEQARAEAJANIAEAGIAJgDQAGAOgEAOQgEATgSAKQgMAHgNAAIgMgBgAgSgeQgLAHgDAMQgBAHABAGIABACIgIADIAFAIQAJANAQAEQAPAEAOgIQAOgIAEgQQACgKgDgLIgJABIgCgEQgHgKgNgEIgHgBQgJAAgIAFg");
	this.shape_15.setTransform(47.2181,58.2058);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgQAEQACgHAHgFQAHgGAHAAQAHgBAEAFIghAaQgEgFADgHg");
	this.shape_16.setTransform(7.6769,56.9477);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFE828").s().p("AgGAeQgMgDgIgLIgDgHIgBgCQgCgHACgGQADgMALgHQALgHAMADQANAEAIAKIACAEIAAABQAEAJgCAIQgDANgLAGQgIAFgJAAIgHgBg");
	this.shape_17.setTransform(8.0489,57.725);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F9B236").s().p("AgIAYQgRgEgJgNIgEgHIAIgDIADAGQAIALAMADQAMADAMgHQALgGADgMQACgJgEgJIAAgBIAIgBQAEALgCALQgEAPgOAIQgKAGgKAAIgJgCg");
	this.shape_18.setTransform(8.1364,59.014);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#C48C2B").s().p("AgLAqQgUgFgMgRIgFgKIgBgDIAKgDQgDgIACgJQAEgQAOgIQAOgIAPAEQARAEAJANIAEAGIAJgDQAGAOgEAOQgEATgSAKQgMAHgNAAIgMgBgAgSgeQgLAHgDAMQgBAHABAGIABACIgIADIAFAIQAJANAQAEQAPAEAOgIQAOgIAEgQQACgKgDgLIgJABIgCgEQgHgKgNgEIgHgBQgJAAgIAFg");
	this.shape_19.setTransform(8.1681,58.2058);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFF554").s().p("AgvAHQAFgSARgLQASgKATAFQAVAFALAQIAEAGIABABIgJADIgFgFQgJgNgQgEQgPgEgPAIQgOAIgDAPQgCAJACAJIgJADQgEgLADgMg");
	this.shape_20.setTransform(7.9058,55.9302);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgrAIQAGgRASgOQARgOATgBQATgBAKANIhVBBQgKgMAGgTg");
	this.shape_21.setTransform(27.4625,56.3963);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#C48C2B").s().p("AgcBpQgzgMgdgrQgIgMgFgNIgCgHIAYgIQgHgVAGgXQAIgnAjgUQAkgVAnAKQApAKAXAhIALAPIAWgHQAOAigJAkQgLAwgrAaQgfARghAAQgOAAgQgDgAgthNQgdARgGAfQgFASAFARQAAABAAAAQAAABAAAAQABABAAAAQAAABABABIgUAGQAEAKAHAKQAWAiApAKQAoAKAjgVQAjgVAJgmQAGgbgJgbIgVACIgGgKQgSgaghgIQgKgDgJAAQgVAAgTALg");
	this.shape_22.setTransform(28.6511,59.5308);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFE828").s().p("AgQBKQgggHgTgbQgGgJgCgIQgBgBAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBQgFgSAFgRQAGgfAdgRQAcgQAfAIQAhAIASAaIAGAKIABACQAJAWgFAXQgHAfgcARQgUALgVAAQgJAAgKgDg");
	this.shape_23.setTransform(28.3987,58.3359);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#F9B236").s().p("AgXA9QgpgKgXgiQgGgKgEgJIATgGQADAIAGAIQASAbAgAHQAgAIAcgQQAcgRAIgeQAFgYgKgWIgBgCIAVgCQAKAbgGAcQgJAlgjAVQgYAOgaAAQgMAAgNgDg");
	this.shape_24.setTransform(28.6161,61.5363);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFF554").s().p("Ah2AQQAMgvArgaQAtgZAyAMQAyAMAdAqIAJAQIACADIgWAGIgLgNQgXgigpgKQgngJgkAVQgjAUgIAlQgGAYAHAWIgYAHQgJgcAHgeg");
	this.shape_25.setTransform(27.9919,53.8554);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#F9B236").s().p("AkYA/QADglARhkQEXiNDsB7QAZB5ABAiQh0BYiNAAQiMAAikhYg");
	this.shape_26.setTransform(26.625,58.0202);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#3366FF").s().p("Aj+BTQgnhjAQijIIwAAQACBZgQBIQgPBHhbA7QhaA6g9AEIgwAFQiOgJhMhXg");
	this.shape_27.setTransform(26.339,79.45);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgZAsQgVAAgIgNQgHgMALgTIAAAAQgLgSAHgNQAIgNAVAAQALgSAOAAQAPAAALASIAAAAQAVAAAIANQAHANgKASIAAAAQAKATgHAMQgIANgVAAIAAAAQgLATgPAAQgOAAgLgTgAgNAsQAGAGAHAAQAIAAAHgGIgPgEIgNAEgAASAfIgGAEIAJAAIADgHIgGADgAgUAjIAJAAIgGgEIgGgDIADAHgAAjAUIgEAOQAJgCAEgHQAEgHgDgJIgKALgAgrAZQAEAHAKACQgDgHgCgHQgGgFgEgGQgDAJAEAHgAgOgZIgNAKQgBAHAAAIQAAAIABAIIAOAJIANAHIAPgHQAHgEAGgFQABgIAAgIQAAgIgBgHQgGgFgHgFIgPgGIgOAGgAAlAAIgBAHIAFgHIgFgGIABAGgAgoAAIAFAHIAAgHIAAgHIgFAHgAAjgTIAKALQADgJgEgHQgEgHgJgDIAEAPgAgrgYQgEAHADAJQAEgGAGgFQACgIADgHQgKADgEAHgAAMgiIAGADIAHAEIgEgIIgJABgAgYgbIAHgEIAGgDIgJgBIgEAIgAgOgrIAOAEIAPgEQgHgHgIAAQgHAAgHAHgAgKALQgEgFAAgGQAAgGAEgFQAFgEAFAAQAGAAAFAEQAEAFAAAGQAAAGgEAFQgFAFgGAAQgFAAgFgFg");
	this.shape_28.setTransform(28.6413,69.125);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#2B6FBA").s().p("Ag4A5QgYgXAAgiQAAggAYgYQAXgYAhAAQAiAAAXAYQAYAYAAAgQAAAigYAXQgXAYgiAAQghAAgXgYg");
	this.shape_29.setTransform(28.525,69.05);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFCC33").s().p("AhHBIQgdgeAAgqQAAgpAdgdQAegeApAAQArAAAcAeQAeAdAAApQAAAqgeAeQgcAdgrAAQgpAAgegdgAg4g4QgXAYgBAgQABAiAXAXQAXAYAhAAQAiAAAYgYQAXgXAAgiQAAgggXgYQgYgYgiAAQghAAgXAYg");
	this.shape_30.setTransform(28.5,69.05);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#2B6FBA").s().p("AkfAPIAFhAQEfAzEYg4IADBJQiXAkiMAAQiUAAiIgog");
	this.shape_31.setTransform(26.3125,68.004);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFCC33").s().p("AkgAkIgCAAIAJhrQEfA0EYg5IAFB1IgBAAQiYAkiLAAQiWAAiJgpgAkfAPQEJBOE3hKIgDhJQkYA4kfgzg");
	this.shape_32.setTransform(26.225,68.0017);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AASAiQgHgFgJAAQgIAAgHAFIgEAEQAAgEgFgFQgFgEgHgCQgHgDgEACIgBAAIgDACIABgBQAAgFgFgEIgCgBQgEgCgFAAQgGAAgEADIABgBQADgDAAgEQAAgEgDgCQgDgDgFAAQgEAAgDADIgCAAQADgPAXgMQANgGAPgDQACAIAIAHQAJAHAHABIAAgKIADgMIABgDIAEAIQACADACAAQADAAACgDIAEgIIABADIACAOIABAIQAGgCAHgGQAJgHACgJQAOADAMAGQAWALAEAPQgDgCgDAAQgFAAgDADIgBABQgCADAAADIABAEIgBAAQgCgBgFABQgFAAgEADIgBABQgDADAAAEIABACIgDgBIgBgBQgFgBgHACQgHACgFAFQgFAFAAAEIAAABIgEgFg");
	this.shape_33.setTransform(29.075,70.375);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#000000").s().p("AhvBHQgqgbgDgnIAAgJQADgnAqgbQAvgeBAAAQBBAAAuAeQArAbADAnIAAAJQgDAngrAbQguAehBAAQhAAAgvgeg");
	this.shape_34.setTransform(28.625,70.05);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FF9900").s().p("AhvBVQgrghgCgvQADAnAqAbQAvAeBAAAQBBAAAugeQArgbADgnQgCAvgsAhQguAkhBAAQhAAAgvgkgABvhGQgugehBAAQhAAAgvAeQgqAbgDAnQACgvArgiQAvgjBAAAQBBAAAuAjQAsAiACAvQgDgngrgbg");
	this.shape_35.setTransform(28.625,70.05);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FF9900").s().p("AAkBEQgNgKgUABQgRAAgOAKQgFAEgCAEIAAgBIgBgGIAQhkQgXAwAFAxIgGgIQgKgJgPgFQgNgEgKADIgCABIA4hOQAJAFAHACQgBgIACgNIAHgYIABgFQAFALADAEQAEAFAEAAQAGAAAEgFQADgEAFgMIADAHQADAGACAUIABAOIgBgCIAQBlIgBAHIABACIgJgKgAAggcQAJgDALgJIA3BVIgDgCIgCAAQgKgEgOAFQgOAFgKAJQgGAFgCAFQAMgzgagtgAhhAtQgBgJgIgIIgFgBQgHgFgLAAQgKAAgGAEIBThNIAJAJIAOAIQgvAggKAxIgCACIABgEgAA1goIADgDQAKgIAGgJIBNBRIgBAAQgFgCgJAAQgKAAgIAHIgDADQgCADgCAEQgMgrgsghgAiUAaQAGgFABgJQgBgIgGgGQgGgGgJAAQgJAAgGAGIgCACQAGgfAtgYQAZgMAegHQADALAIAKQg8AcgXAzIgDACIABgCgABKg/QADgGABgGQAcAHAXALQAtAWAIAfQgGgEgHAAQgJAAgGAGIgCACQgEAFgBAGQgZgvgwgbg");
	this.shape_36.setTransform(27.65,31.425);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFBA00").s().p("AgnBAQgGgxAYgwIgRBkIgBgDgAAcgjIABACIAAADIABAAQAaAsgLAzIgBABgAgogkIABAAIg4BOIAAAAIgDACQALgxAvgfgABqAqIg3hVIABAAQArAhANAsIgBAGIABADIgCgBgAhBg4IABACIhTBNIAAAAQAWgzA8gcgACTASIhNhRIACgDQAwAbAaAwIAAAAQAAAFACAEg");
	this.shape_37.setTransform(27.7875,31.7125);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFBA00").s().p("AgvhOIBbgCIAECfIhbACg");
	this.shape_38.setTransform(45.625,68.825);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFBA00").s().p("AgvBPIAEifIBbACIgECfg");
	this.shape_39.setTransform(10.775,68.225);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FF9900").s().p("AkiAhIAPhqQEZAzERgzIAMBvQiYAkiNAAQiWAAiKgpg");
	this.shape_40.setTransform(27.375,68.627);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f().s("#66CC00").ss(0.1,1,1).p("AgEAKIABgBIAIgR");
	this.shape_41.setTransform(33.95,38.8);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgqByIg5hsIghAAIAAgfIAtAAIAQAfIATAmIAJATIABADQABABAdg9IAOgcIAOAcIAdA8IABgBIAJgSIAUgpIACgDIACgEIAKgYIAsAAIAAAfIgiAAQg1BtgBgBIgrhZQgqBZgCAAIAAAAgAgqAaIgyhdIAAgBIgHgNIghAAIAAgMIAAgUIAtAAIAQAgIAdA8QABABAdg9IAOgdIAOAdIAdA8QABABAdg9IAOggIAsAAIAAAgIgiAAQg1BsgBgBIgrhYQgqBYgCAAIAAAAgAiEgkIAAggIAbAAIANAcIAAAEgABhglIAAgCIAOgeIAVAAIAAAgg");
	this.shape_42.setTransform(28.925,33.1755);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("Ag9A9QgagZABgkQgBgjAagaQAagaAjABQAkgBAZAaQAaAaAAAjQAAAkgaAZQgZAagkAAQgjAAgagag");
	this.shape_43.setTransform(27.45,28.35);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#7E00BC").s().p("AALDuIgzmdQArgCAtgHIBWGdQgWAHgZAQQgKAGgMAAQgWAAgggUgAicDqIA2mYIAoAAIAIGdQgdAQgYAAQgcAAgVgVgAk+DNICYmAIAoAEIhQGTQgNgBgcAHIgJABQgaAAgkgegADYDWIiOmTQAkgIAigKICvGJQgVAlgnAAQgTAAgYgJgAnkCNIDzlLIAoAHIi3FwQgPAEgNAAQgrAAgdgwgAG2CkQglgJgFACIjbl3IAngQIEnFGQghBJghAAIgHgBgAp2BJQgIglgGgGIAEgDQDZicCChJIAkAIIkTEzQhagCgIgmgADwj0IAXgLIADgCIAJAFQCqBZDFCKIADACQgCACgEAiQgEAjhJAGg");
	this.shape_44.setTransform(29.6,76.7677);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#49006D").s().p("AgnDuQgUgGgQAXIAAgaIgImeIAVAAIA1GdIADAbQgOgLgTgGgABxDaIhWmdIAagEICOGTIALAfQg+gqgZA3gAjoDxIAFgYIBQmTIAYABIg3GZIgDAXQgagRgZALgAmfDBIAJgTIC4lwIAiAFIiXGAIgIAVQgagogqARgAEqCwIivmJIAggMIDcF4IASAgQg1gQgcAtgAo2B1IANgOIESkzIARAEIjzFLIgMAQQgCgngvAJgAHqBSIknlGIAYgKIFCEqIAaAXQgkgBgPAtg");
	this.shape_45.setTransform(31.725,77.8);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#49006D").s().p("AgSD0QgTgGgRAXIAAgaQg/AigngnIgEAYQgZgSgZALIAEgXQgNgBgcAHQgdAGgqgjIgIAVQgZgngrARIAKgTQg+ATgmg/IgMAQQgCgnguAJIAMgOQhagCgIgmQgIglgGgGIAEgDQDZicCChJIAkAIIAQAEIAoAHIAjAEIAoAEIAYABIAoAAIAWgBQArgCAtgHIAagFQAkgIAigKIAhgLIAngQIAYgKIAXgLIADgCIAJAFQCqBZDFCKIADACQgCACgEAiQgEAjhJAGIAaAYQgjgBgQAtIgageQglBRgkgJQglgJgFACIASAgQg1gQgcAuIgOghQgfA3hIgbIAMAfQg/gqgZA3IgGgdQgWAHgZAQQgaAQgygeIADAcQgOgMgSgGg");
	this.shape_46.setTransform(29.6,82.175);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#2B6FBA").s().p("AhjCSIC4lOIAPF5g");
	this.shape_47.setTransform(39.675,11.55);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#2B6FBA").s().p("AhpjEIDTE/IjTBKg");
	this.shape_48.setTransform(13.15,13.825);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#2B6FBA").s().p("AgljpIgQH9QhYgFhbgQIAtnwIi6HRQhQgWhRgdIDxmzIGhAAIB2IKQhTAOhUADgACIkAIBigUIEtHFQhGAdhIAUg");
	this.shape_49.setTransform(28.125,88.3);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#245D9C").s().p("Ag+EMIAQn9IBvH+IgzABQglAAgngCgABzkNIALAFIEBHiQhLAVhMANgAl/DYIC6nRIgsHxQhHgNhHgTg");
	this.shape_50.setTransform(29.1,89.065);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11}]},1).to({state:[{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33}]},1).to({state:[{t:this.shape_42},{t:this.shape_41}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_46},{t:this.shape_45},{t:this.shape_44}]},1).to({state:[]},1).to({state:[{t:this.shape_50},{t:this.shape_49},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_48},{t:this.shape_47}]},1).to({state:[]},1).wait(1));

	// shirt
	this.instance_13 = new lib.Symbol84();
	this.instance_13.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_14 = new lib.Symbol85();
	this.instance_14.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_15 = new lib.Symbol86();
	this.instance_15.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_16 = new lib.Symbol87();
	this.instance_16.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_17 = new lib.Symbol88();
	this.instance_17.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_18 = new lib.Symbol89();
	this.instance_18.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_19 = new lib.Symbol90();
	this.instance_19.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_20 = new lib.Symbol91();
	this.instance_20.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_21 = new lib.Symbol92();
	this.instance_21.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_22 = new lib.Symbol93();
	this.instance_22.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_23 = new lib.Symbol94();
	this.instance_23.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_24 = new lib.Symbol95();
	this.instance_24.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_25 = new lib.Symbol96();
	this.instance_25.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.instance_26 = new lib.Symbol97();
	this.instance_26.setTransform(26.15,51.5,1,1,0,0,0,28.6,48.8);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#000000").s().p("Aj+BTQgnhjAQijIADAAIIrAAIACAAIAAAZIAAADQgBBJgNA8QgPBHhHAxQhHAwhdAWIg3AHQiOgJhMhXg");
	this.shape_51.setTransform(26.3402,79.45);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FF3300").s().p("AEXE0IAAgDIAAADgAkWEYIACgZQAdjwAnkCQC/hxDLBXIBDFSQALBTANCAg");
	this.shape_52.setTransform(26.7375,33.4997);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#000000").s().p("AkYEzIAGg1QAdjwAnkCQC/hxDLBXIBDFSQANBdALCSIgEhHQAFAqABAfg");
	this.shape_53.setTransform(26.5375,33.5872);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#20548C").s().p("AkMCHIAKhFQAzAUDXkCQhkDcitBdIgFAdIAAAEIgBAAgAENCkIgFgKQiaiYhhivQDJDoApgVIAOB6IADAIIgDgEg");
	this.shape_54.setTransform(26.6028,37.8625);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#2B6FBA").s().p("AkADQIAJg5QATiRAWiXIAYgNQAlgTAkgMQBlghBoAWQAiAHAiAMIAYAKIBEFSIABANQgqAVjJjoIgCgEIgCAFQjIDwg6AAIgIgCg");
	this.shape_55.setTransform(26.45,23.6692);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#F52F30").s().p("Aj9E5QgYg+gDhWIgFAAQABgnAFg1IACgfIAAgBIABgIIgBAAIAGg0IAEggIAAgEIAAgBIAAAAIABgBIAAgDIAFgeQCthcBkjdIACgFIADAEQBhCvCaCZIAFAKIACAIIABAGIABASIABAHIADApIABATIgCgmIAFAvIAAAIIABALIgBAeQgCAugDAcIgCAAQgDAYgFAWQgPBIhNA2QhNA1hSATIg2AAQiOgJhMhXg");
	this.shape_56.setTransform(26.2125,60.975);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#49006D").s().p("Aj/GGQghhXAHiDIADgtIABAAQATjEA1lgQC/hxDLBXIBDFTQAVCaAFBTIACArIgCAAQgCA+gMA2QgPBIhPA6QhOA6hGAFIg/AFQiOgKhMhWg");
	this.shape_57.setTransform(26.417,51.2997);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AghAZIgqgeIAvgXIARgwIAjAlIA0ABIgZAsIAPAyIgzgJIgpAeg");
	this.shape_58.setTransform(58.525,87.375);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AghAZIgqgeIAvgXIARgwIAjAlIA0ABIgZAsIAPAyIgzgJIgpAeg");
	this.shape_59.setTransform(38.425,94.325);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AghAZIgqgeIAvgXIARgwIAjAlIA0ABIgZAsIAPAyIgzgJIgpAeg");
	this.shape_60.setTransform(18.375,96.075);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("AghAZIgqgeIAvgXIARgwIAjAlIA0ABIgZAsIAPAyIgzgJIgpAeg");
	this.shape_61.setTransform(-2.575,88.225);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#3366FF").s().p("AoKA1IEAkOQEfCsEGimIDwDnQkHDGkRAAQj6AAkDilg");
	this.shape_62.setTransform(25.65,86.2752);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FF3300").s().p("AgiHmQgWiEi8gLQgeAFgGAKQgNguASi5QATjEA1liQDAhxDKBXIBDFTQAWCbAFBSQACAlgBAWQgGB0gPAGQiXA4hDB8g");
	this.shape_63.setTransform(26.1646,51.4747);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AkaAWIACgUIAGg8QESBCEThHIABAOIABAHIAAAGIADAeIACAWIAAACIAAABIABACIAAABQiWAqiNAAQiNAAiFgqg");
	this.shape_64.setTransform(26.5125,65.1745);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#CC0000").s().p("AkSEKIAAgCIALhYIDujYIh/jeQB+g3CDAeIhADxIDeC9QAGA1AGBCQiOAliNAAQiFAAiFghg");
	this.shape_65.setTransform(26.5125,32.587);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FF9900").s().p("AjOiyQAbgPAbgMIB/DdIjtDYQAYjHAgjTgAAqAJIBAjwQApAJApASIBDFTIAIBAg");
	this.shape_66.setTransform(26.475,26.95);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FF9900").s().p("AgwjPIBWABIA+G8Ii5ACgAA7jLIBcgNICeGHIizAzgAk0CvICamEIBYADIg/G0gACqjZIBdgWIDqFBIihBcgAnwBSIDqlBIBdAVIilGIg");
	this.shape_67.setTransform(26.625,88.625);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FF6600").s().p("AjTDOQgzgMgtgRQhWgggigsICtlCQEgA4D0g7IgPBBIClEPQgcAVgoATQhMAkhcASQhNAPhYADIgsABQhqAAhYgTg");
	this.shape_68.setTransform(25.525,87.1939);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#000000").s().p("AAGDLQhCglghhhQghhhgVgkQgTglhIARQhJARgQghQgRggAFgoQADgDgBgLQgCgMAlgWQAlgVBCAXQBCAYAaA0QAaA0AqBuQAeBQAvAlQAxAlA3gWQAvgTBBhBQAgggAXgbQAAACAQAQQARARgBABQgnAyhDA9QhDA8gwAMQgMADgMAAQgoAAgygcg");
	this.shape_69.setTransform(-23.1554,50.1598);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#000000").s().p("AkKAlQAAg2AFgoIIGgUQAGArAEA+QiNAyiLAAQh/AAh+gpg");
	this.shape_70.setTransform(26.7875,51.9675);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#49006D").s().p("AgiHmQgWiEi8gLQgeAFgGAKQgNguASi5QAEgvALgmQEIBWEOhfQAIAvADAvQACAlgBAWQgGB0gPAGQiXA4hDB8gAjLmnQDAhxDKBXIBDFTIAGAmIoHAUQAUidAgjWg");
	this.shape_71.setTransform(26.1646,51.4747);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFFFF").s().p("Ag1A2QgWgWAAggQAAgeAWgXQAXgWAeAAQAgAAAWAWQAWAXAAAeQAAAggWAWQgWAWggAAQgeAAgXgWg");
	this.shape_72.setTransform(28.975,33.875);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#000000").s().p("AhMBNQggggAAgtQAAgsAgggQAgggAsAAQAtAAAgAgQAgAgAAAsQAAAtggAgQggAggtAAQgsAAgggggAg1g1QgWAWgBAfQABAfAWAWQAXAXAeAAQAgAAAWgXQAWgWAAgfQAAgfgWgWQgWgWggAAQgeAAgXAWg");
	this.shape_73.setTransform(29,33.9);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#000000").s().p("AEYAqIAAgKIowAAIgBAIIAAAAIACgVIAGg3IIlgGIAFA9IABAXg");
	this.shape_74.setTransform(26.55,62.3);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#2B6FBA").s().p("AgkHuQiOgKhMhXQgmhiAOidIABgHIIwAAIAAAKQABBSgPBFQgPBHg9AzQg9AyhpAagAjMmsQDAhxDKBWIBDFUQAPBoAHBHIomAFQAVi7Aukyg");
	this.shape_75.setTransform(26.2913,52.0497);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#2B6FBA").s().p("AgiCzQgWiFi8gKQgeAEgGALQgNgvASi3IIwAAQACAkgBAXQgGB0gPAFQiXA3hDB8g");
	this.shape_76.setTransform(26.1646,82.225);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#F7B135").s().p("AkXEzIAMhzIAGguIAHg4IAFgsQASh/AYiiIAbgOQAXgNAYgJQB2gtB7AdQAbAGAbAKIAZAKIBDFSIAEAaIAGAxIAGA1QAIBCACAsg");
	this.shape_77.setTransform(26.6,33.4606);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FF0000").s().p("AgaAZQgJgKAAgPQAAgOAJgLQAMgLAOAAQAOAAALALQALALAAAOQAAAPgLAKQgLAMgOgBQgOABgMgMg");
	this.shape_78.setTransform(27.8,71.45);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#241E1E").s().p("AgvAwQgTgUAAgcQAAgbATgUQAVgUAaAAQAcAAATAUQAUAUAAAbQAAAcgUAUQgTAUgcAAQgaAAgVgUgAgZgZQgKALAAAOQAAAPAKAKQALALAOAAQAPAAALgLQAKgKAAgPQAAgOgKgLQgLgLgPAAQgOAAgLALg");
	this.shape_79.setTransform(27.775,71.475);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFFFF").s().p("AAABVQghAAgagZQgYgYAAgkQAAgiAYgZQAagZAhAAQAjAAAYAZQAZAZABAiQgBAkgZAYQgYAZgiAAIgBAAgAgvgvQgUAUABAbQgBAcAUAUQAVAUAaAAQAbAAAUgUQAUgUAAgcQAAgbgUgUQgUgUgbABIAAAAQgbgBgUAUg");
	this.shape_80.setTransform(27.8,71.45);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#000000").s().p("Aj+BCQgghSAFh+QABgaAHAJQEUA5ENg2QAMgHgCAfQgDA0gJAtQgQBHgyAlQgzAkh/AvIg9AGQiOgJhNhXg");
	this.shape_81.setTransform(26.2881,87.2659);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#666666").s().p("AkSAUQgGgIgBAaIgDgBIAHhWQB5AZB+ACIAiABIAUgBIALAAIAngCQBngFBqgUQACAkgBAWIgCAmIAAAAQACgegMAHQiDAaiEAAQiMAAiPgeg");
	this.shape_82.setTransform(26.3167,69.211);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#241E1E").s().p("AghFBIAiAAIAAgrIgignIAABSQh+gCh4gZQAQipApkaIDoB8IgCgjIAFj8IAaAAIgBEgICvh2IApDOQAVCbAFBTQhqAUhmAFIAAhSIgnAjIgBAxIgLAAIgUAAIgGAAIgcAAgAghDCIAjAoIADhkIgmgqgAAiB8IgBBnIAngjIAAhmgAghA0IAmArIAChSIgogsgAAjAFIAABPIAlgiIAAhNg");
	this.shape_83.setTransform(26.6,34.8384);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FF0000").s().p("AgcFBIAAhRIAiAmIAAArgAAlEQIAngjIAABSIgnACgAgcDDIAAhnIAlArIgCBjgAAnB8IAlgiIAABmIgmAjgAgcA1IAAhUIAoAsIgCBSgAAoAFIAkggIAABNIgkAigAArlAQBKAFBLAgIAaCFIivB2gAjZidIAPhjQBshABwAAIgFD8IACAjg");
	this.shape_84.setTransform(26.125,34.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13}]}).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.shape_52},{t:this.shape_51}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_56},{t:this.shape_55},{t:this.shape_54}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58}]},1).to({state:[{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64}]},1).to({state:[{t:this.shape_71},{t:this.shape_70},{t:this.shape_69}]},1).to({state:[{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72}]},1).to({state:[{t:this.shape_77},{t:this.shape_76}]},1).to({state:[{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-57.2,-7.3,151.3,125.2);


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
	this.info.lineWidth = 90;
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

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-6.1,-4.3,125.39999999999999,29), null);


(lib.Character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"waiting":0,run:29,win:42,hearts:59,lose:72};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_23 = function() {
		this.gotoAndPlay("waiting");
	}
	this.frame_41 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_71 = function() {
		this.gotoAndPlay("hearts");
	}
	this.frame_78 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(18).call(this.frame_41).wait(30).call(this.frame_71).wait(7).call(this.frame_78).wait(1));

	// Layer_4
	this.no = new lib.ddg6();
	this.no.name = "no";
	this.no.setTransform(-175.25,-185.85);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(57).to({x:-150.25},2).wait(12).to({x:-175.25},1).to({x:-125.25,y:-169.1},6).wait(1));

	// staticDog
	this.staticDog = new lib.staticDog();
	this.staticDog.name = "staticDog";
	this.staticDog.setTransform(948.5,-62.1,0.9414,0.9414,0,0,180,102.5,73.7);
	this.staticDog.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.staticDog).wait(41).to({visible:true},1).to({x:8.85,y:-56.5},15).wait(14).to({x:1328.5,y:-62.1,visible:false},1).wait(7));

	// head2
	this.head = new lib.ddg2();
	this.head.name = "head";
	this.head.setTransform(-40.3,-123.05,0.4814,0.4814,0,0,0,129.4,179.5);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:129.5,regY:179.6,rotation:-4.654,x:-41.1,y:-122.55},4).to({regX:129.4,regY:179.5,rotation:0,x:-40.3,y:-123.05},6).to({regX:129.6,rotation:8.9491,x:-36.7,y:-122.25},6).to({regX:129.4,rotation:0,x:-40.3,y:-123.05},7).to({regX:129.3,scaleX:0.4815,scaleY:0.4815,rotation:2.9504,x:-33.9,y:-120.3},6).to({y:-125.3},6).to({y:-120.3},6).to({y:-125.3},6).to({y:-120.3},6).to({regX:129.4,scaleX:0.4814,scaleY:0.4814,rotation:0,x:-40.3,y:-123.05},4).to({regX:129.3,rotation:17.7062,x:-19.35,y:-114.25},2).to({regX:129.4,rotation:39.6633,x:-15,y:-110.45},6).to({regX:129.3,regY:179.6,rotation:20.843,x:-19.4,y:-114.3},6).to({regX:129.4,regY:179.5,rotation:0,x:-40.3,y:-123.05},1).to({regY:179.4,rotation:80.5075,x:4.95,y:-96.25},6).wait(1));

	// handRight
	this.handRight = new lib.handRight();
	this.handRight.name = "handRight";
	this.handRight.setTransform(-56,-105.9,0.6878,0.6878,0,0,0,31.9,6.9);

	this.timeline.addTween(cjs.Tween.get(this.handRight).wait(23).to({rotation:23.9566,x:-50.05,y:-103.6},6).to({regY:7,rotation:-77.5592,x:-46.8,y:-100.2},6).to({regY:6.9,rotation:0,x:-49.6,y:-102.4},6).to({rotation:36.9678,x:-49.75,y:-110.15},6).to({rotation:23.9566,x:-50.05,y:-106.4},6).to({rotation:0,x:-56,y:-105.9},4).to({regX:32,regY:7,rotation:17.7066,x:-39.45,y:-102.6},2).wait(12).to({regX:31.9,regY:6.9,rotation:0,x:-56,y:-105.9},1).to({regX:32.1,regY:7,rotation:-17.4296,x:-22.7,y:-98.25},6).wait(1));

	// body
	this.body = new lib.ddg1();
	this.body.name = "body";
	this.body.setTransform(-34.45,-88.2,0.6878,0.6878,0,0,0,35.5,42.6);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(23).to({rotation:2.9516,x:-29.75,y:-85.2},6).to({y:-90.2},6).to({y:-85.2},6).to({y:-90.2},6).to({y:-85.2},6).to({rotation:0,x:-34.45,y:-88.2},4).to({rotation:17.7066,x:-24.3,y:-79.25},2).wait(12).to({rotation:0,x:-34.45,y:-88.2},1).to({regX:35.6,rotation:37.7821,x:-18.25,y:-74.5},6).wait(1));

	// rightLegTop
	this.rightLegTop = new lib.ddg4();
	this.rightLegTop.name = "rightLegTop";
	this.rightLegTop.setTransform(-50.65,-57.4,0.7355,0.7355,14.9986,0,0,15.8,6.6);

	this.timeline.addTween(cjs.Tween.get(this.rightLegTop).wait(23).to({regY:6.7,rotation:17.9508,x:-47.55,y:-55.15},6).to({regX:16,rotation:65.6901,x:-47.5,y:-60.1},6).to({regX:15.8,regY:6.8,rotation:-63.7959,x:-47.45,y:-55.15},6).to({rotation:-63.7959,y:-60.15},6).to({regY:6.7,rotation:17.9508,x:-47.55,y:-55.15},6).to({scaleX:0.7348,scaleY:0.7348,rotation:15.5736,x:-49.8,y:-56.8},3).to({regY:6.6,scaleX:0.7355,scaleY:0.7355,rotation:14.9986,x:-50.65,y:-57.4},1).wait(22));

	// rightLegBottom
	this.rightLegBottom = new lib.ddg3();
	this.rightLegBottom.name = "rightLegBottom";
	this.rightLegBottom.setTransform(-53.15,-29.3,0.7723,0.7723,9.4618,0,0,24.6,56.8);

	this.timeline.addTween(cjs.Tween.get(this.rightLegBottom).wait(23).to({rotation:12.4139,x:-51.55,y:-27.25},6).to({scaleX:0.7709,scaleY:0.7709,rotation:23.5474,x:-56.2,y:-28.95},1).to({scaleX:0.7702,scaleY:0.7702,rotation:34.617,x:-60.9,y:-30.85},1).to({scaleX:0.7709,scaleY:0.7709,rotation:45.8781,x:-65.6,y:-32.7},1).to({scaleX:0.7702,scaleY:0.7702,rotation:57.1392,x:-68.6,y:-36.15},1).to({regX:24.7,scaleX:0.7709,scaleY:0.7709,rotation:68.2068,x:-71.6,y:-39.65},1).to({regY:56.9,scaleX:0.7722,scaleY:0.7722,rotation:79.3317,x:-74.6,y:-43.2},1).to({regY:56.8,scaleX:0.7716,scaleY:0.7716,rotation:79.9595,x:-64.3,y:-36.2},1).to({scaleX:0.7714,scaleY:0.7714,rotation:80.468,x:-56,y:-30.75},1).to({regX:24.8,scaleX:0.7717,scaleY:0.7717,rotation:80.9301,x:-46.25,y:-28.8},1).to({regX:24.9,scaleX:0.7714,scaleY:0.7714,rotation:78.7027,x:-36.4,y:-31.45},1).to({scaleX:0.7715,scaleY:0.7715,rotation:76.2383,x:-27.45,y:-38.1},1).to({regX:24.7,scaleX:0.7723,scaleY:0.7723,rotation:73.9013,x:-22.8,y:-46.4},1).to({scaleX:0.771,scaleY:0.771,rotation:53.1458,x:-23,y:-46.55},1).to({scaleX:0.7711,scaleY:0.7711,rotation:32.3176,x:-21.95,y:-46},1).to({scaleX:0.7717,scaleY:0.7717,rotation:11.509,x:-20.65,y:-46.15},1).to({scaleX:0.7718,scaleY:0.7718,rotation:-9.2655,x:-18.95,y:-46.9},1).to({scaleX:0.7711,scaleY:0.7711,rotation:-30.0683,x:-18.1,y:-49.6},1).to({regX:24.6,regY:56.9,scaleX:0.7722,scaleY:0.7722,rotation:-50.8814,x:-17.4,y:-50.15},1).to({regX:24.7,scaleX:0.771,scaleY:0.771,rotation:-40.3489,x:-21.9,y:-43.1},1).to({scaleX:0.7711,scaleY:0.7711,rotation:-29.8046,x:-25.4,y:-36.15},1).to({regY:57,scaleX:0.7714,scaleY:0.7714,rotation:-19.0786,x:-33,y:-32.1},1).to({regY:56.9,scaleX:0.7719,scaleY:0.7719,rotation:-8.5485,x:-38.5,y:-29.7},1).to({scaleX:0.7721,scaleY:0.7721,rotation:1.7779,x:-45.6,y:-26.7},1).to({regX:24.6,regY:56.8,scaleX:0.7723,scaleY:0.7723,rotation:12.4139,x:-53.05,y:-24.25},1).to({rotation:9.4618,x:-53.15,y:-29.3},4).wait(22));

	// handLeft
	this.handLeft = new lib.handLeft();
	this.handLeft.name = "handLeft";
	this.handLeft.setTransform(-27.75,-109.4,0.6878,0.6878,0,0,0,5.2,112.6);

	this.timeline.addTween(cjs.Tween.get(this.handLeft).to({regX:5.3,regY:112.7,rotation:14.9985,x:-27.7,y:-109.35},5).to({regX:5.2,regY:112.6,rotation:0,x:-27.75,y:-109.4},4).to({regX:5.3,regY:112.7,rotation:14.9985,x:-27.7,y:-109.35},5).to({regX:5.2,regY:112.6,rotation:0,x:-27.75,y:-109.4},8).wait(1).to({regX:5.3,rotation:118.7372,x:-22,y:-105.9},6).to({regY:112.5,scaleX:0.6877,scaleY:0.6877,rotation:171.1065,y:-105.85},6).to({regX:5.4,regY:112.7,scaleX:0.6878,scaleY:0.6878,rotation:109.4986,x:-22.05},6).to({regY:112.6,rotation:74.5032,x:-22,y:-110.85},6).to({regX:5.3,rotation:118.7372,y:-105.9},6).to({regX:5.2,rotation:0,x:-27.75,y:-109.4},4).to({regX:5.3,regY:112.7,rotation:100.9218,x:-11.55,y:-97.35},2).to({regX:5.4,regY:112.6,rotation:89.4826,x:-11.5,y:-97.3},6).to({regX:5.3,regY:112.7,scaleX:0.6877,scaleY:0.6877,rotation:99.2849,x:-11.6,y:-97.45},6).to({regX:5.2,regY:112.5,scaleX:0.6878,scaleY:0.6878,rotation:105,x:-27.75,y:-109.35},1).to({regY:112.6,rotation:134.0508,x:0.05,y:-87.25},6).wait(1));

	// leftLegTop
	this.leftLegTop = new lib.ddg4();
	this.leftLegTop.name = "leftLegTop";
	this.leftLegTop.setTransform(-32.3,-58.95,0.7355,0.7355,0,0,0,15.6,7);

	this.timeline.addTween(cjs.Tween.get(this.leftLegTop).wait(23).to({regY:7.1,rotation:-64.7498,x:-29.05,y:-55.85},6).to({regX:15.5,regY:7.2,scaleX:0.7354,scaleY:0.7354,rotation:-75.9854,x:-29,y:-60.75},6).to({regY:7.1,rotation:26.018,x:-29.1,y:-55.7},6).to({regX:15.6,rotation:63.0054,y:-60.65},6).to({rotation:-0.7811,x:-29.05,y:-58.15},3).to({scaleX:0.7355,scaleY:0.7355,rotation:-64.7498,y:-55.85},3).to({regY:7,rotation:0,x:-32.3,y:-58.95},4).wait(22));

	// leftLegBottom
	this.leftLegBottom = new lib.ddg3();
	this.leftLegBottom.name = "leftLegBottom";
	this.leftLegBottom.setTransform(-27.35,-30.85,0.7723,0.7723,0,0,0,23.9,54.7);

	this.timeline.addTween(cjs.Tween.get(this.leftLegBottom).wait(23).to({scaleX:0.7712,scaleY:0.7712,rotation:30.3491,x:-12.35,y:-34.3},3).to({regY:54.8,scaleX:0.7702,scaleY:0.7702,rotation:40.5878,x:-8.8,y:-39.8},1).to({regX:24.1,regY:54.6,scaleX:0.7722,scaleY:0.7722,rotation:60.9082,x:-3.2,y:-47.8},2).to({regX:24,rotation:-39.6326,x:0.25,y:-58.3},6).to({regY:54.7,scaleX:0.7711,scaleY:0.7711,rotation:-29.3142,x:-2.15,y:-49.05},1).to({regX:24.1,scaleX:0.7714,scaleY:0.7714,rotation:-19.0256,x:-10,y:-44.05},1).to({scaleX:0.7719,scaleY:0.7719,rotation:-8.5564,x:-15.45,y:-36.4},1).to({regX:24,regY:54.8,scaleX:0.7721,scaleY:0.7721,rotation:1.5242,x:-22.45,y:-33.3},1).to({scaleX:0.7717,scaleY:0.7717,rotation:11.795,x:-30.4,y:-29.2},1).to({regX:24.1,regY:54.6,scaleX:0.7722,scaleY:0.7722,rotation:22.2093,x:-38.2,y:-30.75},1).to({rotation:79.9082,x:-50.7,y:-43.75},6).to({scaleX:0.7715,scaleY:0.7715,rotation:79.4722,x:-42.6,y:-38.05},1).to({scaleX:0.7712,scaleY:0.7712,rotation:78.9709,x:-34.35,y:-33.35},1).to({regX:24.2,scaleX:0.7714,scaleY:0.7714,rotation:78.4136,x:-24.4,y:-29.45},1).to({scaleX:0.7708,scaleY:0.7708,rotation:67.4165,x:-15.9,y:-33.05},1).to({scaleX:0.771,scaleY:0.771,rotation:64.1744,x:-7.5,y:-39.65},1).to({regX:24.1,scaleX:0.7722,scaleY:0.7722,rotation:60.9082,x:-5.2,y:-46.8},1).to({scaleX:0.7704,scaleY:0.7704,rotation:45.6283,x:-6.4,y:-41.25},1).to({scaleX:0.7711,scaleY:0.7711,rotation:30.3487,x:-12.7,y:-37.25},1).to({regY:54.7,scaleX:0.771,scaleY:0.771,rotation:15.056,x:-20,y:-33.9},1).to({regX:23.9,scaleX:0.7723,scaleY:0.7723,rotation:0,x:-27.35,y:-30.85},1).wait(22));

	// cape
	this.cape = new lib.cape();
	this.cape.name = "cape";
	this.cape.setTransform(-52.55,-80.6,0.6878,0.6878,0,0,0,61.7,51.2);

	this.timeline.addTween(cjs.Tween.get(this.cape).wait(23).to({regX:61.8,regY:51.3,rotation:6.2282,x:-52.5,y:-80.55},6).to({regY:51.2,rotation:14.4663,x:-52.45,y:-85.6},6).to({regX:61.7,rotation:0,x:-52.55,y:-80.6},6).to({regX:61.8,rotation:16.454,x:-52.45,y:-85.6},6).to({regY:51.3,rotation:6.2282,x:-52.5,y:-80.55},6).to({regX:61.7,regY:51.2,rotation:0,x:-52.55,y:-80.6},4).to({regX:61.8,regY:51.3,rotation:17.7066,x:-43.85,y:-77.45},2).wait(12).to({regX:61.7,regY:51.2,rotation:0,x:-52.55,y:-80.6},1).to({x:-29.55,y:-72.6},6).wait(1));

	// shadow
	this.shadowPirate = new lib.ddg5();
	this.shadowPirate.name = "shadowPirate";
	this.shadowPirate.setTransform(-29.45,-4.1,0.6878,0.6878,0,0,0,49.8,12.3);

	this.timeline.addTween(cjs.Tween.get(this.shadowPirate).wait(79));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-175.4,-216.3,1597.8000000000002,226.20000000000002);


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
	this.tClear = new cjs.Text("Clear", "22px 'Arial'", "#FFFFFF");
	this.tClear.name = "tClear";
	this.tClear.textAlign = "center";
	this.tClear.lineHeight = 25;
	this.tClear.lineWidth = 85;
	this.tClear.parent = this;
	this.tClear.setTransform(-137.5,78);

	this.tStart = new cjs.Text("Start", "22px 'Arial'", "#FFFFFF");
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
	this.instance = new lib.Symbol4();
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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-7.4,-7,954.9,544.1), null);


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

	// ball
	this.ball = new lib.dogMonster();
	this.ball.name = "ball";
	this.ball.setTransform(867.15,371,0.7498,0.7498,0,0,0,465.5,298);

	this.timeline.addTween(cjs.Tween.get(this.ball).wait(1));

	// hills
	this.hills = new lib.sky();
	this.hills.name = "hills";
	this.hills.setTransform(0,33.9,1,1,0,0,0,0,33.9);

	this.timeline.addTween(cjs.Tween.get(this.hills).wait(1));

	// sky
	this.sky = new lib.Symbol5();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(148.1,241.6,1734.9,295.5);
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