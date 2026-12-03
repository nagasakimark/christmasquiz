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


(lib.volumeLine = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.volumeLine, new cjs.Rectangle(0,-2,53.9,4), null);


(lib.volumeBall = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.volumeBall, new cjs.Rectangle(-8,-8,16,16), null);


(lib.upperLegRight = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape.setTransform(27.3352,28.3919);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6600FF").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_1.setTransform(27.3352,28.3919);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C40004").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_2.setTransform(27.3352,28.3919);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_3.setTransform(27.3352,28.3919);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#66CC66").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_4.setTransform(27.3352,28.3919);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FE4B30").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_5.setTransform(27.3352,28.3919);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#6600FF").s().p("Ag2ChQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMIAiA0IjdC4Igpgog");
	this.shape_6.setTransform(20.8469,20.0978);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF3300").s().p("AANCgQg2gWiGiBIDdi3QBCBmAeA8QAiBDAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_7.setTransform(37.0384,39.2815);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AhPAYICDhZIAcAqIiDBZg");
	this.shape_8.setTransform(27.275,28.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF3300").s().p("AhPAYICDhZIAcAqIiDBZg");
	this.shape_9.setTransform(22.525,21.8);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#009933").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_10.setTransform(27.3352,28.3919);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#3399CC").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_11.setTransform(27.3352,28.3919);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#00AAE7").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_12.setTransform(27.3352,28.3919);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,54.7,56.8);


(lib.upperLegLeft = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4C4C4C").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape.setTransform(27.3352,28.3919);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3E0096").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_1.setTransform(28.3352,28.3919);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#AD0003").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_2.setTransform(27.3352,28.3919);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D3A900").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_3.setTransform(27.3352,28.3919);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#55AA55").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_4.setTransform(27.3352,28.3919);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#C93B26").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_5.setTransform(27.3352,28.3919);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#DD2C00").s().p("AAHCVQgzgUh9h3IDfitQA3BWAbA2QAiBDAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_6.setTransform(37.6259,40.3565);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#5300D1").s().p("Ag9CbQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMIAwBKIjfCuIg1g0g");
	this.shape_7.setTransform(21.5344,20.6603);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#007527").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_8.setTransform(27.3352,28.3919);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#287AA3").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_9.setTransform(27.3352,28.3919);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#0197BF").s().p("ABuENQg/gZimimQinilAPhLQAQhMAwgcQAxgcBXASQBXASBdCMQBdCLAlBLQAiBEAAAVQABAUgOAcQgOAbglARQgPAHgTAAQgcAAglgPg");
	this.shape_10.setTransform(27.3352,28.3919);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,55.7,56.8);


(lib.upperArmRight = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF2F5F").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3399").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_1.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_2.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6699FF").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_3.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A82366").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_4.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#065054").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_5.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF3300").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_6.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#AA2FE0").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_7.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#3399CC").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_8.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#00AAE7").s().p("AjdDBQgYgSAEgjQADgjBVheQBUhdBRg4QBjhFA/gDQA+gDAFAyQAGAzgVAjQgVAkhaBLQhbBLg/AzQhAAzgvAAQgvAAgYgSg");
	this.shape_9.setTransform(21.85,23.15,1,1,0,0,0,-2.4,2.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,48.5,42.2);


(lib.upperArmLeft = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D12852").s().p("AjWDJQgZgRADgjQACgkBRhgQBRhgBPg7QBghIA/gFQA/gFAHAxQAHAygUAlQgUAkhYBOQhYBOg9A2Qg+A1gvACIgHAAQgqAAgWgQg");
	this.shape.setTransform(24.95,21.55,1,1,0,0,0,-2.3,2.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C12674").s().p("AjWDJQgZgRADgjQACgkBRhgQBRhgBPg7QBghIA/gFQA/gFAHAxQAHAygUAlQgUAkhYBOQhYBOg9A2Qg+A1gvACIgHAAQgqAAgWgQg");
	this.shape_1.setTransform(24.95,21.55,1,1,0,0,0,-2.3,2.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D6AA00").s().p("AjWDJQgZgRADgjQACgkBRhgQBRhgBPg7QBghIA/gFQA/gFAHAxQAHAygUAlQgUAkhYBOQhYBOg9A2Qg+A1gvACIgHAAQgqAAgWgQg");
	this.shape_2.setTransform(24.95,21.55,1,1,0,0,0,-2.3,2.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#065054").s().p("AjWDJQgZgRADgjQACgkBRhgQBRhgBPg7QBghIA/gFQA/gFAHAxQAHAygUAlQgUAkhYBOQhYBOg9A2Qg+A1gvACIgHAAQgqAAgWgQg");
	this.shape_3.setTransform(24.95,21.55,1,1,0,0,0,-2.3,2.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#017FA0").s().p("AjWDJQgZgRADgjQACgkBRhgQBRhgBPg7QBghIA/gFQA/gFAHAxQAHAygUAlQgUAkhYBOQhYBOg9A2Qg+A1gvACIgHAAQgqAAgWgQg");
	this.shape_4.setTransform(24.95,21.55,1,1,0,0,0,-2.3,2.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_4}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},1).wait(2).to({_off:false},0).wait(1).to({_off:true},1).wait(1).to({_off:false},0).wait(2).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(3.6,-2.3,47.5,43.4);


(lib.Tween2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(2,1,1).p("AArATQgeg4g4Ac");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.3,-2.9,10.7,5.8);


(lib.Tween1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhVhaQAHARA+A8QAuAuA4ALIgQANQgfAVgiANQg/hMgbhpg");
	this.shape.setTransform(-0.0125,-0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-8.5,-9.1,17.1,18.2);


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
	this.shape.graphics.f("rgba(230,233,255,0.498)").s().p("AmYCCQhfAAgEhcIgBgFIAAhBQAChhBiAAIMxAAQBiAAABBhIAABBIAAAFQgEBchfAAg");
	this.shape.setTransform(50.85,13);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("AAAADIAAgFIAAAFg");
	this.shape_1.setTransform(0.025,16.5875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerclockbg, new cjs.Rectangle(0,0,101.7,26), null);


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


(lib.timerbgsc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(230,233,255,0.447)").s().p("A5GHHQiAgLAAiKIAApjQAAiWCWAAMAxhAAAQCWAAAACWIAAJjQAACWiWAAg");
	this.shape.setTransform(173.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.timerbgsc, new cjs.Rectangle(0,0,347,91.2), null);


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
	this.shape.graphics.f().s("#EEEEEE").ss(1,1,1).p("AeqvpQBPAOBPAQQKkCLMpiqQHShjKJCIQBtAXBoAPEBIOgWAQAPgDFbgXQFcgWGbAqEBG0gBLQGJhOFqCAAfqIpQAvAIAvAKQKkCLMpiqQHShjKJCIQKICIG5iIEAqaAR4QImBhFqhnQGKhxFUCnQFTCoQ+jzAfqmCQEDAUELA3QI0B0KQhjAPI4NQJQg/J9CCQHiBjIkg5Al4lSQH8ABGqhWQE3hAFEgHEg3egPNQI+hEImAaQDoAGDYAKAyJuzQBVAHBRAIQMmBLJ1hrEgiagIyQJUARHsAlEgjbgX0QL7AYJLA5QIUAxHIgeA0aETQCiANCVAOQNyBSKfiIQG4haHTAWAqZTtQLfCBH9ilQF/h8GXgJEhYzgWQQPYhpHzAuQHzAuCXAFEhawAFPQOhjWN0CcQKXB2J4gDEhPBAWnQOgDVN0ibQMViMLqAeEg+NgB/QMfiML0AjEhawgPFQNdDGM2h3");
	this.shape.setTransform(573.575,216.8595);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmac, new cjs.Rectangle(-8.3,58.8,1163.8,316.09999999999997), null);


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
	this.shape.graphics.f("#000000").s().p("AAtEEIlOAAIAAgeIFWAAQB7gDAEh7IAAgCIAAgZIACgGQABgDACgBIBFhBIhGhEQgEgEAAgGIAAgaQgEh9h/gCIgEAAIlOAAIAAgeIFWAAQCZAEAECZIAAATIBLBLQAEADABAEQABADgBAEQgBAEgEADIhLBHIAAATIAAABQgECaidACIgEAAg");
	this.shape.setTransform(29,26);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjxDwIgDAAIgbAAIAAnfIFOAAIAFAAQCMACAACOIAAAhIBABAIhABBIAAAjQgBA2gXAhQghAxhQACIk4AAg");
	this.shape_1.setTransform(27.175,26.025);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol47, new cjs.Rectangle(0,0,58,52), null);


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


(lib.Symbol16copy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#C5D1BE").s().p("AgMERIghAcIg2gOIAagVIgdACIgiAYIgigDIABgMIAVgFIANgPIAHgEIgDgKQgMAKgDAAIgNgCQAAgGACgLQAAgGAJgBQAOgCAGgDIAMgEQACAAAHgIQAHgIgBgCIgDgCIAcgEIAFgSIATgKQgPgFAAgEQALgTgBgCIgeALIgHgCIACgPQgRAJgCgHQgHgGAEgJQABgFAIgBQAGgCAAgEQABgDALAEQALAGAAgCIAPgPQgLABgEgDQgFgHAHgIQACgCAMgBIAOAAQACgBAFgMQAFgMACgBQADgCgBgJQgBgJADgCQAHgGgSADIgVAFQgCAAACgPQgQACAHgFQAggNgHgCQgkAEABgBQACgNADgEIAKgBQAIAAAHgMQAAgBAAAAQABAAAAAAQABAAABAAQAAABABAAIAEAFQACACAMgMIgBgBQgEgBACgKQAUgWgEAAQgGAAABgIQAKgKgBgDQgBgCgGAAIgGAAIgLAHIgRgIQgBAAADgIQADgHgBgBIAPAHIAGgFQADgBABgMIALgDQACgBANgfIgVAKIAAgKQAPgMABgDQAJgNAAgPIgBgFIgGAAIgGAEIgBgIIARgRIgDhQIAIADIAABAQAAAJAPANIAJAGIgEALIgMgCIgFgKIAAAKIAEAPQACAGAIAIIANAGIACAMIgPgBIgJgEIAIAXIAQAOIAHgCIAEAFIAHABQAEAMgJACQgGACgFgGIgFgEIgNAEIAWAaIAMAFIgCAKIgbABIAPARIAMAAIgBAQIAXATQAEADAHgKIABAZIgRgDIgXgLIAAAMIAcAQIABANIgMgFIgNAGIgRgGIACAOIAxAcIABAOIgXgCIgCAJIAPAOIANgBIAXASQACAQgDABQgCABgPgQIACARIgXgGIANAOIgDAEQgCAGAAAJQABAKgbggQgFgDAAAJQAWAbADAAIAdgCIgFATQgLgDgIAAQgBAAgBAAQgBAAgBAAQAAAAgBABQAAAAAAABQAAAAAAAAQAAAAABABQAAAAAAAAQAAAAABAAIASAOQAEABAcgJIADAPIgaAGIAPAcIAigJIAHANIgWASIABAHIAUAEQgCAPgCACQgBABgxgOIgIARIhXgRIgDATIgcABg");
	this.shape.setTransform(17.125,30.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol16copy, new cjs.Rectangle(0,0,34.3,61.2), null);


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
	this.shape.graphics.f("#D9E6D1").s().p("AgMERIghAcIg2gOIAagVIgdACIgiAYIgigDIABgMIAVgFIANgPIAHgEIgDgKQgMAKgDAAIgNgCQAAgGACgLQAAgGAJgBQAOgCAGgDIAMgEQACAAAHgIQAHgIgBgCIgDgCIAcgEIAFgSIATgKQgPgFAAgEQALgTgBgCIgeALIgHgCIACgPQgRAJgCgHQgHgGAEgJQABgFAIgBQAGgCAAgEQABgDALAEQALAGAAgCIAPgPQgLABgEgDQgFgHAHgIQACgCAMgBIAOAAQACgBAFgMQAFgMACgBQADgCgBgJQgBgJADgCQAHgGgSADIgVAFQgCAAACgPQgQACAHgFQAggNgHgCQgkAEABgBQACgNADgEIAKgBQAIAAAHgMQAAgBAAAAQABAAAAAAQABAAABAAQAAABABAAIAEAFQACACAMgMIgBgBQgEgBACgKQAUgWgEAAQgGAAABgIQAKgKgBgDQgBgCgGAAIgGAAIgLAHIgRgIQgBAAADgIQADgHgBgBIAPAHIAGgFQADgBABgMIALgDQACgBANgfIgVAKIAAgKQAPgMABgDQAJgNAAgPIgBgFIgGAAIgGAEIgBgIIARgRIgDhQIAIADIAABAQAAAJAPANIAJAGIgEALIgMgCIgFgKIAAAKIAEAPQACAGAIAIIANAGIACAMIgPgBIgJgEIAIAXIAQAOIAHgCIAEAFIAHABQAEAMgJACQgGACgFgGIgFgEIgNAEIAWAaIAMAFIgCAKIgbABIAPARIAMAAIgBAQIAXATQAEADAHgKIABAZIgRgDIgXgLIAAAMIAcAQIABANIgMgFIgNAGIgRgGIACAOIAxAcIABAOIgXgCIgCAJIAPAOIANgBIAXASQACAQgDABQgCABgPgQIACARIgXgGIANAOIgDAEQgCAGAAAJQABAKgbggQgFgDAAAJQAWAbADAAIAdgCIgFATQgLgDgIAAQgBAAgBAAQgBAAgBAAQAAAAgBABQAAAAAAABQAAAAAAAAQAAAAABABQAAAAAAAAQAAAAABAAIASAOQAEABAcgJIADAPIgaAGIAPAcIAigJIAHANIgWASIABAHIAUAEQgCAPgCACQgBABgxgOIgIARIhXgRIgDATIgcABg");
	this.shape.setTransform(17.125,30.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol16, new cjs.Rectangle(0,0,34.3,61.2), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhGBHIAAiNICNAAIAACNg");
	this.shape.setTransform(19.975,20.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#588F26").s().p("AjHDIIAAmPIGPAAIAAGPgAhGBMICNAAIAAiNIiNAAg");
	this.shape_1.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol15, new cjs.Rectangle(0,0,40,40), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhjhnIDHBnIjHBog");
	this.shape.setTransform(21.925,20.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7FCC37").s().p("AjHDIIAAmPIGPAAIAAGPgAhQBsIDIhpIjIhmg");
	this.shape_1.setTransform(20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol14, new cjs.Rectangle(0,0,40,40), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AAWh1QAoAyAABDQAABEgpAyAg9g1QATAYAAAdQAAAfgTAXAgUhUQAdAlAAAwQAAAxgcAk");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol13, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AAFhVQAfAlAAAxQAAAwgdAlAgjg1QATAXAAAeQAAAfgTAX");
	this.shape.setTransform(3.55,11.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AgTh1QAnAyAABDQAABEgoAy");
	this.shape_1.setTransform(10.3,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol12, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AgIg1QARAYAAAdQAAAfgRAX");
	this.shape.setTransform(0.925,11.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(3,1,1).p("AABh1QAoAyAABDQAABEgpAyAgohUQAeAlAAAwQAAAxgdAk");
	this.shape_1.setTransform(8.225,11.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol11, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("Ag9g1QATAYAAAdQAAAfgTAXAAWh1QAoAyAABDQAABEgpAyAgUhUQAdAlAAAwQAAAxgcAk");
	this.shape.setTransform(6.175,11.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol10, new cjs.Rectangle(-1.5,-1.5,15.4,26.6), null);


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
	this.shape.graphics.f("#000000").s().p("AqiDXIAAmtIVFAAIAAGtg");
	this.shape.setTransform(67.5,21.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9, new cjs.Rectangle(0,0,135,43), null);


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
	this.shape.graphics.f("rgba(250,250,250,0.98)").s().p("AAAgDIhbBaIgqgpICFiFIApArIAAAAIBdBaIgrApg");
	this.shape.setTransform(13.35,8.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8, new cjs.Rectangle(0,0,26.7,17.5), null);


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
	this.shape.graphics.lf(["#F9F9F9","#FFFFFF"],[0,1],0,-216.6,0,216.7).s().p("EhJlAh2MAAAhDsMCTLAAAMAAABDsg");
	this.shape.setTransform(-0.05,216.65,1.2739,1,0,0,0,-471,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,0,1200,433.3), null);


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
	this.shape.graphics.f("#FFC283").s().p("AipC9Qg0hCgMg8QgNg8AXg/QAXhAAzg9QAzg8AzgJQAxgJAbAAQAagBARAEQA0APAkApIAUAXQAWAbAOAgQAXA0gBA5QACBHglA+QghA5g3AnQg3Amg/ALQhygLg0hBg");
	this.shape.setTransform(23.8579,26.4409);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(0,0,47.7,52.9), null);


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
	this.shape.graphics.f("#FFC283").s().p("AgXAiQgNgQAAgWQAAgXANgQQAOgRAeAcIAQANQgCADgBAKIgFAnQgCARgTAAQgRAAgOgQg");
	this.shape.setTransform(3.675,5.0191);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,7.4,10.1), null);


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
	this.shape.graphics.f("#FFC283").s().p("AgiAhQgOgOAAgTQAAgTAOgOQAPgNATAAQAUAAAOANQAPAOAAATQAAATgPAOQgOAOgUAAQgTAAgPgOg");
	this.shape.setTransform(4.875,4.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,9.8,9.5), null);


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


(lib.stick = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9900").s().p("AgYCOQgKgKAAgPIAAjqQAAgOAKgLQAKgKAOAAQAPAAAJAKQALALAAAOIAADqQAAAPgLAKQgJAKgPAAQgOAAgKgKg");
	this.shape.setTransform(1.5,11.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1A3587").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_1.setTransform(1.525,75.1439);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF9900").s().p("AhlAjQgrgOAAgVQAAgTArgPQAqgPA7AAQA8AAArAPQAqAPAAATQAAAVgqAOQgrAPg8AAQg7AAgqgPg");
	this.shape_2.setTransform(1.5,152);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF2F5F").s().p("AgCBXIgXiuIAzAAIgcCvg");
	this.shape_3.setTransform(1.525,161.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#33FF66").s().p("AgYCOQgKgKAAgPIAAjqQAAgOAKgLQALgKANAAQAOAAALAKQAKALAAAOIAADqQAAAPgKAKQgLAKgOAAQgNAAgLgKg");
	this.shape_4.setTransform(1.5,11.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3399").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_5.setTransform(1.525,75.1439);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#33FF66").s().p("AhlAjQgrgPAAgUQAAgTArgQQAqgOA7AAQA8AAArAOQAqAQAAATQAAAUgqAPQgrAPg8AAQg7AAgqgPg");
	this.shape_6.setTransform(1.5,152);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#6600FF").s().p("AgCBXIgXiuIAzAAIgcCvg");
	this.shape_7.setTransform(1.525,161.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#6699FF").s().p("AgYCOQgKgKAAgPIAAjqQAAgOAKgLQALgKANAAQAOAAALAKQAKALAAAOIAADqQAAAPgKAKQgLAKgOAAQgNAAgLgKg");
	this.shape_8.setTransform(1.5,11.3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F12F5F").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_9.setTransform(1.525,75.1439);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#6699FF").s().p("AhlAjQgrgPAAgUQAAgTArgQQAqgOA7AAQA8AAArAOQAqAQAAATQAAAUgqAPQgrAPg8AAQg7AAgqgPg");
	this.shape_10.setTransform(1.5,152);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#DD2C00").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_11.setTransform(1.525,75.1439);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#009933").s().p("AgYCOQgKgKAAgPIAAjqQAAgOAKgLQALgKANAAQAOAAALAKQAKALAAAOIAADqQAAAPgKAKQgLAKgOAAQgNAAgLgKg");
	this.shape_12.setTransform(1.5,11.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#AA2FE0").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_13.setTransform(1.525,75.1439);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF3300").s().p("AhlAjQgrgPAAgUQAAgTArgQQAqgOA7AAQA8AAArAOQAqAQAAATQAAAUgqAPQgrAPg8AAQg7AAgqgPg");
	this.shape_14.setTransform(1.5,152);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#009933").s().p("AgCBXIgXiuIAzAAIgcCvg");
	this.shape_15.setTransform(1.525,161.3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#84196A").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_16.setTransform(1.525,75.1439);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#84196A").s().p("AgCBXIgXiuIAzAAIgcCvg");
	this.shape_17.setTransform(1.525,161.3);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FD3736").s().p("AgRLhIAA3PIAiAAIABXTQgKAKgIAAQgJAAgIgOg");
	this.shape_18.setTransform(1.525,75.1439);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_3},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_11},{t:this.shape}]},1).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_17},{t:this.shape_2},{t:this.shape_16},{t:this.shape}]},1).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_18},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13,-3.9,29,174);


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


