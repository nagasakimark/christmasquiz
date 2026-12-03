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


(lib.wheela = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#69686B").s().p("AgUAVQgJgJAAgMQAAgLAJgJQAJgIALAAIAGAAQAIABAHAHQAJAJAAALQAAAMgJAJQgJAJgMgBQgLABgJgJg");
	this.shape.setTransform(0.025,0.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#152227").s().p("AixC9IgGgFQhMhMAAhsQAAhrBMhMQBMhMBrAAIAIAAQATABATACQBPANA7A8QBJBJADBoIAAAGIAAAHQgDBnhJBKIgGAFQhJBHhpAAQhnAAhKhHgAh+h+Qg0A0AABKQAABLA0A0QA1A0BKAAQBJAAA1g0QA0g0AAhLQAAhKg0g0QgogngygKQgSgDgSAAQhKAAg1A0gAgdAgIgBgBQgMgMAAgSQAAgSAMgMQAOgMAQAAIACAAIAFAAQANACALAKQAMANAAAQIAAABIAAABQAAARgMAMIgBABQgNALgRAAQgQAAgNgLgAgUgUQgJAJAAAMQAAAMAJAJQAJAIALAAQANAAAIgIQAJgJAAgMQAAgMgJgJQgHgGgIgCIgGAAQgLAAgJAIg");

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgyCFIAdgzQAKACALAAQALAAAKgCIAeAzQgYAJgbAAQgaAAgYgJgAA6A+IACgCQAPgQAGgUIA7AAQgHAsghAhIgNAMgAhkBlQggghgHgsIA7AAQAFAUAQAQIACACIgdAzIgOgMgABTgRQgFgYgSgRIAegzIAKAKQAjAjAGAvgAiMgRQAGgvAigjIALgKIAeAyQgSASgFAYgAAAhUQgMAAgMAEIgdgyQAZgLAcAAQAdAAAZAKIgdAzQgMgEgNAAg");
	this.shape_2.setTransform(0.025,0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#DDDCE2").s().p("Ah+B/Qg0g0AAhLQAAhKA0g0QA1g0BJAAQATAAARADQAzAKAoAnQA0A0AABKQAABLg0A0Qg1A0hKAAQhJAAg1g0gAgyCFQAYAJAaAAQAbAAAYgJIgegzQgKACgLABQgLgBgKgCgAA8A8IgCACIAdAzIANgMQAhghAHgsIg7AAQgGAUgPAQgAhkBlIAOAMIAdgzIgCgCQgQgQgFgUIg7AAQAHAsAgAhgAgegdQgMAMAAASQAAASAMAMIABABQANALAQAAQARAAAMgLIABgBQAMgMABgRIAAgBIAAgBQgBgQgMgNQgKgKgNgCIgGAAIgBAAQgRAAgNAMgAA8g6QASASAFAYIA6AAQgGgwgjgjIgKgKgAhkhjQgiAjgGAwIA6AAQAFgZASgRIgegzIgLAKgAAZhQIAdgyQgZgLgdABQgcAAgZAKIAdAyQAMgDAMgBQANABAMADg");
	this.shape_3.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheela, new cjs.Rectangle(-26,-26,52,52), null);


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

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#333333").ss(1,1,1).p("AgVgDQgBAIAFAHQAFAIAJABQAHACAIgFQAIgFABgJQACgHgFgIQgFgIgJgCQgIgBgHAFQgIAFgCAJg");
	this.shape.setTransform(-0.1406,0.1094);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgDAVQgJgBgFgIQgFgHABgIQACgJAIgFQAHgFAIABQAJACAFAIQAFAIgCAHQgBAJgIAFQgGAEgGAAIgDgBg");
	this.shape_1.setTransform(-0.1406,0.1094);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#999999").ss(2,1,1).p("ACFiDQgdgdgmgOQgOgFgPgDQgTgEgRAAQghgBgfAMQgUAIgTANQgQAKgNANQgbAZgNAjQgCADgBADQgFAOgDAQQgEASAAARQgBATAEASQADAOAGAOQABADABADQAHARALAQQALAPAMANQAcAdAnAOQAOAFAPADQATAEARAAIAAAAQAhAAAfgLQAUgIATgNQAQgKAMgNQABAAAAgBQAOgMAJgPQALgSAIgVQAFgOADgPQAEgSABgSQgBAAABAAQAAghgMgeQgHgVgNgTQgLgQgMgMIiECDIAAAAIAAAAIgBAAIAAAAIABABIAAAAICDCDAABAAIAAABIAAC6AABAAIgBAAIAAABIiDCDAABAAIAAAAIAAABIBACvAABAAIgBAAIAAAAIAAABIiuBAAAAAAIAAAAIi6AAAAAAAIAAAAIABAAAAAAAIhACvAiDiDICDCDAiuhBICuBBAg/ivIA/CvAABi6IAAC6ABCiuIhBCuACwg/IivA/AC8AAIi7AAICuBB");
	this.shape_2.setTransform(-0.101,0.0867);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("AjhgsQAAACAAABQgJAvAKAsQAJAoAZAmQAZAmAjAYQAmAaAwAJQBdATBPg1QBPg1AShdQAThdg1hPQg1hPhdgTQgCAAgCAAQhagRhOA0QhOA0gTBbQAAABAAABQAAABgBAAg");
	this.shape_3.setTransform(-0.0338,0.0163);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgsDhQgwgJgmgaQgjgYgZgmQgZgmgJgoQgKgsAJgvIAAgDIABgBIAAgCQAThbBOg0QBOg0BaARIAEAAQBdATA1BPQA1BPgTBdQgSBdhPA1Qg6AnhCAAQgXAAgZgFg");
	this.shape_4.setTransform(-0.0338,0.0163);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.wheel, new cjs.Rectangle(-24.1,-24,48.1,48.1), null);


(lib.waveFlag = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjUMtIhQjIQBugSBkhcIhUjTQBHhBBChmIAQgYIhXjYQBPhxBbg9IhQjMQBfg/BvgJIBRDLQhvAJhgBAIBXDZQhdA9hNBwIBUDTIgRAZQhBBlhHBBIBQDIIgFAEQhhBZhrARIgBAAgAoSI7IhVjTQB8A8BygSIBVDTQgbAEgcAAQhZAAhegugAkkJlgABHE4QBOhwBdg+IhVjSQBghABvgJIBUDSQhvAKhfA/IBQDIIgCACQhcA8hOBugAnQC4QBugRBlhcIhRjKQBHhBBChmIAQgYIhhj0IAGgJIAAAAQBLhsBZg8IBiD2QhdA+hOBxIBRDLIgQAYQhCBlhHBBIBXDZQhlBchuASgAIVEJIgFAAIhQjIQB4gKCKA2IBODDQiGgxh1AKgAq9CPIhSjKQB8A7BygSIBRDKQgbAFgcAAQhYAAhegugAHABBgAqDkIQBugTBkhaIBjD2QhlBbhuASgACdhIgAFsiRIhXjZQB4gKCJA1IBXDZQiKg1h3AKgAhkhzgAlOh/gADEo1Ihjj2QBqgIB4ArIASAGIABABIABAAIAOAFIBgDyQiKg1h3AKg");
	this.shape.setTransform(94.225,84.6623);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AJrA0IgOgGIAAAAIgCgBQiFgyhzAJQhqAJhcA8QhbA8hLBuIgRAZQhDBnhJBCQhpBhh0ASQiAAUiMhMIgFgCInOyEIAnAVQCDBGB3gTQBpgSBhhYQBFg/BBhkIARgZQBQhzBfg/QBjhCBzgKQB2gKCHAyIAJADIACABIACABIAPAGIAugSMAN3AirIhEAbgAmJIHIABAAQBrgRBhhZIAFgEIhQjIQBHhBBChlIARgZIhVjSQBOhxBdg9IBUDTQhcA+hOBvIBPDGQBNhuBcg8IACgCIhQjHQBfg/BvgKIBQDIIAFAAQB1gKCGAwIhOjCQiKg2h4AKIhUjTQB3gKCKA1IhXjZQiJg1h4AKIBXDZQhvAJhfBAIhXjZQBghABugJIhRjLQB3gKCKA1IhgjyIgOgFIgBAAIgBgBIgSgGQh4grhpAIIBiD2QhuAJhgA/IBRDMQhcA9hPBxIhRjLQBOhxBdg+Ihij2QhZA8hLBsIAAAAIgGAJIBhD0IgQAYQhCBmhHBBIhjj2QhkBahuATIBiD2QBugSBlhbIBRDLQhlBchuARIhRjLQhyATh8g8IBSDLQB8A8BxgTIBXDZQBugSBlhbIBUDSQhkBchuASIhVjTQhyASh8g8IBVDTQB8A9BygTgAlbgBIhXjZQBHhBBChmIAQgYIBXDZIgQAYQhCBmhHBBgAC3m3g");
	this.shape_1.setTransform(112.325,114.0846);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.waveFlag, new cjs.Rectangle(0,0,224.7,228.2), null);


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


(lib.tyre4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#130B13").s().p("AAbA7QgGgGAAgJQAAgIAGgGQAGgGAIAAQAJAAAGAGQAGAGAAAIQAAAJgGAGQgGAGgJAAQgIAAgGgGgAg3A7QgGgGAAgJQAAgIAGgGQAGgGAJAAQAIAAAGAGQAGAGAAAIQAAAJgGAGQgGAGgIAAQgJAAgGgGgAAbgdQgGgGAAgIQAAgJAGgGQAGgGAIAAQAJAAAGAGQAGAGAAAJQAAAIgGAGQgGAGgJAAQgIAAgGgGgAg3gdQgGgGAAgIQAAgJAGgGQAGgGAJAAQAIAAAGAGQAGAGAAAJQAAAIgGAGQgGAGgIAAQgJAAgGgGg");
	this.shape.setTransform(24.0404,23.9849,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_4
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AghA1IgFgEIgFgFQgTgSAAgaQABgGABgGIACgIQAEgMALgLQARgRAYgBIACgBIADAAQAYACARARQALALAEAMIACAIQABAGABAGQAAAagTASIgFAFIgEADQgPAKgUAAQgSAAgPgJg");
	this.shape_1.setTransform(23.9572,23.9387,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C8C8C8").s().p("Ak6GtIDQlJQgJgOgDgQIl0iJQAGgeAKgcIGCBQIACgCQAPgOARgJIAamHIAcgBIAaABIAhGJIABABQAOAHANANIAKAMIF5hcQAKAdAGAeIl5CcIDHFXQgRAOgRAMIj+kpQgMACgMAAIgHAAIkGEsQgXgPgWgSg");
	this.shape_2.setTransform(23.9572,22.5142,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#2A2A2A").s().p("AkNGoQgXgQgWgSQgUgRgTgTQiTiSAAjQQAAg3AKgzQAGgeAKgcQAkhpBVhUQCIiJC9gJIAcgBIAaAAQC/AJCJCKQBUBUAkBoQAKAcAGAeQALA0AAA3QAADQiTCSQgVAVgVARQgRAOgRAMQh6BTicAAQiWAAh3hNg");
	this.shape_3.setTransform(23.9572,23.9479,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_3
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#130B13").s().p("AnJHKQhAhBgrhKQgagsgSgwQgnhqAAh5QABkLC9i+QC+i9ELgBQEMABC+C9QC+C+AAELQAACqhNCKIgRAdQgoBAg4A5Qi+C+kMAAQkLAAi+i+g");
	this.shape_4.setTransform(23.9572,23.9572,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tyre4, new cjs.Rectangle(0,0,47.9,47.9), null);


(lib.tyre3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#999999").s().p("AgsAuQgTgTAAgaQAAgZATgUQASgTAbAAQAaAAASATQATAUAAAZQAAAagTATQgSASgaAAQgbAAgSgSgAgjgjQgQAQAAAVQAAAWAQAQQAPAPAWAAQAWAAAPgPQAQgQAAgWQAAgVgQgQQgPgQgWAAQgWAAgPAQg");
	this.shape.setTransform(21.775,21.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C5C5C5").s().p("AgkAnQgRgQABgWQgBgVARgQQAPgRAWABQAWgBAOARQAQAQABAVQgBAWgQAQQgOAPgWAAQgWAAgPgPgAgcgcQgMANAAAPQAAARAMAMQAMALAQAAQARAAALgLQAMgMAAgRQAAgPgMgNQgLgMgRAAQgQAAgMAMg");
	this.shape_1.setTransform(21.9,21.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgcAeQgMgNAAgRQAAgPAMgNQAMgMAQAAQARAAALAMQANANAAAPQAAARgNANQgLALgRAAQgQAAgMgLg");
	this.shape_2.setTransform(21.875,21.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_4
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgYAZQgLgKAAgPQAAgNALgLQAKgKAOAAQAPAAAKAKQALALAAANQAAAPgLAKQgKALgPAAQgOAAgKgLg");
	this.shape_3.setTransform(21.675,21.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer_2
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AieCfQhChCAAhdQAAhcBChCQBChCBcAAQBdAABCBCQBCBCAABcQAABdhCBCQhCBChdAAQhcAAhChCgAAQDIQAygDApgbIhHhSgAiTCIIAGAGQAjAjArAOIAShsgABcAeIBKBTQAbgnAGgwgAjIAAQAAAkALAfIBigyIhrgoQgCALAAAMgAgYgYQgLALAAANQAAAPALALQAKAKAOAAQAPAAAKgKQALgLAAgPQAAgNgLgLQgKgKgPAAQgOAAgKAKgABKg0IB4AAQgNgygngmgAiNiNQgSASgMAUIBlArIgjhtQgTALgRARgAgajGIAeBtIBGhhQgigOgoAAQgMAAgOACg");
	this.shape_4.setTransform(21.675,21.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// Layer_3
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#3E3835").s().p("AieCfQhChCAAhdQAAhcBChCQBChCBcAAQBdAABCBCQBCBCAABcQAABdhCBCQhCBChdAAQhcAAhChCg");
	this.shape_5.setTransform(21.675,21.675);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("Ai9C+QgggggTgmQgbg2AAhCQAAhuBOhPQBPhOBuAAQBvAABPBOQBOBPAABuQAABAgZA1QgUAnghAiQhPBOhvAAQhuAAhPhOgAieieQhCBCAABcQAABdBCBCQBCBCBcAAQBdAABChCQBChCAAhdQAAhchChCQhChChdAAQhcAAhCBCg");
	this.shape_6.setTransform(21.675,21.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	// Layer_1
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("Ai9C+QgggggTgmQgbg2AAhCQAAhuBOhPQBPhOBuAAQBvAABPBOQBOBPAABuQAABAgZA1QgUAnghAiQhPBOhvAAQhuAAhPhOg");
	this.shape_7.setTransform(21.675,21.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tyre3, new cjs.Rectangle(-5.1,-5.1,53.6,53.6), null);


(lib.tyre1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#C58C1B").s().p("AgbAcQgMgMAAgQQAAgPAMgMQAMgMAPAAQARAAALAMQAMAMAAAPQAAAQgMAMQgLAMgRAAQgPAAgMgMg");
	this.shape.setTransform(21.617,21.6355,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_4
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag1A3QgYgXAAggQAAgfAYgXQAWgWAfAAQAgAAAXAWQAWAXABAfQgBAggWAXQgXAXgggBQgfABgWgXg");
	this.shape_1.setTransform(21.6262,21.6447,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EAF5F8").s().p("AlaFbQiQiQAAjLQAAjKCQiQQCQiQDKAAQDLAACQCQQCQCQAADKQAADLiQCQQiQCQjLAAQjKAAiQiQgAhBCkIguEDQA1AOA6AAIA+k0QgcANgiAAQgKAAgKgBgAAjG0QBtgIBZg5IiaizgAlBEoIANANQBLBLBeAfIAojqgABlBlIgHAGIgJAyICpDHQAcgVAbgaQASgSAPgTIjNjnQgKAhgaAbgAmPCzQAXA0AnAuIEQiXQgTgJgQgQQgQgRgKgUIglgOgADJBBIChC1QA7hVANhogAm0AAQAABOAYBEIDVhuIjqhZQgDAaAAAbgAg1g1QgXAWAAAfQAAAgAXAXQAWAXAfAAQAgAAAXgXQAXgXAAggQAAgfgXgWQgXgXggAAQgfAAgWAXgACOAAIAjAmIEEgJIAAgdQAAgrgHgpIk8AAQAcAkAAAwgAmthQIEiBqQgCgNAAgNQAAgeAMgbIgNgnIjzhvQghA7gLBEgAjCmHIBYErIAGgIQApgoA4gBIhVkfQg4ALgyAagACihzIEFAAQgdhshUhUgAASijIAGAYQAfAEAZASIADACIArAAIChjVQgugpg0gagAk0k0QgnAngbAsIDcBdIhNjuQgpAZgkAlgAg5mxIBCDuICZjTQhLgehXAAQgcAAgdADg");
	this.shape_2.setTransform(21.617,21.6355,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer_3
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3E3835").s().p("AlaFbQiQiQAAjLQAAjKCQiQQCQiQDKAAQDLAACQCQQCQCQAADKQAADLiQCQQiQCQjLAAQjKAAiQiQg");
	this.shape_3.setTransform(21.617,21.6355,0.37,0.37);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AmcGdQhGhFgphSQg9h2AAiQQAAjxCsirQCrisDxAAQDyAACrCsQCsCrAADxQAACLg4BzQgqBWhKBJQirCsjyAAQjxAAirisgAlblaQiPCQAADKQAADMCPCPQCQCQDLAAQDLAACPiQQCQiPAAjMQAAjKiQiQQiPiQjLAAQjLAAiQCQg");
	this.shape_4.setTransform(21.6262,21.6262,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	// Layer_1
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AmcGdQhGhFgphSQg9h2AAiQQAAjxCsirQCrisDxAAQDyAACrCsQCsCrAADxQAACLg4BzQgqBWhKBJQirCsjyAAQjxAAirisg");
	this.shape_5.setTransform(21.6262,21.6262,0.37,0.37);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tyre1, new cjs.Rectangle(0,0,43.3,43.3), null);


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
	this.shape.setTransform(65.4337,13,1.272,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAAADIAAA+IAAAFQgEBchfAAgAn8AmIAAgFIABAFgAn8AhIAAAAg");
	this.shape_1.setTransform(65.4337,13,1.272,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(-0.7,-1.5,132.29999999999998,29), null);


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
	this.shape.graphics.f("#5F5B51").s().p("APBGGIgBgCQgCgDABgCQAAgEACgCIAFgBQADgBADACIADADIABAEQAAADgCACIgFADIgBABgAI6FFIgBgBIgBgBQgCgGABgCIACgCQADgDADAAIAGADIACABIAAACQABAFgBACIgGADIgBABgAC3FCIgEgBIgBgBIgCgHQAAgEAEgCQADgDAEACIACABQADACABAEQABAEgDACIgFADgAvNEgIgBgBIgBgBQgCgEAAgDQABgGAHAAQAEAAACACIACADQAEAFgFAEIgGACgArtEXIgBgBIgCgCIgBgGQAAgDAEgDQADgBAEABIADACQADACAAAEIAAAEQgBACgEABIgBABIgCAAgAPFDzIgIgBQgGgBgHgIQgEgFAAgDQgBgFAFgCQAFgCAEACIAJAHIAMACQAEADAAAFQgBAFgEADIgFABIgDgBgAmLDMIgCgHQAAgCACgEQACgCAFAAIACABIACABIADADQABABAAADQAAADgCACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAABgBAAIgCAAIgHgBgAtkCMIgBgGQgBgEACgDQACgCAFAAIADABIAEADQACADAAADQAAACgDACQAAAAgBABQAAAAgBAAQAAAAAAAAQgBABAAAAIgDAAIgBAAIgGgBgAFfCGIgBAAIgBgCIgCgEIAAgCIABgCQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEgBQAEAAACACIADAEQACAEgEAEIgEACIgCABgAiTBiIgBAAIgBgCQgDgFACgDIABgCQAEgEAFABIAEADIABABIABACQACAGgEACIgDABIgDABgAqjAbIgCgEQgBgEACgCIABgBQADgEAEACIADAAQAEADABADQABAEgDADQgBAAAAABQgBAAAAAAQgBAAAAAAQAAAAgBAAIgCABIgHgCgAGogqIgCgEQgBgDACgDIABgCQADgCAEABIADAAQAEADABADQABAFgDACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAAAgBAAIgCABIgHgCgALihBIgBgBIgBgCQgDgFACgDIACgCQADgDAFABIAEACIABABIABADQACAFgEADIgDABIgDABgAPBhYIgEgBIgBAAIgCgIQAAgEAEgBQADgDAEACIACABQADABABAEQABAFgDACIgFACgAnthvIgCgGQAAgEACgDQACgCAFAAIACABIAFADQABADAAACQAAADgCACQgBAAAAABQgBAAAAAAQgBAAAAAAQAAABgBAAIgCAAIgHgBgABKh0IgEgBIgBAAIgCgIQAAgEAEgCQADgCAFACIABAAQADADACADQABAFgDACIgFACgApFjOIgBAAIgBgBQgDgGACgDIABgCQAEgDAFABIAEADIABABIABABQACAGgEACIgDACIgDABgAIQjXIgBgBIgBgBIgBgHQAAgDAEgCQADgBAEABIACABQAEACAAAFIgBADQgBACgEACIgBAAIgBABgANVjtIgCgGIAAgBIABgDIACgEIAFgBIADAAIACABQADACABAEQABADgCADIgBACIgFABgACnkGIgBgGQgBgDACgDQACgCAFAAIADAAIABABIADADQACACAAADQAAADgDACQAAAAgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAIgDAAIgHgBgAIVlHIgBAAIgBgCIgCgEIAAgBIABgDQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBIAEAAQAEAAACABIADAEQACAFgEADIgEADIgCAAgAivloIgBAAIgBgBQgCgFAAgDQABgFAHAAQAEAAACACIACACQAEAGgFAEIgGACgACZl6IgBgGQgBgDACgCQACgCAFgBIADABIAEADQACADAAACQAAAEgDABQAAAAgBABQAAAAgBAAQAAAAAAAAQgBAAAAAAIgDABIgHgCg");
	this.shape.setTransform(79.095,45.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmac2, new cjs.Rectangle(-18.7,5.8,195.6,78.5), null);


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
	this.shape.graphics.f("#3B3B3B").s().p("EhJlAeWMAAAg8iIALAAIAGgBIAJABIAGgBIAFgBIAMACQgBgCARAAIAUACIBIgCIAUACQAIAAAFgBQADgCAEAAIAsADIArACIAygCIAeACIBIgCIBIgCIAZAEQAXAAAhgDQAggDAfAAQAiAAATADQARADAXAAIAqgEIBVACQAIAAAHgCQAJgCAGAAQAEAAAGAEQAHADAKAAQA1AAAVgFQAVgGAmAAQAsAFAkAAQAPAAAJADIAigEQAKgCALAAQAMAAAGACQAHACAGAAQAXgDAOAAQAMAAAPAEQAPAEANAAIBCgBIAlgDQAkgEAiAAIAlACIAkABQCCgDA4AAIAOgCQAKgCAFAAQARAAArAGQAqAFANAAICOgJIBOACIBOACQAVgDAOAAIAwAEQAiADAGgBIBigFIAxAAIAzgCQAbADAQAAIBmgEQAHAAAKACQALACAIAAQALAAAHACQAIACAHAAQAPAAAGgDQAGgDAHAAQAGAAAHADQAFADALAAQAZgDAPAAQAzAEAMAAIAVgCIAWgDIAaACQA4gDAWAAIAhgCIAggBIAOABIANACIAmgDIBuADIBbAAQAFAAANADQALACAIAAQAKAAAMgCQANgCAKAAIBDABIAPACIAQABIBBgBIAagBIAegCIAMAEIAFgBIAJABIAHgBIAEgBIAMACQgBgCARAAIAUACIBJgCIAUACQAIAAAEgBQAEgCAEAAIArADIAsACIAxgCIAeACIBIgCIBIgCIAZAEQAYAAAggDQAhgDAeAAQAjAAASADQASADAWAAIArgEIBVACQAHAAAIgCQAIgCAGAAQAEAAAHAEQAGADALAAQA1AAAVgFQAUgGAlAAQAtAFAjAAQAPAAAJADIAjgEQAJgCALAAQAMAAAGACQAHACAHAAQAWgDAPAAQAMAAAPAEQAPAEANAAIBBgBIAmgDQAjgEAiAAIAlACIAlABQCBgDA4AAIAPgCQAJgCAGAAQARAAAqAGQAqAFANAAIBngHIAfADIAaABIBBABIAQgBIAPgCIATAAIAXAAIAFgBIAUAAQAKAAANACQANACAKAAIAPgCQAgADAFgBIBigFIAyAAIAzgCQAbADAPAAIAvgCIAbABQAWAAA4ADIAEAAIABAAQAHACAIAAQAOAAAGgDIAIACIAWACIA5gEIAsADIAOABIAVgCIAIgCQAHADANAAQAJAAAHgCIABAAIADAAQA5gDAVAAIAbgBIAvACQAQAAAbgDIAzACIAxAAIBiAFQAFABAggDIAQACQAKAAAMgCQANgCALAAIATAAIAGABIAWAAIATAAIAPACIARABIBAgBIAagBIAfgDIBoAHQAMAAAqgFQArgGARAAQAGAAAIACIAQACQA3AACBADIAlgBIAlgCQAiAAAjAEIAmADIBCABQANAAAPgEQAPgEAMAAQAOAAAXADQAHAAAGgCQAGgCAMAAQAMAAAJACIAiAEQAJgDAPAAQAjAAAtgFQAmAAAVAGQAUAFA2AAQAKAAAHgDQAHgEADAAQAGAAAJACQAIACAGAAIBWgCIAqAEQAXAAASgDQARgDAkAAQAdAAAiADQAgADAYAAIAZgEIBIACIBIACIAdgCIAyACIArgCIArgDQAFAAADACQAEABAIAAIAVgCIBJACIATgCQARAAAAACIALgCIAFABIAGABIAJgBIAGABIALgBMAAAA8jg");
	this.shape.setTransform(471,246.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,52.6,942,388.4), null);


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


(lib.sticker = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("AhJA+ICSiEIAWADIiaCLIgOgKgAheAdIBwhjQANgBAPgBIiHBzQgDgHgCgHg");
	this.shape.setTransform(9.7125,7.25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.898)").s().p("AhlA9QgrgZAAgkQAAgjArgaQAqgZA7AAQA8AAAqAZQArAaAAAjQAAAkgrAZQgqAag8AAQg7AAgqgag");
	this.shape_1.setTransform(14.475,8.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.8)").s().p("AhnAjQgegSgJgXQALAOAUAMQArAaA7AAQA7AAArgaQAqgYAAgkQAAgKgDgKQALAQAAATQAAAjgqAZQgrAag7AAQg7AAgrgag");
	this.shape_2.setTransform(15.4375,12.825);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sticker, new cjs.Rectangle(0,0,29.8,18.9), null);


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


(lib.shadows_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AxbBxQnOguAAhDQAAhCHOgvQHOgvKNAAQKOAAHOAvQHOAvAABCQAABDnOAuQnOAwqOAAQqNAAnOgwg");
	this.shape.setTransform(157.8,16.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_8, new cjs.Rectangle(0,0,315.6,32.1), null);


(lib.shadows_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("Av2BGQmjgdAAgpQAAgoGjgdQGkgcJSgBQJSABGjAcQGlAdAAAoQAAApmlAdQmjAdpSAAQpSAAmkgdg");
	this.shape.setTransform(143.4,9.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_7, new cjs.Rectangle(0,0,286.8,19.7), null);


(lib.shadows_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AxWBNQmMgsARgvQAQgvGxgdQGxgdJkAAQJlAAGxAdQGyAcAGAtQAGArmQAvQmRAvrAAAIgQAAQq2AAmIgrg");
	this.shape.setTransform(149.0714,12.0003);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_6, new cjs.Rectangle(0,0,298.2,24), null);


(lib.shadows_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("Az9BJQkjgvAlgrQAkgsG5gdQG6gcJwAAQJxAAG5AcQG6AdAQBCQAQBCncAYQncAXsZABIgRAAQsMAAkfgug");
	this.shape.setTransform(153.6473,11.9253);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_5, new cjs.Rectangle(0,0,307.3,23.9), null);


(lib.shadows_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AvuBGQmhgdAAgpQAAgoGhgdQGhgcJNgBQJOABGhAcQGgAdAAAoQAAApmgAdQmhAdpOAAQpNAAmhgdg");
	this.shape.setTransform(142.35,9.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_4, new cjs.Rectangle(0,0,284.7,19.7), null);


(lib.shadows_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("AvnBGQmdgdAAgpQAAgoGdgdQGfgcJIgBQJJABGeAcQGeAdAAAoQAAApmeAdQmeAdpJAAQpIAAmfgdg");
	this.shape.setTransform(141.3,9.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_3, new cjs.Rectangle(0,0,282.6,19.7), null);


(lib.shadows_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("Av+BGQmngdAAgpQAAgoGngdQGogcJWgBQJXABGoAcQGnAdAAAoQAAApmnAdQmoAdpXAAQpWAAmogdg");
	this.shape.setTransform(144.6,9.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_2, new cjs.Rectangle(0,0,289.2,19.7), null);


(lib.shadows_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("Au7BGQmLgdgBgpQABgoGLgdQGMgcIvgBQIwABGLAcQGNAdgBAoQABApmNAdQmLAdowAAQovAAmMgdg");
	this.shape.setTransform(135.15,9.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_1, new cjs.Rectangle(0,0,270.3,19.7), null);


(lib.shadows_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("Au7BGQmLgdgBgpQABgoGLgdQGMgcIvgBQIwABGLAcQGNAdgBAoQABApmNAdQmLAdowAAQovAAmMgdg");
	this.shape.setTransform(135.15,9.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadows_0, new cjs.Rectangle(0,0,270.3,19.7), null);


(lib.shading_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.4)").s().p("AARBxQhLgtgxgmQhYhFAHgtQBEAjCDAeIB7AUIAXADQAbBXAGBSQhcgWhRgmgAiqh3QAighBbgJICTgLQADAsARAmIATAvQi/gbh4gxg");
	this.shape.setTransform(122.1493,36.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(46,46,46,0.498)").s().p("AjeBbQhpgEhdgVQgGhRgahWQBAAKA/AIIAAAAQHcA/EugkQgIBQgfBOIhvAAQkDAAkKgLg");
	this.shape_1.setTransform(183.2,47.5265);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["rgba(0,0,0,0.847)","rgba(0,0,0,0)"],[0,1],20.7,0.4,-20.8,-1.7).s().p("ACpAlQhHgviTgPQk5gVE5ACQBzgCB0AHQAeAngHAnQgCAGgIAAQgKAAgQgIg");
	this.shape_2.setTransform(205.6662,64.5461);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#39618E").s().p("AjSBbIhEizQDJgNDKAQQBSAIBIAWQgFADgCAEQgcA5AOAyQADAMAHAHIndARg");
	this.shape_3.setTransform(164.5,9.4911);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(0,0,0,0.498)").s().p("Ak9B7QgWgEAQgRQBMgTAmgBQAngBABASQADAggpABgAD1iDQAWAKAhAYIAYATQAaArhIAgIgDABQgZAKgSABQAphBgchLg");
	this.shape_4.setTransform(171.6163,17.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(255,255,255,0.498)").s().p("AgVA/QgHgHgDgMQgOgwAcg6QACgFAFgCQALgIAZALQAcBKgpBCIgGAAQgSAAgKgLg");
	this.shape_5.setTransform(193.5348,10.9454);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(255,255,255,0.298)").s().p("AiZAzIgBAAQg+gIhBgKIgXgEIh7gUQiEgdhEgkIABgFQAEgQANgNQB4AwDAAcIAgAFIB1APQH6BCEOgzQAAAdgDAcQhtANiDAAQjqAAkwgog");
	this.shape_6.setTransform(166.025,34.0397);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.698)").s().p("AX+FBIjOAAQgIAAgFgFQgKgJAFgdQAGgxAAgyIAqgDQACAWAAAVQAKBUDTgDQgNAVggAAIgCAAgAruE8QAhiUgviZQgHgQgJgPQCSAHCWALQAwAmBNAtQBQAmBdAVQBdAVBnAEQFEAOE5gDIBKgBQgEBFAcBIgAGYDeQCUAPBHAwQAfAQAFgOQAHgogegnQh0gHh0ACIg7AAQjeAAEZATgA1qErQhBgHgggiIgYgcQgogxgcg0QgIgQgDgOQgGgZAIgWQARgiALggQBygGBzgDQgcApgKAvQgSBmAlBlQAEAOgEAIQgGAKgUAAIgOgBgAVjC8IgBgNIAHAAQBUgEBXAFIAgACQAEA2gEAvIgXABQi1AAgFhcgAX2DYQgBAUANAPQAXANAEgNQgdgcAWgbQgIgCgGAAQgRAAgBAWgAG5kuIgXgSQBGAjA5A1IiWAFQBIgfgagsg");
	this.shape_7.setTransform(159.8839,39.7256);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#191919").s().p("ALtBjQAZiiBwhfQBRg4BtAKQBJAIA2AYIAEACQAOAGANAHQAiAUAXAcQAkArALA9QAGA1AAAzQAAAzgGAwQgFAdAKAKIo6ADQgchIAEhFgA0mDSQAEgHgEgOQglhmAShkQAKgvAcgrQAZgmAogjQCNhXCVAhQCIAkA4BiQAJAQAHARQAvCXghCVg");
	this.shape_8.setTransform(157.0917,47.6963);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AVVEJQAAgVgCgXQgIhAgdhNQgnhUgTATQgXgbgigUQBEgCAjA8IAEAHIAVAoIAHANIAEAKIAWBAIABACQAFAVAEAVIAAADIAAACIAAACIABACIAAACIAAADIAAACIABAOQAGBhDLgGQgCAMgFAJIgMAAQjHAAgKhRgAYHEoQgNgPABgUQACgeAeALQgWAbAdAbQgCAHgHAAQgGAAgMgHgA4WEAIgeg6QgMgiATgUQADAPAIAPQAcA0AoAyIgNABQgbAAgQgVgAkak1QgQgcAngFIAggDIBEC0IABAEIg3ACg");
	this.shape_9.setTransform(159.352,35.1786);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("AArBNQgfgYgBgaQAAgSAMgDQAFgBAIABQAaAgAQAiQgCAOgIACIgCAAQgIAAgPgLgAgwgRIgBAAQgIgCgGgFIgGgFIgEgGIgEgIIAAghIACgLQA0AhAkAkIgCAAIgCABIgDAAIgBAAIgCABIgBAAQgOACgMAAQgOAAgKgDg");
	this.shape_10.setTransform(308.975,43.854);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_8, new cjs.Rectangle(0,0,318.9,71.9), null);


(lib.shading_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(4,5,3,0.6)").s().p("AgXAWIgGhMQAnAlAUBIIgJAAQgeAAgOghg");
	this.shape.setTransform(5.175,53.4294);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#64161B").s().p("AhjAXQAMgpAmgnQAegEAjAHQAfAHAjAOQAhARgaAZQguAuhIAFQg9gGgJgfg");
	this.shape_1.setTransform(9.9979,25.9917);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.2)").s().p("AFMA0QlKgDlDgPQgkgHgeADIgRg6QBogXBagBIACAAIAPAAQEzAGD+BRQBFASg+AAIgrgBg");
	this.shape_2.setTransform(43.7521,17.1382);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#39618E").s().p("AiXBYQgqgCgagFIg/iVQBfgLBmgIQC0AACQAtQAvAlgDA7QgHAZglAHIgVACg");
	this.shape_3.setTransform(117.337,8.7997);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(255,255,255,0.2)").s().p("ArDAqQAHgrgCgwQCTgICVgDQGigKGlAYQCKAHCKAMIgCBCQgDAPgLAKQqmgorSASg");
	this.shape_4.setTransform(145.15,62.1779);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["rgba(0,0,0,0.847)","rgba(0,0,0,0.518)","rgba(0,0,0,0)"],[0,0,1],48.4,4.3,15.6,-4.7).s().p("AFmB4QiAgRhsgcQ1BkEXkBQQAjAAAiABQA6ADA0AKQA4AFgJAgQgcBTg0BJQgNAXgeAAQgOAAgQgFg");
	this.shape_5.setTransform(153.7526,41.621);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#221B15").s().p("ADEA/QAlgHAHgaQAEg6gwglIFKCHQAUAKgHAGQgGAFgcABgAkYA1Qg0gTg6gRQg2gQg6gNQgfgHgGgSQgHgSAbgIQBegRBlgLIA/CVIgTgFg");
	this.shape_6.setTransform(121.551,11.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.6)").s().p("AwZApQgSgDgCgUIADgPQLUgRKlAnQgPANggADgAN0gXQAygNAlgCQAdgCAoAAQApAGgPAdQgHAEgJADQhSAXhwAOQASgeAKggg");
	this.shape_7.setTransform(180.9759,66.075);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#040503").s().p("AzbCNQgZiNBfh1QCHiLCqBCQCLA4APCGQAIAqABAoQABAwgHAsIgDAPQABAUATADgAKyDEQALgKACgPIAChDQAAgNABgNQANhrBEhaQBDhbB0AAQBzAABSBSQBSBSAAByQAAAqgLAlQgJAhgSAeg");
	this.shape_8.setTransform(145.5146,48.9735);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFCC").s().p("ABmBIIgagMIjIhaQhFgnAjgKIAQAEQCHAfByA1IAZAMQAdAPAKAVQgJAXgZAAQgOAAgVgIg");
	this.shape_9.setTransform(274.55,32.227);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(112,112,109,0.6)").s().p("AAABmQgnAAgdADQgLiJA0hmIAaAMQA1AVAOgjQAHAQgFATQgIAngGAsQgFAqAFAxQAFAqghAWQAPgcgpgHg");
	this.shape_10.setTransform(284.9574,51.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_7, new cjs.Rectangle(0,0,292,70.2), null);


(lib.shading_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#353535").s().p("AgMBaQgWhfAShdIACgDQAIgJAKgDQgMBxAhBcQgXAEgHASQgGgLgBgNg");
	this.shape.setTransform(2.5123,50.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#575757").s().p("AgShlQAOgEARAEIAKDNQgMgBgJABQghhcANhxg");
	this.shape_1.setTransform(4.8433,48.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#931310").s().p("AhygvIADgDQAkgFAiATQg3A4hGAhQAOg1AmgvgAAcACQBEgCBGAQIhYAjg");
	this.shape_2.setTransform(20.9,23.7979);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3D0706").s().p("AgpACQAYghA3AeQAAAAAAABQAAAAABAAQAAAAABAAQAAABABAAIABAAIgOAPQgggSglAEg");
	this.shape_3.setTransform(13.875,18.4593);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(255,255,255,0.6)").s().p("AtuC7QgXhyAthvQAkhdBjg6IAdAdQhfAqguBvQglBWARBuIgZgCgANBA0IriheIhOhEICmAeIKMB1QBGAUgZAAQgMAAgjgFg");
	this.shape_4.setTransform(100.9599,47.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#565656").s().p("AgzAwIADgQIADgQIAIgqIACgLIACgMQAwAdAlAZIhEAtIgjgCg");
	this.shape_5.setTransform(199.775,19.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#39618E").s().p("AFyB0Qk1gOlKgWIhqgIIgIAAIhpgIIAqiDQBGgNBJgMIAFgBIgDAAIBpgPQDtggDEAzQCnA/BVAxIgCALIgCAMQghgdgwgPIgOgDQg0gEgDAeIAAAZQgDAkAoAAIANABQA8ADAhgBIgDAQIgDAQIhmgFg");
	this.shape_6.setTransform(147.425,12.1044);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(86,86,86,0.498)").s().p("ABJAzIiFh5IAGADQB6A5B1A9IAOAHQgzAJgyAEIgZgUgAiUAmIgNgBQgoAAAEgkIAAgYQACgfA0AEIAOAEQAwAPAiAdIgIAqIgSAAQgeAAgtgCg");
	this.shape_7.setTransform(200.7859,17.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#020202").s().p("AIbBfIBFgtIAfAWIAZAUIghACIg0ACIgogBgAnOAjIiTgLIgngfQgegaAegLQBwgcB7gXIgrCDIgGgBg");
	this.shape_8.setTransform(144.1625,14.9071);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#262626").s().p("AgKAeIg0h9IBKAsQArAcAIAlIAAA7QAAAUgOADQgogTgTgvg");
	this.shape_9.setTransform(285.825,56.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(0,0,0,0.298)").s().p("ANCEHQAJgfAGgdIENgWQALAXgcABQg3AkhKAWQgkAEgiAAQgjAAghgEgAmHDQIKmAgI1/AFQGBgzFYAOgACxDCIraglQgwgNgegcINKA2QgQAYgSAAIAAAAgAD+jIQBigQBXAWIgdAVQgzgOhpgNgAsfjtQACgHAEgGIAOgQIDYAPIgaAWg");
	this.shape_10.setTransform(185.6321,48.5875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("rgba(28,28,28,0.969)").s().p("ALxDOQghiOBHh8QBfiVCcgBQCnANBVCSQAsBggXB8QgFAdgJAegA0MCtQgigVAFgUQAbAIAkAFIAZADQgRhuAlhXQAuhvBfgqQBOgiBvAMQCOAQBJCQQAXA4AGA5QAIBPgWBSQlFgKk6gbg");
	this.shape_11.setTransform(138.9986,52.0338);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#EC8D3B").s().p("AAXAdIg9g4QgkgcA0ALIA4AQIAUBMg");
	this.shape_12.setTransform(268.3973,38.1199);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("rgba(0,0,0,0.576)").s().p("Ag/AVIgUhMICYApIAPA/IhFgYQgngOATAtg");
	this.shape_13.setTransform(280.15,40.825);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("rgba(0,0,0,0.627)").s().p("AgaAUIgPg/IAkAKQAhAhAOAsg");
	this.shape_14.setTransform(291.2,43.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("rgba(0,0,0,0.698)").s().p("AAnBVIAAg7QgIglgqgcIhKgsQgUgtApAOIBDAYIBFAYIAEAQQATBUgDBUg");
	this.shape_15.setTransform(288.1756,54.8339);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_6, new cjs.Rectangle(0,0,297.7,75.3), null);


(lib.shading_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.4)","rgba(94,94,94,0.357)","rgba(230,230,230,0.294)","rgba(38,38,38,0.216)","rgba(0,0,0,0.2)"],[0,0.345,0.494,0.639,1],0,9.8,0,-9.7).s().p("AmegBIAAgKQgCgqApgfIC5AAIJLgMIpLAlIAACGIJeASIsLAEQg7gpAIg5g");
	this.shape.setTransform(109.4272,33.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1B201E").s().p("ACMAoIgnh0IAvgFIAjBXQAWA4BCAUIgkAAQhQAAgPgqgAkHATQgNgLANgIIBLgPQAWABgCAOQgLAWgTAJIgCABQghAAgegNg");
	this.shape_1.setTransform(79.575,12.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,255,255,0.698)").s().p("Ap/ArIgCgfIUGAAIgEAfgAqGgMIgHgeIUbABIgGAdg");
	this.shape_2.setTransform(122.45,52.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#39618E").s().p("AlOBpQhCgTgWg4IgjhXQC4gUDWAEIFnCygAF7BhQjIhnjVhiQAwAGAuAPQC4BLCwBWIAmABQgEAMgZAJQgKADgKAAQgPAAgPgGg");
	this.shape_3.setTransform(140.175,10.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("A1wCGQgThMAThEQA0h7BrgyQCfg7CLBuQBOBGAaBiIAHAeIAEAZIADAfQACAngEArgAHPB6IADgfIAEgZIAFgdIAEgRQBEitCegUQCRgQBnBvQBGBdgXCcIodASQABgiADghgAURB8QgcgDAGgbIANhcIBzAAQgCAFgFAFIhHBxg");
	this.shape_4.setTransform(140.2875,44.1565);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_5, new cjs.Rectangle(0,0,280.6,64.6), null);


(lib.shading_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#383838").s().p("AglA2QgOgCgFgMIgIgbQgJgZgUgGIgSgFIAMgdIANgDQAdgEAKAHIA2AjQAzAdAvAIIAHAjQgugGghgNQgygWgigbIAjBGg");
	this.shape.setTransform(16.25,61.5738);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#840000").s().p("AgfADQAMgLANgJIAlANQgPAJgPANg");
	this.shape_1.setTransform(35.85,34.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.298)").s().p("AgKAMQgPgMgWgEIgdgDQAZgJAfgEQAQAAAPACQAiAEAgAQQglATgYAAQgQAAgKgJg");
	this.shape_2.setTransform(7.65,34.8681);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#4A4A4A").s().p("AhHAAQgKABAGgFIANgEQA4gQBUAhIgIAFQhJgihEAUg");
	this.shape_3.setTransform(15.6524,29.044);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#AC0000").s().p("ABGAlQgNgDABgGQADgLAWAEIA2ALQgNAJgLAMgAhqgpIgVAHQgNACAGgGQASgIAXgFQAbgHB9AjQACAGgLAFQh5gpgjAMg");
	this.shape_4.setTransform(21.4432,29.3167);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#2D2D2D").s().p("AgbALIgpAAIBfgXIAKAEQAUAGAMAKIhGAFIgagCg");
	this.shape_5.setTransform(64.4,15.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#00CCFF").s().p("AAAgCIABAAIgBAFg");
	this.shape_6.setTransform(132.4,20.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#294565").s().p("AALASIgFgDIgEgEIglgXQAGgCAGgDIAXAQIAkATIgZAAg");
	this.shape_7.setTransform(197.325,24.075);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#39618E").s().p("ADJBWIhGgGQh4gLh+gSIAAgFIgBAAIgjheQgIgWAjgJQCegoCjAqQBsAiBjAwQgEAFAAAGQAAAQAFAQIAEAQQADAHAHABQAZADAKAKIAMAPQiIgDiBgLgAkoATQhOgLhZgIQgHgDASgFICfgmQAJgDACAJIANA/IgbgEg");
	this.shape_8.setTransform(144.037,15.8303);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#131313").s().p("AJDBiIgYgQQAHgFAFgIIABgEIAAgEQgCgIgIgIIArAaQA5AjA3AKIhiACgAidA4QgvgJgvgHQiNgUiKgDQhTABhEADQgLgKgUgHIAGgBIARgDIABgBIABAAIABAAIAGgBIBVgUIA3gMQBGgPBCgNIC2gfIAFgBIAFgBIAigFIADAAIALgCQCogaCyAUQBqARBdAsQA/AeA/AhQgPgEgPABQgVAAgGAKQhjgxhsghQijgrieAoQgjAKAIAVIAjBeIABAGIhYgNgAj3gdIifAlQgSAGAHADQBZAJBOAKIAbAEIgNg/QgCgGgFAAIgEAAg");
	this.shape_9.setTransform(139.425,14.0699);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(0,0,0,0.498)").s().p("Ag8gEQAAgHAEgEQAGgKAVAAQAPgBAOAEQALADAKAFQAUALAKAJQAIAIACAIQgTgCgeABQgcABgnAFQgFgQAAgPg");
	this.shape_10.setTransform(190.125,17.9969);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#717171").s().p("AI+BTIgrgaQgKgKgUgLQgKgFgMgDQg+ghg/geQhdgshqgRQixgUipAaIgLACIgEAAIgiAFIgEABIgGABIi1AfQhCANhGAPIg3AMIhWATIgFABIgBAAIgBAAIgBABIgSAEIgFABIgKgDIFJhPQBqgcBpgPQCNgVCHADQCtABCZBLIFlCxIhBACQg2gKg5gjg");
	this.shape_11.setTransform(142.15,12.8563);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("rgba(0,0,0,0.6)").s().p("AivBcIgDgCQgBAAAAAAQAAgBAAAAQAAgBgBAAQAAgBAAAAIAAgBQAAAAAAAAQAAgBAAAAQAAAAABgBQAAAAAAgBQABAAAAAAQAAAAABgBQAAAAABAAQAAAAABAAQAUgCAFgKQAKgUAbgQIAHgEIAAAAIAHgEIBvg3QB3g+AtAAIADABIACADIAAAAIgBAEIgDACQgQADgUAOIhQAyIhfA9IgBAAIgNAHQhCAmg6AAIgDAAg");
	this.shape_12.setTransform(189.1688,47.1513);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("rgba(0,0,0,0.098)").s().p("AJEDnQkTgej4gsIiTgfIgIgOQDLAaCYAGIAgABIAAABQAAAAABABQAAAAAAABQAAAAAAAAQABABAAAAIAEACQA6ABBFgnIAMgHIABAAIBhg+QA2gSA1gWQAigLAOgSIgagDIgGAAIgEAAIgCgDIgDgBQgtAAh3A9IhwA4IgHAEIAAAAIgGAEQj1gLjsgcIgFgBQjFgHiyg0QjCg6CxgbQCxgbCjAEQDZAGDaATQCvARCRAbQAogDgTgJIhdgdQgJgIATABQBnAJBeAQIAYACIAvAGQgjANgdAZQgbAXgXAhQg5BsAgBxQgVgUgogEgAlYiCQjMAHgngWQCoAECWgUQAugWgogFIhOgLQjZghjdgNIBHgFQBEgDBTgBQCJADCOAUQAuAHAwAJIBXANQB/ASB4ALQAVAQA8AHQgEAUg3ACg");
	this.shape_13.setTransform(142.15,41.275);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("rgba(255,255,255,0.369)").s().p("AA4ACQhUgMhBAZIgugFQASgMAZgJIANgEQAVgFAYgDQBCgGBKAUQAUAHASAJIgUASQgdgPgjgIg");
	this.shape_14.setTransform(229.475,33.6058);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("rgba(255,255,255,0.6)").s().p("AhSAXQA9hABoAZQhcAFgxAjIgYgBg");
	this.shape_15.setTransform(267.2,66.2907);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("rgba(0,0,0,0.4)").s().p("AQXCBIgKgIIAEgUIBDAFIAXABQBlAFBugCQABAEgDADIiZAMgAI2B+QlCgOkygFQlPgFk+AGIAGgQQAJgdAFgcQAEgbABgZQgCg/gUgwQEnBcExA2QFKA+FuATIACALQAFAOgNACIgFAAIgHAAgA0ugTIgQgRQAPAIAOACQAiAHAiADIAbABQgBAaACAbQg9gEgwg1g");
	this.shape_16.setTransform(148.1611,58);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#1C1C1C").s().p("AgfAmIgHgEQgHgGADgJQAiAGAiAPIAAAGQgdgKgcACgAAGgmIAHgHQAWAEAJAOIgJARQgKgOgTgOg");
	this.shape_17.setTransform(281.6071,61.95);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#454545").s().p("AgBBKQgBgFgJgGIgegVQAcgCAdAKQAKAJgHAJQgKALgNACQAEgDgBgEgAg0AWQAEgOAagYIATgSQASAOAKAOQABAMgEANQgFANgBAMQghgPgjgHgAAEgqIAagZQAQgQAHADIgTA4QgJgNgVgFg");
	this.shape_18.setTransform(282.6,61.5507);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("rgba(255,255,255,0.298)").s().p("AyzCiQgHhRA0hLQAVghAYgZIABgCIAhAPQgsAmgfA9QgTAxgDA2IgbgBgAStCNQgXgtgjgsIAEAFIAGAHQAkAvAUAsgAw/hMQALgJAMgHIAOgHQAdgOAqgNQBYgZBrAoQBLApg/AFQgdgSgjgLQhhgRhJAbIgEACQgUAIgTAMgAEEiHIgwgEQg7gHgWgQIBHAGQCAALCJADIALANIgkAAQhZAAhdgGgAIuiDIgOgLIAZAAIBigBIBBgDIAPABQguAGgkAAQg1AFg2ADg");
	this.shape_19.setTransform(143.9835,40.15);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#262528").s().p("AgEBeQAQgwhOiMIAFACQAQAJAPAPQAOAIAMAOIABABQAiAsAXAsIAIANQASAdgqAKg");
	this.shape_20.setTransform(258.2973,49.975);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#56535A").s().p("AAVBlIADgQQgBhJggg1IgKgOIgBgBIgGgJIgMgOIgVgUQAWgBAUAHIANAFQBNCNgRAwg");
	this.shape_21.setTransform(252.1013,49.3482);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AMaDfIgDgMIgDgLQgghxA5hqQAXgiAbgXQAdgZAjgOQBBgaBUANQAjAIAeAPQAZANAVATIAVAUIAMAOIAGAJIABABIAKAOQAhA1ABBJIgDAQIgTBXIgFAUInKAFQAMgDgEgNgAxoDOIgjhHQAiAcAzAVQAhAOAuAFIgHgjQgvgIgzgdIg3gkQgKgGgcAEQgOgngYgiQgagBgIgJIgBgRIAVhHIAOAPIAAAAIAoA4IABACQAXAoAlApIAPAQQAwA2A9AFQgCgbACgbQADg2ATgwQAfg+ArgmQAPgNAQgKQASgMAVgIIAEgBQBJgcBgARQAkAMAdARQBHAqAfBKQAUAvACA+QgBAbgEAaQgGAdgJAdIm6AWQh1gEhDgRgAyiiJQgPgCgQABIgNgsQgBgHAJABQAJADgFgLIgGgSIABgBIABAAIABgCIACgBIA9gUIAFAAIABAAIADAAQATABAWAFIBsAjQh+gjgbAHQgXAFgSAIQgGAGANgCIAVgHQAjgMB6ApIgeATQhUgig4AQIgOAEQgFAGAKgBQBEgVBKAjIg9AnIgNAHQgggRgigEg");
	this.shape_22.setTransform(127.425,46.725);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("rgba(255,255,255,0.098)").s().p("AACAWQgUgTgZgMIAUgSIAAAAQAmAWAdAhQgTgHgXABg");
	this.shape_23.setTransform(245.9,37.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_4, new cjs.Rectangle(0,0,287.9,70.9), null);


(lib.shading_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AQ6h5QAXASATAYQABABAAAAQBYCKgoCQIgKAQIgrgUIm0geIgtAbQgCgYgBgXQgDjcCchQQBcgxBnAdQA4APAqAigAyRCzQgti+BShiQB8ijDOBOQDRB7gwEFIhFgbImegHg");
	this.shape.setTransform(126.2163,52.6018);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.498)").s().p("AlcgZIhZAAQgPAAgKAEQAlgwAvgCIB5AAQABAHAKAFQIPAWC2BtQlJh3niAWg");
	this.shape_1.setTransform(46.25,22.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,255,255,0.698)").s().p("Al0AOQE9hAIxAEQAFASAAAVQolgOlNAtQhLAKhAAOQA+gTBMgPg");
	this.shape_2.setTransform(136.575,38.941);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#250100").s().p("ARgFBIm0geIgtAcIgDgvQgDjeCchPQBcgxBnAdQA4AQAqAhQAXASATAXIABABQBYCMgoCPIgKAQgArGEcImegHIgtAXQgti/BShhQB8ijDOBOQDRB6gwEGgAi5jNIgOh1IgCgQIANgCIAQCKIgNgDg");
	this.shape_3.setTransform(126.2163,40.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#39618E").s().p("AhRA7IgQiJQA9gJBAgFQDQgUCBA+QByA3BhBCIAJBGIiJACQjogNkphHgAF/hQQgdgOANgOIAbgcQAfALAdAMQDDBRCqBRIAvAWIBaAtQhMASiRAFQibhyjFhpgAiLAtQg7gPhBgPQgOg0CpgXIAOB0IgtgLgAu7AZILXinQAdAYgyAXIkaBVQi9AkjQAAIgbgBg");
	this.shape_4.setTransform(117.125,14.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#221B15").s().p("AEKAnQAxAhAtAkIhUABgAIsAnQDMAHhxAmIhbgtgAqugpQB6gtCRgWIACAQQiqAXAPA1IhygZg");
	this.shape_5.setTransform(148.0922,17.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.498)").s().p("AJuCbIEsgXQgZAIACAPIkfAQgAAHCMQlhgkliAOQiPAGiPANQAygoDUgbQFmgdGMA1IA3AHIACAvIhQgIgALtA0QgXgMAZACICpAXQAuAGAJgdQASAOgJANQAAAKgUATIgSAAQhKAAh7gugAI+h/IgBgBQgTgYgXgSQCdBoEkAEIgMANIgCACIgCACQjzgFiThNg");
	this.shape_6.setTransform(181.3863,57.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFCC").s().p("Aiug1Qg9gKBjgOQCNA1CyBSIAPAJIgmALQiThci7gng");
	this.shape_7.setTransform(256.6526,36.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_3, new cjs.Rectangle(0,0,280.1,75.6), null);


(lib.shading_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ASMArIgpgKIm0gKAyLgqIAzAKIGUAPIA0AN");
	this.shape.setTransform(133.575,71.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#464646").s().p("AANAeQgugogpAAIgIgLQA3AAAzAuIBaBagAh0hGIgLgUQgGgPABgJIDzBHIAXAhg");
	this.shape_1.setTransform(94.8429,39.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AJFC+QiogRhbhYQgwgsglguQAqABAvAoIBkBUIhZhaQg0gtg4AAQgSgZgQgZID7A8QATAZAUAZQA9BJBLBCIAOANgAC0hsQADgWAoABIDdAbQgzAGAfA7gAp6hUIADgTIA9AAQgKANgKAGgApzh1IACgIIANgPIBDAAIgPAXgApXiZIgBgBIAKgMIA+ABIgIAMgApCiwIgBgCIAPgRIASADQAWAEAAAMg");
	this.shape_2.setTransform(63.55,39.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.298)").s().p("AhbE0IgtgcIJoASIABAfgAnJABIgXggQAEgaA1gBIAiACQDYALDbARQj/AIiKAqQgpANgfAQQgUgYgSgagAlfixIA5iUIAzgDQgjADgNApIgiBug");
	this.shape_3.setTransform(154.025,38.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(255,255,255,0.6)").s().p("AFQEEIgzgGIgPgNQhKhBg+hKQAfgQApgNIB6CwIJnBYQlCggkdgtgAr1iVIglABIhgACIgIABIgRAAIgbABIAQgNIAkgDIBggHIAKgBIAbgCQB7gKB3AAQDiABG4BMQgTADgFATQmahKnaAGgAgUkmQDKgnCqgCIAAAHIABgHQDLgDCfAyIgXAWQgdgJgbgHQiJgmiSABIgBAAQgwABgyAFQkoAYkFA8QCDgnCYgag");
	this.shape_4.setTransform(98.6,33.644);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#39618E").s().p("AGZBoQkLgNkQgtIAihuQAMgoAjgEIAGgBIBZAAQCGAGB3AnQBbAfBSAwQAwA4giAnQgjgBgqgFgAnqAAQg1gSEHhCQBWgMBfgIIg6CSg");
	this.shape_5.setTransform(134.5784,16.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#294565").s().p("ABhBLQgfgNgdgTQibhVh4goIAXgVQEmB2CgBSQgEAEgBADQhIgDhBgag");
	this.shape_6.setTransform(191.7,15.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(0,0,0,0.6)").s().p("AQHEHIEKAAIAjgBIBogEQAXACgJAQQjTAqjjABQAMgaAHgegAspEOIAEgWIL+AKII8AVIABATgA2sCdQBCArBAALIAGAVQhVgWgzg1gABihOQjbgRjYgLIgigCQg1ABgEAaQgfg7AzgGIKnBSIitgOgA2PklIgXAHQgJgnA5AKIBnAjIgCAMIhfAHg");
	this.shape_7.setTransform(148.8016,43.748);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#242B30").s().p("AAoBLIBQAAQACARgBAUIhoAEQAfgNgIgcgAAlBBIgIgXIBUAAQADALACAMgAAaAfIgHgUIBXAAIABARIACADgAAOgEIgGgSIBWAAIAAAAQAGAJADAJgAACgkQgIgOgZgOIhZgzICiA4QAZAIAPAPg");
	this.shape_8.setTransform(280.33,58.325);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AVmEgIgqAAIAEgJIAjAAIBRAAIACAJgAVbEAIgYAAIgCgLIAWAAIBUAAIAEALgAVRDhIgeAAIgRgQIAqAAIBZAAIADAQgAVGC+Ig3AAIgJgJIAAgFIA6AAIBQAAQAHAHAFAHgA20g8IAsAAQgHAFgIACIgXALIgGADQgBgKABgLgA2xhPIAEgPIBDABIgKAOgAFyhdQAigngwg3ICXBJIABAEIAAAAQgpAShNAAIgUgBgALAhwIgPAAQACgEADgEIAEgDIAoAMgA2eh0IAMgOIABABIA/AAIgJANgA2IiOIALgMIABABIA2AAQAAAEgCAFIgCADgAqhjUQgqgEAqgQQB+giCXgVQkHBCA1ASg");
	this.shape_9.setTransform(146.15,36.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#15191C").s().p("AAgBVIAHgLIApAAQAIAcgfANIgjABQACgJAIgWgAAqBBQAFgMgCgMIAYAAIAIAYgAArAfQgEgKgHgIIgCgCIAdAAIAHAUgAANgEIgSgTIA1AAIAGATgAgUglQgPgNgLgMQgcgdgGgZIBYAzQAZAPAJANIg5AAIAAAFIgFgFg");
	this.shape_10.setTransform(276.3403,58.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#4D3700").s().p("AUICIQAlADBDARIiQAGQgWggA+AGgA1viaIAWgHIAgAgIgkADg");
	this.shape_11.setTransform(143.35,30.525);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#AC0000").s().p("ASSAqIgDgEIgBgCQgLgdB1AZQg/gGAXAgQAGAZAcAdQg6ghgmglgAzthZIgKgWIB7AmQgSAJgQAMg");
	this.shape_12.setTransform(145,40.925);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F9FCEE").s().p("AAaAZQhzgZALAdIgCABQgggegRgiQACgTA2APQBlAbBAAhQAVALARAMQhDgRglgDg");
	this.shape_13.setTransform(269.525,41.6112);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#1E1500").s().p("ARcDWIm0gKIgBgTIgCgfIgChNQAAhqBMhKIAGgIIAPgMQAKgIALgIIACgBQAWgOAYgJIABAAIABgBIANgDQASgGATgDIARgBIACAAIATgBIABAAIAXABIACAAQBYAHBABAIADACIAAABIABAAIARATIABABQA4BEAABcQAAAygKAqQgHAegMAagArKCjImUgOIg0gLIgHgUQgJgjAAgnQAAhuBPhQQAQgPARgNQAQgMARgIQA5geBDAAQBiAABJA8IAUASQBPBQAABuQABAUgDASIgKBIIgEAWg");
	this.shape_14.setTransform(134.25,53.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_2, new cjs.Rectangle(0,0,294.1,76.6), null);


(lib.shading_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6D3937").s().p("Ag0AlIgJAAQARgvAjgeIA2AMQAPAEACAHQACAIgKAJQgPAUgMAVg");
	this.shape.setTransform(9.3848,26.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhHAMIgLgbIB5AAQApADADAcg");
	this.shape_1.setTransform(111.475,27.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666666").s().p("Ao4DBIAEgQIA8AHIgGAOgAovCgIAEgPIBDAFIgGALgAolB+IAGgRIBJAGIgHANgAIdggIgmihIAZgEIApCmg");
	this.shape_2.setTransform(57.575,21.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(255,255,255,0.6)").s().p("Ap/CSQACgWgBgUQF2AhNaAIIAnAAIAHAeQsZgEnmgZgAiEBeQgRgegQgeQFjAGGVBLIgBAMQmYgHk+gagAj2iHIgQgmICbADIF6AAIh8AHIgDAAIAAAAIgEAAIgDAAIgBAAQlAATgtAyIgRgpg");
	this.shape_3.setTransform(130.575,46.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1B1E20").s().p("AsmEjIgpAEIgGgjQgGgnACgnQAAgVADgSQAMhKA4g4QBHhFBkAAQBkAABHBFQA4A5AMBNQAHAgABAiQABAVgBAWQgDAdgGAegAhoCzQhkgGgshhQgthigih2IE1AHIAQApIAJAcIj0AHQhmAGBhAIIEJASIASAnQAdBBAiBAQAQAeASAeQiBgKhxgOgALQidQA3ghgqgyQA/AmA+A0gAlUi8QgMgzA/gTIDhg4IAeCMg");
	this.shape_4.setTransform(103.5089,35.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#39618E").s().p("AGlBkQinh8iag4IAXgPQDCA+D0CFgAmCBUIgoimQCIgRCZAAQC+ABC4BwQAqAzg3AhgAoSBQIgeiKQA1gMA3gIIAnChg");
	this.shape_5.setTransform(153.125,9.9743);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.498)").s().p("ArtAhQAGgeADgcQHmAZMYACIAJAfQlcAJlEAAQlEAAksgJgAPtAhQAJgkABglIF3AKIACANIhNAAQgXAAgVANQgMAFgLAKQgLAJgKANgA0cANQg1gNgegpQBGAZBggEIAGAhg");
	this.shape_6.setTransform(140.725,63.7125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AToCiIBmAAIgsAKQgiAJguAEQALgNALgKgAUqCFIBOAAQgBAGgDAFIh2ACQAWgMAWgBgASkBFQgEgFgDgHIDBAFIAAALgASMASIgGgNIDKAMIAEAKgAR7gTIgGgMIDNAPIAEAMgA1fgqQgOgCgKACIAHgiIA6AFIgGAPQgHAPgTAAIgJgBgA1shdIAFgRIBBABIgKAXgA1jh9IAGgTIBIACIgLAWgA1XigIAJgYIBQAEIgQAZg");
	this.shape_7.setTransform(139.975,48.575);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("ADRD6IgIgeIgHgeQgHgoABghQAAgUADgSQAMhLA3g2QBHhGBkAAQBdgBBEA9IAKAKQA5A4AMBMQAKAvgBAvQgCAlgIAlIg/ADgAOlDUIB1gDQgIAQgdACIhmABQAKgJAMgHgAPZCiIhPAAQgtgDgSgYIC6AEQgEAYggAAIgIgBgANEB7IgRgnIDIAJIAEALQAFANABAKgAMtBGIgLgYIDLAPIAJAVgAu3hsQhigHBmgGID1gHIAQAmgAwNjNIgMgwIExAOIAQApg");
	this.shape_8.setTransform(174.5,42);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#ECECED").s().p("AhUArIgZg3IgGgQQgHggAwAMICFAeIAOAFIABAAIABABQARAIAIAOIARAqg");
	this.shape_9.setTransform(261.8359,39.2212);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#573700").s().p("AhiABIgHgRIDJAJIAKAYg");
	this.shape_10.setTransform(263.95,45.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_1, new cjs.Rectangle(0,0,280,67.9), null);


(lib.shading_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B82332").s().p("AAwAmIiQAAQghgBAEghIAlgpIAYAIQA7ASCDATIgiAUQgRAKgYAAIgDAAg");
	this.shape.setTransform(17.0284,36.0012);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.498)").s().p("AFvDYIAAhWQgChehEhDQgUgVgYgOIgwgXIglgJQgVgEgVAAQhiAAhGBHQgiAhgSAqQgcBIACBXIAAABIgQAAQgGgcAAgfQAAg6AWgyQATgtAmgnQAdgcAggSQA6ghBJAAQBwAABRBPQBHBHAHBhIABAYIgBAYIAAAFQgDAWgFAUgAmDihIATgVQgJgHgKgLIgKgLIgDgEIClAHIgKAKIgoAAQgEALgYAGQg6AQAIANIgYgJg");
	this.shape_1.setTransform(46.95,48.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,255,255,0.498)").s().p("Aj+gJQBpgRBsgGQChgJB2AhIARAGQgRAHgJAPQgEAHAEAHQiVhRlOAmg");
	this.shape_2.setTransform(123.05,3.4524);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#39618E").s().p("AAIBxQhxAAhwgDIhGi1QCCgWCJAAQBoACC1BnICXBqgACjhQIAAgOIAZgXQDFBMDSByQgmAXg/AOIgkABQiBhgimhfgAj6BtQiIgGiHgLQh5gaBQg+IA2gTQBkgiBogTIBDCrIAAABIACAFg");
	this.shape_3.setTransform(129.667,14.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAFgRIBbACQggAYifAJQA/gOAlgVg");
	this.shape_4.setTransform(188.675,24.125);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#171717").s().p("APRCnIm+ADIgBAAIgBgSIAAgBIAAgiIAAgBIAAgYQADhSAQgkIADgHQARgyAognQANgOAPgKIABgBQA9guBRAAQBcAABDA7IANAMIAPARIABAAQAjArANA0QADAKABALQAFAhAAAhQgBA6gRA7gAo9ClImJgBIg1ARIgBAAIgDgqIAAAAQgChXAdhIQASgpAigjQBGhGBjAAQAVAAAUADIAlAJIAxAXQAWAPAVAUQBDBEADBdIAAB2g");
	this.shape_5.setTransform(137.1684,54.825);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.298)").s().p("AtgC6QAGgVACgWIQGAIIABAiIAAABgAKaAtQgBgLgDgLIDLgKIAAAaIAAAWIAAAEIjCAuQAAghgFghgABnh9Qitgwp0A7IgOgjQgGgRACgSIMtANQCjAZAWAhIgBABQgOAKgOANQgnAogSAxQAKhohngVg");
	this.shape_6.setTransform(172.625,51.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AzvEWIgOgQICJAAIANAOIgEACgASmEAIAAAAQgEgGgCgIIBpAAQgDAJgFAFgA0NDyIgIgLICCAAIACgCIAMANgASdDcIAAgXIByAAIgCAXgASdCrIAAgRIB5AAIgCARgAoLBcIgRgLIgGgGIBDAAIACAEQACAHAAAGgAo+ArIgPgTIBUAAIABgBIAKAUgAoHgEIheAAIgLgOIBiAAQAKAMAFAOgAlchgIgDgGIAAAAIhCisIARgDIBFC1IgRAAgArlh7QhHgNA0gbQAkgTAxgTQhQA9B5AbQg2gEg1gGg");
	this.shape_7.setTransform(141,35.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#EAF5F8").s().p("AhfBPIAAAAIgQgRIgNgMIB4AAIgZATQgKAIgUACgAhRhOQBXANA3AtQApAhAXA1Qimgdgohzg");
	this.shape_8.setTransform(243.575,36.375);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#262528").s().p("AnmDYIgTAAIgOAAIAAggIAZAAIQOAAIABASIABAAIAAABQrpAOjkAAIg7gBgAvwDWIgCAAQirAAiGg2QgdgygMg6QAyAoALAbQAKAWARAMQAKAFAKAAIDhAOIAPAAIADAqIABgBIAAABIgEAAgAyDCTQglgGgSgWICFAAIADgDIAGAHQAPAXgaABgATxBtQgOgCgHgKIBaAAQgIAJgNADgAzHBnIgQgUICHAAIASAUgATVBTQgDgIAAgLIAAgEIBwAAIgEAXgAzgBHIgJgLQgOgLgQAAIgeAAQgPgDABgZQAjAHBqAJQArAAAdAdIACADIgCACgATSAmIAAgaIB3AAIgEAagATSgFIAAgZIBnAAQAQAAAEAQIgCAJgAm7g1QgPgGgMgIIAxAAQABAPgSAAIgFgBgAnthUQgLgKgJgMIgHgJIBPAAIAPAfgAoYiHIgYgdIBfAAIAIAOIAHAPIgBAAgAo7iyIgDgMQgJghAgAJIAiAHQAcAKAQATg");
	this.shape_9.setTransform(135.675,51.562);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shading_0, new cjs.Rectangle(0,0,271.4,74.2), null);


(lib.outlines_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AVSDWQgHhBgehMQgmhUgTATQAjArALA9QAHA1AAA0QAUgCAVgBQAKgBALAAQBogFBqAIQADA2gDAvQjMAGgFhhQgBgHAAgGQgJhbg8hnQgkg8hEACAWMgIQA0AgAkAlQhwAVAYhagALVDZQAZikBwheQBRg3BuAKQBJAIA1AXQACABADABQANAGANAIAXjBqQAAAbAgAYQAfAXAEgdQgQgigagfQgagFABAZgAYaDqQgVAbAdAcQgFANgWgNQgNgPABgUQABgeAeAKgAYyFSQjUADgJhUQAAgVgDgWAUpDZQAAAygHAxQgEAdAJAJQAFAFAJAAIDOAAQAiABANgWQAFgIACgNAT0AIQgYgbgigUAjjlgQDIgODLAQQBSAIBIAXQgFACgCAFQgcA6AOAxQADAMAHAHIoUAUIhGiXQgQgcAngFQAQgBARgBgAKFD2Qh0gHh1ACQk5gCE5AVQCVAPBGAwQAgAQAFgOQAHgogegngALVDZQgEBFAdBIII5gEALVDZQglAAglABAImjCIiWAFQBIgfgagsQgNgKgLgIQBGAjA6A1gAgvhVQADAggpAAIhugJQgWgDAQgSQCXgmADAkgAifitIhEizA0+FIQAEgIgEgOQglhlAThmQAKgvAcgqQAZglAngjQCOhXCUAhQCJAkA4BhQAIAPAHARQAwCZghCUIpVgaQgIANgfgEQhCgHgggiQgMgOgLgOQgogxgcg0QgJgQgDgOQgGgZAIgWQARgiAMghA3eEMQgkAHgVgbIgdg6QgNghATgUArpFiIXXAE");
	this.shape.setTransform(159.4395,40.6667);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AJ9h1QARAGAZADIDcAAQEZgDCQB2QAwAoAcAmAXQCbQANAMALANAYSD1QAOAgAFAhAJ9h1QAmBtgBBoQAAAdgDAcQgIBRggBOQk4ADlDgOQhpgEhdgVQgGhSgbhWQgHgYgKgYQgIgXgKgYQgRglgDgsIiUALQhbAJgiAhQgNANgEAPQgBADAAACQgHAuBYBGA0/BsQhzADhyAGQAOgnAGgnQAOhzCBgnQGRhsHWhEQGJgpF7ApQDbApCqB9QAGAEAIAEAGSi8QghgZgWgJQgZgLgMAIAFOhRQASgCAZgLQABAAACgBAErhcQAMANAXgCAFbjeQAcBLgpBCAjphIIg5AEAsbBzQCSAHCVAMAjKEUQhcgVhRgmQhMgtgxgm");
	this.shape_1.setTransform(161.45,31.2515);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_8, new cjs.Rectangle(-1,-1,320.9,78.6), null);


(lib.outlines_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AVzgSQhzg3iHgeQgIgCgIgCQgjAJBFAnIDJBaIAaAMQA2AWAOgkQgJgVgdgOQgNgGgMgGgAKvFPQALgKADgPIABhDQAAgNACgNQANhsBDhaQBEhaBzAAQB0AABRBRQBSBSAABzQAAAqgKAlQgKAhgSAeQBwgOBSgXQAJgEAHgEAhCiuIFJAcQAcgCAGgFQAHgGgUgKIlJiIAq5FfIU5AAQAggDAPgNAS4FdIoJgOAhCiuQA6gJAHgZQADg8gvglAo2lLQhmAMhdAQQgbAJAHARQAGASAfAHQA6AOA2AQQA6ARAzATQAJADALACIg/iWQBfgLBmgIQC0AACQAtAhCiuIlxAAQgqgCgagFA0+iRQAgAHAiAOQAhARgaAaQgtAuhKAFQg9gGgIgfQAMgqAmgnQAegEAjAHgA2bCAIAGBOQAPAlAngFQgUhJgoglgAq5FfQgSgDgCgUQACgHABgIQAIgsgCgwQgBgogIgrQgOiGiLg3QirhCiHCKQhfB1AZCOg");
	this.shape.setTransform(146.45,40.3497);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AWLFZQAhgXgFgqQgFgxAFgrQAGgsAIgnQAFgTgHgQAUsE4QgLiJA0hnAGzACQgTg7gmg6QC+gEDDAaAFuABQAjgBAiACQA6ACA0AKQA4AFgJAgQgcBUg0BJQgTAhg2gOQAdh1ghhsARqhCQkOhBk0gHQh1gFhigvIlEhxQjJhGjWAOQkXAVoiCUQgBAAgBAAQhaAAhoAYIARA7AEqhwQAogCAogBADLC1QBsAdCAARAGSFqQAgh1AFgSAlgFdQj3lmggisA2aCpIgWgaQgPgSAWgWQgSgoAGhAQACgNADgMAzcFBQhZgNgpgdAmPgHQGRgBF1A5");
	this.shape_1.setTransform(146.3179,36.2263);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_7, new cjs.Rectangle(-1,-1,294.7,77.5), null);


(lib.outlines_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0.298)").ss(1,1,1).p("AKTArItKg1Inbgh");
	this.shape.setTransform(140.825,65.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("rgba(0,0,0,0.976)").ss(1,1,1).p("AgRAZIBXgiQhGgRhFAC");
	this.shape_1.setTransform(30.6,30.559);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AWGAvQgmgng9gZQithGjAgoQiAgOhsAOQi4hhjIhZQjhhej/AMQhQAKhNALQgEABgEABQjPAejBApIlPBMQj2AuhkgmQgWAAAJAYIAOAZQgBABgBACQgmAwgOA1QgZA2gKA3ASuGJQAvihg2h4QhViQingOQicAChfCTQhHB+AhCNI1+AFQlFgLk6gbQgigUAFgVQgQgFgMgGQgOgMgHgPQgFgLgBgNAXJE3QALAXgbABQg3AkhLAWQhHAIhCgIIokgXAMFgrIAdgVQhXgWhiAQQBpANAzAOgAlwBSIBKCCQALATAPAPQAeAcAwANILaAlQATAAAPgYQAWgiAQhRQAciLg8idAHohvIBFgtAkJh9IBBAEIgaAWIjSgIAkfiaQghhUAEhZIgDAAQgBgJAFgkAqUi1QBYBgBrBgQAmAiAoAjIATACIgYg4Qgcg0gPg1QgEgQADgMQACgHAEgGIAOgQIAWgZAmgiIICXALAkYhoIAPgVA0fipQgBgBgDgCQAAACADABIABAAIAAAAIgBAAA0tiaQghgTglAFAyXglIgdgdIgzgxIg4g2A04E4QgNgBgMgBQgkgFgbgJ");
	this.shape_2.setTransform(149.2571,39.7196);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("ATjBAIgfgTIg+g4QglgcA0ALIA6AQIAUBMIA5AjIA0B+QAUAvAoATQAOgDAAgUIA1AhQAChUgShVQgCgIgDgIQgOgsghgiIi8gyAJqh7QAzgEAygJAHLh6QARABASABQAtABAugCQARgBAQgBQgXgUghgWQglgagxgdIgGAiQgkgsg5gPQg0gEgDAfIAAAZQgDAkAoAAQBGAEAngSIgJAxQlkgPmBgaQg1gEg1gEQiEgJiGgLIgoggQgdgaAdgLQCygsDNghAHWi6IgCAPAk6lRQA2gIAzgHQDtggDEAzQCnA/BVAyA0aiyQgHAHgGAHQg3A5hGAhA0di2Qg4gdgYAhA27D5QALgZApADIgKjOQglgHgQAWQgSBdAWBgArvFtQAXhSgJhPQgGg6gXg4QhIiPiOgQQhvgMhOAiQhgAqguBuQgkBYAQBu");
	this.shape_3.setTransform(148.7272,40.6794);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_6, new cjs.Rectangle(-1,-1,299.7,81.4), null);


(lib.outlines_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0.298)").ss(1,1,1).p("ADOBMIg8jhAChBMIg7jaAgRCWIi7AA");
	this.shape.setTransform(94.6,18.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("rgba(0,0,0,0.4)").ss(1,1,1).p("AhbhaICKAAIAtAAIAAC1IirAA");
	this.shape_1.setTransform(105.925,35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AUtD0IBHhxQAFgFACgFIhzAAIgNBcQgGAbAcADgAUIA7QhUgihNgjQgYgTAFgTQBuAoB5BCQgWAKgdgJgAUqD5IADgFAPoEhQAXichGheQhnhuiRAQQieAVhECsQgCAJgCAIQgDAPgCAOQgCANgCANQgCAPgBAPQgDAigBAigAA7ktQgugPgwgGQDVBiDIBoQAbAKAXgHQAZgJAEgMQgTgBgTAAQiwhXi4hLgAlPhwQhCgTgWg4IgjhYAlPhwIgkABQhQAAgPgqIgnh1QAYgDAXgCAszFDQAEgrgCgoQgBgPgCgPQgCgNgCgNQgDgPgEgOQgahkhOhFQiLhtifA6Qg1AZgnApQgpAsgaA/QgTBFATBMgAlPhwIJ6AAIlnizQjWgEi4AU");
	this.shape_2.setTransform(165.1375,32.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AX2B7QALgXgggRQgWgNgVgKAJEiIQDGAIDHATQB3AOCHAxARjEkIDfAAQBDAEAggsARiB7IEhAAABXlAQgZgEgaAAQj7ABjdAgQgWADgVAEQjfAki+BFQjhgMjGBKAyyAEIhxh5Az1D/QiehEhikNQgNgoBAAOQBMAMBTgVAJGE2Iz+AP");
	this.shape_3.setTransform(152.8317,32.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("ABBA0QhTghhNgjQgYgUAFgTQBuApB4BBQgMAFgOAAQgMAAgNgEg");
	this.shape_4.setTransform(287.4395,33.3953);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_5, new cjs.Rectangle(-1,-1,307.7,67), null);


(lib.outlines_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0.976)").ss(1,1,1).p("AgJAtIgBgTIAVhF");
	this.shape.setTransform(1.4,43.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("rgba(0,0,0,0.937)").ss(1,1,1).p("ACjBsQh2gDhCgSIgVgDQgNgCgGgMIgIgbQgIgagVgGIgSgFIAMgcQAHgCAHgBQgOgngYghQgagCgIgI");
	this.shape_1.setTransform(16.7,58.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(0,0,0,0.91)").ss(1,1,1).p("AqLgGQE+gHFOAGQEzAEFCAOQAHAAAFAAQANgDgFgM");
	this.shape_2.setTransform(141.7596,69.5365);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("ASAC0IgTA4IgJASQABANgFANQgEANgBAMQAAADAAADQAKAJgIAJQgJALgOACIiZAMIiLAAIgLgIAEahfQAwgBAygBQAggBAggBIlliyQiXhLiugBQiIgDiNAVQhoAPhrAcIlJBQIhgAXADeiDQAMAIAMAIIAkAUAEBhfQAMAAANAAAnqidQCuAbChAPQAjADAjADQCAALCIACAmTiWIgjhfQgIgVAjgKQCfgoCjArQBrAhBjAyAositIgNhAQgCgIgJACIifAmQgSAGAHADQBpAKBZANg");
	this.shape_3.setTransform(172.725,35.4563);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AViFRQAEgDgBgEQgBgFgJgGIglgaQgHgFADgKQAEgOAagZIA0gzQARgQAHADIAEgPQALgdgZgUQiIhdiWguQgTgGgSgFQhRACgeAWIAAAAIgUARQgegPgjgIQhUgNhBAbQgjAMgdAZQgbAYgXAhQg5BsAgBxIAGAWARLDqIADgPQgBhJghg2QgFgHgFgHQAAgBgBgBQgDgEgDgEQgGgIgGgGQgKgLgLgKQAWAAAUAGQAaAJAgAaQAKAJASAXQAoA0AUAxQADAOgOAIQgJAFgQAAgAQzFVIAYhrARPgnQhhgchdgSQhbgPhPgDQgHgBgIAAAJwAZQgQADgWAOIiwBwQgGAEgHAEQhDAmg5gBQAXgCAGgNQALgVAfgRQADgCAEgBIBvg5QB2g9AsAAgAHKjKQgPgEgPABQgVAAgGAKQgEAEAAAHQAAAQAFAQIAEAPQADAHAHACQAZACAKALIAMAOIAjAnQAKAKAUgBQAXgCAQgIQACgBACgBQAIgEgIgHQgOgMgQgMQgWgQgZgPQAGgCAGgDQAHgFAFgIQABgCAAgCQAAgCAAgCQgCgIgIgIQgKgKgUgLQgKgFgLgDgAH9itQAWANAVANQA5AjA3AKAjVlBQCpgaCxAUQBqARBdAsQA/AeA/AiAP6AhQgVgSgZgNAjVlBQgGABgFABQjlAgk0BJQgFgCgFgBAikihIgghzQgGgYgLgVQgGgMgMgHAwyiyQBqgQBlAAQAVAAAUABQANAAANABQAhgDAlgCQBEgDBTgBQC4AEC9AjQgEArAFAsQABAHABAHQALBRApBWQAOAdARAeQAEAHAEAHQASAdAVAeIAxBZAv1goQACgBACgBQBJgcBgARQB8AqArBmQAUAxACA+QgBAagEAbQgGAdgJAdQgCAIgDAHA0miCQATABAWAFIBsAiQBphDgKgVQiFAWhvAagA2igSIAcADQAXAEAOAMQAaAWA+gfQAGgEAHgEIBig/QALgEgCgHA2igSQAYgJAggEIgNgrQgBgHAJAAQAJADgFgLIgGgSQAcgZAvACA2igSIAAAoQALgCANAJQAEACADAEQAEAEAEAFIAnA4QABABAAABQAXAoAlApQAHAIAIAJQAwA2A9AFQgCgcACgaQADg2ATgxQAfg+ArgmIhLgeQgNgDABgHQADgKAWAEIA2AKIAnAOQASgMAVgIIgpgRQg2gTg9gOA18CAQAcgIANgSAw7ACQAPgMAQgK");
	this.shape_4.setTransform(144.3408,35.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#383838").s().p("AgUgBIAsgFIAAAKIgwADg");
	this.shape_5.setTransform(3.35,45.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("ABGAvQh0gMgtgxIgBgBQgKgQAKgIQAHgHAWAAIABAAIBfAMIABABQAnAQAVAlQAIANgIAHQgGAGgRABIgBAAg");
	this.shape_6.setTransform(121.4186,62.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_4, new cjs.Rectangle(-1,-1,290.7,72.9), null);


(lib.outlines_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AVPBSQBJAvgrAkIgZAaQgUAVAaAPQAZAOgMAMQgJAJAJAIQASAOgIANQAAAKgUATQgPAOgbAUIktAXAJ4iEQDLAHhxAmAGzhAQAXAaAJAiQAEARAAAVQAFC+glBiQAaAEAcADAG3FCQgKAagNAUAQBg+Qk0h1iEAYAlIiTQhkBiAQBpQABAFABAFQACALAEALQApBwAwBiQFlgdGNA1ACglUQjxhNlhBAIgcAHApBFtQAygoDUgbQALAZANAXAwZjTIiMAAQgNAMACAJQACAHAJAFIhmAiIhZAAQgPAAgJAEQAkgwAwgCIB4AA");
	this.shape.setTransform(147.1121,38.2725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AWHA4IgmALQiThci8goQg8gJBjgOQCNA1CyBSQAIAEAHAFgA1EimQgSAHABAUQgCBCgvAmIAAB4IALASQADBYAcBYIB0A1Qgti+BShiQB8ijDOBPQDRB5gwEHQBOAQCBgVQCPgNCPgFQFhgOFiAjQAoAEAoAFQgCgYgBgXQgDjdCchRQBcgwBnAdQA4APAqAhQAXASATAZQABAAAAAAQBYCMgoCPIgKAQIEggQQgCgPAZgIAMKhxQgsgXgugWQgXgMgYgLQiqhSjDhRQgdgMgfgKIgbAcQgNAOAdAOQDFBpCbBzQCRgFBMgSgAGXhYIiJACQjogOkphGQgGgCgHgBQgWgGgXgFQg7gPhBgPQg3gMg6gNQB5gtCRgWQAHgBAGgBQA9gJBBgFQDPgUCBA+QByA4BhBCIAJBGIBUgCQgsgjgxghAxtjMQDfADDJgnIEahWQAygXgdgXIpLCHg");
	this.shape_1.setTransform(141.525,40.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_3, new cjs.Rectangle(-1,-1,289.6,80.2), null);


(lib.outlines_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AQHAZQgHAegMAaQDjgBDTgqQAJgPgXgDAslAKIgEAWIL0AQIJLAMQAAgKgBgIA0qgaQADALADAKQhVgWgzg1");
	this.shape.setTransform(151.7016,67.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(1,1,1).p("ALuhnIA0AAQC9AYC7BMQBRAgBRAqQAUAKAUAMQAcAPAdASQAqAdAAAvQABARgHAOQgFAJgIAIAKKA6QAHgGAHgGQAKgJALgHIACgBQAWgOAYgJIABAAQAAgBABAAQAGgCAHgCQASgFAUgCQAIgBAJgBQABAAAAAAQAKgBAJAAIABAAQAMAAALABQABAAABAAQBYAIBBA/IACACQAAAAAAAAIABAAQAJAKAIAKQABAAAAABQA4BEAABcQAAAygKArIEKAAQACgKAIgWQAEgFADgFQACgFABgFQAFgMgCgLQAAgFgCgGQgEgJgHgIIgwgvQgDgCgCgCQgPgNgLgMASNBWQAMAOgZgEIiBgKASPBWIgCAAQACACACACQAnAlA6AhQgcgdgGgZICjA4QAZAIAPAPQAHAGAFAIQAGAJADAJQACAIABAIQABAIAAAJQABACABABQACAGACAFQADALACAMQABAFABAFQACARgBAUIiLAFAT3BQQh0gZALAdQAAABABABQABACABACAVfBkQgRgMgVgLQhAgihmgbQg2gPgCATQARAiAgAfQAAABABAAAT3BQQg+gGAXAgAVfBkIiPAGAVfBkQhDgRglgDALBhvQgDADgBAEQAHAAAHABIAjAAAKKA6IgnhbQgKgYgagLQgUgHgigcAgvFNIJqAWQAAgRgBgPQgDhBAAgMQAAhqBMhLQADgDAEgEAI0iGQBBAbBIADALBhvQACgCACgBIApALAr/j+QEEg8EqgYQAygFAwgBIABAAQCRgBCIAmQAcAHAdAJIAXgWADDkCIAhghQB3AoCdBWQAdASAfANIgrAfAFvizICXBJQABACACABAF9hUQBcACAugUIAAAAQABAAABgBADDkCQBaAeBSAxAjriUQERAtELAOQApAEAjABQAigngwg4ALBhvQighSkmh4AiZkvQACAAAEAAIBZAAQCGAFB3AoAr/j+QCDgnCXgaQDLgnCrgCIABAAQDKgDCfAyAjriUIgagDIA5iUQAZgCAagCAjriUIAihuQANgpAjgEAkBAwQCKgrD/gHQBWAGBXAHIqEhNQgEgYADgQQAEgTATgDQAYAAABgbIkygnIhEgJQgqgFAqgPQB/giCXgWQBWgMBegIAlyhGIjdgbQgogBgDAWQgBAJAGAPQAFAKAGAJQAPAZATAYQAEAFAEAGQAkAuAwAsQBcBYCnARIA2AHQgHgGgHgHQhLhBg9hKQgUgZgSgZQgMgQgLgQQgfg7AzgGgAkBAwIgqhOIgkgkIgjgEApSjCQg2gTEIhCAkBAwICCC7QAaArAoApIAAABIABAAQAGAGAHAHAgPFqQgRgPgPgOAlJBNQAfgQApgNAkFiXIgbgEAzrjAIALgBQANgBANgBQB8gKB2AAIDVgxAx8gZQA4gdBEAAQBiAABIA7QALAJAKAJQBPBQAABvQAAATgDATIgKBIILQAJAzrjAIACgMIhngjQg5gKAJAnIAXgHIAfAgIgkADIgQANIAbAGIASADQAWAEAAAMQAAADgCAFIgcAqIgPAYQgKAMgLAHQgHAEgHADIgYALQgDABgDACA2AjSIASAcA1jijIg8BGQgCAEgBAEQgCAIgCAHQgCAJgBAJQgBAMABAKQgbARgCAUIAABIQAHBIAnA8QAIAMAKAKQBCArBAALQgKgiAAgnQAAhvBPhQQAQgPARgMQAQgMASgJIh7gmAyegEIhPglIgKgWIhigfAzrjAIhfAHApIAQIkOgL");
	this.shape_1.setTransform(147.9267,36.144);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#39618E").s().p("ABiBLQgfgNgegTQibhVh4goIAXgVQElB2CgBSQgDAEgBADQhIgDhAgag");
	this.shape_2.setTransform(194.6,15.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_2, new cjs.Rectangle(-1,-1,299,77.6), null);


(lib.outlines_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#333333").ss(1,1,1).p("ARYAxQgGgfAvALICHAfQAHACAGACQABAAAAABIABAAQASAIAHAQIASAqIAgBPQAFANABALQAAAGAAAFQgEAbgogDIhOAAQgugDgSgZQgEgFgDgHIgvhrIgag5QgEgJgCgHQhnhyjXgMQjXgEg3AkIgNE3IgBANIAAARQtagIl2ghQgCgigHghQgLhMg5g5QhHhFhkAAQhkAAhHBFQg3A4gMBKQgDASgBAUQgBAoAFAnQADASADARIhYAAQg2gNgegrQgggugDhTQAAgTAUgEQAKgCAOACQAbAEAIgSQADgHADgIQADgIADgHQAFgLAFgMQADgFADgGQAFgLAGgLQAEgGADgHQAIgNAIgLQAMgVAPgUQAKgKgCgIAVgBgIgCgPQgNg4h5ggQj6hGkggkIiMAAQimh9ibg4IAXgPAVgBgQgagXgvgIAWCExIhOAAQgWABgWAMQgLAHgLAJQgLAKgLANQAugEAigJIAsgKQAdgDAJgPQADgFABgGIgijRAOxAtQAGAFAFAFQA5A5ALBMQAKAvgBAvQgCAmgIAlIDdAAAR4B6IDKAJAIlEpQgHgpABghQAAgUADgSQAMhKA4g4QBHhFBkAAQBdAABDA7AH4hsQAXAfgDAgAH4hsIA6gFAFuhzQA2ghgpgzQi5hxi+gBQiZAAiIARAFuhzICKAHQg+g0g/gnAIlEpQADAOAEAPQADAPAFAQQq3ARpZgRQAHgeACgeQACgVgBgVAIlEpQgUAAgTgBAK+hxQjziGjDg+ARYAxIingEAk2kkQAMgCANgCAmFiFIB1ADIAcABIgpinAk2kkIAmCiAmrk2IgGgSQC6gZCjgKQCTgLDJBBAmikQIgJgmAlagWQAHATAJATQAIAUAJAUQAdBBAjBAQAQAeARAeAlagWICbAEQgDgdgpgDIh6AAgAmikQQA0gMA4gIAmFiFIgdiLAmFiFIAgBTAq2iSQAGAYAHAXQAiB1AsBkQAsBhBkAGQByANCBALAq2iSQgNgzA/gUIDig3Aq2iSIkAAAQhOADAfgVQiRAQiPAjQgcAHgCAOIAKACIA3AMQAPAEACAHA1tCBQAEgRADgRQACgIACgJQADgIACgJQACgHACgIQADgJADgKQADgIADgIQAEgLAFgMIgJAAQARgwAjgeArmhaQlJhCiiBZAvlikQEOhXEsg7Aj0iBIJiAOAj5C5QFjAGGVBLAH+EXQmYgIk+ga");
	this.shape.setTransform(140.9744,36.564);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_1, new cjs.Rectangle(-1,-1,284,75.1), null);


(lib.outlines_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("ANGElQAWh+gEh+QAAgZgGgVQgQgyg0gfAOhElIhbAAIorAAQh9gRhMiWIgqhuQgGgQACgSQADgjAhgkQAIAAAIABQAIAAAJAAQBxAEBxAAIGZAEIiYhpQi1hphogBQiJgBiDAXQgIABgIACQhnAThkAiQgdAKgZAKQgxATglATQgzAbBHANQA1AGA1AEQCHALCHAFAugAQQgEAhAhABICRAAQAaAAASgKIAigUQAZADAbAEQA2AHBAAIAtjgRQA7ARCEAU");
	this.shape.setTransform(97.4284,34.8495);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("APGBGQAjArANA0QADALABALQAFAhAAAhQgBA6gRA7IA2ACQAzgJAbgXQBmgIBcgVIAYgZQAagEgIgVIgRgUQAJhGgJhKQhahJiQg1Qg3gthXgNQAnBzCnAdQgWg1gqghAOpApIB3AAIgZATQgKAIgTACIgkAAAIQEkQAAgMAAgMQADhSAQglQARg2ArgqQANgOAPgKQA+guBRAAQBcAABDA6QAGAGAHAGQAIAIAHAJQAAAAABAAAJhiSQgsgCgwgBQgmAXg/AOQChgKAggYgABvlUQgRAIgIAPQgFAHAFAHQCmBgCBBgQASAAARgBAoYFHIAAAgQAFAAAJAAQAIAAAKAAQCrADNegQQgBgKAAgJQAAgSAAgRIwIgHQgCAWgGAUgAPUhXQhwgwkDgLAxoiNQCsgvCrg4QC8hIDIgfQBogRBsgGQCigJB1AhQAIADAJADQDEBMDSBzAwRE7QgGgcAAgfQAAg6AWgyQATguAngnQAcgcAggSQA7ggBJAAQBxAABQBOQBHBIAHBhQABAMAAAMQAAAMgBAMQAAADAAACAwAE7QgChXAdhJQASgpAigjQBGhGBjAAQBkAABGBGQBDBEADBeIAABWAx9iPIAVACQg2ASAWASQgTgKgKgMQACgLAmgFIiAgLQgZAAgFARQgJAQALARQACACACACQAFAGAEAFA0MgyQAKAEAOAFQgHgNA6gQQAXgGAFgLIhngCQALALAIAHIgTAVIglAqIgVAXQgZAlABAiQAAAcALAVQgHALAGAOIAAAKQgKAMABANQAMA6AdAyQCFA2CrAAQABAAACAAQACAAACAAQgCgWgBgUAxzhhQgLgEgKgEAxzhhIgLAKIgnAAA0ZhoICmAHA1ECkQAiAHBrAJQAqAAAdAdIAyA5QAQAXgbABIhMAAQgkgGgTgWIgug7QgOgLgQAAIgfAAQgOgDABgZQgNgCgDgCAwRE7IARAAAwRE7IjggOQgLAAgJgFQgSgMgJgWQgMgbgxgoAoAFHIQQAA");
	this.shape_1.setTransform(137.5186,37.2524);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.outlines_0, new cjs.Rectangle(-1,-1,277.1,76.5), null);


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
	this.shape_1.graphics.f("rgba(230,253,0,0.149)").s().p("Eg+XAI5UA7ugIhA/zgIXIARgDIv2i1IJBAAIHGCyIAsgKIAAALIgVAGIAMAEIgRgCIgEABIAVABIgbAAMgp6AQ5In4AAMAwqgQ3MhxjASxgEA+PgH6g");
	this.shape_1.setTransform(-196.75,68.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(230,253,0,0.2)").s().p("AuRIbIcjxlIw6OXQlpD+jcAAQhgAAhEgwgABiHrIMww1ImPQ1gAKWGYID8viIAAPig");
	this.shape_2.setTransform(110.15,76.608);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn12, new cjs.Rectangle(-595.9,-1,805.8,139.3), null);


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


(lib.lights = function(mode,startPosition,loop,reversed) {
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

	// rail
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AqBHOIAFACIBQApIAAgBMASugvMQgUgFgQAEQgNACgPASMgTDAuPgAolH6IAAfeIhcAAMAAAggKIAAAA");
	this.shape.setTransform(56.2,131.3234);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#616161","#828282","#5C5C5C"],[0,0.482,1],4.7,-3,-4.5,-3).s().p("AgtQFMAAAggIIAFACIBPApIAAgCIACACIABgCIAEACIAAfdgAgtwDIAAgBIAFADg");
	this.shape_1.setTransform(-3.35,280.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#616161","#828282","#5C5C5C"],[0,0.482,1],4,16.2,-7.9,11).s().p("Ap8XAIgEgDIAAABIgBgBMATDguOQAPgTANgCQAQgDAUAEMgSuAvNIAAABg");
	this.shape_2.setTransform(56.2,30.5984);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(2));

	// lights
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("AGLzFQAagnAAg3QAAg4gagnQgQgYgVgJQgmCAAmCAQAVgJAQgZgAGLubQAagnAAg4QAAg3gagoQgQgYgVgJQgmCAAmCAQAVgIAQgZgAGLpaQAagnAAg4QAAg3gagoQgQgXgVgKQgmCAAmCAQAVgJAQgYgACNn7QAagnAAg3QAAg4gagnQgQgYgVgJQgmCAAmCAQAVgJAQgZgACNjRQAagnAAg3QAAg4gagnQgQgYgVgKQgmCBAmB/QAVgIAQgZgACNBvQAagnAAg3QAAg3gagnQgQgZgVgIQgmB/AmCAQAVgKAQgYgAhrB1QAagnAAg3QAAgmgMgeQgGgOgIgNQgQgXgVgJQgJAdgFAeQgPBhAdBiQAVgIAQgZgAhrGfQAagnAAg4QAAg3gagoQgQgYgVgJQgmCAAmCAQAVgJAQgYgAhrLgQAagoAAg3QAAg3gagoQgQgYgVgJQgmCAAmCAQAVgJAQgYgAlsMYQALgQAGgTQAJgbAAggQAAghgJgbQgGgTgLgQQgQgYgVgJQgmCAAmCAQAVgKAQgYgAlsRCQALgQAGgTQAJgbAAghQAAgggJgbQgGgUgLgQQgQgYgVgJQgmCAAmCAQAVgJAQgYgAlsWDQALgQAGgTQAJgbAAghQAAgggJgbQgGgTgLgRQgQgYgVgJQgmCAAmCAQAVgJAQgYg");
	this.shape_3.setTransform(64.0875,73.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DF0000").s().p("AmRQPQAVAJAQAYQALARAGATQAJAbAAAgQAAAhgJAbQgGATgLAQQgQAYgVAJQgmiAAmiAgAmRLOQAVAJAQAYQALARAGATQAJAbAAAgQAAAhgJAbQgGATgLAQQgQAYgVAJQgmiAAmiAgAiQFsQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAgAiQArQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAgABokDQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAgABopEQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAgAFmvNQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAgAFm0OQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAg");
	this.shape_4.setTransform(64.0875,88.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#003E00").s().p("AmRNvQAVAJAQAYQALAQAGATQAJAbAAAhQAAAggJAbQgGATgLAQQgQAZgVAJQgmiAAmiAgAieEHQAFgeAJgdQAVAJAQAYQAIAMAGAOQAMAeAAAnQAAA3gaAnQgQAZgVAJQgdhjAPhigABomkQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAgAFmxuQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAg");
	this.shape_5.setTransform(64.0875,42.625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#4D0000").s().p("AmRQPQAVAJAQAYQALARAGATQAJAbAAAgQAAAhgJAbQgGATgLAQQgQAYgVAJQgmiAAmiAgAmRLOQAVAJAQAYQALARAGATQAJAbAAAgQAAAhgJAbQgGATgLAQQgQAYgVAJQgmiAAmiAgAiQFsQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAgAiQArQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAgABokDQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAgABopEQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAgAFmvNQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAgAFm0OQAVAJAQAYQAaAnAAA4QAAA3gaAnQgQAZgVAJQgmiAAmiAg");
	this.shape_6.setTransform(64.0875,88.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#00FF00").s().p("AmRNvQAVAJAQAYQALAQAGATQAJAbAAAhQAAAggJAbQgGATgLAQQgQAZgVAJQgmiAAmiAgAieEHQAFgeAJgdQAVAJAQAYQAIAMAGAOQAMAeAAAnQAAA3gaAnQgQAZgVAJQgdhjAPhigABomkQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAgAFmxuQAVAJAQAYQAaAoAAA3QAAA4gaAnQgQAYgVAJQgmiAAmiAg");
	this.shape_7.setTransform(64.0875,42.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_3}]},1).wait(1));

	// lightboxes
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("AFxkdICElxIAAvoIiEElAFQz9IAhhUAEOxbIAKgZAEQy4IACgEAE4zCIAYg7IAAPgIAhAAIAAw0ABwGVIghAAIAAvkIAhhUAj6DNIAKgaAiEP2IghAAIAAvgIAhhTIB2knIAAQwIh2EpIAAwyAkfErIAWg2AmvKVIAhhUIBvkWIAAiDAiEP2IAAAAIAAgBAiEP2IAAgBAn0NBIBFisABwGVIAAw4ABwGVICHlcIAAwsIiHFQAmOZ3IBvkXIAAw1AmOZ3IghAAIAAviAmOZ3IAAw2");
	this.shape_8.setTransform(57.975,75.775);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#464646").s().p("AmQXkIAAviIAihUIAAQ2gAiGNkIAAvfIAihVIAAQzIgBABgABuECIAAvkIAihUIAAQ4gAFvmwIAAvgIAihTIAAQzg");
	this.shape_9.setTransform(54.825,90.45);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#797979").s().p("AnBJBIBvkWIAAQ1IhvEXgAi3g9IB2knIAAQwIh2EpgAA9qjICGlQIAAQsIiGFcgAE+1RICEklIAAPoIiEFxg");
	this.shape_10.setTransform(63.1,75.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]}).wait(2));

	// lightsFront
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#000000").ss(1,1,1).p("AGEzJQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgAGEpeQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYgAGEufQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYgABwjVQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYgABwn/QgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgAiMGbQgBgCgBgBQgYgmAAg2QAAg2AYgnQABgBABgBQAQgYAVgJQAmCAgmCAQgVgJgQgYgAiMBxQgBgBgBgBQgYgnAAg2QAAglAMgeQAFgNAHgLQABgBABgCQAQgYAVgJQAJAeAFAeQAPBhgdBiQgVgIgQgZgABwBrQgagnAAg3QAAg3AagoQAQgYAVgJQAmCAgmB/QgVgJgQgYgAmhMcQgLgQgGgTQgJgbAAghQAAggAJgbQAGgTALgRQAQgYAVgIQAmB/gmCBQgVgJgQgZgAiMLbQgBgBgBgBQgYgmAAg2QAAg2AYgnQABgBABgBQAQgYAVgJQAmCAgmCAQgVgJgQgZgAmhRGQgLgRgGgSQgJgbAAghQAAghAJgaQAGgTALgRQAQgYAVgJQAmCAgmCAQgVgJgQgYgAmhWHQgLgQgGgTQgJgbAAghQAAggAJgbQAGgTALgRQAQgYAVgJQAmCAgmCAQgVgJgQgYg");
	this.shape_11.setTransform(52.7125,73.95);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#DF0000").s().p("AmhTyQgLgQgGgTQgJgbAAghQAAggAJgbQAGgTALgRQAQgYAVgJQAmCAgmCAQgVgJgQgYgAmhOxQgLgQgGgTQgJgbAAghQAAggAJgbQAGgTALgRQAQgYAVgJQAmCAgmCAQgVgJgQgYgAiMJHIgCgDQgYgmAAg2QAAg2AYgmIACgDQAQgYAVgJQAmCAgmCAQgVgJgQgYgAiMEGIgCgCQgYgnAAg2QAAg2AYgnIACgCQAQgYAVgJQAmCAgmCAQgVgJgQgYgABwgpQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgABwlqQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgAGErzQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgAGEw0QgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZg");
	this.shape_12.setTransform(52.7125,88.825);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#003E00").s().p("AmhRRQgLgQgGgTQgJgbAAggQAAghAJgbQAGgTALgQQAQgYAVgJQAmCAgmCAQgVgJgQgZgAiMGmIgCgCQgYgmAAg2QAAgnAMgeQAFgNAHgLIACgCQAQgYAVgJQAJAdAFAeQAPBigdBjQgVgJgQgZgABwjJQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYgAGEuTQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYg");
	this.shape_13.setTransform(52.7125,43.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#4D0000").s().p("AmhTyQgLgQgGgTQgJgbAAghQAAggAJgbQAGgTALgRQAQgYAVgJQAmCAgmCAQgVgJgQgYgAmhOxQgLgQgGgTQgJgbAAghQAAggAJgbQAGgTALgRQAQgYAVgJQAmCAgmCAQgVgJgQgYgAiMJHIgCgDQgYgmAAg2QAAg2AYgmIACgDQAQgYAVgJQAmCAgmCAQgVgJgQgYgAiMEGIgCgCQgYgnAAg2QAAg2AYgnIACgCQAQgYAVgJQAmCAgmCAQgVgJgQgYgABwgpQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgABwlqQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgAGErzQgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZgAGEw0QgagnAAg3QAAg4AagnQAQgYAVgJQAmCAgmCAQgVgJgQgZg");
	this.shape_14.setTransform(52.7125,88.825);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#00FF00").s().p("AmhRRQgLgQgGgTQgJgbAAggQAAghAJgbQAGgTALgQQAQgYAVgJQAmCAgmCAQgVgJgQgZgAiMGmIgCgCQgYgmAAg2QAAgnAMgeQAFgNAHgLIACgCQAQgYAVgJQAJAdAFAeQAPBigdBjQgVgJgQgZgABwjJQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYgAGEuTQgagnAAg4QAAg3AagoQAQgYAVgJQAmCAgmCAQgVgJgQgYg");
	this.shape_15.setTransform(52.7125,43.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11}]}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_11}]},1).wait(1));

	// backrail
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#000000").ss(1,1,1).p("AAboZIAAQzIg1AAIAEwt");
	this.shape_16.setTransform(117.75,-66.65);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.lf(["#616161","#828282","#5C5C5C"],[0,0.482,1],2.7,24.4,-2.6,24.4).s().p("AgZIaIADwtIAxgGIAAQzg");
	this.shape_17.setTransform(117.75,-66.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16}]}).wait(2));

	// Layer_2
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("rgba(0,0,0,0.4)").s().p("Ar2fbIEcrUImKhPIAtiAIHLhGIJG3LIlgg/IAshpIGWhSIHzz0IooAAIAVggIJJAAMgYBA/PgAm+DnIAth3IGVgpIhmEEgABj0JIAlhdIHXhPIhjD8g");
	this.shape_18.setTransform(91.075,186.575);

	this.timeline.addTween(cjs.Tween.get(this.shape_18).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9,-121.6,187,510.6);


(lib.gradients_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AgFAAIABAAIABAAIAIAAg");
	this.shape.setTransform(178.4,1.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(0,0,0,0.439)","rgba(0,0,0,0.518)","rgba(42,42,42,0.455)","rgba(255,255,255,0.2)","rgba(93,93,93,0.208)","rgba(62,62,62,0.212)","rgba(31,31,31,0.447)","rgba(11,11,11,0.275)","rgba(0,0,0,0.239)"],[0,0,0.161,0.325,0.478,0.537,0.663,0.784,1],5.6,30.4,5.6,-31.5).s().p("AYDGEIjOgBQgKABgGgFIo3ADI3XgDIpSgbQgKANghgEQhDgHghgjQgMgNgKgNQglAGgWgcIAAgBIgeg6IAAAAQgNgkATgVQgGgZAJgWIAAgBQARghALghQANgnAGglQAPh3CDgoIABAAQGRhsHWhFQFhglFWAeIADAAIALABIBBAGIAAAAQBBAMA8AUIABABQCQAuB5BYIANAIIABAAQAPAGAZADIDbAAQEFgDCPBmIAFADIATAPQAwAoAcAlQA0AhAlAlQAMAMAMANQAaAgAQAjQAPAgAFAiIAAABQADA2gDAvIAAABQgCANgGAJQgOAYgkAAIgBAAg");
	this.shape_1.setTransform(159.9364,38.8039);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_8, new cjs.Rectangle(0,0,319.9,77.6), null);


(lib.gradients_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(0,0,0,0.518)","rgba(42,42,42,0.455)","rgba(255,255,255,0.329)","rgba(93,93,93,0.208)","rgba(62,62,62,0.212)","rgba(31,31,31,0.447)","rgba(11,11,11,0.275)","rgba(0,0,0,0.239)"],[0,0,0.161,0.325,0.518,0.569,0.612,0.651,1],0,38.3,0,-38.2).s().p("Aq4F+IolhHQhYgNgqgcQgpAEgQgoIgBgCIgGhLIgVgZIABAAQgSgVAWgYQgRgoAGhAQACgNAEgMIAAgBQALgpAmgnIgQg5IAAgCIABgDIACgBQBogYBbAAIACAAQIhiUEYgVQDXgODKBHIFEBxIAAAAQBhAuB0AFQE0AHEPBBIAQAEIAAAAQCHAeB0A2IAZAMQAfAQAKAXQAHARgFAWIAAgBQgIAngGArIAAABQgFAqAFAxQAGAtgkAYQgIAFgJADIAAABQhTAXhwAOIoIgOQgQANghADg");
	this.shape.setTransform(146.862,38.227);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_7, new cjs.Rectangle(0,0,293.7,76.5), null);


(lib.gradients_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.427,0.635,1],0,22.5,0,-22.4).s().p("ASyGOIokgXI1+AFQlFgLk6gbIgCAAQgigVACgVQgOgFgLgGIgBAAQgPgNgHgQIAAABQgGgMgBgOIAAAAQgWhhARheQAKg3AZg3QAOg1AmgwIABgBIAAAAIAAgBIgMgVIAAgBQgGgPAEgHQAEgJAPAAIACABQBjAlD0guIFPhMQDBgpDPgeIAAAAIAIgCQBOgLBPgKIABAAQEAgMDiBfQDHBYC4BhQBsgOCAAOIAAAAIAHACIAAAAIAoAJQB/AdB2ArQAlANAlAPQA+AZAmAoQAiAjAPAtIAEAQQATBVgDBVQAHAOgGAHQgFAIgPABQg4AkhKAWIgBAAQgkAEgjAAQgiAAghgEgA0cipIABAAIAAAAIgEgDQAAAAAAABQAAAAABABQAAAAABAAQAAABABAAg");
	this.shape.setTransform(149.3362,40.2199);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_6, new cjs.Rectangle(0,0,298.7,80.4), null);


(lib.gradients_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(0,0,0,0.518)","rgba(42,42,42,0.455)","rgba(255,255,255,0.2)","rgba(93,93,93,0.208)","rgba(62,62,62,0.212)","rgba(31,31,31,0.447)","rgba(11,11,11,0.275)","rgba(0,0,0,0.239)"],[0,0,0.161,0.325,0.518,0.569,0.612,0.651,1],-2.1,31.5,-2.1,-30.4).s().p("Az2EEIgBgBQihhFhikOIAAgBQgJgYARgHQAOgIAjAHQBLAMBSgUIgBAAQDGhLDhAMQC+hFDfgkIAsgHQDdggD7gBQAbAAAZAEQAxAGAvAQIAAAAQC4BKCwBXIAlABQDGAIDHATQB4AOCHAxQBvApB5BBIArAYIAAAAQAkATgNAbIAAAAQgCAFgFAGIhKB2IgBAAQghAuhGgEIjeAAIoeASIz+AQg");
	this.shape.setTransform(153.404,33);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_5, new cjs.Rectangle(0,0,306.8,66), null);


(lib.gradients_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.427,0.635,1],-0.4,24.6,-0.4,0.5).s().p("AQ9FnIgDgBIgKgIIgCgCIAAgCIm7AFQgDAEgHABIAAAAIgNAAQlCgOkygFIAAAAQlPgFk+AGIgDgBQAAAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQgBAAAAgBQAAAAABgBQAAAAAAAAIAFgOImwAVIAAABQAAAAAAABQAAAAAAABQgBAAAAABQAAAAgBAAIgDABQh2gDhDgSIAAAAIgVgDIAAAAQgQgDgHgOIAAgBIgIgbQgIgXgSgFIAAAAIgRgFIgDgBIgBgDQAAAAAAAAQAAgBAAAAQAAAAAAgBQAAAAAAAAIAMgeQAAAAAAAAQAAgBAAAAQABAAAAAAQAAAAAAgBIACgBIAJgCQgNgigVgdQgbgCgIgKIgBgDIgBgSIAAgCIAUhDQgKgFgIABIgDAAIgCgCIgBgDIAAgnIAAgBIAAgBQAAAAABgBQAAAAAAAAQAAgBABAAQAAgBAAAAIADgBIABAAIAKABQAUgGAZgDIgMgrQgBgHAJAAQAIADgFgLIgFgSQAagYAsABIABgDQAAAAABAAQAAgBAAAAQABAAAAAAQAAgBABAAQBugaCEgVIACgBQBqgQBmAAIBegXIACAAIFIhQQBqgcBpgPQCNgVCIADQCuABCaBLIFkCyIAOABQBPADBbAPQBdASBhAcIABAAIAlALQCWAvCJBdQAdAWgMAhIAAAAIgBAEIgEALIAAAAIgFAOIAAAAIgOAqIAAABIgIAQQABAOgFANQgFAMgBALIAAABIAAADQAMAMgKAMQgLALgPADIgBAAIiZAMgALOhnIAKAEIAFABIAAgBQAAAAAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAQAAAAAAgBQgBAAAAAAQgBAAAAAAQgBgBAAAAIgKABg");
	this.shape.setTransform(144.8528,35.9563);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_4, new cjs.Rectangle(0,0,289.7,71.9), null);


(lib.gradients_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.427,0.635,1],-6.2,24.5,-6.2,-2.8).s().p("AQaGLQAAgBgBAAQAAAAAAgBQAAAAgBgBQAAAAAAgBIABgCIgngSIm0geIgpAZIABADIgCADQgBABAAAAQAAAAgBAAQAAAAgBAAQAAAAgBAAIhQgIQlhgklhAOQiPAGiOANQiDAVhOgRIgDgCQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIAAgBIhAgZImegHIgoAVIAAAAIAAAEIgDADIgEgBIh0g1IgCgBIgBgCQgchYgDhXIgKgRIgBgDIAAh5IAAgCIACgCQAtgjACg/IAAgBQgBgWAUgJQAlgxAygCIBzAAQABgJALgKQABgBAAAAQAAAAABAAQAAgBABAAQAAAAABAAICMAAIJBiFIAAAAIAlgJQFihADyBOQAgAKAdAMQDCBQCqBSQCFgXE0B0QCNA1CyBSIABABIAPAJQAmAYAIAWQAJAYgZAUIAAABIgEAEIgUAWQgIAIABAHQABAHALAGQAOAHAEAIQAFAKgJAIIAAABQgDACAAADQAAACACACIABABQAVAQgKAQQgBALgVAUIAAgBQgPAPgbAUIgCABQgUAGABALIgBADIgBACIgDABIkfAQIgEgBg");
	this.shape.setTransform(144.3209,39.5777);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_3, new cjs.Rectangle(0,0,288.7,79.2), null);


(lib.gradients_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(0,0,0,0.173)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.306,0.427,0.569,1],-0.8,22.9,-0.8,-13.3).s().p("AQQF+QAAgBAAAAQgBgBAAAAQAAgBAAAAQAAAAAAgBIAAgBIglgKImvgJQAAABAAAAQAAAAAAABQAAAAgBABQAAAAAAABQgBAAAAAAQAAAAgBABQAAAAgBAAQAAAAgBAAI0/gdQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAAAQgBgBAAAAQAAgBAAAAQgBgBAAAAQAAAAAAgBIABgBIgvgMImUgOIgvgKIAAABIgCADIgEAAQhWgWg1g2QgKgKgIgMQgog+gHhJIAAhIQABgWAcgSQgBgKABgKIADgTIAFgPIACgIIABgCIA3g/IgTgEIgDgCIgBgEIACgDIAMgLIgPgYIAAgBQgGgYAPgJQANgIAfAFIAAABIBoAjIADACQAAAAAAAAQAAABAAAAQAAABAAAAQAAABAAAAIgBAGIAFAAIAagDQB8gJB2gBIDUgwIAAAAQCDgnCYgaQDLgoCrgCIABAAQDLgCCfAyIABAAQEkB3CgBRIABgBIACgBIACABIAoALIA0AAIABAAQC9AYC8BMQBRAgBRAqQAUAKAUAMIAAAAQAdAPAdASIAAAAQAsAfAAAxQABATgIAPQgEAIgHAHIABABIAEAMIAAgBQADALACANIACAJIAAABQACAPgBASQALACADAFQAGAHgGALIgCABIgCABQjTAqjkABQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBAAgAh1lxIABgDIgBAAg");
	this.shape.setTransform(149.019,38.2941);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_2, new cjs.Rectangle(0,0,298.1,76.6), null);


(lib.gradients_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.439)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.427,0.635,1],-9,23.6,-9,-11.5).s().p("ArcFqQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBAAAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAIABgCImpgYIgkAEIAAACQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAQAAAAgBAAQAAABgBAAQAAAAgBAAIhYAAIgBAAQg4gOgfgsQgQgYgJghIAAAAIgLhKIAAgBIAAgBQABgVAUgFIAGgfIABAAIAEgRIAAAAIAEgRIAAAAIAFgPIAAAAIAGgTIAFgRIAGgQIgBAAIgDgBIgCgDIAAgDIABgBQAPgrAegdIgCgBQgBgBAAAAQAAAAAAgBQgBAAAAgBQAAAAAAgBIABgCQACgQAfgIQCPgjCQgQIACAAQELhWEpg7IgFgMQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBQAAAAAAgBQAAAAABAAQAAgBAAAAQAAAAABgBIADgBQC6gZCjgKQCTgLDKBBIAAAAIACAAQDCA/DzCFQEgAkD5BGQB9AhANA7IACAPIAAABIAiDQIAAABIAAABQgBAHgEAGIAAgBQgKASgfADIABAAIgsAKQgjAJguAEIi2AAIgoAAIAAAAIgDgBIgCgCIAAgCInBgCIAAACQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAIgDACQldAJlDAAQlFAAksgJg");
	this.shape.setTransform(141.475,37.064);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_1, new cjs.Rectangle(0,0,283,74.1), null);


(lib.gradients_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.529)","rgba(0,0,0,0.173)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.306,0.427,0.569,1],-7.3,39.4,-7.3,-19).s().p("AQjF5Ig2gCQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBQAAAAABgBQAAAAAAgBIgZgXIm6ADQAAAAAAABQgBAAAAABQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAAAABQgBAAAAAAQgBAAAAAAQteAQirgDIgSAAIgOAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAIAAgCIghgQImJgBIgxAQIAAABQAAABAAAAQgBABAAAAQAAABAAAAQAAABgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAQgBAAAAAAIgEAAIgDAAQisAAiGg2IgCgDQgegygMg7IAAgBQgBgNAKgOIAAgHQgGgOAHgMQgLgVAAgcQgBgkAaglIAAgBIBKhTQgHgGgIgJIgKgKIAAgBIgEgEQgNgTAKgTQAGgUAdAAIABAAIB6ALIADABIADgBIAUACQCrgvCrg4QC8hIDIgfQBpgRBsgGQCjgJB2AhIAAAAIARAHQDEBLDSBzIBaADQEDALBxAwQBYANA4AuQCQA1BbBJQAAAAAAABQABAAAAABQAAAAAAAAQAAABAAAAQAJBKgIBGIAPASIABACQAFANgGAIQgFAHgOADIgYAYIgCABQhcAVhlAIQgcAXgzAJIgBAAg");
	this.shape.setTransform(138.0332,37.7536);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradients_0, new cjs.Rectangle(0,0,276.1,75.5), null);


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
	this.shape.graphics.f().s("rgba(0,0,0,0.498)").ss(1,1,1).p("AugAQQgDAYASAHIAOADICRAAIAdgEQAIgCAHgEIAigUQAZADAbAEQA2AHBAAIIAAAAAtjgRQA7ARCEAUAFLhUIGYAEIABAAIiYhpQgLgHgLgGQh/hYiIgFIgBAAQiLgCh3AWQgCABgCAAQgDABgCAAIAAAAIgIABQgEABgEABIgBAAIjEAzIgDAAQgBABgCABQgdAKgZAKQgBAAAAAAQgCABgBAAIhEAeQgHADgHAEQgzAbBHANQA1AGA1AEIAAAAQCHALCHAFIAAAAIAPABIABAAQABAAABAAQAIAAAHAAIAAAAQBxAEBxAAgANGElIorAAQh9gRhMiWIgchLIgOgjQgGgQACgSQADgjAhgkANGElQAWh+gEh+QAAgZgGgVQgQgyg0gfAOhElIgCAAIhZAA");
	this.shape.setTransform(18.928,-19.5048);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("AxzhgIgLAKIgBAAIgmAAA0MhYIBmACIABAAAyIhoQgTgKgKgMQACgLAmgFIAVACQg2ASAWASgAxzhgIgBAAIilgHQACACACACQAFAGAEAFQALALAIAHIgTAVQAIADAJAEIAGACIABAAQgHgNA6gQQAXgGAFgLAxzhgQgLgEgKgEAx9iOIiAgLQgZAAgFARQgJAQALARA0MgxIAAABIglApIAAABIgVAWQgZAlABAiQAAAcALAVQgHALAGAOIAAAKQgKAMABANA1EClQABABACAAQAkAHBlAIIABAAIA4AQIAKAIQACACADADIAyA5QAOAUgTADIgGABA1EClQgNgCgDgCAwRE8QgGgcAAgfQAAg6AWgyQATguAngnQAcgcAggSQAIgEAHgEQA5gXA8gBIAAAAQBrAJBBAzQALAIAKAKQBHBIAHBhQABAMAAAMQAAAMgBAMQAAADAAACQgCAWgGAUIQOAAIACAAAwAE8QgChXAdhJQASgpAigjQBGhGBjAAQARAAARACQBOAKA6A6QBDBEADBeIAABWIAAAgQAFAAAIAAIATAAQCsADNcgQIABAAIAAgBQgBgJAAgJQAAgSAAgRQAAgMAAgMQADhSAQglQARg2ArgqQANgOAPgKQA+guBRAAQAQAAAQACIAdAFIAzATQAZAMAWAUIB3AAIAAAAIgZATQgFAEgHADIgRADAxoiMQCsgvCrg4QC8hIDIgfQADgBADAAQBjgUBrgCIAAAAQAFAAAEAAQCEgLCDAhIAEABQACAAABABQAIADAJADQgBABAAAAIgYAVQAAAAAAABQgBAAAAABIAAANIABAAQCmBgCBBgQASAAARgBIAAAAICwgZIAFgCQAHgEAFgDIgBAAQgrgCgwgBQgmAXg/AOABvlTQAuAPAsAQQB+AwBwBAQAkAVAjAYQAEABADACAOpAqQAGAGAHAGQAIAIAHAJQAAAAABAAQAjArANA0QADALABALQAFAhAAAhQgBA6gRA7IA2ACQAzgJAbgXQBmgIBcgVIAYgZQAagEgIgVIgRgUQAJhGgJhKQhahJiQg1QgHgFgHgFQg5gphHgHQAFAOAHAOIDCB0IAAAAQgWg1gqghAPpBHIgjAAAPUhWQhwgwkDgLAIQElIgCAAIwGgHAoAFIIAAAAIgYAAAxJEjIhMAAQgkgGgTgWIgMgQIgQgUIgJgMIgJgLQgEgDgDgBIgHgEIgPgDQgBAAAAAAIgBAAAwRE8IAPAAIACAAAwRE8IAAAAIjggOIgBAAIgKgBQgFgCgEgCQgSgMgJgWQgMgbgxgoIAAAAQAMA6AdAyQAIADAJADQBoAyC3gCIAGAAIABAAQAAAAAAgBQgCgVgBgUA03DBQgOgDABgZ");
	this.shape_1.setTransform(59.0186,-17.1625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["rgba(0,0,0,0.529)","rgba(0,0,0,0.173)","rgba(255,255,255,0.129)","rgba(0,0,0,0.133)","rgba(0,0,0,0)"],[0,0.306,0.427,0.569,1],-7.3,39.4,-7.3,-19).s().p("AQjF5Ig2gCQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAIABgDIACACQARg6ABg7QAAghgFggQgBgMgDgLQgNg0gjgqIgBgBIgPgRIgNgMQgWgSgXgNQAZAMAWAUQgWgUgZgMIgzgTIgdgFQgRgCgRAAQhRAAg9AtQgXggiigZQgQgyg0ggQA0AgAQAyIstgOQADgjAhgjQghAjgDAjIgBAAQgBASAGASIANAiIABAAQJyg6CvAvIAAAAQBnAWgKBnIgDAHQgQAmgDBSIAAAAIhZAAQAThsAAhsIgBgkIABAkQAABsgTBsIoqAAQh9gRhMiVIgchLIAcBLQBMCVB9ARIIqAAIBZAAIAAAYIAAAAIwGgHIAAgFIABgYIgBgYQgHhhhHhIIgVgSQhBgzhrgJIAAAAQg8ABg5AXIgPAIIh2gPIg0gGQiEgTg7gSQA7ASCEATIgiAUQgHAEgIACQAIgCAHgEIAigUIA0AGIB2APQggASgdAcQgmAngUAuQgVAyAAA6QAAAfAGAcIjggOIgBAAIgKgBIgJgEQgSgMgJgWQgMgbgxgoIAAAAIgBAAQAMA6AdAyIASAGQBoAyC3gCIAGAAIAAgBIABAAIA0gQIADAAIAAAAIgBAAIgxAQIAAABQAAABAAAAQgBABAAAAQAAABAAAAQAAABgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAQgBAAAAAAIgEAAIgDAAQisAAiGg2IgCgDQgegygMg7IAAgBQgBgNAKgOIAAgHQgGgOAHgMQgLgVAAgcQgBgkAaglIAAgBIBKhTQgHgGgIgJIgKgKIAAgBIgEgEQgNgTAKgTQAGgUAdAAIABAAIB6ALIADABIADgBIAUACQCrgvCrg4QC8hIDIgfQBpgRBsgGQCjgJB2AhIAAAAIARAHQArARAsASQgsgQgtgPIgRgGIgDgBIgEgBQiDghiEALIgJAAIAAAAQhrAChjAUIgHABIABAAQFOgmCUBSQgFgHAFgHIAAABIAAANIAAAAQCmBgCBBgIABAAIAjgBIAAAAICwgZIAFgCIALgHIABAAIgBAAIhbgDIgHgDQgjgXglgWIBRArIBaADQEDALBxAwQBYANA4AuQCQA1BbBJQAAAAAAABQABAAAAABQAAAAAAAAQAAABAAAAQAJBKgIBGIAPASIABACQAFANgGAIQgFAHgOADIgYAYIgCABQhcAVhlAIQgcAXgzAJIgBAAgAQjF0QAzgJAbgXQBmgIBcgVIAYgZQAUgDAAgNQAAgEgCgFIgRgUQAEgjAAgkQAAgkgEglQhahJiQg1IgOgKQg5gphHgHQhwgwkDgLQEDALBwAwIgBAAQAFAOAIAOIDCB0IAAAAQgWg1gqghQCQA1BaBJQAEAlAAAkQAAAkgEAjIARAUQACAFAAAEQAAANgUADIgYAZQhcAVhmAIQgbAXgzAJIg2gCQARg7ABg6QgBA6gRA7IA2ACgAv9FlIAAgBIAAABIgBAAIABAAgA03DAIAAAAIAeAAIABAAIABAAIAPADIAHAEIAGAEIAJALIAJAMIAQAUIANAQQASAWAlAGIAAAAIBMAAIAAAAIAGgBQASgDgNgUIgGgHIgMgNIgSgUIgMgOIgCgDIgGgFIAGAFIAyA5QAGAJAAAFQAAAIgLABQALgBAAgIQAAgFgGgJIgyg5IgGgFIgJgIIg4gQIgBAAQhlgIgkgHIgDgBQgNgCgDgCIAAAKQgJALAAAMIAAACIAAgCQAAgMAJgLIAAgKQADACANACIgBAAQgBAZAPADgAP6C7QAEAhAAAhIABAAIDBguQAAALADAIQACAIAEAFIABABQAHAKAOACIAwAAQANgDAIgJQAFgGADgIIAEgXIADgWIAEgaIACgSIACgJQgEgQgQAAIhnAAIAAAZIAAASIjKAKIgBAAQADALACALgAP2ClQgNg0gjgrIAjAAIABAAIARgDQAHgDAFgEIAZgTIAAAAIgZATQgFAEgHADQAHgDAFgEIAZgTIAAAAIh3AAIgBAAIANAMIAQARIAAAAIABAAQAjArANA0gA1UCgQgDgGAAgGQAAgHAEgGQgLgVAAgcIAAgBQAAgiAYgkIAVgWQgDAXASAHIAOACICRAAIAdgDIAOgGIAjgUQiEgTg8gSIABAAIgBgDQAAgMA0gOQAXgGAFgLIAmAAIABAAIALgKIgVgIIAVAIIgBAAIilgHQgGgJAAgJQAAgIAEgHIAAAAQAFgQAXgBIABAAIAAAAIAAAAIABAAICAALIAVACQgnANABAMQAAAGAGAFQgGgFAAgGQgBgMAngNIgVgCIiAgLIgBAAIAAAAIAAAAIgBAAQgXABgFAQIAAAAQgEAHAAAIQAAAJAGAJIAAAAIADAEIAKALQAKALAJAHIgTAVIglAqIAAABIgVAWQgYAkAAAiIAAABQAAAcALAVQgEAGAAAHQAAAGADAGgApQgvIADAMIALAOIAYAcIAQAUIAHAJQAJAMALAKIAHAGIAQALQAMAIAPAGQAXACgBgQQAAgFgDgIIgCgEIgPgfIgJgUIgHgOQgGgQgKgMQgQgTgcgKIgigHQgHgCgFAAQgSAAAHAagAlkknIgEABIgFAAIgIACIgJABIjFAzIgDABIgEABIg2AUIAAABIgDABIhEAdIgOAHQg0AbBHAOIABAAQA1AFA1AEIAAAAQCHALCIAGIAAAAIAPAAIABAAIACAAIAPABIAAAAQBxADBxAAIGXAFIABAAIiYhqIgWgMIAWAMICYBqIgBAAIiXhqIgWgMQh/hYiHgGIgBAAIgSAAQiBAAhvAVgAylh/QAKAMATAKQgTgKgKgMQACgLAmgFQgmAFgCALIAAAAgAJViLQAHgEAFgDQgFADgHAEgAsRj0QirA4isAvQCsgvCrg4QC8hIDIgfQjIAfi8BIgAn4FsIgSAAIgOAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAIAAgCIADABIAAh1QgDhfhDhDQgVgVgWgOQAXAOAVAVQBEBEACBeIAABWIAAAgIABAAIANAAIATAAQCsADNcgQIAAgBIABAAIBDAAIAAAAIg+ABQAAAAAAABQgBAAAAABQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAAAABQgBAAAAAAQgBAAAAAAQrqAOjkAAIg7gBgAIRFaIAAgBIAAABIgBAAIABAAgAO8FXIASgBIABABIgTAAgApGFVIAAAAIAGAAIABAAgA0GEoQgRgMgKgWQgLgbgxgoIAAAAQAxAoAMAbQAJAWASAMIAJAEIgKgEgAn4EdIgBAAIABgFIABgYIgBgYQgIhhhHhIIgUgSIAVASQBHBIAHBhIABAYIgBAYIAAAFgASiA5gASiA5QgXg1gpghIgOgKIAOAKQAqAhAWA1gA0xgHIAAAAgARUgnIAAAAgAz1gpQgGgNA5gQQAYgGAEgLIABAAQgFALgXAGQg0AOAAAMIABADgAx+hXIgBAAIALgKIABAAIgLAKgAx/hXgAylhXgAxzhhgAIFiVIgHgDIAHADgABulUIgQgGIgDgBIADABIARAGIgBAAIAAABIgYAVIgBABQAIgPARgIg");
	this.shape_2.setTransform(59.0332,-17.0964);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#C58C1B").s().p("AsQATQgFgFAAgGQAAgGAFgDQAEgFAGAAQAGAAAEAFQAFADAAAGQAAAGgFAFQgEAEgGAAQgGAAgEgEgAL9ADQgFgEAAgGQAAgGAFgEQAEgFAGAAQAGAAAEAFQAFAEAAAGQAAAGgFAEQgEAEgGAAQgGAAgEgEg");
	this.shape_3.setTransform(59.025,6.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3E3835").s().p("AswClIAShgIAQgJIAIABQAMAAALgFIgXByQgWAAgUgFgArpBPIA5BCQghAVgoADgAt5B6IgEgEIBSgrIgPBXQgjgMgcgcgALdCVIAShgIAQgJIAIABQAMAAALgFIgXByQgWAAgUgFgAMkA/IA5BCQghAVgoADgAKUBqIgEgEIBSgrIgPBXQgjgMgcgcgArnBCIAEgSIACgDQAKgJAEgNIBMBWIgNANQgKAKgKAIgAMmAyIAEgSIACgDQAKgJAEgNIBMBWIgNANQgKAKgKAIgAuaBKIBXgvIAOAFQAEAHAGAGQAGAGAGAEIhkA4QgPgSgIgTgAq8AgIBXgDQgFAngWAfgAJzA6IBXgvIAOAFQAEAHAGAGQAGAGAGAEIhkA4QgPgSgIgTgANRAQIBXgDQgFAngWAfgAuoAIIABgTIBXAhIhPAoQgJgZAAgdgAJlgHIABgUIBXAhIhPAoQgJgZAAgcgArRAIQgBgRgKgNIB1AAQADAPAAAPIAAALIhhADgAulgVQAEgZAMgWIBaApIAFAPQgFAKAAAKIABAKgAM8gHQgBgSgKgNIB1AAQADAPAAAQIAAAKIhhADgAJoglQAEgZAMgWIBaApIAFAPQgFAKAAALIABAJgAtOiIQASgJAVgFIAgBqQgVABgPAPIgDADgArKgiIA3hHQAfAfAKAogArngiIgBAAQgKgHgLgCIgDgIIBAhWQATAJARAPIg8BPgAuRhLQAKgQAOgOQAOgOAPgJIAdBYgAK/iYQASgJAVgFIAgBqQgVABgPAPIgDADgANDgyIA3hHQAfAfAKAogAMmgyIgBAAQgKgHgLgCIgDgIIBAhWQATAJARAPIg8BPgAJ8hbQAKgQAOgOQAOgOAPgJIAdBYgAsbiXQAKgCALAAQAgAAAcALIg5BOgALyinQAKgCALAAQAgAAAcALIg5BOg");
	this.shape_4.setTransform(59.025,6.025);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhfASIAAAAgAhfASQA/gOAlgVIAAAAIBbACIgLAHIgFACIivAYQA/gOAlgVQglAVg/AOg");
	this.shape_5.setTransform(110.225,-30.225);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#EAF5F8").s().p("Av5DJIgBgBIgBgBIgLgMIgGgIIgEgFIAAAAQgMgTgIgTIAAgCIgBgCIAAgBIgBgBIgDgLIgBgIIgCgIIgBgKIgBgUQAAhKA1g2QA1g1BMAAQBLAAA1A1QA1A2AABKIAAAEIAAACIAAAGIgBACIgXBOIgFAIIgCACIAAAAIAAAAIgLAOIgIAJIgDADQg1A1hLABQhMgBg1g1gAuRCFIgRBhQAUAEAWABIAWhyQgKAEgMAAIgIAAgAtsDqQApgDAhgVIg5hCgAvwC3IAFAEQAcAcAjAMIAPhXgAtTBuIgDADIgDASIA+BJQALgHAKgKIAMgNIhMhWQgEANgJAJgAwNCLQAJATAOASIBlg4QgHgEgGgGQgGgGgEgIIgNgEgAsuBhIA7BDQAWgfAFgngAwaBJQAAAcAJAaIBOgpIhWghIgBAUgAuNA1QgIAIAAAMQAAAMAIAJQAJAHAMABQALgBAJgHQAIgJAAgMQAAgMgIgIQgJgJgLAAQgMAAgJAJgAtEBJIANAOIBggDIAAgLQAAgRgDgPIh0AAQAKAOAAASgAwYArIBsAoIgBgKQAAgMAEgKIgEgOIhagoQgNAVgEAZgAvBhIIAhBvIACgEQAPgOAVgBIgfhpQgVAFgTAIgAs9AeIBhAAQgLgngfgfgAtyANIACAIQAMABAJAIIABAAIAQAAIA8hOQgRgPgUgKgAvrgoQgOAOgKAQIBRAhIgchXQgPAKgOAOgAuOhWIAZBWIA4hNQgbgLggAAQgLAAgLACgAIUC5IgGgGIgBgBQgugyAAhHQAAhLA1g0QA1g1BMAAQBLAAA1A1QA1A0AABLQAABFgtAyIgBABIgHAIQg1A2hLgBQhMABg1g2gAJ8B2IgRBfQAUAGAWAAIAWhzQgKAFgMABIgIgBgAKhDaQApgDAhgVIg5hCgAIdCmIAFAFQAcAcAjAMIAPhXgAK6BeIgDACIgDATIA+BJQALgHAKgKIAMgNIhMhWQgEANgJAJgAIAB7QAJATAOARIBlg4QgHgDgGgGQgGgGgEgIIgNgEgALfBRIA7BDQAWgfAFgngAHzA5QAAAcAJAaIBOgpIhWghIgBAUgAKAAlQgIAIAAAMQAAAMAIAIQAJAJAMgBQALABAJgJQAIgIAAgMQAAgMgIgIQgJgJgLABQgMgBgJAJgALJA5IANAOIBggEIAAgKQAAgRgDgPIh0AAQAKAOAAASgAH1AbIBsAoIgBgKQAAgMAEgKIgEgOIhagoQgNAVgEAZgAJMhXIAhBtIACgCQAPgPAVgBIgfhpQgVAEgTAKgALQAOIBhAAQgLgngfgfgAKbgDIACAIQAMABAJAHIABABIAQAAIA8hOQgRgPgUgJgAIig5QgOAPgKAQIBRAhIgchWQgPAJgOANgAJ/hnIAZBYIA4hOQgbgLggAAQgLAAgLABgAN3hfIgkAAIAAAAIgQgRIgNgMIB3AAIgZATQgFAEgHACIgRAEgANThfIgBAAIgPgRIgNgMIAAAAIANAMIAQARIAAAAgANtjiQgHgNgFgPQBIAIA4ApIAOAKQAqAiAWA0gAM2h8gANhj+IAAAAQAFAPAHANQgHgNgFgPgANhj+IAAAAg");
	this.shape_6.setTransform(70.475,-0.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#171717").s().p("APsDAIgagZIgBAAIgSAAQAIgNAHgNQAUgqAAgzQAAhZg/g/Qg/hAhaAAQhaAAg/BAQg/A/AABZQAAA1AWArQAGANAJAMIhDABIgBgSIAAgjIgCAAIAAgBIAAgXIAAgBQADhSAQgkIADgHQARgyAognQANgOAPgKIABgBQA9guBRAAQARAAARACQgQgBgQAAQhRAAg+AuQgPALgNANQgrArgRA1QgQAlgDBSIgCAAIACAAIAAAYIAAgYQADhSAQglQARg1ArgrQANgNAPgLQA+guBRAAQAQAAAQABIAdAGIAzATQAXANAWATIANAMIAPARIABAAQAjArANA0QADAKABALQAFAhAAAhQgBA6gRA7gAoaC2IgigQIgBgBIgGAAIAEgIQAUgqAAgzQAAhZg/g/Qg/hAhaAAQhaAAg/BAQg/A/AABZQAAA1AWArIACAEIgDAAIg0ARIgDgqIADAqIgBAAIgBAAIgDgqIACAAIAAgLQAAhQAbhDQASgqAigiQBGhHBjAAQARAAARACIAFABIAlAJIAxAXQAWAPAVAUQBDBEADBdIAAB2gAITCqIgBAAIgBgSIACAAIABASgAIRCYIAAgBIAAgiIACAAIAAAjgAIRCYgAv/CLIAAAAQgChXAdhIQASgpAigjQBGhGBjAAQASAAASACQgRgCgRAAQhjAAhGBHQgiAigSAqQgbBDAABQIAAALgAv/CLgAIRB1gAITBdgArjikIAAAAg");
	this.shape_7.setTransform(58.7184,0.475);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#B82332").s().p("AhgAmIgOgCQgPgGAAgTIABgHIAlgpIglApIgBABIABgBIgBAHQAAATAPAGQgSgHADgYIAAgBIAlgpIABAAIAQAGIAHACQA7ATCDASIgiAVIgOAFIgdAEg");
	this.shape_8.setTransform(-61.4214,-18.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("rgba(0,0,0,0.498)").s().p("AFwDYIAAhWQgChehEhDQg6g6hOgKQBOAKA6A6QBEBDACBeIAABWIgBAAIAAhWQgChehDhDQgVgVgYgOIgxgXIglgJIgFgBQgRgDgSAAQhkAAhFBHQgiAhgSAqQgdBIACBXIAAABIgPAAQgFgcAAgfQAAg6AVgyQATgtAngnQAdgcAfgSIAPgIIgPAIQgfASgdAcQgnAngTAtQgVAyAAA6QAAAfAFAcIAAAAQgGgcAAgfQAAg6AVgyQAUgtAmgnQAdgcAggSIAAAAIAAAAIAPgIQA4gYA8gBIABAAQBqAJBBA0IAUASQBHBHAIBhIABAYIgBAYIAAAFQgCAWgGAUgAgChdgAlyiaIgRgHIAUgVQgJgHgLgLQALALAJAHIgUAVIAAABIAAgBIATgVQgJgHgKgLIgKgLIgDgEIAAAAIAEAEIAJALIgJgLIgEgEIClAHIgLAKIgmAAIAAAAIhngCIBnACQgFALgXAGQg6AQAGANgAmDigIAAgBIARAHIgRgGgAmDihIAAAAg");
	this.shape_9.setTransform(-31.5,-5.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(0,0,0,0.298)").s().p("AtfC6QAFgVACgWQgCAWgFAVIgBAAQAGgVACgWIAAAAIQGAHIABAjIAAABgAKfBvQAAghgEghQgCgLgDgLQADALACALQAEAhAAAhIAAAAQAAghgFghQgBgLgDgLIAAAAIDLgKIAAAaIAAAWIAAAFIjCAtgABoh9QAAgZgHgVQAHAVAAAZIgBAAQitgwp0A7IAAAAIgOgjQgGgRACgSIAAAAIAAAHQAAAOAFAOIANAjIgNgjQgFgOAAgOIAAgHIMtANQCjAaAWAgIgBABQgOAKgOANQgnAogSAxQAKhnhmgWgArMi4g");
	this.shape_10.setTransform(94.175,-2.9);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#262528").s().p("AnmDYIgTAAIgNAAIAAggIAAAgIgBAAIAAggIABAAIAYAAIAAAAIQOAAIABASIABAAIAAABQrnAOjmAAIg7gBgA0RCmIgRgGQgdgygMg6QAMA6AdAyIARAGIgSgGQgdgygMg6IABAAQAxAoALAbQAKAWARAMIAKAEIAKABIABAAIDgAOIAAAAIAPAAIADAqIABgBIAAABIgGAAIgNAAQiuAAhkgwgAw3CTIhMAAQgkgGgTgWICFAAIADgDIAGAHQANAUgSADIgGABgAyDCTQglgGgSgWIAAAAQATAWAkAGgAy6B3gATxBtQgOgCgHgKIBaAAQgIAJgNADgAzGBnIgQgUIAQAUIgBAAIgQgUIABAAICGAAIASAUgATVBTQgDgIAAgLIAAgEIBwAAIgEAXgAzfBHIgJgLIgHgEIgHgEIgPgDIgBAAIgBAAIgeAAQgNgDAAgWIAAgDIAAADQAAAWANADIAAAAQgPgDABgZIABAAIADABQAkAHBlAIIABAAIA4AQIAKAIIAFAFIACADIgCACgAzgBHIgJgLIgGgEIAHAEIAJALgATSAmIAAgaIB3AAIgEAagATSgFIAAgZIBnAAQAQAAAEAQIgCAJgAm7g1QgPgGgMgIIAxAAQABAPgSAAIgFgBgAnthUQgLgKgJgMIgHgJIBPAAIAPAfgAoYiHIgYgdIBfAAIAIAOIAHAPIgBAAgAo7iyIgDgMQgJghAgAJIAiAHQAcAKAQATg");
	this.shape_11.setTransform(57.225,-2.788);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AvCE4QgYgYgPgcIgBAAIgBgFQgXgrAAg1QAAhaBAg/QA/g/BaABQBagBA+A/QBAA/AABaQAAAzgVAqIgDAJIAAAAQgPAbgZAYQg+A/haAAQhaAAg/g/gAuqAeQg1A2AABLIABAUIACAKIABAIIACAIIACALIABABIAAABIABACIAAACQAIATANATIAAAAIADAFIAHAIIAKAMIABABIABABQA1A1BMABQBLgBA1g1IADgDIAIgJIALgOIAAAAIAAAAIACgCIAFgIIAYhOIAAgCIAAgGIAAgCIAAgEQAAhLg1g2Qg1g0hLAAQhMAAg1A0gAJLEoQgPgPgLgQIAAgBQgJgLgHgNQgWgsABg1QAAhaA/g+QA/g/BaAAQBaAAA/A/QA/A+AABaQAAAzgVAqQgGANgIANIAAABQgMARgQAQQg/A/haAAQhaAAg/g/gAJjAPQg1A0AABMQAABHAvAyIAAABIAGAGQA2A2BLgBQBLABA1g2IAIgIIAAgBQAtgyAAhFQAAhMg1g0Qg1g0hLAAQhLAAg2A0gAs+C0QgIgJAAgMQAAgMAIgIQAJgJAMAAQAMAAAIAJQAJAIAAAMQAAAMgJAJQgIAHgMABQgMgBgJgHgAs0CUQgEAFAAAGQAAAGAEAFQAFADAGAAQAGAAAEgDQAEgFAAgGQAAgGgEgFQgEgEgGAAQgGAAgFAEgAzvC1IgMgQIAMAQIgBAAIgMgQIABAAICIAAIALAOIgCACgALPCjQgIgIAAgMQAAgMAIgIQAJgJAMABQAMgBAIAJQAJAIAAAMQAAAMgJAIQgIAJgMgBQgMABgJgJgALaCFQgFAEAAAGQAAAGAFAEQAEAEAGAAQAGAAAEgEQAFgEgBgGQABgGgFgEQgEgFgGAAQgGAAgEAFgASnCgIgBgBQgEgFgDgJIBqAAQgDAJgFAGgA0LCRIgJgLIAJALIgBAAIgJgLIABAAICAAAIADgCIAMANgASdB7IAAgXIByAAIgDAXgASdBKIAAgRIB5AAIgCARgAoMgEIgQgLIgGgGIBDAAIABAEQAEAHAAAGgAo9g1IgQgTIBUAAIABAAIAKATgAoGhlIhfAAIgLgOIBiAAQAKAMAGAPgAlZjBIgCAAIgBAAIgDgFIAAgBIhCisIAAAAIAJgCIAIgBIBGC1IgPAAgArljcQgpgHAAgNQAAgJAWgLIANgHIBEgdIADgBQhPA8B5AbQg2gEg1gGgArljcQhHgNA0gbIANgHIgNAHQgWALAAAJQAAANApAHgAmhlzIAJgCIgJACgAmhlzg");
	this.shape_12.setTransform(62.55,-9.05);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#39618E").s().p("AAIBxQhwAAhxgDIAAAAIhGi1IAAAAIAFAAIAEgBQB3gWCLABIABAAQCHAGB/BXIAWAMICXBqgAHKBvQiBhgimhfIAAAAIABAAQCmBfCBBggACkhQIgBAAIAAgNIAAgBIABgBIAAABIgBABIABgBIAAgBIAYgVIAAgBIABAAIgBABIABgBQAuAPAsAQQB+AwBwA/QAkAWAjAXIAHADQgmAXg/AOIgjABQiBhgimhfgAj6BtIAAAAQiIgGiHgLIAAAAQh5gaBQg9IAAgBIA2gTIAFgBIgEABIg2ATIgBABIABgBIA2gTIAEgBIACgBIDFgzIBDCrIAAABIACAFgAkfhHIAFAAIgFAAgAkfhHg");
	this.shape_13.setTransform(51.2199,-39.375);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("rgba(255,255,255,0.498)").s().p("Aj9gIIAAAAIAHgBIgHABIAHgBQBigUBrgCIAAAAIAJAAQCDgLCEAhIAEABIADABIAQAGQgRAHgHAPQgGAHAGAHQiVhRlOAmgAj2gJIAAAAg");
	this.shape_14.setTransform(44.6,-50.9625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.lf(["#FFDE17","#DAC126","#FFFF00","#E3C822"],[0,0.482,0.773,1],-138,0,138.1,0).s().p("AQjF5Ig2gCQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAIABgDIACACQARg6ABg7QAAghgFggIgEgWIAAgBQgKgmgVghIgRgXIgBgBIgPgRIgMgLIgBgBQgWgSgXgNIgzgTIgdgFQgRgCgRAAQhRAAg9AtIgBAAQgPALgNANQgoAogRAxIgDAHQgQAmgDBSIAAAAIAAAYIAAAAIAAAjIAAAAIwOAAQAGgUACgWIAAgFIABgYIgBgYQgHhhhHhIIgVgSIAQAOIAEAEQBHBIAIBhIABAYIgBAYIgBAFQgCAWgFAUIgYAAIAAhWQgDhehDhEQgsgsg2gQQgTgGgTgCQgSgDgSAAQgZAAgWAFQgjAGgeARQgfAQgaAbQgiAigSAqQgdBIACBXIAAABIgPAAQgDgSgCgSIgBgXQAAg6AWgyQATguAngnIAEgDQAagaAegRIAFgCIAKgGIgPAIQggASgdAcQgmAngUAuQgVAyAAA6IABAXQABASAEASIjggOIgBAAIgKgBIgJgEQgSgMgJgWQgMgbgxgoIAAAAIgBAAQAMA6AdAyIASAGIEfAwIAHAAIAAgBIA0gQIADAAIAAAAIgBAAIgxAQIAAABQAAABAAAAQgBABAAAAQAAABAAAAQAAABgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAQgBAAAAAAIgEAAIgDAAQisAAiGg2IgCgDIgBAAQgdgygMg7IAAgBQgBgNAKgOIAAgHQgGgOAHgMQgLgVAAgcQgBgkAaglIAAgBIBKhTQgHgGgIgJIgKgKIAAgBIgEgEQgNgTAKgTQAGgUAdAAIABAAIB6ALIADABIADgBIAUACQCrgvCrg4QC7hIDIgfIABAAIAHgBQBlgQBpgGQCggJB1AgIAEABIAAAAIARAHQDEBLDSBzIBaADQEDALBxAwQBNAMA1AkIAOALQCQA1BbBJQAAAAAAABQABAAAAABQAAAAAAABQAAAAAAAAIADAfQAEA5gGA4IAPASIABACQAFANgGAIQgFAHgOADIgYAYIgCABQhcAVhlAIQgcAXgzAJIgBAAgAP6C7QAEAhAAAhIABAAQAAghgFghQgBgLgDgLIgBAAQADALACALgAO1A1IAQARIAAAAIABAAIgBAAIgPgRIgNgMIgBAAIANAMgAQHA8QgFAEgHADQAHgDAFgEIAZgTIAAAAgARagjIAIAGQApAhAXA1IAAAAQgWg1gqghIgNgJIAFADgAlogHIANAiIABAAIgOgiQgGgSACgSIgBAAQgBASAGASgAPgg7QgHgOgFgOIgBAAQAFAOAIAOgAmOlbIABAAIAGgBIgHABg");
	this.shape_15.setTransform(59.0332,-17.0988);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

	// Layer_3
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("rgba(0,0,0,0.498)").s().p("Au7BGQmMgdAAgpQAAgoGMgdQGMgcIvgBQIwABGLAcQGNAdgBAoQABApmNAdQmLAcowAAQovAAmMgcg");
	this.shape_16.setTransform(59.1,19.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_16).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flatcar, new cjs.Rectangle(-79.5,-55.5,277.1,84.9), null);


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



(lib.dasdasd3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6C6F70").s().p("AAOCXIgHABIgHAAIgTgBIgTEsQgYgBgXgFIAViCIhcBwIgBgBQgbgJgZgNIB6iPIAch6QgbgKgXgXIgHgIIiDBBIhfCHQgRgSgOgUIBVhtIh+AoIgRgnIEjhYQgHgQgEgSIkmBIQgFgXgDgYICHgTIiKg4QABgeAFgdICwBOIB4gKQABgpAWghIhohbIijglIgGgDQALgWAOgVIAFADICIAlIhYhoIAEgDQAOgOAOgMIC/DqQANgMAOgJIixj1QATgNAVgLIBFB2IAAiUQAcgIAdgGIgFC9IA4BuQARgFATAAQASAAAQAEIBAiDIgHimQAZAFAXAGIAACNIBMhsQASAJASAMIixD2QAPAIANAMIC+jrQAQANAPAQIAEAEIhfBgICQgnQARAZAOAaIi7AtIhaBRQAVAfAEAoICNAbICggwIABAjIAAAMIiIAkIB/AuIgKAqIkdhsQgDARgHAQIEUB7QgJAWgMAVIh7hGIBKCBIAFAEQgPAQgQAQIgPAHIhcipIhgg+IgKALQgZAYgfAMIAYCPIBmCEQgWALgYAGIhRhxIACCBQgWADgVAAgAgtgxQgTATAAAbQAAAaATATQATAUAaAAQAbAAATgUQATgTAAgaQAAgbgTgTQgTgTgbAAQgaAAgTATg");
	this.shape.setTransform(59.425,59.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AABHJQgTAAgUgCQgYgCgXgEQgkgGgjgMIgBgBQgbgKgZgNQg9ggg0g0IgUgVQgRgSgOgUQgYgigRgjIgQgoQgJgYgGgZQgEgXgEgYQgDgdAAgeIABgQQABgeAEgdQALhJAihAIABgBQALgWAOgUIABAAQAXghAdgfIAEgDQAOgOAPgMQATgRAVgPQATgNAWgLQAhgSAjgMQAcgJAegFIABAAQApgIAtAAQAuAAAtAJQAYAEAXAHQAoAMAkAUQASAKASAMQAVAOAVARQAPANAPAQIAEAEQAbAbAWAeQARAZAOAaQArBQAGBfIABAjIAAANQgBAqgIAoIgKAqQgIAYgLAYQgJAWgMAVQgTAggZAeQgOARgRAQIgLALIAAAAQg8A4hHAfQgXAKgYAHQgnALgoAFQgVACgVABIgMAAg");
	this.shape_1.setTransform(59.4,59.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AmjGkQg8g8gnhEQhLiDAAihQAAj1CuiuQCuiuD1AAQD2AACuCuQCuCuAAD1QAAC+hnCTQgfAsgoAnQiuCuj2AAQj1AAiuiug");
	this.shape_2.setTransform(59.425,59.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dasdasd3, new cjs.Rectangle(0,0,118.9,118.8), null);


(lib.dasdasd2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#0050D9").s().p("AghAhQgNgNAAgUQAAgSANgOQAPgOASAAQAUAAANAOQAOAOAAASQAAAUgOANQgNAOgUAAQgSAAgPgOg");
	this.shape.setTransform(63.2,63.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Am9G+QgtgsghgxQgUgdgQgeQhHiEAAiiQAAkDC4i5IABgBQAZgZAbgWQAbgWAcgSQA4glA+gXIAkgMQArgNAvgGIAvgFQAXgCAYAAQAhAAAfAEQDcATChChIABABIADADQAYAZAWAbQCICnAADfQAAC6hdCTQgQAYgSAYQgbAhgfAgQi5C5kFAAQkEAAi5i5gAlylyQiZCaAADYQAADZCZCaQCaCaDYAAQDZAACaiaQCaiaAAjZQAAjYiaiaQiaiZjZAAQjYAAiaCZg");
	this.shape_1.setTransform(63.075,63.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BFD3E5").s().p("AlzFzQiZiaAAjZQAAjZCZiZQCaiZDZgBQDZABCaCZQCZCZABDZQgBDZiZCaQiaCZjZABQjZgBiaiZgAkTF0QB3BbCcgBQBRABBIgZIh7kaQgPACgPAAQgsAAgjgUgAA5CTICFEUQAbgMAagRIikkBQgKAHgMADgACeAIQgDA8gsAsIgGAGICnEAQAcgVAbgaQCHiHAAjAIAAgRgAlYE1IARASQAPAPARANIDCjqIgLgJIgEgFgAnOAAQAACiBhB6IDmjJQgXglAAguQAAgQADgPIkfhtQgUBCAABKgAAgBEQgIAIAAAMQAAAMAIAIQAIAIAMAAQAMAAAIgIQAHgIAAgMQAAgMgHgIQgIgIgMAAQgMAAgIAIgAhZA3QgIAJAAALQAAAMAIAHQAIAJALAAQAMAAAIgJQAIgHAAgMQAAgLgIgJQgIgIgMAAQgLAAgIAIgABRgoQgIAJAAALQAAAMAIAHQAHAIAMAAQAMAAAIgIQAIgHAAgMQAAgLgIgJQgIgIgMAAQgMAAgHAIgAhuhEQgIAJAAALQAAAMAIAHQAIAJAMAAQALAAAJgJQAIgHAAgMQAAgLgIgJQgJgIgLAAQgMAAgIAIgACYgsIAEATIEvgfQgDgcgGgcgAmtivIEdBuIAIgPIkOiOQgNAXgKAYgABDiPQAYALAUAVQARARALATIErhLQghhhhOhQQhhhgh+gcgAgGh8QgJAJABALQgBAMAJAHQAHAJALgBQAMABAIgJQAIgHAAgMQAAgLgIgJQgIgIgMAAQgLAAgHAIgAlHlHQglAlgaApIEVCLIABgBQAjgjAtgJIgKkxQilANh4B4gAAEieQAOABAMACIAlkuQgagEgcgBg");
	this.shape_2.setTransform(63.1,63.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer_2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Am9G+QgtgsghgxQgUgdgQgeQhHiEAAiiQAAkDC4i5IABgBQAZgZAbgWQAbgWAcgSQA4glA+gXIAkgMQArgNAvgGIAvgFQAXgCAYAAQAhAAAfAEQDcATChChIABABIADADQAYAZAWAbQCICnAADfQAAC6hdCTQgQAYgSAYQgbAhgfAgQi5C5kFAAQkEAAi5i5g");
	this.shape_3.setTransform(63.075,63.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dasdasd2, new cjs.Rectangle(0,0,126.2,126.2), null);


(lib.dasdasd1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#6C6F70").s().p("AAOCXIgHABIgHAAIgTgBIgTEsQgYgBgXgFIAViCIhcBwIgBgBQgbgJgZgNIB6iPIAch6QgbgKgXgXIgHgIIiDBBIhfCHQgRgSgOgUIBVhtIh+AoIgRgnIEjhYQgHgQgEgSIkmBIQgFgXgDgYICHgTIiKg4QABgeAFgdICwBOIB4gKQABgpAWghIhohbIijglIgGgDQALgWAOgVIAFADICIAlIhYhoIAEgDQAOgOAOgMIC/DqQANgMAOgJIixj1QATgNAVgLIBFB2IAAiUQAcgIAdgGIgFC9IA4BuQARgFATAAQASAAAQAEIBAiDIgHimQAZAFAXAGIAACNIBMhsQASAJASAMIixD2QAPAIANAMIC+jrQAQANAPAQIAEAEIhfBgICQgnQARAZAOAaIi7AtIhaBRQAVAfAEAoICNAbICggwIABAjIAAAMIiIAkIB/AuIgKAqIkdhsQgDARgHAQIEUB7QgJAWgMAVIh7hGIBKCBIAFAEQgPAQgQAQIgPAHIhcipIhgg+IgKALQgZAYgfAMIAYCPIBmCEQgWALgYAGIhRhxIACCBQgWADgVAAgAgtgxQgTATAAAbQAAAaATATQATAUAaAAQAbAAATgUQATgTAAgaQAAgbgTgTQgTgTgbAAQgaAAgTATg");
	this.shape.setTransform(59.4291,59.8631,1.1574,1.1574);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AABHJQgTAAgUgCQgYgCgXgEQgkgGgjgMIgBgBQgbgKgZgNQg9ggg0g0IgUgVQgRgSgOgUQgYgigRgjIgQgoQgJgYgGgZQgEgXgEgYQgDgdAAgeIABgQQABgeAEgdQALhJAihAIABgBQALgWAOgUIABAAQAXghAdgfIAEgDQAOgOAPgMQATgRAVgPQATgNAWgLQAhgSAjgMQAcgJAegFIABAAQApgIAtAAQAuAAAtAJQAYAEAXAHQAoAMAkAUQASAKASAMQAVAOAVARQAPANAPAQIAEAEQAbAbAWAeQARAZAOAaQArBQAGBfIABAjIAAANQgBAqgIAoIgKAqQgIAYgLAYQgJAWgMAVQgTAggZAeQgOARgRAQIgLALIAAAAQg8A4hHAfQgXAKgYAHQgnALgoAFQgVACgVABIgMAAg");
	this.shape_1.setTransform(59.4001,59.4291,1.1574,1.1574);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AmjGkQg8g8gnhEQhLiDAAihQAAj1CuiuQCuiuD1AAQD2AACuCuQCuCuAAD1QAAC+hnCTQgfAsgoAnQiuCuj2AAQj1AAiuiug");
	this.shape_2.setTransform(59.4291,59.4001,1.1574,1.1574);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dasdasd1, new cjs.Rectangle(-9.3,-9.3,137.5,137.5), null);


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



(lib.color_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AYDGEIjOgBQgKABgGgFIo3ADI3XgDIpSgbQgKANghgEQhDgHghgjQgMgNgKgNQglAGgWgcIAAgBIgeg6IAAAAQgNgkATgVQgGgZAJgWIAAgBQARghALghQANgnAGglQAPh3CDgoIABAAQGRhsHWhFQFhglFWAeIADAAIABAAIABAAIBKAHIAAAAQBBAMA8AUIABABQCQAuB5BYIANAIIABAAQAPAGAZADIDbAAQEFgDCPBmIAFADIATAPQAwAoAcAlQA0AhAlAlQAMAMAMANQAaAgAQAjQAPAgAFAiIAAABQADA2gDAvIAAABQgCANgGAJQgOAYgkAAIgBAAg");
	this.shape.setTransform(159.9364,38.8039);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_8, new cjs.Rectangle(0,0,319.9,77.6), null);


(lib.color_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0066FF").s().p("Aq4F+IolhHQhYgNgqgcQgpAEgQgoIgBgCIgGhLIgVgZIABAAQgSgVAWgYQgRgoAGhAQACgNAEgMIAAgBQALgpAmgnIgQg5IAAgCIABgDIACgBQBogYBbAAIACAAQIhiUEYgVQDXgODKBHIFEBxIAAAAQBhAuB0AFQE0AHEPBBIAQAEIAAAAQCHAeB0A2IAZAMQAfAQAKAXQAHARgFAWIAAgBQgIAngGArIAAABQgFAqAFAxQAGAtgkAYQgIAFgJADIAAABQhTAXhwAOIoIgOQgQANghADg");
	this.shape.setTransform(146.862,38.227);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_7, new cjs.Rectangle(0,0,293.7,76.5), null);


(lib.color_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4056FF").s().p("ASyGOIokgXI1+AFQlFgLk6gbIgCAAQgigVACgVQgOgFgLgGIgBAAQgPgNgHgQIAAABQgGgMgBgOIAAAAQgWhhARheQAKg3AZg3QAOg1AmgwIABgBIAAAAIAAgBIgMgVIAAgBQgGgPAEgHQAEgJAPAAIACABQBjAlD0guIFPhMQDBgpDPgeIAAAAIAIgCQBOgLBPgKIABAAQEAgMDiBfQDHBYC4BhQBsgOCAAOIAAAAIAHACIAAAAIAoAJQB/AdB2ArQAlANAlAPQA+AZAmAoQAiAjAPAtIAEAQQATBVgDBVQAHAOgGAHQgFAIgPABQg4AkhKAWIgBAAQgkAEgjAAQgiAAghgEgA0cipIABAAIAAAAIgEgDQAAAAAAABQAAAAABABQAAAAABAAQAAABABAAg");
	this.shape.setTransform(149.3362,40.2199);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_6, new cjs.Rectangle(0,0,298.7,80.4), null);


(lib.color_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF48DE").s().p("Az2EEIgBgBQihhFhikOIAAgBQgJgYARgHQAOgIAjAHQBLAMBSgUIgBAAQDGhLDhAMQC+hFDfgkIAsgHQDdggD7gBQAbAAAZAEQAxAGAvAQIAAAAQC4BKCwBXIAlABQDGAIDHATQB4AOCHAxQBvApB5BBIArAYIAAAAQAkATgNAbIAAAAQgCAFgFAGIhKB2IgBAAQghAuhGgEIjeAAIoeASIz+AQg");
	this.shape.setTransform(153.404,33);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_5, new cjs.Rectangle(0,0,306.8,66), null);


(lib.color_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D310B5").s().p("AQ9FnIgDgBIgKgIIgCgCIAAgCIm7AFQgDAEgHABIAAAAIgNAAQlCgOkygFIAAAAQlPgFk+AGIgDgBQAAAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQgBAAAAgBQAAAAABgBQAAAAAAAAIAFgOImwAVIAAABQAAAAAAABQAAAAAAABQgBAAAAABQAAAAgBAAIgDABQh2gDhDgSIAAAAIgVgDIAAAAQgQgDgHgOIAAgBIgIgbQgIgXgSgFIAAAAIgRgFIgDgBIgBgDQAAAAAAAAQAAgBAAAAQAAAAAAgBQAAAAAAAAIAMgeQAAAAAAAAQAAgBAAAAQABAAAAAAQAAAAAAgBIACgBIAJgCQgNgigVgdQgbgCgIgKIgBgDIgBgSIAAgCIAUhDQgKgFgIABIgDAAIgCgCIgBgDIAAgnIAAgBIAAgBQAAAAABgBQAAAAAAAAQAAgBABAAQAAgBAAAAIADgBIABAAIAKABQAUgGAZgDIgMgrQgBgHAJAAQAIADgFgLIgFgSQAagYAsABIABgDQAAAAABAAQAAgBAAAAQABAAAAAAQAAgBABAAQBugaCEgVIACgBQBqgQBmAAIBegXIACAAIFIhQQBqgcBpgPQCNgVCIADQCuABCaBLIFkCyIAOABQBPADBbAPQBdASBhAcIABAAIAlALQCWAvCJBdQAdAWgMAhIAAAAIgBAEIgEALIAAAAIgFAOIAAAAIgOAqIAAABIgIAQQABAOgFANQgFAMgBALIAAABIAAADQAMAMgKAMQgLALgPADIgBAAIiZAMgALOhnIAKAEIAFABIAAgBQAAAAAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAQAAAAAAgBQgBAAAAAAQgBAAAAAAQgBgBAAAAIgKABg");
	this.shape.setTransform(144.8528,35.9563);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_4, new cjs.Rectangle(0,0,289.7,71.9), null);


(lib.color_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AQaGLQAAgBgBAAQAAAAAAgBQAAAAgBgBQAAAAAAgBIABgCIgngSIm0geIgpAZIABADIgCADQgBABAAAAQAAAAgBAAQAAAAgBAAQAAAAgBAAIhQgIQlhgklhAOQiPAGiOANQiDAVhOgRIgDgCQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIAAgBIhAgZImegHIgoAVIAAAAIAAAEIgDADIgEgBIh0g1IgCgBIgBgCQgchYgDhXIgKgRIgBgDIAAh5IAAgCIACgCQAtgjACg/IAAgBQgBgWAUgJQAlgxAygCIBzAAQABgJALgKQABgBAAAAQAAAAABAAQAAgBABAAQAAAAABAAICMAAIJBiFIAAAAIAlgJQFihADyBOQAgAKAdAMQDCBQCqBSQCFgXE0B0QCNA1CyBSIABABIAPAJQAmAYAIAWQAJAYgZAUIAAABIgEAEIgUAWQgIAIABAHQABAHALAGQAOAHAEAIQAFAKgJAIIAAABQgDACAAADQAAACACACIABABQAVAQgKAQQgBALgVAUIAAgBQgPAPgbAUIgCABQgUAGABALIgBADIgBACIgDABIkfAQIgEgBg");
	this.shape.setTransform(144.3209,39.5777);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_3, new cjs.Rectangle(0,0,288.7,79.2), null);


(lib.color_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#00CCCC").s().p("AQQF+QAAgBAAAAQgBgBAAAAQAAgBAAAAQAAAAAAgBIAAgBIglgKImvgJQAAABAAAAQAAAAAAABQAAAAgBABQAAAAAAABQgBAAAAAAQAAAAgBABQAAAAgBAAQAAAAgBAAI0/gdQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAAAQgBgBAAAAQAAgBAAAAQgBgBAAAAQAAAAAAgBIABgBIgvgMImUgOIgvgKIAAABIgCADIgEAAQhWgWg1g2QgKgKgIgMQgog+gHhJIAAhIQABgWAcgSQgBgKABgKIADgTIAFgPIACgIIABgCIA3g/IgTgEIgDgCIgBgEIACgDIAMgLIgPgYIAAgBQgGgYAPgJQANgIAfAFIAAABIBoAjIADACQAAAAAAAAQAAABAAAAQAAABAAAAQAAABAAAAIgBAGIAFAAIAagDQB8gJB2gBIDUgwIAAAAQCDgnCYgaQDLgoCrgCIABAAQDLgCCfAyIABAAQEkB3CgBRIABgBIACgBIACABIAoALIA0AAIABAAQC9AYC8BMQBRAgBRAqQAUAKAUAMIAAAAQAdAPAdASIAAAAQAsAfAAAxQABATgIAPQgEAIgHAHIABABIAEAMIAAgBQADALACANIACAJIAAABQACAPgBASQALACADAFQAGAHgGALIgCABIgCABQjTAqjkABQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBAAgAh1lxIABgDIgBAAg");
	this.shape.setTransform(149.019,38.2941);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_2, new cjs.Rectangle(0,0,298.1,76.6), null);


(lib.color_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5E9CFF").s().p("ArcFqQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBAAAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAIABgCImpgYIgkAEIAAACQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAQAAAAgBAAQAAABgBAAQAAAAgBAAIhYAAIgBAAQg4gOgfgsQgQgYgJghIAAAAIgLhKIAAgBIAAgBQABgVAUgFIAGgfIABAAIAEgRIAAAAIAEgRIAAAAIAFgPIAAAAIAGgTIAFgRIAGgQIgBAAIgDgBIgCgDIAAgDIABgBQAPgrAegdIgCgBQgBgBAAAAQAAAAAAgBQgBAAAAgBQAAAAAAgBIABgCQACgQAfgIQCPgjCQgQIACAAQELhWEpg7IgFgMQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBQAAAAAAgBQAAAAABAAQAAgBAAAAQAAAAABgBIADgBQC6gZCjgKQCTgLDKBBIAAAAIACAAQDCA/DzCFQEgAkD5BGQB9AhANA7IACAPIAAABIAiDQIAAABIAAABQgBAHgEAGIAAgBQgKASgfADIABAAIgsAKQgjAJguAEIi2AAIgoAAIAAAAIgDgBIgCgCIAAgCInBgCIAAACQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAIgDACQldAJlDAAQlFAAksgJg");
	this.shape.setTransform(141.475,37.064);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_1, new cjs.Rectangle(0,0,283,74.1), null);


(lib.color_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#00FF00").s().p("AQjF5Ig2gCQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBQAAAAABgBQAAAAAAgBIgZgXIm6ADQAAAAAAABQgBAAAAABQAAAAAAABQAAAAgBAAQAAABgBAAQAAAAAAABQgBAAAAAAQgBAAAAAAQteAQirgDIgSAAIgOAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAAAAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAIAAgCIghgQImJgBIgxAQIAAABQAAABAAAAQgBABAAAAQAAABAAAAQAAABgBAAQAAAAgBABQAAAAAAAAQgBAAAAAAQgBAAAAAAIgEAAIgDAAQisAAiGg2IgCgDQgegygMg7IAAgBQgBgNAKgOIAAgHQgGgOAHgMQgLgVAAgcQgBgkAaglIAAgBIBKhTQgHgGgIgJIgKgKIAAgBIgEgEQgNgTAKgTQAGgUAdAAIABAAIB6ALIADABIADgBIAUACQCrgvCrg4QC8hIDIgfQBpgRBsgGQCjgJB2AhIAAAAIARAHQDEBLDSBzIBaADQEDALBxAwQBYANA4AuQCQA1BbBJQAAAAAAABQABAAAAABQAAAAAAAAQAAABAAAAQAJBKgIBGIAPASIABACQAFANgGAIQgFAHgOADIgYAYIgCABQhcAVhlAIQgcAXgzAJIgBAAg");
	this.shape.setTransform(138.0332,37.7536);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.color_0, new cjs.Rectangle(0,0,276.1,75.5), null);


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
	this.shape.graphics.f("#FFB000").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape.setTransform(125.725,33.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0077A0").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_1.setTransform(293.375,33.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_2.setTransform(1131.8,33.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00FF00").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_3.setTransform(209.55,33.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#007600").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_4.setTransform(796.425,33.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#727200").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_5.setTransform(1047.975,33.75);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFF00").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_6.setTransform(461.075,33.75);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#0000FF").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_7.setTransform(544.925,33.75);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFD5FF").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_8.setTransform(1215.6,33.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#9513B4").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_9.setTransform(964.125,33.75);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF33CC").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_10.setTransform(377.225,33.75);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_11.setTransform(1299.425,33.75);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#9B0000").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_12.setTransform(628.75,33.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#33FFFF").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_13.setTransform(712.575,33.75);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#666666").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_14.setTransform(880.275,33.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF0000").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_15.setTransform(41.9,33.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.base, new cjs.Rectangle(0,0,1341.4,67.5), null);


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


(lib.winFlag = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.waveFlag();
	this.instance.setTransform(224.7,228.2,1,1,0,0,0,224.7,228.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-19.7187},19).to({rotation:34.6472,x:224.75,y:228.25},19).to({rotation:0,x:224.7,y:228.2},21).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.8,-87.2,418.3,391.2);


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
	this.shape_26.graphics.f().s("#000000").ss(3,1,1).p("AH9hmIAADPQAAADAAADQgFBchfAAIsxAAQhfAAgEhcQAAgCgBgBIAAjUQAChiBiAAIMxAAQBiAAACBiAn8BvIAAgD");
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

	// Layer_1
	this.instance = new lib.tarmac2();
	this.instance.setTransform(664.75,213.6,1,1,0,0,0,71.2,27.9);

	this.instance_1 = new lib.tarmac2();
	this.instance_1.setTransform(636.6,114.6,1,1,0,0,0,71.2,27.9);

	this.instance_2 = new lib.tarmac2();
	this.instance_2.setTransform(678.05,308.35,1,1,0,0,0,71.2,27.9);

	this.instance_3 = new lib.tarmac2();
	this.instance_3.setTransform(643.75,30.8,1,1,0,0,0,71.2,27.9);

	this.instance_4 = new lib.tarmac2();
	this.instance_4.setTransform(101.7,200.25,1,1,0,0,0,71.2,27.9);

	this.instance_5 = new lib.tarmac2();
	this.instance_5.setTransform(296.05,169.5,1,1,0,0,0,71.2,27.9);

	this.instance_6 = new lib.tarmac2();
	this.instance_6.setTransform(481.95,207.15,1,1,0,0,0,71.2,27.9);

	this.instance_7 = new lib.tarmac2();
	this.instance_7.setTransform(444.8,113.3,1,1,0,0,0,71.2,27.9);

	this.instance_8 = new lib.tarmac2();
	this.instance_8.setTransform(437.55,306.8,1,1,0,0,0,71.2,27.9);

	this.instance_9 = new lib.tarmac2();
	this.instance_9.setTransform(279.2,301,1,1,0,0,0,71.2,27.9);

	this.instance_10 = new lib.tarmac2();
	this.instance_10.setTransform(111.7,307,1,1,0,0,0,71.2,27.9);

	this.instance_11 = new lib.tarmac2();
	this.instance_11.setTransform(826.95,308.35,1,1,0,0,0,71.2,27.9);

	this.instance_12 = new lib.tarmac2();
	this.instance_12.setTransform(828.2,207.15,1,1,0,0,0,71.2,27.9);

	this.instance_13 = new lib.tarmac2();
	this.instance_13.setTransform(825.95,114.6,1,1,0,0,0,71.2,27.9);

	this.instance_14 = new lib.tarmac2();
	this.instance_14.setTransform(450.25,29.25,1,1,0,0,0,71.2,27.9);

	this.instance_15 = new lib.tarmac2();
	this.instance_15.setTransform(823.95,29.25,1,1,0,0,0,71.2,27.9);

	this.instance_16 = new lib.tarmac2();
	this.instance_16.setTransform(124.55,106.4,1,1,0,0,0,71.2,27.9);

	this.instance_17 = new lib.tarmac2();
	this.instance_17.setTransform(270.25,26.4,1,1,0,0,0,71.2,27.9);

	this.instance_18 = new lib.tarmac2();
	this.instance_18.setTransform(106.5,16.55,1,1,0,0,0,71.2,27.9);

	this.instance_19 = new lib.tarmac2();
	this.instance_19.setTransform(106.5,16.55,1,1,0,0,0,71.2,27.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_2
	this.instance_20 = new lib.Symbol7();
	this.instance_20.setTransform(492.9,118.4,1,1,0,0,0,492.9,188.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmacall, new cjs.Rectangle(0,-17.8,942,388.40000000000003), null);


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
	this.num = new cjs.Text("100", "15px 'Arial'");
	this.num.name = "num";
	this.num.textAlign = "center";
	this.num.lineHeight = 17;
	this.num.lineWidth = 26;
	this.num.parent = this;
	this.num.setTransform(14.8,2);

	this.instance = new lib.sticker();
	this.instance.setTransform(15.15,10.05,1,1,0,0,0,14.5,8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.num}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(0,0,30.4,20.8), null);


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
	this.num = new cjs.Text("100", "15px 'Arial'");
	this.num.name = "num";
	this.num.textAlign = "center";
	this.num.lineHeight = 17;
	this.num.lineWidth = 26;
	this.num.parent = this;
	this.num.setTransform(14.8,2);

	this.instance = new lib.sticker();
	this.instance.setTransform(15.15,10.05,1,1,0,0,0,14.5,8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.num}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol16, new cjs.Rectangle(0,0,30.4,20.8), null);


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
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("ACTDkQgZgGgQgRQgMAEgOABQgfACgXgSIgKABQgMAAgKgEQgXAIgWgFIgBAAQgMAKgQAFQgcAIgdgMQgOgGgLgJQgKABgMgCQgSAPgWACQgdAEgagSQgSgLgJgQQgSgEgQgLQgagSgHgcQgIgcANgcQANgcAagNQAMgGANgBIAAgGQAEgXAOgSQARgVAdgHIAAAAQAGgNAKgMQAWgWAdgFQAFgBAGABQAFgXAQgSQATgUAYgFQAXgFAXAIQAFgJAIgHQATgTAcgEQAdgDAYAOQAWAOAMAZIADgBQAZgGAYAIQAXAJAQAVQAPAWABAZQAAAKgCAKIADACQALgEANABQAlABAXAbQAXAbgDAhIAGABQAeAHASAXQARAWAAAfQgBAfgTAVQgSAWgfAFIgJACQgHAIgJAHQgYAQgegCQgOARgUAHQgPAGgPAAQgJAAgKgCg");
	this.shape.setTransform(707.8483,76.5061);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.498)").s().p("EgvMAHeQgZgGgQgRQgMAEgOABQgfACgXgSIgKABQgMAAgLgEQgXAIgWgFIgBAAQgMAKgQAFQgcAIgdgMQgOgGgLgJQgKABgMgCQgSAPgWACQgdAEgagSQgSgLgJgQQgSgEgQgLQgagSgHgcQgIgcANgcQANgcAagNQAMgGANgBIAAgHQAEgXAOgSQARgVAdgHIAAAAQAGgNAKgMQAWgWAdgFQAFgBAGABQAFgXAQgSQATgUAYgFQAXgFAXAIQAFgJAIgHQATgTAdgEQAdgDAYAOQAWAOAMAZIADgBQAZgGAYAIQAXAJAQAVQAPAWABAZQAAAKgCAKIADACQALgEANABQAlABAXAbQAXAbgDAiIAGABQAeAHASAXQARAWAAAfQgBAfgTAVQgSAWgfAFIgJACQgHAIgJAHQgYAQgegCQgOARgUAHQgOAGgQAAQgJAAgKgCgEA/lAC4QgYgGgRgRQgMAEgNABQggACgXgSIgJABQgNAAgKgEQgXAIgXgFIAAAAQgNAKgPAFQgcAIgdgMQgPgGgKgJQgLABgLgCQgSAPgXACQgdAEgagSQgRgLgKgQQgSgEgQgLQgZgSgIgcQgIgcANgcQANgbAagNQANgGAMgBIABgHQADgXAOgSQASgVAcgHIABAAQAFgNALgMQAVgWAdgFQAGgBAGABQAEgXARgSQASgUAZgFQAXgFAWAIQAGgJAHgHQAUgTAdgEQAdgDAXAOQAXAOALAZIADgBQAagGAXAIQAYAJAPAVQAQAWAAAZQAAAKgCAKIAEACQALgEAMABQAlABAYAbQAXAbgDAiIAGABQAeAHARAXQASAVgBAfQgBAfgSAVQgTAWgeAFIgJACQgHAIgKAHQgXAQgfgCQgOARgUAHQgOAGgPAAQgKAAgKgCgEgiEABsQgZgGgQgRQgMAEgOABQgfACgXgRIgKAAQgMAAgLgDQgXAHgWgFIgBAAQgMALgQAEQgcAJgdgNQgOgGgLgJQgKABgMgBQgSAOgWADQgdADgagRQgSgMgJgQQgSgDgQgLQgagSgHgbQgIgcANgdQANgcAagMQAMgGANgCIAAgGQAEgYAOgRQARgVAdgHIAAAAQAGgOAKgLQAWgXAdgEQAFgBAGAAQAFgWAQgSQATgUAYgGQAXgEAXAIQAFgJAIgIQATgTAdgDQAdgEAYAOQAWAOAMAaIADgBQAZgHAYAJQAXAIAQAWQAPAVABAZQAAALgCAKIADABQALgDANAAQAlABAXAcQAXAbgDAiIAGABQAeAHASAWQARAXAAAeQgBAegTAWQgSAWgfAFIgJABQgHAJgJAGQgYARgegDQgOARgUAIQgOAGgQAAQgJAAgKgDgEg6/gAVQgZgGgQgRQgMAEgOABQgfACgXgRIgKAAQgMAAgLgDQgXAHgWgFIgBAAQgMALgQAEQgcAJgdgNQgOgGgLgJQgKABgMgBQgSAOgWADQgdADgagRQgSgMgJgQQgSgDgQgLQgagSgHgcQgIgcANgdQANgcAagMQAMgGANgCIAAgGQAEgYAOgRQARgVAdgHIAAAAQAGgOAKgLQAWgXAdgEQAFgBAGAAQAFgWAQgSQATgUAYgGQAXgEAXAIQAFgJAIgIQATgTAdgDQAdgEAYAOQAWAOAMAaIADgBQAZgHAYAJQAXAIAQAWQAPAVABAZQAAALgCAKIADABQALgDANAAQAlABAXAcQAXAbgDAiIAGABQAeAHASAWQARAXAAAeQgBAfgTAWQgSAWgfAFIgJABQgHAJgJAGQgYARgegDQgOARgUAIQgOAGgQAAQgJAAgKgDg");
	this.shape_1.setTransform(442.6233,51.4811);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_2
	this.instance = new lib.os_mn12();
	this.instance.setTransform(776,48.4,1,1,0,0,0,43.9,47.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#6ED0F4").s().p("EhJlANjIAA7FMCTLAAAIAAbFg");
	this.shape_2.setTransform(471,86.675);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,942,173.4), null);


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

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4F4F4F").s().p("EAr3AZ3IA1haIWPAAIg0BagAIXZ3IA1haIWPAAIg1BagA9sZ3IA0haIWQAAIg1BagEhC6AZ3IA0haIWQAAIg1BagEAr3AMGIA1haIWPAAIg0BagAIXMGIA1haIWPAAIg1BagA9sMGIA0haIWQAAIg1BagEhC6AMGIA0haIWQAAIg1BagEAr3gBwIA1haIWPAAIg0BagAIXhwIA1haIWPAAIg1BagA9shwIA0haIWQAAIg1BagEhC6gBwIA0haIWQAAIg1BagEAr3gOBIA1haIWPAAIg0BagAIXuBIA1haIWPAAIg1BagA9suBIA0haIWQAAIg1BagEhC6gOBIA0haIWQAAIg1BagEAr3gYdIA1haIWPAAIg0BagAIX4dIA1haIWPAAIg1BagA9s4dIA0haIWQAAIg1BagEhC6gYdIA0haIWQAAIg1Bag");
	this.shape.setTransform(464.4,344.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.instance = new lib.tarmacall();
	this.instance.setTransform(469.4,344.25,1,1,0,0,0,469.4,182.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_6
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#005700").s().p("AFmCgIgOgBQgOgCgCgOQgCgOAMgHQAGgDAFAAIALAAIAGgBIAGgDQAHgGAFgCQAHgDAHAAQAMABAEAMQAEALgIAJIgHAGIgVAPQgEACgHAAIgNAAgAlZCRQgFAAgIgFQgWgOgPgRIgKgNQgJgPAAgQQAAgKACgDQADgFAFgEQAFgDAFABQAGAAAEADQAFADACAFQACAFACALQACAJALAKQAJAJAMAIIAJAGQAKALgFANQgGALgMAAIgCAAgABrBxQgPgFgFgLQgDgHABgHQABgGAFgFQAGgGAJACIAIACIAJADQAPAHATgFIAbgHQAGgCAKACIAQABIAXABIAGgBQAEgCAFgEIANgVQAIgNAJgCQAJgDAHAGQAIAFAAAKQAAAHgEAIQgJARgLAMQgJAKgIAFQgPAIgagCQgcgCgIABIgXAGQgLACgXAAQgSgBgIgDgAjdBYIgagFQgSgFgEgDQgHgDgKgKQgFgGgCgGQgDgHACgIQACgHAGgEQAGgFAIABQAIABAEAGIAGAJQAEAFAKACIAXAFIAKAAIAJgEQAHgCAOABIAYABQAWABAIAJQAGAIgCAJQgDAKgJADQgGADgOgCIgXgCIgHAAIgLAFQgFABgIAAIgQgBgAgXALIgXgHQgNgHAAgSQAAgHAEgHQAFgHAKgBQAJAAAGAHIAGAIIAGABIAWAAQANgBAJgDIAMgFQAHgCAGABQALABAFAKQAEALgHAIQgCADgJAFQgXAMgmgBgAD7g0IgDgBQgFgDgLABQgLAAgFgBQgGgDgEgGQgDgGABgHQABgGAEgFQAFgEAGgCIALAAIATAAIAPAFQAOAHAAANQAAAMgJAFQgFADgGAAQgEAAgEgCgAlag7QgFgIACgKIACgFQACgEAGgEQAUgMAdADIAGABIAHgDIASgMQAOgFAKALQAEAGAAAGQAAAHgEAGQgDADgIAHIgQAKIgIAEIgKABIgLAAIgOgCQgEABgIAEQgIADgFAAIgCABQgIAAgGgJgAiVhfQgJgHABgKQAAgLAMgLQAQgOAPgEQAQgFATAEQALABAKADQAIACADADQALAHgDAMQgCANgNAEQgFAAgLgBIgSgFQgMgBgHAEQgEACgHAIQgIAGgEACQgEACgEAAQgGAAgFgEgABbhlQgGgHABgKIgegBIgKgBQgHgCgEgFQgEgGAAgGQAAgGAFgGQAEgFAGgCIAJgBIAkAAIAMABIAGAEQAEACAEAFQALAKgCAVIgCAJQgEALgMABIgDABQgJAAgFgHg");
	this.shape_1.setTransform(359.0917,97.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer_5
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#004400").s().p("AAjAbIgZgLQgGgCgNABQgOABgGgDQgFAGgIAAQgIABgGgEQgGgEgCgIQgCgHAEgHIAGgHQAIgHAKgDQALgDAKADIAFACIAGAAQASAAAGACIARAGIANAGQAJAFADADQAJAIgFAMQgFAMgOAAg");
	this.shape_2.setTransform(50.0783,84.8125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#004400").s().p("AghAXQgHgCgEgFQgFgGAAgHQAAgGAEgGIAEgEIAJgGQAFgCAFAAQAMgBAZAAIAIAAIAIACIAIADQAGADADAHQACAGgBAGQgCAGgFAEQgGAFgHAAIgLgCQgIgCgWACIgEABIgEACQgEACgEAAIgFAAg");
	this.shape_3.setTransform(43.4531,111.2225);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#004400").s().p("AAKAfQgNgCgOgHQgPgGgJgKQgEgGgBgHQgBgIADgGQAGgKAMAAQAMAAAFALIACADIADACQAGAEAHABIAEABIAFgCQAGgDAHABQAHABAEAFQAFAFABAGQAAAIgDAFIgFAFQgKAKgKAAIgDAAIgHgBg");
	this.shape_4.setTransform(27.942,110.8313);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#004400").s().p("AgEAUQgEgBgCgCIgDgCIgDgDIgDgGIgBgHIABgGIACgBIAAgCIAFgFIADgCQAGgDAGABQAHABAEAFIACACIABABIADAHQABAHgEAHIgBABQgDAGgHABIgDABIgDAAIgEAAg");
	this.shape_5.setTransform(27.01,102.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#004400").s().p("AAIAgQgKgCgGgIQgRACgNgLQgMgJgCgMQgBgGAEgHQADgHAGgDQAIgEAJAEQAJAFACAKQAIgCAFABQAJAAAEAFIAFAGQACAAAFAAQAKABAFACQAGACADAFQADAFAAAGQgBAGgEAGQgEAFgGABIgLABQgLAAgIgCg");
	this.shape_6.setTransform(28.2675,103.25);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#004400").s().p("AgiAeQgGgDgDgHQgCgFAAgIIACgMQACgFAEgEQAHgIAKgDQAKgEAKACIAEAAIAEgBQAJgDAFAAQAIgBAGAEQALAGgBAMQgBALgLAFIgbAHIgMgBQABAHgFAGQgEAGgHABIgEABQgFAAgFgDg");
	this.shape_7.setTransform(34.5793,82.5875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#004400").s().p("AgrARQgDgFABgGQAAgGAEgEIAFgEIAKgIQAGgEADgBQADgBALAAQAEAAAFgCIAIgCIAJgBIAJABQAGACAEAFQAFAGgBAHQAAAGgEAFQgFAFgHACIgLABIgGADIgJABIgIAAQgHALgMAAIgCAAQgMAAgGgLg");
	this.shape_8.setTransform(37.4733,92.9707);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#004400").s().p("AgLAZIgLgEQgEgCgGgFQgFgGAAgIQAAgHAGgHQAHgGAJABQAGABAFADIAFgGQAKgGAKACQAMABAEAKIABAIQAAAGgCAEIgGAHIgIAJQgFAFgHABIgMAAIgJgBg");
	this.shape_9.setTransform(59.8982,107.06);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#004400").s().p("AgEAaIgGgEIgGgBQgQgBgLgIIgNgMQgHgGgDgEQgCgGABgHQABgHAFgEQAFgEAHAAQAHgBAFADQAEACAHAIQAGAGAEABQAFABALgBQAFABAIAHQAJAIAFACIAEAAIAEgDQAJgJALAFQAMAEABALQABAJgFAHQgKAQgXAAQgSAAgRgNg");
	this.shape_10.setTransform(43.2302,102.9639);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#004400").s().p("AAAASIgQgHIgEgCIgEgGIgCgDIAAAAIgBAAIgBgKIABgEQAAgBAAAAQABgBAAAAQABAAAAAAQABAAAAAAQADgBACADIABADIAAADIABACQACAJAKABIADABIADACIAUAAQAEgBACABIACACQABAEgBABIgFADIgEABg");
	this.shape_11.setTransform(29.9,102.9);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#004400").s().p("AAdAKIgIgFIgHAAIgGAAQgDACgCAAQgCABgCgDIgEgDIgEgDQgDgBgEABIgHADIgDACIgBACIgFADQgDABgCgEQgBgEACgCIACgCIAHgFQAGgDAFgBIAEAAIAEAAQAGABADAGIACABIABgBIAGAAIAMAAQACAAADACIAHAEIAEADQAAAAAAAAQAAABAAAAQAAABAAABQAAABAAAAQgCADgDAAIgEgCg");
	this.shape_12.setTransform(49.5083,84.05);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#004400").s().p("AAMAmQgGgCgDgFQgCgEgCgMQgDgLgHgCIgKgCQgJAAgFgHQgEgHABgJQACgGAFgEQAHgGALAAQAKAAAHAFQAGACAJAHIAHAIIADAFQAGAKADALQACAKgBAFQgDANgNACIgEABIgHgCg");
	this.shape_13.setTransform(60.6479,94.6667);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#006500").s().p("ABDDUIgOgDIgPgEQgLgCgRADIgcAFQgOABgmgJQgggHgSAFIgIAAIgMABIgMgFIgBAAIgFgEQgGgDgOAAQgPAAgVAFQgHACgEgBIgJgEQgIgDgJAEQgGAEgEABIgKABIgCABQgNgIgPgDQgSgDgSAFIgEAAIgGAAIgSgOIgDgCQgKgGgKgKQgOgLgEgJIgPgTQgLgOgCgHQgCgJAAgLQAAgNABgHQAEgMANgRIAJgKQgDgFgCgHQgHgTADgWQACgVALgSQALgSASgMQASgMAUgDIAZgDQAPgBAJgEQAKgFAKgMIASgWQAkgpBAgFQAxgEA9AVQAgALANAOQAOgHAZgDQAYgCARADQAMACAQAHQApASAVAfQAegaAqAEQAoAEAhAdQARAOALASQAIALAEAMQAGARAAAbIAAAPQARACAQAMQAOALAKARQAQAegBApQgBAagIAPQgJAQgVAPQgKAGgNAGQgtADgWgDIgdgFQgRgCgMABQgUAFgKABIgfABQgVAEgKAAQgJABgUgDQgSgDgKABIgRAFQgJADgGAAIgCAAg");
	this.shape_14.setTransform(358.5563,95.8218);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#005B00").s().p("AE3CZIgOgCQgIgBgFgDQgFgDgDgGQgDgGABgGQABgGAFgFQAFgEAGgBQAFgBAJACQAOADAIgEQAIgFAHgQQAHgQAHgEQALgGAKAIQAJAHgBAMQgBAFgDAGIgMAXQgJAOgQAIQgOAHgPAAIgEAAgAABCMQgJgEgEgFQgIgKAGgLQACgFAFgEQAGgDAEABQAFAAAJAEQAJAEAFAAIAPgDQALgEANAAQAIgBAGADQAHADAEAGQADAHgBAGQAAAHgGAFQgGAFgHAAIgEAAIgFAAIgYAFIgMABQgOAAgSgHgAjJCTQgJgBgLgDIgSgDQgHgCgEgFQgEgFgBgHQAAgGAEgGQAEgFAGgDQAFgBAFAAQAIAAAQAFIACAAIAAgCQAAgHAFgFQAFgGAHgBQAHgBAGAEQAHAEACAGIABAFQACAMgEALQgFANgKAFQgGAEgJAAIgEAAgAlsB+QgFgCgFgGQgHgHgCgGQgBgEAAgJIAAgFIADgFQAFgIAGgFIAGgDIAFgBIAGgBQAMACAEAKQAFAKgGAJIgBACIABACQAEAKgGAKQgEAGgHACIgGABQgEAAgDgCgACfBjQgNgGgCgQQgCgOAJgNQALgPAggPIAJgEQANgCAIALQAHALgIALQgEAGgOAHIgPAHQAAABgBAAQAAABgBAAQAAABAAAAQgBABAAAAIABADQAFALgIAJQgEAFgIACIgDAAQgGAAgFgCgAhBBCQgFgDgEgBQgKgBgFgCQgLgFgBgLQgCgLAJgHQAFgEAJgBQAHAAAJACIAJAEIADABIACgDIAFgKIAIgMQAFgEAHAAQAIgBAFADQAGAEADAHQACAHgDAHIgMAVQgJAQgJAFQgGADgHAAQgJAAgJgEgAkuAxQgIgEgDgIQgCgHACgIQACgGAHgFIAMgGIAAgCQgCgEABgFQABgGAFgEQAEgFAGgBQAGgBAGADQAGADADAFIACAFQAGAOgBAJIgCAGQgCAGgEAEIgGAFIgIAEIgJAEIgHAEQgEACgDAAQgEAAgEgCgAEvgDQgKgFgCgKIgBgLQgBgFgFgHQgFgIgEgCIgKgFQgKgFAAgLQAAgLAJgHQAIgGAMADIAKAFQAaARAKAhQACAHAAAFQAAAMgIAHQgGAGgHAAQgEAAgEgCgAA7gGQgKgBgEgJQgFgJAEgJQAFgKAKgBIAAgPIABgGQACgKAKgDIAJgBIAIABQAIACAEAJQAEAIgFAIIgBADIAAAFQABAVgRAMIgFAEIgKACIgJgBgAiVgrQgFgFgCgGIAAgGQgBgUARgTQAHgIAFgCQAEgDAHgBIAJAAQAKACAFAJQAEAKgFAJQgFAJgLABIgFAKIgCAJQgCAHgGAEQgFAEgHAAQgGAAgGgEgAjsg5IgJgBQgOgDgGgHQgEgEAAgGQgBgGACgFQAFgMANAAQAFAAAJADIAFAAQAMACAEAJQADAHAAAGQgBAHgFAFQgFAFgIAAgAAOheIgFgCQgJgEgDgDIgMgKQgHgFgDgFQgGgLAIgLQAJgKAMAEQAGACAGAFIAFAEIAEADQACABADgBQAKAAAGAIQAGAHgDALIgDAFQgEAHgHADQgFACgFAAIgFAAg");
	this.shape_15.setTransform(783.9107,97.1105);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#006400").s().p("AFGDUQgrgFgWgBQg5ADgcgEIgggFQgLgBgVACQjbASjdgcQgggEgRgIQgbgNgGgXIgBgGQgHgFgFgHIgGgJIgGgOQgCgIAAgKQgBgMADgJIAGgJQAHgKAJgFIAAgBQgEgQAAgVQAAgNABgHQAEgQANgPQAQgTAVgJQACgHAEgIQAQgaAmgbQAMgIAHgCQAJgCAOACQAHgJAPgFIASgGQAKgEAGgFIASgOQAOgKAigCIAWAAQAMAAAJAEQAMAFAKANQAGAHAGAKQAcgOAagDQAegEAbAKQAKADAHAEIANAJQAGAGAEAGQAVgIAcgBQArgCAXARQAPAMALAXQARgKAbAAQARAAAMAEQAJADAQALQAYARAIAMQAKAOAFAYQADAPgCALQgBAHgEAGQAQAJALAMQAJAKAMAYQAOAdgBARIgCAKQAMAYgIAZQgKAegjAOQgVAIgeAAIgNAAgAEXB1QgGABgFAFQgFAEgBAGQgBAGACAGQADAGAFADQAFADAJABIANACQASABAQgHQAQgIAJgOIALgYQAEgGAAgEQACgMgJgIQgLgHgKAFQgHAEgIARQgHAQgHAEQgIAFgOgDIgMgCIgCAAgAgTBtQgGADgCAFQgGAMAIAKQAEAFALAEQAXAJAUgEIAYgFIAEABIAFAAQAHAAAFgFQAGgFABgHQABgHgEgGQgEgHgGgCQgGgDgIABQgOAAgLADIgPADQgFAAgJgEQgIgDgEgBIgCAAQgFAAgEADgAj+BtQgGACgEAGQgEAFABAHQAAAGAFAFQAEAGAGABIASADQALAEAJAAQAMABAHgEQALgFAFgNQAEgMgDgMIgBgEQgCgHgGgEQgHgEgHABQgHABgEAGQgFAGAAAHIgBABIgCABQgQgFgIAAIgCAAIgIABgAl0BIIgFACIgFADQgHAEgFAIIgCAGIgBAFQAAAJACAEQABAFAHAHQAGAGAEADQAHADAHgDQAHgBAEgHQAFgJgEgKIgBgDIABgBQAHgKgFgKQgFgKgMgBgAC/AYIgKADQggAPgKAPQgJAOACANQACAQANAGQAGADAIgBQAHgBAFgGQAHgJgEgLIgBgDQAAAAAAAAQAAgBABAAQAAgBAAAAQABgBABAAIAPgIQAOgGAEgGQAIgMgIgLQgGgJgKAAIgEABgAhrAhQgIAHABALQACAKAKAFQAFACALACQADAAAFADQASAIAOgHQAJgEAJgRIAMgVQACgGgCgHQgCgHgGgEQgGgEgHAAQgIABgFAFIgHALIgFALIgCACIgDAAIgKgEQgIgDgHAAQgKABgFAFgAkigOQgFABgFAEQgFAFgBAFQAAAFABAFIAAACIgMAFQgHAFgCAHQgCAHACAIQADAHAIAEQAIAEAIgEIAHgEIAJgDIAIgFIAGgFQAEgEABgFIACgGQACgJgGgPIgDgFQgDgFgGgDQgEgBgEAAIgEAAgAD7hSQgJAGAAALQAAAMALAFIAKAEQADACAGAJQAFAHABAFIABALQABAKALADQALAFAJgIQAJgGAAgMQAAgGgDgGQgKghgZgRIgLgGIgGAAQgIAAgGAEgAA8hIQgKAEgDAKIgBAFIAAAPQgJACgFAJQgEAKAEAIQAFAJAKABIAIAAIAKgBIAFgDQARgMgBgWIABgEIABgDQAEgJgEgIQgDgIgJgDIgHgBIgJABgAiBhpQgHABgFACQgFACgHAIQgQAUAAAUIABAFQABAHAGAEQAFAFAHAAQAGAAAGgFQAFgEACgGIACgKIAGgKQAKgBAFgJQAGgIgFgKQgEgKgKgBIgFAAIgEAAgAkYhRQgDAFABAGQABAGAEAEQAFAGAPADIAIABIAGAAQAHAAAFgFQAFgEABgHQABgHgDgGQgFgKgMgBIgFgBQgJgCgEAAQgNAAgFAMgAgjiJQgJAKAHAMQACAEAHAGIANAKQADADAJAEIAFABQAHACAHgEQAIgDAEgGIADgGQACgKgGgHQgFgIgLAAQgCABgDgBIgEgEIgEgEQgGgFgGgCIgGAAQgJAAgGAHg");
	this.shape_16.setTransform(785.1725,96.3542);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#005700").s().p("AiCDVIgbgDIgoAAQgYgCgOgKIgBAAQgKgCgOgQQgSgUgEgLQgFgLAAgRQAAgPAEgHQACgFAGgGIAJgIIgDgFQgPggACgbQAAgMAEgJQAEgJALgLQAagXAkgKIALgCQgDgqALgaQAOggAtgeQAWgPASgFQAOgFAVABQAfABASAMQAIAFAIAJIASgDQARgCAXABQAfABAPADQAbAGAPANQATAPAGAYQAHAZgIAXIgEAJQAMAEAMAIQALAHAFAFIAXAaQAOAWgHAXQgCAJgEAIIAIAHQAQANAIATQAJAUgBAUQAAAVgLASQgLATgRAKQgOAIgYAEQgTAFgWADQgfAEgPgCQgXgFgMgBQgKAAgVADQgTACgqgBQgpgBgWAEQgYAEgMABIgEAAIgXgCg");
	this.shape_17.setTransform(44.155,95.5209);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer_3
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#2B1C00").s().p("EA4rABHIhdgFIhDgEQg8gEgdgFQg1gJgxgWQgjgPgNgUQgGgJgBgLQgBgLAHgIQAIgLAVgBQAUgBAdAJIAwAPQAUAEAbABIAvAAQA0ABBwAMQBrAMA5gBQBVgBCGgcQAUgEALACIAOAFIATAIQAFAFABAJQABAIgDAHQgFAKgPANQgWAQgSAGQgVAGgcgDQgWgCgIABIgRAEIgRAFQgMACgWgBQgYgBgKABQgXAFgLABQgWgCgLABIgdAGQgWAGgbAAIgxgCgEg6uAA+QgJgEgFAAIgMACQggAIgTgIIgNgFQgEgBgPADQgXADgUgHQgSgHgJgCIgYgBQgPgCgUgOIgggVIgOgGQgHgDgFgEQgGgFgCgIQgDgIAEgHQAHgRAeABQAOABAVAEIAjAJQAlAHA9gBQBKAAAZACIAeADQASACANgBIArgDIAegCQAZgCAjgQQAUgIAJAAQAMAAALAHQAQALgBAOQgBAMgQAMQggAXgfADIgQADQgFACgHAFIgLAIQgTAMgdgFIgNgBIgKAFQgQAKgTACIgJAAQgPAAgNgFgAqOAqQgQgDgSgFQgGgDgGAAQgFAAgJAEQg0ATg1gUQgTgIgGAAQgJgBgSADQgpAGgXgIIgQgGIgOABQgXACgPgHQgOgHgGgKIAAAAQgLgGgGgKQgHgLAAgLQAAgMAIgKQAJgKALgBQAMgBAKAIQAKAJgBAMQAYAGALACQAUADAQgDIAXgGQAPgEAIgBQAPgBAZAGQAeAHAJABQANACAXgCQAZgDALABQAMABAVAEQAYAFAJABQAVADAigDQArgEAMAAIBEAEQAeACAWgCIANgCIACAAIAcgGQALgBAPADIAaAFQAOACAUAAIAYAAQAFgEAHAAIAEgBIACgEQAGgNAOgCQAPgBAIAMQAIALgGASIgDAHQgCADgHAGIgHAFQgDAGgGAFQgMAKgWAFQg+APg9gYQgOgFgGAAQgFAAgKAEQgjANgbACQgjACgcgOQgGgDgDAAQgDAAgFADQgWANgfAAQgPAAgQgDg");
	this.shape_18.setTransform(421.7354,116.6388);

	this.timeline.addTween(cjs.Tween.get(this.shape_18).wait(1));

	// Layer_2
	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.lf(["#5B3C00","#3C2800"],[0,1],0,14,0,-14).s().p("EhJlAD6IAAnzMCTLAAAIAAHzg");
	this.shape_19.setTransform(471,134.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_19).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,74.1,942,458.1), null);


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

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,74.1,1882,458.1), null);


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


(lib.os_winLine = function(mode,startPosition,loop,reversed) {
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

}).prototype = getMCSymbolPrototype(lib.os_winLine, new cjs.Rectangle(-2.5,-2.5,238.2,370.6), null);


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
	this.instance = new lib.flatcar();
	this.instance.setTransform(152.9,430.85,1,1,0,0,0,59,-13.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape.setTransform(475.85,71.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_1.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(471,86.7,1,1,0,0,0,471,86.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.instance_1}]}).wait(1));

	// Layer_5
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B7E8FA").s().p("EhKuANgIAA6/MCVdAAAIAAa/g");
	this.shape_3.setTransform(470.825,76.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(-7.5,-10,956.7,542.2), null);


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


(lib.num = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.num = new cjs.Text("100", "15px 'Arial'");
	this.num.name = "num";
	this.num.textAlign = "center";
	this.num.lineHeight = 17;
	this.num.lineWidth = 26;
	this.num.parent = this;
	this.num.setTransform(14.8,2);

	this.instance = new lib.sticker();
	this.instance.setTransform(15.15,10.05,1,1,0,0,0,14.5,8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.num}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.num, new cjs.Rectangle(0,0,30.4,20.8), null);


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


(lib.dasdasd4 = function(mode,startPosition,loop,reversed) {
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
	this.tire = new lib.dasdasd2();
	this.tire.name = "tire";
	this.tire.setTransform(-0.05,-0.05,1,1,0,0,0,63,63);

	this.timeline.addTween(cjs.Tween.get(this.tire).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dasdasd4, new cjs.Rectangle(-63,-63,126.1,126.1), null);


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

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-5.4,-4.3,132.4,29), null);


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


(lib.Character8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.Symbol17();
	this.num.name = "num";
	this.num.setTransform(-154.2,-24.35,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.wheel();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-243.15,-22.1);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.wheel();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-47.85,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_7 = new lib.outlines_7();
	this.outlines_7.name = "outlines_7";
	this.outlines_7.setTransform(-145.75,-42,1,1,0,0,0,146.3,37.7);

	this.timeline.addTween(cjs.Tween.get(this.outlines_7).wait(1));

	// shading
	this.shading_7 = new lib.shading_7();
	this.shading_7.name = "shading_7";
	this.shading_7.setTransform(-145.4,-39.35,1,1,0,0,0,146,35.1);

	this.timeline.addTween(cjs.Tween.get(this.shading_7).wait(1));

	// gradient
	this.gradients_7 = new lib.gradients_7();
	this.gradients_7.name = "gradients_7";
	this.gradients_7.setTransform(-145.8,-42,1,1,0,0,0,146.8,38.2);

	this.timeline.addTween(cjs.Tween.get(this.gradients_7).wait(1));

	// color
	this.col = new lib.color_7();
	this.col.name = "col";
	this.col.setTransform(-145.8,-42,1,1,0,0,0,146.8,38.2);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_7 = new lib.shadows_7();
	this.shadows_7.name = "shadows_7";
	this.shadows_7.setTransform(-146.2,-2.75,1,1,0,0,0,143.4,9.8);

	this.timeline.addTween(cjs.Tween.get(this.shadows_7).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character8, new cjs.Rectangle(-311.2,-135.8,312.3,143), null);


(lib.Character7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-109.95,-38.95,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.tyre3();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-254.95,-26.6,1,1,0,0,0,21.6,21.6);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.tyre3();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-57.35,-23.95,1,1,0,0,0,21.6,21.6);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_6 = new lib.outlines_6();
	this.outlines_6.name = "outlines_6";
	this.outlines_6.setTransform(-151.4,-49.35,1,1,0,0,0,148.8,39.7);

	this.timeline.addTween(cjs.Tween.get(this.outlines_6).wait(1));

	// shading
	this.shading_6 = new lib.shading_6();
	this.shading_6.name = "shading_6";
	this.shading_6.setTransform(-151.4,-47.3,1,1,0,0,0,148.8,37.6);

	this.timeline.addTween(cjs.Tween.get(this.shading_6).wait(1));

	// gradient
	this.gradients_6 = new lib.gradients_6();
	this.gradients_6.name = "gradients_6";
	this.gradients_6.setTransform(-151.35,-49.35,1,1,0,0,0,149.3,40.2);

	this.timeline.addTween(cjs.Tween.get(this.gradients_6).wait(1));

	// color
	this.col = new lib.color_6();
	this.col.name = "col";
	this.col.setTransform(-151.35,-49.35,1,1,0,0,0,149.3,40.2);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_6 = new lib.shadows_6();
	this.shadows_6.name = "shadows_6";
	this.shadows_6.setTransform(-151.25,-3.5,1,1,0,0,0,149.1,12);

	this.timeline.addTween(cjs.Tween.get(this.shadows_6).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character7, new cjs.Rectangle(-311.2,-135.8,309.3,144.3), null);


(lib.Character6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-112.7,-34.1,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.wheela();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-253.6,-25.35);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.wheela();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-66.4,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_5 = new lib.outlines_5();
	this.outlines_5.name = "outlines_5";
	this.outlines_5.setTransform(-153.3,-47,1,1,0,0,0,152.8,32.5);

	this.timeline.addTween(cjs.Tween.get(this.outlines_5).wait(1));

	// shading
	this.shading_5 = new lib.shading_5();
	this.shading_5.name = "shading_5";
	this.shading_5.setTransform(-141.05,-46.8,1,1,0,0,0,140.2,32.3);

	this.timeline.addTween(cjs.Tween.get(this.shading_5).wait(1));

	// gradient
	this.gradients_5 = new lib.gradients_5();
	this.gradients_5.name = "gradients_5";
	this.gradients_5.setTransform(-153.25,-47,1,1,0,0,0,153.4,33);

	this.timeline.addTween(cjs.Tween.get(this.gradients_5).wait(1));

	// color
	this.col = new lib.color_5();
	this.col.name = "col";
	this.col.setTransform(-153.25,-47,1,1,0,0,0,153.4,33);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_5 = new lib.shadows_5();
	this.shadows_5.name = "shadows_5";
	this.shadows_5.setTransform(-155.95,-7.45,1,1,0,0,0,153.7,11.9);

	this.timeline.addTween(cjs.Tween.get(this.shadows_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character6, new cjs.Rectangle(-311.2,-135.8,311.4,140.3), null);


(lib.Character5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sticker
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-127.8,-33.75,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.wheel();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-237.3,-24.35);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.wheel();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-60.9,-23.75);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_4 = new lib.outlines_4();
	this.outlines_4.name = "outlines_4";
	this.outlines_4.setTransform(-146.3,-45.55,1,1,0,0,0,144.3,35.5);

	this.timeline.addTween(cjs.Tween.get(this.outlines_4).wait(1));

	// shading
	this.shading_4 = new lib.shading_4();
	this.shading_4.name = "shading_4";
	this.shading_4.setTransform(-146.6,-45.55,1,1,0,0,0,144,35.5);

	this.timeline.addTween(cjs.Tween.get(this.shading_4).wait(1));

	// gradient
	this.gradients_4 = new lib.gradients_4();
	this.gradients_4.name = "gradients_4";
	this.gradients_4.setTransform(-146.3,-45.55,1,1,0,0,0,144.8,36);

	this.timeline.addTween(cjs.Tween.get(this.gradients_4).wait(1));

	// color
	this.col = new lib.color_4();
	this.col.name = "col";
	this.col.setTransform(-146.3,-45.55,1,1,0,0,0,144.8,36);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_4 = new lib.shadows_4();
	this.shadows_4.name = "shadows_4";
	this.shadows_4.setTransform(-145.25,-6.75,1,1,0,0,0,142.3,9.8);

	this.timeline.addTween(cjs.Tween.get(this.shadows_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character5, new cjs.Rectangle(-311.2,-135.8,309.8,139), null);


(lib.Character4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-115.95,-35.5,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.tyre4();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-247.7,-28.15,1,1,0,0,0,23.9,23.9);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.tyre4();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-64.7,-24,1,1,0,0,0,23.9,23.9);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_3 = new lib.outlines_3();
	this.outlines_3.name = "outlines_3";
	this.outlines_3.setTransform(-145.35,-49.7,1,1,0,0,0,143.8,39.1);

	this.timeline.addTween(cjs.Tween.get(this.outlines_3).wait(1));

	// shading
	this.shading_3 = new lib.shading_3();
	this.shading_3.name = "shading_3";
	this.shading_3.setTransform(-142.55,-47.65,1,1,0,0,0,140,37.6);

	this.timeline.addTween(cjs.Tween.get(this.shading_3).wait(1));

	// gradient
	this.gradients_3 = new lib.gradients_3();
	this.gradients_3.name = "gradients_3";
	this.gradients_3.setTransform(-145.35,-49.7,1,1,0,0,0,144.3,39.6);

	this.timeline.addTween(cjs.Tween.get(this.gradients_3).wait(1));

	// color
	this.col = new lib.color_3();
	this.col.name = "col";
	this.col.setTransform(-145.35,-49.7,1,1,0,0,0,144.3,39.6);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_3 = new lib.shadows_3();
	this.shadows_3.name = "shadows_3";
	this.shadows_3.setTransform(-144.15,-7.55,1,1,0,0,0,141.3,9.8);

	this.timeline.addTween(cjs.Tween.get(this.shadows_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character4, new cjs.Rectangle(-311.2,-135.8,310.2,138.20000000000002), null);


(lib.Character3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-111.95,-31.15,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.dasdasd4();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-252.9,-26.95,0.3601,0.3601);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.dasdasd4();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-67.65,-23.5,0.3601,0.3601);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_2 = new lib.outlines_2();
	this.outlines_2.name = "outlines_2";
	this.outlines_2.setTransform(-150.05,-45.2,1,1,0,0,0,148.5,37.8);

	this.timeline.addTween(cjs.Tween.get(this.outlines_2).wait(1));

	// shading
	this.shading_2 = new lib.shading_2();
	this.shading_2.name = "shading_2";
	this.shading_2.setTransform(-148.5,-44.9,1,1,0,0,0,147.1,38.1);

	this.timeline.addTween(cjs.Tween.get(this.shading_2).wait(1));

	// gradient
	this.gradients_2 = new lib.gradients_2();
	this.gradients_2.name = "gradients_2";
	this.gradients_2.setTransform(-150.05,-45.2,1,1,0,0,0,149,38.3);

	this.timeline.addTween(cjs.Tween.get(this.gradients_2).wait(1));

	// color
	this.col = new lib.color_2();
	this.col.name = "col";
	this.col.setTransform(-150.05,-45.2,1,1,0,0,0,149,38.3);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_2 = new lib.shadows_2();
	this.shadows_2.name = "shadows_2";
	this.shadows_2.setTransform(-147.45,-7.95,1,1,0,0,0,144.6,9.8);

	this.timeline.addTween(cjs.Tween.get(this.shadows_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character3, new cjs.Rectangle(-311.2,-135.8,310.2,137.8), null);


(lib.Character2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sticker
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-108.1,-34.3,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.dasdasd3();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-238.6,-24.35,0.3694,0.3694,0,0,0,59.4,59.4);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.dasdasd3();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-62.2,-24.35,0.3694,0.3694,0,0,0,59.4,59.4);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_1 = new lib.outlines_1();
	this.outlines_1.name = "outlines_1";
	this.outlines_1.setTransform(-141.8,-46.05,1,1,0,0,0,141,36.6);

	this.timeline.addTween(cjs.Tween.get(this.outlines_1).wait(1));

	// shading
	this.shading_1 = new lib.shading_1();
	this.shading_1.name = "shading_1";
	this.shading_1.setTransform(-140.8,-43.45,1,1,0,0,0,140,34);

	this.timeline.addTween(cjs.Tween.get(this.shading_1).wait(1));

	// gradient
	this.gradients_1 = new lib.gradients_1();
	this.gradients_1.name = "gradients_1";
	this.gradients_1.setTransform(-141.8,-46.05,1,1,0,0,0,141.5,37.1);

	this.timeline.addTween(cjs.Tween.get(this.gradients_1).wait(1));

	// color
	this.col = new lib.color_1();
	this.col.name = "col";
	this.col.setTransform(-141.8,-46.05,1,1,0,0,0,141.5,37.1);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_1 = new lib.shadows_1();
	this.shadows_1.name = "shadows_1";
	this.shadows_1.setTransform(-139.1,-7.55,1,1,0,0,0,135.2,9.8);

	this.timeline.addTween(cjs.Tween.get(this.shadows_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character2, new cjs.Rectangle(-311.2,-135.8,310.9,138.20000000000002), null);


(lib.Character1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.num();
	this.num.name = "num";
	this.num.setTransform(-112.7,-34.1,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.dasdasd1();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-265.7,-25,0.3694,0.3694,0,0,0,59.4,59.4);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.dasdasd1();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-57.55,-25,0.3694,0.3694,0,0,0,59.4,59.4);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_8 = new lib.outlines_8();
	this.outlines_8.name = "outlines_8";
	this.outlines_8.setTransform(-160.95,-45.9,1,1,0,0,0,159.4,38.3);

	this.timeline.addTween(cjs.Tween.get(this.outlines_8).wait(1));

	// shading
	this.shading_8 = new lib.shading_8();
	this.shading_8.name = "shading_8";
	this.shading_8.setTransform(-160.95,-43.55,1,1,0,0,0,159.4,35.9);

	this.timeline.addTween(cjs.Tween.get(this.shading_8).wait(1));

	// gradient
	this.gradients_8 = new lib.gradients_8();
	this.gradients_8.name = "gradients_8";
	this.gradients_8.setTransform(-160.95,-45.9,1,1,0,0,0,159.9,38.8);

	this.timeline.addTween(cjs.Tween.get(this.gradients_8).wait(1));

	// color
	this.col = new lib.color_8();
	this.col.name = "col";
	this.col.setTransform(-160.95,-45.9,1,1,0,0,0,159.9,38.8);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_8 = new lib.shadows_8();
	this.shadows_8.name = "shadows_8";
	this.shadows_8.setTransform(-160.6,-5.1,1,1,0,0,0,157.8,16.1);

	this.timeline.addTween(cjs.Tween.get(this.shadows_8).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character1, new cjs.Rectangle(-320.8,-135.8,319.8,146.70000000000002), null);


(lib.Character0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// num
	this.num = new lib.Symbol16();
	this.num.name = "num";
	this.num.setTransform(-109,-35.65,1,1,0,0,0,15.2,10.4);

	this.timeline.addTween(cjs.Tween.get(this.num).wait(1));

	// Layer_2
	this.no = new lib.asdd1();
	this.no.name = "no";
	this.no.setTransform(-311.05,-135.6);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(1));

	// wheel_back
	this.wheel0 = new lib.tyre1();
	this.wheel0.name = "wheel0";
	this.wheel0.setTransform(-214.9,-22.85,1,1,0,0,0,21.6,21.6);

	this.timeline.addTween(cjs.Tween.get(this.wheel0).wait(1));

	// wheel_front
	this.wheel1 = new lib.tyre1();
	this.wheel1.name = "wheel1";
	this.wheel1.setTransform(-59.9,-24.45,1,1,0,0,0,21.6,21.6);

	this.timeline.addTween(cjs.Tween.get(this.wheel1).wait(1));

	// outlines
	this.outlines_0 = new lib.outlines_0();
	this.outlines_0.name = "outlines_0";
	this.outlines_0.setTransform(-137.4,-46.8,1,1,0,0,0,137.5,37.2);

	this.timeline.addTween(cjs.Tween.get(this.outlines_0).wait(1));

	// shading
	this.shading_0 = new lib.shading_0();
	this.shading_0.name = "shading_0";
	this.shading_0.setTransform(-139.15,-46.9,1,1,0,0,0,135.7,37.1);

	this.timeline.addTween(cjs.Tween.get(this.shading_0).wait(1));

	// gradient
	this.gradients_0 = new lib.gradients_0();
	this.gradients_0.name = "gradients_0";
	this.gradients_0.setTransform(-137.4,-46.7,1,1,0,0,0,138,37.8);

	this.timeline.addTween(cjs.Tween.get(this.gradients_0).wait(1));

	// color
	this.col = new lib.color_0();
	this.col.name = "col";
	this.col.setTransform(-137.4,-46.7,1,1,0,0,0,138,37.8);

	this.timeline.addTween(cjs.Tween.get(this.col).wait(1));

	// Layer_8
	this.shadows_0 = new lib.shadows_0();
	this.shadows_0.name = "shadows_0";
	this.shadows_0.setTransform(-137.9,-9.15,1,1,0,0,0,135.2,9.8);

	this.timeline.addTween(cjs.Tween.get(this.shadows_0).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Character0, new cjs.Rectangle(-311.2,-135.8,311.9,136.60000000000002), null);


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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-7.5,-10,956.7,546), null);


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

	// timer
	this.timer = new lib.os_ingametimer1();
	this.timer.name = "timer";
	this.timer.setTransform(101.2,-0.35,1,1,0,0,0,-280.9,17.1);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// flag
	this.base = new lib.base();
	this.base.name = "base";
	this.base.setTransform(-853.3,-50.85,1,1,0,0,0,628.8,33.8);

	this.flag = new lib.winFlag();
	this.flag.name = "flag";
	this.flag.setTransform(1378.05,342.7,1,1,0,0,0,112.3,114);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.flag},{t:this.base}]}).wait(1));

	// lights
	this.lights = new lib.lights();
	this.lights.name = "lights";
	this.lights.setTransform(470.85,306.7,1,1,0,0,0,64.2,147);

	this.timeline.addTween(cjs.Tween.get(this.lights).wait(1));

	// lines
	this.winLine = new lib.os_winLine();
	this.winLine.name = "winLine";
	this.winLine.setTransform(983,343.4,1,1,0,0,0,0,183.7);

	this.trackStart = new lib.os_startLine();
	this.trackStart.name = "trackStart";
	this.trackStart.setTransform(221,159.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.trackStart},{t:this.winLine}]}).wait(1));

	// cats
	this.character2 = new lib.Character2();
	this.character2.name = "character2";
	this.character2.setTransform(-1006.3,366.85,1,1,0,0,0,-155.3,-67.5);

	this.character3 = new lib.Character3();
	this.character3.name = "character3";
	this.character3.setTransform(-1313.6,354.9,1,1,0,0,0,-155.3,-67.5);

	this.character4 = new lib.Character4();
	this.character4.name = "character4";
	this.character4.setTransform(-1326.15,168.1,1,1,0,0,0,-155.3,-67.5);

	this.character5 = new lib.Character5();
	this.character5.name = "character5";
	this.character5.setTransform(-598.45,366.05,1,1,0,0,0,-155.3,-67.5);

	this.character6 = new lib.Character6();
	this.character6.name = "character6";
	this.character6.setTransform(-1015.9,505,1,1,0,0,0,-155.3,-67.5);

	this.character7 = new lib.Character7();
	this.character7.name = "character7";
	this.character7.setTransform(-597.9,115.2,1,1,0,0,0,-155.3,-67.5);

	this.character8 = new lib.Character8();
	this.character8.name = "character8";
	this.character8.setTransform(-585.9,534.1,1,1,0,0,0,-155.3,-67.5);

	this.instance = new lib.Character1();
	this.instance.setTransform(-363,241.65,1,1,0,0,0,-155.3,-67.5);

	this.character0 = new lib.Character0();
	this.character0.name = "character0";
	this.character0.setTransform(-900.4,145.4,1,1,0,0,0,-68.2,-90.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.character0},{t:this.instance},{t:this.character8},{t:this.character7},{t:this.character6},{t:this.character5},{t:this.character4},{t:this.character3},{t:this.character2}]}).wait(1));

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
p.nominalBounds = new cjs.Rectangle(-1011.1,180.4,2893.1,428.4);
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