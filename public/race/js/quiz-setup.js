// Opened by the Christmas quiz: the chosen teams are the racers, and the race opens on the start screen.
(function () {
    var COLORS = {"1": "#e0283f", "2": "#2b6fd6", "3": "#1fa463", "4": "#f08a00", "5": "#8e3bd1", "6": "#e6b400", "7": "#e83fb0", "8": "#12b5d6", "9": "#8a5a3c", "0": "#5f6f86"};
    var teams = [];
    try { teams = JSON.parse(localStorage.getItem('sceneItTeamNames') || '[]'); } catch (e) {}

    window.cqTeam = function (name) { return COLORS[name] || null; };
    window.open = function () { return null; }; // never leave the quiz for another website

    function clearBg() {
        ['animation_container', 'canvas'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.style.backgroundColor = 'transparent';
        });
    }
    clearBg();
    setTimeout(clearBg, 500);
    setTimeout(clearBg, 1500);

    // race drama: see src/show/fair.js for where the weights come from
    var luck = {};
    try { luck = JSON.parse(localStorage.getItem('cqRaceLuck') || '{}'); } catch (e) {}
    // now and then somebody sprints clear: `runner` leads going into the last stretch (and may be caught),
    // `lead` is how far a winner pulls away at the line
    var runner = -1, count = 0, lead = 0;
    window.cqFair = {
        // weighted draw for the finishing order, winner first
        order: function (list) {
            var left = list.slice(), out = [];
            var w = function (c) { return luck[c.name] || 1; };
            count = 0;
            runner = Math.random() < 0.35 ? Math.floor(Math.random() * list.length) : -1;
            lead = Math.random() < 0.25 ? 120 + Math.random() * 90 : 0;
            while (left.length) {
                var r = Math.random() * left.reduce(function (a, c) { return a + w(c); }, 0), i = 0;
                while (i < left.length - 1 && (r -= w(left[i])) > 0) i++;
                out.push(left.splice(i, 1)[0]);
            }
            return out;
        },
        // where a racer is just before the final sprint: the same spread for winner and loser
        mid: function (lineX) { return lineX * (count++ === runner ? 0.9 + Math.random() * 0.08 : 0.1 + Math.random() * 0.6); },
        // how far behind the winner the racer in place i finishes: usually a tight pack
        gap: function (i) { return lead + i * 42 + Math.random() * 16 - 8; }
    };

    if (!teams.length || !window.Helper) return;
    // a racer's "name" and "number" are both its team number (team 10 is 0), drawn as a team-colour dot
    var racers = function () { return teams.map(function (id) { return { name: id, number: Number(id) }; }); };
    Helper.generateCoreData = racers;
    Helper.generateIncrementalArray = function () { return teams.slice(); };
    Helper.defaultList = teams.join(',');
    window.cqRacing = true; // main.js then shows each racer's team dot overhead

    // press "Set" for the teacher
    var tries = 0;
    var timer = setInterval(function () {
        var menu = window.exportRoot && exportRoot.settings;
        if (++tries > 200) clearInterval(timer);
        if (!menu || !menu.visible || !menu.timer || !menu.timer.oldWay || !menu.timer.oldWay.btnset) return;
        clearInterval(timer);
        setTimeout(function () { menu.timer.oldWay.btnset.dispatchEvent(new createjs.Event('mousedown')); }, 800);
    }, 400);
})();
