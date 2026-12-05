function Main(fromURL)
{

	var isAppAlarmClock;
	var allowNumberBubblesOnSlider=true;
	var timeMls;
	var coreData=[];
	var coreTimer;
	var waitTimer;
	var clock;
	var timerMenu;
	var sound;
	var userLogo;
	var cacheQuality=parseFloat(fromURL.c);
	var characters=[];
	var animationCharacters=[];
	var realWindow=Helper.getRealWindow();
	var originalTitle=realWindow.title;
	var listWinners;
	var cache;
	var settings;
	var showNumbers;
	var showNames;
	var prevState={charNum:null,showNumbers:null,showNames:null};
	var fpsTimeout;
	var language;
	var animals=["Dog","Hen","Pig","Goat","Sheep","Cow"];
	var clonedAnimals=[];


	// Change per game as needed
	var characterOriginalBounds={x:0,y:0,width:450,extendedWidth:450,bubbleHeight:200,normalHeight:200};

	var charactersNumber = {max:1000,min:2, nonPremium:6,default:4};
	var charactersNum = charactersNumber.default;

	var timerMusic				= "farm";
	var timersfx				= "bell";
	var trackSpeed 				= Math.getRandomArbitrary(4000,6000); // Speed of the background - which gives the impression of the speed of the race

	var scaleFactor={min:0.2,max:0.4};



	var collarColors=new ColorTool({mc: exportRoot.collar,createShades:true});
	var dogColors = new ColorTool({mc: exportRoot.dogColors,createShades:true});
	var sheepColors = new ColorTool({mc: exportRoot.sheepColors,createShades:true});
	var cowColors = new ColorTool({mc: exportRoot.cowColors,createShades:true});
	var henColors = new ColorTool({mc: exportRoot.henColors,createShades:true});
	var goatColors = new ColorTool({mc: exportRoot.goatColors,createShades:true});
	var pigColors = new ColorTool({mc: exportRoot.pigColors,createShades:true});



	var offScreenPos		= 400; // The distance to move items offscreen - constant to keep the items moving with floor
	var stageDim			= {width:942,height:530};
	var endLineStartPos		= 1000; // Just to get it out the way!
	var trackWidth 			= (exportRoot.hills.nominalBounds.width/2);
	var startLineSpeed 		= (trackSpeed / trackWidth) * (exportRoot.trackStart.x + offScreenPos);


	var knobHorizontalMax	= 650;  // Width of drag bar
	var nonPremiumDragMax	= 310; // Width of drag bar for non-premium users

	var fromServer		= {};



	var finishPrepareTime = (trackSpeed / trackWidth) * (endLineStartPos + offScreenPos);
	var trackStart={x:exportRoot.trackStart.x,y:exportRoot.trackStart.y,startX: exportRoot.trackStart.x};


	function bubbleMaker(character,prop)
	{

		var textWidth;
		var bubleBound;

		cache.uncache(character.no);

		character.no.visible = (showNames || showNumbers);

		if(character.no.txt.text !== '1y')
		{
			character.no.left.x = 2;
			character.no.center.scaleX	= 1;
			character.no.center.x 		= 18;
			character.no.txt.text =	'1y';
			character.no.txt.x =	40;

			character.no.txt.text =	prop.name;
			character.no.txt.textAlign = "right";

		}
		else
		{
			character.no.txt.text =	prop.name;
			character.no.txt.textAlign = "right";
		}

		character.no.txt.lineWidth=null;

		var bds = character.no.txt.getBounds();

		var centerWidth 			= 14; 	// Width of MC
		var leftWidth 				= 17; // Width of MC
		var fixedPoint 				= 35; // The point where the bubble is fixed from
		var rightEdgeOfBubble 		= 81; 	// Right edge of the bubble
		var pushText 				= 30;	// Just a nice distance
		var leftEdge				= Math.floor(((rightEdgeOfBubble - leftWidth) - bds.width));
		var pixelSnapFix			= 2 + (character.scaleX * 2);



		if(leftEdge > 0)
		{
			character.no.txt.textAlign = "center";
		}
		else
		{
			character.no.txt.x     	   += pushText;
			character.no.left.x 		= leftEdge;

			var scaleX 					= (leftEdge + leftWidth)-pixelSnapFix;
			var scaleWidth				= (fixedPoint -scaleX) / centerWidth;

			character.no.center.scaleX	= scaleWidth;
			character.no.center.x 		= scaleX;

		}

		bubleBound=character.no.nominalBounds;
		textWidth=character.no.txt.getMeasuredWidth();



		character.no.setBounds(
			-textWidth,
			0,
			bubleBound.width+textWidth,
			bubleBound.height);



		var cacheQ= (isMobile.apple.device)?cacheQuality/1.2:cacheQuality;
		cache.simple(character.no,cacheQ*character.scaleX);

	}

	function resetGame(e)
	{
		createjs.Sound.stop();
		createjs.Tween.removeAllTweens();

		if (e!=="keepRemoveWinner")timerMenu.resetRemoveWinner();
		timerMenu.hideNextRace();

		if (coreTimer && isAppAlarmClock) timeMls=coreTimer.duration-coreTimer.position;
		if (isAppAlarmClock) setTimers();


		var colorsNeeded=Math.ceil(charactersNum/1);

		collarColors.colorsNeeded(colorsNeeded);
		dogColors.colorsNeeded(colorsNeeded);
		sheepColors.colorsNeeded(colorsNeeded);
		cowColors.colorsNeeded(colorsNeeded);
		henColors.colorsNeeded(colorsNeeded);
		goatColors.colorsNeeded(colorsNeeded);
		pigColors.colorsNeeded(colorsNeeded);



		exportRoot.timer.tStart.text=language.translate("Start");
		exportRoot.hills.x=0;


		timerMenu.showShuffle();
		timerMenu.update(timeMls);

		realWindow.title = originalTitle;
		createjs.Ticker.paused=false;

		listWinners.hideWinOrder();




		exportRoot.trackStart.x=trackStart.x;
		exportRoot.trackStart.y=trackStart.y;
		exportRoot.winLine.x = endLineStartPos;



	}



	function resumeGame()
	{
		sound.playMusic();
		createjs.Ticker.paused=false;
		for (var i=0;i<characters.length;i++) characters[i].instance.play();

	}

	function pauseGame()
	{
		createjs.Sound.stop();
		createjs.Ticker.paused=true;

		for (var i=0;i<characters.length;i++) characters[i].instance.stop();

	}

	function runGame()
	{

		if(!fpsTimeout) fpsTimeout=setTimeout(fpsCheck,5000);

		userLogo.small();
		sound.playMusic();



		createjs.Tween.get().wait(1).call(reallyStart);

		function reallyStart()
		{



			var hillsBound=exportRoot.hills.nominalBounds;
			createjs.Tween.get(exportRoot.hills,{override:true,loop:true}).to({x:-hillsBound.width/2},trackSpeed);
			createjs.Tween.get(exportRoot.trackStart).to({x:-offScreenPos}, startLineSpeed);


			for (var i=0;i<characters.length;i++) characterAnim(i);
			if (!isAppAlarmClock) setTimers();

		}
	}

	function setTimers()
	{
		if (coreTimer)
		{
			coreTimer.removeAllEventListeners();
			createjs.Tween.removeTweens(coreTimer.target);
		}


		coreTimer=createjs.Tween.get({},{ignoreGlobalPause:isAppAlarmClock}).wait(timeMls).call(showWinner);
		coreTimer.addEventListener("change",gameProcess);

		finishPrepareTime=(timeMls - finishPrepareTime<0)?timeMls-100:20000;


		if (waitTimer)
		{
			waitTimer.removeAllEventListeners();
			createjs.Tween.removeTweens(waitTimer.target);
		}
		waitTimer=createjs.Tween.get({}).wait((timeMls - finishPrepareTime)).call(prepareWinner);
	}


	function checkOut()
	{
		var onScreenPosCounter=0;
		for (var i=0;i<characters.length;i++)
		{
			if (characters[i].targetX>0) onScreenPosCounter++;
		}
		return onScreenPosCounter;
	}

	function reArange(characterData)
	{
		var inRace = animationCharacters.map(function(e) {return e.number;});
		var notInRace = coreData.filter(function(e) {return inRace.indexOf(e.number) === -1;});
		notInRace=notInRace.shuffle();
		characterData.name=notInRace[0].name;
		characterData.number=notInRace[0].number;
		bubbleMaker(characterData.instance, notInRace[0]);

	}



	function characterAnim(characterIndex)
	{

		var character=animationCharacters[characterIndex].instance;
		var postDelay=10;
		var preDelay
		if (character.x<0 && charactersNum>100) reArange(animationCharacters[characterIndex]);
		var realFps=createjs.Ticker.getMeasuredFPS();
		var characterScale=character.scaleX;

		var randomX;
		var slowFlag=(realFps<24 && realFps>2 && charactersNum>20);

		var maxCharactersForAnimation=50;

		if (slowFlag && checkOut()>maxCharactersForAnimation)
		{
			randomX=-Math.getRandomArbitrary(characterOriginalBounds.width*characterScale*2,stageDim.width/2);
		}
		else if (slowFlag  && checkOut()<=maxCharactersForAnimation)
		{
			randomX	= Math.getRandomArbitrary(characterOriginalBounds.width*characterScale,stageDim.width-stageDim.width/4);
		}
		else if (characters.length>maxCharactersForAnimation)
		{
			var delta=Helper.convertRange((charactersNum>100)?100:charactersNum,{min:0,max:0.5},{min:4,max:100});
			randomX	= Math.getRandomArbitrary(-stageDim.width*delta,stageDim.width-stageDim.width/4);
		}
		else if (characters.length<=maxCharactersForAnimation)
		{
			randomX	= Math.getRandomArbitrary(characterOriginalBounds.width*characterScale,stageDim.width-stageDim.width/4);
		}


		preDelay=(timeMls < 10000)?0: Math.getRandomArbitrary(5.10);
		var characterSpeed	= Math.getRandomArbitrary(400,1000);

		if (randomX<0)
		{
			postDelay=Math.getRandomArbitrary(100,300);
			if (animationCharacters[characterIndex].firstRun)
			{
				preDelay=(timeMls < 10000)?0: Math.getRandomArbitrary(0,50);
				characterSpeed=Math.getRandomArbitrary(100,300);
			}
		}

		if (animationCharacters[characterIndex].firstRun)
		{
			createjs.Tween.get({},{useTicks:true}).wait(1).call(function ()
			{
				var startFrame=getCharacterStartFrame(character,"run","win");
				character.gotoAndPlay(startFrame);
			});
			if (randomX>0 && characters.length>20)
			{
				randomX	= Math.getRandomArbitrary(0,stageDim.width/2+stageDim.width/4);
				characterSpeed=Math.getRandomArbitrary(100,200);
			}
			animationCharacters[characterIndex].firstRun=false;


		}

		animationCharacters[characterIndex].targetX=randomX;


		createjs.Tween.removeTweens(character);
		var tween=createjs.Tween.get(character,{override:true,useTicks:true}).wait(preDelay).to({x:randomX},characterSpeed).wait(postDelay);
		animationCharacters[characterIndex].tween=tween;
		tween.addEventListener("complete",function (f)
		{
			createjs.Tween.removeTweens(f.target.target);
			tween.removeAllEventListeners();
			tween=null;
			characterAnim(characterIndex);

		});
		tween.addEventListener("change",function (f)
		{
			var character=f.target.target;
			if (character.x>0)
			{
				character.play();

			}
			else
			{
				character.stop();

			}

		});


	}










	function showWinner()
	{

		createjs.Tween.removeAllTweens();
		coreTimer.removeAllEventListeners();
		createjs.Tween.removeTweens(coreTimer.target);

		for (var i=0;i<finishCharacters.length;i++)
		{
			var frame=(i===0)?"win":"lose";
			finishCharacters[i].instance.gotoAndPlay(frame);
			createjs.Tween.get(finishCharacters[i].instance).to({x:finishCharacters[i].finishX},100);
		}
		createjs.Tween.get(exportRoot.winLine,{override:true}).to({x:finishLineX},100);
		Helper.callBackOnTimerFinish();

		sound.playSfx();


		timerMenu.update(0);
		Helper.callBackOnTimerFinish();

		if (isAppAlarmClock) timeMls=Helper.calculateClock(clock.time,clock.ampm);
		if(coreData.length > 2) timerMenu.showNextRace();

		exportRoot.timer.tStart.text="";


		exportRoot.winOrder.alpha = 0;
		exportRoot.winOrder.visible = true;
		var inRace = finishCharacters.map(function(elt) {return elt.number; });
		var notInRace = coreData.filter(function(elt) {return inRace.indexOf(elt.number) === -1;});
		notInRace=notInRace.shuffle();
		var overall=finishCharacters.concat(notInRace);


		createjs.Tween.get(exportRoot.winOrder,{override:true}).to({alpha:1},300).call(listWinners.offerWinOrder,[overall]);


	}

	function chooseWinner()
	{
		var winner=coreData.shuffle()[0];
		var onScreenArr = animationCharacters.filter(function (obj) {return obj.name === winner.name;});

		if (onScreenArr.length===0)
		{
			var characterChange;
			var outOfScreen= animationCharacters.filter(function (obj) {return obj.instance.x < 0;});

			if (outOfScreen.length===0)
			{
				characterChange=animationCharacters.reduce(function(a, b)
				{
					return (a.instance.x < b.instance.x) ? a : b;
				});

			}
			else
			{
				characterChange=outOfScreen[0];
			}
			characterChange.name=winner.name;
			characterChange.number=winner.number;

			bubbleMaker(characterChange.instance,winner);

			characters.sort(function(x,y)
			{ return x.number === characterChange.number ? -1 : y.number === characterChange.number ? 1 : 0; });
			finishCharacters=characters.clone();
			var first=finishCharacters.shift();
			finishCharacters=finishCharacters.shuffle();
			finishCharacters.unshift(first);
		}
		else
		{
			finishCharacters=characters.clone();
			finishCharacters=finishCharacters.shuffle();
		}



	}

	var finishCharacters=[];
	var finishLineX;
	function prepareWinner()
	{
		chooseWinner();
		var timeLeftMls=coreTimer.duration-coreTimer.position;
		if(coreTimer.duration===0) timeLeftMls=1000;



		var characterScale=finishCharacters[0].instance.scaleX;
		var characterRealWidth=(characterOriginalBounds.extendedWidth)*characterScale;



		finishLineX=Helper.convertRange(characterScale,{min:350,max:450},scaleFactor);


		var distanceToFinishLine=timeLeftMls*(trackWidth/trackSpeed);
		exportRoot.winLine.x =finishLineX+distanceToFinishLine;

		createjs.Tween.get(exportRoot.winLine,{override:true}).to({x:finishLineX},timeLeftMls);

		var finishLineOuterBounds=Helper.calcualteDimension(exportRoot.trackStart);
		var character;


		var step=(finishCharacters.length>20)?stageDim.width/finishCharacters.length:finishLineX/(finishCharacters.length);
		if (finishCharacters.length<10) step=step/2;


		if(window.cqRacing){finishCharacters=cqFair.order(finishCharacters);}
		for (var i=0;i<finishCharacters.length;i++)
		{
			character=finishCharacters[i].instance;

			createjs.Tween.removeTweens(character);
			var tween=finishCharacters[i].tween;
			tween.removeAllEventListeners();
			character.play();
			character.visible=true;


			var charPos=Helper.intersect(
				{x1:0,y1:character.y,x2:1000,y2:character.y},
				{x1:finishLineX,y1:finishLineOuterBounds.bottom.y,x2:finishLineX+finishLineOuterBounds.top.x-finishLineOuterBounds.bottom.x,y2:finishLineOuterBounds.top.y}
			);
			var timeDelimiter=Math.getRandomArbitrary(1.2,5.1);
			if (i===0)
			{
				createjs.Tween.get(character,{override:true})
					.to({x:window.cqRacing?cqFair.mid(charPos.x):Math.getRandomArbitrary(0,charPos.x-charPos.x/2)},timeLeftMls-timeLeftMls/timeDelimiter)
					.to({x:charPos.x+characterRealWidth},timeLeftMls/timeDelimiter);
				finishCharacters[i].finishX=charPos.x+characterRealWidth;
			}
			else
			{
				var maxX=charPos.x-step*i;
				var minX=charPos.x-step*(i+1);
				var finishX=(window.cqRacing?charPos.x+characterRealWidth-cqFair.gap(i):Math.getRandomArbitrary(minX,maxX));
				createjs.Tween.get(finishCharacters[i].instance,{override:true})
					.to({x:window.cqRacing?cqFair.mid(charPos.x):Math.getRandomArbitrary(character.x,maxX-Math.getRandomArbitrary(character.x,maxX))},timeLeftMls-timeLeftMls/timeDelimiter)
					.to({x:finishX},timeLeftMls/timeDelimiter);
				finishCharacters[i].finishX=finishX;
			}
		}

	}






	function cacheAll()
	{

		var menuInstance=exportRoot.settings;

		menuInstance.list.thumb.txt.font="20px SANS-SERIF";
		menuInstance.list.thumb.txt.y+=2;


		cache.simple(menuInstance.bg, cacheQuality);
		exportRoot.shuffle.setBounds(0,0,150,30);
		cache.simple(exportRoot.shuffle, cacheQuality);

		cache.deep(menuInstance.timer.oldWay, cacheQuality);
		cache.deep(menuInstance.timer.newWay, cacheQuality);
		cache.simple(menuInstance.back, cacheQuality);
		cache.deep(exportRoot.timer, cacheQuality);

		cache.simple(menuInstance.list.bg, cacheQuality);
		cache.simple(menuInstance.list.thumb.bigShow.bubble, cacheQuality);
		cache.simple(menuInstance.list.thumb.circle, cacheQuality);


		cache.simple(menuInstance.list.premium0, cacheQuality,{x:0,y:0,width:270,height:60});

		cache.simple(exportRoot.siteLogo, cacheQuality);

		cache.deep(exportRoot.cog,cacheQuality);
		cache.deep(exportRoot.settings.lightbox,cacheQuality);
		cache.deep(exportRoot.settings.loader,cacheQuality);



		cache.simple(exportRoot.hills, cacheQuality);
		exportRoot.hills.mouseEnabled=false;






		cache.flat(exportRoot.trackStart,cacheQuality);
		exportRoot.trackStart.mouseEnabled=false;

		cache.flat(exportRoot.winLine,cacheQuality);
		exportRoot.winLine.mouseEnabled=false;




	}




	function createAllCharacters()
	{
		var charNum=(charactersNum>100)?100:charactersNum;
		var i;

		var topTreshold;
		characters.length=0;
		clonedAnimals.length=0;
		if(charactersNum>100)coreData=coreData.shuffle();
		var scale=(charactersNum>100)?Helper.convertRange(charactersNum,{min:scaleFactor.min,max:scaleFactor.max},{min:100,max:1000},true):Helper.convertRange(charNum,scaleFactor,{min:2,max:100},true);

		var trackStartBounds=Helper.calcualteDimension(exportRoot.trackStart);
		var timerMenuHeight=exportRoot.timer.nominalBounds.height;




		if (showNumbers || showNames)
		{
			topTreshold=timerMenuHeight+characterOriginalBounds.bubbleHeight*scale;
		}
		else
		{
			topTreshold=timerMenuHeight+characterOriginalBounds.normalHeight*scale;
		}

		if (topTreshold<trackStartBounds.top.y)
		{
			topTreshold=trackStartBounds.top.y+8;
		}



		 var topIntersectPoint=Helper.intersect(
		 	 {x1:0,y1:topTreshold,x2:1000,y2:topTreshold},
			 {x1:exportRoot.trackStart.x,y1:trackStartBounds.bottom.y,x2:exportRoot.trackStart.x+trackStartBounds.top.x-trackStartBounds.bottom.x,y2:trackStartBounds.top.y}
		 );


		var bottomIntersectPoint=Helper.intersect(
			{x1:0,y1:trackStartBounds.bottom.y,x2:1000,y2:trackStartBounds.bottom.y},
			{x1:exportRoot.trackStart.x,y1:trackStartBounds.bottom.y,x2:exportRoot.trackStart.x+trackStartBounds.top.x-trackStartBounds.bottom.x,y2:trackStartBounds.top.y}

		);



		var maxPerRowFor100=25;
		var columns=100/maxPerRowFor100;

		var charactersPerRow=(charactersNum<=100)?charNum-1:maxPerRowFor100;


		var interpolation=Helper.divideIntoSegments(
			{x:bottomIntersectPoint.x,y:bottomIntersectPoint.y},
			{x:topIntersectPoint.x,y:topIntersectPoint.y},charactersPerRow);




		settings.loaderReset();


		var props=[];
		var prop;


		var colorsNeeded=Math.ceil(charactersNum/1);

		collarColors.colorsNeeded(colorsNeeded);
		dogColors.colorsNeeded(colorsNeeded);
		sheepColors.colorsNeeded(colorsNeeded);
		cowColors.colorsNeeded(colorsNeeded);
		henColors.colorsNeeded(colorsNeeded);
		goatColors.colorsNeeded(colorsNeeded);
		pigColors.colorsNeeded(colorsNeeded);



		for (i=0;i<charNum;i++)
		{
			prop={};

			prop.depth=exportRoot.getChildIndex(exportRoot.settings)-1;

			if(clonedAnimals.length===0) clonedAnimals=animals.clone().shuffle();



			if (coreData[i].visual)
			{
				prop.visual=coreData[i].visual;
			}
			else
			{
				prop.visual={
					animal:clonedAnimals.shift(),
					dogColor:dogColors.getColor(),
					collarColor:collarColors.getColor(),
					sheepColor:sheepColors.getColor(),
					cowColor:cowColors.getColor(),
					henColor:henColors.getColor(),
					goatColor:goatColors.getColor(),
					pigColor:pigColors.getColor()
				};
			}



			if (!coreData[i].visual)coreData[i].visual=prop.visual;

			prop.scaleX = scale;
			prop.scaleY = scale;
			prop.y = (charactersNum>100)?interpolation[Math.floor(i/columns)].y:interpolation[i].y;
			prop.x =  (charactersNum>100)?interpolation[Math.floor(i/columns)].x - (i%columns) * exportRoot.goatInstance.nominalBounds.width*scale:interpolation[i].x;


			prop.number=coreData[i].number;
			prop.name=coreData[i].name;
			if(window.cqTeam&&cqTeam(prop.name)){prop.visual.collarColor=cqTeam(prop.name);}
			props.push(prop);

		}


		createjs.Tween.get().wait(100).call(loadAsChunks,[props]);

	}

	function calculateCharacterProperties(i)
	{

		var character=characters[i].instance;
		characters[i].firstRun=true;
		characters[i].targetX=0;
		character.name="character"+i;
		character.mouseChildren=false;
		character.mouseEnabled=false;
		character.visible=true;

		settings.loaderUpdate(i/characters.length);


		character.x=characters[i].startX;
		character.y=characters[i].startY;
		character.scaleX=characters[i].startScaleX;
		character.scaleY=characters[i].startScaleY;

		createjs.Tween.removeTweens(character);
		character.removeAllEventListeners();

		var characterStartFrame=getCharacterStartFrame(character,"waiting","run");

		///if (character.dogHead) character.dogHead.tongueMoving.gotoAndPlay(Math.getRandomArbitrary(0,character.dogHead.tongueMoving.totalFrames-1));
		////if (character.dogTailMoving) character.dogTailMoving.gotoAndPlay(Math.getRandomArbitrary(0,character.dogTailMoving.totalFrames-1));

		character.gotoAndPlay(characterStartFrame);

		(i===characters.length-1) ? completeCharacterSetup():calculateCharacterProperties(i+1);

	}

	function getCharacterStartFrame(character,startFrame,endFrame)
	{
		var labels=character.labels;
		var start,end;
		for (var i=0;i<labels.length;i++)
		{
			if (labels[i].label===startFrame) start=labels[i].position;
			if (labels[i].label===endFrame) end=labels[i].position-1;
		}

		return Math.getRandomArbitrary(start,end);

	}





	function loadAsChunks(props)
	{
		var chunks=parseInt(fromURL.loadingChunks);
		var delay=parseInt(fromURL.loadingDelay);
		settings.loaderUpdate(0.1);
		var counter=0;
		var divider=Helper.convertRange(props.length,{min:1,max:chunks},{min:2,max:100});
		for (var i=0;i<props.length;i++)
		{
			if (i>(props.length/divider)*(counter+1)) counter++;
			createjs.Tween.get().wait(counter*delay).call(createCharacter,[props,i]);
		}
		createjs.Tween.get().wait((counter*delay)+10).call(completeCharacterSetup);
	}

	function isMoreDeeper(movieClip)
	{
		var mainKeys = Object.keys(movieClip);

		for(var i=0; i<mainKeys.length; i++)
		{
			var mainKey=mainKeys[i];

			var mainItem=movieClip[mainKey];
			if (mainItem instanceof createjs.MovieClip && mainKey!=="parent") return true;

		}
		return false;
	}



	function getColor(itemName,color,colorInstance)
	{
		var data=itemName.split(("_"));
		var newColor;
		if(data[1] && data[1]==="less")
		{
			newColor=colorInstance.colorShift(color,parseFloat(data[2]))
		}
		else if(data[1] && data[1]==="more")
		{
			newColor=colorInstance.colorShift(color,-1*parseFloat(data[2]))
		}
		else if (data[1] && data[1]==="random")
		{
			newColor="#" + (Math.round(Math.random() * 0XFFFFFF)).toString(16);
		}
		else
		{
			newColor=color;
		}

		return newColor;

	}
	function goThrough(movieClip,color,colorInstance,prop)
	{


		var mainKeys = Object.keys(movieClip);


		// cow.cowBody.collar.inner
		// dogInstance.dogBody.collar.inner
		// goatInstance.goatBody.collar.inner
		// sheep.sheepBody.collar
		// pigInstance.pigBody.collar.inner
		// chickenInstance.chickenHead.collar.inner


		if ((movieClip.name && movieClip.name.indexOf("Body")!==-1 && movieClip.name!=="chickenBody") || (movieClip.name==="chickenHead"))
		{
				movieClip.collar.inner.shape.graphics._fill.style = prop.collarColor;
				console.log(movieClip.name)

		}






		for(var i = 0; i < mainKeys.length; i++)
		{
			var mainKey=mainKeys[i];
			var mainItem=movieClip[mainKey];




			if (mainItem instanceof createjs.MovieClip && mainKey!=="parent")
			{
				var itemName=mainItem.name;
				if (itemName && itemName.indexOf("main")!==-1)
				{

					var newColor=getColor(itemName,color,colorInstance);
					if(mainItem.shape)
					{
						mainItem.shape.graphics._fill.style = newColor;
					}
				}

				if (isMoreDeeper(mainItem))
				{
					goThrough(mainItem,color,colorInstance,prop);
				}

			}

		}
	}




	function createCharacter(props,i)
	{


		var prop=props[i];


		var character=new lib[prop.visual.animal]();
		var animalColor=prop.visual.animal.toLowerCase()+"Color";

		var animalColorInstance;
		switch (prop.visual.animal.toLowerCase())
		{
			case "dog":
				animalColorInstance=dogColors;
				break;
			case "hen":
				animalColorInstance=henColors;
				break;
			case "cow":
				animalColorInstance=cowColors;
				break;
			case "sheep":
				animalColorInstance=sheepColors;
				break;
			case "goat":
				animalColorInstance=goatColors;
				break;
			case "pig":
				animalColorInstance=pigColors;
				break;

		}



		character.name="character"+i;
		character.mouseChildren = false;
		character.mouseEnabled=false;


		character.gotoAndStop(0);

		goThrough(character,prop.visual[animalColor],animalColorInstance,prop.visual)





		settings.loaderUpdate(i/props.length);



		 character.x=prop.x;
		 character.y=prop.y;
		 character.scaleX=prop.scaleX;
		 character.scaleY=prop.scaleY;

		character.no.visible = false;




		characters.push(
			{
				instance:character,
				name:prop.name,
				number:prop.number,
				startX:character.x,
				startY:character.y,
				startScaleX: character.scaleX,
				startScaleY: character.scaleY,
				firstRun:true,
				targetX:0
		});

		bubbleMaker(character, {name:prop.name, number:prop.number});


		var cacheQ= (isMobile.apple.device)?cacheQuality/2:cacheQuality/1.5;
		cache.flat(character,cacheQ);


		var characterStartFrame=getCharacterStartFrame(character,"waiting","run");
		///if(character.dogHead) character.dogHead.tongueMoving.gotoAndPlay(Math.getRandomArbitrary(0,character.dogHead.tongueMoving.totalFrames-1));
		///if(character.dogTailMoving) character.dogTailMoving.gotoAndPlay(Math.getRandomArbitrary(0,character.dogTailMoving.totalFrames-1));

		character.gotoAndPlay(characterStartFrame);
		exportRoot.addChildAt(character,prop.depth);

	}


	function completeCharacterSetup()
	{
		isShuffleAllowed=true;
		settings.fakeLoader("hide");
		settings.hide();
		animationCharacters=characters.clone();
		animationCharacters=animationCharacters.shuffle();


		exportRoot.timer.parent.setChildIndex(exportRoot.timer,exportRoot.timer.parent.numChildren-1);
		exportRoot.settings.mouseEnabled = true;

		trackStart.x = trackStart.startX;




		if (charactersNum<=4)
		{
			cache.uncache(exportRoot.trackStart.showNos);
			cache.uncache(exportRoot.winLine.showNos);

			var frame=4-charactersNum;
			exportRoot.trackStart.showNos.visible=true;
			exportRoot.winLine.showNos.visible=true;
			exportRoot.trackStart.showNos.gotoAndStop(frame);
			exportRoot.winLine.showNos.gotoAndStop(frame);

			cache.simple(exportRoot.trackStart.showNos,cacheQuality);
			cache.simple(exportRoot.winLine.showNos,cacheQuality);

		}
		else
		{
			exportRoot.trackStart.showNos.visible=false;
			exportRoot.winLine.showNos.visible=false;
		}



		exportRoot.trackStart.x = trackStart.x;
		exportRoot.setChildIndex(exportRoot.settings,exportRoot.numChildren-1);
		exportRoot.setChildIndex(exportRoot.winOrder,exportRoot.numChildren-1);


		userLogo.big();

	}





	function setCharacterInitialProperties(e)
	{

		if ((prevState.charNum===null || prevState.charNum!==charactersNum)||(prevState.showNumbers===null || prevState.showNumbers!==showNumbers) || (prevState.showNames===null || prevState.showNames!==showNames))
		{
			for (var i=0;i<characters.length;i++)
			{
				var character = characters[i].instance;
				character.removeAllEventListeners();
				createjs.Tween.removeTweens(character);
				cache.unFlat(character);
				character.gotoAndStop(0);
				exportRoot.removeChild(character);
				character=null;

			}

			characters.length=0;
			clonedAnimals.length=0;
			createAllCharacters(charactersNum);
			prevState.charNum=charactersNum;
			prevState.showNumbers=showNumbers;
			prevState.showNames=showNames;
		}
		else
		{
			calculateCharacterProperties(0);
		}

		timerMenu.update(timeMls);



	}



	var once=false;
	function gameProcess(e)
	{
		var leftTime=(e.target.duration-e.target.position);
		timerMenu.update(leftTime);
		if (isAppAlarmClock  && leftTime<60*1000 && exportRoot.timer.tStart.text.toLowerCase()!==language.translate("start").toLowerCase())
		{
			once=true;
		}
		if (isAppAlarmClock  && leftTime<60*1000 && createjs.Ticker.paused) resumeGame();
		if (!once && !exportRoot.settings.loader.visible && isAppAlarmClock  && exportRoot.timer.tStart.text.toLowerCase()===language.translate("start").toLowerCase() && leftTime<60*1000)
		{
			once=true;
			exportRoot.timer.bStart.dispatchEvent("mousedown");
		}
		else if (once && !exportRoot.settings.loader.visible && isAppAlarmClock  && exportRoot.timer.tStart.text.toLowerCase()===language.translate("start").toLowerCase() && leftTime<60*1000)
		{
			coreTimer.removeAllEventListeners();
			waitTimer.removeAllEventListeners();
			createjs.Tween.removeAllTweens();
			gotoSettings(e);
		}
	}


	function gotoSettings()
	{
		settings.show();
		listWinners.hideOnlyList();
	}


	function fpsCheck()
	{

		var fps=createjs.Ticker.getMeasuredFPS();
		if(fps>2 && fps<12 && !document.hidden)
		{

			clearTimeout(fpsTimeout);

			exportRoot.slowWarning.alpha = 0;
			exportRoot.slowWarning.visible = true;
			exportRoot.slowWarning.y+=20;
			createjs.Tween.get(exportRoot.slowWarning,{override:true}).to({alpha:1},300);

			exportRoot.slowWarning.on("mousedown",function(){window.open('https://www.online-stopwatch.com/help/#slowracetimers','_blank');});
		}

	}


	function removeWinner()
	{
		var characterNumber=finishCharacters[0].number;
		var characterInstance=finishCharacters[0].instance;



		characterInstance.parent.removeChild(characterInstance);
		characters = characters.filter(function(e) {return e.number !== characterNumber;});

		coreData = coreData.filter(function(e) {return e.number !== characterNumber;});


		var result = coreData.map(function(a) {return a.name;});

		if (showNames) settings.removeWinner(result.join("\n"));
		charactersNum = coreData.length;

		resetGame("keepRemoveWinner");
		setCharacterInitialProperties();
	}



	function clearGame()
	{

		resetGame("keepRemoveWinner");
		settings.fakeLoader("show");
		calculateCharacterProperties(0);
	}


	var isShuffleAllowed=true;
	function shuffle()
	{
		if (!isShuffleAllowed) return;
		isShuffleAllowed=false;
		settings.fakeLoader("show");
		coreData=coreData.shuffle();

		coreData = coreData.map(function(obj) {obj.character=undefined;return obj;});

		prevState.showNames=null;
		setCharacterInitialProperties();

	}



	(function ()
	{

		language=new Language(fromURL.language);
		language.init();


		cache=new Cache();
		cacheAll();

		listWinners = new ListWinners(exportRoot.winOrder,$("#listwinners"),showNames,showNumbers);


		exportRoot.settings.back.cursor = "pointer";
		exportRoot.slowWarning.cursor = "pointer";
		exportRoot.winOrder.cursor = "pointer";
		exportRoot.settings.lightbox.saveCover.cursor = "default";
		exportRoot.settings.list.listCover.cursor = "default";




		if(!urlData.userType)
		{
			knobHorizontalMax = nonPremiumDragMax;
			charactersNum = charactersNumber.default;
			if (fromURL.characters)
			{
				charactersNum=(parseInt(fromURL.characters)>charactersNumber.nonPremium)?charactersNumber.default:parseInt(fromURL.characters);
				if (charactersNum<charactersNumber.min) charactersNum=charactersNumber.min;
				if(isNaN(charactersNum)) charactersNum=charactersNumber.default;
			}
			exportRoot.settings.list.premium1.on("mousedown",function(){window.open('https://www.online-stopwatch.com/premium/','_blank');});
			exportRoot.settings.list.premium0.on("mousedown",function(){window.open('https://www.online-stopwatch.com/premium/','_blank');});
		}
		else
		{
			charactersNum=(fromURL.characters)?parseInt(fromURL.characters):charactersNumber.default;
			if (charactersNum>charactersNumber.max) charactersNum=charactersNumber.max;
			if (charactersNum<charactersNumber.min) charactersNum=charactersNumber.min;
			if(isNaN(charactersNum)) charactersNum=charactersNumber.default;

			exportRoot.settings.list.premiumOver.gotoAndStop(1);
			exportRoot.settings.list.showMax.text = charactersNumber.max;

		}

		if (fromURL.r)
		{

			createjs.EventDispatcher.initialize(Server.prototype);
			var server=new Server();
			server.addEventListener("serverAnswer",function (e)
			{
				server.removeAllEventListeners();
				fromServer=e.data;

				var namesFromServer=fromServer.list.split(",");
				fromServer.list=namesFromServer;

				coreData=Helper.generateCoreData(namesFromServer);

				init();
			});
			server.load({r:fromURL.r});
		}
		else
		{
			fromServer.owner="other";
			fromServer.type=(urlData.userType)?"premium":"free";

			var namesFromServer=Helper.defaultList.split(",");
			fromServer.list=namesFromServer;

			coreData=Helper.generateCoreData(namesFromServer);

			prevState.showNumbers=null;


			init();
		}
	})();

	function init()
	{
		$("canvas").show();
		$("#loader").hide();
		var keybrd=new Keybrd(exportRoot.settings,exportRoot.timer,["titleInput","namesList","selectDrop"]);
		keybrd.init();



		var timerProps={
			language:language,
			timerInstance:exportRoot.timer,
			backInstance:exportRoot.back,
			shuffleInstance:exportRoot.shuffle,
			display:fromURL.display
		};
		createjs.EventDispatcher.initialize(TimerMenu.prototype);
		timerMenu=new TimerMenu(timerProps);
		timerMenu.addEventListener("pause",pauseGame);
		timerMenu.addEventListener("run",runGame);
		timerMenu.addEventListener("resume",resumeGame);
		timerMenu.addEventListener("clear",clearGame);
		timerMenu.addEventListener("settings",gotoSettings);
		timerMenu.addEventListener("removewinner",removeWinner);
		timerMenu.addEventListener("shuffle",shuffle);
		timerMenu.init();







		var soundProps={
			timerMenu:timerMenu,
			settingsMenu:exportRoot.settings,
			menuInstance:exportRoot.cog,
			musicInstance:exportRoot.music,
			sfxInstance:exportRoot.sfx,
			musicOff:(fromURL.musicOff === 'true'),
			sfxOff:(fromURL.sfxOff === 'true'),
			musicToPlay:timerMusic,
			sfxToPlay:timersfx,
			musicVolume:0.5,
			sfxVolume:1

		};

		createjs.EventDispatcher.initialize(Sound.prototype);
		sound=new Sound(soundProps);
		sound.init();


		var logoProps={
			settings:exportRoot.settings,
			image:fromURL.logo,
			premium:{
				image1000:fromURL.premium1000
			},
			type:fromServer.type
		};
		userLogo=new UserLogo(logoProps);

		if (fromURL.premium0) cache.simple(fromURL.premium0.part1,cacheQuality);



		var settingsProps={
			allowNumberBubblesOnSlider:allowNumberBubblesOnSlider,
			language:language,
			characterNum:charactersNum,
			menuInstance:exportRoot.settings,
			timerInstance:exportRoot.timer,
			knobMax:knobHorizontalMax,
			freeMaxAllowed:false,
			characterMaxNum:(fromServer.type==="free")?charactersNumber.nonPremium:charactersNumber.max,
			characterMinNum:charactersNumber.min,
			soundClass:sound,
			fromServer:fromServer,
			fromURL:fromURL

		};

		createjs.EventDispatcher.initialize(Settings.prototype);
		settings=new Settings(settingsProps);
		settings.addEventListener("complete",function (e)
		{

			isAppAlarmClock=exportRoot.settings.timer.newWay.visible;
once=false;
			clock=e.data.clock;
			timerMenu.showClock(clock);
			if (isAppAlarmClock)
			{
				timeMls=Helper.calculateClock(clock.time,clock.ampm);
			}
			else
			{
				timeMls=e.data.timerMilliseconds;
			}
			charactersNum=e.data.characterNum;
			showNumbers=e.data.showNumbers;
			timerMenu.changeDisplayType(e.data.display);
			userLogo.isVisible(e.data.isLogoVisible);
			var namesFromServer;
			if (e.data.list)
			{
				namesFromServer=e.data.list;
				coreData=Helper.generateCoreData(namesFromServer);
				showNames=true;
				showNumbers=false;
			}
			else
			{
				namesFromServer=Helper.generateIncrementalArray(charactersNum);
				coreData=Helper.generateCoreData(namesFromServer);
				showNames=false;
			}
			charactersNum=coreData.length;
			if(window.cqRacing){showNames=true;showNumbers=false;}
			timerMenu.changeToShuffle();
			prevState.charNum=null;
			if (coreTimer)
			{
				coreTimer.removeAllEventListeners();
				createjs.Tween.removeTweens(coreTimer.target);
				coreTimer=null;
			}
			resetGame();
			setCharacterInitialProperties();
		});
		settings.init();
	}
}