(lib.skiFeetRight = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AAOAYQjEgEgdgWIgDgVIABgBQA8AXCWADQCfAEA7gGIgDAVQgRAEhLAAIhqgBg");
	this.shape.setTransform(82.625,17.2977);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6600FF").s().p("AgJBTQiWgEg8gXIgBgBIgBgMIAAgBQgCgxAdgmQAggsBWAGQBUAHBQAPQBQAPAbAiQAaAgABAaQAAAagFADIgGAFIgCABQgiAEhEAAIh0gCg");
	this.shape_1.setTransform(83.2206,9.1674);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AALAfIAPgyQAEgBAKADQAJACAGAHIgWAtgAg2AOIANgyIAQACIAOAEIgVAxg");
	this.shape_2.setTransform(96.225,6.7208);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF3399").s().p("AjUA+IgSgDIgBgBIgBgLIAAgCQgCgwAdgnQAggsBWAHQBVAGBsAdQBtAdAMAYQAMAagMAVQgMAVgEAEg");
	this.shape_3.setTransform(84.3426,8.8207);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("ACWAYIAAgMIgLgBIAAAMIgugCIAAgLIgLgBIAAAMIgpgCIAAgLIgLgBIAAALIgpgCIABgKIgLgBIAAALIgqgCIAAgKIgKgBIgBALIgpgCIAAgKIgKAAIgBAJIgogCIAAgJIgLAAIAAAJIgmgCIgDgBIgDgeIAAAAIABgBIASACIGoATIAAABIgCABIgOAcg");
	this.shape_4.setTransform(83.275,17.3875);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CCCCCC").s().p("AgLAMQgFgFAAgHQAAgGAFgFQAFgFAGAAQAHAAAFAFQAEAFAAAGQAAAHgEAFQgFAFgHAAQgGAAgFgFg");
	this.shape_5.setTransform(70.85,7.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CCCCCC").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_6.setTransform(94.875,5.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CCCCCC").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_7.setTransform(98.575,8.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D70105").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_8.setTransform(87.8892,8.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#6A6A6A").s().p("AgjAIIABgTIDkALQALgDAIgDIgCAagAjTgBIABgSIBCADIgBARg");
	this.shape_9.setTransform(87.45,18.775);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#6699FF").s().p("AjcBVQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_10.setTransform(87.8892,8.2);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A82366").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_11.setTransform(87.8892,8.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFCC00").s().p("AgLAMQgEgFAAgHQAAgGAEgFQAFgFAGAAQAHAAAFAFQAEAFABAGQgBAHgEAFQgFAFgHAAQgGAAgFgFg");
	this.shape_12.setTransform(70.85,7.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFCC00").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_13.setTransform(94.875,5.975);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFCC00").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_14.setTransform(98.575,8.875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#009933").s().p("AgLAMQgEgFAAgHQAAgGAEgFQAFgFAGAAQAHAAAFAFQAEAFABAGQgBAHgEAFQgFAFgHAAQgGAAgFgFg");
	this.shape_15.setTransform(70.85,7.3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#009933").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_16.setTransform(94.875,5.975);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#009933").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_17.setTransform(98.575,8.875);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#EFF2E9").s().p("ACWAYIAAgMIgLgBIAAAMIgugCIAAgLIgLgBIAAAMIgpgCIAAgLIgLgBIAAALIgpgCIABgKIgLgBIAAALIgqgCIAAgKIgKgBIgBALIgpgCIAAgKIgKAAIgBAJIgogCIAAgJIgLAAIAAAJIgmgCIgDgBIgDgeIAAAAIABgBIASACIGoATIAAABIgCABIgOAcg");
	this.shape_18.setTransform(83.275,17.3875);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#A01F80").s().p("AjUA+IgSgDIgBgBIgBgLIAAgCQgCgwAdgnQAggsBWAHQBVAGBsAdQBtAdAMAYQAMAagMAVQgMAVgEAEg");
	this.shape_19.setTransform(84.3426,8.8207);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FF9F01").s().p("AgJBTQiWgEg8gXIgBgBIgBgMIAAgBQgCgxAdgmQAggsBWAGQBUAHBQAPQBQAPAbAiQAaAgABAaQAAAagFADIgGAFIgCABQgiAEhEAAIh0gCg");
	this.shape_20.setTransform(83.2207,9.1674);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11},{t:this.shape_9}]},1).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_19},{t:this.shape_18}]},1).to({state:[{t:this.shape_20},{t:this.shape}]},1).wait(1));

	// Layer_1
	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E5BB00").s().p("AtCgeIAAgZIWyBdQBvgEAfgQQA7gdAKgyQADBDhIAlQgfAQhvADg");
	this.shape_21.setTransform(83.5081,22.5);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#2750C9").s().p("AtDgCIAAgGIBJhRIVqBYQDEAMAQgiIgCAPQgKAxg6AeQgfAQhvAEg");
	this.shape_22.setTransform(83.575,17.2);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFF85C").s().p("AFWBFIBAhXIC9AMQArACAjABIA8BHQgiAOhoADgAkgAdIBMhXID5AQIA+BggArcABIBthVIBvAHIAiBeg");
	this.shape_23.setTransform(86.4625,17.7375);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#E5BB00").s().p("AtCgeIAAgZICEAJID9AQIC+AMIGEAYIDzAQID8AQQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_24.setTransform(83.5081,22.5);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#33FF66").s().p("ACABDIg+hgIFxAYIhABYgAK+AKQB5ABANgaIgCAPQgEAUgNASQgSAYghARIgFACgAnBAeIgiheIEsAUIhMBWgAtDAFIAAgFIBJhRICoAKIhtBVg");
	this.shape_25.setTransform(83.575,16.4);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#D70105").s().p("AKCBUQgWgZgXggIgdgnIA0ADIAaAkQAYAgAWAZIABACIgRABgAGoBHIACgDQAig3AggeIAwADQggAdghA1IgDAFgAkKAaQApg2AmggIAvADQgkAggoAzIgCACIAAABgAmtAQIgFgPQgLgngKgnIAzADQAJAmAMAlIAEAPIABADgAq0AAIAbgXQAsglAjgaIAuAEQgiAYgpAjIgbAXIgDACg");
	this.shape_26.setTransform(78.4,17.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#E5BB00").s().p("AtCgeIAAgZIBbAGIAvADIDYAOIAzADIBwAHIAwADIKCApIAwACICqALIAhADIASgBQBZgEAfgNIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgZANhOAFIgnABg");
	this.shape_27.setTransform(83.5081,22.5);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFCC00").s().p("AKABZQgWgagXgfIgagkIA3ADQArACAjABQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgFACQgeANhZAEIgCgBgAGkBOIAEgGQAgg0AggdIAcABIAdAoQAXAfAWAagAkOAiIABgBIABgCQAog0AkggIJ5ApQghAdgiA3IgCADgAmuAYIgBgEIgEgOQgMglgIgmIDYANQglAhgqA2gAq5AHIADgDIAbgXQAqgiAhgZIBVAFQAKAoAMAnIAEAOgAtDgBIAAgHIBJhRIB8AIQgjAZgsAlIgbAXg");
	this.shape_28.setTransform(83.575,17.1625);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_29.setTransform(148.4,20.3,0.7,0.811,0,30.352,0,1.1,-0.1);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_30.setTransform(134.95,20.05,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_31.setTransform(121.95,19.55,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_32.setTransform(53.95,14.8,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_33.setTransform(37.2,14.05,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_34.setTransform(20.3,13.35,0.7,0.811,0,30.352,0,0.3,0);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#E5BB00").s().p("AtCgeIAAgZIWyBdQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_35.setTransform(83.5081,22.5);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#F12F5F").s().p("AtDgCIAAgGIBJhRIVqBYQArACAjABQB5ABANgaIgCAPQgEAUgNASQgSAYghARIgFACQghAOhoAEg");
	this.shape_36.setTransform(83.575,17.2);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#64F564").s().p("AGYBLIBAhYIC9AMQArACAjABIA8BHQgiAOhoAEgAsegCIAAgGIBJhRIM8A0IA+Bgg");
	this.shape_37.setTransform(79.8625,17.2);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#E5BB00").s().p("AtCgeIAAgZIPDA9IDzAQID8AQQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_38.setTransform(83.5081,22.5);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#33FF66").s().p("AlCApIg+hgIFxAYIhABXgAD7gQQB6ACAMgcIgBAPQgFAWgNAQQgSAYghARIgEACg");
	this.shape_39.setTransform(128.65,19.05);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#6A6A6A").s().p("AgjAIIABgTIDkALQALgDAIgDIgCAagAjTgBIABgSIBCADIgBARg");
	this.shape_40.setTransform(87.45,18.775);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#0A8389").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_41.setTransform(87.8892,8.2);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFCC00").s().p("AFWBFIBAhXIC9AMQArACAjABIA8BHQgiAOhoADgAkgAdIBMhXID5AQIA+BggArcABIBthVIBvAHIAiBeg");
	this.shape_42.setTransform(86.4625,17.7375);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FE4B30").s().p("ACABDIg+hgIFxAYIhABYgAK+AKQB5ABANgaIgCAPQgEAUgNASQgSAYghARIgFACgAnBAeIgiheIEsAUIhMBWgAtDAFIAAgFIBJhRICoAKIhtBVg");
	this.shape_43.setTransform(83.575,16.4);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFCC33").s().p("AAOAYQjEgEgdgWIgDgVIABgBQA8AXCWADQCfAEA7gGIgDAVQgRAEhLAAIhqgBg");
	this.shape_44.setTransform(82.625,17.2977);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#4400AA").s().p("AgJBTQiWgEg8gXIgBgBIgBgMIAAgBQgCgxAdgmQAggsBWAGQBUAHBQAPQBQAPAbAiQAaAgABAaQAAAagFADIgGAFIgCABQgiAEhEAAIh0gCg");
	this.shape_45.setTransform(83.2207,9.1674);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#6600FF").s().p("AJEBEQgigkgIgEQgZgNglAMIggANQglADgSgfIgLgbIFBAUQgIAGgKALQgkAogSALQgMAHgLAAQgNAAgLgMgAkFAkQAegjANAAIAeADQAiAFASAKQAQAIAkgTQArgTAXABQAXABAigBQAaADAVAaQAUAaAegFQAQgDAagIQAWAAAXAHQATAGAlAcgAm2gPQghgggLgDQgUgEgfATQgQAKgLAKQgDAPiHAFIAAgDIBIhRIFKAVQgMAJgMANQgoAogXAEIgHAAQgYAAgYgXg");
	this.shape_46.setTransform(69.9375,16.1257);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FF3300").s().p("ACOAxQglgdgSgFQgYgIgVAAQgaAJgQACQgeAGgUgaQgUgbgbgCQgiABgYgBQgXgBgqAUQglASgPgIQgTgJgigFIgegDQgMAAgfAiIm1gbIAAgDQCIgGACgPQAMgKAPgKQAfgUAVAFQALACAgAhQAcAcAcgEQAXgEAngpQANgNALgJIKjArIAKAcQASAeAmgDIAggNQAkgLAZALQAIAEAjAlQATAVAbgRQASgKAlgpQAJgJAJgHIA9AFQArACAjABQB5ACANgcIgCAPQgEAVgNARQgSAYghARIgFACQghAPhoADg");
	this.shape_47.setTransform(83.575,18.25);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#E5BB00").s().p("AtCgeIAAgZIG1AcIIcAiIHhAfQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_48.setTransform(83.5081,22.5);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FF3300").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_49.setTransform(87.8892,8.2);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#AA2FE0").s().p("AtDgCIAAgGIBJhRIVqBYQArACAjABQB5ABANgaIgCAPQgEAUgNASQgSAYghARIgFACQghAOhoAEg");
	this.shape_50.setTransform(83.575,17.2);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FF33CC").s().p("AHJA/IgBgGIAAgEQACgJAIgGQAMgIAPAAQAPAAAKAIQALAIAAALIAAAFIgCAGgABuApIgGgDQgNgGAAgJQAAgIAHgFIAGgDQAOgHASAAQASAAAOAHQALAFACAIIAAADQAAAJgNAGQgIAEgIACgAkGARIgBgGQAAgTAkgPIAEgCQAogOA4AAQA5AAAoAOIAQAIQAXAMAAAQQAAAMgMALgAJbAXQgdgIAAgKQAAgEAEgDQAHgFASgFQAOgDARgCIAxADIBEADQAWAGADAHIABADQgBAKgeAIQgdAHgqAAQgqAAgegHgADmACQgQgFgJgIQgJgKAAgLQAAgGAEgHIDiAPQgBANgPALQgHAFgLADQghAPgwABQgwgBghgPgAsIgPIAAgGIAOgPIABAAQAygQBEAAQBKAAA0ASIAKAEQAmAPADATgAm8gTQgHgFgEgFQgDgEAAgGQAAgMAOgIQANgHATAAQAUAAANAHQAOAIAAAMQAAAHgFAFQgDAEgGAEQgNAHgUABQgTgBgNgHg");
	this.shape_51.setTransform(77.65,18.5);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#E5BB00").s().p("AtCgeIAAgZIE1AUIDMANIEDARIBxAGIAqADIExATIBGAFICcAKQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_52.setTransform(83.5081,22.5);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#3399CC").s().p("AHNBRIACgGIAAgFQAAgLgLgIQgKgIgPAAQgPAAgMAIQgIAGgCAJIAAAEIABAGIkxgTQAIgCAIgEQANgGAAgJIAAgDQgCgIgLgFQgOgHgSAAQgSAAgOAHIgGADQgHAFAAAIQAAAJANAGIAGADIhxgHQANgLAAgMQAAgRgYgLIgQgIQgogOg5AAQg4AAgoAOIgEACQgkAOAAAUIABAGIjMgNQgDgTgmgPIgKgEQg0gShKAAQhEAAgyAQIgBAAIAAAAIA7hCIOHA5QgEAHAAAGQAAALAJAJQAJAIAQAGQAhAPAwABQAwgBAhgPQALgEAHgFQAPgKABgNIDQANQgRACgOACQgSAFgHAFQgEAEAAAEQAAAKAdAIQAeAHAqAAQAqAAAdgHQAegIABgKIgBgDQgDgIgWgGIAKABQB6ABAMgaIgBAPQgFAUgNASQgSAYghARIgEACQgiAOhoAEgAn+guQgOAIAAAMQAAAGADAEQAEAFAHAFQANAGATABQAUgBANgGQAGgEADgDQAFgGAAgHQAAgMgOgIQgNgHgUAAQgTAAgNAHg");
	this.shape_53.setTransform(84.25,17.2);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#00AAE7").s().p("AFWBFIBAhXIC9AMQArACAjABIA8BHQgiAOhoADgAkgAdIBMhXID5AQIA+BggArcABIBthVIBvAHIAiBeg");
	this.shape_54.setTransform(86.4625,17.7375);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FD3736").s().p("ACABDIg+hgIFxAYIhABYgAK+AKQB5ABANgaIgCAPQgEAUgNASQgSAYghARIgFACgAnBAeIgiheIEsAUIhMBWgAtDAFIAAgFIBJhRICoAKIhtBVg");
	this.shape_55.setTransform(83.575,16.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_22},{t:this.shape_21}]}).to({state:[{t:this.shape_25},{t:this.shape_24},{t:this.shape_23}]},1).to({state:[{t:this.shape_28},{t:this.shape_27},{t:this.shape_26}]},1).to({state:[{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29}]},1).to({state:[{t:this.shape_39},{t:this.shape_38},{t:this.shape_37}]},1).to({state:[{t:this.shape_43},{t:this.shape_24},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40}]},1).to({state:[{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44}]},1).to({state:[{t:this.shape_50},{t:this.shape_35},{t:this.shape_49},{t:this.shape_40}]},1).to({state:[{t:this.shape_53},{t:this.shape_52},{t:this.shape_51}]},1).to({state:[{t:this.shape_55},{t:this.shape_24},{t:this.shape_54}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-2.3,167.2,31.1);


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
	this.shape.graphics.rf(["rgba(0,0,0,0.498)","rgba(255,255,255,0)"],[0.122,1],5.5,3,0,5.5,3,148.4).s().p("AvjPkQmdmdAApHQAApHGdmcQGcmdJHAAQJHAAGdGdQGdGcAAJHQAAJHmdGdQmdGdpHAAQpHAAmcmdg");
	this.shape.setTransform(114.95,114.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.shadow, new cjs.Rectangle(-25.9,-25.9,281.8,281.8), null);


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


(lib.os_Symbol58 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol58, new cjs.Rectangle(0,0,135,45), null);


(lib.os_Symbol57 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol57, new cjs.Rectangle(0,0,32.4,31.7), null);


(lib.os_Symbol56 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol56, new cjs.Rectangle(0,0,13.3,13.2), null);


(lib.os_Symbol54 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol54, new cjs.Rectangle(0,0,17.6,23.5), null);


(lib.os_Symbol53 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol53, new cjs.Rectangle(0,0,13.3,13.2), null);


(lib.os_Symbol51 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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

}).prototype = getMCSymbolPrototype(lib.os_Symbol51, new cjs.Rectangle(0,0,20.4,20.6), null);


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


(lib.lowerLegRight = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC33").s().p("ABRBHQiHgWhAhVQgHgnAuAGQAyBVCLAGQAVAjgXAIQgWAGgEAAIgBAAg");
	this.shape.setTransform(11.5932,41.1737);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6600FF").s().p("AiGBmIBEjgIABAAQBABWCHAXIgDABIAEgBIhdB2Qg3ASgrAAQguAAgggVg");
	this.shape_1.setTransform(6.3,49.7225);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666666").s().p("AglAlIAwhDIAAABIANgRIAOAKIgsA8IAAAAIgRAXg");
	this.shape_2.setTransform(13.0199,47.4794,0.8,0.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("Ag0gaIAYghIBSBYIgXAfg");
	this.shape_3.setTransform(13.2,50.55,0.8,0.8,0,0,0,0,0.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("Ag0gaIAYghIBSBYIgXAfg");
	this.shape_4.setTransform(15.55,47.35,0.8,0.8,0,0,0,0,0.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3399").s().p("AiLB9QALhvBBhuQANgkAKgQIA4AkQgEAIgBALQgDAgAjAVQAiAVAXARQAWAPASgNIhgCDQg0ASgsAAQgyAAglgYg");
	this.shape_5.setTransform(9.45,43.9055);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_6.setTransform(26.475,36.825);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_7.setTransform(22.575,42.825);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_8.setTransform(19.575,48.825);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFCC00").s().p("Ai7CbIgPg+IBXiQIBViSIAOAFIBCBDQBEgkBAAmIAUARIicD7IhZAEIguAaIgCACQgcAVgVAAQgeAAgRgrg");
	this.shape_9.setTransform(14.7,39.7902);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#6699FF").s().p("AiHBfQAJhUAuiBIDYBtIhXBuQg1ASgrAAQgzAAglgYg");
	this.shape_10.setTransform(8.9875,46.893);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F12F5F").s().p("Ah6gdIASgxIDjB2IgeAng");
	this.shape_11.setTransform(13.25,38);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#A82366").s().p("AhXCdQhcgDAMgEQANiYBhinIDiCFIiTDOQg/gLgugCg");
	this.shape_12.setTransform(13.0611,45.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#0A8389").s().p("Ai7CEIgPg+QAnhHA1htIAbg1QAFgIAEgDIALACIBSBQQBEgkBAAmIA0ASIidDCIhaAEIgtAaIgCACQgcAVgVAAQgeAAgRgrg");
	this.shape_13.setTransform(14.725,42.0902);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFCC00").s().p("ABGA9QhAgmhDAkIhThPIgLgCQgDADgFAIQAeg7AKgIIALACIBTBPQBDgjBAAlIA+AWIgqA0g");
	this.shape_14.setTransform(22.7625,26.8875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#4400AA").s().p("AiGBmIBEjgIABAAQBABWCHAXIgDABIAEgBIhdB2Qg3ASgrAAQguAAgggVg");
	this.shape_15.setTransform(6.3,49.7225);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#DEF2E9").s().p("AgDAXIAAgSIgRAFIgCgHIAQgEIgMgLIAFgGIAKAKIAAgOIAHAAIAAASIARgFIACAIIgPADIALAMIgFAFIgKgKIAAAOg");
	this.shape_16.setTransform(23.625,31.1);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_17.setTransform(10.125,41.3375,0.5,0.5);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#DEF2E9").s().p("AgDAXIAAgRIgRAEIgCgIIAQgDIgMgLIAFgGIAKAKIAAgOIAHAAIAAASIARgFIACAIIgPADIALAMIgFAFIgKgKIAAAOg");
	this.shape_18.setTransform(4.125,50.1);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_19.setTransform(12.875,32.0875,0.5,0.5);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#009933").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_20.setTransform(26.475,36.825);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#009933").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_21.setTransform(22.575,42.825);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#009933").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_22.setTransform(19.575,48.825);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FF3300").s().p("Ai7CbIgPg+IBXiQIBViSIAOAFIBCBDQBEgkBAAmIAUARIicD7IhZAEIguAaIgCACQgcAVgVAAQgeAAgRgrg");
	this.shape_23.setTransform(14.7,39.7902);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#A01F80").s().p("AiLB9QALhvBBhuQANgkAKgQIA4AkQgEAIgBALQgDAgAjAVQAiAVAXARQAWAPASgNIhgCDQg0ASgsAAQgyAAglgYg");
	this.shape_24.setTransform(9.45,43.9055);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FD3736").s().p("ABRBHQiHgWhAhVQgHgnAuAGQAyBVCLAGQAVAjgXAIQgWAGgEAAIgBAAg");
	this.shape_25.setTransform(11.5932,41.1737);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FF9F01").s().p("AiGBmIBEjgIABAAQBABWCHAXIgDABIAEgBIhdB2Qg3ASgrAAQguAAgggVg");
	this.shape_26.setTransform(6.3,49.7225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_14},{t:this.shape_13}]},1).to({state:[{t:this.shape},{t:this.shape_15}]},1).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_26},{t:this.shape_25}]},1).wait(1));

	// Layer_1
	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#666666").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_27.setTransform(21.7247,28.1076);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#33FF66").s().p("AjECnQAKgtALglQALgkAWgoQAXgrBJhqIApg7IDLCHQgZAagdAdQhFBChCA8QhCA8hKASQgVAFgOAAQgkAAAGghg");
	this.shape_28.setTransform(16.4622,36.2326);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#6600FF").s().p("AiZAOQAyhDAngmQA7g5AsAAQA7ABAhAsQAXAhAAAfQAABHhpB0g");
	this.shape_29.setTransform(31.325,14.85);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#C40004").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_30.setTransform(21.7247,28.1076);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFCC00").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_31.setTransform(21.7247,28.1076);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#66CC66").s().p("AjxDhQAFAAALglQAMgmAVgpQAWgpBGh0QBGh1A1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZhoCCQg9BMh7CSQhcgNhnglg");
	this.shape_32.setTransform(22.5125,27.525);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FE4B30").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_33.setTransform(21.7247,28.1076);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#6600FF").s().p("AjNC6QAJguAMgkQALglAWgoQAXgqBJhrIAMgRQAfgtAaghIDBCWQgcAhgkAjIgIAIQhFBDhCA8QhCA7hKASQgVAFgOAAQgkAAAGggg");
	this.shape_34.setTransform(17.3747,34.3701);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FF3300").s().p("AiLgMQAhgqAcgaQA7g5ArAAQA8AAAgAtQAYAgAAAfQAABBhXBmg");
	this.shape_35.setTransform(32.75,13.8);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#009933").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_36.setTransform(21.7247,28.1076);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#3399CC").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_37.setTransform(21.7247,28.1076);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#00AAE7").s().p("Aj4D4QAJgtALglQAMgkAVgoQAXgsBJhpQBNhwA1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZifCaQhEBDhCA8QhDA8hJASQgWAFgOAAQgkAAAHghg");
	this.shape_38.setTransform(21.7247,28.1076);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_27}]}).to({state:[{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_35},{t:this.shape_34}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7.2,0,54,62.8);


(lib.lowerLegLeft = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4B00BC").s().p("AiPBUIBwjPIAAABQAtBgCBAwIgCABIACgBIhxBjQgcADgWAAQhSAAgpgog");
	this.shape.setTransform(9.8,46.0429);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC33").s().p("ABCBXQiAgxguhfQAAgoAsAPQAhBdCHAhQAOAngZADIgWABIgFAAg");
	this.shape_1.setTransform(17.4911,39.5236);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666666").s().p("AglAlIAwhDIAAABIANgRIAOAKIgsA8IAAAAIgRAXg");
	this.shape_2.setTransform(12.55,48.8,0.8,0.8,8.229,0,0,-0.1,0.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("Ag0gaIAYghIBSBYIgXAfg");
	this.shape_3.setTransform(12.35,51.85,0.8,0.8,8.229,0,0,-0.1,0.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("Ag0gaIAYghIBSBYIgXAfg");
	this.shape_4.setTransform(15.3,48.95,0.8,0.8,8.229,0,0,0.1,0.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E52987").s().p("AiFB7IBAjbQAMgjALgQIA4AjQgEAJgBALQgDAgAjAVQAiAVAXAQQAWAPASgMIhgCCQgzARgoAAQgxAAgfgZg");
	this.shape_5.setTransform(10.301,44.7257,1,1,8.229);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_6.setTransform(31.2638,39.9079,0.9998,0.9998,18.6841);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_7.setTransform(25.6638,44.3579,0.9998,0.9998,18.6841);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_8.setTransform(20.8638,49.1079,0.9998,0.9998,18.6841);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DBAF00").s().p("AjeB6IAChAIB6h0IB5h2IALAIIAwBUQBLgRA0A1IAOAWIjbDIIhXgUIgyANIgDABQgWAJgRAAQgqAAgFg3g");
	this.shape_9.setTransform(17.1,39.6302);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#5C8BE8").s().p("AiPBLQAahQBJh0IC8CWIhsBaQgXADgUAAQhYAAgwgvg");
	this.shape_10.setTransform(8.675,49.0024);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#C6264E").s().p("Ahwg0QANgWAPgXIDFCjIgmAgg");
	this.shape_11.setTransform(15.5,42.15);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#841B50").s().p("AhlCRQhagRAMgCQAliVB4iWIDMCmIiyC1Qg7gUgugJg");
	this.shape_12.setTransform(20.2298,41.95);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#C9A100").s().p("AhkCvICzimIgPgVQgzg1hLARIguhTIgKgHIAmgkIALAIIAwBTQBKgRA0A1IAOAXIjaDIg");
	this.shape_13.setTransform(27.5,39.5);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#075C60").s().p("AjKBnIAChAIB6hzIBThRIAKAGIAuBTQBMgRAzA2IAPAWIi0ClIhWgUIgyANIgDAAQgWAJgRAAQgqAAgFg3g");
	this.shape_14.setTransform(15.1,41.4677);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#2E0075").s().p("AiGA4IBei4IAAABQAtBgCBAwIgCABIADgBIhyBjQgmANgdAAQhFAAgThJg");
	this.shape_15.setTransform(11.675,46.5358);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#DEF2E9").s().p("AgDAXIAAgSIgRAFIgCgHIAQgEIgMgLIAFgGIAKAKIAAgOIAHAAIAAASIARgFIACAIIgPADIALAMIgFAFIgKgKIAAAOg");
	this.shape_16.setTransform(28.8,34.9,1,1,13.9752,0,0,0.5,-0.5);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_17.setTransform(12.7,41.95,0.5,0.5,13.9726,0,0,0.1,0.1);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_18.setTransform(4.75,49,0.5,0.5,13.9726,0,0,0.1,0.1);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_19.setTransform(17.6,33.65,0.5,0.5,13.9726,0,0,0.1,0.1);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#009933").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_20.setTransform(29.598,41.5286,1,1,13.9752);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#009933").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_21.setTransform(24.3645,46.4092,1,1,13.9752);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#009933").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_22.setTransform(20.0043,51.5071,1,1,13.9752);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#DB2B00").s().p("AjeB6IAChAIB6h0IB5h2IALAIIAwBUQBLgRA0A1IAOAWIjbDIIhXgUIgyANIgDABQgWAJgRAAQgqAAgFg3g");
	this.shape_23.setTransform(17.1,39.6302);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#A01F80").s().p("AiNBtIBgjPQAQgiANgOIAzArQgFAIgDALQgHAfAfAaQAfAZAUATQAUATAUgKIhyB0QghAFgcAAQhIAAgkgmg");
	this.shape_24.setTransform(9.4,44.094);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#EA3332").s().p("ABCBXQiAgxguhfQAAgoAsAPQAhBdCHAhQAOAngZADIgWABIgFAAg");
	this.shape_25.setTransform(17.4911,39.5236);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#EA9200").s().p("AiPBUIBwjPIAAABQAtBgCBAwIgCABIACgBIhxBjQgcADgWAAQhSAAgpgog");
	this.shape_26.setTransform(9.8,46.0429);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1,p:{x:17.4911}},{t:this.shape}]}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_14},{t:this.shape_13}]},1).to({state:[{t:this.shape_1,p:{x:18.4911}},{t:this.shape_15}]},1).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_26},{t:this.shape_25}]},1).wait(1));

	// Layer_2
	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#4C4C4C").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_27.setTransform(32.4072,24.8283);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#2AD655").s().p("AivBqQARgrARgiQASghAcgkQAZghBEhHIC1COQhKAxhGAtQhLAvhLAFIgQABQg6AAAOgng");
	this.shape_28.setTransform(22.8778,35.1684);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#3D0096").s().p("AjDAhIAagcQBehhA/gqQBCguAtAIQA6AKAZAyQASAkgFAeQgPBWi3B/IgLAHg");
	this.shape_29.setTransform(42.2043,17.4224);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#AD0003").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_30.setTransform(32.4072,24.8283);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#D3A900").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_31.setTransform(32.4072,24.8283);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#55AA55").s().p("AjxDhQAFAAALglQAMgmAVgpQAVgpBHh0QBGh1A1g0QA7g5AtAAQA7AAAhAtQAXAgAAAfQAABZhoCCQg9BMh7CSQhcgNhnglg");
	this.shape_32.setTransform(34.5258,26.891,1,1,11.4255);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#C93B26").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_33.setTransform(32.4072,24.8283);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#DD2C00").s().p("Ah+g4QAYgVAVgOQBEguArAIQA7AKAYAyQASAkgFAeQgKA6hWBMg");
	this.shape_34.setTransform(48.0668,13.1224);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#5300D1").s().p("AjnCtQARgsARgiQARgiAcgkQAeglBahdQA9hBAxgoICdC8QgqAkg8AqQhPA2hKAwQhMAwhMAFIgQAAQg6AAAPgmg");
	this.shape_35.setTransform(27.5278,28.5434);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#007527").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_36.setTransform(32.4072,24.8283);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#287AA3").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_37.setTransform(32.4072,24.8283);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#0197BF").s().p("AkYDSQARgsARgiQARgiAcgkQAegmBahcQBdhiA/gqQBDguAtAIQA6AKAZAyQASAkgFAeQgPBXi4B+QhPA2hKAwQhMAwhMAFIgPAAQg7AAAPgmg");
	this.shape_38.setTransform(32.4072,24.8283);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_27}]}).to({state:[{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_35},{t:this.shape_34}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.7,0,67.5,61.2);


(lib.lowerArmRight = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgOBcQgRgEgGgJQgPhaAhhJQATgSAWAaQAIALAEAJQANAdgGAuQgHAzgQANQgNAKgMAAIgHgBg");
	this.shape.setTransform(42.4856,14.2139);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF2F5F").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_1.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF3399").s().p("ACqBvIgRgCIhJgIIgqgDQgagCgWAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQASAGCQAcIB6AXIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_2.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_3.setTransform(39.5158,9.8968,1,1,77.0315);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_4.setTransform(32.7158,7.4468,1,1,77.0315);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_5.setTransform(26.2158,5.7968,1,1,77.0315);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFCC00").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_6.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#6699FF").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_7.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A82366").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_8.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#065054").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_9.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#6600FF").s().p("AgOBcQgRgEgGgJQgPhaAhhJQATgSAWAaQAIALAEAJQANAdgGAuQgHAzgQANQgNAKgMAAIgHgBg");
	this.shape_10.setTransform(42.4856,14.2139);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF3300").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_11.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#009933").s().p("AgOBcQgRgEgGgJQgPhaAhhJQATgSAWAaQAIALAEAJQANAdgGAuQgHAzgQANQgNAKgMAAIgHgBg");
	this.shape_12.setTransform(42.4856,14.2139);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#AA2FE0").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_13.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#3399CC").s().p("ACxBuIhJgIQgzgGgoABQgmAAhCgOQgbgIgcgNQgbgOgYgpQgXgoAXgmQAVgnBXgBQAYAJEBAwQAkBPglBXIgOgCg");
	this.shape_14.setTransform(20.9824,11.1625);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#287AA3").s().p("AgeBTIgCAAQAkhWgjhQIADABIApAHQAHALAEAKQANAcgFAuQgHAzgZAMIgIABIgWgBg");
	this.shape_15.setTransform(43.4193,14.0696);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#00AAE7").s().p("ACqBvIgRgCIhJgIQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAYAIEEAxIAqAIQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_16.setTransform(23.35,10.6,1,1,0,0,0,0,-0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8},{t:this.shape}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_15},{t:this.shape_14}]},1).to({state:[{t:this.shape_16}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,46.8,23.5);


(lib.lowerArmLeft = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCA300").s().p("AgOBcQgRgEgGgJQgPhaAhhJQATgTAWAbQAIALAEAJQANAdgGAuQgHAzgQANQgNAKgMAAIgHgBg");
	this.shape.setTransform(42.6974,15.2166);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D12852").s().p("ACqBvIhagKQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAaAJEsA4QAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_1.setTransform(23.45,12,1,1,0,0,0,0,-0.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C12674").s().p("ACqBvIhagKIgxgEIgpgBQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQARAGCCAZICzAiQAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_2.setTransform(23.45,12,1,1,0,0,0,0,-0.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_3.setTransform(37.8286,9.7566,1,1,69.9646);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_4.setTransform(30.8286,8.1066,1,1,69.9646);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D70105").s().p("Ag2AQIARgfIBcAAIgRAfg");
	this.shape_5.setTransform(24.1786,7.4066,1,1,69.9646);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D6AA00").s().p("ACqBvIhagKQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAaAJEsA4QAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_6.setTransform(23.45,12,1,1,0,0,0,0,-0.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#065054").s().p("ACqBvIhagKQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAaAJEsA4QAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_7.setTransform(23.45,12,1,1,0,0,0,0,-0.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#6600FF").s().p("AgOBcQgRgEgGgJQgPhaAhhJQATgTAWAbQAIALAEAJQANAdgGAuQgHAzgQANQgNAKgMAAIgHgBg");
	this.shape_8.setTransform(42.6974,15.2166);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DD2C00").s().p("ACqBvIhagKQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAaAJEsA4QAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_9.setTransform(23.45,12,1,1,0,0,0,0,-0.6);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#287AA3").s().p("AC7BwIhagKQgzgGgoAAQgmABhCgOQgbgIgcgOQgbgNgYgpQgXgoAXgnQAVgmBXgBQAZAJETAzQAdBdgnBGIgHAAg");
	this.shape_10.setTransform(21.7599,12.6);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#206384").s().p("AgcBSQAnhGgchdIAZAFQAHALAEAJQANAdgFAuQgHAzgZAMIgHAAIgQAAg");
	this.shape_11.setTransform(44.0068,15.6444);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#017FA0").s().p("ACqBvIhagKQgzgFgnAAQgnAAhCgOQgbgHgcgOQgbgNgYgpQgXgoAXgnQAVgnBXAAQAaAJEsA4QAIALAEAJQANAcgGAvQgHAzgaAMIgHAAIgWgBg");
	this.shape_12.setTransform(23.45,12,1,1,0,0,0,0,-0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_12}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.1,1.4,46.9,23.1);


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
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#33CC33").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape.setTransform(12.5538,13.0071);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6600FF").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_1.setTransform(12.5538,13.0071);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#C40004").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_2.setTransform(12.5538,13.0071);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F12F5F").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_3.setTransform(12.5538,13.0071);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#3D9BA8").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_4.setTransform(12.5538,13.0071);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgWBcIAAg0IguAaIgWgnIAugbIgugaIAWgmIAuAaIAAg1IAsAAIAAA2IAvgbIAWAmIguAaIAuAbIgWAnIgvgbIAAA1g");
	this.shape_5.setTransform(12.0625,17.75,0.5,0.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FE4B30").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_6.setTransform(12.5538,13.0071);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#4400AA").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_7.setTransform(12.5538,13.0071);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF3300").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_8.setTransform(12.5538,13.0071);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#C4279D").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_9.setTransform(12.5538,13.0071);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF7C00").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_10.setTransform(12.5538,13.0071);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,25.1,26);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#28A328").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape.setTransform(12.5538,13.0071);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4B00BC").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_1.setTransform(12.5538,13.0071);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#AD0003").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_2.setTransform(12.5538,13.0071);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#DB2A56").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_3.setTransform(12.5538,13.0071);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#348691").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_4.setTransform(12.5538,13.0071);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#C93B26").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_5.setTransform(12.5538,13.0071);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#4400AA").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_6.setTransform(12.5538,13.0071);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#C44E00").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_7.setTransform(12.5538,13.0071);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#A01F80").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_8.setTransform(12.5538,13.0071);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DB6A00").s().p("AAECCIgigEQgJAAgmgLIgGgCQglgJgEg0QgEg3AdgSIAlgPQAKgEAJgFQAbgRAEgUQAFgaAEgIQAGgKAOgDQAOgCAJAPQASArgPAiQBnAFgaBNQgZBOgxAJIgqAAg");
	this.shape_9.setTransform(12.5538,13.0071);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,25.1,26);


