import { useState } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html,body{background:#0a0a0a;overflow-x:hidden;}

  /* ── APP SHELL ── */
  .app{
    background:#0a0a0a;color:#f0ede6;font-family:'DM Sans',sans-serif;
    max-width:430px;margin:0 auto;min-height:100vh;
    display:flex;flex-direction:column;position:relative;
  }
  .screen{flex:1;overflow-y:auto;padding-bottom:80px;}
  .screen::-webkit-scrollbar{display:none;}

  /* ── TOP BAR ── */
  .topbar{
    position:sticky;top:0;z-index:50;
    background:rgba(10,10,10,0.92);backdrop-filter:blur(12px);
    border-bottom:1px solid #1e1e1e;
    padding:14px 20px 12px;
    display:flex;align-items:center;justify-content:space-between;
  }
  .topbar-title{font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:#f0ede6;}
  .topbar-badge{background:#E8FF47;color:#0a0a0a;font-family:'Bebas Neue',sans-serif;font-size:11px;letter-spacing:1px;border-radius:20px;padding:3px 10px;}

  /* ── BOTTOM NAV ── */
  .bottom-nav{
    position:fixed;bottom:0;left:50%;transform:translateX(-50%);
    width:100%;max-width:430px;z-index:100;
    background:rgba(12,12,12,0.97);backdrop-filter:blur(16px);
    border-top:1px solid #1e1e1e;
    display:flex;align-items:center;
    padding:8px 4px 12px;
  }
  .nav-btn{
    flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;
    background:none;border:none;cursor:pointer;padding:4px 2px;
    color:#444;transition:color 0.2s;
  }
  .nav-btn.active{color:#E8FF47;}
  .nav-btn.active .nav-icon{color:#E8FF47;}
  .nav-icon{font-size:20px;line-height:1;}
  .nav-label{font-family:'Bebas Neue',sans-serif;font-size:10px;letter-spacing:1px;}

  /* ── SHARED ── */
  .px{padding-left:16px;padding-right:16px;}
  .section-gap{padding-top:20px;}
  .sec-title{
    font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:2px;
    color:#f0ede6;margin-bottom:12px;display:flex;align-items:center;gap:8px;
  }
  .sec-title::after{content:'';flex:1;height:1px;background:#1e1e1e;}
  .card{background:#161616;border:1px solid #222;border-radius:14px;overflow:hidden;}
  .card+.card{margin-top:10px;}
  .pill{display:inline-flex;align-items:center;gap:4px;background:#1e1e1e;border:1px solid #2a2a2a;border-radius:20px;padding:4px 10px;font-size:11px;color:#888;}

  /* ── HOME SCREEN ── */
  .hero-bg{
    background:linear-gradient(160deg,#0a0a0a 60%,#111400);
    padding:28px 16px 24px;position:relative;overflow:hidden;
  }
  .hero-bg::before{content:'';position:absolute;top:-40px;right:-40px;width:200px;height:200px;background:radial-gradient(circle,rgba(232,255,71,0.08) 0%,transparent 70%);pointer-events:none;}
  .hero-eye{font-family:'Bebas Neue',sans-serif;font-size:10px;letter-spacing:4px;color:#E8FF47;margin-bottom:8px;}
  .hero-h{font-family:'Bebas Neue',sans-serif;font-size:52px;line-height:0.9;color:#f0ede6;margin-bottom:4px;}
  .hero-h span{color:#E8FF47;}
  .hero-sub{font-size:12px;color:#555;margin-top:8px;}
  .stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 16px 0;}
  .stat-box{background:#161616;border:1px solid #222;border-radius:12px;padding:12px 10px;text-align:center;}
  .stat-box-label{font-size:9px;letter-spacing:2px;color:#555;text-transform:uppercase;margin-bottom:4px;}
  .stat-box-val{font-family:'Bebas Neue',sans-serif;font-size:22px;color:#E8FF47;line-height:1;}
  .equip-scroll{display:flex;gap:8px;overflow-x:auto;padding:16px 16px 0;scrollbar-width:none;}
  .equip-scroll::-webkit-scrollbar{display:none;}
  .equip-pill{display:flex;align-items:center;gap:5px;background:#161616;border:1px solid #222;border-radius:20px;padding:6px 12px;font-size:11px;color:#aaa;white-space:nowrap;flex-shrink:0;}

  .warn-box{margin:16px 16px 0;background:#1a1500;border:1px solid #332800;border-left:3px solid #E8FF47;border-radius:10px;padding:12px 14px;font-size:12px;color:#b8a880;line-height:1.6;}
  .warn-box strong{color:#E8FF47;}

  /* ROADMAP */
  .tl-item{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-bottom:1px solid #1a1a1a;}
  .tl-item:last-child{border-bottom:none;}
  .tl-num{font-family:'Bebas Neue',sans-serif;font-size:28px;color:#222;line-height:1;min-width:30px;}
  .tl-body{flex:1;}
  .tl-period{font-size:9px;letter-spacing:2px;color:#E8FF47;text-transform:uppercase;margin-bottom:2px;}
  .tl-name{font-size:14px;font-weight:600;color:#f0ede6;margin-bottom:2px;}
  .tl-desc{font-size:11px;color:#555;line-height:1.5;}
  .tl-badge{background:#1e1e1e;border:1px solid #2a2a2a;border-radius:20px;padding:3px 9px;font-size:10px;font-family:'Bebas Neue',sans-serif;letter-spacing:1px;color:#E8FF47;white-space:nowrap;margin-top:6px;display:inline-block;}

  /* PROGRESS BARS */
  .prog-row{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
  .prog-row:last-child{margin-bottom:0;}
  .prog-lbl{font-size:10px;color:#555;min-width:62px;letter-spacing:1px;text-transform:uppercase;}
  .prog-bg{flex:1;height:5px;background:#1e1e1e;border-radius:3px;overflow:hidden;}
  .prog-fill{height:100%;background:#E8FF47;border-radius:3px;}
  .prog-kg{font-family:'Bebas Neue',sans-serif;font-size:12px;color:#E8FF47;min-width:58px;text-align:right;}

  /* ── WORKOUT SCREEN ── */
  .week-tabs{display:flex;gap:6px;overflow-x:auto;padding:0 16px 0;margin-bottom:14px;scrollbar-width:none;}
  .week-tabs::-webkit-scrollbar{display:none;}
  .wtab{background:#161616;border:1px solid #222;border-radius:8px;padding:8px 14px;font-family:'Bebas Neue',sans-serif;font-size:13px;letter-spacing:1px;color:#555;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all 0.2s;}
  .wtab.active{background:#E8FF47;border-color:#E8FF47;color:#0a0a0a;}

  /* JOG CARD */
  .jog-card{background:#0d1a20;border:1px solid #1a3040;border-radius:14px;padding:14px 16px;margin:0 16px 12px;}
  .jog-card-title{font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:1px;color:#47C8FF;margin-bottom:2px;}
  .jog-card-sub{font-size:10px;color:#335566;margin-bottom:10px;}
  .jog-phase{display:flex;gap:8px;align-items:flex-start;margin-bottom:7px;}
  .jog-dot{width:5px;height:5px;border-radius:50%;background:#47C8FF;flex-shrink:0;margin-top:5px;}
  .jog-phase-name{font-size:11px;font-weight:600;color:#a0d8e8;margin-bottom:1px;}
  .jog-phase-desc{font-size:10px;color:#446677;line-height:1.5;}
  .jog-tips-wrap{margin-top:8px;padding-top:8px;border-top:1px solid #1a3040;}
  .jog-tip{font-size:10px;color:#446677;padding-left:12px;position:relative;margin-bottom:3px;line-height:1.5;}
  .jog-tip::before{content:'✓';position:absolute;left:0;color:#47C8FF;font-size:9px;}

  /* DAY CARDS */
  .day-card{background:#161616;border:1px solid #1e1e1e;border-radius:14px;overflow:hidden;margin:0 16px 10px;}
  .day-hdr{display:flex;align-items:center;gap:10px;padding:13px 14px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;}
  .day-dot{width:8px;height:8px;border-radius:50%;background:#E8FF47;flex-shrink:0;}
  .day-dot.rest{background:#333;}
  .day-dot.jog{background:#47C8FF;}
  .day-info{flex:1;min-width:0;}
  .day-name{font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:1px;color:#f0ede6;}
  .day-type{font-size:10px;color:#555;text-transform:uppercase;letter-spacing:1px;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .day-right{display:flex;align-items:center;gap:6px;flex-shrink:0;}
  .day-time-pill{background:#0d1a0d;border:1px solid #1a3a1a;border-radius:10px;padding:3px 7px;font-size:9px;font-family:'Bebas Neue',sans-serif;letter-spacing:1px;color:#5dff5d;white-space:nowrap;}
  .day-chev{color:#333;font-size:11px;transition:transform 0.2s;}
  .day-chev.open{transform:rotate(180deg);color:#E8FF47;}
  .day-body{padding:0 14px 14px;border-top:1px solid #1a1a1a;}
  .rest-msg{padding:12px 14px;text-align:center;font-size:12px;color:#444;border-top:1px solid #1a1a1a;}

  /* EXERCISE ROWS */
  .ex-list{margin-top:10px;display:flex;flex-direction:column;gap:0;}
  .ex-item{border-bottom:1px solid #1a1a1a;}
  .ex-item:last-child{border-bottom:none;}
  .ex-item-hdr{display:flex;align-items:center;gap:8px;padding:10px 0;cursor:pointer;-webkit-tap-highlight-color:transparent;}
  .ex-chev{font-size:9px;color:#444;transition:transform 0.2s;flex-shrink:0;}
  .ex-chev.open{transform:rotate(90deg);color:#E8FF47;}
  .etag{font-size:8px;border-radius:4px;padding:2px 5px;font-family:'Bebas Neue',sans-serif;letter-spacing:1px;flex-shrink:0;border:1px solid;}
  .etag.db{color:#E8FF47;border-color:#E8FF47;background:#111100;}
  .etag.cable{color:#ff8844;border-color:#ff8844;background:#150800;}
  .etag.band{color:#44ff88;border-color:#44ff88;background:#001508;}
  .etag.bw{color:#888;border-color:#555;background:#111;}
  .ex-name{font-size:13px;font-weight:500;color:#e0ddd6;flex:1;line-height:1.3;}
  .ex-meta{display:flex;gap:8px;align-items:center;flex-shrink:0;}
  .ex-sets-reps{font-family:'Bebas Neue',sans-serif;font-size:13px;color:#E8FF47;letter-spacing:1px;}
  .ex-rest{font-size:10px;color:#444;}
  .ex-detail{background:#0f0f0f;border:1px solid #1a1a1a;border-radius:10px;padding:12px;margin-bottom:8px;}
  .ex-detail-ttl{font-size:9px;letter-spacing:2px;color:#E8FF47;text-transform:uppercase;margin-bottom:8px;}
  .ex-steps{list-style:none;display:flex;flex-direction:column;gap:5px;margin-bottom:10px;}
  .ex-steps li{font-size:11px;color:#777;line-height:1.5;padding-left:14px;position:relative;}
  .ex-steps li::before{content:'→';position:absolute;left:0;color:#444;font-size:9px;top:2px;}
  .ex-posture-block{padding-top:8px;border-top:1px solid #1a1a1a;margin-bottom:8px;}
  .ex-posture-lbl{font-size:9px;letter-spacing:2px;color:#47C8FF;text-transform:uppercase;margin-bottom:4px;}
  .ex-posture-txt{font-size:11px;color:#555;line-height:1.5;}
  .yt-btn{display:inline-flex;align-items:center;gap:5px;background:#1a0000;border:1px solid #cc2222;border-radius:6px;padding:6px 11px;color:#ff5555;font-size:11px;font-weight:600;text-decoration:none;}
  .abs-finish{margin-top:10px;background:#120012;border:1px solid #2a002a;border-radius:10px;padding:10px 12px;display:flex;align-items:flex-start;gap:8px;}
  .abs-finish-icon{font-size:16px;flex-shrink:0;margin-top:1px;}
  .abs-finish-title{font-family:'Bebas Neue',sans-serif;font-size:13px;letter-spacing:1px;color:#FF47E8;}
  .abs-finish-desc{font-size:10px;color:#553355;line-height:1.5;margin-top:2px;}

  /* ── ABS SCREEN ── */
  .abs-truth-box{margin:0 16px 16px;background:#120012;border:1px solid #2a002a;border-left:3px solid #FF47E8;border-radius:12px;padding:12px 14px;font-size:12px;color:#c090c0;line-height:1.6;}
  .abs-truth-box strong{color:#FF47E8;}
  .abs-phase-scroll{display:flex;gap:6px;overflow-x:auto;padding:0 16px 0;margin-bottom:14px;scrollbar-width:none;}
  .abs-phase-scroll::-webkit-scrollbar{display:none;}
  .abs-ptab{background:#161616;border:1px solid #2a2a2a;border-radius:8px;padding:8px 14px;font-family:'Bebas Neue',sans-serif;font-size:12px;letter-spacing:1px;color:#555;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all 0.2s;}
  .abs-ptab.active{background:#FF47E8;border-color:#FF47E8;color:#0a0a0a;}
  .abs-circuit-card{background:#120012;border:1px solid #2a002a;border-radius:14px;overflow:hidden;margin:0 16px 12px;}
  .abs-circuit-hdr{padding:12px 14px;border-bottom:1px solid #200020;display:flex;justify-content:space-between;align-items:center;}
  .abs-circuit-title{font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:1px;color:#FF47E8;}
  .abs-circuit-meta{font-size:10px;color:#553355;}
  .abs-ex-row{padding:12px 14px;border-bottom:1px solid #1a001a;cursor:pointer;-webkit-tap-highlight-color:transparent;}
  .abs-ex-row:last-child{border-bottom:none;}
  .abs-ex-hdr{display:flex;align-items:center;gap:10px;}
  .abs-ex-num{font-family:'Bebas Neue',sans-serif;font-size:24px;color:#1e001e;min-width:26px;line-height:1;}
  .abs-ex-info{flex:1;}
  .abs-ex-name{font-size:13px;font-weight:600;color:#f0ede6;display:flex;align-items:center;gap:6px;}
  .abs-ex-target{font-size:9px;letter-spacing:1px;color:#FF47E8;text-transform:uppercase;margin-top:2px;}
  .abs-ex-sets{text-align:right;flex-shrink:0;}
  .abs-ex-sets-val{font-family:'Bebas Neue',sans-serif;font-size:15px;color:#E8FF47;line-height:1;}
  .abs-ex-sets-lbl{font-size:8px;color:#444;text-transform:uppercase;letter-spacing:1px;}
  .abs-ex-detail{background:#0d000d;padding:0 14px 12px;}
  .abs-ex-inner{background:#0a000a;border:1px solid #1a001a;border-radius:10px;padding:10px 12px;}
  .abs-guide-ttl{font-size:9px;letter-spacing:2px;color:#FF47E8;text-transform:uppercase;margin-bottom:8px;}
  .abs-steps{list-style:none;display:flex;flex-direction:column;gap:4px;margin-bottom:10px;}
  .abs-steps li{font-size:11px;color:#777;line-height:1.5;padding-left:14px;position:relative;}
  .abs-steps li::before{content:'→';position:absolute;left:0;color:#440033;font-size:9px;top:2px;}
  .abs-mistake-lbl{font-size:9px;letter-spacing:2px;color:#47C8FF;text-transform:uppercase;margin-bottom:4px;margin-top:8px;padding-top:8px;border-top:1px solid #1a001a;}
  .abs-mistake-txt{font-size:11px;color:#555;line-height:1.5;}
  .abs-yt-btn{display:inline-flex;align-items:center;gap:5px;background:#1a0000;border:1px solid #cc2222;border-radius:6px;padding:6px 10px;color:#ff5555;font-size:11px;font-weight:600;text-decoration:none;margin-top:8px;}

  .sixpack-card{background:#0a000a;border:1px solid #1a001a;border-radius:10px;padding:12px 14px;margin-bottom:8px;display:flex;gap:10px;align-items:flex-start;}
  .sixpack-mo{font-family:'Bebas Neue',sans-serif;font-size:12px;color:#FF47E8;min-width:60px;letter-spacing:1px;line-height:1.3;}
  .sixpack-goal{font-size:12px;font-weight:600;color:#f0ede6;margin-bottom:2px;}
  .sixpack-desc{font-size:10px;color:#555;line-height:1.5;}

  /* ── NUTRITION SCREEN ── */
  .macro-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 16px;margin-bottom:12px;}
  .macro-card{background:#161616;border:1px solid #222;border-radius:14px;padding:14px 12px;}
  .macro-icon{font-size:18px;margin-bottom:6px;}
  .macro-lbl{font-size:9px;letter-spacing:2px;color:#444;text-transform:uppercase;margin-bottom:4px;}
  .macro-val{font-family:'Bebas Neue',sans-serif;font-size:26px;color:#E8FF47;line-height:1;margin-bottom:3px;}
  .macro-sub{font-size:10px;color:#444;line-height:1.5;}
  .meal-card{background:#161616;border:1px solid #1e1e1e;border-radius:14px;overflow:hidden;margin:0 16px 10px;}
  .meal-hdr{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;}
  .meal-time{font-family:'Bebas Neue',sans-serif;font-size:15px;letter-spacing:1px;color:#E8FF47;}
  .meal-kcal-badge{font-size:10px;color:#444;background:#111;border:1px solid #222;border-radius:8px;padding:2px 8px;}
  .meal-desc{font-size:12px;color:#888;line-height:1.5;padding:0 14px 12px;}

  /* ── TIPS SCREEN ── */
  .tip-card{background:#161616;border:1px solid #1e1e1e;border-radius:14px;padding:16px;margin:0 16px 10px;}
  .tip-icon{font-size:24px;margin-bottom:8px;}
  .tip-title{font-family:'Bebas Neue',sans-serif;font-size:17px;letter-spacing:1px;color:#f0ede6;margin-bottom:6px;}
  .tip-text{font-size:12px;color:#666;line-height:1.6;}

  .footer-msg{margin:20px 16px 0;padding:14px;background:#161616;border:1px solid #222;border-radius:12px;font-size:11px;color:#444;line-height:1.7;text-align:center;}
`;

const ytSearch = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q+" proper form tutorial")}`;

const exerciseData = {
  "DB Flat Bench Press":{tag:"db",yt:ytSearch("dumbbell flat bench press"),steps:["Lie flat on bench, feet flat on floor","Hold DBs at chest, elbows at 45° — NOT flared 90°","Press up until arms nearly straight — don't lock elbows","Lower slowly (3 sec) until DBs reach chest","Keep shoulder blades squeezed together throughout"],posture:"Shoulders pinned back and DOWN. Elbows at 45° — flaring stresses the rotator cuff. Don't excessively arch lower back."},
  "DB Incline Bench Press":{tag:"db",yt:ytSearch("incline dumbbell bench press"),steps:["Set bench 30–45°, upper back firmly against pad","DBs at upper chest, elbows at 45°","Press upward in slight inward arc, squeeze chest at top","Lower slowly — full range of motion","Don't bounce DBs off chest"],posture:"Keep butt on bench always. If you lean back excessively, weight is too heavy. No swinging."},
  "Cable Lat Pulldown":{tag:"cable",yt:ytSearch("cable lat pulldown proper form"),steps:["Attach bar to cable pulley at top","Grip wider than shoulder-width, sit or kneel","Lean back 10–15°, pull bar to upper chest","Lead with elbows — think 'elbows to back pockets'","Slowly return to start — resist the weight going up"],posture:"Do NOT pull behind neck — injures cervical spine. Keep chest tall. Squeeze lats at bottom of each rep."},
  "Cable Seated Row":{tag:"cable",yt:ytSearch("cable seated row proper form"),steps:["Attach handle to low cable","Sit upright, feet braced, slight knee bend","Pull handle to lower abdomen — elbows drive back","Squeeze shoulder blades hard at full contraction","Slowly extend arms back — feel the lat stretch"],posture:"Do NOT round your back on the return. Keep torso upright — don't rock. That's momentum, not muscle."},
  "Cable Tricep Pushdown":{tag:"cable",yt:ytSearch("cable tricep pushdown proper form"),steps:["Attach rope or bar to high cable","Stand close, elbows pinned to sides at 90°","Push handle down until arms fully extended","Squeeze triceps hard at the bottom","Slowly return — control the weight going up"],posture:"Upper arms must NOT move. Leaning forward removes tension from triceps. Elbows locked at sides throughout."},
  "Cable Face Pull":{tag:"cable",yt:ytSearch("cable face pull rear delt rotator cuff"),steps:["Set cable at face height, use rope attachment","Pull rope toward your face — elbows flare outward and back","Separate rope ends at your face, rotate wrists out","Slowly return with control","This is a shoulder health and posture exercise"],posture:"Light weight, high reps. Pull TO your face, not neck. Elbows at or above shoulder height throughout."},
  "Cable Bicep Curl":{tag:"cable",yt:ytSearch("cable bicep curl constant tension"),steps:["Attach bar or rope to low cable","Stand, back straight, curl up — squeeze bicep at top","Cable keeps CONSTANT tension unlike dumbbells","Lower slowly — feel the full stretch at bottom","Upper arms stay still throughout"],posture:"Don't swing. Cable curls are superior to DB curls for full-range tension. If swinging, lower the weight."},
  "Cable Lateral Raise":{tag:"cable",yt:ytSearch("cable lateral raise side delt"),steps:["Set cable to lowest position, stand sideways","Hold handle with far hand, raise arm out to side","Lift to shoulder height — lead with elbow","Pause at top, lower SLOWLY (3 seconds)","Cable provides tension even at bottom unlike DBs"],posture:"Don't shrug at the top. Traps relaxed. Cable version is better for side delts than dumbbells."},
  "Band Pull-Apart":{tag:"band",yt:ytSearch("resistance band pull apart rear delt"),steps:["Hold band at shoulder width, arms extended forward","Pull band apart — squeeze shoulder blades together","Bring band to chest — arms go out to sides","Hold 1 second at full stretch","Slowly return with control"],posture:"Keep arms straight. High reps (20–30) better than heavy resistance. Great warm-up and posture corrector."},
  "Band Resistance Squat":{tag:"band",yt:ytSearch("resistance band squat glutes"),steps:["Stand on band, hold handles at shoulder level","Feet shoulder-width, toes slightly out","Squat down — band adds resistance as you push up","Drive through heels to stand, squeeze glutes at top","Band adds extra resistance at top of movement"],posture:"Chest tall, knees tracking over toes. The band pulling down challenges core additionally."},
  "Band Lateral Walk":{tag:"band",yt:ytSearch("resistance band lateral walk glutes"),steps:["Place band around ankles or above knees","Squat to quarter depth, feet shoulder-width","Step sideways — maintain tension on band","Keep chest up, feet never fully together","10–15 steps each direction = 1 set"],posture:"Maintain squat position throughout. Toes pointing forward. Burns glute medius — crucial for knee stability."},
  "DB Shoulder Press":{tag:"db",yt:ytSearch("dumbbell shoulder press seated"),steps:["Sit upright, DBs at ear level, palms forward","Elbows at 90° — start position","Press straight up, DBs slightly in front of head","Stop just before locking elbows","Lower back to ear level — full range"],posture:"Core tight, ribs down. Don't lean back to press — that makes it upper chest work, not shoulders."},
  "DB Arnold Press":{tag:"db",yt:ytSearch("Arnold press dumbbell all deltoid heads"),steps:["Start with DBs at face level, palms facing YOU","As you press up, rotate palms to face AWAY","Fully extend overhead at top","Reverse rotation as you lower back to start","Smooth, controlled rotation — hits all 3 deltoid heads"],posture:"Back supported, core engaged. Don't rush the rotation. Shoulder clicking = reduce range of motion slightly."},
  "DB Lateral Raises":{tag:"db",yt:ytSearch("dumbbell lateral raises side delts"),steps:["Stand with DBs at sides, slight bend in elbows","Raise arms out to sides — lead with elbows not hands","Lift to shoulder height ONLY","Pause at top, lower SLOWLY (3 seconds)","Slight forward lean for better activation"],posture:"Most common mistake: shrugging at top. Keep traps relaxed. Tilt DB front slightly down at top."},
  "DB Tricep Overhead Ext.":{tag:"db",yt:ytSearch("dumbbell overhead tricep extension"),steps:["Hold one DB with both hands overhead, arms straight","Bend only at elbows — upper arms stay VERTICAL","Lower DB behind head until strong tricep stretch","Press back up without moving upper arms","Seated is safer for lower back"],posture:"Elbows stay close together. Core braced. Elbow pain = reduce weight."},
  "DB Bent-Over Row":{tag:"db",yt:ytSearch("dumbbell bent over row back"),steps:["Hinge at hips ~45° forward lean, back flat","DBs hang below chest, arms straight","Row to lower ribs — elbows drive straight back","Squeeze shoulder blades hard at top","Lower with full arm extension at bottom"],posture:"Back must be FLAT — not rounded. Head neutral. Core tight. Imagine balancing a glass of water on your lower back."},
  "Cable / DB Single-Arm Row":{tag:"cable",yt:ytSearch("single arm cable row lats"),steps:["Set cable to low OR use DB on bench","One hand braced on bench or thigh","Row handle/DB to your hip — elbow drives back","Slight torso rotation at top maximizes lat contraction","Full arm extension at bottom — feel the stretch"],posture:"Don't rotate hips. Think: pull elbow to back pocket. Non-working shoulder stays packed and stable."},
  "Cable Straight-Arm Pulldown":{tag:"cable",yt:ytSearch("cable straight arm pulldown lat isolation"),steps:["Set cable high, attach rope or bar","Stand back, arms extended forward at shoulder height","Keep arms STRAIGHT — bend only at shoulder","Pull rope down to hips in an arc","Squeeze lats hard at bottom, return slowly"],posture:"This isolates lats with zero bicep involvement. Do NOT bend elbows. Core tight."},
  "DB Bicep Curl":{tag:"db",yt:ytSearch("dumbbell bicep curl no swinging"),steps:["Stand, DBs at sides, palms forward","Curl arms — bend only at elbow","Squeeze bicep hard at top","Lower slowly (3 seconds) to full extension","Upper arms PINNED to sides throughout"],posture:"NO swinging the back. If you swing, drop 2kg. Upper arms stay locked to sides."},
  "DB Hammer Curl":{tag:"db",yt:ytSearch("hammer curl brachialis forearm dumbbell"),steps:["DBs at sides, palms facing EACH OTHER (neutral grip)","Curl upward — thumbs point to ceiling","Squeeze at top, lower with 3-second control","Targets brachialis — adds arm thickness","Can alternate or both arms together"],posture:"Wrists stay straight. Upper arms still. Neutral grip = less wrist strain."},
  "DB Goblet Squat":{tag:"db",yt:ytSearch("dumbbell goblet squat beginners"),steps:["Hold DB vertically at chest with both hands","Feet shoulder-width+, toes slightly out","Push knees out over toes as you descend","Thighs at least parallel to floor","Drive through heels, squeeze glutes at top"],posture:"Torso upright — the DB counterbalance helps. Knees must NOT cave inward. If heels rise, elevate them on a towel."},
  "DB Romanian Deadlift":{tag:"db",yt:ytSearch("dumbbell Romanian deadlift hamstrings"),steps:["DBs in front of thighs, feet hip-width","Hinge at hips — push hips BACK, not down","Lower DBs along legs, keep close to body","Go until strong hamstring stretch (mid-shin)","Drive hips forward to stand — squeeze glutes HARD at top"],posture:"Back stays FLAT the entire movement. Slight bend in knees. Critical for spine safety."},
  "DB Reverse Lunge":{tag:"db",yt:ytSearch("dumbbell reverse lunge knees safe"),steps:["Hold DBs at sides, feet together","Step one foot BACKWARD — land on ball of back foot","Lower rear knee toward (not touching) floor","Front thigh parallel to floor at bottom","Push off front foot to stand, switch sides"],posture:"Front knee over ankle — NOT past toes. Torso upright. Safer on knees than forward lunge."},
  "DB Split Squat":{tag:"db",yt:ytSearch("dumbbell split squat proper form"),steps:["Staggered stance — one foot forward, one back","Lower back knee toward floor","Front thigh parallel, back knee just above floor","Drive through front heel to return","All reps one side before switching"],posture:"Torso upright — not leaning forward. Front knee tracks over 2nd toe. Use lighter DBs initially."},
  "DB Hip Thrust":{tag:"db",yt:ytSearch("dumbbell hip thrust glutes bench"),steps:["Upper back on bench edge, DB across hip crease (use towel)","Feet flat on floor, knees at ~90°","Drive hips up — body forms straight line knees to shoulders","Squeeze glutes HARD at top, hold 1 second","Lower under control"],posture:"Don't hyperextend lower back — squeeze glutes, not just push hips. Chin tucked, ribs down."},
  "DB Thrusters":{tag:"db",yt:ytSearch("dumbbell thruster squat to press"),steps:["DBs at shoulder level, palms facing in","Feet shoulder-width, perform a full squat","As you drive up from squat, press DBs overhead using leg momentum","Arms fully extend overhead at top","Lower DBs to shoulders as you descend into next squat"],posture:"Core tight throughout. Don't press BEFORE rising from squat — use leg power to initiate."},
  "Renegade Row":{tag:"db",yt:ytSearch("renegade row dumbbell anti-rotation core"),steps:["Push-up position holding DBs on floor, feet wide","Row one DB to hip while balancing on the other","Keep hips LEVEL — do NOT rotate or tilt","Lower DB, row other side — that's one rep","Use lighter DBs than regular rows"],posture:"Hips level is the entire challenge. Brace core. Biggest mistake: hip rotation."},
  "DB Calf Raises":{tag:"db",yt:ytSearch("calf raises proper form full range"),steps:["Hold DBs at sides, stand on edge of step if available","Rise up onto tiptoes as high as possible","Hold 1 second at top — feel the calf squeeze","Lower slowly — heels drop below step level","Full range of motion both directions"],posture:"Full ROM matters — all the way up, all the way down. The stretch at bottom is where calves adapt."},
  "Mountain Climbers":{tag:"bw",yt:ytSearch("mountain climbers proper form core cardio"),steps:["High plank — hands under shoulders, body straight","Drive one knee toward chest","Quickly switch legs — horizontal running","Keep hips level — don't pike up or sag","Exhale as each knee comes in"],posture:"Hips stay level throughout. This is cardio + core. Start slow, increase speed as fitness improves."},
  "Plank Hold":{tag:"bw",yt:ytSearch("plank proper form forearm core"),steps:["Forearms on floor, elbows under shoulders","Straight line from head to heels","Pull navel toward spine — engage abs","Squeeze glutes — often forgotten","Breathe slowly — don't hold your breath"],posture:"Three killers: hips too high (piking), hips too low (sagging), holding breath. Neck neutral."},
  "Burpees":{tag:"bw",yt:ytSearch("burpees proper form beginners cardio"),steps:["Stand feet shoulder-width","Drop hands to floor, jump feet to push-up position","Optional push-up","Jump feet back toward hands","Explode up — jump with arms overhead, land softly"],posture:"Land with SOFT knees. Pace yourself — high impact. If knee issues, step instead of jump."},
  "Jumping Jacks":{tag:"bw",yt:ytSearch("jumping jacks proper form cardio"),steps:["Feet together, arms at sides","Jump feet to shoulder-width while raising arms overhead","Immediately jump back to start","Steady rhythm — sustained movement is the goal","Slight knee bend on landing"],posture:"Land softly, toes first then heels. Core engaged."},
  "High Knees":{tag:"bw",yt:ytSearch("high knees proper form cardio"),steps:["Feet hip-width, arms at sides","Drive one knee up to hip height while opposite arm swings forward","Alternate legs rapidly — running in place","Pump arms at 90° to increase intensity","Stay on balls of your feet"],posture:"Torso tall and upright. Start controlled, increase speed over time. Exhale with each knee lift."},
};

const absExercises = {
  beginner:[
    {num:"01",name:"Dead Bug",target:"Deep Core / TVA",sets:"3",reps:"8 each side",yt:ytSearch("dead bug exercise core beginner"),steps:["Lie on back, arms to ceiling, knees at 90° (tabletop)","Slowly lower RIGHT arm overhead AND LEFT leg toward floor SIMULTANEOUSLY","Go until just above floor — lower back must stay pressed into floor","Return to start, switch sides — that's one rep","Breathe OUT as you lower, IN as you return"],mistake:"If lower back arches off the floor, you've gone too far. The foundation of 6-pack development — builds deep stabilizers."},
    {num:"02",name:"Hollow Body Hold",target:"Full Core / Rectus Abdominis",sets:"3",reps:"20 seconds",yt:ytSearch("hollow body hold gymnastics core"),steps:["Lie on back, arms overhead, legs straight","Press lower back INTO the floor — this is critical","Lift shoulder blades AND legs off floor simultaneously","Hold — body forms a slightly curved 'banana' shape","Breathe! Don't hold your breath"],mistake:"Lower back arching = you've lost the position. Bend knees to regress. The single best exercise for developing visible abs."},
    {num:"03",name:"Controlled Crunches",target:"Upper Rectus Abdominis",sets:"3",reps:"15 reps",yt:ytSearch("crunches proper form no neck strain"),steps:["Lie on back, knees bent, feet flat","Hands lightly behind head — fingertips at temples, NOT pulling neck","Curl upper back off floor ONLY","Squeeze abs hard at top — exhale completely","Lower slowly (2 seconds) — don't let head drop"],mistake:"Pulling your neck with hands is the #1 mistake. Your hands are just for support. SQUEEZE and EXHALE at the top."},
    {num:"04",name:"Leg Raises",target:"Lower Rectus Abdominis",sets:"3",reps:"12 reps",yt:ytSearch("lying leg raises lower abs proper form"),steps:["Lie flat, hands under glutes for lower back support","Knees slightly bent (beginners) or straight (advanced)","Lower back PRESSED into floor — maintain this throughout","Raise legs to 90°, lower slowly — stop before touching floor","Exhale as legs rise, inhale as they lower"],mistake:"Lower back arching as legs descend leads to injury. Stop the descent before your back arches. This targets lower abs — the LAST to show."},
    {num:"05",name:"Plank Shoulder Taps",target:"Core / Anti-Rotation Stability",sets:"3",reps:"10 each side",yt:ytSearch("plank shoulder taps core anti rotation"),steps:["Start in high plank — hands under shoulders, body straight","Lift one hand and tap the opposite shoulder","Replace, then tap other shoulder — that's one rep","Hips must stay LEVEL and STILL throughout","The slower you go, the harder it is"],mistake:"Hips rotating side to side = momentum. Widen feet if too hard. Six-packs are stabilizers, not just 'sit-up muscles'."},
  ],
  intermediate:[
    {num:"01",name:"Bicycle Crunches",target:"Obliques + Upper Abs",sets:"3",reps:"20 reps (10 each side)",yt:ytSearch("bicycle crunches obliques proper form slow"),steps:["Lie on back, hands behind head, legs in tabletop","Rotate upper body — bring RIGHT elbow toward LEFT knee","Simultaneously straighten your RIGHT leg","Switch sides in a smooth pedaling motion","Go SLOW — 2 seconds each side for maximum effect"],mistake:"Speed kills this exercise. Slow, deliberate rotation builds the 'V-lines' on the sides of your abs. Fast = just neck strain."},
    {num:"02",name:"Cable Crunch",target:"Rectus Abdominis — Best Cable Abs",sets:"4",reps:"15 reps",yt:ytSearch("cable crunch kneeling abs proper form"),steps:["Attach rope to HIGH cable on your OneTwoFit pulley","Kneel facing the machine, hold rope at your head/neck","Crunch DOWN — curl your SPINE, bringing elbows toward knees","The movement is a SPINE CURL, not a hip bend","Squeeze abs hard at the bottom — don't use your hips"],mistake:"Bending at the hips instead of curling the spine is the biggest mistake. Your hips barely move. Cable crunches with progressive weight BUILD visible abs like nothing else."},
    {num:"03",name:"Hanging Knee Raise",target:"Lower Abs + Hip Flexors",sets:"3",reps:"12 reps",yt:ytSearch("hanging knee raise lower abs"),steps:["Hang from pull-up bar OR brace against cable machine","Bring knees up toward chest — curl your pelvis UNDER","The pelvic tilt at top is what hits lower abs","Lower legs slowly — don't swing","If no bar: do lying leg raises instead"],mistake:"Swinging = momentum. Pelvis must curl UNDER at top — just lifting knees trains hip flexors, not abs."},
    {num:"04",name:"Russian Twist",target:"Obliques / Rotational Core",sets:"3",reps:"20 reps (10 each side)",yt:ytSearch("Russian twist obliques proper form"),steps:["Sit on floor, knees bent, feet lifted slightly","Lean back ~45° — maintain this angle throughout","Rotate torso LEFT then RIGHT — touch floor beside each hip","Hold a DB or weight plate to add resistance","Exhale with each rotation"],mistake:"Rotating only your ARMS is wrong — the twist must come from your TORSO. Keep hips square and still."},
    {num:"05",name:"Ab Wheel Rollout",target:"Full Core / Anti-Extension",sets:"3",reps:"8–10 reps",yt:ytSearch("ab wheel rollout proper form beginners"),steps:["Kneel on floor holding ab wheel (or two DBs side by side)","Roll forward — keep core BRACED and back flat","Go as far as you can without lower back arching","Roll back to start using your ABS — not momentum","Start with small range and increase over weeks"],mistake:"Lower back sagging on the way forward stresses your lumbar spine. Start with small range (30cm). Most effective ab exercise for overall core strength."},
  ],
  advanced:[
    {num:"01",name:"Cable Woodchop",target:"Obliques + Rotational Power",sets:"3",reps:"12 each side",yt:ytSearch("cable woodchop high to low obliques"),steps:["Set cable to highest position on your OneTwoFit","Stand sideways to machine, grab handle with both hands","Pull cable diagonally down and across your body — rotating at the torso","Rotation comes from your CORE, not your arms","Return slowly to start — control the resistance"],mistake:"Using your arms instead of rotating from torso. Your arms just hold the handle. Pivoting your back foot helps generate the rotation."},
    {num:"02",name:"L-Sit Hold",target:"Lower Abs + Hip Flexors + Full Core",sets:"3",reps:"Max seconds",yt:ytSearch("L sit hold progression floor"),steps:["Sit on floor, hands beside hips (or use DBs as handles for elevation)","Press through hands to lift your butt off the floor","Extend legs in front — body forms an 'L' shape","Hold as long as possible with straight legs","Progress: bent knees → one leg extended → full L-sit"],mistake:"Bent elbows = losing the position. Arms locked straight. The L-sit feels impossible at first — use bent-knee version and build up over weeks."},
    {num:"03",name:"Dragon Flag",target:"Full Core — Elite Level",sets:"3",reps:"5–8 reps",yt:ytSearch("dragon flag bench proper form progression"),steps:["Lie on bench, grip the bench edge behind your head","Lift your ENTIRE body until it's vertical (supported on upper back only)","Lower your body SLOWLY in a straight line — 4 seconds down","Do NOT let hips bend — stay rigid like a board","Stop just before touching bench, hold, then raise back up"],mistake:"Bending at the hips when lowering is cheating. Entire body from shoulders to feet stays rigid. This is Bruce Lee's signature exercise — elite core strength."},
    {num:"04",name:"Weighted Cable Crunch",target:"Rectus Abdominis — Progressive Overload",sets:"4",reps:"12 reps (heavier)",yt:ytSearch("weighted cable crunch heavy abs progressive overload"),steps:["Same form as kneeling cable crunch but HEAVIER weight","Add weight each week — treat abs like any other muscle","Full spine curl — from neutral to fully flexed","Hold the contraction for 1–2 seconds at bottom","Slow eccentric (3 seconds) as you return to start"],mistake:"Abs respond to progressive overload just like biceps. Most people never add weight to ab exercises. Cable machine lets you overload abs effectively."},
    {num:"05",name:"Plank to Pike",target:"Full Core + Shoulder Stability",sets:"3",reps:"10 reps",yt:ytSearch("plank to pike abs core advanced"),steps:["Start in push-up plank position","Pike your hips UP toward the ceiling — body forms inverted V","Hold the pike briefly — feel deep core engagement","Return slowly to plank position","Can be done with feet elevated on bench for extra difficulty"],mistake:"Losing the plank position during the transition. Keep arms straight and core braced throughout the movement."},
  ],
};

const sixpackRoadmap=[
  {month:"NOW–APR",goal:"Core Foundation",desc:"Master Dead Bug, Hollow Hold, Plank. Build the deep stabilizer muscles that make abs actually VISIBLE."},
  {month:"APR–MAY",goal:"Start Seeing Definition",desc:"As body fat drops to ~20%, upper abs begin to appear after workouts. Cable Crunches + Russian Twists accelerate this."},
  {month:"MAY–JUN",goal:"Upper 4-Pack Visible",desc:"With consistent 1,600 kcal diet, upper 4 abs become consistently visible. Lower abs start to show edges."},
  {month:"JUN–AUG",goal:"Full 6-Pack at ~75kg",desc:"At 75kg (~15–17% body fat), a full 6-pack becomes visible. Dragon Flag and advanced cable work build final definition."},
];

const phases=[
  {num:"01",period:"Mar 24–30",name:"IGNITION",desc:"Body shock. Establish deficit, learn all equipment, introduce abs foundation.",badge:"87→86kg"},
  {num:"02",period:"Mar 31–Apr 13",name:"FAT BURN ENGINE",desc:"Dial in nutrition, increase cable intensity, abs circuit added daily.",badge:"86→83kg"},
  {num:"03",period:"Apr 14–27",name:"PUSH THROUGH",desc:"Progressive overload everywhere. Intermediate abs. Upper abs start showing.",badge:"83→81kg"},
  {num:"04",period:"Apr 28–Jun 30",name:"CRUISE TO 6-PACK",desc:"Advanced abs + consistent deficit = full 6-pack territory at ~75kg.",badge:"81→75kg 🎯"},
];

const projections=[
  {label:"End Mar",kg:"86kg",fill:92},
  {label:"Mid Apr",kg:"83–84kg",fill:80},
  {label:"End Apr",kg:"81–82kg",fill:72},
  {label:"End May",kg:"77–78kg",fill:58},
  {label:"End Jun",kg:"~75kg ✓",fill:50},
];

const jogGuide={
  wk12:{title:"JOG — WK 1–2",subtitle:"3× per week · ~30 min total",phases:[
    {name:"Warm-Up Walk (5 min)",desc:"Brisk walk. Preps joints and raises heart rate."},
    {name:"1 min jog / 2 min walk × 6 (18 min)",desc:"Comfortable pace — you should be able to say a short sentence. Walk recovery is part of the method."},
    {name:"Cool-Down Walk (5 min)",desc:"Slow down gradually. Keep moving to flush lactic acid."},
    {name:"Stretch (2 min)",desc:"Calf, quad, hamstring × 30s each side while warm."},
  ],tips:["Torso upright — don't hunch forward","Land mid-foot, not heel-first — reduces knee impact","Arms at 90°, elbows driving back","Breathe: 2 steps in through nose, 2 out through mouth","Early morning before breakfast = max fat burn"]},
  wk34:{title:"JOG — WK 3–4",subtitle:"3× per week · ~35 min total",phases:[
    {name:"Warm-Up Walk (5 min)",desc:"Brisk walk gradually increasing to a light jog."},
    {name:"2 min jog / 1 min walk × 7 (21 min)",desc:"Flip the ratio — more jogging, less walking. Slightly harder pace."},
    {name:"Tempo Push: 3 min continuous jog",desc:"No walking break. Focus on breathing and staying relaxed."},
    {name:"Cool-Down Walk + Stretch (6 min)",desc:"Walk 3 min then stretch calves, quads, hip flexors, hamstrings."},
  ],tips:["Knees aching? Shorten stride, increase cadence","Hydrate 30 min before jogging","Wear proper running shoes — no slippers","Target heart rate: 130–150 bpm for fat-burning zone"]},
  wk56:{title:"JOG — WK 5–6",subtitle:"3× per week · ~40 min total",phases:[
    {name:"Warm-Up Walk (5 min)",desc:"Brisk walk transitioning into easy jog."},
    {name:"Continuous Jog: 20–25 min steady",desc:"Goal: no walking breaks. If you need 30s walk, take it then resume."},
    {name:"Sprint Finish: Last 2 min at 80% effort",desc:"Accelerate final 2 min. Depletes glycogen, maximizes post-workout calorie burn (EPOC)."},
    {name:"Cool-Down Walk + Full Stretch (8 min)",desc:"Full lower body stretch. Add hip circles and ankle rotations."},
  ],tips:["By week 5 you should jog 20+ min without stopping — believe it","Add Saturday 40-min easy jog as optional bonus burn","Keep a running log — track distance and how you feel","Ice on calves post-run significantly reduces soreness"]},
};

const weekPlans={
  "WK 1–2":{jogWeek:"wk12",days:[
    {day:"MONDAY",type:"PUSH + ABS",rest:false,time:"~55 min",hasAbs:true,exercises:[
      {name:"DB Flat Bench Press",sets:"4",reps:"12",rest:"60s"},
      {name:"DB Incline Bench Press",sets:"3",reps:"12",rest:"60s"},
      {name:"DB Shoulder Press",sets:"3",reps:"12",rest:"60s"},
      {name:"DB Lateral Raises",sets:"3",reps:"15",rest:"45s"},
      {name:"Cable Tricep Pushdown",sets:"3",reps:"15",rest:"45s"},
    ]},
    {day:"TUESDAY",type:"JOG + CARDIO + ABS",rest:false,time:"~40 min",isJog:true,hasAbs:true,exercises:[
      {name:"Jumping Jacks",sets:"3",reps:"40",rest:"20s"},
      {name:"High Knees",sets:"3",reps:"30s on/20s off",rest:"—"},
      {name:"Mountain Climbers",sets:"3",reps:"20",rest:"30s"},
      {name:"Band Lateral Walk",sets:"2",reps:"15 each side",rest:"30s"},
    ]},
    {day:"WEDNESDAY",type:"PULL + ABS",rest:false,time:"~55 min",hasAbs:true,exercises:[
      {name:"Cable Lat Pulldown",sets:"4",reps:"12",rest:"60s"},
      {name:"Cable Seated Row",sets:"3",reps:"12",rest:"60s"},
      {name:"DB Bent-Over Row",sets:"3",reps:"12",rest:"60s"},
      {name:"DB Bicep Curl",sets:"3",reps:"12",rest:"45s"},
      {name:"DB Hammer Curl",sets:"3",reps:"12",rest:"45s"},
    ]},
    {day:"THURSDAY",type:"LEGS + GLUTES + ABS",rest:false,time:"~55 min",hasAbs:true,exercises:[
      {name:"DB Goblet Squat",sets:"4",reps:"15",rest:"60s"},
      {name:"DB Romanian Deadlift",sets:"4",reps:"12",rest:"60s"},
      {name:"DB Reverse Lunge",sets:"3",reps:"12 each",rest:"60s"},
      {name:"Band Resistance Squat",sets:"3",reps:"15",rest:"45s"},
      {name:"DB Calf Raises",sets:"3",reps:"20",rest:"30s"},
    ]},
    {day:"FRIDAY",type:"FULL BODY + JOG + ABS",rest:false,time:"~60 min",isJog:true,hasAbs:true,exercises:[
      {name:"DB Flat Bench Press",sets:"3",reps:"10",rest:"60s"},
      {name:"Cable Seated Row",sets:"3",reps:"10",rest:"60s"},
      {name:"DB Goblet Squat",sets:"3",reps:"12",rest:"60s"},
      {name:"Cable Face Pull",sets:"3",reps:"15",rest:"45s"},
      {name:"Burpees",sets:"4",reps:"10",rest:"30s"},
    ]},
    {day:"SATURDAY",type:"JOG — Easy 30 min",rest:true,isJog:true,time:"30 min"},
    {day:"SUNDAY",type:"FULL REST",rest:true,time:"—"},
  ]},
  "WK 3–4":{jogWeek:"wk34",days:[
    {day:"MONDAY",type:"PUSH + ABS",rest:false,time:"~60 min",hasAbs:true,exercises:[
      {name:"DB Flat Bench Press",sets:"4",reps:"10",rest:"60s"},
      {name:"DB Incline Bench Press",sets:"4",reps:"10",rest:"60s"},
      {name:"DB Arnold Press",sets:"3",reps:"12",rest:"60s"},
      {name:"Cable Lateral Raise",sets:"3",reps:"15",rest:"45s"},
      {name:"Cable Tricep Pushdown",sets:"4",reps:"12",rest:"45s"},
    ]},
    {day:"TUESDAY",type:"JOG + HIIT + ABS",rest:false,time:"~45 min",isJog:true,hasAbs:true,exercises:[
      {name:"Burpees",sets:"4",reps:"10",rest:"30s"},
      {name:"Mountain Climbers",sets:"3",reps:"25",rest:"30s"},
      {name:"High Knees",sets:"4",reps:"30s on/20s off",rest:"—"},
      {name:"Band Lateral Walk",sets:"3",reps:"15 each side",rest:"30s"},
    ]},
    {day:"WEDNESDAY",type:"PULL + ABS",rest:false,time:"~60 min",hasAbs:true,exercises:[
      {name:"Cable Lat Pulldown",sets:"4",reps:"10",rest:"60s"},
      {name:"Cable Seated Row",sets:"4",reps:"10",rest:"60s"},
      {name:"Cable / DB Single-Arm Row",sets:"3",reps:"10 each",rest:"60s"},
      {name:"Cable Bicep Curl",sets:"3",reps:"12",rest:"45s"},
      {name:"DB Hammer Curl",sets:"3",reps:"12",rest:"45s"},
    ]},
    {day:"THURSDAY",type:"LEGS + GLUTES + ABS",rest:false,time:"~60 min",hasAbs:true,exercises:[
      {name:"DB Goblet Squat",sets:"4",reps:"12",rest:"60s"},
      {name:"DB Romanian Deadlift",sets:"4",reps:"10",rest:"60s"},
      {name:"DB Split Squat",sets:"3",reps:"10 each",rest:"60s"},
      {name:"DB Hip Thrust",sets:"3",reps:"15",rest:"45s"},
      {name:"DB Calf Raises",sets:"3",reps:"20",rest:"30s"},
    ]},
    {day:"FRIDAY",type:"FULL BODY CIRCUIT + JOG + ABS",rest:false,time:"~65 min",isJog:true,hasAbs:true,exercises:[
      {name:"DB Thrusters",sets:"4",reps:"12",rest:"45s"},
      {name:"Cable Lat Pulldown",sets:"3",reps:"12",rest:"45s"},
      {name:"DB Romanian Deadlift",sets:"3",reps:"12",rest:"45s"},
      {name:"Cable Face Pull",sets:"3",reps:"15",rest:"30s"},
      {name:"Renegade Row",sets:"3",reps:"8 each",rest:"45s"},
    ]},
    {day:"SATURDAY",type:"JOG — Easy 35 min",rest:true,isJog:true,time:"35 min"},
    {day:"SUNDAY",type:"FULL REST",rest:true,time:"—"},
  ]},
  "WK 5–6":{jogWeek:"wk56",days:[
    {day:"MONDAY",type:"PUSH MAX + ABS",rest:false,time:"~65 min",hasAbs:true,exercises:[
      {name:"DB Flat Bench Press",sets:"5",reps:"8",rest:"75s"},
      {name:"DB Incline Bench Press",sets:"4",reps:"10",rest:"60s"},
      {name:"DB Arnold Press",sets:"4",reps:"10",rest:"60s"},
      {name:"Cable Lateral Raise",sets:"4",reps:"15",rest:"30s"},
      {name:"Cable Tricep Pushdown",sets:"4",reps:"12",rest:"45s"},
    ]},
    {day:"TUESDAY",type:"JOG + CORE BLAST + ABS",rest:false,time:"~50 min",isJog:true,hasAbs:true,exercises:[
      {name:"Mountain Climbers",sets:"4",reps:"25",rest:"20s"},
      {name:"Burpees",sets:"4",reps:"12",rest:"30s"},
      {name:"Plank Hold",sets:"3",reps:"1 min",rest:"30s"},
      {name:"High Knees",sets:"4",reps:"40s on/20s off",rest:"—"},
    ]},
    {day:"WEDNESDAY",type:"PULL MAX + ABS",rest:false,time:"~65 min",hasAbs:true,exercises:[
      {name:"Cable Lat Pulldown",sets:"5",reps:"8",rest:"75s"},
      {name:"Cable Seated Row",sets:"4",reps:"10",rest:"60s"},
      {name:"Cable Straight-Arm Pulldown",sets:"3",reps:"15",rest:"45s"},
      {name:"Cable Bicep Curl",sets:"3",reps:"12",rest:"45s"},
      {name:"DB Hammer Curl",sets:"3",reps:"12",rest:"45s"},
    ]},
    {day:"THURSDAY",type:"LEGS VOLUME + ABS",rest:false,time:"~70 min",hasAbs:true,exercises:[
      {name:"DB Goblet Squat",sets:"5",reps:"10",rest:"60s"},
      {name:"DB Romanian Deadlift",sets:"4",reps:"10",rest:"60s"},
      {name:"DB Split Squat",sets:"4",reps:"10 each",rest:"60s"},
      {name:"DB Hip Thrust",sets:"4",reps:"15",rest:"45s"},
      {name:"DB Calf Raises",sets:"4",reps:"20",rest:"30s"},
    ]},
    {day:"FRIDAY",type:"FULL BODY FINISHER + JOG + ABS",rest:false,time:"~70 min",isJog:true,hasAbs:true,exercises:[
      {name:"DB Flat Bench Press",sets:"3",reps:"10",rest:"60s"},
      {name:"Cable Lat Pulldown",sets:"3",reps:"10",rest:"60s"},
      {name:"DB Thrusters",sets:"4",reps:"10",rest:"45s"},
      {name:"Renegade Row",sets:"3",reps:"8 each",rest:"45s"},
      {name:"Burpees",sets:"4",reps:"12",rest:"30s"},
    ]},
    {day:"SATURDAY",type:"JOG — 40 min Steady",rest:true,isJog:true,time:"40 min"},
    {day:"SUNDAY",type:"FULL REST",rest:true,time:"—"},
  ]},
};

const meals=[
  {time:"7:00 AM",desc:"3 eggs scrambled + 1 cup oats + black coffee (no sugar)",kcal:"~420 kcal"},
  {time:"10:00 AM",desc:"1 banana + 10 almonds or 1 hard-boiled egg",kcal:"~180 kcal"},
  {time:"1:00 PM",desc:"200g grilled chicken/fish + 1 cup brown rice + veggies",kcal:"~520 kcal"},
  {time:"4:30 PM",desc:"Pre-workout: banana + water (or 1 scoop whey if available)",kcal:"~120 kcal"},
  {time:"7:30 PM",desc:"Post-workout: 200g fish/chicken + vegetables ONLY — NO rice at night",kcal:"~380 kcal"},
];

const navItems=[
  {id:"home",icon:"🏠",label:"HOME"},
  {id:"workout",icon:"🏋️",label:"WORKOUT"},
  {id:"abs",icon:"💥",label:"ABS"},
  {id:"nutrition",icon:"🍽️",label:"NUTRITION"},
  {id:"tips",icon:"⚡",label:"TIPS"},
];

export default function App(){
  const [screen,setScreen]=useState("home");
  const [activeWeek,setActiveWeek]=useState("WK 1–2");
  const [openDay,setOpenDay]=useState(null);
  const [openEx,setOpenEx]=useState(null);
  const [absPhase,setAbsPhase]=useState("beginner");
  const [openAbsEx,setOpenAbsEx]=useState(null);

  const plan=weekPlans[activeWeek];
  const jog=jogGuide[plan.jogWeek];

  const toggleEx=(k)=>setOpenEx(openEx===k?null:k);
  const toggleAbsEx=(i)=>setOpenAbsEx(openAbsEx===i?null:i);

  const screenTitles={home:"BLUEPRINT",workout:"WORKOUT",abs:"ABS / 6-PACK",nutrition:"NUTRITION",tips:"SUCCESS RULES"};
  const absPhaseLabel={beginner:"WK 1–2: Foundation",intermediate:"WK 3–4: Build",advanced:"WK 5–6: Advanced"};
  const absCircuitMeta={beginner:"5 exercises · ~10 min · after every workout",intermediate:"5 exercises · ~12 min · after every workout",advanced:"5 exercises · ~15 min · after every workout"};
  const absFinishDesc={
    "WK 1–2":"Dead Bug → Hollow Hold → Crunches → Leg Raises → Plank Taps",
    "WK 3–4":"Bicycle Crunches → Cable Crunch → Knee Raise → Russian Twist → Ab Wheel",
    "WK 5–6":"Cable Woodchop → L-Sit → Dragon Flag → Weighted Crunch → Plank to Pike",
  };

  return(
    <>
      <style>{S}</style>
      <div className="app">
        {/* TOP BAR */}
        <div className="topbar">
          <span className="topbar-title">{screenTitles[screen]}</span>
          <span className="topbar-badge">87→75KG</span>
        </div>

        {/* SCREENS */}
        <div className="screen">

          {/* ══ HOME ══ */}
          {screen==="home"&&<>
            <div className="hero-bg">
              <div className="hero-eye">⚡ WEIGHT LOSS + 6-PACK BLUEPRINT</div>
              <div className="hero-h">BURN FAT.<br/><span>BUILD ABS.</span></div>
              <div className="hero-sub">35 yrs · Philippines · OneTwoFit Station</div>
            </div>

            <div className="stats-row">
              {[["START","87KG"],["TARGET","75KG"],["DEFICIT","−600 kcal"]].map(([l,v])=>(
                <div className="stat-box" key={l}><div className="stat-box-label">{l}</div><div className="stat-box-val">{v}</div></div>
              ))}
            </div>

            <div className="equip-scroll">
              {[["🏋️","Dumbbells"],["🔩","Cable Pulley"],["🛋️","Adj. Bench"],["🔴","Bands"],["💪","Abs Daily"]].map(([ic,lb])=>(
                <div className="equip-pill" key={lb}><span>{ic}</span>{lb}</div>
              ))}
            </div>

            <div className="warn-box">
              <strong>⚠️ Honest Timeline:</strong> Safe fat loss is 0.5–1kg/week. Target: <strong>~81–82kg by end of April</strong>, then <strong>75kg by late June</strong>. 6-pack visible at ~75kg / 15–17% body fat. Diet is 80% of the work.
            </div>

            <div className="bp-section section-gap px">
              <div className="sec-title">ROADMAP TO 6-PACK</div>
              <div className="card">
                {phases.map(p=>(
                  <div className="tl-item" key={p.num}>
                    <div className="tl-num">{p.num}</div>
                    <div className="tl-body">
                      <div className="tl-period">{p.period}</div>
                      <div className="tl-name">{p.name}</div>
                      <div className="tl-desc">{p.desc}</div>
                      <div className="tl-badge">{p.badge}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-gap px">
              <div className="sec-title">WEIGHT PROJECTION</div>
              <div className="card" style={{padding:"14px 16px"}}>
                {projections.map(p=>(
                  <div className="prog-row" key={p.label}>
                    <span className="prog-lbl">{p.label}</span>
                    <div className="prog-bg"><div className="prog-fill" style={{width:`${p.fill}%`}}/></div>
                    <span className="prog-kg">{p.kg}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{height:12}}/>
          </>}

          {/* ══ WORKOUT ══ */}
          {screen==="workout"&&<>
            <div style={{height:14}}/>
            <div className="week-tabs">
              {Object.keys(weekPlans).map(w=>(
                <button key={w} className={`wtab ${activeWeek===w?"active":""}`}
                  onClick={()=>{setActiveWeek(w);setOpenDay(null);setOpenEx(null);}}>
                  {w}
                </button>
              ))}
            </div>

            {/* JOG CARD */}
            <div className="jog-card">
              <div className="jog-card-title">🏃 {jog.title}</div>
              <div className="jog-card-sub">{jog.subtitle}</div>
              <div>
                {jog.phases.map((ph,i)=>(
                  <div className="jog-phase" key={i}>
                    <div className="jog-dot"/>
                    <div>
                      <div className="jog-phase-name">{ph.name}</div>
                      <div className="jog-phase-desc">{ph.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="jog-tips-wrap">
                {jog.tips.map((t,i)=><div className="jog-tip" key={i}>{t}</div>)}
              </div>
            </div>

            {/* LEGEND */}
            <div style={{padding:"0 16px 10px",fontSize:10,color:"#444",display:"flex",gap:10,flexWrap:"wrap"}}>
              <span><span style={{color:"#E8FF47"}}>DB</span> = Dumbbell</span>
              <span><span style={{color:"#ff8844"}}>CABLE</span> = Cable</span>
              <span><span style={{color:"#44ff88"}}>BAND</span> = Band</span>
              <span><span style={{color:"#888"}}>BW</span> = Bodyweight</span>
            </div>

            {/* DAY CARDS */}
            {plan.days.map((d,i)=>(
              <div className="day-card" key={i}>
                <div className="day-hdr" onClick={()=>!d.rest&&setOpenDay(openDay===i?null:i)}>
                  <div className={`day-dot${d.rest?" rest":d.isJog?" jog":""}`}/>
                  <div className="day-info">
                    <div className="day-name">{d.day}</div>
                    <div className="day-type">{d.type}</div>
                  </div>
                  <div className="day-right">
                    <div className="day-time-pill">⏱{d.time}</div>
                    {!d.rest&&<div className={`day-chev${openDay===i?" open":""}`}>▼</div>}
                  </div>
                </div>

                {d.rest&&d.isJog&&<div className="rest-msg" style={{color:"#47C8FF"}}>🏃 Follow jog guide above. Easy conversational pace. Active recovery.</div>}
                {d.rest&&!d.isJog&&<div className="rest-msg">🔋 Full rest. Light stretching only. Let your muscles recover and grow.</div>}

                {!d.rest&&openDay===i&&(
                  <div className="day-body">
                    {d.isJog&&(
                      <div style={{background:"#0d1a20",border:"1px solid #1a3040",borderRadius:8,padding:"8px 10px",marginTop:10,fontSize:11,color:"#47C8FF"}}>
                        🏃 <strong>Start with Jog Session above</strong>, then complete exercises below.
                      </div>
                    )}
                    <div className="ex-list">
                      {d.exercises.map((ex,j)=>{
                        const k=`${i}-${j}`;
                        const g=exerciseData[ex.name];
                        const isOpen=openEx===k;
                        return(
                          <div className="ex-item" key={j}>
                            <div className="ex-item-hdr" onClick={()=>toggleEx(k)}>
                              <span className={`ex-chev${isOpen?" open":""}`}>▶</span>
                              {g&&<span className={`etag ${g.tag}`}>{g.tag.toUpperCase()}</span>}
                              <span className="ex-name">{ex.name}</span>
                              <div className="ex-meta">
                                <span className="ex-sets-reps">{ex.sets}×{ex.reps}</span>
                                <span className="ex-rest">{ex.rest}</span>
                              </div>
                            </div>
                            {isOpen&&g&&(
                              <div className="ex-detail">
                                <div className="ex-detail-ttl">HOW TO EXECUTE</div>
                                <ul className="ex-steps">{g.steps.map((s,si)=><li key={si}>{s}</li>)}</ul>
                                <div className="ex-posture-block">
                                  <div className="ex-posture-lbl">⚠️ POSTURE & MISTAKES</div>
                                  <div className="ex-posture-txt">{g.posture}</div>
                                </div>
                                <a className="yt-btn" href={g.yt} target="_blank" rel="noopener noreferrer">▶ Watch on YouTube</a>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {d.hasAbs&&(
                      <div className="abs-finish">
                        <div className="abs-finish-icon">💥</div>
                        <div>
                          <div className="abs-finish-title">FINISH WITH ABS CIRCUIT</div>
                          <div className="abs-finish-desc">{absFinishDesc[activeWeek]}</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div style={{height:8}}/>
          </>}

          {/* ══ ABS ══ */}
          {screen==="abs"&&<>
            <div style={{height:14}}/>
            <div className="abs-truth-box">
              <strong>🧠 The #1 Rule:</strong> Six-packs are <strong>revealed by fat loss</strong> — diet is 80% of the work. You already HAVE abs — they're hidden under body fat. These exercises BUILD the muscle so when fat comes off, you have defined, thick, impressive abs. Do this circuit <strong>after every workout</strong>.
            </div>

            <div className="px" style={{marginBottom:12}}>
              <div className="sec-title">6-PACK VISIBILITY TIMELINE</div>
              {sixpackRoadmap.map((s,i)=>(
                <div className="sixpack-card" key={i}>
                  <div className="sixpack-mo">{s.month}</div>
                  <div>
                    <div className="sixpack-goal">{s.goal}</div>
                    <div className="sixpack-desc">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px" style={{marginBottom:10}}>
              <div className="sec-title">ABS CIRCUIT</div>
            </div>
            <div className="abs-phase-scroll">
              {["beginner","intermediate","advanced"].map(p=>(
                <button key={p} className={`abs-ptab ${absPhase===p?"active":""}`} onClick={()=>{setAbsPhase(p);setOpenAbsEx(null);}}>
                  {p==="beginner"?"WK 1–2: Foundation":p==="intermediate"?"WK 3–4: Build":"WK 5–6: Advanced"}
                </button>
              ))}
            </div>

            <div style={{height:10}}/>
            <div className="abs-circuit-card">
              <div className="abs-circuit-hdr">
                <div className="abs-circuit-title">🔥 {absPhaseLabel[absPhase]}</div>
                <div className="abs-circuit-meta">{absCircuitMeta[absPhase]}</div>
              </div>
              {absExercises[absPhase].map((ex,i)=>(
                <div key={i}>
                  <div className="abs-ex-row" onClick={()=>toggleAbsEx(i)}>
                    <div className="abs-ex-hdr">
                      <div className="abs-ex-num">{ex.num}</div>
                      <div className="abs-ex-info">
                        <div className="abs-ex-name">
                          {ex.name}
                          <span style={{fontSize:9,color:openAbsEx===i?"#E8FF47":"#333"}}>{openAbsEx===i?"▼":"▶"}</span>
                        </div>
                        <div className="abs-ex-target">{ex.target}</div>
                      </div>
                      <div className="abs-ex-sets">
                        <div className="abs-ex-sets-val">{ex.sets}</div>
                        <div className="abs-ex-sets-lbl">× {ex.reps}</div>
                      </div>
                    </div>
                  </div>
                  {openAbsEx===i&&(
                    <div className="abs-ex-detail">
                      <div className="abs-ex-inner">
                        <div className="abs-guide-ttl">HOW TO EXECUTE</div>
                        <ul className="abs-steps">{ex.steps.map((s,si)=><li key={si}>{s}</li>)}</ul>
                        <div className="abs-mistake-lbl">⚠️ KEY POINT / MISTAKE</div>
                        <div className="abs-mistake-txt">{ex.mistake}</div>
                        <a className="abs-yt-btn" href={ex.yt} target="_blank" rel="noopener noreferrer">▶ Watch on YouTube</a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={{margin:"12px 16px",background:"#0a000a",border:"1px solid #1a001a",borderRadius:10,padding:"10px 12px",fontSize:11,color:"#553355",lineHeight:1.7}}>
              💡 <strong style={{color:"#FF47E8"}}>Ab Training Rule:</strong> Add weight to cable crunches every 1–2 weeks. Treat abs like any other muscle — they need progressive overload to grow thick and defined.
            </div>
            <div style={{height:8}}/>
          </>}

          {/* ══ NUTRITION ══ */}
          {screen==="nutrition"&&<>
            <div style={{height:16}}/>
            <div className="macro-grid">
              {[
                {icon:"🔥",lbl:"Daily Calories",val:"1,600",sub:"600 kcal deficit = ~0.7kg/week fat loss"},
                {icon:"🥩",lbl:"Protein",val:"160G",sub:"2g/kg bodyweight — preserves muscle"},
                {icon:"🌾",lbl:"Carbs",val:"130G",sub:"Brown rice, oats, banana — around workouts only"},
                {icon:"🥑",lbl:"Fats",val:"50G",sub:"Eggs, nuts, bangus, coconut oil"},
              ].map(n=>(
                <div className="macro-card" key={n.lbl}>
                  <div className="macro-icon">{n.icon}</div>
                  <div className="macro-lbl">{n.lbl}</div>
                  <div className="macro-val">{n.val}</div>
                  <div className="macro-sub">{n.sub}</div>
                </div>
              ))}
            </div>

            <div className="px" style={{marginBottom:12}}>
              <div className="sec-title">DAILY MEAL SCHEDULE</div>
            </div>
            {meals.map((m,i)=>(
              <div className="meal-card" key={i}>
                <div className="meal-hdr">
                  <div className="meal-time">{m.time}</div>
                  <div className="meal-kcal-badge">{m.kcal}</div>
                </div>
                <div className="meal-desc">{m.desc}</div>
              </div>
            ))}

            <div style={{margin:"4px 16px 0",background:"#1a1500",border:"1px solid #332800",borderLeft:"3px solid #E8FF47",borderRadius:10,padding:"12px 14px",fontSize:12,color:"#b8a880",lineHeight:1.6}}>
              <strong style={{color:"#E8FF47"}}>🚫 AVOID:</strong> Lechon, softdrinks, alcohol, rice at night, fried food, white bread, processed snacks, fast food, sugary coffee drinks. These alone can wipe out your entire workout deficit.
            </div>
            <div style={{height:8}}/>
          </>}

          {/* ══ TIPS ══ */}
          {screen==="tips"&&<>
            <div style={{height:14}}/>
            {[
              {icon:"💧",title:"HYDRATION",text:"3–4 liters of water daily. No soda, no juice. Flushing water retention alone drops 1–2kg in week 1. Start every morning with a large glass of cold water before coffee."},
              {icon:"😴",title:"SLEEP 7–8 HRS",text:"Fat loss hormones (growth hormone, leptin) repair at night. Less sleep = more ghrelin (the hunger hormone). You will feel hungrier and train worse if you sleep less than 7 hours. Sleep IS part of the program."},
              {icon:"🍚",title:"CARB TIMING",text:"Carbs only in the morning and around your workout. Zero rice or bread at dinner — protein and vegetables only. This single rule accounts for ~30% of your fat loss result."},
              {icon:"⚖️",title:"WEIGH WEEKLY",text:"Every Monday morning, after toilet, before eating or drinking anything. Track the weekly trend only — daily weight fluctuates by 1–2kg from water, food and hormones. Never judge a day's weight."},
              {icon:"🚶",title:"NEAT MATTERS",text:"Walk 8,000–10,000 steps daily ON TOP of your workouts. Take stairs, walk after every meal, park further away. These 'extra' steps can burn 200–400 kcal/day and dramatically accelerate fat loss."},
              {icon:"🧠",title:"MINDSET",text:"Miss a workout? Back the next day — don't skip two in a row. Miss a meal plan? Don't compensate by eating less next meal. Consistency over 10 weeks beats perfection for 2 weeks then quitting."},
            ].map(t=>(
              <div className="tip-card" key={t.title}>
                <div className="tip-icon">{t.icon}</div>
                <div className="tip-title">{t.title}</div>
                <div className="tip-text">{t.text}</div>
              </div>
            ))}
            <div className="footer-msg">
              For general fitness guidance only. Consult a physician if you have existing health conditions.<br/>
              <strong style={{color:"#E8FF47"}}>6-packs are built in the kitchen and revealed in the gym.</strong> You WILL see them. 💪
            </div>
            <div style={{height:8}}/>
          </>}

        </div>{/* end screen */}

        {/* BOTTOM NAV */}
        <div className="bottom-nav">
          {navItems.map(n=>(
            <button key={n.id} className={`nav-btn ${screen===n.id?"active":""}`} onClick={()=>{setScreen(n.id);setOpenDay(null);setOpenEx(null);}}>
              <span className="nav-icon">{n.icon}</span>
              <span className="nav-label">{n.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
