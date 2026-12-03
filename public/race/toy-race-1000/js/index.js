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


(lib.wheelShield = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#55FF00").s().p("AFbgwQiQiQjKAAQjLAAiPCQQiECDgMCzIgBgjQAAjKCRiPQCPiQDLAAQDKAACQCQQCQCPAADKIgBAkQgMi0iDiDg");
	this.shape.setTransform(49.075,26.2625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3DB700").s().p("AnpC8QAMi0CEiDQCPiPDLAAQDKAACQCPQCDCDAMC0QgCAfgGAcIigABQANgtAAgyQAAiJhjhiQhihiiKAAQiKAAhiBiQhiBiAACJQAAA6ARAyIigAGQgJgmgDgpg");
	this.shape_1.setTransform(49.075,33.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheelShield, new cjs.Rectangle(0,0,98.2,60.4), null);


(lib.wheel = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgPAOQgGgFAAgJQAAgIAGgFQAHgGAIAAQAKAAAGAGQAGAFABAIQgBAJgGAFQgGAGgKAAQgIAAgHgGg");
	this.shape.setTransform(35.8,29.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFB12D").s().p("AgNFOIAAhwIANAAIAOAAIAABwIgPABIgMgBgAi7EVIgKgGIA/heIAKAHIAMAJIg+BdIgNgJgAB8i5IgKgHIA9hbIAKAGIANAJIg+BcIgMgJgAAAjfIgNAAIAAhuIAMgBIAPABIAABvIgOgBg");
	this.shape_1.setTransform(33.725,33.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#71F6F6").s().p("AguAwQgUgVAAgbQAAgaAUgVQAUgTAaAAQAcAAATATQAUAVAAAaQAAAbgUAVQgTATgcAAQgaAAgUgTg");
	this.shape_2.setTransform(33.6,33.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D17D00").s().p("AidCeQgYgZgPgcQgagvAAg6QAAhbBBhCQBChBBbAAQBcAABCBBQBBBCAABbQAAA1gVAsQgQAhgcAcQhCBBhcAAQhbAAhChBgAheheQgnAoAAA2QAAA3AnAoIAIAHQAlAgAxAAQA1AAAmgkIADgDQAogoAAg3QAAg2gogoQgngng3AAQg3AAgnAng");
	this.shape_3.setTransform(33.625,33.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#00CCFF").s().p("AhWBmIgIgHQgngoAAg3QAAg2AngoQAngnA3AAQA3AAAnAnQAoAoAAA2QAAA3goAoIgDADQgmAkg1AAQgxAAglgggAgugvQgUAUAAAbQAAAbAUAUQAUAUAaAAQAcAAATgUQAUgUAAgbQAAgbgUgUQgTgTgcAAQgaAAgUATg");
	this.shape_4.setTransform(33.6,33.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9900").s().p("AjsDtQg5g6gYhHQgRgzAAg5QAAiJBihjQBjhiCJAAQCKAABiBiQBjBjAACJQAAAygNAtQgXBPg/A/QhiBiiKAAQiJAAhjhigAicidQhBBBAABcQAAA5AaAvQAPAdAYAYQBCBBBbAAQBcAABChBQAcgcAQghQAVgsABg0QAAhchChBQhChChcAAQhbAAhCBCg");
	this.shape_5.setTransform(33.5,33.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheel, new cjs.Rectangle(0,0,67,66.9), null);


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


(lib.upperLeg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B0BEC5").s().p("AiPGEQjGmbCUklQAdgmAZgYQCNhhByBIQA7AqAVAiQAVAhAMAvQBTFNiiErQhBAyhKAAQhIAAhSgvg");
	this.shape.setTransform(25.7057,43.4589);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.upperLeg, new cjs.Rectangle(0,0,51.4,87), null);


(lib.upper_leg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#3366CC").s().p("AiBDzIAAlhIABAAIgBgPQAAgxAmgiQAngiA0AAQA2AAAmAiQAmAiAAAxIgBAPIABAAIAAFhg");
	this.shape.setTransform(13,24.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.upper_leg, new cjs.Rectangle(0,0,26,48.6), null);


(lib.top = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AjQFhIBDkJIEbAAIBDEJgAiPhfIhBkBIGhAAIhAEBg");
	this.shape.setTransform(178.2,65.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#BA0000").s().p("AiNBcIAVhYIgXhfIEgAAIgYBfIAVBYg");
	this.shape_1.setTransform(178.2,64.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AgiCPIAAkdIBFAAIAAEdg");
	this.shape_2.setTransform(185.7,26.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9900").s().p("AgiCPIAAkdIBFAAIAAEdg");
	this.shape_3.setTransform(170.7,26.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AjQB0IBdjoIDoAAIBcDog");
	this.shape_4.setTransform(178.2,11.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#006699").s().p("AhXBpIAAjRICvAAIAADRg");
	this.shape_5.setTransform(126.7,90);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9900").s().p("Am3ILIAAwVINvAAIAAQVgAiwDQIFfAAIAAmhIlfAAg");
	this.shape_6.setTransform(51.8,124.225);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#BA0000").s().p("AG5BRItvAAIhOAAIAAigIABAAIQIAAIAACgg");
	this.shape_7.setTransform(51.675,63.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF0000").s().p("AoDBdQAegeAngbQC5iAEFAAQEGAAC5CAQAmAbAfAeg");
	this.shape_8.setTransform(51.725,46.575);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC33").s().p("AhYkuQA8AVAwA8QBFBdAACBQAACAhFBbQgwA+g8AVg");
	this.shape_9.setTransform(232.475,138.075);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#3DB700").s().p("Ap+EkIAApIIT9AAIAAJIg");
	this.shape_10.setTransform(159.65,138.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#339900").s().p("Ap+F8IAAhXIT9AAIAABXgAp+kjIAAhYIT9AAIAABYg");
	this.shape_11.setTransform(159.65,138.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.top, new cjs.Rectangle(0,0,241.4,176.5), null);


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
	this.shape.setTransform(60.489,13,1.1787,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAAADIAAA+IAAAFQgEBchfAAgAn8AmIAAgFIABAFgAn8AhIAAAAg");
	this.shape_1.setTransform(60.489,13,1.1787,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-0.9,-1.5,122.9,29), null);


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



(lib.teeth_bot = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#999999").s().p("AgWAXQgKgJAAgOQAAgMAKgKQAJgJANAAQANAAAKAJQAKAKgBAMQABAOgKAJQgKAJgNABQgNgBgJgJg");
	this.shape.setTransform(24.638,7.3997,0.75,0.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAAAtIgGgBIgBgHIgFAHQgGgCgFgEIABgHIgGAEIgDgDIgGgHIAFgGIgIABQgCgGgBgGIAGgEIgHgCIAAgCQAAgFACgFIAHgBIgGgFQADgFAEgGIAGACIgDgGQAFgFAGgCIAGAEIAAgHQAFgCAHgBIACAHIADgHQAGABAHACIgBAHIAGgEQAGADAEAEIgDAHIAIgDQAEAFACAGIgGAGIAIABIABAJIAAACIgHADIAHADQgCAHgDAFIgIgBIAFAHIgGAGIgDADIgGgEIABAHQgFAEgGACIgFgHIgBAIIgGAAg");
	this.shape_1.setTransform(24.6501,7.4376,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#72000A").s().p("AgNANQgFgFAAgIQAAgHAFgGQAGgFAHAAQAIAAAFAFQAGAGAAAHQAAAIgGAFQgFAGgIAAQgHAAgGgGg");
	this.shape_2.setTransform(7.4,-0.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCCCCC").s().p("AgyAUQgCgZALgPQAKgQARABIAsADQAZACgFAbQgBgWgYgBQgZgBgQACQgRACgIATQgIARABAXIgCgQg");
	this.shape_3.setTransform(15.2005,5.1436);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AglAmQgJgKgDgPQAAgWAIgSQAHgTASgCQAQgCAYABQAYABACAWQgBAGgCAHQgNAngMAJQgLAJgRAFIgIABQgNAAgKgMg");
	this.shape_4.setTransform(15.2735,7.4038);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgmAtQgNgRgDgUQADgdAUgZQAUgYAOAJQAPAKASAKQARAJACASIgEALQgPAlgKAMQgLAMgRAFIgHABQgPAAgOgTg");
	this.shape_5.setTransform(34.634,11.0869,1,1,-13.1936);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CCCCCC").s().p("Ag3AaQACgcAWgXQAVgXAKAKQAKAKAcALQAXAJgHAbQgBgSgSgIQgSgKgOgKQgOgJgUAYQgUAYgDAeQgBgIAAgIg");
	this.shape_6.setTransform(33.906,7.7755,1,1,-13.1936);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AEBBmQgLgFgFgUQgGgTgCgjIgBgNQABgOAFgdQAEgeAfARQAeASgDA4QgEAdgMAXQgNAXgJAAIgFgBgACUBmQgOgCgIgVQgHgVgCgmIAAgHQAAgUAIgiQAHgiAoAIQAnAIABA9IAAAHQgGAjgWAeQgVAcgNAAIgCAAgAAcBUQgQgEgFgdIgCgUIACgXQAFgjAMgWQANgXAfAHQAfAHAAA1IgBAFIgCAFQgLAigUAYQgTAWgOAAIgEgBgAh2A5QgFgLgCgOQACgRAFgUQAPg1AMgMQAMgMAWAGQAXAFAOAUQANATAAAaQgBALgNAZQgRAgghANQgKAEgJAAQgTAAgJgWgAi+AlQgNgDgEgYIgBgMIADgdQACgUARgZQAQgZAVANQATANABAlIgDAMQgKAagRAUQgPASgMAAIgEgBgAkaAVQgNgDgEgXIgBgNIABgRQAEgdAOgWQAPgVAWAGQAXAHADAeIgGAWQgKAbgRATQgPASgMAAIgEgBgAEtARIAAgEIAAgIIAAANIAAgBg");
	this.shape_7.setTransform(70.55,17.3775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#CCCCCC").s().p("Ah2ALQAPg0AQgGQAQgFASAEQASAEAQAQQAQASgBAXIgDATQAAgagNgSQgOgUgXgFQgWgGgMAMQgMAMgPA0QgFAVgCARQgCgZAJgjgAAHAZQAFgjAMgTQALgSAhAIQAfAJAFAVQAAAGgEAhIgBAEIAAgBQAAg0gfgHQgfgHgNAXQgMAVgFAkIgCAXQAAgUACgZgAERgHQgfgRgEAdQgFAdgBAPQgBgbAFgXQAFgcAdAFQAdAFACAUIABAfIgBASIAAACIAAAEIAAABIgBAKQADg5gegRgAB6gKQAGgfAqAFQAqAFACAXIgBAkIgBAPIAAgCQgBg9gngIQgogIgHAiQgIAhAAAVQgCghAHgdgAjPgDQAEgdAQgTQAPgTAWALQAVALADARQACAJgFAWQgBgkgTgNQgVgNgQAZQgRAZgCATIgDAdQgBgSACgVgAkrgSQAEgeAOgNQAOgMAXAEQAWAFAEARQACAJgCANQgDgegXgHQgWgGgPAVQgOAWgEAcIgBARQgCgSADgUg");
	this.shape_8.setTransform(70.55,13.4904);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#E00014").s().p("An2g3QIDiEHQAEQAbBXgCBgQntAcneCcQgfiNgChig");
	this.shape_9.setTransform(50.257,18.4306,1,1,0,180,0);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#E00014").s().p("AgbBIQgMgMAAgQIAAhXQAAgQAMgMQAMgMAPAAQARAAALAMQAMAMAAAQIAABXQAAAQgMAMQgLAMgRAAQgPAAgMgMg");
	this.shape_10.setTransform(7.5,3.125);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A0000E").s().p("AALCGQi9gsiHgHQiGgGgWhIQgWhGBggnQBfgnDjgJQDhgICjAgQCjAhgEBWQgEBWiHAyQhIAbhXAAQhNAAhYgUg");
	this.shape_11.setTransform(48.5804,15.4675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.teeth_bot, new cjs.Rectangle(0,-5.2,100.7,42), null);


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
	this.shape.graphics.f("#512800").s().p("ABZAQIAAgfIA3AAIAAAfgAgcAQIAAgfIA5AAIAAAfgAiPAQIAAgfIA3AAIAAAfg");
	this.shape.setTransform(26.9513,2.4012,1.4875,1.4873);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#663300").s().p("Ai1AtIAAhZIFrAAIAABZg");
	this.shape_1.setTransform(27.1001,11.5854,1.4875,1.4873);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tail, new cjs.Rectangle(0,0,54.2,18.3), null);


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

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFF00").s().p("AirBrQiNiMAAjHIAAgQIJxAAIAAHcQhEAVhMgBQjGAAiOiNg");
	this.shape.setTransform(910.725,24.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// blue
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#9BDFF0","#88B2D7"],[0,1],-5.3,-109.1,5.2,109.2).s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape_1.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol44, new cjs.Rectangle(0,0,942,173.4), null);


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
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AqjCuQkXhIgBhmQABhlEXhJQEYhIGLAAQGLAAEYBIQEYBJAABlQAABmkYBIQkYBJmLAAQmLAAkYhJg");
	this.shape.setTransform(95.55,24.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(0,0,191.1,49.5), null);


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
	this.shape.graphics.f("#000000").s().p("AlIAUIA6gVQC1hADPAAQBRAABQAKIAbAEQAYANgCAfQh+gXieAIQidAHjGBRg");
	this.shape.setTransform(32.8575,6.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,0,65.7,13.2), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AgIAGIgQgEIAPgGIgEgQIANAKIALgMIgDARIARAEIgPAGIAEAQIgNgKIgLAMg");
	this.shape.setTransform(-3.9,5.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgwAJIAAgJIBSgOQAGAAAEAEQAFAFAAAFQAAAGgFAFQgEAEgGAAg");
	this.shape_1.setTransform(0.075,5.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgJAKQgEgEAAgGQAAgFAEgEQAEgEAFAAQAGAAAEAEQAEAEAAAFQAAAGgEAEQgEAEgGAAQgFAAgEgEg");
	this.shape_2.setTransform(9.95,2.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#C95000").s().p("AgYAYQgKgKAAgOQAAgNAKgLQALgKANAAQAOAAAKAKQALALAAANQAAAOgLAKQgKALgOAAQgNAAgLgLgAgJgJQgEAEAAAFQAAAGAEAEQAEAEAFAAQAGAAAEgEQAEgEAAgGQAAgFgEgEQgEgEgGAAQgFAAgEAEg");
	this.shape_3.setTransform(9.95,2.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AhHAUIgGgiIgEAiIhWgCIgEgQIABAAIgBgDQgCgJgBgJIFdAIQAAAHgCAEIABAAIgBAUg");
	this.shape_4.setTransform(17.525,10.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF7632").s().p("AitAmIgBgGQAAgLADgOQACgMAMgXIAAgDQBeAhBBgpIgBABIA6gFQAZgGAkAPQAkAPANAkQAFARABAMg");
	this.shape_5.setTransform(17.5,4.5893);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(-6.4,-1,41.4,13.4), null);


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

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgoBpQh+gBhDgPQgRgFgKgTQgJgUAQgcQARgbARgMQAngbA3AAIASAAQAKABAEgBQAFgCAHgHIAMgLQArgjA8AAQA9AAArAjQAKAIAIAJQACADAEAJQACAGAGAAIACAAQAnAAAcAZQALAJAHALQAVAlgnAZQgmAZg7AEQgvADhbAAIgsAAg");
	this.shape.setTransform(701.2,21.95,1,1,0,0,0,0.7,-1.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AiNBLQg6g7AAhSQAAgjAKgfIF6AAQALAfAAAjQAABSg6A7Qg7A6hTAAQhSAAg7g6g");
	this.shape_1.setTransform(853.25,11.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AyvFTQhQAAAAhQIAApVIB4AAIAAHwQACA1BCABMAiNAAAQA+gCAAg0IAAnwIB4AAIAAJVQAABQhPAAg");
	this.shape_2.setTransform(764.25,31.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#33CCFF").s().p("AxpE2QhkAAAAhkIAAoHMAmbAAAIAAIHQAABkhkAAg");
	this.shape_3.setTransform(763.225,30.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_6
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#7DDFE8").s().p("Ag7CgQgwAAgZgXIgFgFQgJgKgGgOQgHgVAAgbIAAh3QAAhkBkAAIB3AAQAbAAAUAIQANAFALAHIABACIAFAFQAXAYAAAxIAAB3QAABkhkAAg");
	this.shape_4.setTransform(53.8174,149.0796,0.7,0.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF99FF").s().p("AiHCEQgHgFgGgHQgSgZAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAHAIIAhAhQgKgIgNgFQgUgIgcAAIh3AAQhjAAgBBlIAAB3QABAbAHAUQAGAPAJAKg");
	this.shape_5.setTransform(51.2624,146.5946,0.7,0.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFF66").s().p("Ag7CgQgwAAgZgXIgEgFQgKgKgGgPQgHgTAAgcIAAh3QAAhkBkAAIB3AAQAcAAATAIQAOAEAKAIIACACIAEAFQAXAZAAAwIAAB3QAABkhkAAg");
	this.shape_6.setTransform(70.783,144.3296,0.7,0.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF99FF").s().p("AiHCFQgHgHgGgHQgSgYAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAGAIIAiAhQgKgIgNgFQgUgIgcAAIh2AAQhlABABBjIAAB4QAAAbAHAUQAGAPAJAKg");
	this.shape_7.setTransform(68.228,141.8446,0.7,0.7);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFF66").s().p("Ag7CgQgwAAgZgXIgEgFQgKgKgGgPQgHgTAAgcIAAh3QAAhkBkAAIB3AAQAcAAATAIQAOAEAKAIIACACIAEAFQAXAZAAAwIAAB3QAABkhkAAg");
	this.shape_8.setTransform(886.733,146.9796,0.7,0.7);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF99FF").s().p("AiHCFQgHgHgGgHQgSgYAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAGAIIAiAhQgKgIgNgFQgUgIgcAAIh2AAQhlABABBjIAAB4QAAAbAHAUQAGAPAJAKg");
	this.shape_9.setTransform(884.178,144.4946,0.7,0.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#7DDFE8").s().p("Ag7CgQgwAAgZgXIgFgFQgJgKgGgPQgHgUAAgbIAAh3QAAhkBkAAIB3AAQAbAAAUAHQANAGALAIIABABIAFAFQAXAZAAAwIAAB3QAABkhkAAg");
	this.shape_10.setTransform(901.7827,144.3296,0.7,0.7);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF99FF").s().p("AiHCFQgHgGgGgIQgSgYAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAHAIIAhAhQgKgIgNgFQgUgHgcAAIh3AAQhjAAgBBjIAAB3QABAcAHAUQAGAOAJALg");
	this.shape_11.setTransform(899.2278,141.8446,0.7,0.7);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#7DDFE8").s().p("AiQCRQg8g8AAhVQAAhUA8g8QA8g8BUAAQBVAAA8A8QA8A8AABUQAABVg8A8Qg8A8hVAAQhUAAg8g8g");
	this.shape_12.setTransform(775.9,139.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF99FF").s().p("AAjl/QD1G3kZFIQk3ltFbmSg");
	this.shape_13.setTransform(814.3315,117.1227,1,1,34.6998);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFF66").s().p("AiXl/QCEANBgBhQBxBxAACgQAACehxBxQhuBvicACQEZlIjzm3g");
	this.shape_14.setTransform(829.7514,127.7998,1,1,34.6998);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#ADFF50").s().p("ACrGBQifAAhxhxQhwhwAAigQAAifBwhxQBxhwCfAAQAWAAAVACQlcGSE2FtIgFAAg");
	this.shape_15.setTransform(799.7116,106.8474,1,1,34.6998);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFF66").s().p("Ag7CgQgwAAgZgXIgEgFQgKgKgGgPQgHgTAAgcIAAh3QAAhkBkAAIB3AAQAcAAATAIQAOAEAKAIIACACIAEAFQAXAZAAAwIAAB3QAABkhkAAg");
	this.shape_16.setTransform(649.933,149.5296,0.7,0.7);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF99FF").s().p("AiHCFQgHgHgGgHQgSgYAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAGAIIAiAhQgKgIgNgFQgUgIgcAAIh2AAQhlABABBjIAAB4QAAAbAHAUQAGAPAJAKg");
	this.shape_17.setTransform(647.378,147.0446,0.7,0.7);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FF99FF").s().p("Ag7CgQgwAAgZgXIgEgEQgKgLgGgOQgHgVAAgbIAAh3QAAhkBkAAIB3AAQAcAAATAIQAOAFAKAHIACADIAEAEQAXAYAAAxIAAB3QAABkhkAAg");
	this.shape_18.setTransform(630.8326,147.5296,0.7,0.7);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFF66").s().p("AiHCEQgHgFgGgHQgSgZAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAGAIIAiAhQgKgIgNgFQgUgIgcABIh2AAQhlgBABBlIAAB2QAAAcAHAUQAGAPAJAKg");
	this.shape_19.setTransform(628.2776,145.0446,0.7,0.7);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#7DDFE8").s().p("Ag7CgQgwAAgZgXIgFgFQgJgKgGgOQgHgVAAgbIAAh3QAAhkBkAAIB3AAQAbAAAUAIQANAFALAHIABACIAFAFQAXAYAAAxIAAB3QAABkhkAAg");
	this.shape_20.setTransform(611.8174,146.6296,0.7,0.7);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FF99FF").s().p("AiHCEQgHgFgGgHQgSgZAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAHAIIAhAhQgKgIgNgFQgUgIgcAAIh3AAQhjAAgBBlIAAB3QABAbAHAUQAGAPAJAKg");
	this.shape_21.setTransform(609.2624,144.1446,0.7,0.7);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#7DDFE8").s().p("Ag7CgQgwAAgZgXIgFgFQgJgKgGgPQgHgUAAgbIAAh3QAAhkBkAAIB3AAQAbAAAUAHQANAGALAIIABABIAFAFQAXAZAAAwIAAB3QAABkhkAAg");
	this.shape_22.setTransform(668.7327,144.3296,0.7,0.7);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FF99FF").s().p("AiHCFQgHgGgGgIQgSgYAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAHAIIAhAhQgKgIgNgFQgUgHgcAAIh3AAQhjAAgBBjIAAB3QABAcAHAUQAGAOAJALg");
	this.shape_23.setTransform(666.1778,141.8446,0.7,0.7);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFF66").s().p("Ag7CgQgwAAgZgXIgEgFQgKgKgGgPQgHgTAAgcIAAh3QAAhkBkAAIB3AAQAcAAATAIQAOAEAKAIIACACIAEAFQAXAZAAAwIAAB3QAABkhkAAg");
	this.shape_24.setTransform(637.133,128.9296,0.7,0.7);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FF99FF").s().p("AiHCFQgHgHgGgHQgSgYAAgrIAAh3QAAhkBkAAIB3AAQApAAAZARQAIAGAGAIIAiAhQgKgIgNgFQgUgIgcAAIh2AAQhlABABBjIAAB4QAAAbAHAUQAGAPAJAKg");
	this.shape_25.setTransform(634.578,126.4446,0.7,0.7);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFF66").s().p("AhDAEICHg/IAAB3g");
	this.shape_26.setTransform(511.35,84.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFF66").s().p("AkNBLIhQiVIK7AAIhkCVg");
	this.shape_27.setTransform(514.15,151.1);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#ADFF50").s().p("Ah3DrIAAnVIDvHVg");
	this.shape_28.setTransform(530.15,117.075);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FF99FF").s().p("Ah3DrIDvnVIAAHVg");
	this.shape_29.setTransform(502.15,117.0625);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#7DDFE8").s().p("AjRBdQgnAAgbgbQgagbAAgnQAAglAagcQAbgbAnABIGjAAQAmgBAbAbQAbAcAAAlQAAAngbAbQgbAbgmAAg");
	this.shape_30.setTransform(287.85,151.35);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFF66").s().p("AiSBaQgmAAgagaQgagaAAgmQAAglAagaQAagaAmAAIElAAQAmAAAaAaQAaAaAAAlQAAAmgaAaQgaAagmAAg");
	this.shape_31.setTransform(287.85,133.4);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#ADFF50").s().p("AhPBYQgkAAgagaQgagaABgkIAAAAQgBgjAagaQAagaAkAAICfAAQAkAAAZAaQAbAaAAAjIAAAAQAAAkgbAaQgZAagkAAg");
	this.shape_32.setTransform(287.85,115.525);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FF99FF").s().p("AgdBLQgfAAgWgWQgWgWAAgfQAAgeAWgWQAWgWAfAAIA7AAQAfAAAWAWQAWAWAAAeQAAAfgWAWQgWAWgfAAg");
	this.shape_33.setTransform(287.85,99.1);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FF99FF").s().p("AjaDbQhbhaAAiBQAAh/BbhcQBahaCAAAQCAAABbBaQBbBcAAB/QAACBhbBaQhbBbiAAAQiAAAhahbg");
	this.shape_34.setTransform(152.0346,140.5846,0.7,0.7);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#ADFF50").s().p("AjaDbQhbhaAAiBQAAh/BbhcQBahaCAAAQCAAABbBaQBbBcAAB/QAACBhbBaQhbBbiAAAQiAAAhahbg");
	this.shape_35.setTransform(126.05,125.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer_8
	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("rgba(51,51,51,0.498)").s().p("Eg1DAFfIgIgIQguAPg0AAQiBAAhbhbQhahaAAiBQAAhVAphGIA6AAQARgbAYgYQBbhaCBAAQCAAABbBaQAdAeAUAhIgrAAQAVAmAIArQA+AMAvAuQBABAAABaQAABahAA/Qg/BAhaAAQhaAAhAhAgAafGQQgiAAgSgRIgDgDIgKgKQgQAKgaAAIhUAAQgiAAgSgRIgDgDIgDgDQgRAOggAAIhUAAQghAAgSgRIgDgDIgYgZIgJgJQgNgRAAgeIAAhUQAAhGBGAAIBUAAQAdAAARAMQAGAEAEAGIACABQAQgNAegBQgFgNAAgTIAAhUQAAhFBGAAIBUAAQAdAAARAMQAGAEAEAGIAYAXIABABIADADQARARAAAiIAABUQAAALgCAKIAdAAQAUAAAPAGQAGg6A/AAIBUAAQAdAAARAMQAGAEAEAGIAYAXIABABIADADQARASAAAiIAABUQAABGhGAAIhUAAQgUAAgPgGQgGA6g/AAgEggtAGOQgnAAgbgbQgbgbAAgmQAAgnAbgbQAbgbAnAAIAmAAQgWgGgSgRQgagaAAgmQAAglAagbQAbgaAlAAIEnAAQAmAAAaAaQAaAbAAAlQAAAmgaAaQgSARgWAGIAnAAQAmAAAbAbQAbAbAAAnQAAAmgbAbQgbAbgmAAgEhCqAGLQghAAgSgQIgDgDIgYgZIgJgJQgNgRAAgeIAAhUQAAhGBGAAIBUAAQAJAAAJABQAJgxA7AAIBUAAQAcAAARAMQAGAEAFAGIAXAXIACABIADADQAQASAAAiIAABUQAABGhGAAIhUAAIgSgBQgJAwg7AAgEAsjAFMQg8g8AAhVQAAhVA8g8QA6g5BRgCQgDguAHgsIA1AAQAPhKAvhDQBaiDCdgdQCdgcCDBbQASAMAQAOQBlBXAZCGIAAADIgwAAQAWCUhWB8QhbCEidAcQiRAah7hLQgOAXgVAVQg8A8hVAAQhVAAg8g8gABtF6IhQiWIK8AAIhkCWgEA/fAF2QgiAAgSgQIgDgDIgYgZQgFgEgEgFQgNgRAAgeIAAhUQAAhGBGAAIBUAAIAHAAQARgbArAAIBUAAQAcAAARAMQAGAEAFAGIAXAXIACABIADADQAQASAAAiIAABUQAABGhGAAIhUAAIgGAAQgRAagrAAgAGjDGIAAklIgoAAIAAElIjwAAICckxIA4AAIBOiYIAACYIAoAAIAAiYIBUCkIgsAAICWElgA+rAjQgkAAgagaQgagYAAgkIAAgBQAAgfAUgYIA/AAQAXgUAgAAICgAAQAkAAAZAaIAGAGIgpAAQALAUAAAXIAAABQAAAkgaAYQgZAagkAAgA9HiAQgfAAgWgWQgWgWAAgfQAAgfAWgWQAWgWAfAAIA8AAQAfAAAWAWQAWAWAAAfQAAAfgWAWQgWAWgfAAgAFNlYICIhAIAAB4g");
	this.shape_36.setTransform(482.525,118.2692);

	this.timeline.addTween(cjs.Tween.get(this.shape_36).wait(1));

	// Layer_7
	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f().s("#BD7D5F").ss(3,1,1).p("EAldgZAIBykREA0TAdSIFGsMAAozuICQlXEgiagZAIBykREg5XAFTID9pcA3ckEIDeoSAjtQ4IErrMAaIsfIC7m+");
	this.shape_37.setTransform(468.55,338.625);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#946848").ss(3,1,1).p("EBJmAAAMiTLAAA");
	this.shape_38.setTransform(471.05,527.95);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f().s("#BD7D5F").ss(3,1,1).p("EhJlAXDMCTLAAAEhJlgNQMCTLAAAEhJlgGSMCTLAAAEhJlAL3MCTLAAAEhJlACFMCTLAAAEhJlgS4MCTLAAAEhJlgXCMCTLAAA");
	this.shape_39.setTransform(471.05,299.425);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#E1BDA2").s().p("EhJlAFmIAArLMCTLAAAIAALLg");
	this.shape_40.setTransform(471.05,411.1);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#CEA587").s().p("EhJlAGVIAAspMCTLAAAIAAMpg");
	this.shape_41.setTransform(471.05,487.425);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#E1B18D").s().p("EhJlAC0IAAlnMCTLAAAIAAFng");
	this.shape_42.setTransform(471.05,196.525);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#E1B391").s().p("EhJlAEMIAAoXMCTLAAAIAAIXg");
	this.shape_43.setTransform(471.05,285.95);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#CEAF99").s().p("EhJlAE5IAApxMCTLAAAIAAJxg");
	this.shape_44.setTransform(471.05,344.025);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#CEA486").s().p("EhJlADfIAAm9MCTLAAAIAAG9g");
	this.shape_45.setTransform(471.05,236.85);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#CEA78B").s().p("EhJlACFIAAkJMCTLAAAIAAEJg");
	this.shape_46.setTransform(471.05,165.225);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.lf(["#F3F3F3","#F8F8F8","#FFFFFF"],[0,0.757,0.839],0,21.3,0,-21.2).s().p("EhJlADVIAAmpMCTLAAAIAAGpg");
	this.shape_47.setTransform(471.05,130.025);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_48.setTransform(856.25,75.5);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_49.setTransform(751.85,75.5);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_50.setTransform(647.45,75.5);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_51.setTransform(543.05,75.5);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_52.setTransform(438.65,75.5);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_53.setTransform(334.25,75.5);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_54.setTransform(229.85,75.5);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_55.setTransform(125.45,75.5);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#A0E9F0").s().p("AizLzIAA3lIFnAAIAAXlg");
	this.shape_56.setTransform(21.05,75.5);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#7DDFE8").s().p("EhJlALzIAA3lMCTLAAAIAAXlg");
	this.shape_57.setTransform(471,74.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(-1.4,-2,945,531.5), null);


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


(lib.palm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CDCDCD").s().p("AhDDtQgKgKgEgUQAAgBAAAAQAAgBAAgBQAAAAAAgBQAAAAgBAAIAGgfQAHgdgMgpQgEBdgNAIIgDADIgFADQgMAGgKgDIgGgCQgFgCgGgEQgHgFgHgLQgJgMgFgsQgFguAei1QAfi3BnAqQAeAQAZATQAKAGAHAHQBJA8AZBcQAjCBggAKQgfAKgWgqIgCgDQgKgTgEgVIACAlQABAfgBAoQAAAXgDAPQgHAggSAHIgBABQgdAKgOgLQgEgDgEgHQgGgIgDgNIACg5QACg0gDAMQgCAMgFBCQgHBDgRAJQgKAGgKAAQgLAAgJgIg");
	this.shape.setTransform(11.95,26.85,1,1,0,0,0,-5.5,2.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.palm, new cjs.Rectangle(0,0,34.9,49), null);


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


(lib.nose = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E87373").s().p("AhPhPQBpAEAlBBQAlA/gtAbQgLh1h7gqg");
	this.shape.setTransform(18.6547,46.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9294").s().p("AgWBGQgWgVgKgiQgJgiAKgdQAJgdAXgGQAVgGAXAUQAXAVAJAjQAJAhgKAdQgJAdgWAGIgLABQgQAAgSgPg");
	this.shape_1.setTransform(45.5875,36.5987);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF7F7F").s().p("AhGEoQhggegKgTQgKgUg7g+Qg8g/CniRQAWg5AehtQAzi6A/CYQA/CYAaALQCEA4AMCLQALB5hRAyQgvAahMAAQg8AAhOgQg");
	this.shape_2.setTransform(29.9199,31.7671);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.nose, new cjs.Rectangle(3.7,0.6,52.5,62.4), null);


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


(lib.mouth = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AiwgMQgGgDgCgGQgBgGADgFQADgGAGgBQAGgCAFADQCPBPC5gvQAGgCAGADQAFADACAFQABAGgDAGQgDAFgGACQhLAThEAAQhwAAhfg1g");
	this.shape.setTransform(44.0748,22.2396);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4C0C0F").s().p("AiDAvQgsgSgOg3QAEhaCHBLQA1AYC7gOQgBARgFAOQgKAegHACQg7AshUAAQhEAAhXgdg");
	this.shape_1.setTransform(44.2625,22.7046);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#92181E").s().p("AArEEQhkgRg4hTQg4hTgkh+QgJgjgBgSQgKgOgKgTQgSgjgCgiQgBgXAIgPQAFgJAIgFQAJgGAKAAQALABAMAJIAUAUQAYAZAiANQAiANAigDQAKAAAUgEIAcgEQAOABAIADQAGADAKAJQATAPAZgEQALgCAUgKQAUgKALgCQARgDAUAHQAhAKARAXQAKANADAPQADAQgFAOQgFAQgOALQgNALgSAFIgDABQANAaASA2QAsCMhBA1QgzAohIAAQgVAAgXgDg");
	this.shape_2.setTransform(39.3358,26.8497);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mouth, new cjs.Rectangle(13.8,0.6,51.2,52.6), null);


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


(lib.lowerLeg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B0BEC5").s().p("AiCgNQCQAbB1gjIgFADQg6AohDAAQg9AAhGgjg");
	this.shape.setTransform(20.5222,23.2119,1.2,1.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A5A5A5").s().p("Ah3CQQgygfAAgrQAAgmAmgcIAGgEQgsgdAAgoQAAgrAygfQAygfBFAAQBGAAAzAfQAxAfAAArQAAAmgmAdQh1AiiQgbQCQBJBwhOQArAdAAApQAAArgxAfQgzAfhGAAQhFAAgygfg");
	this.shape_1.setTransform(20.4022,20.9895,1.2,1.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#777777").s().p("AgZA9IgIAAIgahaQApABAogBIAZBZIg/ABIgJAAgAizAyIgKhaQAeAEAfADIAPBbQglgDgdgFgABhggIA9gGIASBSQgZAHghAEgAkOAGIAAAAQghg0AJgOIAzALIAFBRQgXgLgJgPgADhgvIBIgNQgFARgHADQAAAHgPASQgLALgRAQg");
	this.shape_2.setTransform(30.8058,62.5135);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A5A5A5").s().p("AhwA1IgPhcQAiADAjACIAaBaQgsgBgkgCgAAXgiQAlgBAmgDIAVBXQggAEgnACgAjtAbIgFhSIA2AJIAKBaQgkgHgXgKgACfgsIBDgJIARA7IgGAGQgTARgpAKg");
	this.shape_3.setTransform(30.7,63.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B0BEC5").s().p("Ag8CEQgjgBgigDQgfgDgegEIg2gJIgzgLQgDgLgCgRQgCgMAAgNIAxisIEMgIIATAOQAYARB+A/QB+A9gIAvQgDATgDAMIhIANIhDAJIg9AGQgmACglABIggABIgxgBg");
	this.shape_4.setTransform(30.9212,46.3192);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.lowerLeg, new cjs.Rectangle(0,0,61.2,68.7), null);


(lib.lower_leg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C95000").s().p("AgRAgQgHgHAAgKIAAgdQAAgKAHgIQAIgHAJAAQAKAAAIAHQAHAIAAAKIAAAdQAAAKgHAHQgIAIgKAAQgJAAgIgIg");
	this.shape.setTransform(10.25,44.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgGCEQgDgDAAgEIAAj5QAAgEADgDQADgDADAAQAEAAADADQADADAAAEIAAD5QAAAEgDADQgDADgEAAQgDAAgDgDg");
	this.shape_1.setTransform(10.4,58);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6600").s().p("AhMCFIgQjoQBgiIBZCSQgDAOACgHIgUCpQhKBOgnAAQgZAAgKggg");
	this.shape_2.setTransform(10.4875,59.916);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F5BA6E").s().p("AhDFAIAPpWQA0hSBEBSIgyJWg");
	this.shape_3.setTransform(19.85,39.85,1,1,0,0,0,8,2.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.lower_leg, new cjs.Rectangle(1.3,5,18.5,71.5), null);


(lib.legSide = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF797C").s().p("AhAB0QgDgCAAgCQAAgDADgCQADgBAEAAQAEAAADABQADACAAADQAAACgDACQgDACgEAAQgEAAgDgCgAACByQgCgDAAgEQAAgDACgDQADgCAEAAQAEAAADACQADADAAADQAAAEgDADQgDACgEAAQgEAAgDgCgAh/ByQgDgDAAgEQAAgDADgDQADgCADAAQAEAAACACQADADAAADQAAAEgDADQgCACgEAAQgDAAgDgCgAjJBhQgDgCAAgEQAAgDADgCQAEgCAFgBQAFABADACQADACAAADQAAAEgDACQgDADgFgBQgFABgEgDgABVBZQgCgCAAgDQAAgDACgCQADgCAEAAQADAAADACQADACAAADQAAADgDACQgDACgDAAQgEAAgDgCgACRA6QgCgDAAgDQAAgCACgDQACgCADAAQADAAACACQADADAAACQAAADgDADQgCACgDAAQgDAAgCgCgAj5A1QgCgCAAgEQAAgDACgCQACgDADAAQADAAACADQADACAAADQAAAEgDACQgCADgDAAQgDAAgCgDgAC5AWQgBgBAAAAQAAgBgBAAQAAgBAAAAQAAgBAAgBQAAAAAAgBQAAAAAAgBQABAAAAgBQAAgBABAAQACgCADAAQADAAACACQAAAAABABQAAABAAAAQAAABABAAQAAABAAAAQAAABAAABQgBAAAAABQAAAAAAABQgBAAAAABQgCACgDAAQgDAAgCgCgAkgAMQgCgCAAgDQAAgEACgDQACAAADgBQADABACAAQACADAAAEQAAADgCACQgCACgDABQgDgBgCgCgADfgTQgBgCAAgDQAAgDABgCQABgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAADQAAADgCACQAAAAgBABQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBgBAAgAD+hDQgBgBAAAAQgBgBAAAAQAAgBAAAAQAAgBAAgBQAAAAAAgBQAAAAAAgBQAAAAABgBQAAgBABAAQACgCAEAAQADAAACACQADACAAACQAAABAAABQgBAAAAABQAAAAgBABQAAAAgBABQgCACgDAAQgEAAgCgCgAEXhrQgBAAAAgBQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAgBAAAAQAAgBAAAAQAAgBABAAQAAgBABgBQACgCADAAQADAAACACQAAABABABQAAAAAAABQABAAAAABQAAAAAAABQAAABAAAAQAAABgBAAQAAABAAAAQgBABAAAAQgCACgDAAQgDAAgCgCg");
	this.shape.setTransform(33.975,25.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6666").s().p("AjRB7IgrgpQg1g6gIgfQAJgiBXASQDqAdCMizQB7ANAiA+QgMA7g+BOQhmB/iRAHIghABQh4AAgxgzg");
	this.shape_1.setTransform(31.55,17.3686);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EF5F5F").s().p("AgiCfQiTgIg4hDIgjgkQg3hUAJggQAIAgA2A5IAqApQA3A5CTgHQCRgHBmh+QA+hPAMg7QAFAJADALQAWBOhyByQhqBriFAAIgUgBg");
	this.shape_2.setTransform(32.0472,23.4794);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legSide, new cjs.Rectangle(0,0,64.1,39.5), null);


(lib.legRightBack = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9999").s().p("AhSAMQgJgJgJgbQCGAPAxgiQATAYgBATQABALgRAMQgZAWg5AAQg7gBgaggg");
	this.shape.setTransform(10.3,54.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A5CCFF").s().p("AiUEDQgMlaBXh0QAug8BjAAQAnAAAQAJQAXAOAAAlQAABIhPBZQhPBXAAARQAAAtAQArQAWA5AGAhQgiAYhJAAQgiAAgrgFg");
	this.shape_1.setTransform(15.0273,26.401);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legRightBack, new cjs.Rectangle(0,0,30.1,59.3), null);


(lib.legRight = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#AA5500").s().p("AhbBaIAAizIC3Czg");
	this.shape.setTransform(13.6904,13.4029,1.4875,1.4873);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D36900").s().p("AiLAyIAAhjIC3AAIBgBeIAAAFg");
	this.shape_1.setTransform(20.8307,34.2252,1.4875,1.4873);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legRight, new cjs.Rectangle(0,0,41.7,41.6), null);


(lib.legMiddle = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF797C").s().p("AiKBAQgDgCAAgCQAAgDADgCQADgBAEAAQAEAAACABQADACAAADQAAACgDACQgCACgEAAQgEAAgDgCgAhQA3QAAAAgBgBQAAAAAAgBQgBAAAAgBQAAAAAAAAQAAgBAAAAQAAgBABAAQAAgBAAAAQABgBAAAAQAEgBAEgBQADABADABQABAAAAABQABAAAAABQABAAAAABQAAAAAAABQAAAAAAAAQAAABgBAAQAAABgBAAQAAABgBAAQgDACgDgBQgEABgEgCgAgXArQAAgBgBAAQAAgBAAAAQAAgBAAAAQgBgBAAgBQAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAAAQABgBAAAAQABAAAAgBQABAAAAAAQABAAABAAQAAAAABAAQAAAAABAAQAAABABAAQAAAAAAABQABAAAAAAQABABAAAAQAAABAAAAQABABAAAAQAAABgBABQAAAAAAABQAAAAgBABQAAAAgBABQAAAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAgBgBAAQAAAAgBAAgAAdAWQgDgCAAgDQAAgEADgDQADgDAEABQAEgBADADQADADAAAEQAAADgDACQgDAEgEAAQgEAAgDgEgABFgCQgCgCAAgDQAAgDACgCQACgCADAAQAEAAACACQACACAAADQAAADgCACQgCACgEAAQgDAAgCgCgABmgeQAAAAAAgBQAAAAgBgBQAAAAAAgBQAAAAAAgBQAAAAAAAAQAAgBAAAAQABgBAAAAQAAgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAQABAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAAABAAAAQABAAAAABQAAAAABABQAAAAAAABQAAAAAAAAQAAABAAAAQAAABAAAAQgBABAAAAQAAABgBAAQAAAAAAABQgBAAAAAAQgBAAAAAAQgBABAAAAQgBAAgBgBQAAAAgBAAQAAAAgBAAQAAgBgBAAgACDg3QAAgBgBAAQAAgBAAAAQAAgBAAAAQgBgBAAgBQAAAAABgBQAAAAAAgBQAAAAAAgBQABgBAAAAQAAAAABgBQABAAAAAAQABAAAAAAQABAAAAAAQABAAABAAQAAAAABAAQAAAAABAAQAAABABAAQAAAAAAABQABABAAAAQAAABAAAAQABABAAAAQAAABgBABQAAAAAAABQAAAAgBABQAAAAAAABQgBAAAAAAQgBABAAAAQgBAAAAAAQgBABgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBQgBAAAAAAg");
	this.shape.setTransform(30.2,34.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6666").s().p("AjCDJQgmgBgHgSIgBgFIABgHQAGgUAJgJIEzkuQAAACAagRQAfgTAZgEQA7gIANBKIABAGIACAbIAAAEQAAAcgDAcQgUCBioBCQh1AuhuAAIgQAAg");
	this.shape_1.setTransform(24.05,20.0929);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EF5F5F").s().p("AjFB7QgtgJAFgYQAGASAmABQB2ADB9gxQCohBAViCQgGA2gRA4QgaBViJArQhUAbhNAAQguAAgrgKg");
	this.shape_2.setTransform(23.9293,29.2899);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legMiddle, new cjs.Rectangle(0,0,48.1,42.6), null);


(lib.legLeftBack = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E28888").s().p("AhTANQgHgKgLgcQCGARAzgkQARAaABASQgBAMgQAMQgaAUg4AAQg8AAgagfg");
	this.shape.setTransform(10.3,54.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8DAFDB").s().p("AiUEDQgMlaBXh0QAug8BjAAQAnAAAQAJQAXAOAAAlQAABIhPBZQhPBXAAARQAAAtAQArQAWA5AGAhQgiAYhJAAQgiAAgrgFg");
	this.shape_1.setTransform(15.0273,26.401);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legLeftBack, new cjs.Rectangle(0,0,30.1,59.3), null);


(lib.legFrontRight = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9999").s().p("AgYAUQgfgNAHgZQAzAPAbgYQAUAbAAANQAAAGgBACIgCADIgNACQgKACgKAAQgSAAgUgIg");
	this.shape.setTransform(11.7235,60.4874,2,2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A5CCFF").s().p("AgiCLQABgZgLjsQAKgYAcADQAGAAALAHQARAKAAAQQgCDOADAIQAFAKAKAQQgQAOgaAAQgQAAgUgFg");
	this.shape_1.setTransform(8.9,28.8899,2,2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legFrontRight, new cjs.Rectangle(0,0,21.8,66.1), null);


(lib.legFrontLeft = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E28888").s().p("AgxAoQg+gaAOg0QBnAeA3gvQAoA3AAAaQAAAMgDAEIgDAFIgaAEQgVAFgVAAQglAAgngQg");
	this.shape.setTransform(11.7211,60.5013);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8DAFDB").s().p("AhFEVQABgygUnZQATgwA4AHQAMAAAXAOQAiAUAAAfQgEGdAHAQQAIAUAWAhQgiAdgzAAQggAAgpgMg");
	this.shape_1.setTransform(8.9,28.8899);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legFrontLeft, new cjs.Rectangle(0,0,21.8,66.1), null);


(lib.legFront = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDFE7").s().p("Ah+F9QgghYhajkQhmkACGhnQCHhnB+AUQB+AUBPCLQBPCMhDDyQgnCPgdBKg");
	this.shape.setTransform(29.3128,38.1055);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#978489").s().p("AiZA5IgHhxIABAAIFAAAIAAAAIgPBxg");
	this.shape_1.setTransform(32.675,81.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legFront, new cjs.Rectangle(0,0,58.6,87.7), null);


(lib.legBack = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5C5053").s().p("AiZA5IgHhxIABAAIFAAAIAAAAIgPBxg");
	this.shape.setTransform(32.675,81.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D9CCCF").s().p("Ah+F9QgghYhajkQhmkACGhnQCHhnB+AUQB+AUBPCLQBPCMhDDyQgnCPgdBKg");
	this.shape_1.setTransform(29.3128,38.1055);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legBack, new cjs.Rectangle(0,0,58.6,87.7), null);


(lib.jaw = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DBDBDB").s().p("AEmCLQgdgcgBgOQgCgOAXgpQAWgoAhgfQAgggAoA+QAoBAAEAnQAEAngeALQgcAMgnAAIgDAAQgmAAgcgbgAI+CBQgdgcgBgOQgCgOAXgpQAWgnAhggQAgggAoA/QAoA/AEAnQAEAngeALQgcAMgnAAIgDAAQgmAAgcgbgAAeB3QgdgcgBgOQgBgOAWgpQAWgnAgggQAhggAoA/QAnA/AEAnQAEAngdALQgdAMgnAAIgDAAQglAAgcgbgAjbBZQgdgcgCgOQgBgOAXgoQAWgoAgggQAhggAoA/QAnA/AEAnQAEAngdALQgdAMgnAAIgDAAQglAAgcgbgAnQBFQgdgcgCgOQgBgOAXgoQAWgoAgggQAhggAoA/QAnBAAEAmQAEAngdALQgdAMgnAAIgDAAQglAAgcgbgArAAOQgdgbgCgOQgBgOAXgpQAWgoAgggQAhggAoA/QAnBAAEAnQAEAmgdALQgdAMgnAAIgDAAQglAAgcgbg");
	this.shape.setTransform(129.4443,37.7906);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B2B2B2").s().p("AJuCKQgbgagBgNQgCgNAVgmQAVglAegcQAdgeAlA6QAlA6ADAlQAEAjgbALQgaAKgkABIgCAAQgjAAgagZgArmBiQgbgagBgNQgBgNAVgmQAUgkAegdQAegeAlA7QAkA5AEAlQADAjgbALQgaAKgkABIgBAAQgkAAgagZgAojBEQgbgagBgNQgBgNAVglQAUglAegdQAegeAlA7QAkA6AEAkQADAjgbALQgaAKgkABIgBAAQgkAAgagZgAGSA1QgbgagBgNQgCgNAVglQAVglAegdQAdgeAlA7QAlA6ADAkQAEAjgbALQgaAKgkABIgCAAQgjAAgagZgAkpANQgbgZgBgNQgBgNAVgmQAUglAegdQAegeAlA7QAkA6AEAlQADAigbALQgaAKgkABIgBAAQgkAAgagZgACsAIQgbgZgBgNQgCgNAVgmQAVglAegdQAdgeAlA7QAlA6ADAlQAEAigbALQgaAKgkABIgCAAQgjAAgagZgAg+ADQgbgZgBgNQgBgNAVgmQAUglAegdQAdgeAlA7QAkA6AEAlQADAigbALQgaAKgkABIAAAAQgkAAgagZg");
	this.shape_1.setTransform(129.2151,16.306);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#43BD4C").s().p("AA/F9QiDgKhKhGQhLhHg1i0Qg0izBBiFQBAiFCoAQQA7AGAwARQgpgDBOCtQBmDiBJCSQgNAxgYAsQg6Bnh0AAIgUgBg");
	this.shape_2.setTransform(29.4271,39.1461);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC0000").s().p("ACsB8QlRgljfgiQivgbkxgaQJTiQE1ACQE3ACDWBEQDWBEAnAmQAmAmARAXQguAThQAMQhzARiLAAQiRAAisgTg");
	this.shape_3.setTransform(122.625,35.4053);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF1228").s().p("AEFDZIpghbQjUggmfg9IgPgCIgNgCIAAgHIgCgwQMPjnFoAOQFpAOC3A+QC2A+BJBIIAJAJQAMATAJAQQAdApAHAiIABAIIgGAqQgYA3hxAcQhpAaiSAAQiZAAjFgcgAs8gDQExAbCvAbQDfAiFRAlQFRAkDqgjQBQgMAugSQgRgXgmgnQgngmjWhEQjWhEk3gCIgIAAQk1AApLCOg");
	this.shape_4.setTransform(118.625,35.6924);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#43BD4C").s().p("ADmEDQlcgsjggiQjcghmngmIgRmCIAEAEIAAAHIANACIAPACQGgA9DUAgIJgBbQGBA4DYg2QBxgcAXg3Qg0FWi0A6QhwAjikAAQh3AAiSgSg");
	this.shape_5.setTransform(118.175,65.1969);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.jaw, new cjs.Rectangle(0,0,219.1,93), null);


(lib.horse = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#878787").s().p("AAuCdIAdgnQgBAFALAFIgeAeIgJgBgAgfBoIAmgmQAAgHAFAIQAFAHgCADIgnApQABgGgIgIgAhKAHIAqgUQAEAMAEgBIgvAcQABgEgEgPgAhQhGIAegPQACANAEAAIgoAVQAEgFAAgOgAhOiOIACgPIAQAAQABAQAFAAIgYAIg");
	this.shape.setTransform(125.593,88.5474,0.7198,0.7198);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DBDBDB").s().p("AAKCzQiEhNA4koQAHEsCOA7IgeAeQgTgDgYgNg");
	this.shape_1.setTransform(125.8,85.7,0.72,0.72,0,0,0,0,-0.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6633").s().p("Ag0A1QgWgWAAgfQAAgeAWgWQAWgWAeAAQAfAAAWAWQAWAWAAAeQAAAfgWAWQgWAWgfAAQgeAAgWgWg");
	this.shape_2.setTransform(119.9,70.35,0.72,0.72,0,0,0,-0.1,-0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAnAMQADgMAEgKIADgFQAEABADAEQAFAFAAAFQAAAGgFAFQgDAFgGAAQgEAAgEgEgAg8AMQACgMAFgKIADgFQAEABADAEQAFAFAAAFQAAAGgFAFQgDAFgGAAQgEAAgEgEg");
	this.shape_3.setTransform(128.692,56.9981,0.7198,0.7198);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AAeAtQgJgTABgaQgBgKACgKQAEADAEAAQAGAAADgFQAEgFAAgGQAAgGgEgFQgDgEgEgBQAHgNAKAAQAMAAAIASQAIATAAAZQAAAagIATQgIASgMAAQgMAAgIgSgAhFAtQgIgTAAgaQAAgKABgKQAEADAEAAQAGAAADgFQAEgFAAgGQAAgGgEgFQgDgEgEgBQAHgNAKAAQAMAAAIASQAIATAAAZQAAAagIATQgIASgMAAQgMAAgIgSg");
	this.shape_4.setTransform(129.8797,59.4275,0.7198,0.7198);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgSAVQgEgFgBgGIADAAQALAAAHgJQAGgIAAgMIgBgKQAIABAGAHQAHAJAAAMQAAAMgHAJQgHAJgKAAQgKAAgIgJg");
	this.shape_5.setTransform(152.0701,86.8828,0.7198,0.7198,0,0,180);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgSAVQgEgFgBgGIADAAQALAAAHgJQAGgIAAgMIgBgKQAIABAGAHQAHAJAAAMQAAAMgHAJQgHAJgKAAQgKAAgIgJg");
	this.shape_6.setTransform(138.3701,88.9328,0.7198,0.7198,0,0,180);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#AF6923").s().p("Ag0BRQgIgOADgMQAUgqAXgqQAvhVATAAQASAAgbByQgOA5gRA6QgxgGgPgcg");
	this.shape_7.setTransform(136.6,62.3,0.72,0.72,0,0,0,18.6,28.4);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#003366").s().p("AiRggQAqhdBIAEIBKgGQBQACArBRQAPAbgXBLQi5hAiQCGQALiAAPggg");
	this.shape_8.setTransform(124.7283,48.2011,0.72,0.72);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF9933").s().p("AjyBfQAFgSAJgUQAphdBlg5QBkg5BmANQA+AIApAgQAgAxgLA3QgVBvjZAUQgdACgcAAQh0AAhHgtg");
	this.shape_9.setTransform(140.2241,87.7202,0.72,0.72);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#AF6923").s().p("AjREqQhVhzgMicQgMicAyhvQAyhvBgABQBhABAoCoQApCoCUBSQBJApAgAvQgogfg/gIQhlgNhmA5QhkA5gpBeQgIATgFATQgigWgYgfg");
	this.shape_10.setTransform(133.6868,69.3175,0.72,0.72);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#AF6923").s().p("AAkCUQgqgKgvhgQgwhegNhAQgNg/AnA4QAoA4ArALQApAJAkAlQAkAkAIArQAJArgXAWQgRARgaAAQgKAAgNgDg");
	this.shape_11.setTransform(121.85,91.1,0.72,0.72,0,0,0,-0.1,-0.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#9E5E1F").s().p("AkxDyIIPqCIBUA4Ik2LpQjagLhTiUg");
	this.shape_12.setTransform(102.5048,91.6066,0.7198,0.7198);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#993300").s().p("ApKMOIEOmFIAAgBINMzCQAmgPAVA4IkOGGIAAAAItMTCQgQAHgMAAQggAAABgwg");
	this.shape_13.setTransform(57.1982,162.1568);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#003366").s().p("Ai9G8QiZgshXiwQggiEACg6QDih1CMjTQCLjSC6AMQC5AMAYBAQAYA/gFASIpXM9QgogygKAAg");
	this.shape_14.setTransform(97.9992,71.5804,0.72,0.72);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#9E5E1F").s().p("Ag0BRQgIgNADgNQAUgqAXgqQAvhVATAAQASAAgbByQgOA6gRA5QgxgGgPgcg");
	this.shape_15.setTransform(129.894,42.9495,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.horse, new cjs.Rectangle(-1.5,33.6,159.2,211.6), null);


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
	this.shape.graphics.f("#FFFF00").s().p("AlCCkIBRghIAAABIAIgEIG8i0IgCgCIBcglIAVA1IptD/gAjpgBIgbhLQCWhnC9glIAiBJIgJADIgEABIgGACQicAwikBUIgHAFg");
	this.shape.setTransform(32.25,21.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFBB3B").s().p("AjNCPIgphqIAxgbIAAACIAGgFQCkhUCcgwIAHgCIADgBIACAAIA2gPIAyBlIABADIm7CzIgIAEg");
	this.shape_1.setTransform(28.7,20.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hat, new cjs.Rectangle(0,0,64.5,43.4), null);


(lib.guitar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007A48").s().p("AhjBYIDYiAIgHAOIjOB6gAhvBFIDriNIAAALIgTAMIAAgCIjVB/gAh7AxIDwiPIAFAHIgdARIAAgBIjVB+g");
	this.shape.setTransform(54.6892,60.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#064E2B").s().p("Al+DyIIrlKIAAABIDWh/IADAHIsEHLIAAgBIgHAEIAHgNgAl2DSIIXk+IAAABIDWh/IADAHIrxHAIABgLgAl9C7IISk7IAAABIDWh/IADAHIrnG6IgEgIg");
	this.shape_1.setTransform(104.675,31.8375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#007A48").s().p("Ag0AzQgVgVAAgeQAAgdAVgVQAXgVAdAAQAfAAAVAVQAWAVAAAdQAAAegWAVQgVAVgfAAQgdAAgXgVg");
	this.shape_2.setTransform(37.5,70);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#064E2B").s().p("AjfExQhIg2gthNQgmhAgKg6QADgRAGgRQAZhEAzgeQAtgaCLgQQCKgPANgIQAYgOA8hNQA7hNAogYQARgKAPgFQgvA0AbA6IAGANQAOAXAIADIABABQAzAkg+BKIAEgCIgCABQgbATAcAxIAGAJQAaAhAvgWIAjgRQARgGAIANQAGALgSAXQgTAZgbAQQgWAMgcAJIgZAGQgtAJgkAVQglAWg6BSQg6BSg0AfQgiATgkAAQg5AAhAgwg");
	this.shape_3.setTransform(39.2235,69.2966);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#007A48").s().p("AsDEDQAahFAygeQAtgbCLgPQCLgPAOgIQAYgOA7hNQA7hMApgYQAygeAgAJQAQAEAHAMQAEAGgWARIgvAlIgIAJQgPAGgRAKQgpAXg7BNQg7BNgYAOQgOAIiLAPQiLAPgtAbQgyAegaBFQgGAQgCARQgLg8ATg1gAiGB1QAJAEATgLIA9gnQA3gkA9ghQCVhQEIifQAigUAFgbQADgcACgCQAJgFAQgBQgBAAgFgIIgCgFIgBgBQAAgBAGgDQAggTATANQADAGgBADIgEACIgBADIANgDIgIgLIAAgCQABgDAFgDQAVgMAQABQALABACAEQADAFgBAFIgDAFIANgDIgHgJIACgEIAEgFIALgEIADAAQADABADAFQAEAFgCAEIgEADIAOgDIgIgGQgCgIAHgEQAUgBABACQAEAGgDAEIgHAFQA1gNANAiQAOAggnAXQgGAEgSgEQgSgDgJAGQheBMgPAPQgIgGgIgDQgQgHgLANIptF1QgHAGgfASIgDACIgBAAIgMAHIgOAHIgHACIADgCIgEACQA+hJgzglg");
	this.shape_4.setTransform(78.3634,37.2333);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.guitar, new cjs.Rectangle(0,0,156.8,104.7), null);


(lib.foot = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E65C8A").s().p("AgzARQgWgHAAgKQAAgLAWgIIAOgEIAAAKQAbAPArgPIAAgLQAKACAJADQAVAIAAALQAAAKgVAHQgVAIgfAAQgeAAgVgIg");
	this.shape.setTransform(15.7,26.7375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6699").s().p("AgjB7IAAgKIAAjzIBHAAIAADyIAAALQgWAIgRAAQgSAAgOgIg");
	this.shape_1.setTransform(15.425,13.0637);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF8DB1").s().p("AjAgYQgugBgkACQgPgFgJgGIATgFQAYgEAcgBIBCAFIAIABQE4AYANAAIAcgBQAVgBAagFQAZgFATAPQAFAFADAFIgBABQgLAZgdgDQgMgCgGADQgJACACAJQADALgPAAQjZhCjEgDg");
	this.shape_2.setTransform(31.4125,30.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6699").s().p("AB8AvQgXgCgFgFQgFgFgTAGQgTAFghgJQgggKgZgKIhMgfQgdgLhEgLQgWgEgPgFQAkgCAuABQDEAEDZBBIgLgBQgbgFgDALQgDALgegFQgegGABAKQABAJgRAAIgFAAg");
	this.shape_3.setTransform(28.6875,32.4204);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E65C8A").s().p("ABmBDQgXgCgEgFQgFgFgTAGQgTAFgggJQgigKgZgKIhLggQgegKhEgLQgygIgTgSQgGgFAAgFQgBgIAQgGQAJAGAOAFQAQAFAVAEQBEALAeALIBLAfQAZAKAiAKQAgAJATgFQATgGAFAFQAEAFAXACQAXABgBgKQgCgKAeAGQAeAFADgLQADgLAbAFIAMABQAOAAgCgLQgCgIAJgCQAGgCAMABQAdADALgZIABgCQAHANgIATQgLAYgdgDQgcgDADAPQADAPgbgFQgbgFgDALQgDALgegFQgegGACAKQAAAJgQAAIgGAAg");
	this.shape_4.setTransform(30.8411,33.4473);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.foot, new cjs.Rectangle(0.1,0,61.6,40.1), null);


(lib.face = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjNAaQgIgIAAgLQAAgLAIgJQAIgHALgBQAMABAIAHQAJAJgBALQABALgJAIQgIAIgMAAQgLAAgIgIgACyAGQgHgGABgJQgBgKAHgHQAGgHAIAAQAKAAAGAHQAGAHAAAKQAAAJgGAGQgGAHgKAAQgIAAgGgHg");
	this.shape.setTransform(7.3629,2.03,0.2831,0.2831);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AiUCRIAAgoQCSBhDLhhIAAAoQhTA9hXAAQhXAAhcg9gAjxgpQgbgbAAgnQAAgmAbgbQAbgbAnAAQAmAAAbAbQAbAbAAAmQAAAngbAbQgbAbgmAAQgnAAgbgbgAjXiTQgHAIAAAMQAAALAHAIQAIAIAMAAQAMAAAIgIQAIgIAAgLQAAgMgIgIQgIgIgMAAQgMAAgIAIgACUhHQgVgXAAghQAAggAVgXQAUgXAeAAQAdAAAVAXQAVAXAAAgQAAAhgVAXQgVAXgdAAQgeAAgUgXgACoihQgGAHAAAKQAAAKAGAGQAGAHAJAAQAJAAAGgHQAHgGgBgKQABgKgHgHQgGgHgJAAQgJAAgGAHg");
	this.shape_1.setTransform(7.6319,5.8478,0.2831,0.2831);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.face, new cjs.Rectangle(0,0,15.3,11.7), null);


(lib.eyebrow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#050200").s().p("AiVB3QgDgPANg6QAMg5A/g9QBAg9BJAOQBKAOADAPQADAPgxABQgyAAg/AvQhBAugkA6QgdAtgHAAQgBAAAAAAQgBAAAAAAQAAgBAAAAQgBgBAAgBg");
	this.shape.setTransform(15.0298,12.2126);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.eyebrow, new cjs.Rectangle(0,0,30.1,24.5), null);


(lib.eye = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D3854D").s().p("AiiBcQAAhNA1g1QA1g2BJAAQBLAAA0A2QAKAKAJALQi0AAiRBuIAAgBg");
	this.shape.setTransform(16.2625,9.3125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DDDDDD").s().p("AgGAkQgPgQAAgXQAAgYAPgRIAHgHIAFAHQARAbAAAmQAAAQgEAPQgOgEgLgMg");
	this.shape_1.setTransform(25.25,11.6875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#050200").s().p("AgoBBQgQgbgBgmQABglAQgbQARgbAXAAQASAAANAOQAFAFAEAIQASAbgBAlQABARgEAQQgEARgKAPQgQAbgYAAQgXAAgRgbgAANhBQgOARAAAYQAAAYAOAQQAMALAOAEQAEgOAAgRQAAglgRgbIgFgHIgIAGg");
	this.shape_2.setTransform(23.25,13.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhtBdQg0g2AAhLQCChkCggJQAhAvAAA9QAABMg1A2QguAwg/AFQg+gFgvgwg");
	this.shape_3.setTransform(16.25,22.2875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DDDDDD").s().p("AhiCSQBAgFAtgwQA1g2AAhMQAAg9gigvIAigBQAjAvAAA+QAABMg1A2Qg0A2hKAAIgSgBg");
	this.shape_4.setTransform(26.125,22.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.eye, new cjs.Rectangle(0,0,36,37), null);


(lib.earFront = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CEB4BB").s().p("ABIjYQAUAGAOAJQAZARAAAUQAAAUgVApQhGCCgXAuQgeBfg4AfQgdAQggACQADkyDHh/g");
	this.shape.setTransform(30.775,22.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFDFE7").s().p("AhKDUQhCgWgZghQgYghAAg5QAAhdBihfQBkhjBuAAQAqAAAdAIQjIB/gDEyIgHAAQgaAAgcgJg");
	this.shape_1.setTransform(19,22.1094);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.earFront, new cjs.Rectangle(0,0,43.9,44.2), null);


(lib.earBack = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFEFF3").s().p("AhKDUQhCgWgZghQgYghAAg5QAAhdBihfQBkhjBuAAQAqAAAdAIQjIB/gDEyIgHAAQgaAAgcgJg");
	this.shape.setTransform(19,22.1094);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CEB4BB").s().p("ABIjYQAUAGAOAJQAZARAAAUQAAAUgVApQhGCCgXAuQgeBfg4AfQgdAQggACQADkyDHh/g");
	this.shape_1.setTransform(30.775,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.earBack, new cjs.Rectangle(0,0,43.9,44.2), null);


(lib.ear = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#914700").s().p("AgTATQgHgIAAgLQAAgLAHgIQAIgHALgBQAMABAHAHQAJAIAAALQAAALgJAIQgHAIgMAAQgLAAgIgIg");
	this.shape.setTransform(6.5915,44.0174,1.4873,1.4871);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#914700").s().p("AgTATQgHgIAAgLQAAgLAHgIQAIgIALAAQAMAAAHAIQAJAIAAALQAAALgJAIQgHAJgMgBQgLABgIgJg");
	this.shape_1.setTransform(6.5915,27.0645,1.4873,1.4871);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#914700").s().p("AgTATQgHgIAAgLQAAgLAHgIQAIgIALAAQAMAAAHAIQAJAIAAALQAAALgJAIQgHAJgMgBQgLABgIgJg");
	this.shape_2.setTransform(6.5915,10.186,1.4873,1.4871);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#663300").s().p("AgsC2IAAlrIBZAAIAAFrg");
	this.shape_3.setTransform(6.6826,27.1055,1.4875,1.4873);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ear, new cjs.Rectangle(0,0,13.4,54.2), null);


(lib.wheel_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#00283D").s().p("AgPCuQgHgMABgPQgBgQAHgMQAHgMAIABQAJgBAHAMQAHAMAAAQQAAAPgHAMQgHALgJAAQgIAAgHgLgAB3AQQgMgHAAgJQAAgIAMgHQALgGAQgBQAQABALAGQAMAHAAAIQAAAJgMAHQgLAGgQAAQgQAAgLgGgAisAQQgMgHAAgJQAAgIAMgHQALgGAQgBQAPABAMAGQALAHAAAIQAAAJgLAHQgMAGgPAAQgQAAgLgGgAgPh2QgHgLABgQQgBgQAHgMQAHgLAIAAQAJAAAHALQAHAMAAAQQAAAQgHALQgHAMgJAAQgIAAgHgMg");
	this.shape_6.setTransform(31.1,31.35);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	// Layer_1
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FC8A1A").s().p("AgrAtQgTgTAAgZQAAgaATgSQASgTAaAAQAaAAATATQARASAAAaQAAAZgRATQgTASgaAAQgaAAgSgSg");
	this.shape_7.setTransform(31.125,31.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#006699").s().p("AicCcQhAhAAAhcQAAhbBAhBQBChBBaAAQBdAAA/BBQBBBBAABbQAABchBBAQg/BChdAAQhaAAhChCg");
	this.shape_8.setTransform(31.125,31.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AjfDeQhchbAAiDQAAiEBchcQBdhbCCAAQCDAABdBbQBcBcAACEQAACDhcBbQhdBeiDAAQiCAAhdheg");
	this.shape_9.setTransform(31.125,31.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheel_1, new cjs.Rectangle(-0.5,-0.2,63.3,63.2), null);


(lib.tailcopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0099FF").s().p("Ai6E2QA3gWARgnQARgmgMgiQgMgigxhzQgyhxAahEQAahEBFgzQBFgzBgAOQBiAPAdAHIALADIAAAKQgwAEg/gCQhXgDg9AvQg+AvgXA9QgXA9AsBmQAsBnAHAmQAGAlgYAuQgXAuhYAAIALgDg");
	this.shape.setTransform(35.8022,43.507,1.2,1.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EFF549").s().p("AjMEmIAIgBQBYgBAXgtQAYgugGgmQgHgmgshmQgshmAXg9QAXg+A+guQA9gvBXADQA/ABAwgDIAAAGQgyAhgtABQhFADg3AvQg3AvgVA3QgVA3AhBZQAhBZAGAWQAHAWAAAWIgBAKQgEAMgGAMIAGgGIgGAOQgLATgTAVQgOAQhDAAQgWAAgcgBg");
	this.shape_1.setTransform(35.6794,45.9524,1.2,1.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#66CC66").s().p("AhVDuQAAgWgGgWQgHgWghhZQghhZAVg3QAVg3A4gvQA4gvBEgDQAtgBAxghIAAABQgmA2gtAMQguAMgzAuQg0AugTAtQgTAsAeBgQAYBPgVA8IAAgKg");
	this.shape_2.setTransform(41.9994,41.0193,1.2,1.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF9999").s().p("AjJEiIgOgEIASAEIAMAAIgIABIgDAAIgFgBgAgWDMQAVg8gYhPQgdhfASgtQAUgtAyguQA0guAugMQAugMAmg2IAAATQgRA0grAUQg2AZgoAsQgnAtgDAxQgCAwANBUQAOBVhHApIgGAGQAGgMAEgMg");
	this.shape_3.setTransform(34.3594,46.2993,1.2,1.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D231F4").s().p("AiiFSIgSgEIgIgDQgPgFgTgLQgTgKgJgkIAeAVQArASAQgCQAdgEAVgtQAWgtg8hkQg7hlANh8QANh+B3g9QB1g+BiAqQAyAWAxAlIAAACIgKgDQgegIhhgOQhigOhEAyQhEAzgaBFQgbBEAyBxQAxByAMAiQAMAigRAnQgQAmg4AXIgLADIgMAAg");
	this.shape_4.setTransform(30.1295,40.5222,1.2,1.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tailcopy, new cjs.Rectangle(0,0,60.3,81.4), null);


(lib.tail_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CEB4BB").s().p("AgEB4IgBAAQgsgcgVgdQgpADgggKIgBAAQhjgeAVh3QABgKAJgGQAIgGALACQAKABAGAJQAGAIgCALQgNBJA6AUIgBgBQARAFATABQgHgoAigqQAogzA4gNQA0gNAlAVIABAAQAxAbgNAtQgJAphIAgQgvAVgnALQANAMATANQAzAcB3g3QAJgFAKAEQAKADAEAKQAEAJgDAKQgEAKgJAEQhbAqg8AAQgoAAgZgSgAAphTQgoAJgcAlIAAAAQgTAYAFAWQAqgJA1gXQAsgVAJgVQAAgJgLgGIAAAAQgNgHgRAAQgLAAgOAEg");
	this.shape_2.setTransform(44.65,21.8,1,1,0,0,0,22,8);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tail_1, new cjs.Rectangle(0,0,45.3,27.7), null);


(lib.neck = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007A48").s().p("AAaBDQgZgKgYgMIgXgKQABAAAAABQAAAAAAAAQAAAAgBAAQAAgBgBAAQgLgOAKhHQBUARADgmIACgBQAGAyAEAsQAEAtgCAFQAAAAgBABQAAAAAAAAQgBAAgBAAQAAAAgBAAQgHAAgQgGg");
	this.shape.setTransform(10.2753,20.1964);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#064E2B").s().p("AhDBYIgEjGIAEgIICLAAIgCCBQgDAmhUgQQgKBHALAOQgfgLgUgTg");
	this.shape_1.setTransform(7.175,11.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.neck, new cjs.Rectangle(0,0,15.7,27.6), null);


(lib.legright = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007A48").s().p("AiQFQQA5jpABnJIDnAgQhHFbABEfIAAArg");
	this.shape.setTransform(21.775,36.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#064E2B").s().p("AiqCvIABAAIgBgEQgEgMAAgLQgBgMABgOQACgNAKgWIAAgCIAZkTICvAPIggDuIAvgHQAZgHAkAMQAlANAPAkQAIAUABANIAAACIgBAGIAAgBIABAUIj0ARIgHgJIgDAJIhWAEg");
	this.shape_1.setTransform(23.655,82.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legright, new cjs.Rectangle(6.1,1.3,35.1,100.60000000000001), null);


(lib.legleftcopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007A48").s().p("AjfkiIDfhFQBTFZB7ECIASAmIjPBOQgvjsjBmeg");
	this.shape.setTransform(22.45,36.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#064E2B").s().p("AgiCtIgFAIIhVABIgFgQIABAAIgBgFQgDgLAAgMQgBgLADgOIAAgBIABgHIhXjhIClg9IBcDyIAAABIAAAAIA6gFQAIgCALgBQASABAXAJQAPAFALAJQARAOAHAXQAJAWgBANIgBACIgBAFIABgBIAAATIj1AHg");
	this.shape_1.setTransform(45.5264,76.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legleftcopy, new cjs.Rectangle(0,0,67.3,95.1), null);


(lib.legLeft = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#663300").s().p("AiICGIAAkLIERELg");
	this.shape.setTransform(13.7,13.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AA5500").s().p("AjPBKIAAiTIERAAICOCLIAAAIg");
	this.shape_1.setTransform(20.825,34.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legLeft, new cjs.Rectangle(0,0,41.7,41.7), null);


(lib.legcopy3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CC2400").s().p("Ag2BfIAAijQA2haA3BaIAACjQgXATgcAAQgbAAgfgTg");
	this.shape.setTransform(35,11.4375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6565").s().p("AhQCXQAXi5B4iAIASgDQhaCUAjC3Qg3gFgzgKg");
	this.shape_1.setTransform(20.975,34.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0000").s().p("AgiClQgki3BaiUQAdgDAeAAIAXAAQCPCLAaC6QhaAOhlAAQg8AAg2gFgAkNB2IgBgSQAAhvBnhPQBKg5BfgPQh4B/gXC6QhEgNg8gUg");
	this.shape_2.setTransform(27.0625,34.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC2400").s().p("AijiiQCDAGBdBJQBnBPAABvIgBARQhJAahVANQgZi6iPiLg");
	this.shape_3.setTransform(53.6375,33.8375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legcopy3, new cjs.Rectangle(0,0,70,51.5), null);


(lib.legcopy2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#349BF4").s().p("Aj0gsIFDiGIACgBICkDGIkZChg");
	this.shape.setTransform(25.9428,44.4055,0.2831,0.2831);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3333FF").s().p("AmvMAIAGgDIEZihIAAAHIjCDgIk4CUgAheAaQAhAFAiAAQAdAAAdgDIlUF6IlFCGIgsAggAEEhFQASgQASgRQCGiGgBi9QABi+iGiGQiGiFi9AAQgSAAgTABQguADgqAMICihEICAgpIAFgBQAngGAoAAQC+AACGCFQCFCGABC+QgBC9iFCGQgwAwg4AfIkZB0QA1gYAugmg");
	this.shape_1.setTransform(36.9783,27.832,0.2831,0.2831);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#336DF8").s().p("AtjDHIOHuqQAXggAdgdQBGhHBXghQATgIAVgFQAqgMAugDQATgCASAAQC+AACGCGQCGCGgBC9QABC+iGCFQgSASgSAPQguAmg1AYIgdAMQgwASg1AGQgdADgeAAQgiAAghgEIpHIhIAsggIDQDhIgGADIjaDXIgDADg");
	this.shape_2.setTransform(24.5766,29.2898,0.2831,0.2831);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legcopy2, new cjs.Rectangle(0,0,56.2,55.8), null);


(lib.legcopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#325A7A").s().p("AgPh8QAOAjgIgrIA0DuQgrARgqAKg");
	this.shape.setTransform(37.225,9.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3D6D93").s().p("AiwBuIAijmQAFgoB8ADQB8ADBCAqIgbEBQg4ANg4AAQhrAAhrgwg");
	this.shape_1.setTransform(17.975,7.7557);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AAHCDQhzgPhNgyQhNgzAHg4QAFgjAlgZQAVgOAggMIADgBQBEgMBUAKQBzAPBMAzQAzAhAPAkQAGASgCASQgHA5hXAeIgEABQgkAHgoAAQgkAAgngFg");
	this.shape_2.setTransform(25.6306,31.0397);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFBB3B").s().p("ABYCJQBXgeAHg5QADgSgHgSQgOgkgzghQhNgzhzgPQhTgKhEAMQBVgcByAOQBzAPBNAzQAzAhAOAkQAHASgDASQgHA5hXAeQgYAJgbAFIADgCg");
	this.shape_3.setTransform(32.9722,30.1235);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legcopy, new cjs.Rectangle(0,-8,56.1,52.6), null);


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
	this.shape.graphics.f("#43BD4C").s().p("AAyBlIgqgFQgmgEgegZQgegYAHgTIAahBQASgwAugJQAvgJAVArQAUArgUA9QgUA9gFAAIAAAAg");
	this.shape.setTransform(33.2135,12.9973);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFEE5C").s().p("ABkBgQgTgJgBgSQAAgKAGgMQAGgOAIgOQAMgUARgWQAcglAXAFIAHACQg9A1gMBmIgOgGgAgxBFQgXgMAEgWQABgHAEgIQAOgfAZgiIAEgFQAbglAXAFQAGABAGADQg+AxgSBnIgLgFgAiqAYQgcgMAUgbQATgdAigeQAggfAWAEIAKADQhKA9gIBGQgPgEgMgFg");
	this.shape_1.setTransform(18.7337,36.434);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AA9BgQAMhlA9g2QARAHALATQANAYAQAgQAQAjgVAYQgVAXgsAAQgiAAgagJgAhbBDQARhnA/gwQANAHAKARQANAXAQAiQAEAIACAIQgJAOgGAOQgGAMABAKQgVAPgiAAQgkAAgbgLgAjFAaQAJhFBJg9QAPAFAIAPIAPAhQgaAigOAeQgEAJgBAHQgNACgQAAQgaAAgUgFg");
	this.shape_2.setTransform(24.0757,37.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#13AA39").s().p("AgXB+Qh4gYg1gwQg0gxABgbQAAgcA+gqQA9grBYAAQBWAABHAmQBGAmAsBAQArBAhcApQg5AahEAAQgpAAgrgKg");
	this.shape_3.setTransform(25.0864,31.1114);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#13AA39").s().p("ABbC3IhNgIQhFgIg3gtQg3gsANgjIAvh4QAhhWBVgQQBWgRAlBPQAmBOgmBvQglBvgHAAIgBAAg");
	this.shape_4.setTransform(32.4045,18.3249);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.leg, new cjs.Rectangle(0,0,49.9,47.6), null);


(lib.headcopy7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#6A5689").s().p("AAWELQAGhNgJhVQgUi5hDiYQgYg3gfgzQA5ACAyAKQAaAtAVAxQBDCYAVC5QAJBVgGBNQgDAfgFAeIgEABQgnAIg6ACQAGgjADglg");
	this.shape.setTransform(94.595,55.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CDCDCD").s().p("AgXBtQgXgIgSgVQgbgiAAguQAAgtAbghQASgWAXgHQALgEAMAAQAVAAARAKQAPAIAMAPQAbAhAAAtQAAAugbAiQgMAOgPAIQgRAKgVAAQgMAAgLgDg");
	this.shape_1.setTransform(30,63.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A5A5A5").s().p("AgdCIQgdgKgXgbQghgpAAg6QAAg5AhgpQAXgcAdgIQAOgFAPAAQAvAAAiApQAiApAAA5QAAA6giApQgiApgvAAQgPAAgOgEgAgrhrQgXAHgSAWQgbAhAAAtQAAAuAbAiQASAVAXAIQALADANAAQAUAAARgKQAPgIAMgOQAbgiAAguQAAgtgbghQgMgPgPgIQgRgKgUAAQgNAAgLAEg");
	this.shape_2.setTransform(32,63.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_4
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#53436B").s().p("AgPFOQg1gGhGgSQgegIghgoQgfgmgag8Qg6iBAAh5QAAh2Awg7QA7hMCNAAIAmABQA4ADAyAJQAjAHAgAKIATAXQAjAuAbAzQBDB8AUCXQAJBGgGA/QgDAigIAhIgBABQglAdg6AMIgFACQgnAHg6ACIghABQgvgBgogFg");
	this.shape_3.setTransform(93.95,55.15,1,1,0,0,0,3.6,0);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_5
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B0BEC5").s().p("AmNHxQgigUgfgXQikh8gMjQQgDguAFgzQAakUC0ivQC0ivD+AAQA6AAA1AKQC2AfCECLQBHBJAvBYQBDB9AVCXQAhEDivCiQgYAXgbATQikB5j6ACIgLAAQjtAAixhpg");
	this.shape_4.setTransform(64.0221,60.1778);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy7, new cjs.Rectangle(0,0,128.1,120.4), null);


(lib.headcopy6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF6666").s().p("AFuD4QgHgHAAgKQAAgKAHgHQAHgHALAAQAKAAAHAHQAIAHAAAKQAAAKgIAHQgHAHgKAAQgLAAgHgHgAACDvQgKgJAAgMQAAgNAKgJQALgIAQAAQAPAAALAIQALAJAAANQAAAMgLAJQgLAJgPAAQgQAAgLgJgADmDtQgJgJAAgMQAAgMAJgIQAIgJAMAAQAMAAAJAJQAIAIAAAMQAAAMgIAJQgJAIgMAAQgMAAgIgIgACTDjQgDgFAAgHQAAgHADgFQADgFAEAAQAEAAADAFQADAFAAAHQAAAHgDAFQgDAGgEAAQgEAAgDgGgAiKCeQgMgLAAgRQAAgQAMgMQAMgMARAAQARAAAMAMQANAMAAAQQAAARgNALQgMAMgRAAQgRAAgMgMgAAMCaQgDgEAAgFQAAgFADgEQAEgDAFAAQAFAAAEADQAEAEAAAFQAAAFgEAEQgEAEgFAAQgFAAgEgEgAjUCSQgDgEAAgGQAAgGADgEQADgEAFAAQAFAAADAEQAEAEAAAGQAAAGgEAEQgDAEgFAAQgFAAgDgEgAkfA+QgGgGAAgIQAAgJAGgGQAFgFAIAAQAIAAAGAFQAFAGAAAJQAAAIgFAGQgGAGgIAAQgIAAgFgGgAkqgVQgFgFAAgHQAAgHAFgFQAGgEAHAAQAHAAAFAEQAFAFAAAHQAAAHgFAFQgFAFgHAAQgHAAgGgFgAmPhGQgJgIAAgMQAAgMAJgJQAIgIAMAAQAMAAAJAIQAIAJAAAMQAAAMgIAIQgJAJgMAAQgMAAgIgJgAmLjiQgDgFAAgHQAAgHADgFQAEgEAFAAQAFAAADAEQADAFAAAHQAAAHgDAFQgDAFgFAAQgFAAgEgFg");
	this.shape.setTransform(46.125,82.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF7E82").s().p("ACeFbQgEgGAAgHQAAgJAEgFQAFgGAHABQAHgBAEAGQAFAFABAJQgBAHgFAGQgEAFgHABQgHgBgFgFgAh4C2QgPgPAAgWQAAgVAPgPQAQgQAWAAQAVAAAQAQQAPAPAAAVQAAAWgPAPQgQAQgVAAQgWAAgQgQgAizioQgHgGAAgJQAAgJAHgGQAGgHAJABQAJgBAGAHQAGAGABAJQgBAJgGAGQgGAGgJABQgJgBgGgGgAhLk+QgGgFABgIQgBgJAGgGQAFgGAJABQAHgBAGAGQAFAGAAAJQAAAIgFAFQgGAHgHgBQgJABgFgHg");
	this.shape_1.setTransform(42.15,54.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EF5F5F").s().p("AB5EwQgJgJAAgMQAAgNAJgJQAKgIAMAAQANAAAKAIQAJAJAAANQAAAMgJAJQgKAJgNAAQgMAAgKgJgABzC5QgGgGAAgIQAAgIAGgFQAGgGAJAAQAIAAAFAGQAHAFAAAIQAAAIgHAGQgFAFgIAAQgJAAgGgFgAh1B0QgCgEAAgGQAAgGACgEQAEgEAFAAQAFAAADAEQAEAEgBAGQABAGgEAEQgDAEgFAAQgFAAgEgEgABiAxQgNgOAAgTQAAgTANgOQAOgOASAAQASAAANAOQAOAOAAATQAAATgOAOQgNAOgSAAQgSAAgOgOgAhYAGQgLgKAAgRQAAgQALgMQANgMAQAAQAQAAAMAMQAMAMAAAQQAAARgMAKQgMAMgQAAQgQAAgNgMgAipgjQgFgFAAgGQAAgGAFgEQAFgFAIAAQAHAAAFAFQAFAEAAAGQAAAGgFAFQgFAEgHAAQgIAAgFgEgAAjhRQgFgFAAgHQAAgHAFgGQAGgFAGAAQAHAAAGAFQAFAGAAAHQAAAHgFAFQgGAFgHAAQgGAAgGgFgABuibQgGgFABgJQgBgIAGgGQAFgGAJAAQAHAAAGAGQAFAGAAAIQAAAJgFAFQgGAGgHAAQgJAAgFgGgAhqkgQgDgEAAgGQAAgGADgEQAFgEAFAAQAGAAAFAEQADAEAAAGQAAAGgDAEQgFAEgGAAQgFAAgFgEg");
	this.shape_2.setTransform(32.55,54.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgFAFQgCgCAAgDQAAgCACgCQACgDADAAQADAAACADQADACAAACQAAADgDACQgCADgDAAQgDAAgCgDg");
	this.shape_3.setTransform(107.47,62.1535,1.4872,1.4868);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgRASQgIgHAAgLQAAgKAIgHQAHgIAKAAQALAAAIAIQAHAHAAAKQAAALgHAHQgIAIgLAAQgKAAgHgIgAgKgKQgCACAAADQAAADACACQACACAEAAQADAAABgCQADgCAAgDQAAgDgDgCQgBgDgDAAQgEAAgCADg");
	this.shape_4.setTransform(108.2508,63.0457,1.4872,1.4868);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgaAbQgLgLAAgQQAAgPALgLQALgLAPAAQAPAAAMALQALALAAAPQAAAQgLALQgMALgPAAQgPAAgLgLg");
	this.shape_5.setTransform(108.303,63.0206,1.4872,1.4868);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgFAFQgCgCAAgDQAAgCACgCQACgDADAAQADAAACADQADACAAACQAAADgDACQgCADgDAAQgDAAgCgDg");
	this.shape_6.setTransform(83.22,64.1535,1.4872,1.4868);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgRASQgIgHAAgLQAAgKAIgHQAHgIAKAAQALAAAIAIQAHAHAAAKQAAALgHAHQgIAIgLAAQgKAAgHgIgAgKgKQgCACAAADQAAADACACQACACAEAAQADAAABgCQADgCAAgDQAAgDgDgCQgBgDgDAAQgEAAgCADg");
	this.shape_7.setTransform(84.0008,65.0457,1.4872,1.4868);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgaAbQgLgLAAgQQAAgPALgLQALgLAPAAQAPAAAMALQALALAAAPQAAAQgLALQgMALgPAAQgPAAgLgLg");
	this.shape_8.setTransform(84.053,65.0206,1.4872,1.4868);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhDAWQgwgWgPgTQgPgUBdAdQBdAbBcg5QAEAoghATQghAUgtACIgJAAQgpAAgrgTg");
	this.shape_9.setTransform(94.9269,80.2982);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF9BA3").s().p("AAoBBQgfgEghgWQgigWgRgaQgRgbALgQQAKgQAgAEQAfAEAhAWQAiAVARAaQARAbgLARQgIANgVAAIgNgBg");
	this.shape_10.setTransform(86.4287,15.5082);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF7E82").s().p("ABlCjQhPgKhUg3QhVg3gqhCQgqhEAagoQAbgpBOAKQBPAKBUA3QBWA3ApBBQAqBFgaAoQgVAhg3AAQgOAAgPgCgAg3hdQgLARARAbQARAbAhAWQAiAVAfADQAgAFAKgQQALgQgRgbQgRgbgigVQgigXgegDIgMgBQgWAAgIAMg");
	this.shape_11.setTransform(83.825,19.55);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF6666").s().p("AmJE8Qj2izBFkQQAKgpANgmQA2hTBJg7QCviODsALQDqALCfCxQCeCyAmDxQAMBRgMBIQgXAbgdAZQi2Ccj3AHIgUABQjtAAjritg");
	this.shape_12.setTransform(67.9217,48.872);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#EF5F5F").s().p("Am1EVQj1izBEkRQAoifBMhyQgMAmgLApQhEERD1CyQD2C0D2gIQD3gHC3icQAcgZAYgbQgYCOh5BoQi3Cdj3AHIgSAAQjuAAjsisg");
	this.shape_13.setTransform(62.9778,72.2881);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy6, new cjs.Rectangle(0,0,126.6,117.3), null);


(lib.headcopy5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B27041").s().p("AAhPeQntgGhuknQhuknAql/QApl9CTlQQCTlQE1A+QE2A/B5DsQB4DrBBFHQBBFHhRGKQhPGEneAAIgQAAg");
	this.shape.setTransform(65.0654,99.0623);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy5, new cjs.Rectangle(0,0,130.2,198.1), null);


(lib.headcopy4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FEE461").s().p("AiTg1QBYhYB7AAICrAAQhfAQhWALQiGAZhcB2QgoA0gWA9QAFhyBShRg");
	this.shape.setTransform(29.0092,12.9213,0.283,0.2829,0,0,180);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FEE461").s().p("AiBH0IAAusQAAggAPgbIDmAAQAOAbAAAgIAAOsg");
	this.shape_1.setTransform(12.2129,21.7911,0.283,0.2829,0,0,180);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F8A300").s().p("AlnBCQh8gBhYhWQgVgVgQgXQBEAWBOgBIOdAAQBOABBDgWQgQAXgUAVQhYBWh8ABg");
	this.shape_2.setTransform(18.7291,37.1965,0.283,0.2829,0,0,180);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FECC01").s().p("AnOH0QhOAAhEgVQgzhKAAhfIAAn9QAAh8BYhYQA3g3BEgUQAqgNAvAAILPAAQAqAAAnAKQBJAUA6A6QBYBYAAB8IAAH9QAABfg0BKQhDAVhOAAg");
	this.shape_3.setTransform(18.7291,21.7911,0.283,0.2829,0,0,180);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FECC01").s().p("AhZAcIAAg3IC0AAIAAA3g");
	this.shape_4.setTransform(17.7,2.825);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F8A300").s().p("AhZBSIAAijIC0AAIAACjg");
	this.shape_5.setTransform(17.7,13.875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FECC01").s().p("Ah0A4IAAhvIDqAAIAABvg");
	this.shape_6.setTransform(18.7,41.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy4, new cjs.Rectangle(0.1,0,37.3,47.3), null);


(lib.headcopy3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#A80000").s().p("AgNAsQgEgEgDgFQgJgOAAgVIAAgJQACgPAHgKQAJgOALAAQAIAAAIAGIAFAIQAJAPAAATQAAAJgBAHQgCAKgGAJQgIAOgNAAQgHAAgGgFg");
	this.shape.setTransform(74.65,79.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AhcBnQgXgFgQgTQgSgSgDgUQgDgSALgLQALgKAagCQAagCBJACIAIABIAAAKQAAAUAIAOQAEAGAEADQgmAhgWAMQgQAGgOAAQgJAAgJgCgAA8ALQAAgUgJgOIgGgIQAggqAPgOQAQgRAOAAQANAAAJAQQAJARAAAYQAAAXgJARQgJAQgUAIQgRAHgnADQABgIAAgIg");
	this.shape_1.setTransform(71.6578,78.4243);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCCE9A").s().p("AgWA7QgthCgWhLIADABQApAQAtALQATArAcAnQAUAeAXAZQg8gJg0gPg");
	this.shape_2.setTransform(11.3375,75.5125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#325A7A").s().p("AkRhXIgFgJQA1APA8AJQB0CACmABQBZAABJgkQhiBMiAAAQjHgBh/i3g");
	this.shape_3.setTransform(36.9625,91.1125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3D6D93").s().p("AkbgoQBZAOBmAAQDXAACXg7IAKgDIgVAhQguBBg3ArQhKAkhYAAQimAAh1iBg");
	this.shape_4.setTransform(48.7,87.875);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AliAeIgNgeQCAAhClAAQDXAACYg5QAsgRAfgSIgDAPIgDAPIAAAAQgeARgnAOQiYA6jXAAQidAAh7geg");
	this.shape_5.setTransform(46.8625,67.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E5E8AD").s().p("AjbBcQgWgZgVgfQgbgngUgqQB8AfCdAAQDXAACYg6QAngPAdgRIABAAIgFATQgTBCgjA8IgBACIgJADQiYA7jXAAQhmAAhZgNgAmMhIIgCgBIgJgfIALAEQAkAOAnALIAMAeQgugMgpgPg");
	this.shape_6.setTransform(42.2875,74.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgJAPQgEgGAAgJQAAgIAEgGQAEgHAFAAQAGAAAEAHQAEAGAAAIQAAAJgEAGQgEAHgGAAQgFAAgEgHg");
	this.shape_7.setTransform(76.6043,22.3899,0.5994,0.5994,-32.0215);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("AgcgUQgBgFgBgEQgEgTAHgDQAGgEANANQAKAKAKAQQACAGABAGQAEARgHADQgGAEgNgNQgLgKgKgRgAAMgQQACAEACAEQAMAVADASQAEASgGADQgHAEgNgNQgMgNgMgWQgIgPgFgN");
	this.shape_8.setTransform(77.3899,24.4262);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAHAbQgMgNgMgVQgIgQgFgNQAKARALALQANAMAGgEQAHgCgEgSIgDgMIAEAIQAMAWADARQAEASgGADIgDABQgHAAgKgKg");
	this.shape_9.setTransform(77.5762,26.0133);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#3366FF").s().p("AAAAZQgKgLgKgQIgCgJQgEgTAHgDQAGgEANANQAKAKAKAPIADAMQAEASgHADIgDABQgGAAgLgKg");
	this.shape_10.setTransform(76.5649,22.6262);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AgJAPQgEgGAAgJQAAgIAEgGQAEgHAFAAQAGAAAEAHQAEAGAAAIQAAAJgEAGQgEAHgGAAQgFAAgEgHg");
	this.shape_11.setTransform(66.6082,29.3622,1,1,-16.6924);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(1,1,1).p("AAkgeQABANgEAMQgHAYgSAEQgRAFgTgSQgLgKgIgQQAAgNADgNQAHgYASgFQASgFASASQAMALAHARQAFAJACAKQAJAdgIAYQgHAZgSAFQgRAFgSgSQgTgRgIgeQgEgOAAgO");
	this.shape_12.setTransform(67.2,32.3083);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#3366FF").s().p("AgWAjQgMgLgHgRQAAgMADgMQAHgZASgFQARgEATARQAMALAHARQAAAMgDAMQgHAZgSAFIgIABQgNAAgPgOg");
	this.shape_13.setTransform(66.6248,29.8833);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgQAmQgTgRgIgdQgEgPAAgOQAIARALALQATARARgFQASgEAHgZQAEgMgBgNQAFAJACALQAJAegIAXQgHAZgSAEIgHABQgNAAgPgOg");
	this.shape_14.setTransform(67.2008,34.3918);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF3232").s().p("AgNAUQgGgIAAgMQAAgLAGgIQAFgIAIAAQAIAAAGAIQAGAIAAALQAAAMgGAIQgGAIgIAAQgIAAgFgIg");
	this.shape_15.setTransform(82.4,43.35);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF0000").s().p("AgaBRQgWgWgJgrQgJgpAPgnQATgSAYAAQAcgBAUAZQAVAYAAAiQAAAigVAZQgUAYgcAAQgKAAgIgCg");
	this.shape_16.setTransform(81.6063,43.35);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AgIBeQgLgBgKgDIgEgCQgYgYgJguQgKgsAQgqIACgEQAWgVAcABQAhgBAXAdIAAAAQAXAbAAAlQAAAmgXAbIAAAAQgXAcggABIgBAAgAgzhAQgPAnAJAqQAJAqAWAWQAIACAKAAQAcAAAUgYQAVgZAAgiQAAgigVgYQgUgZgcABQgYAAgTASg");
	this.shape_17.setTransform(81.6083,43.35);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#000000").ss(1,1,1).p("ABwDAQAAARgIAMQgHANgLAAQgLAAgIgMQgIgMgBgRQAAgRAKgEQAJgFALAAQALAAAGAEQAGAEABARgAhvijQAAgCABgBQAGgYASgFQARgFAUASQADADADADAANjpQgKgCgDAOQgDAPgCAG");
	this.shape_18.setTransform(71.025,38.3076);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FF0000").s().p("AgRAWQgIgMgBgQQAAgRAKgFQAJgEAKAAQALgBAGAFQAGAEABARQAAAQgIAMQgHAMgLAAIgBAAQgKAAgHgLg");
	this.shape_19.setTransform(79.525,58.3735);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FAFDBC").s().p("Ag8BEQgaghADgpQABgnAYgbQAVgZAegCQAegCAZAVQAbAYAHAmQAIApgVAkQgXAngoADIgFAAQgjAAgaghg");
	this.shape_20.setTransform(63.1643,54.2998);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#CCCE9A").s().p("AjkEsQh0ipAZjYQAWjDB+h9QA0gzA6gdQgYASgWAXQh+B8gWDDQgZDXB0CqQB/C5DHABQBYgBBKgjQhiBLiAAAQjHAAh/i5g");
	this.shape_21.setTransform(32.4614,52.25);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#E5E8AD").s().p("AkmErQh0iqAZjXQAWjEB+h8QAWgWAYgSQBKglBWAAQCXAAB2B1QB+B9AWDCQAZDYh0CqQguBCg3ArQhKAkhYAAQjHAAh/i5g");
	this.shape_22.setTransform(45.475,48.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy3, new cjs.Rectangle(0,0,88.7,100.8), null);


(lib.headcopy2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#02754A").s().p("AjPCoIAAgCIABgDQACgZgHgtQgLhGAfhXQAfhZBtgTQBrgUA9BLQA4BFAnAeIADADQgegGgegBIgUAAQhRADhVAyQhWAxhbBhIABgJg");
	this.shape.setTransform(37.2,26.05,1.8699,1.8699,0,0,0,0,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.098)").s().p("AAFADIgGgDIgMgHIAMAHIAHADIAIAFIgJgFg");
	this.shape_1.setTransform(26.35,72.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#064E2B").s().p("ABAFOQgUgHgJgLQgJgMADgMQADgNAKgFQAKgEgJAZQgIAYBVgQQBUgRggAaQghAagcABIgHAAQgXAAgRgFgAjCEzQiig9gBi4QgBiGBVhWIgGgEIgtgdQAGACApADIAgADIAOgLIgLgxQgNg8ADACIAZAnIAZAoQACABATg2QATg2ABABQABABADAKQAIAIAXATIAfAaIAKgEQAKgVAJgJQAKgMAFgNQAEgPACAeIACAdIAIgBIAmgbQAvghAAACQABACgTAuIgCAFQAcABAbAHQB/AgBNBUQBNBUgJBuQgDAtgLAjIgcAnIgIAKQgLhggWglQg3AQgmgfIgDAaIgdgZIgRArIgXgeQgmAhg0gEIARgfQgTAQglAMQgnANgQgOQgRgNgHAGQgGAEgFAOQgDAKgGBCQgCAdgHAcQgbgwgUAIQgVAIgKAPQgJAQAEASQAEASAQAJQAPAJASgCIAFAAIgTAcQABAFgNAaIgBABIgDADIgGgEgACpDXQgPgEgHAAIgEAAIAJgGQAHgEALgCQALgCAIACQAJADABAEQAAAFgHAEQgEADgFAAQgGAAgIgDgAAKCsQgIgJgCgPQgCgPAFgLQAFgMAKgBQAJgCAJAKQAJAJACAPQACAPgGAMQgFALgKACIgCABQgIAAgIgKgADBCPQgHgJgCgNQgCgOAEgKQAFgLAJAAQAJgCAHAJQAIAIACAOQACANgFALQgFAKgJABIgCABQgHAAgHgIgAgEBZIACgDQAKgJASgEQASgDAOAEIAAAGQgNgDgRADQgSACgKAKgADSA8QgRgEgNACIAAgGQAPgEARAFQASAFALALIABACIgDACQgLgKgSgDg");
	this.shape_2.setTransform(35.8171,33.9039);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#007A48").s().p("Ah7CyIgJgFIgIgEIgHgEIgNgHIhMhHQANgagBgFIATgcIgFAAQgSACgPgJQgQgJgEgRQgEgSAJgQQAKgPAVgIQAUgIAaAwQAIgdACgcQAGhCADgKQAFgOAGgEQAHgGARANQAQAOAngNQAmgMATgQIgRAfQAzAEAmghIAXAeIARgrIAdAZIADgaQAmAfA3gQQAWAlALBgIAIgKQAEAsgDAvIgBAFQgMA5g0AsQgbAeg2AYIgPAFIhmARgAgJA2QgKAFgDANQgDAMAJAMQAJALATAHQATAGAcgBQAcgBAhgaQAggahUARQhUAQAIgYQAHgVgFAAIgDAAgAB2gUQgLACgHAEIgJAGIAEAAQAHAAAPAEQAQAEAHgEQAHgEAAgFQgBgEgJgDIgJgBIgKABgAghhuQgKABgFAMQgGALACAPQADAPAIAJQAJAKAJgBQAKgCAFgLQAGgMgCgPQgCgPgJgJQgIgIgIAAIgCAAgACUiFQgJAAgFALQgEAKACAOQACANAHAJQAIAJAIgCQAJgBAFgKQAFgLgCgNQgCgOgIgIQgGgHgIAAIgCAAgAgZiSQgSAEgLAJIgCADIAEADQALgKASgCQARgDAMADIAAgGQgHgCgKAAIgOABgACeifQASADALAKIADgCIgBgCQgLgLgSgFQgRgFgPAEIAAAGIAIgBQAKAAAMADg");
	this.shape_3.setTransform(41.0292,55.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_4
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#064E2B").s().p("AjZB3QgNgOAFgiIAAgFQBbhhBXgxQBUgyBSgDIAUAAQAdAAAfAHIADACQAbAZgCAVQgCAXgvBCQgvBChdAdQhdAchJABIgEAAQhGAAgPgQg");
	this.shape_4.setTransform(39.2,46.1,1.8699,1.8699,0,0,0,-0.4,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy2, new cjs.Rectangle(-3,-6.7,85.5,83.3), null);


(lib.headcopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B2B2B2").s().p("ApLHCQhEgXgcgaIgDgDQgcgcAPgbIAEgGIAJALQAOAOAaAOQAYAMAjAMQBHAXAFgtIAAgGQACAcgCAcQgEAeggAAQgQAAgYgIgAl+E2QhBgWgdgZIgFgFQgcgcAPgbIAEgGIAJALQAPAPAdAOQAXAMAgALQBHAXAFgtIAAgGQACAcgCAcQgEAeggAAQgQAAgYgIgAjAC+QhFgYgcgbIgCgBQgcgcAPgbIAEgGIAJALQAOAOAZANQAYANAkAMQBHAXAFgtIAAgGQACAcgCAcQgEAeggAAQgQAAgYgIgAAMBGQhGgYgcgcIgIgIQgSgXANgXIAEgGIAJALQAKAKAQAKQAbAPAtAQQBHAXAFgsIAAgGQACAbgCAcQgEAeggAAQgQAAgYgIgADFg7QhHgYgcgcIgEgEQgXgaAOgZIAEgGIAJALQAMAMAUALQAaAPApAOQBHAXAFgtIAAgGQACAcgCAcQgEAeggAAQgQAAgYgIgAGHjMQg/gWgdgYIgHgGQgbgcAPgbIADgGIAJALQAQAPAdAPQAXALAfALQBHAXAFgtIABgGQACAcgDAcQgDAeggAAQgRAAgYgIgAJdkPIh0hpIgggeIgHgIQgDgGgCgDIgBAAQgJgRAHgRIADADQAQARAyAtIBRBJQBMBEATgMQAJgGgEgYIAHAbIADAKQAKAqgUAAQgXAAhAg5g");
	this.shape.setTransform(139.8978,89.1406);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DBDBDB").s().p("ApKHQQgigLgYgNQgagNgPgPIgJgKQAPgYAbgXQAegZAoADQAoADAKAKQAEAEAEALQAFAPAFAaQADARACARIgBAHQgDAdggAAQgQAAgZgIgAl9FEQgfgKgXgMQgdgOgQgQIgJgKQAPgYAbgXQAegZAoADQAoADAKAKQAFAFAEANQAFAOAEAYQADARACARIgBAHQgDAdggAAQgQAAgZgIgAi/DMQgjgMgZgMQgZgOgOgOIgJgKQAPgYAbgXQAegZAoADQAoADAKAKQAEAEAEAJQAFAPAFAcQADARACARIgBAHQgDAdggAAQgQAAgZgIgAANBUQgsgPgbgRQgRgJgKgLIgJgKQAPgXAbgXQAegZAnADQAoADAKAKIABACQAJALAIAqQADARACARIgBAHQgDAdggAAQgQAAgZgIgADGgtQgogNgbgPQgUgMgMgMIgJgKQAPgYAbgXQAegZAoADQAoADAKAKIAFAHQAHAOAGAjQADARACARIgBAHQgDAdggAAQgQAAgZgIgAGJi+QgfgKgXgLQgdgPgQgQIgJgKQAPgYAagXQAegZAoADQAoADAKAKQAFAFAFAOQAFAOAEAXQADARABARIAAAHQgEAdgfAAQgRAAgYgIgAJSj+IhRhJQgygtgRgRIgCgDIACgEQAPgbAegaQAegZALADQALADAXAKQATAIAhA2IARAeQAlBCAWBIQADAYgIAGQgDACgEAAQgYAAhAg6gAG+lnIAAABQADADADAGIgGgKg");
	this.shape_1.setTransform(139.7235,82.6623);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#43BD4C").s().p("Ah0B8Qgwg0ABhIQAAhIAvgzQAxgzBDAAQBEAAAwAzQAxAzgBBIQABBIgxA0QgwAzhEAAQhDAAgxgzg");
	this.shape_2.setTransform(43.95,125.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#13AA39").s().p("AilCxQhFhKAAhnQAAhnBFhJQBEhJBhAAQBiAABEBJQBFBJAABnQAABnhFBKQhEBJhiAAQhhAAhEhJgAh0h7QgwAzABBIQAABIAvA0QAxAzBDAAQBEAAAwgzQAxg0gBhIQABhIgxgzQgwgzhEAAQhDAAgxAzg");
	this.shape_3.setTransform(43.95,125.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#0D7527").s().p("AAuA0QhDgDgdgPQgdgQABgUQgBgUANgPQAOgPATAAQANAAAKAIIgIAHQgNAPAAAUQAAAUAcAQQAZAOA5AEIgQABIgRgBg");
	this.shape_4.setTransform(177.9,7.47);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#13AA39").s().p("AAtA0QhDgDgcgPQgcgQgBgUQABgUANgPQANgPASAAQAOAAAKAIIgIAHQgNAPAAAUQAAAUAdAQQAYAOA6AEQgGABgMAAIgRgBg");
	this.shape_5.setTransform(166.4,20.9715);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#62AF0C").s().p("AgjANQgSggAMgNQAMgOAiAOQAUAIAWAPQg2ABgKAwQgLgNgHgOg");
	this.shape_6.setTransform(47.1855,48.1375);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FEFEFE").s().p("AAbBWQg2gXg6g0IgZgWIAEgDQAAgPACgMIASAUIATASQAmAgAiAOQAjAOAMgNQAMgOgSggQgSghglghQgPgOgPgKQAJAAAXgFIARAPQA7A0AbAxQAbAzgUATQgJAJgRAAQgUAAgegMgAhIhGQAFgGAPAGQALAEAMAJIgpAEQgGgMAEgFg");
	this.shape_7.setTransform(55.863,56.4099);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AARAaQgPgGgPgOIgIgHQgKgKgGgLIgBgCIAogEIAJAHQAQAOAIANQAHAOgFAGQgCADgFAAQgFAAgIgDg");
	this.shape_8.setTransform(52.6375,53.55);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("AAdBBQgigOgmghIgTgSIgSgUQALgyA2gBQAPALAOANQAmAhASAgQASAhgMAOQgGAHgLAAQgMAAgSgHgAgwgxQgEAFAGAMIABADQAFALAKAKIAJAIQAQANAOAGQAPAGAFgGQAFgGgIgNQgHgOgRgOIgHgHQgMgJgLgEQgIgEgFAAQgEAAgDADg");
	this.shape_9.setTransform(53.4742,54.2939);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#286F12").s().p("AgRBLQgkgmgUglQgbgxAUgUQAUgUA4AXQAtAUAxAoQgYAFgIAAQgWgPgVgIQgigOgLAOQgNANATAgQAHAOALAOQgDAMAAAPIgEADIgEgEg");
	this.shape_10.setTransform(46.1201,47.3151);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#13AA39").s().p("AhEChQiXingRhsQgRhsBNglQBNglDlC2QBDA0ArAgIgKgCQgpgFgnBSQgmBSgPBlQgGAmgZAAQgpAAhdhpgAiWjpQgVAUAbAyQAUAlAkAmIAFAEIAZAYQA6A0A2AVQA4AXAUgTQAUgTgbgyQgbgzg7gzIgSgQQgvgogvgTQgegNgTAAQgRAAgJAJg");
	this.shape_11.setTransform(53.1538,63.699);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AARAaQgPgGgPgOIgIgHQgKgKgGgLIgBgCIAogEIAIAHQARAOAHANQAIAPgFAFQgDADgEAAQgFAAgIgDg");
	this.shape_12.setTransform(69.15,39.05);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFCC00").s().p("AAdBAQgigOgmghIgTgRIgSgUQALgyA2gBQAPAKAOAOQAmAhASAgQASAhgMAOQgGAHgLAAQgMAAgSgIgAgwgxQgEAFAGAMIABADQAFAKAKALIAJAHQAQANAOAGQAPAGAFgGQAFgFgIgOQgHgOgRgOIgHgHQgMgJgLgEQgIgDgFAAQgEAAgDADg");
	this.shape_13.setTransform(69.9742,39.8064);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FEFEFE").s().p("AAbBWQg2gXg6g0IgZgWIAEgDQAAgPACgMIASAUIATASQAmAgAiAOQAjAOAMgNQAMgOgSggQgSghglghQgPgOgPgKQAJAAAXgFIARAPQA7A0AbAxQAbAzgUATQgJAJgRAAQgUAAgegMgAhIhGQAFgGAPAGQALAEAMAJIgpAEQgGgMAEgFg");
	this.shape_14.setTransform(72.3755,41.9224);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#62AF0C").s().p("AgjANQgSggAMgNQAMgOAiAOQAUAIAWAPQg1ABgLAwQgLgNgHgOg");
	this.shape_15.setTransform(63.698,33.65);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#286F12").s().p("AgRBLQgkgmgUglQgbgxAUgUQAUgUA4AXQAtAUAxAoQgYAFgIAAQgWgPgVgIQgigOgLAOQgNANATAgQAHAOALAOQgDAMAAAPIgEADIgEgEg");
	this.shape_16.setTransform(62.6326,32.8276);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#38A040").s().p("AAnAvQhahsipgaQgagEgXAAQAVhwC9AJQC7AKBDB4QBDB3AIBeQgvgNguAbQgVANgSATQgjhFhAhPg");
	this.shape_17.setTransform(61.25,39.9122);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#13AA39").s().p("ArIGnQiKhTGdi+QgGg4AJhBQAOhmAyg2QARgUAWgNQAugbAvAOQAAABAHADIAKAFQiWBAAHDcIB2g4QgHg8AJhFQAIg5ATgoQAag/AygeQAogXAjAOQiJBtA2CdIBNgyQgFg0AIg8QAIg9ALgiQAlhDAugcQAQgJAQgEQh0ByA1CYIBWg4QgHg7AJhEQAHgxAOglQAbhHA3ghQAXgNAXgDQhpBsBFCPQDJjPFYBwQnGFkrbHGIgEADIgHgCQgeAGgeAAQhjAAhphAg");
	this.shape_18.setTransform(112.1756,72.28);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#43BD4C").s().p("AvADkQgQlmBvh2QBvh2CGABQAXAAAaAEQCqAaBaBtQBABPAjBFQgyA2gNBnQgJBAAGA4QmeC+CKBUQCKBUB+gaIAHABIAFgCIAGgBIhFAiQgoABgkAAQoRAAgOlQgAg/hzIAEADQgTAngHA6QgKBFAIA8Ih3A4QgHjcCWhBgABbjXQAJAEAIAFQgLAigIA+QgIA7AEA0IhNAyQg1icCIhugADgk6QAXgGAXADQgPAmgGAxQgJBEAGA7IhWA4Qg2iZB2hygAGOm1QAXgDAXAGQgChGAogdQAmgVAugHQAhgFAxAEQBxAIBYBaQBTBTAfAiQgeAtgbAVQlXhvjKDPQhEiPBphtg");
	this.shape_19.setTransform(96.33,67.3174);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#38A040").s().p("AC/CiQggghhShUQhXhYhygIQgwgEgiAFIAVggQAkhJBzgGQBygHBQB1QBJBqgoBrIgCAAg");
	this.shape_20.setTransform(173.5944,16.2578);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FF1228").s().p("ApPFyITWuDIAIgBQAIABALAPQALAOgcBbQgcBcnoE7QnmE6lLDbQBVicAAgFg");
	this.shape_21.setTransform(127.127,83.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.headcopy, new cjs.Rectangle(0,0,210.5,150.2), null);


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

	// hat
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9933").s().p("AnMEGQgqhJBpiCQBriCC/huIAmgVQAXAoAmAWQAyAfAvgRQAvgSgFgkQgGglggg+QBwgfAtgHQClgbArBKQArBJjqAwQjqAwjXDNIjmDbQgBABAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgPAAgkg/g");
	this.shape.setTransform(48.9515,39.0258);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AiQgnQBHgWBdAAQBEAAA5AMIAABiQg3gLhCAAQhfAAhJAYg");
	this.shape_1.setTransform(53.536,25.7389,1,1,-24.6931);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C67627").s().p("AjlDJQgjhgAIiBQAHiCBWAUQBWATANhGQANhGBTAUQBUAUBkBSQBlBRiMAoQiMAohzCGQhEBOgpAAQgcAAgOgng");
	this.shape_2.setTransform(41.4274,24.0169);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// face
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F1A28A").s().p("AgNAnQgRgJgEgSQgFgRALgRQALgQATgFIAFgBQAdAiABAwQgGADgHACQgHACgGAAQgMAAgMgGg");
	this.shape_3.setTransform(83.245,64.1362);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F1A28A").s().p("AgjAgQgOgOAAgSQAAgRAOgOQAPgNAUAAQAUAAAPANQAPAOAAARQAAASgPAOQgPANgUAAQgUAAgPgNg");
	this.shape_4.setTransform(55.5,73.05);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF0000").s().p("Ag7ABQBRAjAmhAQgSA5gnAAQgaAAgkgcg");
	this.shape_5.setTransform(71.7,71.15,1.2,1.2,0,0,0,-0.1,-0.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B77A44").s().p("AgUADQAIgOAZgIQAZgIgaAPQgZANgIAWQgHgFAIgPg");
	this.shape_6.setTransform(78.85,48.1,1.1999,1.1999,0,-32.6934,147.3066,-0.4,-0.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B77A44").s().p("AgUADQAIgOAZgIQAZgIgaAPQgZANgIAWQgHgFAIgPg");
	this.shape_7.setTransform(51.7,56.8,1.2,1.2,0,0,0,0.1,-0.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E9AF71").s().p("AAVAJQgJgGgMgBQgLABgJAGQgEAEgDAFQgCgFAAgFQAAgKAJgHQAJgIALAAQAMAAAJAIQAJAHAAAKQAAAFgDAFQgCgFgEgEg");
	this.shape_8.setTransform(70.5,64,1.1999,1.1999,-24.9069,0,0,0.2,0.3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgCAMQgEgDgCgFQgCgFABgFQABgGAEgBQAEgCADAEQAEADACAGQACAEAAAFQgCAGgEABIgCABQgDAAgCgDg");
	this.shape_9.setTransform(79.7033,54.9031,1.2,1.2,11.7186);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgJAdQgKgHgEgOQgEgNAEgMQAEgMAKgDQAJgEAJAIQALAIAEAOQAEANgEALQgDAMgKAEIgGAAQgGAAgIgFgAAAgXQgDABgBAGQgBAFACAGQACAFADACQAFAEADgCQAEgBACgFQAAgFgCgFQgCgGgEgDQgDgDgDAAIgCABg");
	this.shape_10.setTransform(78.8534,55.9678,1.2,1.2,11.7186);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgCAPQgGgEgCgGQgCgHABgGQACgGAEgCQAFgCAEAEQAFAEACAHQADAGgBAGQgCAGgFACIgCABQgDAAgDgDg");
	this.shape_11.setTransform(56.6976,61.775);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AgLAiQgMgIgEgRQgGgPAFgPQAFgPAMgDQALgFALAKQANAKAFAQQAFAQgFANQgEAPgMAEIgHABQgIAAgJgHgAAAgdQgDACgCAHQgBAGACAHQACAHAFACQAFAEAEgBQAFgCACgGQABgGgDgGQgCgIgFgDQgEgDgEAAIgCAAg");
	this.shape_12.setTransform(56.0803,63.0023);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#AC6E27").s().p("AAhgSIAAAhIhBAEg");
	this.shape_13.setTransform(52.225,64.4375);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#AC6E27").s().p("AgxgYIBjAAIAAAxg");
	this.shape_14.setTransform(81.2,57.2,0.6995,0.6995,0,-11.3168,168.6832,0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	// head
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#E9AF71").s().p("AgTAZQgIgKAAgPQAAgOAIgKQAKgKALAAQANAAAIAKIAFAHIgHAAQgRACgEAGQgFAGAAAIQAAAJALAOIAGAGQgFABgFAAQgLAAgKgKg");
	this.shape_15.setTransform(41.483,71.546,0.8,0.8);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F4C08B").s().p("AgYAfQgKgNAAgSQAAgRAKgOQAKgNAOAAQAPAAAKANQAKAOAAARQAAASgKANQgKAOgPAAQgOAAgKgOg");
	this.shape_16.setTransform(40,71.3,1.2,1.2,-20.7239,0,0,-0.3,-0.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#AC6E27").s().p("AjNDjQg0gXgFhzQgGhyA7hqQA6hqCigIQCigJAqAyQAoAyAHAmQAHAnglA1QgSgwgqggQgQBJh8AkQBIg1AIgaQhQA7hPALIAUhGQibBvBfDGQgVAKgWACIgEAAQgXAAgwgUg");
	this.shape_17.setTransform(55.9,49.1,1.2,1.2,0,0,0,-0.1,-0.1);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F4C08B").s().p("AgKElQh7gNg6hOQg7hPgPhJQgQhHAQhCQAoijDEgkIBUgGQBdgMAwAqQAwAqAABlQABBkgCAGQgDAGAVAqQATArgJA/QgIA+hMA0Qg8AphaAAQgXAAgYgDg");
	this.shape_18.setTransform(60.35,58,1,1,0,0,0,0.9,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15}]}).wait(1));

	// hat_back
	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FF9933").s().p("AniD2QgehnBwh9QByh8DFhkQDEhkCngRQCngSAnBMQAmBLhxB9QhwB8jLB1QjKB1irAcQglAGgeAAQhuAAgWhRg");
	this.shape_19.setTransform(48.9245,40.9693);

	this.timeline.addTween(cjs.Tween.get(this.shape_19).wait(1));

	// Layer_2
	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#F4C08B").s().p("AgdBCQgqgMgagYIgBhiQBZBFAzhJIAAAZQAVALAPAQQAbAagHAbQgIAbglAJIgLACQgLACgNAAQgVAAgagHg");
	this.shape_20.setTransform(66.3106,94.4809);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E2B281").s().p("AhFAlIgChkIAEgHICLAAIAABmQgbAnglAAQgiAAgrgig");
	this.shape_21.setTransform(63.375,83.912);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_21},{t:this.shape_20}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.head, new cjs.Rectangle(0,0,97.9,101.8), null);


(lib.hat_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00529D").s().p("AmsDlQEkldD5hUQEIhQA0CcQANBjjrApIgBgDQj7Arl8C0g");
	this.shape_2.setTransform(71.2238,32.8628);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#0074DE").s().p("AlmCKQAEgoALg/QAKg+AhhEQA8h8CJg9QCHg9CEAnQBJAVAyAtQAmAkAWAzQAIAPAFARQicB3jrBZQijA+igClQgIiNAEgng");
	this.shape_3.setTransform(45.55,31.65,1,1,0,0,0,0.5,-8.9);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hat_1, new cjs.Rectangle(9.1,8.8,105.10000000000001,63.60000000000001), null);


(lib.handcopy4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B0BEC5").s().p("Ai6FwQhNgZhAgsIgBgDQCvBACHAGQgvANgsAAQgoAAglgLgAh6DwQhXgnhRhkQCvCOCuAFQgqANgnAAQgzAAgxgVgAgXAfQhmgmhIhdQDMCPC7AbQh0gBhlgmgABRjfQh4gshHhvQC/CiD4AuQh/gJh5gsg");
	this.shape.setTransform(36.15,62.0385);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A5A5A5").s().p("AmOHuIAAgFIACgYIAHhLIAFggIAAAAQA/AsBNAZQBNAYBbgaQgFATgDAUIgBADQgFAvgJAeQhAARg3AAQhtAAhHhDgAmCFjQgxg8Aag8QAJgWAQgVQAGgIAagaIABgBIACgCQgCgGgGAFIgCABIAAgCQgch0AjgvQARgYAqgXIAJgFIAAAAIAIgXIADgIIABgCQgZhjBFhKQAbgdAfgRIACgFQBHBvB4AsQB5AsCAAJQj5gui/iiQAHgUgEgnQgGguA7hPQA6hPDAAeQARABAPAFQA1ALAoAVQBMAoAxBoQAxBngdA+QgeA+ggAQQghAPAAABIgEAGIAAABIAAALQgEBuhVA7QgcAUgiALIgUAGIgGAHIAEAJQAdBCgnAnQgmAlhXAkQiugFiuiOQBQBkBXAnQBXAmBegeIgNAFQAFAQAAAQQAAAshAAUIgFARQiHgGivhAgAhRBaQBlAmB0ABQi5gbjOiPQBJBcBlAng");
	this.shape_1.setTransform(41.9036,56.1405);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.handcopy4, new cjs.Rectangle(0,0,83.8,112.3), null);


(lib.handcopy3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DDDDDD").s().p("AijCLQgxg9gDgZQgDgaAOgzQAOg1BRgvQB0hEASAcQASAcgjAgIgDADQgPAOgTAKIAjgMIBEgTQAWgFAQgBQAggCAMAQIABABQARAZgHAQQgCAFgFAGQgHAHgMAHIg6APQASgCgXAJQgXAIBEgPQBEgOANAOQATASgKAUQgGAMgTAKIgFABIgdAKIhlAiQBvgRANgFQANgFACABIAEAEQAJAKAAAKIgBAHQgBAGgDAFQgEAIgUAKQgSAIgcAKQgeAJgoALQgyAOgrAAQhHAAg7gig");
	this.shape.setTransform(73.3381,61.2603);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjbDmQh9h0AAiBQAAiDBlhcQBjhbCMgBQBfBYhfBFQhEACgxAsQgzAuAABCQAABABzA/QByA/DagYQAPBgA3BSQg6ACg0AAQlaAAhshlg");
	this.shape_1.setTransform(34.5,38.1138);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DDDDDD").s().p("AhbBcQgmgmAAg2QAAg1AmgmQAmgmA1AAQA2AAAmAmQAmAmAAA1QAAA2gmAmQgmAmg2AAQg1AAgmgmg");
	this.shape_2.setTransform(31,13);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.handcopy3, new cjs.Rectangle(0,0,95,78.6), null);


(lib.handcopy2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FECC01").s().p("AiUEDQhzgMgJhSIAAgKIAAgDQgBhfA3hbQA3hcBpgiQBoghBqgXQBIgQAZgMQAPgIAJgKIggCrIgyEDQgKA1hsAaQhBAQhKAAQgoAAgqgEg");
	this.shape.setTransform(42.4273,36.5703,0.2831,0.2831,0,0,180);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FEE57B").s().p("AjEDPQALgwAYgtQA8hyAsgnQAngkA8gPIBzgdQA3gTAFgYQAMgegKgfQgKggg8gVQg8gVhNgEQhBgEhJAqQhJApggA4QggA5ghBgQghBegQBjQgrg7A3ifQBkkmCUgMQCSgLBVAXQBVAXAzAuIAJAKQA0A1AQA0QAQAygcAdQgKAKgPAIQgYAMhIAQQhqAXhpAgQhoAig3BcQg3BcAABfIAAADQgMhJAPhEg");
	this.shape_1.setTransform(44.5139,31.0984,0.2831,0.2831,0,0,180);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F8A300").s().p("AmyDhQAQhjAhhfQAhhfAgg5QAgg4BJgpQBJgqBCAEQBMAEA8AVQA8AVAKAgQAKAfgMAeQgFAYg3ATIhyAdQg9APgnAjQgsAog8ByQgYAtgLAwQgiAFgbAAQhBAAgXgggAECgYQAcgdgQgyQgQg0g0g1IgJgKIB5gLQAXgFAYAeQAHAIAIANQAgAzARBPQAQBOgJA9QgIA5jGADg");
	this.shape_2.setTransform(41.9817,29.8239,0.2831,0.2831,0,0,180);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E29500").s().p("AgODLQgphJgYhxQgZhvAHhUQAGhPAdgLIABAAIABAAIACgBIABAAIABAAQAggHAnBJQApBKAYBwQAYBwgGBTQgFBHgZARQgEADgFABIgGABQgfAAgkhEg");
	this.shape_3.setTransform(31.2313,28.0966,0.2831,0.2831,0,0,180);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FECC01").s().p("AmoIdQAGhTgYhxQgYhwgphKQgohJggAHIFth+ICcmOQAHghAdg2QAcg1BogmQBognB/AqQB/ApBDBpQBCBpgeBwIi/IWQg0Bvi3A2IpXCtQAZgRAFhHg");
	this.shape_4.setTransform(16.4153,17.8269,0.2831,0.2831,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.handcopy2, new cjs.Rectangle(0,0,54.9,44), null);


(lib.handcopy = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#43BD4C").s().p("AhPBcQgfgIgIgQQgJgUAUggQAlg7AagdQAageAkAAQAkAAAZAdQAaAdAMA0QAMA1gRASIgKAHQgUALgqAEQgPACgRAAQgoAAgvgLg");
	this.shape.setTransform(28.6586,16.4837);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFEE5C").s().p("ACyB6QgKgKgCgMQgEgfANg0QAFgWAJgaQAbhYAPgPQANgPApACIAHAAQhSB8AZCsQgogLgRgQgAheBkIABgSQADgXAKgeQAJgbAPghQAnhYAQgPQAPgPAoACIAGAAQhnB/AFCnQg4gRAAgegAkeBUQgPgkAcg8QAdg8AXgeQAWgdAggCQANgBANACQhkBlgKCLQgcgGgHgSg");
	this.shape_1.setTransform(30.7539,69.5386);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("ADHCYQgjgFgagHQgZirBSh8QAkAFAbAiQAeAmAlBNQAlBNgTAuQgPAihHAAQgZAAghgEgAhFCYQgngFgbgJQgFimBoh/QAkAEAWAjQAZAmAcBNIADAJQgMA1AEAfQABAMALAJIgFAJQgTAihGAAQgZAAgggEgAlcBkQAKiLBkhlQAQACAQAHQAaAMABA4QAAA3ADAdQgKAegDAWQgXASg+AIQgZAEgTAAQgSAAgMgDg");
	this.shape_2.setTransform(40.449,70.3678);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#13AA39").s().p("ADYGMQjfgYhwgKQhxgLhMg7QhMg8ARh5QARh5AagzQAbg0AUgLQgPggAggzQA8hgAqgvQAqgvA6AAQA6AAAoAuQApAuATBWQATBVgcAbQgGAGgJAGQCnCPBiC6QBXCkimAAQgVAAgZgCg");
	this.shape_3.setTransform(37.0656,39.8321);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.handcopy, new cjs.Rectangle(0,0,75.4,86), null);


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
	this.shape.graphics.f("#FF0000").s().p("AhjB9IAAiVQAAgpAdgeQAegdAoAAQAqAAAcAdQAeAeAAApIAACVg");
	this.shape.setTransform(9.35,10.3,1.1,1.1,0,0,0,-0.3,-0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F5BA6E").s().p("AgaETQgUgSgOghQgOghAFg5QgRgxgIhFQgDgXgBgbIgBgTQgDg+ACiaIABAgQABgXAGgDQAog8AoBHIABBFIABCCQABAoADAdQACAbADAUQAJA/ALAGIBPAjQAHAGgEALQgFALgTACQgSACgJgGQAFAPAEApQADAogjACIgEABQggAAgRgRg");
	this.shape_1.setTransform(-66.45,38.9,1.1,1.1,0,0,0,-75.1,0.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.hand, new cjs.Rectangle(-1.2,-3.3,28.7,73.3), null);


(lib.eye_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#C60011").s().p("AAABaQgLAAgJgIQgIgJAAgMIAAh5QAAgMAIgJQAJgIALAAIAAAAQAMAAAIAIQAJAJAAAMIAAB5QAAAMgJAJQgIAIgMAAg");
	this.shape_5.setTransform(14.925,35.55);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#20191B").s().p("AjCFkQhjg2gOiPQgMiOBRiTQBQiUB/hCQB/hBBjA2QBkA3AMCOQANCPhQCSQhRCUiABBQhEAlg9AAQgzAAgtgZg");
	this.shape_6.setTransform(25.4167,9.5126,0.1498,0.1498,0,0,180);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#ECE6E9").s().p("AqjJdQkXkXAAmLQAAlCC3j0QEkj5GMAAQG6AAE6E5QDXDYBDEVIAAAJQABGLkZEXQkXEYmMAAQmLAAkYkYg");
	this.shape_7.setTransform(15.0155,13.24,0.1498,0.1498,0,0,180);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D6D1D3").s().p("Ar0J4Qk6k5AAm7QAAm7E6k6QAighAkgfQi4D1AAFBQAAGLEXEYQEYEYGMgBQGLABEYkYQEYkYAAmLIAAgIQAeB9AACKQAAG7k5E5Qk6E6m7AAQm6AAk6k6g");
	this.shape_8.setTransform(16.2812,17.8794,0.1498,0.1498,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.eye_1, new cjs.Rectangle(0.3,0,31.999999999999996,44.6), null);


(lib.ear_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D6864E").s().p("AgIBnQgWgqAAg7QAAg7AWgrQAVgpANAPQAOAQgcAdQgaAegEAyQgCAxAVAaQAWAbgFAWQgCAIgEAAQgHAAgNgcg");
	this.shape_4.setTransform(20.3723,24.7174);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#915B35").s().p("AgLC9Qg1hMAAhrQAAhpA1hMQAYgkAfgTQAjAdgYBNQgmB4ARBOQARBPgQA4QgDAMgGAJQgUgQgRgZg");
	this.shape_5.setTransform(21.4559,24.85);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D6864E").s().p("AAeEAQhJAAg1hLQg1hMAAhpQAAhrA1hLQA1hMBuADQAhAAAUAMQAvAagbBVQgmB4ARBOQARBQgQA3QgFATgMAMQgXAYgyAAIAAAAgAA1i2Qg1BLAABrQAABpA1BMQASAZAUARQAGgKADgMQAQg3gRhQQgRhOAmh4QAYhNgjgcQgfATgZAkg");
	this.shape_6.setTransform(14.9569,25.6211);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ear_1, new cjs.Rectangle(0,0,29.9,51.3), null);


(lib.bodycopy7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#705B91").s().p("AgQBaQgkgBgagZQgagaAAgmQAAglAagaQAagZAkgBIAhAAQAkABAZAZQAbAaAAAlQAAAmgbAaQgZAZgkABg");
	this.shape.setTransform(115.5,80.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#564670").s().p("AAQBaQglAAgagaQgagaAAgmQAAglAagaQAagaAlAAIA6AAQgkABgaAZQgZAaAAAlQAAAmAZAaQAaAZAkABg");
	this.shape_1.setTransform(106.4125,80.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#9E659B").s().p("AgeAqQgbgRAAgZQAAgYAbgRQAagSAkAAQAOAAAMACQgWAEgRAMQgZARAAAYQAAAZAZARQARAMAWAEQgMACgOAAQgkAAgagSg");
	this.shape_2.setTransform(100.25,59.15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC83C8").s().p("AgmAqQgagRAAgZQAAgYAagRQARgMAVgEQAWAEARAMQAaARAAAYQAAAZgaARQgRAMgWAEQgVgEgRgMg");
	this.shape_3.setTransform(106,59.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3EDD76").s().p("AgmAqQgagRAAgZQAAgYAagSQARgLAVgEQAVAEARALQAbASAAAYQAAAZgbARQgRAMgVAEQgVgEgRgMg");
	this.shape_4.setTransform(122,59.175);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#32B25F").s().p("AgeArQgagSAAgZQAAgYAagSQAagRAlAAQANAAAMACQgXAEgRALQgZASAAAYQAAAZAZASQARALAXAEQgMACgNAAQglAAgagRg");
	this.shape_5.setTransform(116.25,59.15);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#A5A5A5").s().p("AjsElQg3htAHikQAJikAvh/QAwiACsAAQCrAAA+BwQA9BxAAClQgBClg9B6Qg9B6irAAQitAAg3hrg");
	this.shape_6.setTransform(110.5,73.65,0.8,0.8,-2.4707,0,0,0.9,0.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A5A5A5").s().p("AAhD5Qh8gOhwhNQhvhOhRgaQhZgcgWgmQgQgbAAhYIACgpQACgjABgJIABAAQC7AzDIAUQB1AMBpAAQBqAABwgSQBxgTBjhTIgUDwQgkAuiaBxQiJBkhzAAIgcgBg");
	this.shape_7.setTransform(86.725,146.9734);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A5A5A5").s().p("AglBzQibgWhugxIBFirQBAA1CJARQCHARBKgLQBJgLAkgPIARC4QgVAGgZAEQg8ALhGAAQhMAAhYgNg");
	this.shape_8.setTransform(93.05,12.8136);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#B0BEC5").s().p("AjRK3Qh5ghhig+Qhig+gcjgQgbjgARjyQASj0CyiiQBahTBqgpQBmgnBzAAQDsAABmCbQAXAkAwBQQAvBRA3FWQA2FWiIDGQiJDHjUAIQgrACgnAAQiaAAhigbg");
	this.shape_9.setTransform(87.1294,81.4701);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4D71BF").s().p("Al5LGQjGAAAXjaIBswrQAOiGCWAAII5AAQCWAAANCGIBmQrQAUDajGAAg");
	this.shape_10.setTransform(55.5765,82.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy7, new cjs.Rectangle(0,0,144.3,172), null);


(lib.bodycopy6 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFDFE7").ss(1,1,1).p("AlVA0QE3iNF0A0");
	this.shape.setTransform(91.225,12.2487);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AllAAIAhgNIARAiQC3hPDagIQBigCBqARQAHgPgHgNQAEgBAUADQApAbgCApQl0gzk3CMQgxgjAOgtg");
	this.shape_1.setTransform(89.323,9.4171);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFEAEE").s().p("Ak5GGQjMi2gmiqQhNluHGiwQHFiwhoEXQhpEXEbD1QFuE9j3CGQpAgCjNi2g");
	this.shape_2.setTransform(62.3226,72.346);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BD758C").s().p("Aj4iTQB0DtF9g5QglBEgaAbQg/AUg3AAQjTAAhpkng");
	this.shape_3.setTransform(176.45,99.227);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#817074").s().p("AgQAzQgIgVAAgeQAAgdAIgWQAJgUAMgBQAMAAAIATIgBACQgJAWAAAdQAAAeAJAVIABADQgIASgMAAQgMABgJgWg");
	this.shape_4.setTransform(226.5,70.25);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgUAtQgEgLgCgLIAbgVIgbgbQACgKAEgJQAIgSAMAAQALAAAIASQAIATABAZIAAAKIgBAAQgCAWgGANQgIASgLAAQgMAAgIgSg");
	this.shape_5.setTransform(181.3,54.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#BD758C").s().p("AgoAcQgIgQAHgQQAGgSARgJQASgJARAFQASAEAIAQQAIAPgQAAQgPAAgQAMIgZAWQgEAEgEAAQgGAAgFgKg");
	this.shape_6.setTransform(176.2341,36.001);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AggBKQgPgfAAgrQAAgrAPgeQAOgfASAAQAUAAANAfQAOAeABArQgBArgOAfQgNAfgUAAQgSAAgOgfg");
	this.shape_7.setTransform(179.7,54.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#B0999F").s().p("AgzAHQAAiHAahgIACgGQBFAWAGDXQAGCshVA0QgYhdAAiDg");
	this.shape_8.setTransform(226.2415,69.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFDFE7").s().p("Ai/DwQgliDg+iQQg+iRAthTQAthTC2AsQC1ArBtgjQALgEALAAQBXABAHEFQAGDLhnAwQguAVhCgJQjZgdgbBWQgLAjgMAAQgTAAgWhPgADfkMQgaBgAACIQAACCAYBdQBWg0gGirQgGjYhGgXIgCAHg");
	this.shape_9.setTransform(201.308,74.1868);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFDFE7").s().p("ArcIlQkojbgGk9QgGk8EujvQBmhRByg1QAbgNAdgMIARAjQC7hQDbgHQBhgDBnARQAHgNgHgPQAZADAlAHQEBAyDiCZQFPDjgCFBQgBFAlNDjQlODjmRAAQmSAAkojbg");
	this.shape_10.setTransform(103.4945,78.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy6, new cjs.Rectangle(0,1.4,234,153.6), null);


(lib.bodycopy5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#336DF8").s().p("AEvChQiDgKjDgGQjDgFhhAJIingDIgDgBIgHk2IPTAGIAGFFg");
	this.shape.setTransform(13.9715,52.6505,0.283,0.2829,0,0,180);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3333FF").s().p("AkDAvIARkaIHiCiIANAAIAHE1g");
	this.shape_1.setTransform(35.0931,50.0545,0.283,0.2829,0,0,180);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0000").s().p("ADrNMIniiiIBi31IFnAmIgFABIArZwg");
	this.shape_2.setTransform(34.9515,24.0803,0.283,0.2829,0,0,180);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#761526").s().p("AC1AVQm9gHgsAFIlogmIPOgHIFrA1InogGg");
	this.shape_3.setTransform(20.2549,0.7516,0.283,0.2829,0,0,180);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF1526").s().p("AnUM3Igr5wIAFgBQAsgEG+AHIHnAGIAJAAIAgZug");
	this.shape_4.setTransform(14.665,24.6778,0.283,0.2829,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy5, new cjs.Rectangle(0,0,42.5,57.4), null);


(lib.bodycopy4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007A48").s().p("AilBKIgEiBIBTBCIBGhBIAKCMgAAkg2IBDA6IAyg5IARB7Ih7ALgAiphTIAAgCICYADIAAACIhGBAgAAihOIgBgCIB1ADIAAACIgyA3g");
	this.shape.setTransform(34.75,31.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#064E2B").s().p("AgwHmQiDgxgfgiQgfgigGgDIAIgLIgIALIAAAAIgBABIAAACIAAgBIAAAAQgogUgpAAIABgDQAMgtANhSIAOhaIgCAAIAHg1QAOlVAphhQAyhSAngPQCag7CjBGIBDFTQAMBUAKB/IADAbIgEhHQADAfAHAeIA3DPIhYADQgMAdgRAaQg1BQh/AZg");
	this.shape_1.setTransform(32.975,48.7746);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy4, new cjs.Rectangle(0,0,66,97.6), null);


(lib.bodycopy3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D36900").s().p("AllB4IAAjvILLAAIAADvg");
	this.shape.setTransform(53.1742,64.648,1.4875,1.4873);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AA5500").s().p("AllANIAAgZILLAAIAAAZg");
	this.shape_1.setTransform(53.1742,44.9413,1.4875,1.4873);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D36900").s().p("AhAAtIAAhZICBAAIAABZg");
	this.shape_2.setTransform(9.8764,36.3969,1.4875,1.4873);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgFAFQgCgCAAgDQAAgCACgCQACgDADAAQADAAACADQADACAAACQAAADgDACQgCADgDAAQgDAAgCgDg");
	this.shape_3.setTransform(88.4931,22.6912,1.4873,1.487);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgRASQgIgHAAgLQAAgKAIgHQAHgIAKAAQALAAAIAIQAHAHAAAKQAAALgHAHQgIAIgLAAQgKAAgHgIgAgKgKQgCACAAADQAAADACACQACACAEAAQADAAABgCQADgCAAgDQAAgDgDgCQgBgDgDAAQgEAAgCADg");
	this.shape_4.setTransform(89.2739,23.5834,1.4873,1.487);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgaAbQgLgLAAgQQAAgPALgLQALgLAPAAQAPAAAMALQALALAAAPQAAAQgLALQgMALgPAAQgPAAgLgLg");
	this.shape_5.setTransform(89.2309,23.558,1.4873,1.487);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgFAkIAAhHIALAAIAABHg");
	this.shape_6.setTransform(130.7215,34.7504,1.4875,1.4873);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgPAbIAAg2IAfAAIAAA2g");
	this.shape_7.setTransform(130.2,34.6,1.4875,1.4873,0,0,0,-0.3,0);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D36900").s().p("AiEB4IAAjvIEJAAIAABsIgCAAIAACDg");
	this.shape_8.setTransform(85.4442,25.8883,1.4873,1.487);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#AA5500").s().p("AiEAMIAAgXIEJAAIAAAXg");
	this.shape_9.setTransform(85.4442,6.185,1.4873,1.487);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#D36900").s().p("AAfAQIAAgfIA3AAIAAAfgAhVAQIAAgfIA3AAIAAAfg");
	this.shape_10.setTransform(85.2583,2.3559,1.4873,1.487);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D36900").s().p("Ag0A2IAAhrIBpAAIAABrg");
	this.shape_11.setTransform(114.5745,35.8114,1.4875,1.4873);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#AA5500").s().p("AhABCIAAiDICBAAIAAAZIhpAAIAABqg");
	this.shape_12.setTransform(112.7151,33.9522,1.4875,1.4873);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D36900").s().p("AgaAQIAAgfIA2AAIAAAfg");
	this.shape_13.setTransform(114.6441,21.7398,1.4875,1.4873);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D36900").s().p("AgOA2IAAhrIAdAAIAABrg");
	this.shape_14.setTransform(126.4607,35.7915,1.4875,1.4873);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#AA5500").s().p("AgaBCIAAiDIA2AAIAAAZIgeAAIAABqg");
	this.shape_15.setTransform(124.6012,33.9324,1.4875,1.4873);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy3, new cjs.Rectangle(0,0,133.1,82.5), null);


(lib.bodycopy2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#77AA39").s().p("AAOHpQh+gSlfg+IjCggQiogkAAgtQAAgRAygZIBcAPQFfA+B/ASQCbAVBwAAQBdAAAqgGQBogQBOg5QDjimAAnyIgChUIgDg0IAdAHQAaAHAaANQAzAZBVA/IAAAAQADAFADBIIACBUQAAHyjjCmQhOA5hoAQQgqAGhdAAQhxAAibgVg");
	this.shape.setTransform(82.575,51.5625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#13AA39").s().p("Ah4GmQh/gTlfg9IhcgPQAdgOAtgRQCxg8BsgsQEsh5BAgfQBwgzApgwQAsg0BFheQA/hXAfgjQBnhzCIAAQAbAAAbAFIADA1IACBUQAAHyjjClQhOA5hoAQQgqAHhdAAQhxAAiagVg");
	this.shape_1.setTransform(74.0875,44.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_2.setTransform(107.1431,20.8,1,1,-31.4475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_3.setTransform(97.6431,33.3,1,1,-31.4475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_4.setTransform(85.0753,42.2669,1,1,-10.7251);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_5.setTransform(71.5477,48.7131);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_6.setTransform(58.0478,54.2131);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_7.setTransform(43.0478,60.2131);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_8.setTransform(27.0478,65.7131);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#43BD4C").s().p("AhRAkQgYg4AbgeQAbgfAvAkQAuAjAfAKQANADAIAHIigA3QgIgOgHgPg");
	this.shape_9.setTransform(12.0478,72.7131);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy2, new cjs.Rectangle(0,0,165.2,102.6), null);


(lib.bodycopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgiBcQAVhAgagxQgZg0AmhCQATghAWgZQAQApALBBQAVCDghBDQgIASgIAMIg/A8QAKhYAFgRg");
	this.shape.setTransform(47.8052,32.8397,1,0.7614,0,-16.4375,163.561);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AghBdQAVhAgagyQgag0AmhCQATghAXgZQAQApAKBBQAVCDggBDQgJASgIANIg/A7QAKhYAGgQg");
	this.shape_1.setTransform(36.8496,38.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AggAjQgOgPgBgUQABgUAOgPQAOgOASAAQATAAAOAOQAOAPABAUQgBAUgOAPQgOAPgTAAQgSAAgOgPg");
	this.shape_2.setTransform(39.15,20.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgRAVQAhhphIADQAHgUAfgBQAmgBAYAPQAYAOgTBGQgSBFgpAfQgJAHgGAAQgSAAAahSg");
	this.shape_3.setTransform(45.3417,10.2993);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AA6BgQhagKhAgeQhAgfgUgsQgJgrA9gWQA+gXABADQABADgFAXQgGAYBfA2QBgA2A+AoQALAKgUABIgCAAQgVAAhYgJg");
	this.shape_4.setTransform(22.2187,12.2747);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9933").s().p("AAgEKQgRkOikkFQA2AFAdAWQAiAdAaAwIBGCRQBJCUAJAkQAKAlgTAbQgSAcgfAEQgUACgSAAIgSAAg");
	this.shape_5.setTransform(55.7112,28.3833);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9933").s().p("ABkE0QgegCgvgJIgigHQgzgKgYgIQgMgEgFgDQgMgHgXgLQgQgNAMgiQAJgaAPhEQA8gFASgeQARgfAIgcQAIgcgJgcQgIgZgjhDQgSgigXg/QAIgRAhgTQAhgTAsgTQAMAtAMAVIAMAWQARAfAPAfQA+CIAABbQAACHgGApQgJA+gfAAIgCAAg");
	this.shape_6.setTransform(13.4,35.15,1,1,0,0,0,-1.4,1.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFCC00").s().p("AhLAnIgJgrQgJgqAqgJIBLgQQAqgJAJAqIAKArQAIAqgqAJIhLAQIgOACQgdAAgIgjgAAKgcIgeAGQgQAEADARIAEAQQADARARgEIAegGQAQgDgDgRIgEgRQgDgOgMAAIgFABg");
	this.shape_7.setTransform(46.3663,58.1079);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AkOA0IgJhcQFZAlDThDQAEAlgBA9QiGAriqAAQhyAAiEgTg");
	this.shape_8.setTransform(33.4196,57.0306);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#3366CC").s().p("AkMhmIgGgSQFFAwDghHQABDVhzAlQhuAlhRAAQjVAAgZj2g");
	this.shape_9.setTransform(33.8751,74.2676);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF0000").s().p("AkID5IgckbQAQiYBrg5IAQgDQBtgQBfABIA5AEIgBABIAPAFIAEACQB0ALAyG/IABAKQiJArjAAAQhpAAh7gNg");
	this.shape_10.setTransform(31.875,28.0385);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy, new cjs.Rectangle(0,0,70.7,88.7), null);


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

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#55FF00").s().p("AgQAcIgeg2IBCAAQALAAAIAHQAIAIAAALQAAALgIAJQgIAHgLABg");
	this.shape.setTransform(106.2375,98.55,1,1,0,0,180);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3DB700").s().p("AgWAcQgMgBgIgHQgHgJgBgLQABgLAHgIQAIgHAMAAIAqAAIAfA2g");
	this.shape_1.setTransform(112.95,98.55,1,1,0,0,180);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#55FF00").s().p("AgQAcIgeg2IBCAAQALAAAIAHQAIAIAAALQAAALgIAJQgIAHgLABg");
	this.shape_2.setTransform(144.7625,98.55);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3DB700").s().p("AgWAcQgMgBgIgHQgHgJgBgLQABgLAHgIQAIgHAMAAIAqAAIAfA2g");
	this.shape_3.setTransform(138.05,98.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF6600").s().p("AgFEzIiUoWQG3AbFrhrQBAAkheA2QmQCXgeF1gAjXEzQg3kbjpiVQjqiVBWgWQDdAuDMARICVIcg");
	this.shape_4.setTransform(141.0249,112.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A9F6F6").s().p("ABzB+QgfgUgBhHQAAhJATgmQAZgyA7AAQBpAABjBMQAlAeAZAeQAYAeAAAPQAAARgEAJQgGAQgUAMQg1AhieAAQheAAgagQgAnKBrQgQgLAAgYQgBgPALgfQAThJA2gzQAugrAgAAQAMAAAHAJQAKALAAAYQgBBygMA1QgQA5giAAQhTAAgcgUg");
	this.shape_5.setTransform(126.85,41.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#71F6F6").s().p("AhiD0QhAgnAAiPQAAiTAmhMQAxhkB3AAQDRAADFCZQBMA7AxA+QAuA7AAAfQAAAhgHASQgMAhgnAYQhrBCk8AAQi5AAg1ghgAA0hMQgTAmAABJQAABHAfAUQAbAQBdAAQCeAAA2ghQATgMAHgQQADgJAAgRQAAgPgXgeQgZgeglgeQhkhMhoAAQg8AAgYAygApLDeQghgXAAgvQAAgeAUg+QAoiTBthnQBahWBBAAQAYAAAOASQASAWAAAwQABDmgbBpQgeBzhFAAQilAAg5gogAm5hiQg2AzgUBJQgKAfAAAPQAAAYAQALQAdAUBTAAQAiAAAPg5QANg1AAhyQAAgYgJgLQgHgJgNAAQgfAAguArg");
	this.shape_6.setTransform(131.9,41.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#3DB700").s().p("ACQGGQiYgEg9gIQg9gIiDgNQh7gMgpgJQifgkhDgUQiFgqgQgnQAJhkA8hwQA8hyCwiEQCwiFD4ACQD3ACB0AyQB0AxCbBrQCIBxA0BeQAqBOAIBeQgOAUhkA1Qh1A9iIAgQh5AciGAAIgjgBgAifiyQgmBMAACTQAACPBAAnQA1AhC5AAQE8AABrhCQAngYANghQAGgSAAghQAAgfgug6Qgxg/hMg7QjFiZjRAAQh3AAgxBkgAnmjPQhtBngoCTQgUA+AAAeQAAAvAhAXQA5AoClAAQBGAAAdhzQAbhpAAjmQAAgwgSgWQgPgSgYAAQhBAAhaBWg");
	this.shape_7.setTransform(135.3625,42.7218);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#55FF00").s().p("AsiEvQAAh8A/hyQA9huBvhVQDsi2FLAAQCgAACBAqQB3AoCgBwQCDBsA0BeQA0BiAAB8QAAACgCADQgIhegqhOQg0hfiIhwQibhrh0gxQh0gyj3gCQj4gCiwCFQiwCEg8BxQg8BxgJBkQgCgFAAgFg");
	this.shape_8.setTransform(135.375,31.3125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFF66").s().p("AglAUQAAg+AVg2IAFgJIANgWIAEAFQAPAYAIAdQAJAfAAAlQAAAsgNAkIgFAIQgSAcgVANQgSgzAAg5g");
	this.shape_9.setTransform(265.75,94.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFCE3E").s().p("AAUAnQAAglgJgeQgIgdgPgYIgDgFIgOAWIgFAIQAIgVAMgUIAOgWIACAFQAQAYAIAdQAJAfAAAlQAABBgcAwQANgkAAgtg");
	this.shape_10.setTransform(267.5625,90.7875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF3300").s().p("A0nGaQhOhCAAiGQAAgvAXhnQAgjDCpiMQBFg5BFgnQBEgnBGgcQBGgdIugFIJWgEQG6AAE0ClIARAKIACAAQgLAXgHAYQgLApAAAuQAAB+BWBbIAOAOIABABIAGAFQAVAUAXAPQgQgYgKgZIgHgQQAXgMASgcIAEgHQAcgwAAhCQAAglgJggQAiAgAbAjQBWBxAACCQAAAVgCAUQgDApgLAkQgZBWhEA2QhqBVjIAAQhfAAn4gGQn4gFiSAAQiFAAj4AMQj3ANi0AAQilAAhQhDg");
	this.shape_11.setTransform(145.025,103.625);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#3DB700").s().p("AAKC2IgGgGIgBgBIgNgOQhWhcAAh9QAAgtALgqQAHgYALgWIAAgBQA7g1BpA8QgWAXgRAYIgOAWQgMAUgIAVQgVA2AAA+QAAA6ASAzIAGAQQALAZAPAXQgWgPgVgTg");
	this.shape_12.setTransform(261.65,92.4921);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#39A589").s().p("AhoAvIAAhdIDRAAIAABdg");
	this.shape_13.setTransform(10.5,146.05);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#3DB700").s().p("AgxBQIgMikIB8AAIhFCpg");
	this.shape_14.setTransform(13,95.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.body, new cjs.Rectangle(0,0,284.9,151.3), null);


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
	this.shape.graphics.f("#064E2B").s().p("AkYCAQhfgChjgiQhjghAAgvIgCg7QACAQAAgaQAAgSADAKQgBAHADAHQAIAlBLAgQBLAhBxAEQByADA6gJQA6gKBJgfQBKgdDKgLQDLgMAughQAvgigIgQIAEAGIACA2QAAAlg0AZQg9AciCAKQj8AUhCAdQhDAehDAJQg5AHhNAAIgbAAg");
	this.shape.setTransform(57.6,21.0113);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#007A48").s().p("AkoCEQhygDhLghQhLgigIglQgDgGABgHQABggBKgpQBZgyF3AWQCPgGAsgSQAtgTBHAAQB9AABaAeQBCAXASAdQAHARguAhQgvAhjKALQjKALhLAfQhJAfg6AJQgqAHhIAAIg5gBg");
	this.shape_1.setTransform(57.5979,13.2971);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.base, new cjs.Rectangle(0,0,115.2,33.8), null);


(lib.arm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#007A48").s().p("AiLBpQgJgSAFgcQCGl+AXgSQAYgTAdAKQAVAIARANQAJAHAIAJQA+BFhjCxQgaAwguBfIAGAQIBfDSIiAA0QhEiBg5h4g");
	this.shape.setTransform(14.5696,35.4526);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#007A48").s().p("AAABtQgLgFgOgsQgCgHgCgGIgCgGIgFgCIABABIgFA8QgHADgIgFQgKgGABgwQgBgFgMgNQgMgNgDgNIgHgdIgDgBQAKg1A8gWIgCgDQAPAAAKADQAJADAGAEIAJAFIANABQAvAEAGAKQAFAJgFAIIgygDIAAACQAJAPgBASIABABIgBAAIgBAKIBBAsQAAAIgKAFQgJAEgogZIgLgFQgBAFgEAEIAAABIADABIAoAtQgBAJgLACQgLADgjghIgJgIIgEgGIgBABIAPBEQgEAEgGAAIgEAAg");
	this.shape_1.setTransform(29.1,77.895);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#064E2B").s().p("Ag9gNIBbgrIAgAnQg8AWgJA1QgDgYgzgvg");
	this.shape_2.setTransform(19.6,69);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.arm, new cjs.Rectangle(0,0,39.4,88.9), null);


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



(lib.coin = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFB945").s().p("AgGB/IAAgZIBPAAIAAAZgAhIh8IAGgCIAMAsIAwgLIAAAZIgwALg");
	this.shape.setTransform(28.9,34.3875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6600").s().p("AgJB/IAAiqIAAgZIgxAMIgLgtIBHgaIBEAAIAAD+g");
	this.shape_1.setTransform(29.2125,31.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFB945").s().p("AgIAWIh4CmIBwirIixBmICthuIjMAWIDKgfIjDg+IDGA2IiYiIICeCBIhUi7IBcC3IAAjNIAJDNIBTi8IhLC/ICYiJIiSCQIDDg/IjABIIDMAUIjMgMICxBmIi2heIB5CmIiAigIArDIIg0jGIgpDIg");
	this.shape_2.setTransform(31.475,29.85);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFB945").s().p("AjXC2QhZhZAAh9IAAgNQAEB2BVBUQBaBaB9AAQB/AABZhaQBVhUAEh2IAAANQAAB9hZBZQhZBah/AAQh9AAhahagACWi3Qg9g/hZAAQhXAAg/A/Qg6A6gEBQIgBgMQAAhZA/g+QA/g/BXAAQBZAAA9A/QA/A+AABZIAAAMQgEhQg7g6g");
	this.shape_3.setTransform(30.5,36.325);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9900").s().p("AiWCLQg2g2gHhIIgBgNQAEhPA6g6QA/g/BXAAQBZAAA9A/QA7A6AEBPIgBANQgIBIg2A2Qg9A+hZAAQhXAAg/g+g");
	this.shape_4.setTransform(30.5,31.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF6600").s().p("AjXDXQhVhUgEh2IAAgNQAAh+BZhZQBahZB9AAQB/AABZBZQBZBZAAB+IAAANQgEB2hVBUQhZBah/AAQh9AAhahagAiWiWQg/A/AABXIABANIABAMQAHBJA2A1QA/A+BXABQBZgBA9g+QA2g1AIhJIABgMIAAgNQAAhXg/g/Qg9g/hZABQhXgBg/A/g");
	this.shape_5.setTransform(30.5,30.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.coin, new cjs.Rectangle(0,0,61,63.5), null);


(lib.cloudsEyeCenter = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgOAZQgGgLAAgOQAAgNAGgLQAGgKAIAAQAJAAAFAKQAHALAAANQAAAOgHALQgFAKgJAAQgIAAgGgKg");
	this.shape.setTransform(3.4,4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333366").s().p("AghAuQgOgSAAgcQAAgaAOgTQAOgUATAAQAUAAAOAUQAOATAAAaQAAAcgOASQgOAUgUAAQgTAAgOgUg");
	this.shape_1.setTransform(4.8,6.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cloudsEyeCenter, new cjs.Rectangle(0,0,9.6,13.2), null);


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


(lib.bot = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AhzktIAFAAIDiIHIjYBUg");
	this.shape.setTransform(239.05,30.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#003E5E").s().p("Ax2C0IAAlnMAjtAAAIAAFng");
	this.shape_1.setTransform(114.25,18);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bot, new cjs.Rectangle(0,0,250.7,60.5), null);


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


(lib.armRight = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F11628").s().p("AhMCdQgEghAigcIABgBIBBhPQADgDAAgDQAAgEgDgDQgCgCgDgBQgEAAgDABIgIAEIgBABIgpAkIAAAAQgxAlgpAPQgQAGgJgEQgIgFgCgOIAAgCQgKgeAlgbIAAgBIBThGQADgCAAgEQABgEgDgDQgCgDgDgBQgEgBgDACQgcANgYASIAAAAQhFAxgQABQgJgCgBgZIAAAAQgEg4BCgtQBUg7BVAAQBUgBA6A2QA7A2AABMQAABMg7A1QgjAhgfAFQgQgEgEgKQgDgMANgVIAAAAQANgXAZgZQADgDAAgEQAAgDgCgDQgCgDgEgBQgDgBgEACQgcAPgYAWIABAAQhHA+gaALQgFACgEAAQgOAAgNgTg");
	this.shape.setTransform(22.69,30.2403);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0000FF").s().p("Ag+AyQgPgTALgfQALgdAegYQAKgHAKgGQBGACAGBPQgKAMgOAMQgeAYggADIgJABQgZAAgNgRg");
	this.shape_1.setTransform(39.2088,15.7766);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#9A4B86").s().p("AgGBOQgdgNgTggQgUggADggQABgUAIgMQADgEADgCIAFgEIACgCQAUgLAVAEQAIABAHADQAeAOATAgQATAggDAfIAAAAQgCAUgJANQgFAGgGAFIgEACQgMAHgNAAQgNAAgOgGg");
	this.shape_2.setTransform(41.4253,14.4173);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AADgCIgDAEIgCABg");
	this.shape_3.setTransform(53.125,16.2875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF7CDE").s().p("AgBBbIAAgBQACgggSgfQgTgggegNQgIgEgIgBQgVgEgUAMIgBABIA5guIAEgEIAHgGIABAAIAogfQA/g0A0BKQAxBGgwAoIg3AtIgGAFIgBAAIgBABIgyApQAJgNACgTg");
	this.shape_4.setTransform(48.8037,8.4558);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.armRight, new cjs.Rectangle(1.1,-3.9,60.199999999999996,51.8), null);


(lib.armLeft = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FF7CDE").s().p("Ah7AvIB7ivQB5AZADBnIiYCBg");
	this.shape.setTransform(2.7,34.0875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0000FF").s().p("AhhAJQA/g+AOgLQAdgYAhgEQAggEAPAUQAPATgKAfQgLAdgfAYIhLBDQg2gkgUgxg");
	this.shape_1.setTransform(9.775,28.2234);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F11628").s().p("AhQB9IAAgBQgmgZgDgyIAAAAQgEgyAkgxIAAAAQAkgyBCgbIAAgBQAPgHAOgCIAAAAQAdgHASAPIAAAAQAJAHAAADQgHAJg3AXQgUAHgSALQgEACgBAEQgBADABAEQACADADACQADACADgCIBKgWIABAAQAagLALANIACABQADAEABAEQgBAGgLAIIAAABQgZASgnAPIglAMIgCABIgGACQgCACgCADQgBAEABADQACAEACACQADABAEAAIBGgMIACgBQAZgIAPAKQAEAPgKAIQgRALg+AVQgWAFgUAMQgDACgCAEQgBADACAEQABADADACQAEACADgBQAXgGASAAIAAAAQANAAAFADQACAFgEAIQgPAPgfAKIgNADIABAAQgNACgMAAQgdAAgZgPg");
	this.shape_2.setTransform(26.15,11.8,1,1,0,0,0,0.6,-3.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.armLeft, new cjs.Rectangle(-9.7,1,47.5,46.1), null);


(lib.wheelSpinning = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.wheel();
	this.instance.setTransform(33.5,33.5,1,1,0,0,0,33.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheelSpinning, new cjs.Rectangle(0,0,67,66.9), null);


(lib.wheel_spinning = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.wheel_1();
	this.instance.setTransform(30.85,30.9,1,1,89.9948,0,0,31.1,31.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheel_spinning, new cjs.Rectangle(-1,-0.7,63.2,63.300000000000004), null);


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


(lib.teeth = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#72000A").s().p("AgNANQgFgFAAgIQAAgHAFgGQAGgFAHAAQAIAAAFAFQAGAGAAAHQAAAIgGAFQgFAGgIAAQgHAAgGgGg");
	this.shape.setTransform(7.25,37.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E00014").s().p("AgbBIQgMgMAAgQIAAhXQAAgQAMgMQAMgMAPAAQARAAALAMQAMAMAAAQIAABXQAAAQgMAMQgLAMgRAAQgPAAgMgMg");
	this.shape_1.setTransform(7.1,32.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCCCCC").s().p("AmMBVQgVgXgCgdQgBgIABgIQADAeAUAZQAUAYAPgJQAPgKASgKQARgJACgSQAHAcgYAJQgbALgLAKQgDADgEAAQgJAAgQgQgAkgApQgNgQgCgcQgBgJABgJQADAZAKATQALATATABQATABAbgFQAbgFgBgXQAJAdgbAFIgzAJIgGAAQgOAAgLgNgAiiAgQgOgNgEgdQgCgVABgSIABARQAEAdAOAVQAPAVAWgGQAXgHADgdQACAMgCAJQgEARgWAFIgLABQgPAAgLgJgAhEAWQgQgTgEgcQgDgWACgSIADAdQACAUAQAYQARAZAUgNQAVgNAAgkQAFAXgCAIQgDASgWAKQgHAEgHAAQgMAAgKgMgAAfASQgRgFgOg1QgIgjACgZQACARAEAVQAOA1ANALQAMAMAWgGQAXgFANgTQANgTABgaIADATQABAZgQARQgQAQgSADQgIACgHAAQgKAAgJgDgACPAAQgMgSgFgkQgDgYABgVIACAXQAFAkAMAWQANAWAfgGQAfgHAAg1IAAgBIABAEQAFAjgCAFQgEAUggAJQgKACgIAAQgRAAgIgMgADwgSQgFgdABgiQABAVAHAiQAHAhAogHQAngIABg+IAAgCIABAPIABAlQgCAWgqAFIgLABQggAAgGgagAFigbQgEgXABgcQABAPAEAdQAFAeAegRQAfgSgEg5IABAKIAAAFIAAgEIAAAGIABASIAAAfQgCAVgdAFIgIABQgWAAgFgYg");
	this.shape_2.setTransform(58.6537,26.3097);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AmMBxQgUgZgDgeQADgTANgRQASgYASAFQASAGALAMQAKALAPAmIAEALQgCASgSAKQgRAJgPAKQgEADgFAAQgLAAgPgSgAkEBUQgTAAgLgUQgKgTgDgaQACgQAIgMQANgTAVAEQAUADAOAJQANAIATAqIAFAOQABAYgbAEQgYAEgRAAIgFAAgAiiA7QgOgVgEgeIgBgPIABgOQAEgXANgEQANgDASAUQARAUAKAbQAEAMACAKQgDAegXAGIgKACQgQAAgLgRgAhEAxQgQgZgDgUIgCgbIABgOQAEgXANgEQANgDASAUQARAUAKAbQAEAMgBAAQgBAlgUANQgHAEgGAAQgNAAgLgRgAAbArQgNgMgOg0QgFgUgBgSQACgOAEgLQANggAiAOQAhAOARAfQANAaAAALQAAAagNATQgNATgXAGQgHACgGAAQgNAAgIgJgAD0APQgIgigBgVIABgGQABgmAIgVQAIgWAOgCQANgCAXAeQAWAfAFAiIABAHQgBA+goAIIgNABQgbAAgGgbgACPAXQgMgXgFgjIgCgXIACgUQAFgdAQgEQAPgEAVAZQAVAZALAiIACAEIABAHQgBAzgeAHQgIACgGAAQgUAAgKgRgAFkAHQgEgdgBgPIABgMQACgkAGgTQAFgTALgGQALgGAPAcQANAYADAcQAEA5gfARQgLAGgIAAQgNAAgDgSgAGjgoIAAgEIABAMg");
	this.shape_3.setTransform(58.675,22.1718);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E00014").s().p("An2g3QIDiEHQAEQAbBXgCBgQntAcneCcQgfiNgChig");
	this.shape_4.setTransform(50.257,18.3694);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// eye_right
	this.eye_right = new lib.eye_1();
	this.eye_right.name = "eye_right";
	this.eye_right.setTransform(42.15,8.85,1,1,-15.1941,0,0,16.1,42.2);

	this.timeline.addTween(cjs.Tween.get(this.eye_right).wait(1));

	// eye_left
	this.eye_left = new lib.eye_1();
	this.eye_left.name = "eye_left";
	this.eye_left.setTransform(65.15,5.9,1,1,0,0,0,15.6,40.8);

	this.timeline.addTween(cjs.Tween.get(this.eye_left).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.teeth, new cjs.Rectangle(0,-36.1,100.7,77.4), null);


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
	this.instance = new lib.arm();
	this.instance.setTransform(47.45,134.05,1,1,-25.4827,0,0,17.3,44.9);

	this.instance_1 = new lib.guitar();
	this.instance_1.setTransform(99.7,145.7,1,1,0,0,0,78.4,52.3);

	this.instance_2 = new lib.headcopy2();
	this.instance_2.setTransform(46.6,44.95,1,1,0,0,0,35.8,38.2);

	this.instance_3 = new lib.neck();
	this.instance_3.setTransform(50.75,83.55,1,1,0,0,0,10,12.5);

	this.instance_4 = new lib.bodycopy4();
	this.instance_4.setTransform(50.25,132.4,1,1,0,0,0,33,48.8);

	this.instance_5 = new lib.arm();
	this.instance_5.setTransform(90.7,117.8,1,1,-53.9766,0,0,17.2,45);

	this.instance_6 = new lib.legright();
	this.instance_6.setTransform(43.45,163.2,1,1,6.2293,0,0,25.2,9.2);

	this.instance_7 = new lib.legleftcopy();
	this.instance_7.setTransform(69.05,200.35,1,1,0,0,0,33.6,47.5);

	this.instance_8 = new lib.base();
	this.instance_8.setTransform(57.6,250.7,1,1,0,0,0,57.6,16.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,178.1,267.6), null);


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
	this.instance.setTransform(1409,86.7,1,1,0,0,0,471,86.7);

	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(-1.4,-2,1883,531.5), null);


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


(lib.ptohead = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.nose = new lib.nose();
	this.nose.name = "nose";
	this.nose.setTransform(120.4,103.05,1,1,0,0,0,30.2,31.6);

	this.eyeRight = new lib.eye();
	this.eyeRight.name = "eyeRight";
	this.eyeRight.setTransform(95.6,58.15,1,1,0,0,0,18,18.5);

	this.eyebrowRight = new lib.eyebrow();
	this.eyebrowRight.name = "eyebrowRight";
	this.eyebrowRight.setTransform(79.5,43.4,1,1,0,0,0,15,12.2);

	this.hat = new lib.hat_1();
	this.hat.name = "hat";
	this.hat.setTransform(45.85,21.55,1,1,-3.9794,0,0,48.8,25.9);

	this.ear = new lib.ear_1();
	this.ear.name = "ear";
	this.ear.setTransform(39.25,78.8,1,1,0,0,0,15,25.6);

	this.mouth = new lib.mouth();
	this.mouth.name = "mouth";
	this.mouth.setTransform(108.35,159.7,1,1,0,0,0,35.1,26.6);

	this.head = new lib.headcopy5();
	this.head.name = "head";
	this.head.setTransform(65,114.1,1,1,0,0,0,65,99);

	this.eyeLeft = new lib.eye();
	this.eyeLeft.name = "eyeLeft";
	this.eyeLeft.setTransform(110.6,58.15,1,1,0,0,0,18,18.5);

	this.eyebrowLeft = new lib.eyebrow();
	this.eyebrowLeft.name = "eyebrowLeft";
	this.eyebrowLeft.setTransform(96.9,41,1,1,0,0,0,15,12.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.eyebrowLeft},{t:this.eyeLeft},{t:this.head},{t:this.mouth},{t:this.ear},{t:this.hat},{t:this.eyebrowRight},{t:this.eyeRight},{t:this.nose}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ptohead, new cjs.Rectangle(0,0.8,146.4,212.39999999999998), null);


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


(lib.flatMan = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.hand = new lib.handcopy();
	this.hand.name = "hand";
	this.hand.setTransform(98.4,236,0.758,0.758,0,0,0,31.7,11);

	this.head = new lib.headcopy();
	this.head.name = "head";
	this.head.setTransform(136.8,211.6,0.758,0.758,-1.7165,0,0,45.2,125.1);

	this.jaw = new lib.jaw();
	this.jaw.name = "jaw";
	this.jaw.setTransform(130.05,228.45,0.758,0.758,0,0,0,22.5,19.4);

	this.leg = new lib.leg();
	this.leg.name = "leg";
	this.leg.setTransform(60.9,253.25,0.758,0.758,0,0,0,38,6.8);

	this.body = new lib.bodycopy2();
	this.body.name = "body";
	this.body.setTransform(77.35,237.45,0.758,0.758,-7.4742,0,0,82.5,51.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.body},{t:this.leg},{t:this.jaw},{t:this.head},{t:this.hand}]}).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AsVDMQlHhVAAh3QAAh2FHhWQFIhUHNAAQHPAAFHBUQFGBWAAB2QAAB3lGBVQlHBVnPAAQnNAAlIhVg");
	this.shape.setTransform(111.65,281.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatMan, new cjs.Rectangle(0,113.5,279.1,196.7), null);


(lib.bodycopy8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#336666").ss(1,1,1).p("AgfhHQgQAuAMAkQATAnAvAQQAPAFAMABAg5gvQAIgXASgBQAIgBAKAF");
	this.shape.setTransform(110.75,82.25,1,1,0,0,0,14.4,0.1);

	this.instance = new lib.cloudsEyeCenter();
	this.instance.setTransform(105.35,54.85,0.7,0.7,0,0,0,4.9,6.7);

	this.instance_1 = new lib.cloudsEyeCenter();
	this.instance_1.setTransform(95.35,56.85,0.7,0.7,0,0,0,4.9,6.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF9999").s().p("AglAHQABgPAKgLQAMgLAOAAQAPAAALALQALALAAAPQAAAJgDAHIgCgDQgMgLgPAAQgOAAgLALQgFAFgDAGQgJgLAAgNg");
	this.shape_1.setTransform(117.139,71.7171,0.7,0.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFC5DB").s().p("AieA8QgGh6CXhxIAFgHQAnAaBIAlQA4AkAAAxQAAARgBAQQgHA9ggArQg7BQiJAAQhLAAgGh7g");
	this.shape_2.setTransform(111.6504,77.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF99").s().p("AgmBTQgWgFgLgjIAkggQALAVAQAEIAPACIgYAvIgCAAQgIAAgLgCgAALgeIA9g2IgnBLQgNgFgJgQg");
	this.shape_3.setTransform(112.9,17.0769,2,2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF9999").s().p("AgjBRQgagGgLgwIApgjQAMAiAUAFQANACAIAAIgYAvQgEADgJAAQgJAAgLgCgAAfgQQgQgDgLgWIAvgpQAJAQANAEIgaAxIgQgDg");
	this.shape_4.setTransform(104.85,27.5237,2,2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9999").s().p("AgHBOIAAgCIABACgAgRAmQgTgtASgbQARgaALgLQAGgFACgBIgDAEQgCAHAFAWIAKAnQACAQgGAxIgBADQgFAFgWAIQAAgGgNggg");
	this.shape_5.setTransform(81.7372,35.85);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#A5CCFF").s().p("AgMCKIgBAAQgZgWgSggQgohHAshBQAshCAZgRQAZgRARAzQAWBSgHA1QgBAbgQAaQgNAVgZAPIABgDQAGgxgCgQIgKgoQgFgUACgIIADgDQgCAAgGAFQgLALgRAaQgSAaATAvQANAfAAAHIgCABIgBgBIAAABIABACIgCgCg");
	this.shape_6.setTransform(82.0634,29.7698);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A5CCFF").s().p("AhEEVQgwgXgygkQiShrgLiLIgBgWQABiCA/hFQA+hCBqAAQBcAABFA7QBXBJgFCEIAFADQAoAZBIAkQA4AkAAAxQABARgCAQQgHA+gfArQg7BQiKAAQhMAAhQgng");
	this.shape_7.setTransform(95.15,63.7);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A5CCFF").s().p("AlfFRQiShoAAiBQAAhQA6g7QA/hCBcgBQBCAABkA1QBqA5AdAEQBAAHAghXQAkhqAGkKQDoCLAQgfQgCAPgBAaQgHBdAqBdQAqBcAMAgQAJAZAAAwQAACIhXBXQiAB/kuAAQi5AAiThpg");
	this.shape_8.setTransform(49.8,102.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF9999").s().p("AhCFbQiogEg7gfQg7gfgIgLQgIgMgagdQAWAIA5ANQA9ANAUAAIAdAAQCvgJA8h0QAjhEAAiYQAAhSBXg5QAhgWBGgiICMhFQhgFEhkC6QhhC3ihAAIgHAAg");
	this.shape_9.setTransform(52.475,74.417);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#66CC66").s().p("AkmE2Qg5gMgWgIQgegigYg/QA5AgA+ASQA3ARAiAAIAAAAQBfAAA/gsQBFgwAAhWQAAgNgIhGIgHhEQAAg4AYgiQAYggA3gYQBGggEGhMIgMAlIiMBFQhGAighAWQhXA5AABTQAACYgjBEQg8B0ivAIIgdABQgUAAg9gOg");
	this.shape_10.setTransform(50.375,68.375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#EFF549").s().p("AjSE4QgjAAg2gRQg+gSg6gfQgQgpgOg2QBDAoBAAYQAjANAeAHQAbAGAWAAQBKAAAugzQAtgzAAhSIgPiJQABhlCMgvQA1gTBqgWIDMgqIgNAoQkGBMhGAgQg3AYgYAgQgZAiAAA4IAIBEQAHBGABANQgBBWhFAwQg+AshfAAg");
	this.shape_11.setTransform(49.5,63.15);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#0099FF").s().p("Aj8EmQgdgHgjgNQhAgYhDgoIgMgzQAiAVA0ARQAkAgA0APIAHADQAfAJAWAAQA7AAAkg2QAigyAAhJQAAgmgIg+IgIg4QAAhbBwhCQBshBCPAAIA+ACQA0ADBfAQIgIAZIjMArQhqAWg1ASQiNAvAABmIAOCIQAABSgtA0QgtAzhKAAQgWgBgcgFg");
	this.shape_12.setTransform(49.325,57.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D231F4").s().p("AlCErIgHgDQg0gQgkgfIANAFQAnAMAcAFQASADAOAAQA0AAAbgUQAigYAAg3QAAgLgQhDQgQhCAAgKQABijCDhcQBmhIB4AAQBxAABZAgQAwARAmAXIgCAIQhfgQg1gDIg+gCQiOAAhtBBQhvBCAABbIAIA3QAIA/AAAmQAABJgiAyQgkA1g7AAQgWAAgfgIg");
	this.shape_13.setTransform(53.75,52.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.instance_1},{t:this.instance},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bodycopy8, new cjs.Rectangle(0,0,127.6,146.3), null);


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


(lib.coinAnimation = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.coin();
	this.instance.setTransform(30.5,31.8,1,1,0,0,0,30.5,31.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.coinAnimation, new cjs.Rectangle(0,0,61,63.5), null);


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
	this.info.lineWidth = 93;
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

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-5.6,-4.3,122.89999999999999,29), null);


(lib.Character13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {wait:0,run:29,win:65,lose:94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-199.85,-180.25);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(94).to({x:-183.8,y:-169.95},28).wait(1));

	// legFrontRight
	this.legFrontRight = new lib.legFrontRight();
	this.legFrontRight.name = "legFrontRight";
	this.legFrontRight.setTransform(-55.45,-65.55,1.1312,1.1312,0,0,0,8.3,7.5);

	this.timeline.addTween(cjs.Tween.get(this.legFrontRight).to({scaleX:1.1311,scaleY:1.1311,rotation:16.2344,x:-54.55,y:-75.45},13).to({scaleX:1.1312,scaleY:1.1312,rotation:0,x:-55.45,y:-65.55},15).to({rotation:-23.9763,x:-55.4},1).to({regY:7.4,scaleX:1.1311,scaleY:1.1311,rotation:18.9717,y:-65.6},16).to({regY:7.5,scaleX:1.1312,scaleY:1.1312,rotation:-23.9763,y:-65.55},19).to({rotation:0,x:-55.45},1).to({rotation:24.7373,x:-45.65,y:-94.75},13).to({rotation:0,x:-55.45,y:-65.55},15).wait(1).to({regX:8.4,regY:7.4,scaleX:1.1311,scaleY:1.1311,rotation:-54.1778,x:-72.4,y:-43.2},28).wait(1));

	// legRightBack
	this.legRightBack = new lib.legRightBack();
	this.legRightBack.name = "legRightBack";
	this.legRightBack.setTransform(-121.1,-61.35,1.1312,1.1312,0,0,0,19.4,8.2);

	this.timeline.addTween(cjs.Tween.get(this.legRightBack).to({regY:8.1,scaleX:1.1311,scaleY:1.1311,y:-61.5},13).to({regY:8.2,scaleX:1.1312,scaleY:1.1312,y:-61.35},15).to({regY:8.1,rotation:-36.4757,y:-61.4},1).to({rotation:14.2638,x:-121.15,y:-61.35},16).to({rotation:-36.4757,x:-121.1,y:-61.4},19).to({regY:8.2,rotation:0,y:-61.35},1).to({x:-116.6,y:-62.1},13).to({x:-121.1,y:-61.35},15).wait(1).to({regY:8.1,rotation:-22.2244,x:-123,y:-63.25},28).wait(1));

	// body
	this.body = new lib.bodycopy8();
	this.body.name = "body";
	this.body.setTransform(-68.85,-117.85,1.1312,1.1312,0,0,0,63.8,73.2);

	this.timeline.addTween(cjs.Tween.get(this.body).to({regX:63.7,regY:73,scaleX:1.1311,scaleY:1.1311,rotation:-8.9942,x:-75,y:-125.8},13).to({regX:63.8,regY:73.2,scaleX:1.1312,scaleY:1.1312,rotation:0,x:-68.85,y:-117.85},15).to({rotation:3.9402,x:-66.55,y:-119.3},1).to({regY:73.1,scaleX:1.1311,scaleY:1.1311,rotation:-0.7969,x:-69.55,y:-122.4},16).to({regY:73.2,scaleX:1.1312,scaleY:1.1312,rotation:3.9402,x:-66.55,y:-119.3},19).to({rotation:0,x:-68.85,y:-117.85},1).to({regY:73.1,rotation:-29.4583,x:-92.05,y:-142},13).to({regY:73.2,rotation:0,x:-68.85,y:-117.85},15).wait(1).to({scaleX:1.1311,scaleY:1.1311,rotation:28.4938,x:-40.15,y:-89.4},28).wait(1));

	// tail
	this.tail = new lib.tailcopy();
	this.tail.name = "tail";
	this.tail.setTransform(-135.05,-86.75,1.1312,1.1312,11.9946,0,0,56.1,14.2);

	this.timeline.addTween(cjs.Tween.get(this.tail).to({scaleX:1.1311,scaleY:1.1311,rotation:32.9674},13).to({scaleX:1.1312,scaleY:1.1312,rotation:11.9946},15).to({scaleX:1.1311,scaleY:1.1311,rotation:44.2326},1).to({regX:56,rotation:21.523,x:-135.2},16).to({regX:56.1,rotation:44.2326,x:-135.05},19).to({rotation:35.9623,y:-86.7},1).to({rotation:-8.9707,y:-86.8},13).to({rotation:35.9623,y:-86.7},15).wait(1).to({rotation:1.7424,x:-107.95,y:-81.05},28).wait(1));

	// legFrontLeft
	this.legFrontLeft = new lib.legFrontLeft();
	this.legFrontLeft.name = "legFrontLeft";
	this.legFrontLeft.setTransform(-37.85,-72.9,1.1312,1.1312,0,0,0,8.9,6);

	this.timeline.addTween(cjs.Tween.get(this.legFrontLeft).to({regX:8.8,regY:5.9,scaleX:1.1311,scaleY:1.1311,rotation:6.26,x:-38.9,y:-85},13).to({regX:8.9,regY:6,scaleX:1.1312,scaleY:1.1312,rotation:0,x:-37.85,y:-72.9},15).to({rotation:28.9881,x:-37.8,y:-72.85},1).to({regX:8.8,rotation:-25.4537,x:-47.5,y:-73.3},16).to({regX:8.9,rotation:28.9881,x:-37.8,y:-72.85},19).to({rotation:0,x:-37.85,y:-72.9},1).to({regX:8.8,rotation:14.7229,x:-37.15,y:-102.35},13).to({regX:8.9,rotation:0,x:-37.85,y:-72.9},15).wait(1).to({regX:8.8,scaleX:1.1311,scaleY:1.1311,rotation:-43.9796,x:-61.45,y:-55.55},28).wait(1));

	// legLeftBack
	this.legLeftBack = new lib.legLeftBack();
	this.legLeftBack.name = "legLeftBack";
	this.legLeftBack.setTransform(-108,-67.7,1.1312,1.1312,0,0,0,16,7.6);

	this.timeline.addTween(cjs.Tween.get(this.legLeftBack).to({regX:15.9,regY:7.5,scaleX:1.1311,scaleY:1.1311,x:-108.1,y:-67.75},13).to({regX:16,regY:7.6,scaleX:1.1312,scaleY:1.1312,x:-108,y:-67.7},15).to({regY:7.5,rotation:27.4392,y:-67.75},1).to({regX:15.8,scaleX:1.1311,scaleY:1.1311,rotation:-27.7909,x:-108.2,y:-67.85},16).to({regX:16,scaleX:1.1312,scaleY:1.1312,rotation:27.4392,x:-108,y:-67.75},19).to({regY:7.6,rotation:0,y:-67.7},1).to({x:-103.5,y:-69.95},13).to({x:-108,y:-67.7},15).wait(1).to({x:-98.5,y:-68.95},28).wait(1));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-89.45,-8.8,1.1579,0.5984,0,0,0,95.5,24.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:95.4,scaleX:0.9618,scaleY:0.497,x:-95.15,y:-8.2},13).to({regX:95.5,scaleX:1.1579,scaleY:0.5984,x:-89.45,y:-8.8},15).wait(95));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-233.5,-249.3,296,255.4);


(lib.Character12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":20,"win":40,"lose":60};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_19 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_39 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_59 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(20).call(this.frame_39).wait(20).call(this.frame_59).wait(20).call(this.frame_79).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-192.1,-258.5);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(80));

	// top
	this.top = new lib.top();
	this.top.name = "top";
	this.top.setTransform(-132.85,-155.8,1,1,0,0,0,120.7,88.2);

	this.timeline.addTween(cjs.Tween.get(this.top).to({scaleY:0.9263,y:-149.3},4).to({scaleY:1,y:-155.8},5).to({scaleY:1.0283,y:-158.3},5).to({scaleY:1,y:-155.8},5).wait(1).to({scaleY:0.9263,y:-149.3},4).to({scaleY:1,y:-155.8},5).to({scaleY:1.0283,y:-158.3},5).to({scaleY:1,y:-155.8},5).wait(1).to({scaleY:0.9263,y:-149.3},4).to({scaleY:1.1487,y:-168.95},5).to({scaleY:1.0283,y:-158.3},5).to({scaleY:1,y:-155.8},5).wait(1).to({scaleY:0.9263,y:-149.3},19).wait(1));

	// wheel_spinning
	this.wheelRight = new lib.wheel_spinning();
	this.wheelRight.name = "wheelRight";
	this.wheelRight.setTransform(-67.9,-32,1,1,0,0,0,31.6,31.6);

	this.timeline.addTween(cjs.Tween.get(this.wheelRight).wait(20).to({rotation:360},19).wait(41));

	// wheel_spinning
	this.wheelMiddle = new lib.wheel_spinning();
	this.wheelMiddle.name = "wheelMiddle";
	this.wheelMiddle.setTransform(-145.4,-32,1,1,0,0,0,31.6,31.6);

	this.timeline.addTween(cjs.Tween.get(this.wheelMiddle).wait(20).to({rotation:360},19).wait(41));

	// wheel_spinning
	this.wheelLeft = new lib.wheel_spinning();
	this.wheelLeft.name = "wheelLeft";
	this.wheelLeft.setTransform(-222.9,-32,1,1,0,0,0,31.6,31.6);

	this.timeline.addTween(cjs.Tween.get(this.wheelLeft).wait(20).to({rotation:360},19).wait(41));

	// bot
	this.bot = new lib.bot();
	this.bot.name = "bot";
	this.bot.setTransform(-133.25,-37.8,1,1,0,0,0,125.3,30.2);

	this.timeline.addTween(cjs.Tween.get(this.bot).wait(80));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-140.45,-11.9,1.4448,0.9403,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.5366,scaleY:1,x:-140.5},4).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).to({scaleX:1.5366,scaleY:1,x:-140.5},5).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).wait(1).to({scaleX:1.5366,scaleY:1,x:-140.5},4).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).to({scaleX:1.5366,scaleY:1,x:-140.5},5).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).wait(1).to({scaleX:1.5366,scaleY:1,x:-140.5},4).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).to({scaleX:1.5366,scaleY:1,x:-140.5},5).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).wait(1).to({scaleX:1.5366,scaleY:1,x:-140.5},4).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).to({scaleX:1.5366,scaleY:1,x:-140.5},5).to({scaleX:1.4448,scaleY:0.9403,x:-140.45},5).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-287.2,-270.2,293.59999999999997,283.09999999999997);


(lib.Character11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":46,"lose":65};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_45 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_84 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(17).call(this.frame_45).wait(19).call(this.frame_64).wait(20).call(this.frame_84).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-186.4,-142.35);

	this.timeline.addTween(cjs.Tween.get(this.no).to({x:-198.55,y:-141.75},46).wait(18).to({x:-190.55,y:-107.05},20).wait(1));

	// teeth_top
	this.teeth_top = new lib.teeth();
	this.teeth_top.name = "teeth_top";
	this.teeth_top.setTransform(-109.5,-50.15,1,1,14.2016,0,0,7.3,37.3);

	this.timeline.addTween(cjs.Tween.get(this.teeth_top).to({regX:7.2,regY:37.2,rotation:8.9992,x:-109.55,y:-50.2},13).to({regX:7.3,regY:37.3,rotation:14.2016,x:-109.5,y:-50.15},15).wait(1).to({regY:37.2,rotation:-11.5299,y:-50.2},7).to({regY:37.3,rotation:14.2016,y:-50.15},9).wait(1).to({regY:37.2,rotation:-17.7493,y:-72.25},10).to({regY:37.3,rotation:14.2016,y:-50.15},8).wait(1).to({rotation:5.456,x:-118.2,y:-15.1},19).wait(1));

	// teeth_bot
	this.teeth_bot = new lib.teeth_bot();
	this.teeth_bot.name = "teeth_bot";
	this.teeth_bot.setTransform(-109.25,-49.95,1,1,0,0,0,7.5,0.1);

	this.timeline.addTween(cjs.Tween.get(this.teeth_bot).wait(46).to({y:-72},10).to({y:-49.95},8).wait(1).to({rotation:-8.7451,x:-117.9,y:-25.25},19).wait(1));

	// foot_right
	this.foot_right = new lib.foot();
	this.foot_right.name = "foot_right";
	this.foot_right.setTransform(-96.75,-36.55,1,1,0,0,0,15.8,2.8);

	this.timeline.addTween(cjs.Tween.get(this.foot_right).wait(28).to({x:-101,y:-35.6},1).to({x:-73.85,y:-35.1},7).to({x:-101,y:-35.6},9).wait(1).to({y:-57.65},10).to({y:-35.6},8).wait(21));

	// foot_left
	this.foot_left = new lib.foot();
	this.foot_left.name = "foot_left";
	this.foot_left.setTransform(-81.95,-40.75,1,1,0,0,0,15.1,3.6);

	this.timeline.addTween(cjs.Tween.get(this.foot_left).wait(28).to({x:-64.8,y:-38.85},1).to({x:-99.6,y:-41.2},7).to({x:-64.8,y:-38.85},9).wait(1).to({y:-60.9},10).to({y:-38.85},8).wait(1).to({x:-72},19).wait(1));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-72.1,-12.05,0.8628,0.7263,0,0,0,95.4,24.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(46).to({scaleX:0.5974,scaleY:0.5029,x:-73.2,y:-8},10).to({scaleX:0.8628,scaleY:0.7263,x:-72.1,y:-12.05},8).wait(1).to({scaleX:0.6624,scaleY:0.5576,x:-73.25,y:-5.45},19).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-198.7,-163.6,209.2,175.79999999999998);


(lib.Character10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":65,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-177.15,-234.25);

	this.timeline.addTween(cjs.Tween.get(this.no).to({x:-190.15,y:-246.15},65).wait(29).to({x:-150.05,y:-213.5},28).wait(1));

	// head
	this.head = new lib.headcopy7();
	this.head.name = "head";
	this.head.setTransform(-50.55,-169.1,0.6341,0.6341,0,0,0,62.4,110);

	this.timeline.addTween(cjs.Tween.get(this.head).to({rotation:10.2156},13).to({rotation:0},15).to({rotation:35.2413,x:-44.55,y:-148.25},1).to({rotation:0,x:-16.5,y:-186.85},12).to({regX:62.3,rotation:22.9703,y:-186.9},9).to({regX:62.4,rotation:35.2413,x:-44.55,y:-148.25},14).to({rotation:0,x:-50.55,y:-169.1},1).to({regY:109.9,rotation:-14.9783,x:-49.8,y:-210.75},14).to({regY:110,rotation:0,x:-50.55,y:-169.1},14).wait(1).to({regY:109.9,rotation:79.4689,x:-10.7,y:-143.9},28).wait(1));

	// hand_right
	this.hand_right = new lib.handcopy4();
	this.hand_right.name = "hand_right";
	this.hand_right.setTransform(-75.2,-146.25,0.6341,0.6341,0,0,0,55.5,19.5);

	this.timeline.addTween(cjs.Tween.get(this.hand_right).to({regY:19.4,rotation:-39.7395,x:-75.25,y:-146.3},13).to({regY:19.5,rotation:0,x:-75.2,y:-146.25},15).to({regY:19.4,rotation:-37.2902,x:-68.3,y:-143.1},1).to({regX:55.3,rotation:31.2085,x:-45.25,y:-177.1},12).to({regX:55.2,scaleX:0.634,scaleY:0.634,rotation:50.7064,x:-45.3,y:-177.05},9).to({regX:55.5,scaleX:0.6341,scaleY:0.6341,rotation:-37.2902,x:-68.3,y:-143.1},14).to({regX:55.6,regY:19.5,rotation:0,skewX:51.4767,skewY:-128.5233,x:-75.25,y:-146.3},1).to({regX:55.4,regY:19.6,skewX:90.0634,skewY:-89.9366,x:-74.55,y:-187.9},14).to({regX:55.6,regY:19.5,skewX:51.4767,skewY:-128.5233,x:-75.25,y:-146.3},14).to({regX:55.5,skewX:0,skewY:0,x:-75.2,y:-146.25},1).to({regX:55.4,regY:19.4,rotation:-23.7269,x:-35,y:-145.85},28).wait(1));

	// palm_right
	this.palm_right = new lib.palm();
	this.palm_right.name = "palm_right";
	this.palm_right.setTransform(-98.1,-85.35,0.6341,0.6341,0,0,0,16.4,10.7);

	this.timeline.addTween(cjs.Tween.get(this.palm_right).to({rotation:-38.485,x:-56.3,y:-86.75},13).to({rotation:0,x:-98.1,y:-85.35},15).to({regY:10.6,rotation:-38.7468,x:-52.1,y:-82.55},1).to({scaleX:0.634,scaleY:0.634,rotation:4.8969,x:-78.7,y:-101.15},6).to({scaleX:0.6341,scaleY:0.6341,rotation:48.5425,x:-95.85,y:-137.65},6).to({regY:10.7,scaleX:0.634,scaleY:0.634,rotation:75.0123,x:-107,y:-159.9},9).to({rotation:18.1302,x:-88.35,y:-107.85},7).to({regY:10.6,scaleX:0.6341,scaleY:0.6341,rotation:-38.7468,x:-52.1,y:-82.55},7).to({regX:16.5,regY:10.7,rotation:0,skewX:37.238,skewY:-142.762,x:-106.35,y:-92.2},1).to({regX:16.4,regY:10.8,skewX:88.8017,skewY:-91.1983,x:-132.7,y:-163.35},14).to({regX:16.5,regY:10.7,skewX:37.238,skewY:-142.762,x:-106.35,y:-92.2},14).to({regX:16.4,skewX:0,skewY:0,x:-98.1,y:-85.35},1).to({regY:10.6,rotation:-23.7269,x:-31.45,y:-80.95},28).wait(1));

	// upperLeg_right
	this.upperLeg_right = new lib.upperLeg();
	this.upperLeg_right.name = "upperLeg_right";
	this.upperLeg_right.setTransform(-70.8,-74.65,0.6341,0.6341,0,0,0,26.2,16.9);

	this.timeline.addTween(cjs.Tween.get(this.upperLeg_right).wait(28).to({rotation:-25.9823,x:-83.6,y:-70.55},1).to({regX:26.1,regY:16.7,scaleX:0.634,scaleY:0.634,rotation:18.2479,x:-62.85,y:-109.2},12).to({rotation:35.2365,x:-62.9},9).to({regX:26.2,regY:16.9,scaleX:0.6341,scaleY:0.6341,rotation:-25.9823,x:-83.6,y:-70.55},14).to({rotation:0,x:-70.8,y:-74.65},1).to({rotation:-33.9428,x:-70,y:-116.2},14).to({rotation:0,x:-70.8,y:-74.65},14).wait(30));

	// lowerLeg_right
	this.lowerLeg_right = new lib.lowerLeg();
	this.lowerLeg_right.name = "lowerLeg_right";
	this.lowerLeg_right.setTransform(-70.8,-30.25,0.6341,0.6341,0,0,0,19.8,11.3);

	this.timeline.addTween(cjs.Tween.get(this.lowerLeg_right).wait(28).to({rotation:15.7316,x:-68.15,y:-33.05},1).to({regX:19.7,rotation:47.7193,x:-78.1,y:-67.9},12).to({regX:19.6,rotation:63.6662,x:-86.45,y:-72},9).to({regX:19.8,rotation:15.7316,x:-68.15,y:-33.05},14).to({rotation:0,x:-70.8,y:-30.25},1).to({rotation:-28.4775,x:-43.2,y:-77},14).to({rotation:0,x:-70.8,y:-30.25},14).wait(30));

	// body
	this.instance = new lib.bodycopy7();
	this.instance.setTransform(-63.5,-118.35,0.6341,0.6341,0,0,0,72,85.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(28).to({rotation:28.4775,x:-68.7,y:-117.25},1).to({x:-47.85,y:-155.85},12).wait(9).to({x:-68.7,y:-117.25},14).to({rotation:0,x:-63.5,y:-118.35},1).to({x:-62.75,y:-159.9},14).to({x:-63.5,y:-118.35},14).wait(1).to({regX:71.9,rotation:42.4867,x:-46.15,y:-119.1},28).wait(1));

	// hand_left
	this.hand_left = new lib.handcopy4();
	this.hand_left.name = "hand_left";
	this.hand_left.setTransform(-38.3,-148.3,0.6341,0.6341,-44.2044,0,0,55.4,19.4);

	this.timeline.addTween(cjs.Tween.get(this.hand_left).to({regX:55.5,regY:19.3,scaleX:0.634,scaleY:0.634,rotation:-57.1976,x:-38.35,y:-148.35},13).to({regX:55.4,regY:19.4,scaleX:0.6341,scaleY:0.6341,rotation:-44.2044,x:-38.3,y:-148.3},15).to({regY:19.2,scaleX:0.634,scaleY:0.634,rotation:-42.4544,x:-49.6,y:-147.6},1).to({rotation:11.2339,x:-17.45,y:-186.95},12).to({rotation:11.2339},9).to({rotation:-42.4544,x:-49.6,y:-147.6},14).to({regY:19.4,scaleX:0.6341,scaleY:0.6341,rotation:-44.2044,x:-38.3,y:-148.3},1).to({regX:55.5,regY:19.3,rotation:-96.439,x:-37.65,y:-189.85},14).to({regX:55.4,regY:19.4,rotation:-44.2044,x:-38.3,y:-148.3},14).wait(1).to({regX:55.5,rotation:-17.2366,x:-0.65,y:-147.3},28).wait(1));

	// palm_left
	this.palm_left = new lib.palm();
	this.palm_left.name = "palm_left";
	this.palm_left.setTransform(-12.25,-88.75,0.6341,0.6341,-44.2044,0,0,16.5,10.7);

	this.timeline.addTween(cjs.Tween.get(this.palm_left).to({x:-2.3,y:-98.2},13).to({x:-12.25,y:-88.75},15).to({regX:16.4,regY:10.5,scaleX:0.634,scaleY:0.634,rotation:-36.6997,x:-32.15,y:-89.65},1).to({regY:10.6,rotation:39.7224,x:-72.8,y:-128.25},12).to({regX:16.3,rotation:61.2001,x:-92.35,y:-137.25},9).to({regX:16.4,regY:10.5,rotation:-36.6997,x:-32.15,y:-89.65},14).to({regX:16.5,regY:10.7,scaleX:0.6341,scaleY:0.6341,rotation:-44.2044,x:-12.25,y:-88.75},1).to({regX:16.6,regY:10.8,scaleX:0.634,scaleY:0.634,rotation:-86.4403,x:21.9,y:-173.4},14).to({regX:16.5,regY:10.7,scaleX:0.6341,scaleY:0.6341,rotation:-44.2044,x:-12.25,y:-88.75},14).wait(1).to({regX:16.4,rotation:-17.2366,x:-4.5,y:-82.35},28).wait(1));

	// upperLeg_left
	this.upperLeg_left = new lib.upperLeg();
	this.upperLeg_left.name = "upperLeg_left";
	this.upperLeg_left.setTransform(-46.7,-81,0.6341,0.6341,0,0,0,26.2,16.9);

	this.timeline.addTween(cjs.Tween.get(this.upperLeg_left).wait(28).to({rotation:-23.7225,x:-52.6,y:-75.95},1).to({regX:26.1,rotation:22.7329,x:-40.4,y:-103.9},12).to({regY:16.7,scaleX:0.634,scaleY:0.634,rotation:34.4335,x:-40.35,y:-104},9).to({regX:26.2,regY:16.9,scaleX:0.6341,scaleY:0.6341,rotation:-23.7225,x:-52.6,y:-75.95},14).to({rotation:0,x:-46.7,y:-81},1).to({regY:16.8,rotation:-60.9479,x:-45.95,y:-122.55},14).to({regY:16.9,rotation:0,x:-46.7,y:-81},14).wait(30));

	// lowerLeg_left
	this.lowerLeg_left = new lib.lowerLeg();
	this.lowerLeg_left.name = "lowerLeg_left";
	this.lowerLeg_left.setTransform(-46.7,-36.6,0.6341,0.6341,0,0,0,19.8,11.3);

	this.timeline.addTween(cjs.Tween.get(this.lowerLeg_left).wait(28).to({regX:19.7,rotation:11.2248,x:-37.95,y:-37.95},1).to({regX:19.6,regY:11.2,scaleX:0.634,scaleY:0.634,rotation:37.449,x:-58.8,y:-64.75},12).to({regX:19.5,rotation:58.1946,x:-70.2,y:-72.9},9).to({regX:19.7,regY:11.3,scaleX:0.6341,scaleY:0.6341,rotation:11.2248,x:-37.95,y:-37.95},14).to({regX:19.8,rotation:0,x:-46.7,y:-36.6},1).to({regY:11.2,rotation:-54.6856,x:-7.9,y:-100.45},14).to({regY:11.3,rotation:0,x:-46.7,y:-36.6},14).wait(30));

	// Layer_3
	this.instance_1 = new lib.Symbol17();
	this.instance_1.setTransform(-58.4,-7.15,0.6557,0.6557,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:24.6,scaleX:0.6277,scaleY:0.6277,x:-58.35,y:-7.2},13).to({regY:24.7,scaleX:0.6557,scaleY:0.6557,x:-58.4,y:-7.15},15).wait(1).to({regY:24.6,scaleX:0.3838,scaleY:0.3838,x:-58.35,y:-7.2},12).to({scaleX:0.5082,scaleY:0.5082},9).to({regY:24.7,scaleX:0.6557,scaleY:0.6557,x:-58.4,y:-7.15},14).wait(1).to({regY:24.6,scaleX:0.5235,scaleY:0.5235,x:-55.8},14).to({regY:24.7,scaleX:0.6557,scaleY:0.6557,x:-58.4},14).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.3,-288.8,255.70000000000002,297.90000000000003);


(lib.Character9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":96,"lose":136};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_95 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_135 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_187 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(67).call(this.frame_95).wait(40).call(this.frame_135).wait(52).call(this.frame_187).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-258.05,-203.05);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(188));

	// earFront
	this.instance = new lib.earFront();
	this.instance.setTransform(-54.95,-158.55,1,1,0,0,0,10,38.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:9.9,rotation:4.5475,x:-51.75,y:-154.55},13).to({regX:10,rotation:0,x:-54.95,y:-158.55},15).wait(1).to({rotation:9.4525,y:-168.55},8).to({rotation:-29.9992,y:-158.55},9).to({rotation:10.953,x:-55,y:-168.55},9).to({rotation:0,x:-54.95,y:-158.55},7).to({rotation:9.4525,y:-168.55},8).to({rotation:-29.9992,y:-158.55},9).to({rotation:10.953,x:-55,y:-168.55},9).to({rotation:0,x:-54.95,y:-158.55},7).to({regX:9.9,rotation:14.9983,x:-55.05,y:-158.6},1).to({regY:38,rotation:-44.9988,x:-78.2,y:-180},17).to({regY:38.1,rotation:14.9983,x:-55.05,y:-158.6},10).wait(19).to({rotation:-30.0012,y:-121.3},10).to({scaleX:0.9999,scaleY:0.9999,rotation:-0.0026,y:-130.1},10).to({scaleX:1,scaleY:1,rotation:-30.0012,y:-121.3},9).to({regX:9.8,regY:38,scaleX:0.9999,scaleY:0.9999,rotation:14.9975,x:-55.15,y:-121.35},7).to({rotation:59.9966,x:-55.1,y:-121.3},9).wait(1));

	// body
	this.instance_1 = new lib.bodycopy6();
	this.instance_1.setTransform(-84.6,-100.95,1,1,0,0,0,117,77.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:77.4,rotation:4.5475,x:-85.8,y:-99.55},13).to({regY:77.5,rotation:0,x:-84.6,y:-100.95},15).wait(1).to({y:-110.95},8).to({y:-100.95},9).to({y:-110.95},9).to({y:-100.95},7).to({y:-110.95},8).to({y:-100.95},9).to({y:-110.95},9).to({y:-100.95},7).wait(1).to({rotation:-14.9983,x:-91.8,y:-116.6},17).to({rotation:0,x:-84.6,y:-100.95},10).wait(19).to({y:-63.7},10).to({y:-72.5},10).to({y:-63.7},9).to({rotation:6.2441,y:-63.65},7).wait(10));

	// coin
	this.instance_2 = new lib.coinAnimation();
	this.instance_2.setTransform(-95.45,-103.35,1,1,0,0,0,30.5,31.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(28).to({x:-108.05,y:-141.15},1).to({regY:31.7,rotation:74.9998,x:-114.75,y:-191.1},8).to({regY:31.8,rotation:0,x:-108.05,y:-141.15},9).wait(49).to({x:-107.4,y:-137.5},1).to({rotation:4.9986,x:-122.2,y:-172.65},4).to({regX:30.4,rotation:9.9993,x:-134.55,y:-207.3},6).to({regY:31.7,rotation:15.0005,x:-123.4,y:-241.95},7).to({scaleX:0.9999,scaleY:0.9999,rotation:135.0019},10).to({regX:30.5,scaleX:0.9998,scaleY:0.9998,rotation:262.2889,x:-111.1,y:-139.15},6).wait(6).to({regY:31.8,scaleX:1,scaleY:1,rotation:360,x:-113.05,y:-160.9},1).wait(6).to({regX:30.4,rotation:465.0002,x:-113,y:-161.1},10).to({regX:30.5,rotation:577.515,x:-113.1,y:-161.05},10).to({rotation:599.9992,x:-113,y:-100.9},9).wait(17));

	// Layer_22
	this.instance_3 = new lib.Symbol7();
	this.instance_3.setTransform(-112.8,-171.9,1,1,0,0,0,32.9,6.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:32.7,rotation:4.6388,x:-108.9,y:-172.3},13).to({regX:32.9,rotation:0,x:-112.8,y:-171.9},15).to({y:-173},1).to({y:-181.7},8).to({y:-171.9},9).to({y:-181.7},9).to({y:-173},7).to({y:-181.7},8).to({y:-171.9},9).to({y:-181.7},9).to({y:-171.9},7).wait(1).to({regX:32.8,regY:6.5,rotation:-14.9983,x:-136.45,y:-177.8},17).to({regX:32.9,regY:6.6,rotation:0,x:-112.8,y:-171.9},10).wait(19).to({x:-112.45,y:-134.8},10).to({y:-142.8},10).to({y:-134.7},9).to({regX:32.8,regY:6.5,rotation:5.7483,x:-105.5,y:-137.4},7).wait(10));

	// tail
	this.tail = new lib.tail_1();
	this.tail.name = "tail";
	this.tail.setTransform(-194.9,-113.4,1,1,0,0,0,43.6,24.8);

	this.timeline.addTween(cjs.Tween.get(this.tail).to({rotation:-25.4514,x:-194.75,y:-120.65},13).to({rotation:0,x:-194.9,y:-113.4},15).wait(1).to({rotation:-15.7381,x:-194.85,y:-123.4},8).to({rotation:0,x:-194.9,y:-113.4},9).to({regY:24.9,rotation:-19.4914,x:-194.85,y:-123.3},9).to({regY:24.8,rotation:0,x:-194.9,y:-113.4},7).to({rotation:-15.7381,x:-194.85,y:-123.4},8).to({rotation:0,x:-194.9,y:-113.4},9).to({regY:24.9,rotation:-19.4914,x:-194.85,y:-123.3},9).to({regY:24.8,rotation:0,x:-194.9,y:-113.4},7).to({regX:43.5,regY:24.7,rotation:-44.9988,x:-195,y:-113.35},1).to({regX:43.6,scaleX:0.9999,scaleY:0.9999,rotation:14.9992,x:-201.6,y:-100.1},17).to({regX:43.5,scaleX:1,scaleY:1,rotation:-44.9988,x:-195,y:-113.35},10).wait(19).to({rotation:45.0006,x:-195.1,y:-76.1},10).to({regY:24.6,rotation:15.0005,x:-195.05,y:-84.95},10).to({regY:24.7,rotation:45.0006,x:-195.1,y:-76.1},9).to({rotation:-44.9988,y:-76},7).to({regX:43.6,scaleX:0.9999,scaleY:0.9999,rotation:-89.9991,x:-195,y:-76.1},9).wait(1));

	// legFront
	this.instance_4 = new lib.legFront();
	this.instance_4.setTransform(-65.05,-70.85,1,1,0,0,180,28.3,10.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:28.4,skewX:6.7254,skewY:186.7254,x:-65.1},13).to({regX:28.3,skewX:0,skewY:180,x:-65.05},15).wait(1).to({regX:28.2,regY:10.9,skewX:-24.979,skewY:155.021,x:-64.95,y:-80.75},8).to({regX:28.3,regY:10.8,skewX:0,skewY:180,x:-65.05,y:-70.85},9).to({skewX:14.2375,skewY:194.2375,y:-80.85},9).to({skewX:0,skewY:180,y:-70.85},7).to({regX:28.2,regY:10.9,skewX:-24.979,skewY:155.021,x:-64.95,y:-80.75},8).to({regX:28.3,regY:10.8,skewX:0,skewY:180,x:-65.05,y:-70.85},9).to({skewX:14.2375,skewY:194.2375,y:-80.85},9).to({skewX:0,skewY:180,y:-70.85},7).wait(1).to({regX:28.4,skewX:-8.2061,skewY:171.7939,x:-67.35,y:-84.65},17).to({regX:28.3,skewX:0,skewY:180,x:-65.05,y:-70.85},10).wait(13).to({skewX:-82.2319,skewY:97.7681,x:-65.1,y:-70.75},6).to({y:-33.5},10).to({y:-42.3},10).to({y:-33.5},9).wait(17));

	// legFront
	this.instance_5 = new lib.legFront();
	this.instance_5.setTransform(-149.55,-70.85,1,1,0,0,0,28.3,10.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(29).to({regX:28.4,rotation:19.4422,x:-149.45,y:-80.8},8).to({regX:28.3,rotation:0,x:-149.55,y:-70.85},9).to({rotation:-18.9876,x:-149.6,y:-80.85},9).to({rotation:0,x:-149.55,y:-70.85},7).to({regX:28.4,rotation:19.4422,x:-149.45,y:-80.8},8).to({regX:28.3,rotation:0,x:-149.55,y:-70.85},9).to({rotation:-18.9876,x:-149.6,y:-80.85},9).to({rotation:0,x:-149.55,y:-70.85},7).wait(41).to({regX:28.2,rotation:83.499,x:-149.5,y:-70.9},6).to({y:-33.65},10).to({y:-42.45},10).to({y:-33.65},9).wait(17));

	// legBack
	this.instance_6 = new lib.legBack();
	this.instance_6.setTransform(-135.05,-74.35,1,1,0,0,0,30.3,10.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(29).to({rotation:-11.9654,y:-84.4},8).to({rotation:0,y:-74.35},9).to({regX:30.4,rotation:23.961,x:-134.95,y:-84.35},9).to({regX:30.3,rotation:0,x:-135.05,y:-74.35},7).to({rotation:-11.9654,y:-84.4},8).to({rotation:0,y:-74.35},9).to({regX:30.4,rotation:23.961,x:-134.95,y:-84.35},9).to({regX:30.3,rotation:0,x:-135.05,y:-74.35},7).wait(41).to({regX:30.2,regY:10.9,rotation:74.9998,x:-135.1,y:-74.45},6).to({y:-37.2},10).to({y:-46},10).to({y:-37.2},9).wait(17));

	// legBack
	this.instance_7 = new lib.legBack();
	this.instance_7.setTransform(-77.55,-73.35,1,1,0,0,180,28.3,11.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:28.2,skewX:5.6991,skewY:185.6991,x:-77.45},13).to({regX:28.3,skewX:0,skewY:180,x:-77.55},15).wait(1).to({regX:28.2,regY:12,skewX:4.2564,skewY:184.2564,x:-77.4,y:-83.2},8).to({regX:28.3,regY:11.8,skewX:0,skewY:180,x:-77.55,y:-73.35},9).to({regY:11.9,skewX:-24.4454,skewY:155.5546,y:-83.25},9).to({regY:11.8,skewX:0,skewY:180,y:-73.35},7).to({regX:28.2,regY:12,skewX:4.2564,skewY:184.2564,x:-77.4,y:-83.2},8).to({regX:28.3,regY:11.8,skewX:0,skewY:180,x:-77.55,y:-73.35},9).to({regY:11.9,skewX:-24.4454,skewY:155.5546,y:-83.25},9).to({regY:11.8,skewX:0,skewY:180,y:-73.35},7).wait(1).to({skewX:-6.4746,skewY:173.5254,x:-78.25,y:-85.25},17).to({skewX:0,skewY:180,x:-77.55,y:-73.35},10).wait(13).to({skewX:-74.9998,skewY:105.0002,y:-73.25},6).to({y:-36},10).to({y:-44.8},10).to({y:-36},9).wait(17));

	// earBack
	this.instance_8 = new lib.earBack();
	this.instance_8.setTransform(-41.95,-148.55,1,1,0,0,0,7,34.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:6.9,regY:34,rotation:4.5475,x:-39.55,y:-143.65},13).to({regX:7,regY:34.1,rotation:0,x:-41.95,y:-148.55},15).wait(1).to({regX:6.9,rotation:10.4869,x:-42,y:-158.55},8).to({regX:7,rotation:0,x:-41.95,y:-148.55},9).to({rotation:19.1883,y:-158.55},9).to({rotation:0,y:-148.55},7).to({regX:6.9,rotation:10.4869,x:-42,y:-158.55},8).to({regX:7,rotation:0,x:-41.95,y:-148.55},9).to({rotation:19.1883,y:-158.55},9).to({rotation:0,y:-148.55},7).to({regY:34,rotation:14.9983,y:-148.6},1).to({rotation:-44.9988,x:-62.95,y:-173.75},17).to({rotation:14.9983,x:-41.95,y:-148.6},10).wait(19).to({rotation:-23.1958,y:-111.35},10).to({rotation:6.8033,x:-41.9,y:-120.15},10).to({rotation:-23.1958,x:-41.95,y:-111.35},9).to({scaleX:0.9999,scaleY:0.9999,rotation:21.8034},7).to({regX:6.9,rotation:51.8031,x:-42,y:-111.45},9).wait(1));

	// Layer_3
	this.instance_9 = new lib.Symbol17();
	this.instance_9.setTransform(-111.75,-4.85,1.2079,0.7533,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(29).to({regX:95.4,regY:24.6,scaleX:1.063,scaleY:0.5665,x:-111.8},8).to({regX:95.5,regY:24.7,scaleX:1.2079,scaleY:0.7533,x:-111.75},9).to({regX:95.4,regY:24.6,scaleX:1.063,scaleY:0.5665,x:-111.8},9).to({regX:95.5,regY:24.7,scaleX:1.2079,scaleY:0.7533,x:-111.75},7).to({regX:95.4,regY:24.6,scaleX:1.063,scaleY:0.5665,x:-111.8},8).to({regX:95.5,regY:24.7,scaleX:1.2079,scaleY:0.7533,x:-111.75},9).to({regX:95.4,regY:24.6,scaleX:1.063,scaleY:0.5665,x:-111.8},9).to({regX:95.5,regY:24.7,scaleX:1.2079,scaleY:0.7533,x:-111.75},7).wait(93));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-258.2,-285.9,293.8,309.09999999999997);


(lib.Character8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":46,"lose":79};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_45 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_78 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_105 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(17).call(this.frame_45).wait(33).call(this.frame_78).wait(27).call(this.frame_105).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-242.15,-156.3);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(106));

	// head
	this.head = new lib.headcopy6();
	this.head.name = "head";
	this.head.setTransform(-97.95,-69.5,1,1,0,0,0,63.2,58.6);

	this.timeline.addTween(cjs.Tween.get(this.head).wait(11).to({y:-81.5},4).to({y:-69.5},3).wait(14).to({regX:63.1,rotation:-5.5095,x:-78.1,y:-98.3},4).wait(2).to({regX:63.2,rotation:0,x:-67.8,y:-69.5},3).to({x:-97.95},4).wait(1).to({rotation:-24.9927},17).to({rotation:0},15).wait(1).to({y:-59.5},26).wait(1));

	// legMiddleFront
	this.legMiddleFront = new lib.legMiddle();
	this.legMiddleFront.name = "legMiddleFront";
	this.legMiddleFront.setTransform(-85,-27.3,1,1,0,0,180,41.6,6.8);

	this.timeline.addTween(cjs.Tween.get(this.legMiddleFront).wait(11).to({regY:6.9,skewX:13.9968,skewY:193.9968,y:-39.2},4).to({regY:6.8,skewX:0,skewY:180,y:-27.3},3).wait(14).to({skewX:23.4865,skewY:203.4865,x:-72.25,y:-54.6},4).wait(2).to({skewX:0,skewY:180,x:-54.85,y:-27.3},3).to({x:-85},4).wait(1).to({skewX:-29.9992,skewY:150.0008,y:-27.2},17).to({skewX:0,skewY:180,y:-27.3},15).wait(1).to({x:-93.7,y:-41.35},26).wait(1));

	// legSideFront
	this.legSideFront = new lib.legSide();
	this.legSideFront.name = "legSideFront";
	this.legSideFront.setTransform(-51,-46.05,1,1,0,0,180,53,9.2);

	this.timeline.addTween(cjs.Tween.get(this.legSideFront).wait(11).to({skewX:42.4429,skewY:222.4429,x:-50.95,y:-58},4).to({skewX:0,skewY:180,x:-51,y:-46.05},3).wait(14).to({skewX:51.9328,skewY:231.9328,x:-35.65,y:-67.45},4).wait(2).to({skewX:0,skewY:180,x:-20.85,y:-46.05},3).to({x:-51},4).wait(1).to({skewX:-45,skewY:134.9994,x:-51.05,y:-45.95},17).to({skewX:0,skewY:180,x:-51,y:-46.05},15).wait(1).to({x:-83.1},26).wait(1));

	// legMiddleBack
	this.legMiddleBack = new lib.legMiddle();
	this.legMiddleBack.name = "legMiddleBack";
	this.legMiddleBack.setTransform(-110,-28.3,1,1,0,0,0,41.1,5.8);

	this.timeline.addTween(cjs.Tween.get(this.legMiddleBack).wait(11).to({regY:5.9,rotation:-26.4728,x:-109.95,y:-40.15},4).to({regY:5.8,rotation:0,x:-110,y:-28.3},3).wait(14).to({regY:5.9,rotation:-16.983,x:-96.8,y:-59.6},4).wait(2).to({regY:5.8,rotation:0,x:-79.85,y:-28.3},3).to({x:-110},4).wait(1).to({regX:41,rotation:23.2093,x:-110.1},17).to({regX:41.1,rotation:0,x:-110},15).wait(1).to({x:-95.3,y:-42.35},26).wait(1));

	// legSideBack
	this.legSideBack = new lib.legSide();
	this.legSideBack.name = "legSideBack";
	this.legSideBack.setTransform(-143,-48.05,1,1,0,0,0,53.5,7.2);

	this.timeline.addTween(cjs.Tween.get(this.legSideBack).wait(11).to({regX:53.6,regY:7.3,rotation:-51.9515,x:-142.85,y:-60.05},4).to({regX:53.5,regY:7.2,rotation:0,x:-143,y:-48.05},3).wait(14).to({regX:53.6,rotation:-42.462,x:-126,y:-84.7},4).wait(2).to({regX:53.5,rotation:0,x:-112.85,y:-48.05},3).to({x:-143},4).wait(1).to({rotation:44.9994},17).to({rotation:0},15).wait(1).to({x:-107.65},26).wait(1));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-99.9,-18.15,1.1527,0.9704,0,0,0,95.4,24.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:95.3,x:-100},11).to({regX:95.2,regY:24.5,scaleX:0.8321,scaleY:0.7004,x:-100.15,y:-18.3},4).to({scaleX:1.1527,scaleY:0.9703,x:-100.1,y:-18.25},3).to({regX:95.4,regY:24.6,scaleY:0.9704,x:-99.9,y:-18.15},10).wait(4).to({regX:95.3,regY:24.4,scaleX:0.8128,scaleY:0.8336,x:-86.85,y:-18.3},4).wait(2).to({regX:95.2,scaleX:0.9585,scaleY:0.8922,x:-68.4},3).to({regX:95.4,regY:24.6,scaleX:1.1527,scaleY:0.9704,x:-99.9,y:-18.15},4).wait(1).to({scaleX:0.8287,scaleY:0.6976,y:-14.9},17).to({scaleX:1.1527,scaleY:0.9704,y:-18.15},15).wait(1).to({regX:95.3,regY:24.5,scaleX:0.763,scaleY:0.6423,x:-99.95},26).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-242.3,-162.7,274.5,173.7);


(lib.Character7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":65,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-197.6,-273.1);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(123));

	// rarm
	this.handRight = new lib.handcopy3();
	this.handRight.name = "handRight";
	this.handRight.setTransform(-91.4,-122.85,1,1,0,0,0,33.5,11.2);

	this.timeline.addTween(cjs.Tween.get(this.handRight).to({rotation:35.1944,x:-91.35,y:-122.75},14).to({rotation:0,x:-91.4,y:-122.85},14).to({rotation:29.9992,x:-91.35},1).to({rotation:-20.45,x:-91.3,y:-122.9},16).to({rotation:29.9992,x:-91.35,y:-122.85},19).to({_off:true},1).wait(58));

	// rfoot
	this.legRight = new lib.legcopy3();
	this.legRight.name = "legRight";
	this.legRight.setTransform(-82.95,-41.75,1,1,0,0,0,34,4.8);

	this.timeline.addTween(cjs.Tween.get(this.legRight).to({regY:4.7,rotation:36.9617,x:-93.1,y:-47.15},14).to({regY:4.8,rotation:0,x:-82.95,y:-41.75},14).to({regY:4.7,x:-89.05,y:-41.4},1).to({regX:33.9,rotation:24.5463,x:-78.55,y:-44.35},4).to({rotation:-14.9988,x:-59.75,y:-49.55},7).to({regY:4.6,scaleX:0.9999,scaleY:0.9999,rotation:-0.0009,x:-46.25,y:-43.5},5).to({regX:34,regY:4.7,scaleX:1,scaleY:1,rotation:0,x:-89.05,y:-41.4},19).to({_off:true},1).wait(58));

	// head
	this.instance = new lib.ptohead();
	this.instance.setTransform(-57.8,-137.4,1,1,0,0,0,73.2,106.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:73.1,regY:106.5,rotation:6.4588,x:-57.9,y:-137.55},14).to({regX:73.2,regY:106.6,rotation:0,x:-57.8,y:-137.4},14).wait(1).to({regX:73.1,regY:106.5,rotation:4.4431,x:-49.9,y:-138.65},16).to({regX:73.2,regY:106.6,rotation:0,x:-57.8,y:-137.4},19).to({_off:true},1).wait(58));

	// larm
	this.handLeft = new lib.handcopy3();
	this.handLeft.name = "handLeft";
	this.handLeft.setTransform(-40.3,-131.7,1,1,-1.2757,0,0,32.6,10.3);

	this.timeline.addTween(cjs.Tween.get(this.handLeft).to({regY:10.2,rotation:-46.2749,x:-40.4,y:-131.8},14).to({regY:10.3,rotation:-1.2757,x:-40.3,y:-131.7},14).to({regX:32.5,regY:10.2,rotation:-31.2752,x:-40.45,y:-131.75},1).to({regY:10.3,scaleX:0.9999,scaleY:0.9999,rotation:114.2364,x:-71,y:-97.25},16).to({regY:10.2,scaleX:1,scaleY:1,rotation:-31.2752,x:-40.45,y:-131.75},19).to({_off:true},1).wait(58));

	// lfoot
	this.legLeft = new lib.legcopy3();
	this.legLeft.name = "legLeft";
	this.legLeft.setTransform(-54.95,-48.75,1,1,0,0,0,35,2.8);

	this.timeline.addTween(cjs.Tween.get(this.legLeft).wait(28).to({regX:34.9,regY:2.7,x:-39.45,y:-50.8},1).to({regY:2.6,x:-91.7,y:-53.85},16).to({regX:34.8,regY:2.5,rotation:24.2313,x:-78.15,y:-55.45},5).to({regX:34.9,regY:2.6,rotation:-14.9985,x:-55.95,y:-57.9},8).to({regY:2.7,rotation:0,x:-39.45,y:-50.8},6).to({_off:true},1).wait(58));

	// Layer_3
	this.instance_1 = new lib.Symbol17();
	this.instance_1.setTransform(-68.45,-8,0.7533,0.7533,0,0,0,95.6,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(28).to({regX:95.5,scaleX:0.8439,x:-68.5},1).to({regX:95.6,scaleX:0.7533,x:-68.45},16).to({regX:95.5,scaleX:0.8439,x:-68.5},19).to({_off:true},1).wait(58));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-197.8,-273.3,249.9,286.5);


(lib.Character6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":59,"win":96,"lose":123};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_95 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_122 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_145 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(37).call(this.frame_95).wait(27).call(this.frame_122).wait(23).call(this.frame_145).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-180.25,-185.55);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(95).to({x:-201.5},1).to({x:-177.7},13).to({x:-201.5},13).to({x:-180.25},1).to({x:-129,y:-144.65},22).wait(1));

	// handRight
	this.handRight = new lib.handcopy2();
	this.handRight.name = "handRight";
	this.handRight.setTransform(-64.7,-107.25,1.3203,1.3203,29.9988,0,0,8.8,6.9);

	this.timeline.addTween(cjs.Tween.get(this.handRight).to({rotation:44.9981,x:-64.75},26).to({rotation:29.9988,x:-64.7},32).to({rotation:0,x:-69},1).to({regY:6.8,rotation:90,x:-63.9,y:-106.9},9).to({regY:6.9,rotation:0,x:-69,y:-107.25},9).to({regY:6.8,rotation:90,x:-63.9,y:-106.9},9).to({regY:6.9,rotation:0,x:-69,y:-107.25},9).to({rotation:-51.2391,x:-85.8,y:-107.2},1).to({rotation:29.9988,x:-64.7,y:-107.25},13).to({rotation:-51.2391,x:-85.8,y:-107.2},13).to({rotation:29.9988,x:-64.7,y:-107.25},1).to({regY:7,rotation:50.7014,x:-37.55,y:-87.3},22).wait(1));

	// body
	this.body = new lib.bodycopy5();
	this.body.name = "body";
	this.body.setTransform(-60.15,-88.15,1.3204,1.3204,0,0,0,21.2,28.7);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(95).to({regY:28.6,rotation:-14.9987,x:-70.6,y:-88.25},1).to({regY:28.7,rotation:0,x:-60.15,y:-88.15},13).to({regY:28.6,rotation:-14.9987,x:-70.6,y:-88.25},13).to({regY:28.7,rotation:0,x:-60.15,y:-88.15},1).to({rotation:52.2456,x:-45.55,y:-64.75},22).wait(1));

	// legRight
	this.legRight = new lib.legcopy2();
	this.legRight.name = "legRight";
	this.legRight.setTransform(-67.7,-53.1,1.3203,1.3203,-44.9995,0,0,40.1,12.8);

	this.timeline.addTween(cjs.Tween.get(this.legRight).wait(58).to({scaleX:1.3204,scaleY:1.3204,rotation:-80.4721},1).to({regY:12.7,scaleX:1.3203,scaleY:1.3203,rotation:-5.4727,x:-67.75,y:-53.15},9).to({regY:12.8,scaleX:1.3204,scaleY:1.3204,rotation:-80.4721,x:-67.7,y:-53.1},9).to({regY:12.7,scaleX:1.3203,scaleY:1.3203,rotation:-5.4727,x:-67.75,y:-53.15},9).to({regY:12.8,scaleX:1.3204,scaleY:1.3204,rotation:-80.4721,x:-67.7,y:-53.1},9).to({scaleX:1.3203,scaleY:1.3203,rotation:-44.9995},1).wait(50));

	// face
	this.face = new lib.face();
	this.face.name = "face";
	this.face.setTransform(-51.6,-150,1.3204,1.3204,0,0,0,7.5,5.8);

	this.timeline.addTween(cjs.Tween.get(this.face).wait(8).to({x:-61.05},6).wait(16).to({x:-51.6},6).wait(32).to({x:-56.15},9).to({x:-51.6},9).wait(9).to({rotation:-14.9987,x:-77.95,y:-149.5},1).to({rotation:0,x:-51.6,y:-150},13).to({rotation:-14.9987,x:-77.95,y:-149.5},13).to({rotation:0,x:-51.6,y:-150},1).to({scaleX:1.3203,scaleY:1.3203,rotation:16.1308,x:-33.95,y:-125.05},7).to({rotation:50.6986,x:-10.05,y:-81.35},15).wait(1));

	// head
	this.head = new lib.headcopy4();
	this.head.name = "head";
	this.head.setTransform(-61.95,-152.2,1.3204,1.3204,0,0,0,18.7,23.6);

	this.timeline.addTween(cjs.Tween.get(this.head).wait(95).to({regX:18.6,regY:23.5,rotation:-14.9987,x:-88.65,y:-149.05},1).to({regX:18.7,regY:23.6,rotation:0,x:-61.95,y:-152.2},13).to({regX:18.6,regY:23.5,rotation:-14.9987,x:-88.65,y:-149.05},13).to({regX:18.7,regY:23.6,rotation:0,x:-61.95,y:-152.2},1).to({regX:18.6,regY:23.5,scaleX:1.3203,scaleY:1.3203,rotation:16.1308,x:-42.55,y:-129.75},7).to({rotation:50.6986,x:-14.85,y:-90.95},15).wait(1));

	// handLeft
	this.handLeft = new lib.handcopy2();
	this.handLeft.name = "handLeft";
	this.handLeft.setTransform(-55.5,-110.8,1.3203,1.3203,13.0071,0,0,8.3,7.4);

	this.timeline.addTween(cjs.Tween.get(this.handLeft).wait(14).to({scaleX:1.3202,scaleY:1.3202,rotation:-61.9926,x:-55.4,y:-110.75},6).to({rotation:-51.9926,y:-110.8},5).to({rotation:-61.9926,y:-110.75},5).to({scaleX:1.3203,scaleY:1.3203,rotation:13.0071,x:-55.5,y:-110.8},6).to({rotation:13.0071},22).to({regY:7.5,rotation:118.0059,x:-55.7,y:-104.5},1).to({regY:7.4,rotation:-31.9945,x:-55.55,y:-104.55},9).to({regY:7.5,rotation:118.0059,x:-55.7,y:-104.5},9).to({regY:7.4,rotation:-31.9945,x:-55.55,y:-104.55},9).to({regY:7.5,rotation:118.0059,x:-55.7,y:-104.5},9).to({regY:7.4,rotation:245.706,x:-55.45,y:-110.85},1).to({rotation:373.0071,x:-55.5,y:-110.8},13).to({rotation:245.706,x:-55.45,y:-110.85},13).to({rotation:373.0071,x:-55.5,y:-110.8},1).to({regY:7.5,rotation:397.4902,x:-26.4,y:-87.65},22).wait(1));

	// legLeft
	this.legLeft = new lib.legcopy2();
	this.legLeft.name = "legLeft";
	this.legLeft.setTransform(-52.3,-61.1,1.3203,1.3203,-46.4681,0,0,43.1,14.8);

	this.timeline.addTween(cjs.Tween.get(this.legLeft).wait(58).to({rotation:-7.2738,y:-60.95},1).to({regX:43,regY:14.7,scaleX:1.3202,scaleY:1.3202,rotation:-77.2349,x:-52.45,y:-61},9).to({regX:43.1,regY:14.8,scaleX:1.3203,scaleY:1.3203,rotation:-7.2738,x:-52.3,y:-60.95},9).to({regX:43,regY:14.7,scaleX:1.3202,scaleY:1.3202,rotation:-77.2349,x:-52.45,y:-61},9).to({regX:43.1,regY:14.8,scaleX:1.3203,scaleY:1.3203,rotation:-7.2738,x:-52.3,y:-60.95},9).to({rotation:-46.4681,y:-61.1},1).wait(50));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-66,-5.65,0.6626,0.5723,0,0,0,95.4,24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:95.3,scaleY:0.5722,x:-66.05},59).to({scaleX:0.7672,x:-66},9).to({scaleX:0.6626,x:-66.05},9).to({scaleX:0.7672,x:-66},9).to({regX:95.4,scaleX:0.6626,scaleY:0.5723},9).to({regX:95.3,scaleX:0.4952,x:-60.2},1).to({regX:95.4,scaleX:0.6626,x:-66},13).to({regX:95.3,scaleX:0.4952,x:-60.2},13).to({regX:95.4,scaleX:0.6626,x:-66},1).wait(23));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-201.7,-186.7,223.89999999999998,211.2);


(lib.Character5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":65,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-171.1,-187.55);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(94).to({x:-139.6,y:-147.1},28).wait(1));

	// armRight
	this.armRight = new lib.armRight();
	this.armRight.name = "armRight";
	this.armRight.setTransform(-77.6,-63.75,0.9999,0.9999,1.0353,0,0,60.8,-2.4);

	this.timeline.addTween(cjs.Tween.get(this.armRight).to({rotation:14.6249,x:-75.7,y:-66.35},13).to({rotation:1.0353,x:-77.6,y:-63.75},15).to({rotation:1.0353},1).to({rotation:24.998,x:-76.55,y:-48.2},10).to({rotation:-1.9074,x:-76.9,y:-59.5},7).to({regY:-2.5,rotation:-0.7642,x:-75.6,y:-75.45},7).to({regY:-2.6,rotation:19.5101,x:-73.8,y:-66.7},5).to({regY:-2.4,rotation:1.0353,x:-77.6,y:-63.75},6).to({rotation:1.0353},1).to({regY:-2.3,rotation:61.0353,x:-77.65,y:-56.85},13).to({regY:-2.4,rotation:1.0353,x:-77.6,y:-63.75},15).to({rotation:1.0353},1).to({regX:61,regY:-2.3,rotation:-163.9655,x:-77.9,y:-31.7},28).wait(1));

	// hat
	this.hat = new lib.hat();
	this.hat.name = "hat";
	this.hat.setTransform(-67.95,-122.75,1,1,0,0,0,32.2,21.7);

	this.timeline.addTween(cjs.Tween.get(this.hat).to({rotation:-6.9218,x:-65.8,y:-121.2},13).to({rotation:0,x:-67.95,y:-122.75},15).wait(1).to({rotation:14.9983,x:-76.35,y:-123.25},10).to({regX:32.1,regY:21.6,rotation:-8.3998,x:-61.45,y:-123.85},14).to({regX:32.2,regY:21.7,rotation:0,x:-67.95,y:-122.75},11).wait(30).to({regX:32.1,rotation:53.9724,x:-25.9,y:-87.5},28).wait(1));

	// head
	this.head = new lib.headcopy3();
	this.head.name = "head";
	this.head.setTransform(-49.4,-75.7,1,1,0,0,0,48.7,50.4);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:48.6,rotation:6.9218,x:-45.35},13).to({regX:48.7,rotation:0,x:-49.4},15).wait(1).to({rotation:-24.6989,x:-59.35},10).to({regX:48.6,scaleX:0.9999,scaleY:0.9999,rotation:19.1311,x:-41.4},14).to({regX:48.7,scaleX:1,scaleY:1,rotation:0,x:-49.4},11).wait(30).to({x:-43.15,y:-48.85},28).wait(1));

	// legRight
	this.legRight = new lib.legcopy();
	this.legRight.name = "legRight";
	this.legRight.setTransform(-57.7,-35.75,1,1,0,0,0,21.5,2.8);

	this.timeline.addTween(cjs.Tween.get(this.legRight).to({regX:21.4,rotation:-6.9218,x:-58.2,y:-35.15},13).to({regX:21.5,rotation:0,x:-57.7,y:-35.75},15).wait(1).to({regX:21.4,rotation:-9.7469,x:-53.65,y:-41.65},4).to({regX:21.5,rotation:0,x:-51.5,y:-35.75},2).to({x:-57.7},6).to({rotation:-10.4831,x:-54.6,y:-43.25},3).to({rotation:0,x:-51.5,y:-35.75},3).to({x:-57.7},6).to({rotation:-8.9893,x:-54.6,y:-41.4},3).to({rotation:0,x:-51.5,y:-35.75},3).to({x:-57.7},5).wait(59));

	// legLeft
	this.legLeft = new lib.legcopy();
	this.legLeft.name = "legLeft";
	this.legLeft.setTransform(-37.25,-42.8,1,1,0,0,0,26.9,5.8);

	this.timeline.addTween(cjs.Tween.get(this.legLeft).wait(28).to({x:-32.15},1).to({x:-42.1},6).to({rotation:-14.9985,x:-35.5,y:-46.95},4).to({rotation:0,x:-32.15,y:-42.8},2).to({x:-40.75},6).to({regY:5.7,rotation:-11.2302,x:-36.5,y:-47.55},3).to({regY:5.8,rotation:0,x:-32.15,y:-42.8},3).to({x:-39.65},6).to({regY:5.7,rotation:-14.9985,x:-35.2,y:-47.5},3).to({regY:5.8,rotation:0,x:-32.15,y:-42.8},2).to({x:-37.25},1).to({regY:5.7,rotation:-59.9988,x:-17.35,y:-43.55},13).to({regY:5.8,rotation:0,x:-37.25,y:-42.8},15).wait(30));

	// armLeft
	this.armLeft = new lib.armLeft();
	this.armLeft.name = "armLeft";
	this.armLeft.setTransform(-14.5,-68.7,1,1,38.7487,0,0,6.4,31.8);

	this.timeline.addTween(cjs.Tween.get(this.armLeft).to({rotation:20.8643,x:-12.8,y:-76.55},13).to({rotation:38.7487,x:-14.5,y:-68.7},15).wait(1).to({rotation:8.7488,x:-22.4,y:-80},10).to({regX:6.3,regY:31.7,rotation:-12.8497,x:-20.25,y:-79.65},7).to({regX:6.4,regY:31.8,rotation:38.7487,x:-14.5,y:-68.7},18).wait(1).to({rotation:-12.9641,x:-14.4,y:-92.4},13).to({rotation:38.7487,x:-14.5,y:-68.7},15).wait(1).to({rotation:68.7483,x:-43.25,y:-53.8},28).wait(1));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-54.2,-7.75,0.7099,0.7099,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.6606,scaleY:0.6606,x:-54.15},13).to({scaleX:0.7099,scaleY:0.7099,x:-54.2},15).wait(95));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-171.3,-187.7,202.20000000000002,205);


(lib.Character4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":65,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-197.6,-273.1);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(123));

	// Layer_6
	this.instance = new lib.Symbol5();
	this.instance.setTransform(-64.4,-8.75,1,1,0,0,0,52.2,252.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(8).to({y:-15.75},4).to({y:-8.75},2).wait(14).to({rotation:-4.4659,x:-75.5,y:-14.85},1).to({regX:52.1,rotation:1.3247,x:-71.9,y:-33.7},6).to({rotation:10.9826,x:-65.5,y:-16.4},10).to({scaleX:0.9999,scaleY:0.9999,rotation:3.665,x:-70.25,y:-34.9},9).to({regX:52.2,scaleX:1,scaleY:1,rotation:-4.4659,x:-75.5,y:-14.85},10).to({rotation:0,x:-64.4,y:-8.75},1).wait(7).to({y:-42.05},4).to({y:-8.75},3).wait(4).to({y:-42.05},4).to({y:-8.75},3).wait(4).to({regX:52.1,rotation:-95.5252,x:-19.9,y:-53.15},13).to({rotation:-91.3133,y:-53.2},2).to({rotation:-95.5252,y:-53.15},2).wait(12));

	// Layer_3
	this.instance_1 = new lib.Symbol17();
	this.instance_1.setTransform(-64.45,-8.7,0.9396,0.7533,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({scaleX:0.8231,scaleY:0.6599,x:-64.4,y:-8.65},4).to({scaleX:0.9396,scaleY:0.7533,x:-64.45,y:-8.7},2).wait(14).to({regY:24.6,scaleX:0.7592,scaleY:0.6086,x:-72.45,y:-8.2},1).to({regY:24.4,scaleX:0.6208,scaleY:0.4977,x:-71,y:-0.35},6).to({regY:24.6,scaleX:0.7592,scaleY:0.6086,x:-58.45,y:-9.2},10).to({regY:24.4,scaleX:0.6208,scaleY:0.4977,x:-61,y:-7.35},9).to({regY:24.6,scaleX:0.7592,scaleY:0.6086,x:-72.45,y:-8.2},10).to({regY:24.7,scaleX:0.9396,scaleY:0.7533,x:-64.45,y:-8.7},1).wait(7).to({regX:95.4,regY:24.6,scaleX:0.5898,scaleY:0.4728,y:-8.65},4).to({regX:95.5,regY:24.7,scaleX:0.9396,scaleY:0.7533,y:-8.7},3).wait(4).to({regX:95.4,regY:24.6,scaleX:0.5898,scaleY:0.4728,y:-8.65},4).to({regX:95.5,regY:24.7,scaleX:0.9396,scaleY:0.7533,y:-8.7},3).wait(4).to({regX:95.4,scaleX:1.5955,x:-136.25,y:-4.7},13).wait(16));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-288.4,-294.8,377,310.1);


(lib.Character3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":38,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_37 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(9).call(this.frame_37).wait(56).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-145.15,-155.9);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(123));

	// ear
	this.ear = new lib.ear();
	this.ear.name = "ear";
	this.ear.setTransform(-58.45,-94.65,1,1,0,0,0,5.7,0.6);

	this.timeline.addTween(cjs.Tween.get(this.ear).wait(16).to({regX:5.8,regY:0.7,rotation:29.1938,x:-58.4,y:-94.5},4).to({regX:5.7,regY:0.6,rotation:0,x:-58.45,y:-94.65},4).wait(5).to({regX:5.8,regY:0.7,rotation:29.1938,x:-58.4,y:-94.5},4).to({regX:5.7,regY:0.6,rotation:0,x:-58.45,y:-94.65},4).wait(17).to({regX:5.8,regY:0.7,rotation:29.1938,x:-58.4,y:-94.5},4).to({regX:5.7,regY:0.6,rotation:0,x:-58.45,y:-94.65},4).to({y:-115.65},4).to({regY:0.7,rotation:44.9994,x:-58.5,y:-94.6},4).to({regX:5.6,regY:0.6,scaleX:0.9999,scaleY:0.9999,rotation:-33.7497,x:-58.6,y:-94.8},5).to({regX:5.7,scaleX:1,scaleY:1,rotation:0,x:-58.45,y:-94.65},7).to({regX:5.8,regY:0.7,rotation:29.1938,x:-58.4,y:-94.5},4).to({regX:5.7,regY:0.6,rotation:0,x:-58.45,y:-94.65},4).wait(4).to({rotation:-23.5432,y:-84.35},28).wait(1));

	// body
	this.body = new lib.bodycopy3();
	this.body.name = "body";
	this.body.setTransform(-63.65,-61.85,1,1,0,0,0,66.5,41.2);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(62).to({y:-82.85},4).to({y:-61.85},4).wait(24).to({x:-63.6,y:-47.85},28).wait(1));

	// tail
	this.tail = new lib.tail();
	this.tail.name = "tail";
	this.tail.setTransform(-137.65,-82.1,1,1,0,0,0,27.1,9.2);

	this.timeline.addTween(cjs.Tween.get(this.tail).to({regX:27.2,scaleX:0.834,x:-133.05},4).to({regX:27.1,scaleX:1,x:-137.65},3).to({regX:27.2,scaleX:0.834,x:-133.05},4).to({regX:27.1,scaleX:1,x:-137.65},3).to({regX:27.2,scaleX:0.834,x:-133.05},3).to({regX:27.1,scaleX:1,x:-137.65},3).wait(9).to({regX:27.2,scaleX:0.834,x:-133.05},4).to({regX:27.1,scaleX:1,x:-137.65},4).wait(1).to({regX:27.2,scaleX:0.834,x:-133.05},4).to({regX:27.1,scaleX:1,x:-137.65},3).to({regX:27.2,scaleX:0.834,x:-133.05},4).to({regX:27.1,scaleX:1,x:-137.65},3).to({regX:27.2,scaleX:0.834,x:-133.05},3).to({regX:27.1,scaleX:1,x:-137.65},3).wait(4).to({y:-103.1},4).to({regX:27.2,scaleX:0.834,x:-133.05,y:-82.1},4).to({regX:27.1,scaleX:1,x:-137.65},3).to({regX:27.2,scaleX:0.834,x:-133.05},4).to({regX:27.1,scaleX:1,x:-137.65},3).to({regX:27.2,scaleX:0.834,x:-133.05},3).to({regX:27.1,scaleX:1,x:-137.65},3).wait(8).to({rotation:-59.9996,x:-137.6,y:-38.1},28).wait(1));

	// legRightFront
	this.legRightFront = new lib.legRight();
	this.legRightFront.name = "legRightFront";
	this.legRightFront.setTransform(-34.3,-23.9,1,1,0,0,0,20.8,20.8);

	this.timeline.addTween(cjs.Tween.get(this.legRightFront).wait(29).to({x:-29.3},2).to({x:-34.3},2).to({x:-29.3},2).to({x:-34.3},2).wait(25).to({y:-44.9},4).to({y:-23.9},4).wait(53));

	// legLeftFront
	this.legLeftFront = new lib.legLeft();
	this.legLeftFront.name = "legLeftFront";
	this.legLeftFront.setTransform(-27.85,-23.9,1,1,0,0,0,20.8,20.8);

	this.timeline.addTween(cjs.Tween.get(this.legLeftFront).wait(29).to({x:-32.85},2).to({x:-27.85},2).to({x:-32.85},2).to({x:-27.85},2).wait(25).to({y:-44.9},4).to({y:-23.9},4).wait(53));

	// legRightBack
	this.legRightBack = new lib.legRight();
	this.legRightBack.name = "legRightBack";
	this.legRightBack.setTransform(-109.3,-23.9,1,1,0,0,0,20.8,20.8);

	this.timeline.addTween(cjs.Tween.get(this.legRightBack).wait(29).to({x:-104.3},2).to({x:-109.3},2).to({x:-104.3},2).to({x:-109.3},2).wait(25).to({y:-44.9},4).to({y:-23.9},4).wait(53));

	// legLeftBack
	this.legLeftBack = new lib.legLeft();
	this.legLeftBack.name = "legLeftBack";
	this.legLeftBack.setTransform(-102.85,-23.9,1,1,0,0,0,20.8,20.8);

	this.timeline.addTween(cjs.Tween.get(this.legLeftBack).wait(29).to({x:-107.85},2).to({x:-102.85},2).to({x:-107.85},2).to({x:-102.85},2).wait(25).to({y:-44.9},4).to({y:-23.9},4).wait(53));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-78.4,-7.3,1.042,0.5385,0,0,0,95.5,24.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(123));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-177.9,-156.1,199.20000000000002,162.29999999999998);


(lib.Character2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":65,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-255.05,-156.3);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(123));

	// hand
	this.hand = new lib.handcopy();
	this.hand.name = "hand";
	this.hand.setTransform(-173.75,-56.75,0.758,0.758,0,0,0,31.7,11);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(29).to({regX:31.6,regY:10.9,x:-165.95,y:-64.85},3).to({regX:31.7,regY:11,x:-160.7,y:-56.75},2).to({x:-173.75},5).to({regX:31.6,regY:10.9,x:-160.7,y:-61.95},4).to({regX:31.7,regY:11,x:-154.1,y:-56.75},2).to({x:-173.75,y:-66.75},3).to({y:-56.75},5).to({regX:31.6,regY:10.9,x:-165.95,y:-64.85},3).to({regX:31.7,regY:11,x:-160.7,y:-56.75},2).to({x:-173.75},6).wait(17).to({y:-69.8},3).to({y:-56.75},2).wait(37));

	// head
	this.head = new lib.headcopy();
	this.head.name = "head";
	this.head.setTransform(-135.45,-81.2,0.758,0.758,38.2347,0,0,45.1,125.1);

	this.timeline.addTween(cjs.Tween.get(this.head).to({regX:45.2,rotation:29.9992,x:-135.35,y:-81.15},10).to({regX:45.1,regY:125.2,rotation:41.9876,x:-135.45},6).to({regY:125.1,rotation:38.2347,y:-81.2},12).wait(1).to({regX:45.2,regY:125,rotation:-6.713,x:-135.3},10).to({regX:45.1,regY:125.2,rotation:41.9876,x:-135.45,y:-81.15},6).to({regX:45,rotation:41.3959,x:-135.5,y:-92.45},3).to({regX:45.1,rotation:41.9876,x:-135.45,y:-81.15},2).to({regY:125.1,rotation:38.2347,y:-81.2},14).wait(1).to({regX:45.2,regY:125,rotation:-6.713,x:-135.3},10).to({regX:45.1,regY:125.2,rotation:41.9876,x:-135.45,y:-81.15},6).to({regX:45,rotation:41.3959,x:-135.5,y:-92.45},3).to({regX:45.1,rotation:41.9876,x:-135.45,y:-81.15},2).to({regY:125.1,rotation:38.2347,y:-81.2},7).wait(1).to({x:-141.1,y:-49.15},28).wait(1));

	// jaw
	this.jaw = new lib.jaw();
	this.jaw.name = "jaw";
	this.jaw.setTransform(-142.1,-64.3,0.758,0.758,0,0,0,22.5,19.4);

	this.timeline.addTween(cjs.Tween.get(this.jaw).wait(45).to({y:-75.55},3).to({y:-64.3},2).wait(31).to({y:-75.55},3).to({y:-64.3},2).wait(8).to({y:-53.05},28).wait(1));

	// leg
	this.leg = new lib.leg();
	this.leg.name = "leg";
	this.leg.setTransform(-211.25,-39.5,0.758,0.758,0,0,0,38,6.8);

	this.timeline.addTween(cjs.Tween.get(this.leg).wait(29).to({regX:37.9,x:-198.85,y:-46.85},4).to({regX:38,x:-198.15,y:-39.5},2).to({x:-211.25},4).to({regX:37.9,x:-199.6,y:-44.65},4).to({regX:38,x:-193.7,y:-39.5},2).to({x:-211.25,y:-50.75},3).to({y:-39.5},2).to({regX:37.9,x:-198.95,y:-45.55},6).to({regX:38,x:-198.8,y:-39.5},2).to({x:-211.25},6).wait(17).to({y:-50.75},3).to({y:-39.5},2).wait(37));

	// body
	this.body = new lib.bodycopy2();
	this.body.name = "body";
	this.body.setTransform(-194.8,-55.3,0.758,0.758,-7.4742,0,0,82.5,51.2);

	this.timeline.addTween(cjs.Tween.get(this.body).wait(45).to({y:-66.55},3).to({y:-55.3},2).wait(31).to({y:-66.55},3).to({y:-55.3},2).wait(8).to({y:-44.05},28).wait(1));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-118.15,-12.6,1.4577,0.7533,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(45).to({scaleX:1.2767,scaleY:0.6598,x:-118.1,y:-12.55},3).to({scaleX:1.4577,scaleY:0.7533,x:-118.15,y:-12.6},2).wait(31).to({scaleX:1.3737,scaleY:0.7099,x:-118.1,y:-12.55},3).to({scaleX:1.4577,scaleY:0.7533,x:-118.15,y:-12.6},2).wait(37));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-261.8,-188.5,283,222.8);


(lib.Character1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":29,"win":65,"lose":94};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_28 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_64 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_93 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_122 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(36).call(this.frame_64).wait(29).call(this.frame_93).wait(29).call(this.frame_122).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-197.6,-273.1);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(123));

	// hand_right
	this.hand_right = new lib.hand();
	this.hand_right.name = "hand_right";
	this.hand_right.setTransform(-71.55,-162.45,1,1,36.1925,0,0,10.7,7.5);

	this.timeline.addTween(cjs.Tween.get(this.hand_right).to({regX:10.6,rotation:51.1916,x:-62.85,y:-164.9},14).to({regX:10.7,rotation:36.1925,x:-71.55,y:-162.45},14).to({regY:7.4,scaleY:1.1159,rotation:-28.8024,x:-46.45,y:-158.2},1).to({rotation:-58.8015,x:-85.85,y:-190.3},16).to({rotation:-28.8024,x:-46.45,y:-158.2},19).to({regY:7.5,scaleY:1,rotation:36.1925,x:-71.55,y:-162.45},1).to({regX:10.6,rotation:51.1916,x:-62.85,y:-164.9},14).to({regX:10.7,rotation:36.1925,x:-71.55,y:-162.45},14).wait(1).to({regX:10.6,rotation:6.1932,x:-31.2,y:-158.15},28).wait(1));

	// upper_leg_right
	this.upper_leg_right = new lib.upper_leg();
	this.upper_leg_right.name = "upper_leg_right";
	this.upper_leg_right.setTransform(-59.25,-108,1,1,0,0,0,13.3,6.1);

	this.timeline.addTween(cjs.Tween.get(this.upper_leg_right).to({regY:6.2,rotation:-8.4825,y:-107.9},14).to({regY:6.1,rotation:0,y:-108},14).to({regY:6,rotation:-29.9969,x:-59.35,y:-100.1},1).to({rotation:-14.9983,x:-82.7,y:-136.2},16).to({rotation:-29.9969,x:-59.35,y:-100.1},19).to({regY:6.1,rotation:0,x:-59.25,y:-108},1).to({regY:6.2,rotation:-8.4825,y:-107.9},14).to({regY:6.1,rotation:0,y:-108},14).wait(30));

	// head
	this.head = new lib.head();
	this.head.name = "head";
	this.head.setTransform(-50.15,-170.1,1,1,0,0,0,67.8,101.4);

	this.timeline.addTween(cjs.Tween.get(this.head).to({x:-38.6},14).to({x:-50.15},14).to({rotation:35.4454,x:-37.5,y:-162.35},1).to({rotation:20.4461,x:-80.85,y:-202.1},16).to({rotation:35.4454,x:-37.5,y:-162.35},19).to({rotation:0,x:-50.15,y:-170.1},1).to({x:-38.6},14).to({x:-50.15},14).wait(1).to({regY:101.3,rotation:69.2432,x:-15.75,y:-152.9},28).wait(1));

	// body
	this.body = new lib.bodycopy();
	this.body.name = "body";
	this.body.setTransform(-47.25,-93.75,1,1,0,0,0,35.3,88.7);

	this.timeline.addTween(cjs.Tween.get(this.body).to({regX:35.2,rotation:7.9631,x:-47.35},14).to({regX:35.3,rotation:0,x:-47.25},14).to({regX:35.1,scaleX:0.855,rotation:14.9983,x:-53.2,y:-85.9},1).to({regY:88.6,rotation:0,x:-74.6,y:-124.05},16).to({regY:88.7,rotation:14.9983,x:-53.2,y:-85.9},19).to({regX:35.3,scaleX:1,rotation:0,x:-47.25,y:-93.75},1).to({regX:35.2,rotation:7.9631,x:-47.35},14).to({regX:35.3,rotation:0,x:-47.25},14).wait(1).to({rotation:44.9994,x:-66.5,y:-93.5},28).wait(1));

	// Layer_5
	this.instance = new lib.Symbol4();
	this.instance.setTransform(-55.05,-12.9,1,1,0,0,0,17.5,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-54,y:-13.55},14).to({x:-55.05,y:-12.9},14).to({x:-65.55,y:-11.6},1).to({regX:17.4,regY:6.1,rotation:1.1655,x:-61.65,y:-21.85},7).to({regX:17.5,regY:6,rotation:-14.9988,x:-52.9,y:-45.1},9).to({regX:17.4,scaleX:0.9999,scaleY:0.9999,rotation:-7.8957,x:-59.05,y:-26.05},9).to({regX:17.5,regY:6.2,scaleX:1,scaleY:1,rotation:0,x:-65.55,y:-11.6},10).to({regY:6,scaleX:0.9999,scaleY:0.9999,x:-54.15,y:-11.25},1).wait(58));

	// lover_leg_right
	this.lover_leg_right = new lib.lower_leg();
	this.lover_leg_right.name = "lover_leg_right";
	this.lover_leg_right.setTransform(-59.2,-74,1,1,0,0,0,13.1,12.4);

	this.timeline.addTween(cjs.Tween.get(this.lover_leg_right).to({regY:12.3,rotation:5.2407,x:-52.9,y:-74.1},14).to({regY:12.4,rotation:0,x:-59.2,y:-74},14).to({regX:13,regY:12.3,rotation:29.9969,x:-41.95,y:-64.25},1).to({regX:13.1,rotation:-15.0005,x:-73.4,y:-102.25},16).to({regX:13,rotation:29.9969,x:-41.95,y:-64.25},19).to({regX:13.1,regY:12.4,rotation:0,x:-59.2,y:-74},1).to({regY:12.3,rotation:5.2407,x:-52.9,y:-74.1},14).to({regY:12.4,rotation:0,x:-59.2,y:-74},14).wait(30));

	// horse
	this.horse = new lib.horse();
	this.horse.name = "horse";
	this.horse.setTransform(-46.55,-65.5,1,1,0,0,0,32.4,197.1);

	this.timeline.addTween(cjs.Tween.get(this.horse).to({rotation:7.9692},14).to({rotation:0},14).to({regY:197,rotation:20.2129,x:-66,y:-65.55},1).to({rotation:-0.9364,x:-72.5,y:-101.15},16).to({rotation:20.2129,x:-66,y:-65.55},19).to({regY:197.1,rotation:0,x:-46.55,y:-65.5},1).to({rotation:7.9692},14).to({rotation:0},14).wait(1).to({regX:32.5,rotation:29.9992,x:-94.05,y:-44.45},28).wait(1));

	// upper_leg_right
	this.upper_leg_right_1 = new lib.upper_leg();
	this.upper_leg_right_1.name = "upper_leg_right_1";
	this.upper_leg_right_1.setTransform(-37.25,-109,1,1,0,0,0,13.3,8.1);

	this.timeline.addTween(cjs.Tween.get(this.upper_leg_right_1).to({rotation:-7.7063,x:-37.2},14).to({rotation:0,x:-37.25},14).to({rotation:-36.7342,x:-35.3,y:-97.65},1).to({rotation:-21.7345,x:-60.65,y:-137.1},16).to({rotation:-36.7342,x:-35.3,y:-97.65},19).to({rotation:0,x:-37.25,y:-109},1).to({rotation:-7.7063,x:-37.2},14).to({rotation:0,x:-37.25},14).wait(30));

	// hand_left
	this.hand_left = new lib.hand();
	this.hand_left.name = "hand_left";
	this.hand_left.setTransform(-36.55,-170.5,1,1,-35.7235,0,0,10.7,7.5);

	this.timeline.addTween(cjs.Tween.get(this.hand_left).to({x:-27.75,y:-166.5},14).to({x:-36.55,y:-170.5},14).to({rotation:-20.7237,x:-28.55,y:-160.95},1).to({regX:10.8,rotation:-50.7231,x:-66.9,y:-200.85},16).to({regX:10.7,rotation:-20.7237,x:-28.55,y:-160.95},19).to({rotation:-35.7235,x:-36.55,y:-170.5},1).to({x:-27.75,y:-166.5},14).to({x:-36.55,y:-170.5},14).wait(1).to({rotation:9.2756,x:2,y:-131.3},28).wait(1));

	// Layer_4
	this.instance_1 = new lib.Symbol4();
	this.instance_1.setTransform(-32.7,-15.8,1,1,0,0,0,17.5,6.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-35.95,y:-17.55},14).to({x:-32.7,y:-15.8},14).to({x:-36.1,y:-19.45},1).to({regX:17.4,regY:6.1,rotation:1.8739,x:-26.55,y:-25.2},7).to({regY:6.2,rotation:-29.9996,x:-11.25,y:-55.3},9).to({regY:6.1,rotation:-15.7895,x:-22.95,y:-29},9).to({regX:17.5,regY:6.2,rotation:0,x:-36.1,y:-19.45},10).to({regX:17.4,x:-35.85,y:-15.5},1).wait(58));

	// lower_leg_right
	this.lower_leg_right = new lib.lower_leg();
	this.lower_leg_right.name = "lower_leg_right";
	this.lower_leg_right.setTransform(-36.2,-77,1,1,0,0,0,14.1,12.4);

	this.timeline.addTween(cjs.Tween.get(this.lower_leg_right).to({rotation:7.6939,x:-31.65,y:-76.95},14).to({rotation:0,x:-36.2,y:-77},14).to({rotation:29.9969,x:-12.35,y:-69.75},1).to({regX:14.2,regY:12.5,rotation:-29.9989,x:-44.9,y:-105.15},16).to({regX:14.1,regY:12.4,rotation:29.9969,x:-12.35,y:-69.75},19).to({rotation:0,x:-36.2,y:-77},1).to({rotation:7.6939,x:-31.65,y:-76.95},14).to({rotation:0,x:-36.2,y:-77},14).wait(30));

	// Layer_3
	this.instance_2 = new lib.Symbol17();
	this.instance_2.setTransform(-50.75,-12.6,0.7533,0.7533,0,0,0,95.6,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:-45.95},14).to({x:-50.75},14).wait(1).to({regX:95.4,regY:24.6,scaleX:0.5394,scaleY:0.5394,x:-50.8},16).to({regX:95.6,regY:24.7,scaleX:0.7533,scaleY:0.7533,x:-50.75},19).wait(1).to({x:-45.95},14).to({x:-50.75},14).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-197.8,-315.3,302.3,354.2);


(lib.Character0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"wait":0,"run":30,"win":60,"lose":90};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		this.gotoAndPlay("wait");
	}
	this.frame_59 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_89 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(30).call(this.frame_59).wait(30).call(this.frame_89).wait(30).call(this.frame_119).wait(1));

	// Layer_2
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-287.05,-217.45);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(120));

	// wheelShield
	this.wheelShieldFront = new lib.wheelShield();
	this.wheelShieldFront.name = "wheelShieldFront";
	this.wheelShieldFront.setTransform(-67.95,-57.9,1,1,0,0,0,49.1,30.2);

	this.timeline.addTween(cjs.Tween.get(this.wheelShieldFront).to({y:-62.9},14).to({y:-57.9},15).wait(1).to({y:-62.9},14).to({y:-57.9},15).to({rotation:-12.0291,x:-60.75,y:-95.25},1).to({rotation:0,x:-67.95,y:-60.5},14).to({rotation:-12.0291,x:-60.75,y:-95.25},15).to({rotation:0,x:-67.95,y:-57.9},1).to({y:-44.3},29).wait(1));

	// wheelSpinning
	this.wheelSpinningFront = new lib.wheelSpinning();
	this.wheelSpinningFront.name = "wheelSpinningFront";
	this.wheelSpinningFront.setTransform(-68,-39,1,1,0,0,0,33.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.wheelSpinningFront).wait(30).to({rotation:360},29).to({regY:33.4,rotation:347.9709,x:-56.85,y:-76.9},1).to({regY:33.5,rotation:360,x:-68,y:-47.7},14).to({regY:33.4,rotation:347.9709,x:-56.85,y:-76.9},15).to({regY:33.5,rotation:360,x:-68,y:-39},1).wait(30));

	// wheelShield
	this.wheelShieldBack = new lib.wheelShield();
	this.wheelShieldBack.name = "wheelShieldBack";
	this.wheelShieldBack.setTransform(-218.95,-57.9,1,1,0,0,0,49.1,30.2);

	this.timeline.addTween(cjs.Tween.get(this.wheelShieldBack).to({y:-62.9},14).to({y:-57.9},15).wait(1).to({y:-62.9},14).to({y:-57.9},15).to({y:-73.9},1).to({y:-61.3},14).to({y:-73.9},15).to({y:-57.9},1).to({y:-44.3},29).wait(1));

	// wheelSpinning
	this.wheelSpinningBack = new lib.wheelSpinning();
	this.wheelSpinningBack.name = "wheelSpinningBack";
	this.wheelSpinningBack.setTransform(-219,-39,1,1,0,0,0,33.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.wheelSpinningBack).wait(30).to({rotation:360},29).to({y:-55},1).to({y:-48.4},14).to({y:-55},15).to({y:-39},1).wait(30));

	// body
	this.body = new lib.body();
	this.body.name = "body";
	this.body.setTransform(-139.55,-112.65,1,1,0,0,0,142.4,75.7);

	this.timeline.addTween(cjs.Tween.get(this.body).to({y:-107.65},14).to({y:-112.65},15).wait(1).to({y:-107.65},14).to({y:-112.65},15).to({regX:142.3,rotation:-6.7404,x:-139.65,y:-135.8},1).to({regX:142.4,rotation:0,x:-139.55,y:-102.05},14).to({regX:142.3,rotation:-6.7404,x:-139.65,y:-135.8},15).to({regX:142.4,rotation:0,x:-139.55,y:-112.65},1).to({y:-91.05},29).wait(1));

	// Layer_3
	this.instance = new lib.Symbol17();
	this.instance.setTransform(-140.5,-21.4,1.5366,1,0,0,0,95.5,24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.4434,x:-140.45,y:-19},14).to({scaleX:1.5366,x:-140.5,y:-21.4},15).wait(1).to({scaleX:1.4434,x:-140.45,y:-19},14).to({scaleX:1.5366,x:-140.5,y:-21.4},15).wait(1).to({scaleX:1.4434,x:-140.45,y:-19},14).to({scaleX:1.5366,x:-140.5,y:-21.4},15).wait(31));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-287.2,-219.6,298,225.4);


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
	this.instance = new lib.flatMan();
	this.instance.setTransform(68.25,352.15,1,1,0,0,0,107,154.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape.setTransform(475.85,71.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_1.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_2
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(475.4,112,1,1,0,0,0,475.4,112);

	this.instance_2 = new lib.mn9();
	this.instance_2.setTransform(471,262.1,1,1,0,0,0,471,263.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Layer_6
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape_3.setTransform(475.85,71.825);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_4.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-38.7,-2,982.3000000000001,531.5), null);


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
	this.bg = new lib.Symbol3();
	this.bg.name = "bg";
	this.bg.setTransform(89.5,71.65,1,1,0,0,0,173.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(1));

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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-38.7,-7,985.7,543), null);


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
	this.character13 = new lib.Character13();
	this.character13.name = "character13";
	this.character13.setTransform(448.55,-33.2);

	this.character12 = new lib.Character12();
	this.character12.name = "character12";
	this.character12.setTransform(-107,-65.3);

	this.character11 = new lib.Character11();
	this.character11.name = "character11";
	this.character11.setTransform(681.45,-76.9);

	this.character10 = new lib.Character10();
	this.character10.name = "character10";
	this.character10.setTransform(842.9,-139.95);

	this.character9 = new lib.Character9();
	this.character9.name = "character9";
	this.character9.setTransform(1539.05,-210);

	this.character8 = new lib.Character8();
	this.character8.name = "character8";
	this.character8.setTransform(1227.7,-134.75);

	this.character7 = new lib.Character7();
	this.character7.name = "character7";
	this.character7.setTransform(1837,-220.7);

	this.character6 = new lib.Character6();
	this.character6.name = "character6";
	this.character6.setTransform(117.2,-86.4);

	this.character5 = new lib.Character5();
	this.character5.name = "character5";
	this.character5.setTransform(1504.4,-449.15);

	this.character4 = new lib.Character4();
	this.character4.name = "character4";
	this.character4.setTransform(-402.3,-133.35);

	this.character3 = new lib.Character3();
	this.character3.name = "character3";
	this.character3.setTransform(481.45,-389.65);

	this.character2 = new lib.Character2();
	this.character2.name = "character2";
	this.character2.setTransform(549.4,-206.65);

	this.character1 = new lib.Character1();
	this.character1.name = "character1";
	this.character1.setTransform(197.8,-192.85);

	this.character0 = new lib.Character0();
	this.character0.name = "character0";
	this.character0.setTransform(1222.9,-431.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.character0},{t:this.character1},{t:this.character2},{t:this.character3},{t:this.character4},{t:this.character5},{t:this.character6},{t:this.character7},{t:this.character8},{t:this.character9},{t:this.character10},{t:this.character11},{t:this.character12},{t:this.character13}]}).wait(1));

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

	// clouds
	this.sky = new lib.Symbol44();
	this.sky.name = "sky";
	this.sky.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.timeline.addTween(cjs.Tween.get(this.sky).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-129.1,-384.1,2010.6999999999998,920.1);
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