(lib.feetLeft = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4B00BC").s().p("AgLBTQiVgEg9gXIAAgBIgBgMIAAgBQgCgxAcgmQAggsBWAGQBVAHBPAYQBPAZAeAZQAdAYAAAWQgBAXgHAFQgGAGgBADIgBAAQgjAEhEAAIh0gCg");
	this.shape.setTransform(22.3441,8.4674);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AAOAYQjEgEgdgWIgDgVIABgBQA8AXCWADQCfAEA7gGIgDAVQgRAEhLAAIhqgBg");
	this.shape_1.setTransform(21.575,16.5977);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.feetLeft, new cjs.Rectangle(0,0,44.7,19.2), null);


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


(lib.btns = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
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


(lib.body22 = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AjdAaIAAhUQD+BIC9gZIgHAlQhtAhhtAAQhtAAhtghg");
	this.shape.setTransform(30.7185,-4.7517,1,1,12.1907);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AjdAaIAAhUQD+BIC9gZIgHAlQhtAhhtAAQhtAAhtghg");
	this.shape_1.setTransform(28.5258,1.6874,1,1,-2.0016);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFCC00").s().p("AhbgLQALhHAsAPQAuBLBHgIQAeAig3AlQhdgQg2hCg");
	this.shape_2.setTransform(57.6544,4.7361);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF3399").s().p("AhlgMQARhFAUADQA2BEBvAQQAHAegtArQhngXg9hEg");
	this.shape_3.setTransform(58.016,4.5687);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#C40004").s().p("AhlgMQARhFAUADQA2BEBvAQQAHAegtArQhngXg9hEg");
	this.shape_4.setTransform(58.016,4.5687);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#6699FF").s().p("AiJgSQARhqBCAXQBFBwBrgLQAtAzhSA3QiMgYhShkg");
	this.shape_5.setTransform(57.6441,4.7626);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF9900").s().p("AAjBCIAZhBQALAAAKgBQAeAig3AlIgVgFgAg0AaIAkhCQAQATAUALIgjA6QgUgKgRgMgAhbgLIAAgBQAKg9AiAEIgmBBIgGgHg");
	this.shape_6.setTransform(57.6544,4.7397);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#3D9BA8").s().p("AgCAyIAjg6QATAJAVACIgZBBQgbgHgXgLgAhIgCIAmhBIALACQAJAPALAMIgkBCQgSgOgPgQg");
	this.shape_7.setTransform(56.375,4.5375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF9900").s().p("AiGBPIA1gnIA5A6QgWATgYASgAgbgEQAZgVAVgWIAwAwQgUAZgWAYgAA8hZQAVgWASgXIAkAgQgNAXgOAXIgGAJg");
	this.shape_8.setTransform(47.1625,24.4125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#3D9BA8").s().p("AiuB9IA2glIA/A4QgZATgcASgAhEAxQAdgWAagXIA0A3QgYAZgZAXgAAhgmQAWgUATgVIApApQgQAZgTAXgABxh9QAVgbASgbIAYAeQgNAdgPAbg");
	this.shape_9.setTransform(45.8,23.5);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF9900").s().p("AiFCbIAmgrIBMAmQgSAWgUAVgAg4BBQAWgbATgbIBGAfQgRAegUAdgAASglQARgaAOgaIA5AUQgKAcgMAbgABNiPQAMgZAKgYIAjAVQgFAZgGAXg");
	this.shape_10.setTransform(49.9625,29.775);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#3D9BA8").s().p("Ah1CUIAogvIBKAkQgRAZgUAYgAgkAvIAhgwIBCAVQgNAdgQAcgAAcg2QAPgbANgaIAtAUQgGAZgJAXIgBAGgABNidIALgcIAeAYIgFAZg");
	this.shape_11.setTransform(52.0875,26.225);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FF9900").s().p("AgPAjQgFgOgBgVQABgTAFgQQAHgOAIAAQAJAAAGAOQAGAQAAATQAAAVgGAOQgGAPgJAAQgIAAgHgPg");
	this.shape_12.setTransform(60.7421,60.1477,1,1,18.4242);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF9900").s().p("AgPAjQgFgOgBgVQABgTAFgQQAHgOAIAAQAJAAAGAOQAGAQAAATQAAAVgGAOQgGAPgJAAQgIAAgHgPg");
	this.shape_13.setTransform(66.4,28);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF9900").s().p("AiJgSQARhqBCAXQBFBwBrgLQAtAzhSA3QiMgYhShkg");
	this.shape_14.setTransform(57.6294,4.7363,0.9,0.9);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF3300").s().p("AhbgLQALhHAsAPQAuBLBHgIQAeAig3AlQhdgQg2hCg");
	this.shape_15.setTransform(57.6544,4.7361);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF3300").s().p("AjUAmQAVgVAVgRIATBbQgZATgaAVgAh9gmQAigaAggSIAdBkIAAAAQghAQgiAVgAAJhzQAkgMAjgDIAYBpIgPADQgXAEgXAIgACjgfIgLhdQAfAHAeARIAABIQgZgDgZAAg");
	this.shape_16.setTransform(25.475,4.4375);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#6600FF").s().p("AjdATQAXgTAXgRIAcBcQgbARgbAUgAhRAmIgdhkQAkgUAhgMIAiBnQgkALgkASIgCABgACigIIAAhIQAfASAdAbIgPAjQgWgFgXgDgAAdhuQAlgDAkAJIAKBeQgdAAgeAFg");
	this.shape_17.setTransform(30.5375,2.3981);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#DD2C00").s().p("AjWAEIAvgYIAVB0QgZAVgZAWgAh1gtIAmgSIAfBXQgYAQgXARgAghhSQAbgKAagJIAYBIQgaANgYAPgABKh0IAtgKIAPA6IgqARgACZiEQAagEAZgCIALAtQgaAHgZAIg");
	this.shape_18.setTransform(24.075,13.8625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#4400AA").s().p("AjYACIAygZIAWBnQgaASgZAVgAiAgoIAugTIAbBQIgqAagAgchOQAbgJAagGIASBBQgYAKgXAMgABGhoIAigGIALA3IgeAKgACbh0QAggCAeAAIgGAmIgtAKg");
	this.shape_19.setTransform(28.9625,11.5969);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_20.setTransform(53.475,71.0875,0.5,0.5);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_21.setTransform(64.725,25.5875,0.5,0.5);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_22.setTransform(49.225,16.0875,0.5,0.5);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_23.setTransform(18.475,65.5875,0.5,0.5);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_24.setTransform(46.475,54.0875,0.5,0.5);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_25.setTransform(29.225,31.5875,0.5,0.5);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#AA2FE0").s().p("AhbgLQALhHAsAPQAuBLBHgIQAeAig3AlQhdgQg2hCg");
	this.shape_26.setTransform(57.6544,4.7361);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#3399CC").s().p("Ai3gYQAWiOBZAfQBcCWCPgPQA8BEhuBJQi7gghtiFg");
	this.shape_27.setTransform(57.6588,4.7723);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FF9F03").s().p("AhjDEQCLjhAai9IAiARQAGDkh8DAg");
	this.shape_28.setTransform(52.1366,33.375);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FF9F03").s().p("AhbgLQALhHAsAPQAuBLBHgIQAeAig3AlQhdgQg2hCg");
	this.shape_29.setTransform(57.6544,4.7361);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape,p:{rotation:12.1907,x:30.7185,y:-4.7517}}]}).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_29},{t:this.shape_28},{t:this.shape,p:{rotation:-60.0031,x:48.4018,y:29.1435}}]},1).wait(1));

	// Layer_2
	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#B52347").s().p("ACGD0IAIgVQAiAJAlAIIgEAVQgngIgkgJgAiZB6QhDgtgxg3IAKgMQAwA0BAApQBvBJCgArIgIAUQifgrhuhKgAC5BYIAGgVIA1ANIgEAWIg3gOgAhkgqQgmgcggggIAJgOQAfAeAkAZQBrBMCfAuIgFAVQiggvhrhNgADbhKIADgVIAwAOIgDAWIgwgPgAgujRQgXgRgUgTIAJgPQASARAVARQBiBMCRAxIgDAVQiTgyhihPg");
	this.shape_30.setTransform(37.5625,42.1);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFCC00").s().p("AhYFzQAfg8AZg/IAIgVQAYhBAShHIAFgVQARhFALhIIADgWQARiFgCiSQAMAGAIAGQACCPgSCCIgDAWQgLBIgRBEIgFAWQgTBGgYBBIgIAVQgYA9geA5IgBADIgTgDg");
	this.shape_31.setTransform(52.4071,41.225);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F12F5F").s().p("ABgGGIABgDQAeg5AYg9QAkAKAnAHQABAxgSAhQgRAbgmABIg6gGgAkuDNQgZhWAqgpIAhggIAAABQAxA3BDAtQBuBKCfArQgZBAggA7Qj9gkh9iSgACfD5QAZhCAThGIA2AOQAXBKgyBAQgkgIgjgIgAiCCAQhAgpgvgzQAYhQBAghQAgAgAmAcQBrBOCgAvQgSBGgZBCQifgrhwhJgADQBcQARhFALhIIAwAPQAKBMghA/Ig1gNgAhNgjQgkgagfgdQAGgwAUgiQATghAcgPQAUATAWASQBiBPCTAxQgKBJgRBFQifguhrhMgADvhGQASiCgCiQIAIAHQAeAdAPBIQAPBIgkBsIgwgOgAgXjJQgVgRgTgRQAghNAqgjQAqgkAlgJQAkgKBGAcQAWAJAQAJQADCTgSCFQiRgxhhhMg");
	this.shape_32.setTransform(35.8273,39.5797);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFCC00").s().p("AjvhKIAWgoIHICdQgJAngMAhQkUgJi1i0g");
	this.shape_33.setTransform(27.325,71.6);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FF3399").s().p("AhOFbQATgnAQgpIAIgVQAZhCARhGIAGgVQAQhFALhIIADgWQARiFgCiTQAMAHAIAGQACCPgSCCIgDAWQgKBIgRBEIgGAVQgSBHgYBBIgIAVQgQAmgUAtg");
	this.shape_34.setTransform(53.4821,39.3375);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFCC00").s().p("ADyDVIAlhnIgNA+IgDAbIgCAQgAkWCGQANgUAJgKIBHhSIBYiXQAdgwAaglIASBbIAAAAIA5Epg");
	this.shape_35.setTransform(34.9125,35.1125);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#C40004").s().p("ACqFJIAAAAICOnMIAAACQAAAegWB4IhaEYIAkAMIgIAZgAkxDxQgGgSAAgSIAAgFIF1BPIAFADIhhoBIAYgdIByJDgAAsk1QAkgcAeAAQBlAAA0A6QAYAaAMAjIiJGwg");
	this.shape_36.setTransform(35.85,33.8125);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#6699FF").s().p("AiRE2QiHhAgZhNIGcBOIhxpDQANgQAOgNQAMgLALgJIB1IMICKmwQAIAYADAdQACAQAAARIiOHMIAAABIA6AIIgNAlQgdBPgbAAQiYAAiYhIgADHDlIBakXIgFAaIgOBLIglBnIASADIgEAkQgCARgJAfgAA9DQIl0hPQACgUAPgYIAGgKIE4AoIg5koIAAAAIgShcIAVgdIBhIAg");
	this.shape_37.setTransform(35.8625,40.975);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_38.setTransform(56.1952,59.2367,1,1,70.719);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#6699FF").s().p("Ag0A3QgWgXAAggQAAgfAWgXQAWgXAeAAQAfAAAWAXQAWAXAAAfQAAAggWAXQgWAWgfAAQgeAAgWgWg");
	this.shape_39.setTransform(56.3009,59.8353,1,1,70.719);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_40.setTransform(60.1998,42.5097,0.9996,0.9996,-43.99);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#6699FF").s().p("Ag0A2QgWgWAAggQAAgfAWgXQAWgWAeAAQAfAAAWAWQAWAXAAAfQAAAggWAWQgWAYgfAAQgeAAgWgYg");
	this.shape_41.setTransform(60.5905,42.0484,0.9996,0.9996,-43.99);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_42.setTransform(63.275,21.75);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#6699FF").s().p("Ag0A3QgWgXAAggQAAgfAWgXQAWgXAeAAQAfAAAWAXQAWAXAAAfQAAAggWAXQgWAWgfAAQgeAAgWgWg");
	this.shape_43.setTransform(63.85,21.85);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#6699FF").s().p("AkOgcIAlg8IBCgXIAjBLIBVgcIAhBAIBRgiIAZBAIA/gfIAgA2IBUgbIgJAmIgQAwg");
	this.shape_44.setTransform(28.55,68.9875);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#F12F5F").s().p("ABVE8Ig+AhIgYhBIhTAjIgghBIhVAbIgjhLIhDAYIBAhpIAig8QAohEAjhEIAohNQAvhfAigvQANgTAMgLQApgmAkgKQAlgJBFAcIAMAFIAUAJIAQAIIATANIABACQAdAdAGA7QAJBWguDYQgYBzgnCXIhUAbg");
	this.shape_45.setTransform(35.4663,37.1297);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FF9900").s().p("ACNBdIAGg7QAaAEAZABIgGA6QgagBgZgDgAAIBAIAVg6QAfALAgAHIACABIAAAAIgPA6QglgHgigMgAhpAMIAhgxQAYANAYAKIgdA1QgbgMgZgPgAjFg3IAcgpIApAbIgcAwQgVgQgUgSg");
	this.shape_46.setTransform(25.6625,72.0625);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#3D9BA8").s().p("ACvBsIAHg6QAdABAcgCQgIAjgJAUIgBAFIgKAAIgkgBgAA/BeIAOg6IAAgBQAbAHAaADIgGA7QgfgEgegGgAhGAyIAeg1QAaALAaAJIgUA6QgggLgegOgAitgKIAcgwQAcARAdAPIgiAxQgagQgZgRgAjvhEIATgjIADgFIAVAQIAKAHIgcApIgZgYg");
	this.shape_47.setTransform(27.325,70.9775);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FF9900").s().p("AgPAjQgFgOgBgVQABgTAFgQQAHgOAIAAQAJAAAGAOQAGAQAAATQAAAVgGAOQgGAPgJAAQgIAAgHgPg");
	this.shape_48.setTransform(64.7074,44.0813,1,1,11.2167);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#065054").s().p("ADDAoIAAhPIAgAAIAABPgACPAoIAAhPIAgAAIAABPgABaAoIAAhPIAgAAIAABPgAAlAoIAAhPIAgAAIAABPgAgPAoIAAhPIAfAAIAABPgAhEAoIAAhPIAgAAIAABPgAh4AoIAAhPIAgAAIAABPgAitAoIAAhPIAgAAIAABPgAjiAoIAAhPIAgAAIAABPg");
	this.shape_49.setTransform(29.955,65.1084,1,1,25.4382);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_50.setTransform(47.9,59.9,0.7559,0.7559,56.9445,0,0,0.1,-0.4);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_51.setTransform(34.75,53.7,0.7559,0.7559,56.9445,0,0,-0.2,-0.1);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_52.setTransform(22.1569,47.8443,0.7559,0.7559,56.9445);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_53.setTransform(53.45,47.9,0.7559,0.7559,56.9445,0,0,0.1,-0.2);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_54.setTransform(40.45,41.8,0.7559,0.7559,56.9445,0,0,-0.1,-0.2);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_55.setTransform(27.75,35.7,0.7559,0.7559,56.9445,0,0,-0.1,-0.3);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_56.setTransform(59.15,35.35,0.7559,0.7559,56.9445,0,0,-0.5,-0.9);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_57.setTransform(46.15,30.05,0.7559,0.7559,56.9445,0,0,0.3,-0.1);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_58.setTransform(33.1,23.75,0.7559,0.7559,56.9445,0,0,-0.2,-0.1);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_59.setTransform(64.65,23.9,0.7559,0.7559,56.9445,0,0,-0.1,-0.3);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_60.setTransform(51.65,17.8,0.7559,0.7559,56.9445,0,0,-0.2,-0.1);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#065054").s().p("AgEAZIg3APIAjgsIgPg3IAsAjIA3gPIgjAsIAPA3g");
	this.shape_61.setTransform(38.8569,11.9443,0.7559,0.7559,56.9445);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#0A8389").s().p("AB1GfQgHgBgFgDIjXhuIjQh+QgGgCgEgFQgEgGgBgGQAAgGACgFQAZgugLgdQgKgeAYhDQAYhGBYhMQBZhLAdgjQAegiBJg9QBLg8BTAnIAQAIIAAAAIAMAGIAMAHIAAABIAPAJQBOAyAKBdQAKBdgZDWQggCNgiA4QgmA9gdAIQgcAJgUAwQgCAEgFADQgEADgGAAIgBAAg");
	this.shape_62.setTransform(36.7803,40.4305,1,1,-2.7042);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FF3300").s().p("ABgk+IATABQg2FCh+E6IgTABQB3kzA9lLgAhyiSIAhhPIBXAkIggBPg");
	this.shape_63.setTransform(50.675,43.9);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FF3300").s().p("ABtE2IAAgDQAeg5AZg9IAIgUQAiAJAlAHIgFAWQACAxgTAgQgQAbgmABIg6gGgAkiB9QgYhWApgnIAhghIABABIAKgLQAwAyBAAqQBvBICfArIgIAVQgZA/gfA7Qj9gkh+iSgADXAhIAGgVQARhEAKhIIADgWIAxAOIgDAWQAKBNghA+IgEAWIg3gOgAhGhhQgmgcgggfIAJgOQAGgwATghQATgiAcgPIAIgPQATASAVAQQBiBNCRAwIgDAVQgLBKgQBEIgGAVQifguhrhPg");
	this.shape_64.setTransform(34.5782,47.5625);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#AA2FE0").s().p("AhYFzQAfg8AZg/IAIgVQAYhBAShHIAFgVQARhFALhIIADgWQARiFgCiSQAMAGAIAGQACCPgSCCIgDAWQgLBIgRBEIgFAWQgTBGgYBBIgIAVQgYA9geA5IgBADIgTgDg");
	this.shape_65.setTransform(52.4071,41.225);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#009933").s().p("AB8E6QAZhBAThHIA2AOQAXBLgxA/QglgHgjgJgAilDCQhAgpgvg0QAYhQBBggQAfAfAmAbQBsBPCfAvQgSBHgZBBQifgqhwhJgADMgFQASiCgCiPIAIAHQAeAdAPBHQAPBIgkBrIgwgNgAg6iIQgVgQgTgSQAghMArgkQApgjAlgKQAkgJBGAcQAWAJARAIQACCTgRCFQiSgwhhhNg");
	this.shape_66.setTransform(39.3241,33.0297);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#AA2FE0").s().p("AjvhKIAWgoIHICdQgJAngMAhQkUgJi1i0g");
	this.shape_67.setTransform(27.325,71.6);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#C4279D").s().p("ABiGJIC3lMQgHAmgKAlIiNEBIgZAAgAAbGCIgQgCIEgoLIABAfIgBAOIkJHhIgHgBgAhIFsIFcp5IACAFIAHAYIlQJiIgVgGgAiXFNIgFgDIF5qsIAEAEIAMAMIl1KmIgPgHgAjaEkIgOgLIFzqhIAWAFIl3KqIgEgDgAkmDcIgFgGIEhoLIAVgYQAUgVAQgOIlLJYIgKgMg");
	this.shape_68.setTransform(37.5762,39.7875);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FF33CC").s().p("ACKGLICNkBQgRBFgaBBQgTAvgPAdQgaAvgTAAIgTAAgAAxGFIEJnhQgBAsgHAwQgEAggGAeIi3FMQghgBgfgEgAATGAQgcgFgbgHIFQpiIACAFQAJAmADAtIAAANIkgIKIgHgBgAh0FYIgFgDIF1qlIAEAFQAUAZAOAjIABAEIlcJ5QgfgKgcgMgAiuE5IgSgMIgHgFIF3qpIAIADQALAEAJAFQARAJAPAMIl5KsIghgTgAj4EBIgQgRIgFgGIFLpYIAQgOQATgOALAAIADAAQAWAAAVADIlzKiQgRgNgOgNgAkfDUQgQgXgGgTQgEgMAAgKQAAgvC7j2QBNhmA1g8IkgILIgDgEg");
	this.shape_69.setTransform(36.0875,39.6);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#C4279D").s().p("AjvhKIAWgoIHICdQgJAngMAhQkUgJi1i0g");
	this.shape_70.setTransform(27.325,71.6);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FF9F03").s().p("AjvhKIAWgoQDkCZDkAEQgJAngMAhQkUgJi1i0g");
	this.shape_71.setTransform(27.325,71.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30}]}).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_33},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35}]},1).to({state:[{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38}]},1).to({state:[{t:this.shape_47},{t:this.shape_46}]},1).to({state:[{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64}]},1).to({state:[{t:this.shape_70},{t:this.shape_69},{t:this.shape_68}]},1).to({state:[{t:this.shape_71}]},1).wait(1));

	// Layer_1
	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#666666").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9IHICeQhHEZioAAQgQAAgRgDg");
	this.shape_72.setTransform(24.6356,82.1121);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#F12F5F").s().p("AksDdQAagwAhg4QBSiMBDiGQBCiGAogmQApgmAkgJQAlgKBFAcQAyAUASARQAdAdAGA7QAOCKiVGyIgJAog");
	this.shape_73.setTransform(35.6688,37.9547);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#33FF66").s().p("AkxDxIAKgTIAthQIGrAbIAgA3IgnB0IgIAmgAETk2IidClIimhVQAohHAbgbQApgmAkgJQAlgKBFAcQAyAUASARIAEAFIADADQAXAdAFAzQAEAqgKBFg");
	this.shape_74.setTransform(35.1692,37.8547);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#6600FF").s().p("AhLHkQjPghgjhpQgkhpAnhVQASgpAbgyIHTCJIAAACQhHEbioAAQgQAAgSgDgADVgGImrgbIAOgYQBTiNBCiGQAVgpASghICnBVICcilIAYC9QgRBvg4C3IgRAzg");
	this.shape_75.setTransform(31.5231,55.4621);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#C40004").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9IHICeQhHEZioAAQgQAAgRgDg");
	this.shape_76.setTransform(24.6356,82.1121);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFCC00").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9IHICeQhHEZioAAQgQAAgRgDg");
	this.shape_77.setTransform(24.6356,82.1121);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#66CC66").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9QDRDID3gqQhHEZioAAQgQAAgRgDg");
	this.shape_78.setTransform(24.6356,82.1121);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#F564AD").s().p("AksDaQAagwAhg5QBSiMBDiFQBCiGAogmQApgmAkgKQAlgJBFAcQAyAUASARQAdAdAGA7QAOCKiVGxIgJApQgrAHgqAAQjGAAitilg");
	this.shape_79.setTransform(35.6688,38.3196);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FE4B30").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9IHICeQhHEZioAAQgQAAgRgDg");
	this.shape_80.setTransform(24.6356,82.1121);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#6600FF").s().p("AhPIGQjPghgjhpQgkhpAnhWQAWgwAhg9QAagwAhg3QBTiNBCiGQBCiGApgmQAogmAlgJQAkgKBGAcQAxAUASARQAeAdAGA7QANCKiUGyQgEAVgPAqQg+EEikAAQgSAAgTgDg");
	this.shape_81.setTransform(31.9043,52.0765);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#009933").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9IHICeQhHEZioAAQgQAAgRgDg");
	this.shape_82.setTransform(24.6356,82.1121);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#3399CC").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9IHICeQhHEZioAAQgQAAgRgDg");
	this.shape_83.setTransform(24.6356,82.1121);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#00AAE7").s().p("AgGDZQjPgggkhpQgjhoAnhWQAWgwAhg9QDfC6DpgcQhHEZioAAQgQAAgRgDg");
	this.shape_84.setTransform(24.6356,82.1121);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FD3736").s().p("AksDcQAagxAhg4QBSiMBDiFQBCiGAogmQApgmAkgKQAlgJBFAcQAyAUASARQAdAdAGA7QAOCKiVGxIgJApQgeADgfAAQjJAAjCihg");
	this.shape_85.setTransform(35.6688,38.1372);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_73},{t:this.shape_72}]}).to({state:[{t:this.shape_75},{t:this.shape_74}]},1).to({state:[{t:this.shape_73},{t:this.shape_76}]},1).to({state:[{t:this.shape_73},{t:this.shape_77}]},1).to({state:[{t:this.shape_79},{t:this.shape_78}]},1).to({state:[{t:this.shape_73},{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_73},{t:this.shape_82}]},1).to({state:[{t:this.shape_73},{t:this.shape_83}]},1).to({state:[{t:this.shape_85},{t:this.shape_84}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-15.2,78.1,119.4);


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
	this.shape.graphics.f("#CDC0A9").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape.setTransform(1383.225,33.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E7D8BF").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_1.setTransform(963.975,33.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3E7C9").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_2.setTransform(293.3,33.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FDF3D1").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_3.setTransform(544.825,33.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#92742E").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_4.setTransform(1131.675,33.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#996D17").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_5.setTransform(880.15,33.75);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#3C1A0F").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_6.setTransform(1467.075,33.75);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#523115").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_7.setTransform(1215.525,33.75);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#68341B").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_8.setTransform(712.475,33.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#66390D").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_9.setTransform(460.975,33.75);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#663300").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_10.setTransform(209.5,33.75);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FEB4B5").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_11.setTransform(1047.825,33.75);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FEBEBF").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_12.setTransform(796.325,33.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFEAEA").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_13.setTransform(1550.925,33.75);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#996600").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_14.setTransform(125.7,33.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#DFC0CC").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_15.setTransform(1299.375,33.75);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#D5B7BA").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_16.setTransform(628.65,33.75);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F1CFD4").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_17.setTransform(377.125,33.75);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFDBDC").s().p("AmiFSIAAqjINFAAIAAKjg");
	this.shape_18.setTransform(41.9,33.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.base, new cjs.Rectangle(0,0,1592.9,67.5), null);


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
	this.instance = new lib.tarmac();
	this.instance.setTransform(97.15,27.9,1,1,0,0,0,71.2,27.9);

	this.instance_1 = new lib.tarmac();
	this.instance_1.setTransform(97.15,27.9,1,1,0,0,0,71.2,27.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_2
	this.instance_2 = new lib.Symbol7();
	this.instance_2.setTransform(492.9,178.75,1,1,0,0,0,492.9,188.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tarmacall, new cjs.Rectangle(0,-10,1200,433.3), null);


(lib.Symbol2copy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_18
	this.instance = new lib.Symbol16copy();
	this.instance.setTransform(913.5,83.7,1.8539,1.8539,0,0,0,17.2,30.7);

	this.instance_1 = new lib.Symbol16copy();
	this.instance_1.setTransform(161.1,94.55,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer_1
	this.instance_2 = new lib.tarmacall();
	this.instance_2.setTransform(469.4,377.25,1,1,0,0,0,469.4,182.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer_17
	this.instance_3 = new lib.Symbol16copy();
	this.instance_3.setTransform(804.15,68.3,1.8539,1.8539,0,0,0,17.2,30.7);

	this.instance_4 = new lib.Symbol16copy();
	this.instance_4.setTransform(396.35,116.8,1.8539,1.8539,0,0,0,17.2,30.7);

	this.instance_5 = new lib.Symbol16copy();
	this.instance_5.setTransform(1017.75,81.95,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Layer_16
	this.instance_6 = new lib.Symbol16();
	this.instance_6.setTransform(115.5,94.25,1,1,0,0,0,17.1,30.6);

	this.instance_7 = new lib.Symbol16();
	this.instance_7.setTransform(83.05,99.65,1,1,0,0,0,17.1,30.6);

	this.instance_8 = new lib.Symbol16();
	this.instance_8.setTransform(1057.3,62.65,1,1,0,0,0,17.1,30.6);

	this.instance_9 = new lib.Symbol16();
	this.instance_9.setTransform(1100.55,62.65,1,1,0,0,0,17.1,30.6);

	this.instance_10 = new lib.Symbol16();
	this.instance_10.setTransform(1079.4,55.65,1,1,0,0,0,17.1,30.6);

	this.instance_11 = new lib.Symbol16();
	this.instance_11.setTransform(427.9,61.85,1,1,0,0,0,17.1,30.6);

	this.instance_12 = new lib.Symbol16();
	this.instance_12.setTransform(486.8,85,1,1,0,0,0,17.1,30.6);

	this.instance_13 = new lib.Symbol16();
	this.instance_13.setTransform(468.35,74.55,1,1,0,0,0,17.1,30.6);

	this.instance_14 = new lib.Symbol16();
	this.instance_14.setTransform(445.05,61.85,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Layer_14
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#E5E5E5","#D8E5CF","#FFFFFF"],[0,0,1],0,-60.3,0,60.4).s().p("EhdvAJcIAAwGQBWAQCbAVQE6ArFXAVQRbBHPfjAQPfjAKeAsQKeArEgA8IFsBMQBFATCMATQE6ArNWgYQNWgYOthhQOthiI6AOQI6AODrAhQDqAgEiA7IAAQFg");
	this.shape.setTransform(600,139.7482);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_15
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#C0D6F8","#ECFFFD"],[0,1],-4,-202.2,-4,31.5).s().p("EhdvAXxMAAAgvhMC7fAAAMAAAAvhg");
	this.shape_1.setTransform(600,21.275);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2copy, new cjs.Rectangle(0,-130.8,1200,748.5999999999999), null);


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

	// Symbol 16 copy
	this.instance = new lib.Symbol16copy();
	this.instance.setTransform(913.5,41.7,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Symbol 16 copy
	this.instance_1 = new lib.Symbol16copy();
	this.instance_1.setTransform(161.1,52.55,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// tarmacall
	this.instance_2 = new lib.tarmacall();
	this.instance_2.setTransform(469.4,350.85,1,1,0,0,0,469.4,182.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Symbol 16 copy
	this.instance_3 = new lib.Symbol16copy();
	this.instance_3.setTransform(804.15,26.3,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Symbol 16 copy
	this.instance_4 = new lib.Symbol16copy();
	this.instance_4.setTransform(396.35,74.8,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Symbol 16 copy
	this.instance_5 = new lib.Symbol16copy();
	this.instance_5.setTransform(1017.75,39.95,1.8539,1.8539,0,0,0,17.2,30.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Symbol 16
	this.instance_6 = new lib.Symbol16();
	this.instance_6.setTransform(115.5,52.25,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Symbol 16
	this.instance_7 = new lib.Symbol16();
	this.instance_7.setTransform(83.05,57.65,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Symbol 16
	this.instance_8 = new lib.Symbol16();
	this.instance_8.setTransform(1057.3,20.65,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// s1
	this.instance_9 = new lib.Symbol16();
	this.instance_9.setTransform(1100.55,20.65,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// s2
	this.instance_10 = new lib.Symbol16();
	this.instance_10.setTransform(1079.4,13.65,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// s3
	this.instance_11 = new lib.Symbol16();
	this.instance_11.setTransform(427.9,19.85,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// s4
	this.instance_12 = new lib.Symbol16();
	this.instance_12.setTransform(486.8,43,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// s5
	this.instance_13 = new lib.Symbol16();
	this.instance_13.setTransform(468.35,32.55,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// s6
	this.instance_14 = new lib.Symbol16();
	this.instance_14.setTransform(445.05,19.85,1,1,0,0,0,17.1,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// s7
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#E5E5E5","#D8E5CF","#F9F9F9"],[0,0,1],0,-60.3,0,60.4).s().p("EhdvAJcIAAwGQBWAQCbAVQE6ArFXAVQRbBHPfjAQPfjAKeAsQKeArEgA8IFsBMQBFATCMATQE6ArNWgYQNWgYOthhQOthiI6AOQI6AODrAhQDqAgEiA7IAAQFg");
	this.shape.setTransform(600,97.7482);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// s8
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#C0D6F8","#ECFFFD"],[0,1],-4,-202.2,-4,31.5).s().p("EhdvAXxMAAAgvhMC7fAAAMAAAAvhg");
	this.shape_1.setTransform(600,-20.725);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,-172.8,1200,764.2), null);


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

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_2
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(1194,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sky, new cjs.Rectangle(0,-172.8,2394,764.2), null);


(lib.skiFeetLeft = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_2
	this.instance = new lib.feetLeft();
	this.instance.setTransform(79.5,9.35,1,1,0,0,0,21.7,9.6);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AALAfIAPgyQAEgBAKADQAJACAGAHIgWAtgAg2AOIANgyIAQACIAOAEIgVAxg");
	this.shape.setTransform(93.475,6.4708);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("ACWAYIAAgMIgLgBIAAAMIgugCIAAgLIgLgBIAAAMIgpgCIAAgLIgLgBIAAALIgpgCIABgKIgLgBIAAALIgqgCIAAgKIgKgBIgBALIgpgCIAAgKIgKAAIgBAJIgogCIAAgJIgLAAIAAAJIgmgCIgDgBIgDgeIAAAAIABgBIASACIGoATIAAABIgCABIgOAcg");
	this.shape_1.setTransform(80.525,17.1375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E52987").s().p("AjUA+IgSgDIgBgBIgBgLIAAgCQgCgwAdgnQAggsBWAHQBVAGBsAdQBtAdAMAYQAMAagMAVQgMAVgEAEg");
	this.shape_2.setTransform(81.5926,8.5707);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CCCCCC").s().p("AgLAMQgFgFAAgHQAAgGAFgFQAFgFAGAAQAHAAAFAFQAEAFAAAGQAAAHgEAFQgFAFgHAAQgGAAgFgFg");
	this.shape_3.setTransform(70.85,7.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CCCCCC").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_4.setTransform(94.875,5.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#CCCCCC").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_5.setTransform(98.575,8.875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#6A6A6A").s().p("AgjAIIABgTIDkALQALgDAIgDIgCAagAjTgBIABgSIBCADIgBARg");
	this.shape_6.setTransform(87.45,19.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#C40004").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_7.setTransform(87.8892,9.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#5682D8").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_8.setTransform(87.8892,9.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#841B50").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_9.setTransform(87.8892,9.2);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#C9A100").s().p("AgLAMQgEgFAAgHQAAgGAEgFQAFgFAGAAQAHAAAFAFQAEAFABAGQgBAHgEAFQgFAFgHAAQgGAAgFgFg");
	this.shape_10.setTransform(70.85,7.3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#C9A100").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_11.setTransform(94.875,5.975);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#C9A100").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_12.setTransform(98.575,8.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D1A729").s().p("AAOAYQjEgEgdgWIgDgVIABgBQA8AXCWADQCfAEA7gGIgDAVQgRAEhLAAIhqgBg");
	this.shape_13.setTransform(82.625,17.2977);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#2E0075").s().p("AgJBTQiWgEg8gXIgBgBIgBgMIAAgBQgCgxAdgmQAggsBWAGQBUAHBQAPQBQAPAbAiQAaAgABAaQAAAagFADIgGAFIgCABQgiAEhEAAIh0gCg");
	this.shape_14.setTransform(83.2207,9.1674);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#009933").s().p("AgLAMQgEgFAAgHQAAgGAEgFQAFgFAGAAQAHAAAFAFQAEAFABAGQgBAHgEAFQgFAFgHAAQgGAAgFgFg");
	this.shape_15.setTransform(70.85,8.3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#009933").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_16.setTransform(94.875,6.975);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#009933").s().p("AgqAPIA5grIAcAOIg3Arg");
	this.shape_17.setTransform(98.575,9.875);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#DB2B00").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_18.setTransform(87.8892,9.2);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#84196A").s().p("AjUA+IgSgDIgBgBIgBgLIAAgCQgCgwAdgnQAggsBWAHQBVAGBsAdQBtAdAMAYQAMAagMAVQgMAVgEAEg");
	this.shape_19.setTransform(81.5934,8.5832);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#EFF2E9").s().p("ACWAYIAAgNIgLAAIAAANIgugDIAAgMIgLAAIAAALIgpgBIAAgLIgLgBIAAALIgogBIAAgLIgLgBIAAALIgqgCIAAgLIgKAAIAAALIgqgDIAAgKIgKAAIAAAKIgpgCIAAgJIgLAAIAAAJIgmgCIgDgBIgDgeIAAAAIABgCIASADIGoAUIgCABIgOAcg");
	this.shape_20.setTransform(80.525,17.15);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#EA9200").s().p("AgLBTQiVgEg9gXIAAgBIgBgMIAAgBQgCgxAcgmQAggsBWAGQBVAHBPAYQBPAZAeAZQAdAYAAAWQgBAXgGAFQgHAGgBADIgBAAQgjAEhEAAIh0gCg");
	this.shape_21.setTransform(76.8439,9.4674);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFCC00").s().p("AAOAYQjEgEgdgWIgDgVIABgBQA8AXCWADQCfAEA7gGIgDAVQgRAEhLAAIhqgBg");
	this.shape_22.setTransform(76.075,17.5977);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_6},{t:this.shape_8}]},1).to({state:[{t:this.shape_6},{t:this.shape_9}]},1).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10}]},1).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_6},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_20},{t:this.shape_19}]},1).to({state:[{t:this.shape_22},{t:this.shape_21}]},1).wait(1));

	// Layer_1
	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#E5BB00").s().p("AtCgeIAAgZIWyBdQBvgEAfgQQA7gdAKgyQADBDhIAlQgfAQhvADg");
	this.shape_23.setTransform(81.0081,22.25);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#1A3587").s().p("AtDgCIAAgGIBJhRIVqBYQDEAMAQgiIgCAPQgKAxg6AeQgfAQhvAEg");
	this.shape_24.setTransform(81.075,16.95);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#E5E553").s().p("AFWBFIBAhXIC9AMQArACAjABIA8BHQgiAOhoADgAkgAdIBMhXID5AQIA+BggArcABIBthVIBvAHIAiBeg");
	this.shape_25.setTransform(83.7125,17.4875);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#E5BB00").s().p("AtCgeIAAgZICEAJID9AQIC+AMIGEAYIDzAQID8AQQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_26.setTransform(80.7581,22.25);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#29E55D").s().p("ACABDIg+hgIFxAYIhABYgAK+AKQB5ABANgaIgCAPQgEAUgNASQgSAYghARIgFACgAnBAeIgiheIEsAUIhMBWgAtDAFIAAgFIBJhRICoAKIhtBVg");
	this.shape_27.setTransform(80.825,16.15);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#D70105").s().p("AKCBUQgWgZgXggIgdgnIA0ADIAaAkQAYAgAWAZIABACIgRABgAGoBHIACgDQAig3AggeIAwADQggAdghA1IgDAFgAkKAaQApg2AmggIAvADQgkAggoAzIgCACIAAABgAmtAQIgFgPQgLgngKgnIAzADQAJAmAMAlIAEAPIABADgAq0AAIAbgXQAsglAjgaIAuAEQgiAYgpAjIgbAXIgDACg");
	this.shape_28.setTransform(78.4,17.6);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#E5BB00").s().p("AtCgeIAAgZIBbAGIAvADIDYAOIAzADIBwAHIAwADIKCApIAwACICqALIAhADIASgBQBZgEAfgNIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgZANhOAFIgnABg");
	this.shape_29.setTransform(83.5081,22.5);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#E5B700").s().p("AKABZQgWgagXgfIgagkIA3ADQArACAjABQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgFACQgeANhZAEIgCgBgAGkBOIAEgGQAgg0AggdIAcABIAdAoQAXAfAWAagAkOAiIABgBIABgCQAog0AkggIJ5ApQghAdgiA3IgCADgAmuAYIgBgEIgEgOQgMglgIgmIDYANQglAhgqA2gAq5AHIADgDIAbgXQAqgiAhgZIBVAFQAKAoAMAnIAEAOgAtDgBIAAgHIBJhRIB8AIQgjAZgsAlIgbAXg");
	this.shape_30.setTransform(83.575,17.1625);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_31.setTransform(148.5,20.3,0.7,0.811,0,30.352,0,1.2,-0.1);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_32.setTransform(134.95,20.05,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_33.setTransform(121.95,19.55,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_34.setTransform(53.95,14.8,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_35.setTransform(37.2,14.05,0.7,0.811,0,30.352,0,0.4,-0.1);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#6699FF").s().p("AgPALIgcgRIAhgEIAIggIANAeIAhgDIgYAWIAMAfIgdgQIgYAVg");
	this.shape_36.setTransform(20.3,13.35,0.7,0.811,0,30.352,0,0.3,0);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#E5BB00").s().p("AtCgeIAAgYIWyBcQBogEAigOIAEgCQAigRARgXQANgSAFgVQABAVgGASQgNAkgoAYIgLAFQgfAQhvAEg");
	this.shape_37.setTransform(81.0071,22.25);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#DB2A56").s().p("AtDgBIAAgHIBJhRIVqBYQArACAjABQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgEACQgiAOhoAEg");
	this.shape_38.setTransform(81.075,16.95);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#57D657").s().p("AtDgBIAAgHIBJhRIVqBYQArACAjABQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgEACQgiAOhoAEg");
	this.shape_39.setTransform(81.075,16.95);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#08686D").s().p("AgmBeIhvgFIhBgDIgGgBQgOhDAqhBIBigOQAxgJAmgiIDMCOQAxApgmAUQgHADgLADg");
	this.shape_40.setTransform(87.8892,9.2);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#6A6A6A").s().p("AgjAIIABgTIDkALQALgDAIgDIgCAagAjTgBIABgSIBCADIgBARg");
	this.shape_41.setTransform(87.45,19.775);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#C9A100").s().p("AFWBFIBAhXIC9ALQArADAjABIA8BGQgiAPhoADgAkgAdIBMhXID5AQIA+BggArcAAIBthUIBvAHIAiBeg");
	this.shape_42.setTransform(83.975,17.5);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#E5BB00").s().p("AtCgeIAAgYICEAIID9AQIC+ANIGEAXIDzAPID8ARQBogEAigOIAEgCQAigRARgXQANgSAFgVQABAVgGASQgNAkgoAYIgLAFQgfAQhvAEg");
	this.shape_43.setTransform(81.0071,22.25);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#E0422A").s().p("ACABDIg+hfIFxAXIhABXgAK+AKQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgEACgAnBAeIgihdIEsATIhMBXgAtDAGIAAgGIBJhRICoALIhtBUg");
	this.shape_44.setTransform(81.075,16.15);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#5900E0").s().p("AJEBEQgigkgIgEQgZgNglAMIggANQglADgSgfIgLgbIFBAUQgIAGgKALQgkAogSALQgMAHgLAAQgNAAgLgMgAkFAkQAegjANAAIAeADQAiAFASAKQAQAIAkgTQArgTAXABQAXABAigBQAaADAVAaQAUAaAegFQAQgDAagIQAWAAAXAHQATAGAlAcgAm2gPQghgggLgDQgUgEgfATQgQAKgLAKQgDAPiHAFIAAgDIBIhRIFKAVQgMAJgMANQgoAogXAEIgHAAQgYAAgYgXg");
	this.shape_45.setTransform(69.9375,16.1257);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#E02C00").s().p("ACOAxQglgdgSgFQgYgIgVAAQgaAJgQACQgeAGgUgaQgUgbgbgCQgiABgYgBQgXgBgqAUQglASgPgIQgTgJgigFIgegDQgMAAgfAiIm1gbIAAgDQCIgGACgPQAMgKAPgKQAfgUAVAFQALACAgAhQAcAcAcgEQAXgEAngpQANgNALgJIKjArIAKAcQASAeAmgDIAggNQAkgLAZALQAIAEAjAlQATAVAbgRQASgKAlgpQAJgJAJgHIA9AFQArACAjABQB5ACANgcIgCAPQgEAVgNARQgSAYghARIgFACQghAPhoADg");
	this.shape_46.setTransform(83.575,18.25);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#CEA800").s().p("AtCgeIAAgZIG1AcIIcAiIHhAfQBpgEAhgOIAEgCQAigRARgXQAOgSAEgVQABAVgGASQgNAjgoAYIgLAGQgfAQhvADg");
	this.shape_47.setTransform(83.5081,22.5);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#9328C1").s().p("AtDgBIAAgHIBJhRIVqBYQArACAjABQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgEACQgiAOhoAEg");
	this.shape_48.setTransform(81.075,16.95);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#D82BAD").s().p("AHJA/IgBgGIAAgEQACgJAIgGQALgIAPAAQAPAAALAIQALAIAAALIgBAFIgBAGgABuApIgGgDQgNgGAAgJQAAgIAHgFIAGgDQAOgHASAAQASAAANAHQAMAFACAIIAAADQAAAJgOAGQgGAEgJACgAkGASIgBgHQAAgUAjgOIAFgCQAogOA4AAQA5AAAoAOIARAIQAWAMAAAQQAAANgNAKgAJbAXQgdgIgBgKQAAgEAGgDQAGgGASgEQAPgDAQgCIAxADIBFAEQAVAGADAGIABADQAAAKgfAIQgdAHgqAAQgqAAgegHgADlACQgPgGgJgHQgJgKAAgLQAAgHAEgGIDiAPQgBANgPALQgHAFgLADQgiAPgvABQgvgBgjgPgAsIgPIAAgGIAOgPIACAAQAxgQBEAAQBKAAA0ASIAKAEQAlAPAEAUgAm8gTQgIgFgCgEQgEgFAAgGQAAgMAOgIQANgHAUAAQATAAANAHQAOAIAAAMQAAAHgFAFQgDAFgGADQgNAHgTABQgUgBgNgHg");
	this.shape_49.setTransform(75.15,18.5);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#E5BB00").s().p("AtCgeIAAgZIE1AVIDMAMIEDARIBxAGIAqADIExATIBGAFICcAKQBogEAigOIAEgCQAigRARgXQANgSAFgVQABAVgGASQgNAkgoAYIgLAFQgfAQhvADg");
	this.shape_50.setTransform(81.0071,22.5);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#2B82AD").s().p("AHNBRIABgGIABgFQAAgLgLgIQgLgIgPAAQgPAAgLAIQgIAGgCAJIAAAEIABAGIkxgTQAJgCAGgEQAOgGAAgJIAAgDQgCgIgMgFQgNgHgSAAQgSAAgOAHIgGADQgHAFAAAIQAAAJANAGIAGADIhygHQAOgKAAgNQAAgRgXgLIgRgIQgogOg5AAQg4AAgoAOIgFACQgjANAAAVIABAHIjMgNQgEgUglgPIgKgEQg0gShKAAQhEAAgxAQIgCAAIA7hCIOHA5QgEAGAAAHQAAALAJAJQAJAHAPAHQAjAPAvABQAvgBAigPQALgEAHgFQAPgKABgNIDQANQgQACgPACQgSAEgGAGQgGAEAAAEQABAKAdAIQAeAHAqAAQAqAAAdgHQAfgIAAgKIgBgDQgDgHgVgGIAJAAQB6ABAMgaIgBAPQgFAUgNASQgSAYghARIgEACQgiAOhoAEgAn+guQgOAIAAAMQAAAGAEAFQACAEAIAFQANAGAUABQATgBANgGQAGgDADgEQAFgGAAgHQAAgMgOgIQgNgHgTAAQgUAAgNAHg");
	this.shape_51.setTransform(81.75,17.2);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#0197BF").s().p("AFWBFIBAhXIC9ALQArADAjABIA8BGQgiAPhoADgAkgAdIBMhXID5AQIA+BggArcAAIBthUIBvAHIAiBeg");
	this.shape_52.setTransform(83.975,17.5);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#EA3332").s().p("ACABDIg+hfIFxAXIhABXgAK+AKQB5ACANgbIgCAPQgEAUgNASQgSAYghARIgEACgAnBAeIgihdIEsATIhMBXgAtDAGIAAgGIBJhRICoALIhtBUg");
	this.shape_53.setTransform(81.075,16.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_24},{t:this.shape_23}]}).to({state:[{t:this.shape_27},{t:this.shape_26},{t:this.shape_25}]},1).to({state:[{t:this.shape_30},{t:this.shape_29},{t:this.shape_28}]},1).to({state:[{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31}]},1).to({state:[{t:this.shape_39},{t:this.shape_37}]},1).to({state:[{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40}]},1).to({state:[{t:this.shape_47},{t:this.shape_46},{t:this.shape_45}]},1).to({state:[{t:this.shape_48},{t:this.shape_37}]},1).to({state:[{t:this.shape_51},{t:this.shape_50},{t:this.shape_49}]},1).to({state:[{t:this.shape_53},{t:this.shape_43},{t:this.shape_52}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.7,-1.3,169.89999999999998,30.1);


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

}).prototype = getMCSymbolPrototype(lib.showNumbers, new cjs.Rectangle(-0.2,-0.2,89.2,64.8), null);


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
	this.instance = new lib.Symbol14();
	this.instance.setTransform(20,20,1,1,0,0,0,20,20);

	this.instance_1 = new lib.Symbol15();
	this.instance_1.setTransform(20,20,1,1,0,0,0,20,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,40,40);


(lib.os_Symbol52 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol11();
	this.instance.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer_11
	this.instance_1 = new lib.Symbol12();
	this.instance_1.setTransform(8.1,10.75,1,1,0,0,0,6.2,11.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_7
	this.instance_2 = new lib.Symbol13();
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


(lib.os_hasMusicShow = function(mode,startPosition,loop,reversed) {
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
	this.volumeBall = new lib.volumeBall();
	this.volumeBall.name = "volumeBall";
	this.volumeBall.setTransform(31.55,53.95);
	this.volumeBall._off = true;

	this.timeline.addTween(cjs.Tween.get(this.volumeBall).wait(2).to({_off:false},0).wait(1));

	// Layer_5
	this.volumeLine = new lib.volumeLine();
	this.volumeLine.name = "volumeLine";
	this.volumeLine.setTransform(-22.95,53.95);

	this.showVolume = new cjs.Text("100", "14px 'Arial'", "#FFFFFF");
	this.showVolume.name = "showVolume";
	this.showVolume.textAlign = "center";
	this.showVolume.lineHeight = 18;
	this.showVolume.lineWidth = 29;
	this.showVolume.parent = this;
	this.showVolume.setTransform(66.85,47.25);

	this.vol1_mc = new lib.os_Symbol52();
	this.vol1_mc.name = "vol1_mc";
	this.vol1_mc.setTransform(44.5,54.3,0.5917,0.5917,0,0,0,5,11.1);

	this.instance = new lib.os_Symbol53();
	this.instance.setTransform(-40.5,54.5,0.6202,0.6202,0,0,0,6.9,7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance},{t:this.vol1_mc},{t:this.showVolume},{t:this.volumeLine}]},2).wait(1));

	// Layer_12
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("Ak/AAIJ/AA");
	this.shape.setTransform(3.625,53.95);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2).to({_off:false},0).wait(1));

	// Layer_11
	this.jump_pos = new lib.btns();
	this.jump_pos.name = "jump_pos";
	this.jump_pos.setTransform(-31.05,34.9,1.3062,1,0,0,0,-0.2,-0.2);
	new cjs.ButtonHelper(this.jump_pos, 0, 1, 2, false, new lib.btns(), 3);

	this.jump_up = new lib.btn();
	this.jump_up.name = "jump_up";
	this.jump_up.setTransform(42.55,35,0.196,0.5419,0,0,0,0.5,-0.2);
	new cjs.ButtonHelper(this.jump_up, 0, 1, 2, false, new lib.btn(), 3);

	this.jump_down = new lib.btn();
	this.jump_down.name = "jump_down";
	this.jump_down.setTransform(-49.45,34.95,0.0786,0.542,0,0,0,0,-0.2);
	new cjs.ButtonHelper(this.jump_down, 0, 1, 2, false, new lib.btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.jump_down},{t:this.jump_up},{t:this.jump_pos}]},2).wait(1));

	// Layer_15
	this.instance_1 = new lib.Symbol8();
	this.instance_1.setTransform(18.45,10.95,1,1,0,0,0,13.3,8.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).wait(1));

	// Layer_14
	this.instance_2 = new lib.os_Symbol53();
	this.instance_2.setTransform(29.65,10.85,1,1,0,0,0,6.6,6.6);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Layer_2
	this.vol0_mc = new lib.os_Symbol52();
	this.vol0_mc.name = "vol0_mc";
	this.vol0_mc.setTransform(26.4,11,1,1,0,0,0,5,11);

	this.timeline.addTween(cjs.Tween.get(this.vol0_mc).to({_off:true},1).wait(2));

	// Layer_3
	this.instance_3 = new lib.os_Symbol51();
	this.instance_3.setTransform(8.8,10.3,1,1,0,0,0,10.2,10.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},2).wait(1));

	// Layer_4
	this.instance_4 = new lib.Symbol9();
	this.instance_4.setTransform(18.05,54.5,1,1,0,0,0,67.5,21.4);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(2).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-49.4,0,135,76.1);


(lib.os_hasAlarmShow = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol10();
	this.instance.setTransform(28.55,11.95,1,1,0,0,0,6.2,11.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

	// Layer_2
	this.instance_1 = new lib.os_Symbol56();
	this.instance_1.setTransform(27.9,11.8,1,1,0,0,0,6.6,6.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1));

	// Layer_4
	this.instance_2 = new lib.os_Symbol54();
	this.instance_2.setTransform(8.8,11.7,1,1,0,0,0,8.8,11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-1.3,36.2,26.6);


(lib.os_cogandeye = function(mode,startPosition,loop,reversed) {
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
	this.sfx = new lib.os_hasAlarmShow();
	this.sfx.name = "sfx";
	this.sfx.setTransform(96.55,10.6);

	this.music = new lib.os_hasMusicShow();
	this.music.name = "music";
	this.music.setTransform(49.45,11.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.music},{t:this.sfx}]}).wait(1));

	// Layer_2
	this.instance = new lib.os_Symbol57();
	this.instance.setTransform(22.35,22.55,1,1,0,0,0,16.1,15.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_3
	this.instance_1 = new lib.os_Symbol58();
	this.instance_1.setTransform(67.5,22.5,1,1,0,0,0,67.5,22.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_cogandeye, new cjs.Rectangle(0,0,135,45), null);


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
	this.shape_4.graphics.f("#000000").s().p("Ag9BwQgbgjAAhNQAAgvAKgeQAKgdATgQQAUgRAdAAQAWAAARAJQAQAJALARQALAQAGAYQAGAYAAAoQAAAxgJAdQgKAegUAQQgUAQgeAAQgnAAgWgcgAgkhcQgSAZAABDQAABEAQAWQAQAXAWAAQAXAAAQgXQAQgXAAhDQAAhDgQgWQgQgWgXAAQgXAAgNATg");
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
	this.display.setTransform(321.2288,2.55,1.2769,1.2769);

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


(lib.linesandhills = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.winLine = new lib.os_startLine();
	this.winLine.name = "winLine";
	this.winLine.setTransform(983,423.3,1,1,0,0,0,0,183.7);

	this.trackStart = new lib.os_startLine();
	this.trackStart.name = "trackStart";
	this.trackStart.setTransform(221,239.6);

	this.hills = new lib.sky();
	this.hills.name = "hills";
	this.hills.setTransform(0,79.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hills},{t:this.trackStart},{t:this.winLine}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.linesandhills, new cjs.Rectangle(0,-92.9,2394,764.1999999999999), null);


(lib.head22 = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AgBA+IgHAHIgFgJIgJAFIgEgJIgJADIgCgKIgKABIABgKIgKgBIADgJIgKgDIAFgJIgJgFIAGgIIgHgGIAIgGIgGgIIAJgFIgEgJIAJgCIgCgKIAKgBIAAgKIAKACIACgKIAJAEIAEgJIAJAFIAFgIIAHAHIAHgHIAFAJIAJgFIAEAJIAJgDIACAKIAKgBIgBAKIAKABIgDAJIAKADIgFAJIAJAFIgGAIIAHAGIgIAGIAGAIIgJAFIAEAJIgJACIACAKIgKABIAAAJIgKgBIgCAKIgJgEIgEAJIgJgFIgFAIg");
	this.shape.setTransform(17.475,-16.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCC00").s().p("AkDAEQD5hiENAbQAXAjgiAgQkOgUjbBeQgogaAWgsg");
	this.shape_1.setTransform(22.6572,15.6725);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF2F5F").s().p("AhsiGIAygZQEcA4AjC/QkMgbj6BjQgXieCsiIg");
	this.shape_2.setTransform(22.4443,0.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#324489").s().p("AgNAqIA+hMIA5ADQgfAngjAXQgTANgUAAQgGAAgIgCgAg1ATIA0g4IAVABIg5BDQgJgFgHgHgAhpgrIBUAFIgrAvQgUgUgVggg");
	this.shape_3.setTransform(35.7296,21.0147,1,1,-5.7079);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#4A65CC").s().p("AgdAeIA5hDIAdACIg9BLQgNgDgMgHgAg4AHIArguIATABIgzA4IgLgLg");
	this.shape_4.setTransform(34.9248,21.2579,1,1,-5.7079);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF2F5F").s().p("AAsAnQgPgNghglQgLgMgwgKIiygDQACgNgBgJQAAgKBAgCIGeAWQALAVgQATQgJASgRATQgjAngqADIgHAAQgnAAgogggAA0AOIALAKQAIAHAIAFQAMAIANADQAbAGAagRQAkgXAegnIg5gDIgdgCIgWgBIgUgBIhTgFQAUAgAUAUg");
	this.shape_5.setTransform(24.012,21.6822,1,1,-5.7079);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF3399").s().p("AgXBAQgcgKgOgcQgCgFgGgXIApgNIAHAVQAGALALAEQALAEALgGQALgEAEgMQAEgKgGgLIgSgcIArgUIAPAcQANAcgKAcQgJAcgcANQgQAIgRAAQgLAAgMgDg");
	this.shape_6.setTransform(10.1756,22.042);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFF66").s().p("AgGAwIAVhVIAbgLIgWBgIgPABIgLgBgAgpAoIATg8IARgIIgVBJQgIgCgHgDg");
	this.shape_7.setTransform(36.5217,17.6612,1,1,25.7056);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF9900").s().p("AgXA4IAVhJIAUgJIgVBVIgCAAQgJAAgJgDgAAsglIA1gVQgJAwgWAjQgQAcgbAGgAhhAWIBOgfIgTA8QgbgKgggTg");
	this.shape_8.setTransform(36.7583,16.5358,1,1,25.7056);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#6600FF").s().p("AkKB7QAGgWCHheQCyiBDDgsQAZAMgGAYQgBAVgPAlQgPAkggAWQggAWg1gMQgUgEgvgUQgPgHgsAcQhfAsiSCCQgZgWAHgWgACwgXQAbgFAQgdQAWgkAKgwIg1AWIgbAKIgVAJIgRAJIhNAfQAfAUAbAKQAHADAIABQAKAEAKAAQAOACANgDg");
	this.shape_9.setTransform(19.3637,17.3153,1,1,25.7056);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF3399").s().p("AkoAyQgEh8BXhZQBXhYB+AAQB/AABbBYQA4A1AYBCIn9EoQhShVgDh1g");
	this.shape_10.setTransform(17.6912,3.275);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#6699FF").s().p("AhdAHQgIgiATggQATgfAkgJIABAAQAigJAgAUQAfATAJAjIARBFIgPAMQgiAXgmANQgfAKgwAKgAgxgjQgLATAFAUIAOA6QAdgGASgGQAXgIAUgOIAJgHIgKgpQgFgVgTgMQgTgLgUAFIgBAAQgVAFgMATg");
	this.shape_11.setTransform(13.7936,14.796);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFCC00").s().p("AjGCmQgFgVALgTQAMgTAWgFIAAAAQAVgFATALQATAMAFAVIAKAqIgJAHQgUAOgWAIQgUAGgdAGgAixCJQgHANADAPIAKAoQAUgEAOgEQAQgFAOgKIAGgFIgHgdQgDgPgOgIQgNgJgPAEIAAAAQgPAEgJANgABEhBIBygyQAKARAIAUIh7A2gAA0iHIBYgmQAOAPANASIhqAvgAAljNIApgSQAVANASAQIhHAfg");
	this.shape_12.setTransform(28.0094,-1.4125);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D70105").s().p("Ak+B7QgiiKBLhxQBLhxCIgdIAIgBQCDgaBtA+IAFADIgoASIAJApIBGgfQAMAKALALIhXAnIAJApIBpguIAPAYIhyAzIAJApIB7g3QALAbAHAdIADAOIgGAEIggANIh7AbQgJAsgdAqQgMASgNAPIgDADQgTAWgUARIgRhFQgJgkgfgTQgfgTgjAIIgBAAQgkAJgTAgQgTAfAIAkIAYBgQgBAAAAAAQAAAAAAAAQgBAAAAAAQAAAAAAAAIg4AKIhNAOQg7hBgWhcgAhHCcQgEgPAIgNQAIgOAPgEIABAAQAOgDAOAIQANAIADAPIAHAdIgHAFQgNAKgPAFQgOAFgUAEg");
	this.shape_13.setTransform(17.0971,-0.4737);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_14.setTransform(35.075,-0.5);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_15.setTransform(19.075,4.5);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_16.setTransform(3.575,11);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF2F5F").s().p("AgPALIgcgSIAhgDIAIggIANAeIAhgCIgZAWIAMAeIgdgQIgYAVg");
	this.shape_17.setTransform(-22.125,-6.05);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#6699FF").s().p("Ag0A3QgWgXAAggQAAgfAWgXQAWgXAeAAQAfAAAWAXQAWAXAAAfQAAAggWAXQgWAWgfAAQgeAAgWgWg");
	this.shape_18.setTransform(-21.55,-5.95);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#6699FF").s().p("Aj7CJQgTgWAAhFQAAgFgDgCIAEAAQAGAAABgEQADgFACgCQA1guCEg4QCYhABvgEIAKgBQAFAAADgDIgBAEIAXAJQAWAIAIATQAJASACAPIACAVQAAAPgBAAQgbAAgRADQiEAWk/CdQABACgKAAIgDAAQgJAAgIgKg");
	this.shape_19.setTransform(19.0882,7.2918,0.8625,0.8625);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FF2F5F").s().p("AhWAQQimBYhQh4QGSkjEHEqQhvAEiZA/QiDA4g0AvQgJhSAlg/g");
	this.shape_20.setTransform(6.7978,-4.1929,0.8625,0.8625);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#66CC66").s().p("AhCDFQgfjIB0jIIA2gEQiDCyAuDtg");
	this.shape_21.setTransform(11.9765,-0.05);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#66CC66").s().p("AhGBFQgdgdAAgoQAAgoAdgcQAdgdApAAQApAAAdAdQAeAcAAAoQAAAogeAdQgdAdgpgBQgpABgdgdg");
	this.shape_22.setTransform(10,18.8);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_23.setTransform(-23.25,39.5);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_24.setTransform(-27.75,25.5);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_25.setTransform(-15.25,39);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_26.setTransform(-11.25,28.75);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_27.setTransform(-14.5,24.5);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_28.setTransform(-16,32.75);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_29.setTransform(-23.25,33);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#CC3300").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAQgPAUAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgPAPgWABQgUgBgQgPg");
	this.shape_30.setTransform(-21.5,24.5);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgWBcIAAg0IguAaIgWgnIAugbIgugaIAWgmIAuAaIAAg1IAsAAIAAA2IAvgbIAWAmIguAaIAuAbIgWAnIgvgbIAAA1g");
	this.shape_31.setTransform(19.8125,-8.7,0.5,0.5);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgWBcIAAg0IguAaIgWgnIAugbIgugaIAWgmIAuAaIAAg1IAsAAIAAA2IAvgbIAWAmIguAaIAuAbIgWAnIgvgbIAAA1g");
	this.shape_32.setTransform(9.3125,0.8,0.5,0.5);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgWBcIAAg0IguAaIgWgnIAugbIgugaIAWgmIAuAaIAAg1IAsAAIAAA2IAvgbIAWAmIguAaIAuAbIgWAnIgvgbIAAA1g");
	this.shape_33.setTransform(-1.1875,12.3,0.5,0.5);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#0A8389").s().p("AgiAiQgOgOAAgUQAAgUAOgOQAPgOATAAQAUAAAPAOQAOAOAAAUQAAAUgOAOQgPAPgUAAQgTAAgPgPg");
	this.shape_34.setTransform(7.85,-24.05,1.4991,1.4991,9.5661,0,0,0,-0.1);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#0A8389").s().p("AkUCzQBHgGAhgVQA4gmAwhAIACgEIBYiaQBCh1AogCQBggZBLBAQACAPABAQQhVghhMAGQgmgHg9B1IhJCKQgfAugJASQgKASgmAdQgmAcgXANQgYAMhIAGIgPABIgLAAQAQgcAKgcg");
	this.shape_35.setTransform(15.05,20.8422);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FE4B30").s().p("AkTBWQgXhEANhKQAUh4BkhGQBjhHB2AVQB4AUBGBkQAlA0AMA7QhKg/hgAYQgpADhBBzIhYCbIgCAEQgwBAg4AmQghAVhHAGQAlhngdhxg");
	this.shape_36.setTransform(15.7903,8.4941);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#CC3300").s().p("AjFBsQAFhzgdgRQgNAACGg2QCLg4BUgNQB2gSgVAZQgWAZjICpQh3BlgvAAQggAAADgvg");
	this.shape_37.setTransform(17.4437,16.2626);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#6600FF").s().p("Ai5CvQghgKgQgZIgFgJQgUgiAMgjQAJgiAmgOQC2gzCMh9QAcgWAmAIQAUAGAQAOQAKAKAJAOQAPAggIAlQgKAlgYAQIlCCwQgbANgZAAQgOAAgNgEg");
	this.shape_38.setTransform(13.15,2.9,0.9997,0.9997,-8.2062,0,0,-0.7,0.3);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#4400AA").s().p("AAPDMQA7hEg0hBQhAhQhggwQg1gagvgGQAAgLADgLQA5ACA+AgQBhAwBABQQA3BEhGBJIgNANIgFACIADgDgABuCfQA7hEg0hBQhBhQhfgwQhigxhSAWIgEABIACgEIAJgMIAPgFQBTgWBhAxQBgAwBBBQQA3BEhGBJIgJAJIgIAFIACgCgADAgXQhBhRhggwQhhgxhSAWQgjAJgbARIAJgLQAggYArgLQBTgWBgAxQBhAwBBBRQA3BDhGBJIgDACIgMAKQA7hEg0hAg");
	this.shape_39.setTransform(-0.071,-5.1136,0.9997,0.9997,-8.2062);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#6600FF").s().p("AhsCbQAOhfheg7QhAgoAAgtQAwAGA0AbQBhAwBABPQAzBBg7BEIgBADIgZAIQgXAGgRAAQg3AAAMhHgAARDGQBFhJg3hFQhAhPhggwQg/ggg4gCQADgJAFgJIADgBQBTgWBhAyQBgAwBBBPQAzBBg7BEIgCADQgvAbgsARIAOgNgABwCZQBFhJg3hFQhBhPhfgwQhigyhSAWIgQAFIAHgIQAbgSAigJQBTgWBgAyQBhAwBBBQQAzBAg7BEQgjAbghAVIAJgJgADJgmQhBhQhggwQhhgyhSAWQgrAMggAYQAogsA+gRQBTgWBgAyQBhAwBBBQQBABQhqBWQBFhJg3hEg");
	this.shape_40.setTransform(1.2019,-5.8447,0.9997,0.9997,-8.2062);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_41.setTransform(38.125,-6.1625,0.5,0.5);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_42.setTransform(23.625,-4.9125,0.5,0.5);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_43.setTransform(6.875,-8.4125,0.5,0.5);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#DEF2E9").s().p("AgGAuIAAgjIgjAJIgFgPIAggIIgYgXIALgLIAVAUIAAgcIAOAAIAAAkIAigJIAFAPIggAHIAXAXIgLALIgTgTIAAAbg");
	this.shape_44.setTransform(-2.125,8.0875,0.5,0.5);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#3399CC").s().p("AkDAHQD5imENAuQAXA6giA2QkOgijbCeQgpgrAXhJg");
	this.shape_45.setTransform(22.6695,11.7033);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#BCE4D2").s().p("AgwgpIAlgUIgECWQgTAFgUAAgAAehSIAVgLIAECSQgNALgNAIg");
	this.shape_46.setTransform(36.0116,17.3279,1.0035,1.0198,20.224);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#59E4D2").s().p("AkBB5IDCh5IgBAAICShKIgGCIQg2ABhAgZIgPgGIAAgBIi4B0gAB3hdIApgWIgBCaQgVAMgXAGgAC2h+IAngUIAlBIQgiA+gmAgg");
	this.shape_47.setTransform(22.5546,15.9022,1.0035,1.0198,20.224);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11}]},1).to({state:[{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14}]},1).to({state:[{t:this.shape_22},{t:this.shape_21}]},1).to({state:[{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23}]},1).to({state:[{t:this.shape_40},{t:this.shape_39},{t:this.shape_38}]},1).to({state:[{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_47},{t:this.shape_46}]},1).wait(1));

	// Layer_5
	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("rgba(0,0,0,0.498)").s().p("AgJAQQgGgGAAgKQAAgIAGgHQAFgHAHAAQAFAAAFAEQAEADgFACIgLAFQgEADAAAFQAAAFABACQACACACACIALACQAFACgDADIAAAAIgDADIgFABIgEABQgHAAgFgHg");
	this.shape_48.setTransform(10.85,22.9,1,1,0,0,0,-1.1,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape_48).wait(10));

	// Layer_8
	this.skin2 = new lib.Symbol4();
	this.skin2.name = "skin2";
	this.skin2.setTransform(10.45,23.1,1,1,0,0,0,3.6,5);

	this.timeline.addTween(cjs.Tween.get(this.skin2).wait(10));

	// Layer_2
	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#663300").s().p("Aj2gjQACACBugfQBdgagtAUQgyAWgSBGQgIAkABAfIhBAPQg0hGAghFgAA5hbICtgMIAeA8g");
	this.shape_49.setTransform(24.2902,23.65);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#663300").s().p("AkGDmQg+ghAjgCQAegBAbhKIAVhJQBIhOBVhNQCpiZBOAAQBOgBAVBAQALAhAAA4QAFAYhSgMQhGgKgwgRQghgMglAJQgaAFg/AcQgwAVgHBOQgFA5AMAkQAIAYgRBCQgUBKghAAQgmAAg/ggg");
	this.shape_50.setTransform(18.4964,20.75);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FF6600").s().p("AlRD2QgehUAygDQAygDhah1ICwghQBJhPBVhNQCoiZBPAAQBOgBAjAiQAjAjgYBFQgEA8hNgbQhNgagqgJQgrgKgkAJQgbAFg/AcQgwAVgGBPQgFA5ASAmQATAngLBOQgLBOh6AmQgmAMgdAAQg/AAgUg6g");
	this.shape_51.setTransform(15.4455,24.9006);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("rgba(255,255,255,0.298)").s().p("AgnAkQgQgPAAgVQAAgVAQgPQARgPAWAAQAXAAAQAPQARAPAAAVQAAAVgRAPQgQAQgXAAQgWAAgRgQg");
	this.shape_52.setTransform(20,27.6);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#66CC66").s().p("AATATQgIAFgKABQgKAAgIgGQhHAsgFAEIAIiGIA/A7IADgEQAJgFALAAQAMAAAIAFIADADIA+g6IAICGQgFgFhGgrg");
	this.shape_53.setTransform(-20.0771,45.0528,0.9996,0.9996,48.6582);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#663300").s().p("Ag9AeIAxhFQADAAATAHIAWgHIAfBPg");
	this.shape_54.setTransform(-24.9279,47.8702,0.9996,0.9996,48.6582);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#663300").s().p("AgjAnQgOgQAAgXQAAgWAOgQQAPgQAUAAQAUAAAPAQQAPAQAAAWQAAAXgPAQQgPAQgUAAQgUAAgPgQg");
	this.shape_55.setTransform(-17.853,43.7119,0.9992,0.9992,48.659);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#663300").s().p("AgjAnQgOgQAAgXQAAgWAOgQQAPgQAUAAQAUAAAPAQQAPAQAAAWQAAAXgPAQQgPAQgUAAQgUAAgPgQg");
	this.shape_56.setTransform(-10.653,37.4119,0.9992,0.9992,48.659);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#663300").s().p("AgjAnQgOgQAAgXQAAgWAOgQQAPgQAUAAQAUAAAPAQQAPAQAAAWQAAAXgPAQQgPAQgUAAQgUAAgPgQg");
	this.shape_57.setTransform(-3.553,31.2119,0.9992,0.9992,48.659);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#663300").s().p("AkSBDQgni8C6hbQC5hbBwBbQBvBbAABbQk0Aoh5D5QhWgCgoi+g");
	this.shape_58.setTransform(16.4068,6.6744);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#EC755D").s().p("AgdAuQgPgTAAgbQAAgaAPgTQAQgUAWAAQAOAAAOAMQAKAIgNAHIgfANQgPAJAAAQQAAAMAFAHQAFAGAIAFIAeAIQAOAEgHAKIgBAAQgEAGgFABIgMADIgMAEQgWAAgQgUg");
	this.shape_59.setTransform(10.85,22.85,0.3523,0.3523,0,0,0,-3.4,-2);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFC283").s().p("AguBDQgaggAAgsQAAguAaggQAaggA+A3IAfAaQgEAGgCASIgJBPQgDAjgmAAQglAAgaghg");
	this.shape_60.setTransform(10.6444,23.1806,0.5035,0.5035);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#66CC66").s().p("AATATQgIAGgKAAQgKgBgIgFQhHArgFAGIAIiGIA/A6IADgDQAJgHALAAQAMAAAIAHIADACIA+g5IAICGQgFgFhGgsg");
	this.shape_61.setTransform(-30.4167,25.8229,0.9995,0.9995,79.3783);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#663300").s().p("Ag9AeIAxhFQADAAATAHIAWgHIAfBPg");
	this.shape_62.setTransform(-35.6286,25.6029,0.9995,0.9995,79.3783);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#663300").s().p("AgjAnQgOgQAAgXQAAgWAOgQQAPgQAUAAQAUAAAPAQQAPAQAAAWQAAAXgPAQQgPAQgUAAQgUAAgPgQg");
	this.shape_63.setTransform(-26.5411,25.6306,0.9991,0.9991,79.3782);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#663300").s().p("AgjAnQgOgQAAgXQAAgWAOgQQAPgQAUAAQAUAAAPAQQAPAQAAAWQAAAXgPAQQgPAQgUAAQgUAAgPgQg");
	this.shape_64.setTransform(-17.5911,23.9306,0.9991,0.9991,79.3782);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#663300").s().p("AgjAnQgOgQAAgXQAAgWAOgQQAPgQAUAAQAUAAAPAQQAPAQAAAWQAAAXgPAQQgPAQgUAAQgUAAgPgQg");
	this.shape_65.setTransform(-9.1911,22.3806,0.9991,0.9991,79.3782);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#663300").s().p("AiqC+QglgbgZgsQgZgsAKgzIANgtQgIAACnheQCqhhA8gOQA8gOAYAfQAYAegZBfQgRgSgpgxQhBhOABAoQAAAngaBMQgbBLhaAeQhcAegEAHQgEAHADAaQAFAjAIBfQgWgOglgbg");
	this.shape_66.setTransform(20.7324,16.6536);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FF3300").s().p("AkiBeIA5gDIB1jsIGUAdIABABQACAVAAAVQAAAQgHgJIlxgdIhrDsIhNAFIgVg0g");
	this.shape_67.setTransform(22.8375,17.375);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#009933").s().p("Ak0BOQAAiFBbhfQBbhfB/AAQCBAABaBfQBNBQAMBqIgBgBImUgdIh1DsIg5AEQgmhnAAhBg");
	this.shape_68.setTransform(20.7875,2.2125);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#C16AFB").s().p("AgLBFIBSiCIAYACIhLB+QgOACgMAAIgFAAgAheAsIBNhwIApADIhSB+QgSgGgSgLg");
	this.shape_69.setTransform(38.0375,15.9159);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#AA2FE0").s().p("ABUBEIBTh+IAuAEIhTCCQgXgBgXgHgADtg1IAXACIAHBPQg2AmgyAIgAgogfIgJgNIAAAAIjZACIAAggIDlgBIgCABICjANIhMBwQgugbgqg3g");
	this.shape_70.setTransform(23.8,15.225);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("AhVhaQAHARA+A8QAuAuA4ALIgQANQgfAVgiANQg/hMgbhpg");
	this.shape_71.setTransform(27.8875,36.675);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#663300").s().p("AApAUIhQAEQAnheApBag");
	this.shape_72.setTransform(34.65,17.0674);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFC283").s().p("AgWAWQgKgJAAgNQAAgMAKgKQAKgIAMgBQANABAKAIQAKAKAAAMQAAANgKAJQgKAKgNgBQgMABgKgKg");
	this.shape_73.setTransform(49,24.35,1.5,1.5);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FF6600").s().p("AiWEHIgSAOIgPghIgHAVIgPgjIgPAUIAKgtIgPAAIAegqQgHgNgMgpQgMgrADgDIhLhBIArACIgShSIArASIgShTIAmAQIAZg6IAZARIAghIIAUAtIAhgqIAPAYIAqgxIASAWIAzgjIAPAZIA6gMIgDAtIAwgmIgIA/IBTgjIgyA5IBDAFIgeAqIBEADIhQAcIBGCGIhJgWIgPAdIgag8IgPA+IgEg7IgiAbIgLAQIABgPIgPgZIgSAyIgPgVIhPBaIgIglQgeBSADgRQABgMgCgZIgCgYIgyAhIgNAdIgCAEIAyA5IgoACIAcArIgjgUIAAAcIgNgGIgCAhg");
	this.shape_74.setTransform(19.875,10);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FD7B00").s().p("Ai6CPQhPhZAAh8QAAgYADgWIIJgbQAFAVABAXIkwAOIhcCpIgGAtIgwAPIgBgBg");
	this.shape_75.setTransform(21.5173,17.626,1.05,1.05);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FF9F01").s().p("Ai5gnQBOhZBtAAQBuAABOBZQA3A9AQBQIoJAbQALhhBAhHg");
	this.shape_76.setTransform(21.3598,-8.2037,1.05,1.05);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#663300").s().p("Aiwg8IBdgrIAJAAQCJh1BEAAQBOAAAVA/QALAiAAA4QAFAXhSgLQhGgKgwgRQgOgFgOgCQgwCggDgDIgzAUIhEh2IgCCEIgRBUIhFAjg");
	this.shape_77.setTransform(24.9644,16.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_49}]}).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53}]},1).to({state:[{t:this.shape_60},{t:this.shape_59}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_77},{t:this.shape_76},{t:this.shape_75}]},1).wait(1));

	// Layer_4
	this.skin1 = new lib.Symbol3();
	this.skin1.name = "skin1";
	this.skin1.setTransform(49.05,24.35,1,1,0,0,0,4.9,4.7);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#000000").s().p("AApAUIhQAEQAnheApBag");
	this.shape_78.setTransform(34.65,17.0674);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_78},{t:this.skin1}]}).wait(10));

	// Layer_1
	this.skin0 = new lib.Symbol6();
	this.skin0.name = "skin0";
	this.skin0.setTransform(23.35,20.75,1,1,0,0,0,23.9,26.4);

	this.timeline.addTween(cjs.Tween.get(this.skin0).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-39.7,-31.3,93.6,87.9);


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
	this.info = new cjs.Text("11:30:00 AM", "12px 'Arial'");
	this.info.name = "info";
	this.info.textAlign = "center";
	this.info.lineHeight = 14;
	this.info.lineWidth = 72;
	this.info.parent = this;
	this.info.setTransform(54.3,4);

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

}).prototype = getMCSymbolPrototype(lib.clockfortimer, new cjs.Rectangle(-4.6,-2.8,101.69999999999999,26), null);


(lib.Charactercopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// part0
	this.part0 = new lib.handRight();
	this.part0.name = "part0";
	this.part0.setTransform(-81.5,-121.4,1,1,34.7318,0,0,4.6,16.1);

	this.timeline.addTween(cjs.Tween.get(this.part0).wait(1));

	// part1
	this.part1 = new lib.lowerArmRight();
	this.part1.name = "part1";
	this.part1.setTransform(-98.6,-135.9,1,1,34.7318,0,0,23.4,11.2);

	this.timeline.addTween(cjs.Tween.get(this.part1).wait(1));

	// part2
	this.part2 = new lib.upperArmRight();
	this.part2.name = "part2";
	this.part2.setTransform(-92.25,-162.6,1,1,0,0,0,24.2,21.1);

	this.timeline.addTween(cjs.Tween.get(this.part2).wait(1));

	// part3
	this.part3 = new lib.stick();
	this.part3.name = "part3";
	this.part3.setTransform(-70.9,-116.55,0.9999,0.9999,49.0063,0,0,1.4,8.4);

	this.timeline.addTween(cjs.Tween.get(this.part3).wait(1));

	// part4
	this.part4 = new lib.skiFeetRight();
	this.part4.name = "part4";
	this.part4.setTransform(-96.75,-7.7,1,1,0,0,0,83.5,14.3);

	this.timeline.addTween(cjs.Tween.get(this.part4).wait(1));

	// part5
	this.part5 = new lib.lowerLegRight();
	this.part5.name = "part5";
	this.part5.setTransform(-72.3,-59.95,1,1,0,0,0,34.4,14.3);

	this.timeline.addTween(cjs.Tween.get(this.part5).wait(1));

	// part6
	this.part6 = new lib.upperLegRight();
	this.part6.name = "part6";
	this.part6.setTransform(-102.5,-99.05,1,1,0,0,0,11.3,10.4);

	this.timeline.addTween(cjs.Tween.get(this.part6).wait(1));

	// part7
	this.part7 = new lib.body22();
	this.part7.name = "part7";
	this.part7.setTransform(-105.05,-108.4,1,1,0,0,0,12.4,78.5);

	this.timeline.addTween(cjs.Tween.get(this.part7).wait(1));

	// part8
	this.part8 = new lib.head22();
	this.part8.name = "part8";
	this.part8.setTransform(-56.1,-192.3,1,1,0,0,0,12.8,36.6);

	this.timeline.addTween(cjs.Tween.get(this.part8).wait(1));

	// part9
	this.part9 = new lib.skiFeetLeft();
	this.part9.name = "part9";
	this.part9.setTransform(-89.95,-25.45,1,1,0,0,0,83.5,14.3);

	this.timeline.addTween(cjs.Tween.get(this.part9).wait(1));

	// part10
	this.part10 = new lib.lowerLegLeft();
	this.part10.name = "part10";
	this.part10.setTransform(-77.8,-56.35,1,1,0,0,0,30.4,27.6);

	this.timeline.addTween(cjs.Tween.get(this.part10).wait(1));

	// part11
	this.part11 = new lib.upperLegLeft();
	this.part11.name = "part11";
	this.part11.setTransform(-88,-109.05,1,1,0,0,0,13.3,10.4);

	this.timeline.addTween(cjs.Tween.get(this.part11).wait(1));

	// part12
	this.part12 = new lib.stick();
	this.part12.name = "part12";
	this.part12.setTransform(-52.35,-111.4,0.9999,0.9999,64.2326,0,0,1.4,8.4);

	this.timeline.addTween(cjs.Tween.get(this.part12).wait(1));

	// part13
	this.part13 = new lib.handLeft();
	this.part13.name = "part13";
	this.part13.setTransform(-55.25,-116.05,1,1,30.7327,0,0,12.6,13);

	this.timeline.addTween(cjs.Tween.get(this.part13).wait(1));

	// part14
	this.part14 = new lib.lowerArmLeft();
	this.part14.name = "part14";
	this.part14.setTransform(-92.4,-141.35,1,1,30.7327,0,0,8.4,10.4);

	this.timeline.addTween(cjs.Tween.get(this.part14).wait(1));

	// part15
	this.part15 = new lib.upperArmLeft();
	this.part15.name = "part15";
	this.part15.setTransform(-61.15,-174.45,1,1,0,0,0,42.9,7);

	this.timeline.addTween(cjs.Tween.get(this.part15).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Charactercopy, new cjs.Rectangle(-199.1,-252.7,190.29999999999998,259.5), null);


(lib.Character = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {waiting:0,run:23,win:38,lose:60};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_22 = function() {
		this.gotoAndPlay("waiting");
	}
	this.frame_37 = function() {
		this.gotoAndPlay("run");
	}
	this.frame_59 = function() {
		this.gotoAndPlay("win");
	}
	this.frame_75 = function() {
		this.stop()
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(22).call(this.frame_22).wait(15).call(this.frame_37).wait(22).call(this.frame_59).wait(16).call(this.frame_75).wait(1));

	// bubble
	this.no = new lib.showNumbers();
	this.no.name = "no";
	this.no.setTransform(-208.45,-183.5);

	this.timeline.addTween(cjs.Tween.get(this.no).wait(76));

	// part0
	this.part0 = new lib.handRight();
	this.part0.name = "part0";
	this.part0.setTransform(-81.5,-121.4,1,1,34.7318,0,0,4.6,16.1);

	this.timeline.addTween(cjs.Tween.get(this.part0).to({scaleX:0.9999,scaleY:0.9999,rotation:39.555,x:-84.8,y:-119.55},12).to({regX:4.5,scaleX:1,scaleY:1,rotation:36.047,x:-82.45,y:-120.9},10).to({regX:4.6,rotation:34.7318,x:-81.5,y:-121.4},1).to({regY:16,rotation:63.6711,x:-101.35,y:-109.85},4).to({regY:16.1,rotation:34.7318,x:-81.5,y:-121.4},4).to({regX:4.7,regY:16.2,scaleX:0.9999,scaleY:0.9999,rotation:-30.2365,x:-37.1,y:-193},3).to({regX:4.6,regY:16.1,scaleX:1,scaleY:1,rotation:34.7318,x:-81.5,y:-121.4},3).wait(1).to({regY:16,rotation:-22.7962,x:-53.45,y:-149.95},5).to({scaleX:0.9999,scaleY:0.9999,rotation:-42.997,x:-42.7,y:-183.6},2).to({rotation:-73.2967,x:-50.9,y:-242.8},3).to({regY:15.9,rotation:-34.0133,x:-29.35,y:-181.5},4).to({regY:15.8,rotation:-4.5514,x:-40.15,y:-141.05},3).to({regY:16.1,scaleX:1,scaleY:1,rotation:34.7318,x:-81.5,y:-121.4},4).wait(1).to({rotation:69.2008,x:-53.35,y:-58.6},15).wait(1));

	// part1
	this.part1 = new lib.lowerArmRight();
	this.part1.name = "part1";
	this.part1.setTransform(-98.6,-135.9,1,1,34.7318,0,0,23.4,11.2);

	this.timeline.addTween(cjs.Tween.get(this.part1).to({scaleX:0.9999,scaleY:0.9999,rotation:39.555,x:-100.4,y:-135.05},12).to({scaleX:1,scaleY:1,rotation:36.047,x:-99.15,y:-135.75},10).to({rotation:34.7318,x:-98.6,y:-135.9},1).to({regX:23.6,rotation:63.6711,x:-109.3,y:-130.6},4).to({regX:23.4,rotation:34.7318,x:-98.6,y:-135.9},4).to({regY:11.4,scaleX:0.9999,scaleY:0.9999,rotation:-30.2365,x:-57.4,y:-183.6},3).to({regY:11.2,scaleX:1,scaleY:1,rotation:34.7318,x:-98.6,y:-135.9},3).wait(1).to({rotation:-22.7962,x:-73.7,y:-144.15},5).to({scaleX:0.9999,scaleY:0.9999,rotation:-42.997,x:-59.8,y:-170.75},2).to({rotation:-73.2967,x:-59.5,y:-221.85},3).to({regY:11.1,rotation:-34.0133,x:-48.1,y:-171.75},4).to({rotation:-4.5514,x:-62.6,y:-142.25},3).to({regY:11.2,scaleX:1,scaleY:1,rotation:34.7318,x:-98.6,y:-135.9},4).wait(1).to({regX:23.3,rotation:69.2008,x:-58.65,y:-79.65},15).wait(1));

	// part2
	this.part2 = new lib.upperArmRight();
	this.part2.name = "part2";
	this.part2.setTransform(-92.25,-162.6,1,1,0,0,0,24.2,21.1);

	this.timeline.addTween(cjs.Tween.get(this.part2).to({rotation:1.9964,x:-92.55,y:-161.75},12).to({rotation:0.5447,x:-92.3,y:-162.4},10).to({rotation:0,x:-92.25,y:-162.6},1).to({regX:24.3,rotation:11.9824,x:-94,y:-157.75},4).to({regX:24.2,rotation:0,x:-92.25,y:-162.6},4).to({regY:21.3,rotation:-111.9274,x:-93.25,y:-188.35},3).to({regY:21.1,rotation:0,x:-92.25,y:-162.6},3).wait(1).to({rotation:-57.528,x:-91,y:-162.4},5).to({regX:24.4,rotation:-168.0261,x:-86.55,y:-193.75},5).to({rotation:-106.9243,x:-78.95,y:-173.15},4).to({scaleX:0.9999,scaleY:0.9999,rotation:-61.1011,x:-82.6,y:-162.3},3).to({regX:24.2,scaleX:1,scaleY:1,rotation:0,x:-92.25,y:-162.6},4).wait(1).to({rotation:-40.5313,x:-58.75,y:-117.5},15).wait(1));

	// part3
	this.part3 = new lib.stick();
	this.part3.name = "part3";
	this.part3.setTransform(-70.9,-116.55,0.9999,0.9999,49.0063,0,0,1.4,8.4);

	this.timeline.addTween(cjs.Tween.get(this.part3).to({rotation:60.3599,x:-74.7,y:-113.95},12).to({regX:1.3,rotation:52.1027,x:-72.05,y:-115.85},10).to({regX:1.4,rotation:49.0063,x:-70.9,y:-116.55},1).to({regY:8.2,rotation:117.1305,x:-94.2,y:-100.2},4).to({regY:8.4,rotation:49.0063,x:-70.9,y:-116.55},4).to({regX:1.6,rotation:-44.7076,x:-28.1,y:-200.65},3).to({regX:1.4,rotation:49.0063,x:-70.9,y:-116.55},3).to({rotation:49.0063},1).to({rotation:-8.5203,x:-61.65,y:-161.1},5).to({regY:8.3,rotation:-23.583,x:-24.8,y:-184.45},5).to({regY:8.4,rotation:49.0063,x:-70.9,y:-116.55},11).to({rotation:49.0063},1).to({regX:1.3,rotation:72.7305,x:-45.7,y:-46.95},15).wait(1));

	// part4
	this.part4 = new lib.skiFeetRight();
	this.part4.name = "part4";
	this.part4.setTransform(-96.75,-7.7,1,1,0,0,0,83.5,14.3);

	this.timeline.addTween(cjs.Tween.get(this.part4).to({rotation:-0.9967},12).to({rotation:-0.2719,x:-96.8},10).to({rotation:0,x:-96.75},1).to({regY:14.4,rotation:-5.983,x:-96.7,y:-7.6},4).to({regY:14.3,rotation:0,x:-96.75,y:-7.7},4).to({x:-91.75},3).to({x:-96.75},3).wait(6).to({rotation:-20.9513,x:-0.65,y:-48.1},5).to({rotation:0,x:-96.75,y:-7.7},11).wait(17));

	// part5
	this.part5 = new lib.lowerLegRight();
	this.part5.name = "part5";
	this.part5.setTransform(-72.3,-59.95,1,1,0,0,0,34.4,14.3);

	this.timeline.addTween(cjs.Tween.get(this.part5).to({rotation:1.5354,x:-71.45,y:-59.2},12).to({regX:34.3,rotation:0.4188,x:-72.1,y:-59.75},10).to({regX:34.4,rotation:0,x:-72.3,y:-59.95},1).to({regY:14.4,rotation:9.2188,x:-67.15,y:-55.55},4).to({regY:14.3,rotation:0,x:-72.3,y:-59.95},4).to({regX:34.3,regY:14.4,rotation:-35.7574,x:-93.3,y:-65.95},3).to({regX:34.4,regY:14.3,rotation:0,x:-72.3,y:-59.95},3).wait(6).to({regX:34.3,rotation:-74.9998,x:-49.4,y:-92.45},5).to({regX:34.4,rotation:0,x:-72.3,y:-59.95},11).wait(17));

	// part6
	this.part6 = new lib.upperLegRight();
	this.part6.name = "part6";
	this.part6.setTransform(-102.5,-99.05,1,1,0,0,0,11.3,10.4);

	this.timeline.addTween(cjs.Tween.get(this.part6).to({rotation:-1.4506,y:-97.7},12).to({regY:10.5,rotation:-0.3952,y:-98.6},10).to({regY:10.4,rotation:0,y:-99.05},1).to({regY:10.5,rotation:-8.7054,y:-90.95},4).to({regY:10.4,rotation:0,y:-99.05},4).to({regY:10.5,rotation:31.9624,y:-123.95},3).to({regY:10.4,rotation:0,y:-99.05},3).wait(6).to({regY:10.3,rotation:-44.9994,x:-102.55},5).to({regY:10.4,rotation:0,x:-102.5},11).wait(1).to({regY:10.3,rotation:-29.9992,x:-120.75,y:-81.65},15).wait(1));

	// part7
	this.part7 = new lib.body22();
	this.part7.name = "part7";
	this.part7.setTransform(-105.05,-108.4,1,1,0,0,0,12.4,78.5);

	this.timeline.addTween(cjs.Tween.get(this.part7).to({y:-107.05},12).to({y:-108.05},10).to({y:-108.4},1).to({y:-100.4},4).to({y:-108.4},4).to({regX:12.5,regY:78.6,rotation:-23.7191,x:-108.5,y:-127.05},3).to({regX:12.4,regY:78.5,rotation:0,x:-105.05,y:-108.4},3).wait(1).to({rotation:-14.9992,x:-105.9,y:-109.2},5).to({regX:12.5,rotation:-29.9992,x:-106.65,y:-109.9},5).to({regX:12.4,rotation:0,x:-105.05,y:-108.4},11).wait(1).to({regX:12.3,rotation:34.4684,x:-125.8,y:-103},15).wait(1));

	// Layer_4
	this.instance = new lib.Tween2();
	this.instance.setTransform(-41.05,-187.15);
	this.instance.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({visible:true},1).to({rotation:90,x:-35.15,y:-130.4},15).wait(1));

	// Layer_3
	this.instance_1 = new lib.Tween1("synched",0);
	this.instance_1.setTransform(-42.5,-190.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-42.65,y:-189.35},12).to({x:-42.5,y:-190.4},10).to({x:-42.35,y:-190.7},1).to({y:-182.8},4).to({x:-42.6,y:-190.7},4).to({rotation:-33.9655,x:-86.6,y:-230.6},3).to({rotation:0,x:-42.35,y:-190.85},3).to({startPosition:0},1).to({rotation:-14.9992,x:-68,y:-201.75},5).to({regX:-0.1,regY:-0.1,rotation:-44.9988,x:-95.35,y:-214.1},5).to({regX:0,regY:0,rotation:0,x:-42.35,y:-190.85},11).to({_off:true},1).wait(16));

	// part8
	this.part8 = new lib.head22();
	this.part8.name = "part8";
	this.part8.setTransform(-57.6,-190.8,1,1,0,0,0,12.8,36.6);

	this.timeline.addTween(cjs.Tween.get(this.part8).to({y:-189.45},12).to({y:-190.45},10).to({y:-190.8},1).to({y:-182.8},4).to({y:-190.8},4).to({regX:13,rotation:-34.9678,x:-98.85,y:-222.15},3).to({regX:12.8,rotation:0,x:-57.6,y:-190.8},3).wait(1).to({regY:36.5,rotation:-14.9992,x:-82.3,y:-198},5).to({rotation:-44.9988,x:-106.1,y:-203.3},5).to({regY:36.6,rotation:0,x:-57.6,y:-190.8},11).wait(1).to({rotation:79.4668,x:-38.45,y:-150.55},15).wait(1));

	// part9
	this.part9 = new lib.skiFeetLeft();
	this.part9.name = "part9";
	this.part9.setTransform(-89.95,-25.45,1,1,0,0,0,83.5,14.3);

	this.timeline.addTween(cjs.Tween.get(this.part9).to({rotation:-0.9897},12).to({rotation:-0.2693,x:-89.9,y:-25.5},10).to({rotation:0,x:-89.95,y:-25.45},1).to({regY:14.5,rotation:-5.9409,x:-89.9,y:-25.3},4).to({regY:14.3,rotation:0,x:-89.95,y:-25.45},4).to({x:-84.95},3).to({x:-89.95},3).wait(39));

	// part10
	this.part10 = new lib.lowerLegLeft();
	this.part10.name = "part10";
	this.part10.setTransform(-77.8,-56.35,1,1,0,0,0,30.4,27.6);

	this.timeline.addTween(cjs.Tween.get(this.part10).to({rotation:1.0824,x:-77.45,y:-55.95},12).to({regY:27.5,rotation:0.2946,x:-77.75,y:-56.3},10).to({regY:27.6,rotation:0,x:-77.8,y:-56.35},1).to({regX:30.5,regY:27.8,rotation:6.4958,x:-76.15,y:-53.8},4).to({regX:30.4,regY:27.6,rotation:0,x:-77.8,y:-56.35},4).to({regY:27.7,rotation:-40.6324,x:-91.3,y:-59.8},3).to({regY:27.6,rotation:0,x:-77.8,y:-56.35},3).wait(39));

	// part11
	this.part11 = new lib.upperLegLeft();
	this.part11.name = "part11";
	this.part11.setTransform(-88,-109.05,1,1,0,0,0,13.3,10.4);

	this.timeline.addTween(cjs.Tween.get(this.part11).to({rotation:-1.6605,x:-88.65,y:-107.8},12).to({regX:13.2,regY:10.3,rotation:-0.4529,x:-88.3,y:-108.75},10).to({regX:13.3,regY:10.4,rotation:0,x:-88,y:-109.05},1).to({regY:10.5,rotation:-9.9661,x:-92,y:-101.45},4).to({regY:10.4,rotation:0,x:-88,y:-109.05},4).to({regX:14.3,regY:11.4,rotation:37.4434,x:-87,y:-133},3).to({regX:13.3,regY:10.4,rotation:0,x:-88,y:-109.05},3).wait(23).to({regY:10.3,rotation:-29.9992,x:-105.4,y:-89.45},15).wait(1));

	// part12
	this.part12 = new lib.stick();
	this.part12.name = "part12";
	this.part12.setTransform(-52.35,-111.4,0.9999,0.9999,64.2326,0,0,1.4,8.4);

	this.timeline.addTween(cjs.Tween.get(this.part12).to({rotation:74.631,x:-57,y:-109.25},12).to({regX:1.2,regY:8.5,rotation:67.0696,x:-53.8,y:-110.95},10).to({regX:1.4,regY:8.4,rotation:64.2326,x:-52.35,y:-111.4},1).to({rotation:126.6258,x:-80.55,y:-98.55},4).to({rotation:64.2326,x:-52.35,y:-111.4},4).to({regX:1.5,regY:8.6,rotation:-46.7079,x:-6.6,y:-199.15},3).to({regX:1.4,regY:8.4,rotation:64.2326,x:-52.35,y:-111.4},3).wait(1).to({regX:1.3,rotation:6.7032,x:-42.05,y:-169.8},5).to({rotation:-15.2948,x:-38.7,y:-204.85},2).to({regX:1.4,regY:8.3,rotation:-48.2972,x:-58.75,y:-261.75},3).to({rotation:-7.3766,x:-20.65,y:-198.35},4).to({regX:1.3,rotation:23.3123,x:-22.55,y:-152.5},3).to({regX:1.4,regY:8.4,rotation:64.2326,x:-52.35,y:-111.4},4).wait(1).to({rotation:75.9292,x:-44.1,y:-54.7},15).wait(1));

	// part13
	this.part13 = new lib.handLeft();
	this.part13.name = "part13";
	this.part13.setTransform(-55.25,-116.05,1,1,30.7327,0,0,12.6,13);

	this.timeline.addTween(cjs.Tween.get(this.part13).to({regX:12.5,scaleX:0.9999,scaleY:0.9999,rotation:36.0109,x:-59.55,y:-114.15},12).to({rotation:32.1729,x:-56.45,y:-115.55},10).to({regX:12.6,scaleX:1,scaleY:1,rotation:30.7327,x:-55.25,y:-116.05},1).to({regX:12.7,regY:13.1,rotation:62.4062,x:-80.55,y:-103.9},4).to({regX:12.6,regY:13,rotation:30.7327,x:-55.25,y:-116.05},4).to({regX:12.5,regY:13.2,scaleX:0.9999,scaleY:0.9999,rotation:-18.6185,x:-12.05,y:-200.05},3).to({regX:12.6,regY:13,scaleX:1,scaleY:1,rotation:30.7327,x:-55.25,y:-116.05},3).wait(1).to({rotation:-26.795,x:-58,y:-167.15},5).to({regY:12.9,scaleX:0.9999,scaleY:0.9999,rotation:-39.3247,x:-28.95,y:-180.7},5).to({regY:13,scaleX:1,scaleY:1,rotation:30.7327,x:-55.25,y:-116.05},11).wait(1).to({regX:12.5,rotation:65.2017,x:-46.7,y:-58},15).wait(1));

	// part14
	this.part14 = new lib.lowerArmLeft();
	this.part14.name = "part14";
	this.part14.setTransform(-92.4,-141.35,1,1,30.7327,0,0,8.4,10.4);

	this.timeline.addTween(cjs.Tween.get(this.part14).to({scaleX:0.9999,scaleY:0.9999,rotation:36.0109,x:-93.45,y:-142.1},12).to({regX:8.3,regY:10.5,rotation:32.1729,x:-92.8,y:-141.65},10).to({regX:8.4,regY:10.4,scaleX:1,scaleY:1,rotation:30.7327,x:-92.4,y:-141.35},1).to({regY:10.3,rotation:62.4062,x:-98.75,y:-145.15},4).to({regY:10.4,rotation:30.7327,x:-92.4,y:-141.35},4).to({regY:10.6,scaleX:0.9999,scaleY:0.9999,rotation:-18.6185,x:-55.4,y:-188.35},3).to({regY:10.4,scaleX:1,scaleY:1,rotation:30.7327,x:-92.4,y:-141.35},3).wait(1).to({regY:10.3,rotation:-26.795,x:-79.15,y:-158.55},5).to({scaleX:0.9999,scaleY:0.9999,rotation:-39.3247,x:-65.3,y:-152.55},5).to({regY:10.4,scaleX:1,scaleY:1,rotation:30.7327,x:-92.4,y:-141.35},11).wait(1).to({regY:10.5,rotation:75.7324,x:-54.95,y:-97.9},15).wait(1));

	// part15
	this.part15 = new lib.upperArmLeft();
	this.part15.name = "part15";
	this.part15.setTransform(-61.15,-174.45,1,1,0,0,0,42.9,7);

	this.timeline.addTween(cjs.Tween.get(this.part15).to({rotation:2.328,y:-173.2},12).to({regX:42.8,rotation:0.6356,y:-174.15},10).to({regX:42.9,rotation:0,y:-174.45},1).to({regX:43,regY:7.1,rotation:13.9718,x:-60.8,y:-166.65},4).to({regX:42.9,regY:7,rotation:0,x:-61.15,y:-174.45},4).to({scaleX:0.9999,scaleY:0.9999,rotation:-113.3869,x:-94.2,y:-205.4},3).to({scaleX:1,scaleY:1,rotation:0,x:-61.15,y:-174.45},3).wait(1).to({rotation:-57.528,x:-85,y:-182.2},5).to({regX:43,rotation:-93.6193,x:-97.95,y:-181.5},5).to({regX:42.9,rotation:0,x:-61.15,y:-174.45},11).wait(1).to({rotation:-44.9994,x:-51.55,y:-142.3},15).wait(1));

	// Layer_2
	this.shadow = new lib.shadow();
	this.shadow.name = "shadow";
	this.shadow.setTransform(-146.05,-13.75,1.1751,0.2043,0,0,0,114.9,114.8);

	this.timeline.addTween(cjs.Tween.get(this.shadow).to({scaleX:1.3774,x:-174.6},12).to({scaleX:1.175,x:-146.05},10).wait(1).to({scaleX:1.3774,x:-174.6},7).to({scaleX:1.175,x:-146.05},7).wait(1).to({x:-93.9,y:-11.25},10).to({x:-146.05,y:-13.75},11).wait(17));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-368.6,-286.1,481.40000000000003,303.70000000000005);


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

	// Layer_2
	this.instance = new lib.Tween1("synched",0);
	this.instance.setTransform(858.55,353.65,0.6813,0.6813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_3
	this.character = new lib.Charactercopy();
	this.character.name = "character";
	this.character.setTransform(140,433.7,0.798,0.798,0,0,0,-68.2,-90.2);

	this.timeline.addTween(cjs.Tween.get(this.character).wait(1));

	// Layer_6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#303030").ss(4,1,1).p("EAnJgJnIKFAAQA6AAAAA5IAARdQAAA5g6AAMhibAAAQg6AAAAg5IAAxdQAAg5A6AAMBYGAAA");
	this.shape.setTransform(475.85,71.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E6E9FF").s().p("EgxNAJoQg6AAAAg5IAAxdQAAg5A6AAMBYGAAAIAQAAIKGAAQA4AAAAA5IAARdQAAA5g4AAg");
	this.shape_1.setTransform(475.85,71.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_1
	this.instance_1 = new lib.Symbol2copy();
	this.instance_1.setTransform(600,243.05,1,1,0,0,0,600,243.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(102,102,102,0.298)").s().p("EgwuAW0Qj9AAgpjVMAAAgqSMBqpAAAMAAAAo6QAAEmkhAHg");
	this.shape_2.setTransform(474.725,146.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.instance_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_mn8, new cjs.Rectangle(0,-131.2,1200,748.5999999999999), null);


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

	// mls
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

	// display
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
	this.instance = new lib.timerbgsc();
	this.instance.setTransform(89.5,71.65,1,1,0,0,0,173.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.os_ingametimer1, new cjs.Rectangle(-245.1,17.2,508.1,112.8), null);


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

	// minute dot
	this.thumb_mn = new lib.os_dragBarButton();
	this.thumb_mn.name = "thumb_mn";
	this.thumb_mn.setTransform(227.55,204.85);

	this.timeline.addTween(cjs.Tween.get(this.thumb_mn).wait(1));

	// hiur dot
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

	// hour bar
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

	// desc dots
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

	// set button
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

	// screen bg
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

	// over buttons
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

	// new way
	this.newWay = new lib.clockitems();
	this.newWay.name = "newWay";
	this.newWay.setTransform(319.35,151.2,1,1,0,0,0,320.9,138.1);
	this.newWay.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.newWay).wait(1));

	// extra buttons
	this.instance = new lib.os_additional_controls();
	this.instance.setTransform(610.6,71.1,1,1,0,0,0,25.4,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// old way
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

}).prototype = getMCSymbolPrototype(lib.duck_race_flascr_set_18, new cjs.Rectangle(-5,-131.2,1205,748.5999999999999), null);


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

	// Layer_1
	this.skin = new lib.base();
	this.skin.name = "skin";
	this.skin.setTransform(500.45,-538.5,1,1,0,0,0,628.8,33.8);

	this.timeline.addTween(cjs.Tween.get(this.skin).wait(1));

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

	// shuffle_button
	this.shuffle = new lib.shuffle_button();
	this.shuffle.name = "shuffle";
	this.shuffle.setTransform(67.85,57.4,1,1,0,0,0,67.5,10.3);
	new cjs.ButtonHelper(this.shuffle, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.shuffle).wait(1));

	// black_bar_items
	this.cog = new lib.os_cogandeye();
	this.cog.name = "cog";
	this.cog.setTransform(22.85,22.55,1,1,0,0,0,22.5,22.5);

	this.timeline.addTween(cjs.Tween.get(this.cog).wait(1));

	// cats
	this.character = new lib.Character();
	this.character.name = "character";
	this.character.setTransform(-215.7,96.8,1,1,0,0,0,-68.2,-90.2);

	this.timeline.addTween(cjs.Tween.get(this.character).wait(1));

	// timer
	this.timer = new lib.os_ingametimer1();
	this.timer.name = "timer";
	this.timer.setTransform(101.2,-0.35,1,1,0,0,0,-280.9,17.1);

	this.timeline.addTween(cjs.Tween.get(this.timer).wait(1));

	// lines
	this.linesHills = new lib.linesandhills();
	this.linesHills.name = "linesHills";
	this.linesHills.setTransform(-1.1,-0.2,1,1,0,0,0,-1.1,79.7);

	this.timeline.addTween(cjs.Tween.get(this.linesHills).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(11.9,-307.3,2382.1,924.7);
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