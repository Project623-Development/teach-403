(() => {
  const seed = {
    Ballet: [
      ['Demi-plié','P7qQJN2qud8',1,'Barre'],['Battement tendu','zA9efPsAKLc',1,'Barre'],['Relevé','_U8U9_-Azr0',1,'Barre'],['Dégagé','a3IAHvShTlY',2,'Barre combination'],['Arabesque','l-agmlAGtEM',2,'Balance and line'],['Pirouette preparation and turn','2aNt3xwO_mM',4,'Turns']
    ],
    Jazz: [
      ['Jazz square','6zY5nyM-1qE',1,'Footwork'],['Pas de bourrée','d5-TKHTOTdU',1,'Footwork'],['Kick ball change','Aj1ttBcPm14',2,'Footwork'],['Pivot turn','5CxMKEx6bZo',2,'Turns'],['Chassé step leap','eaFJAGcFEwQ',4,'Traveling'],['Jazz pirouette','uGuvXwJW8QQ',4,'Turns']
    ],
    Lyrical: [
      ['Beginner lyrical phrase','QmA4DZC_qwY',1,'Expression and phrasing'],['Chaîné turns','JudlWTYnxJw',2,'Shared turn foundation'],['Arabesque line','l-agmlAGtEM',2,'Shared ballet foundation'],['Jazz pirouette foundation','uGuvXwJW8QQ',4,'Shared turn foundation'],['Expressive choreography phrase','uaV1yiy0UAY',3,'Lyrical/contemporary phrase']
    ],
    Modern: [
      ['Contraction and release','yAgUKhpqF5g',1,'Graham-inspired technique'],['Standing leg swings','mHpKr1_U0tA',2,'Swing and suspension'],['Back bounces','dG4COu9V7x0',2,'Limón-based technique'],['Graham beginning technique sequence','cZ2tG5TPANA',2,'Modern technique'],['Horton technique class sequence','wAGQPB5kQbU',3,'Horton technique']
    ],
    Contemporary: [
      ['Roll down','4Bk0aj3ecdY',1,'Spinal articulation'],['Floorwork basics','AymHmsdow7A',2,'Transitions'],['Spiral to the floor','TxxzVMpuDTo',3,'Floorwork'],['Shoulder roll','ahRJPG-mw1g',4,'Floorwork'],['Knee slide','oAJGY_Kk8lU',4,'Floorwork'],['Tilt','JJDwKpZ1HwQ',4,'Balance']
    ],
    Tap: [
      ['Shuffle ball change','aBNXip8NEhA',1,'Rhythm and footwork'],['Flap','L8yupW0PMrk',1,'Footwork'],['Heel digs and toe tips','E8EuHlffdMU',1,'Footwork'],['Flap heel','9IiDPJEKgeA',2,'Combination',34],['Paradiddle / paddle and roll','Ig1wSLyumic',3,'Rhythm'],['Time step','N5c5buh5YJk',4,'Rhythm']
    ]
  };
  const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const catalogs = Object.fromEntries(Object.entries(seed).map(([genre, moves])=>[genre,moves.map(([name,video,level,category,start])=>({
    id:slug(genre)+'-'+slug(name),name,style:genre,category,level,libraryLevel:level,review:'draft',
    tutorial:{url:'https://www.youtube.com/watch?v='+video+(start?'&t='+start:''),publisher:'YouTube'}
  }))]));
  const normalize = value => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  const levels = [0,1,1,2,3,4,5,5];
  const sources = {
    Ballet:[['American Ballet Theatre: Ballet Dictionary','https://www.abt.org/explore/learn/ballet-dictionary/']],
    Jazz:[['Yale Teachers Institute: Dance terminology','https://teachersinstitute.yale.edu/curriculum/units/1985/2/85.02.04.x.html'],['Chino Valley Unified School District: Jazz vocabulary','https://www.chino.k12.ca.us/cms/lib/CA01902308/Centricity/Domain/1797/JazzVocabulary_Fall2016.pdf']],
    Lyrical:[['Dance Teacher Web: Lyrical terminology','https://www.danceteacherweb.com/dance-dictionary/lyrical/'],['American Ballet Theatre: Shared classical vocabulary','https://www.abt.org/explore/learn/ballet-dictionary/']],
    Modern:[['Ailey II study guide: Modern dance, Graham and Horton','https://schaefercenter.appstate.edu/wp-content/uploads/2024/09/20241004-Ailey-II-Study-Guide.pdf'],['Merce Cunningham Trust: Technique','https://www.mercecunningham.org/the-work/cunningham-technique/']],
    Contemporary:[['Tanzhaus Zürich: Dance glossary','https://www.tanzhaus-zuerich.ch/en/tools/glossary/'],['Dance Teacher Web: Contemporary vocabulary','https://www.danceteacherweb.com/dance-dictionary/contemporary/']],
    Tap:[['ISTD Tap Dance syllabus outline','https://www.istd.org/documents/tap-dance-syllabus-outline/tap-syllabus-outline-july-2024.pdf'],['El Camino College: Tap dance course vocabulary','https://www.elcamino.edu/academic-senate/college-curriculum-committee/course-outlines-of-record/ame/docs/DANC%20161%20COR.pdf']],
    'Hip-Hop':[]
  };
  const additionalVideos = {
    'tap-cramproll':{url:'https://www.youtube.com/watch?v=9BIV6kE_Db0',publisher:'Beginner Dance Tutorials'},
    'tap-cramprolltimestep':{url:'https://www.youtube.com/watch?v=VqK3J5-khIQ',publisher:'Janine’s Tap Dance Studio'}
  };
  for (const [genre,groups] of Object.entries(window.TEACH_EXPANSION || {})) {
    const items=catalogs[genre] || (catalogs[genre]=[]);
    const seen=new Set(items.map(m=>normalize(m.name)));
    for(const [libraryLevel,category,terms] of groups)for(const name of terms.split('|')){
      const key=normalize(name);if(!key||seen.has(key))continue;seen.add(key);
      const id=slug(genre)+'-'+slug(name);
      const tutorial=additionalVideos[slug(genre)+'-'+key];
      items.push({id,name,style:genre,category,level:levels[libraryLevel],libraryLevel,review:'draft',
        ...(tutorial?{tutorial}:{}),
        description:category==='Advanced pointe (teacher clearance)'?'Pointe work requires an instructor’s individual readiness assessment.':genre==='Lyrical'&&category.startsWith('Shared')?'Shared classical or jazz technique adapted to lyrical performance.':undefined
      });
    }
  }
  window.TEACH_LIBRARY_REFERENCES=sources;
  catalogs['Hip-Hop']=window.CREW_MOVEMENTS||[];
  // Curated candidate links; retain all existing assignments.
  const reviewedCandidates = {
  "ballet-e-paulement": {
    "url": "https://www.youtube.com/watch?v=Ic_U-Tnk6JU",
    "publisher": "K Ballet TV",
    "title": "Ballet body direction (Épaulement)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-spotting": {
    "url": "https://www.youtube.com/watch?v=88bsYB9i6Mc",
    "publisher": "Royal Ballet and Opera",
    "title": "Insight: Ballet Glossary - Spotting",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-e-leve": {
    "url": "https://www.youtube.com/watch?v=891OskSokAk",
    "publisher": "Ballet for everyone모두의발레",
    "title": "Ballet Terminology Dictionary_26-2. How to Relevé, Élevé, and Piqué Correctly: Practice",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-retire": {
    "url": "https://www.youtube.com/watch?v=qdmu-x2GZ4A",
    "publisher": "The Australian Ballet",
    "title": "Dancing with David: How to do a retiré",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-sur-le-cou-de-pied": {
    "url": "https://www.youtube.com/watch?v=mXYIw8GD6p0",
    "publisher": "Maine State Ballet",
    "title": "Maine State Ballet: How to do Sur Le Cou-De-Pied",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-cambre-back": {
    "url": "https://www.youtube.com/watch?v=2gISeeNuw4o",
    "publisher": "Just Danze",
    "title": "Ballet Tutorial (Cambre Back)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-battement-glisse": {
    "url": "https://www.youtube.com/watch?v=hFVLR6i8a6c",
    "publisher": "Tips On Ballet Technique",
    "title": "Battement Glissé Exercise - Improve Your Battement Glissés | Tips On Ballet Technique",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-battement-fondu": {
    "url": "https://www.youtube.com/watch?v=HQd-KUH2-Ag",
    "publisher": "Tutorial Classical Ballet",
    "title": "Ballet Tutorial For Beginners - Vaganova Method - Battement fondu",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-battement-soutenu": {
    "url": "https://www.youtube.com/watch?v=FBTRiVI_g1M",
    "publisher": "Ingrida Ballet Training",
    "title": "BATTEMENT SOUTENU (All possible variations demonstrated at the barre)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-battement-frappe": {
    "url": "https://www.youtube.com/watch?v=CKWU06UA71A",
    "publisher": "Ballet for everyone모두의발레",
    "title": "Ballet Glossary_29-2. Step-by-step practice of battement frappé",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-petit-battement": {
    "url": "https://www.youtube.com/watch?v=JnCGxU1h_Lo",
    "publisher": "Holistic Ballet",
    "title": "Petit Battements: ballet class tutorial (intermediate level)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-grand-plie": {
    "url": "https://www.youtube.com/watch?v=XFNDiPvXvDo",
    "publisher": "SKK 스트레칭&발레",
    "title": "Ballet Basics: Grand Plié",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-port-de-bras": {
    "url": "https://www.youtube.com/watch?v=wihT3KDslU0",
    "publisher": "Ballet Misfit",
    "title": "Port de Bras Ballet Essentials: Posture & Technique",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-cloche": {
    "url": "https://www.youtube.com/watch?v=ydq-cOVUufI",
    "publisher": "ehow",
    "title": "Grand Battement En Cloche in Ballet Dancing : Ballet 101",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-grand-battement": {
    "url": "https://www.youtube.com/watch?v=BVM8AP3luyI",
    "publisher": "Royal Ballet and Opera",
    "title": "Insight: Ballet glossary - grand battement",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-croise-devant": {
    "url": "https://www.youtube.com/watch?v=O3Lzc70C-V8",
    "publisher": "Maine State Ballet",
    "title": "Maine State Ballet: How to Tendu Croisé Devant",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-rib-isolation": {
    "url": "https://www.youtube.com/watch?v=43GFq2rho-U",
    "publisher": "Miss Carla Dance",
    "title": "Rib Isolation - JAZZ ISOLATION Course Learn MATT MATTOX inspired JAZZ DANCE Rib Isolation",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-head-isolation": {
    "url": "https://www.youtube.com/watch?v=tIomPR3P3Mw",
    "publisher": "Bob Boross -My Jazz and Tap Dance Life",
    "title": "Head Isolation with Jazz 4th Position - Matt Mattox Jazz Dance Technique - with Bob Boross",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-shoulder-isolation": {
    "url": "https://www.youtube.com/watch?v=QPiYDA68Jy8",
    "publisher": "Bob Boross -My Jazz and Tap Dance Life",
    "title": "Shoulder Isolation - Matt Mattox Jazz Dance Technique - with Bob Boross",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-efface-devant": {
    "url": "https://www.youtube.com/watch?v=FnNbDhFjoE8",
    "publisher": "Runqiao Du Ballet Coaching",
    "title": "Why Hip Placement Matters in Effacé Devant | La Fille Mal Gardée Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-e-carte-derrie-re": {
    "url": "https://www.youtube.com/watch?v=nh-I127fDng",
    "publisher": "Runqiao Du Ballet Coaching",
    "title": "Écarté Derrière - How this 5 inch movement fixes common mistakes",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-efface-derrie-re": {
    "url": "https://www.youtube.com/watch?v=pqYN-ebIamM",
    "publisher": "Jacklyn Dougherty",
    "title": "How to Ballet Term Efface Derriere Jacklyn Dougherty #efface #learnhowtoballet | Every Ballet Term",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-jazz-hands": {
    "url": "https://www.youtube.com/watch?v=wwCUE9BAU6M",
    "publisher": "YouDance - Homeschool Dance Curriculum",
    "title": "How to do Jazz Hands - Beginning Jazz Steps | YouDance.com",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-en-face": {
    "url": "https://www.youtube.com/watch?v=RGzbXwrtyuA",
    "publisher": "YouTube (channel credit pending)",
    "title": "Body Alignment En face: Croisé:Effacé:Écartée | Beginner Ballet Tutorial 2021",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-chasse": {
    "url": "https://www.youtube.com/watch?v=HjOd-2g508k",
    "publisher": "Howcast",
    "title": "How to Do the Chasse | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-three-step-turn": {
    "url": "https://www.youtube.com/watch?v=lMPQYlUZU-o",
    "publisher": "ArtsCouncilOKC",
    "title": "Beginning Jazz Dance: 03 Battement and Three Step Turn",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-hip-isolation": {
    "url": "https://www.youtube.com/watch?v=sxkCNNJHhVE",
    "publisher": "Bob Boross -My Jazz and Tap Dance Life",
    "title": "1st Hip Isolation Exercise - Matt Mattox Jazz Dance Technique - with Bob Boross",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-flat-back": {
    "url": "https://www.youtube.com/watch?v=2dTIujT_o5s",
    "publisher": "Bob Boross -My Jazz and Tap Dance Life",
    "title": "Jazz Dance Plie and Flat Back Technique Exercise",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-jazz-slide": {
    "url": "https://www.youtube.com/watch?v=j_zhwEJvhm8",
    "publisher": "U-course Fitness 運動 · 健身 · 舞蹈",
    "title": "How to do Jazz Slide (Jazz Dance Moves Tutorial)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-jazz-walk": {
    "url": "https://www.youtube.com/watch?v=deKU0viKSPQ",
    "publisher": "Just For Kix",
    "title": "Jazz Walk Tutorial and Demonstration from Just For Kix",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-step-touch": {
    "url": "https://www.youtube.com/watch?v=ow062P5yqsw",
    "publisher": "ArtsCouncilOKC",
    "title": "Beginning Jazz Dance: 01 Step Touch and Ball Change",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-suzie-q": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=960",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Suzie Q",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-camel-walk": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=399",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Camel walk",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-charleston": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=330",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Charleston",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-step-ball-change": {
    "url": "https://www.youtube.com/watch?v=n4HAYukxhNg",
    "publisher": "Laura Fremont - Laguna Woods DANCE MOVES",
    "title": "JAZZ-Vocabulary-Step Ball Change",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-shorty-george": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=913",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Shorty George",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-hip-walk": {
    "url": "https://www.youtube.com/watch?v=LiywoPdIxRI",
    "publisher": "Howcast",
    "title": "How to Do the Hip Walk | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-body-roll": {
    "url": "https://www.youtube.com/watch?v=oQwJru2ccq8",
    "publisher": "Dance Fusion Studios",
    "title": "How To Do a Body Roll: For Beginner Jazz or Contemporary Dancers",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-step": {
    "url": "https://www.youtube.com/watch?v=NXpByPdZt6Q",
    "publisher": "United Taps - Tap Dance Lessons",
    "title": "Learn Basic Tap Dance Steps / Step & Heel Lesson 1",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-contraction-and-release": {
    "url": "https://www.youtube.com/watch?v=rdOVhoNHrIA",
    "publisher": "We will do Jazz",
    "title": "Mastering contraction and release: Modern Jazz Dance Techniques",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-ball-dig": {
    "url": "https://www.youtube.com/watch?v=G3OKXrpXFN4",
    "publisher": "Dance With Miss Kathryn",
    "title": "Put it together! Ball Dig + Heel Drop combo! 👞⚡",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-stamp": {
    "url": "https://www.youtube.com/watch?v=Xn3CYhu3SP8",
    "publisher": "YONO Company",
    "title": "Learn Tap Dance/Basics #5 Stamp, Step [Rhythm Routine][NUGUNA Tap Dance]",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-heel-dig": {
    "url": "https://www.youtube.com/watch?v=93lmtHwKu7A",
    "publisher": "YouTube (channel credit pending)",
    "title": "What is a heel dig in tap?",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-scuff": {
    "url": "https://www.youtube.com/watch?v=Mzks3QW_lMA",
    "publisher": "ExpertVillage Leaf Group",
    "title": "How to Dig, Scuff & Toe Step in Tap Dancing",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-heel-drop": {
    "url": "https://www.youtube.com/watch?v=nvC7NIekvIg",
    "publisher": "Tap Dance with Mary Wall",
    "title": "How to Tap Dance Level 1 Lesson 2: Toe Drops and Heel Drops",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-ball-drop": {
    "url": "https://www.youtube.com/watch?v=5tjGBJW409Q",
    "publisher": "YouTube (channel credit pending)",
    "title": "탭댄스 배우기 #38  [ 볼드랍 힐드랍 훈련 ] Ball drop Heel drop Training _Tap dance Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-side-shuffle": {
    "url": "https://www.youtube.com/watch?v=uZNJsUNWTCE",
    "publisher": "YouTube (channel credit pending)",
    "title": "LEARN TO TAP DANCE | Front & Side Shuffle Series for Beginners - Great for a Warm-Up!",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-jump": {
    "url": "https://www.youtube.com/watch?v=yTBiJr-L1iU",
    "publisher": "ExpertVillage Leaf Group",
    "title": "How to Tap Dance : How to Do a Hop & Jump in Tap Dancing",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-chug": {
    "url": "https://www.youtube.com/watch?v=NbaDP6JSg8s",
    "publisher": "Megumi Kageyama TAP DANCE",
    "title": "[Tap Dance - Beginner, Intermediate] Chug #chug #tapping #tapdance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-shuffle": {
    "url": "https://www.youtube.com/watch?v=7D582WY2Et4",
    "publisher": "mahalodotcom",
    "title": "How to Do Shuffles in Tap Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-back-shuffle": {
    "url": "https://www.youtube.com/watch?v=PA7DUjBvSmw",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a BACK- FLAP & BACK- SHUFFLE Progression",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-spring": {
    "url": "https://www.youtube.com/watch?v=veR7kyI3JB4",
    "publisher": "Glenn Wood Tap",
    "title": "Tap Springs | Beginner Tap Dance | Tap Dance Down Under",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-toe-drop": {
    "url": "https://www.youtube.com/watch?v=8xfpaGUkzRE",
    "publisher": "mahalodotcom",
    "title": "How to Do a Toe Drop in Tap Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-heel-step": {
    "url": "https://www.youtube.com/watch?v=36X955Sbc1Q",
    "publisher": "All Access Bucks",
    "title": "👞 Beginner Tap Tutorial #3 | How to Tap Heel Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-flap-ball-change": {
    "url": "https://www.youtube.com/watch?v=CMwQ-xqCdJk",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn FLAP BALL-CHANGE",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-scuffle": {
    "url": "https://www.youtube.com/watch?v=gIAhv3myJZg",
    "publisher": "mahalodotcom",
    "title": "How to Tap Dance: Scuffle Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-step-heel": {
    "url": "https://www.youtube.com/watch?v=NXpByPdZt6Q",
    "publisher": "United Taps - Tap Dance Lessons",
    "title": "Learn Basic Tap Dance Steps / Step & Heel Lesson 1",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-progressive-taps": {
    "url": "https://www.youtube.com/watch?v=bLd-ishwcpY",
    "publisher": "BethyMog15",
    "title": "ISTD Advanced 1 Tap - Shuffles and Progressive taps exercise",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-tap-walk": {
    "url": "https://www.youtube.com/watch?v=53rYGXSxkEc",
    "publisher": "Tap Dance with Mary Wall",
    "title": "How to Tap Dance Level 1 Lesson 3: Tap Walks",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-spiral": {
    "url": "https://www.youtube.com/watch?v=wX0jkc4wMI8",
    "publisher": "MsGGE08",
    "title": "Martha Graham Technique Spiral Floor Exercise, Intermediate level by Phyllis Gutelius",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-waltz-clog": {
    "url": "https://www.youtube.com/watch?v=Yb0jb28KywA",
    "publisher": "Megumi Kageyama TAP DANCE",
    "title": "[Tap Dance for Beginners] Let's Try Waltz Clog in 3/4 Time! #waltz #waltzclog #tapdance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-pleading": {
    "url": "https://www.youtube.com/watch?v=xvizrqcORjU",
    "publisher": "Charlotte Landreau",
    "title": "Martha Graham - Pleadings",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-leg-swing": {
    "url": "https://www.youtube.com/watch?v=mHpKr1_U0tA",
    "publisher": "YouTube (channel credit pending)",
    "title": "Sizzling Standing Leg Swings - Dance Technique Exercise for Modern, Jazz, & Contemporary Ballet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-overcurve": {
    "url": "https://www.youtube.com/watch?v=3gt0V8olKxU",
    "publisher": "YouTube (channel credit pending)",
    "title": "Delectable Dégagé, Pas de Cheval, & Overcurves Combination - Ballet, Modern Dance, & Jazz Technique",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-undercurve": {
    "url": "https://www.youtube.com/watch?v=EgIWjgwrMZI",
    "publisher": "YouTube (channel credit pending)",
    "title": "Tantalizing Tendu, Pas de Cheval, & Undercurve Combination - Ballet, Modern Dance, & Jazz Technique",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-floor-slide": {
    "url": "https://www.youtube.com/watch?v=LfvJOZrD0I8",
    "publisher": "Brandon Henschel",
    "title": "HOW TO DO A FLOOR SLIDE | FLOOR SLIDE TUTORIAL FOR BEGINNERS",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-lateral-stretch": {
    "url": "https://www.youtube.com/watch?v=LS2oSt8LVWI",
    "publisher": "ExpertVillage Leaf Group",
    "title": "Modern Dance Lateral Stretch Variation",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-suspension": {
    "url": "https://www.youtube.com/watch?v=Rdd9uz7fi-A",
    "publisher": "Do It Like a Dancer by Gillian Rhodes",
    "title": "The Moment of Suspension | Basics of Limon Technique | Phrasing in Movement",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-basque": {
    "url": "https://www.youtube.com/watch?v=6sHCO9kNcAo",
    "publisher": "Ballet Misfit",
    "title": "Pas de Basque Ballet Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-enveloppe": {
    "url": "https://www.youtube.com/watch?v=5J3bcKjQ1Qg",
    "publisher": "YouTube (channel credit pending)",
    "title": "Ballet Glossary_17-2. Practicing Développé! (feat. Enveloppé)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-attitude-derrie-re": {
    "url": "https://www.youtube.com/watch?v=GZXfeVxKRs8",
    "publisher": "Holistic Ballet",
    "title": "Attitude Derrière To Développé Devant: Ballet Class Tutorial (intermediate/advanced level)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-marche": {
    "url": "https://www.youtube.com/watch?v=nmXeO8Csfyg",
    "publisher": "Ballet for Grownups",
    "title": "Mastering A Pas Marche! | Broche Ballet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-rond-de-jambe-en-l-air": {
    "url": "https://www.youtube.com/watch?v=NKzInXYi6fk",
    "publisher": "Holistic Ballet",
    "title": "Beginner Ballet Basics: Rond de Jambe En L'air",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-allonge": {
    "url": "https://www.youtube.com/watch?v=Q6oJAj0Ji_I",
    "publisher": "Fernanda Ruschel Ballet",
    "title": "HOW TO DO ALLONGÉ IN BALLET",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-de-veloppe-derrie-re": {
    "url": "https://www.youtube.com/watch?v=xxMuwRxrNd8",
    "publisher": "Holistic Ballet",
    "title": "Beginner Ballet Basic: Developpe Derrière (back) | Adult Ballet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-temps-lie": {
    "url": "https://www.youtube.com/watch?v=gUKLUWRT1L4",
    "publisher": "Ballet Classique_SG",
    "title": "How to Do Temps Lié  Part 1 | Ballet Classique |  Ballet School (Vaganova)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-passe-par-terre": {
    "url": "https://www.youtube.com/watch?v=pyqPCMcNdaY",
    "publisher": "K&M Dance Productions",
    "title": "Ballet Basics: Passé Par Terre",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-chasse": {
    "url": "https://www.youtube.com/watch?v=ABb15ZdU4_0",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to do Chassés — Easy Ballet Class",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-de-veloppe-a-la-seconde": {
    "url": "https://www.youtube.com/watch?v=GMfJuQZ-zeE",
    "publisher": "KirovAcademyDC",
    "title": "How to do the Développé à la Seconde in Ballet - Kirov Academy",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-de-veloppe-devant": {
    "url": "https://www.youtube.com/watch?v=GZXfeVxKRs8",
    "publisher": "Holistic Ballet",
    "title": "Attitude Derrière To Développé Devant: Ballet Class Tutorial (intermediate/advanced level)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-tombe": {
    "url": "https://www.youtube.com/watch?v=7HONEBLiS1c",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Tombé | Ballet Basics Tutorial 2021",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-glissade": {
    "url": "https://www.youtube.com/watch?v=cqFPu03szSE",
    "publisher": "Ballet Yoga",
    "title": "Ballet Glissade | How to Move Your Feet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-third-arabesque": {
    "url": "https://www.youtube.com/watch?v=VzR5HJxYmu0",
    "publisher": "Ballet West",
    "title": "Third Arabesque | Ballet West Glossary",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-bourre-e": {
    "url": "https://www.youtube.com/watch?v=KuK-3z-Zh6k",
    "publisher": "Holistic Ballet",
    "title": "Pas De Bourrées: ballet class tutorial (beginner level)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-balance": {
    "url": "https://www.youtube.com/watch?v=AF7jpoEylqQ",
    "publisher": "Holistic Ballet",
    "title": "Balancé (Waltz, Pas De Valse) sideways: Ballet Class Tutorial (beginner level)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-promenade-in-arabesque": {
    "url": "https://www.youtube.com/watch?v=h4vpyFQQLg8",
    "publisher": "Holistic Ballet",
    "title": "Promenade In Arabesque: ballet tutorial (beginner)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-assemble-dessus": {
    "url": "https://www.youtube.com/watch?v=E4tP42MnyQ0",
    "publisher": "Lynne Ballet School",
    "title": "assemble dessus - ballet step - Lynne Ballet School",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-chat": {
    "url": "https://www.youtube.com/watch?v=ssD02G3b8ds",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to do Pas de Chat | Ballet Tutorial Beginner Level 2020",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-tour-lent": {
    "url": "https://www.youtube.com/watch?v=D4SGnvF5AcA",
    "publisher": "Runqiao Du Ballet Coaching",
    "title": "Tour Lent Explained: Why the Turn Should Be Slow",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-soubresaut": {
    "url": "https://www.youtube.com/watch?v=mnQiTZV50Xg",
    "publisher": "coconutgroveballet",
    "title": "Ballet Basics: Soubresaut",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-promenade-in-attitude": {
    "url": "https://www.youtube.com/watch?v=xIFdXja03ro",
    "publisher": "Finis Jhung",
    "title": "2019 Beginner Ballet Promenade in Attitude",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-chai-ne-s": {
    "url": "https://www.youtube.com/watch?v=BvlQt9RuqcI",
    "publisher": "YouTube (channel credit pending)",
    "title": "Chaînés | Master Your FIRST Ballet Turn with this Step-by-Step Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-bourre-e-en-tournant": {
    "url": "https://www.youtube.com/watch?v=2cBCzULWL_o",
    "publisher": "Holistic Ballet",
    "title": "Pas De Bourrée En Tournant | Ballet Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-jete-ordinaire": {
    "url": "https://www.youtube.com/watch?v=7XI7ujlAhIk",
    "publisher": "Dragonfly Dance",
    "title": "Move Through Life - how to do a jete ordinaire for beginner ballet with Jo McDonald",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-e-chappe-saute": {
    "url": "https://www.youtube.com/watch?v=dWW2_W21wGQ",
    "publisher": "Natalie Danza - Adult Ballet",
    "title": "BALLET BASICS - SAUTÉ AND ÉCHAPPÉ SAUTÉ TUTORIAL (jumps) | natalie danza",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-sissonne-simple": {
    "url": "https://www.youtube.com/watch?v=xEdSQkwQ_bE",
    "publisher": "Holistic Ballet",
    "title": "Beginner Ballet: Sissonne Simple | Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-de-tourne": {
    "url": "https://www.youtube.com/watch?v=mSaBrC0IMdU",
    "publisher": "Fernanda Ruschel Ballet",
    "title": "DETOURNÉ - How to do it, explanation and corrections",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-valse": {
    "url": "https://www.youtube.com/watch?v=DlpYVwQZwH8",
    "publisher": "Natalie Danza - Adult Ballet",
    "title": "BALANCÉ / PAS DE VALSE - Waltz Step in Ballet Tutorial | natalie danza",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-changement": {
    "url": "https://www.youtube.com/watch?v=RURPo2vJkCc",
    "publisher": "coconutgroveballet",
    "title": "Ballet Basics: Changement",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-assemble": {
    "url": "https://www.youtube.com/watch?v=Up6IWC4HiTE",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Assemblé Ballet Tutorial for Beginners | Ballet For All Tutorial 2021",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pirouette-en-dehors": {
    "url": "https://www.youtube.com/watch?v=NZHVNWvmQdI",
    "publisher": "Holistic Ballet",
    "title": "Pirouette En Dehors: ballet tutorial (beginner)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-temps-leve": {
    "url": "https://www.youtube.com/watch?v=DEg0HJn8lQ8",
    "publisher": "HowcastArtsRec",
    "title": "How to Do a Temps Leve | Ballet Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pirouette-en-dedans": {
    "url": "https://www.youtube.com/watch?v=1DnJxbJY0Cs",
    "publisher": "YouTube (channel credit pending)",
    "title": "Pirouette en dedans with Panache - Ballet Turning Techniques",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pique-turns": {
    "url": "https://www.youtube.com/watch?v=PYtJcHmGDaU",
    "publisher": "HowcastArtsRec",
    "title": "How to Do Pique Turns | Ballet Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-sissonne-tombe-e": {
    "url": "https://www.youtube.com/watch?v=Eo8AtnNSWY4",
    "publisher": "KuzmenkoBallet",
    "title": "Сисон томбе (Sissonne tombèe) в сторону. Школа балета для начинающих.",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-jete-battu": {
    "url": "https://www.youtube.com/watch?v=fKeW1Zrgh6k",
    "publisher": "YouTube (channel credit pending)",
    "title": "Let`s do the Pas Jeté Battu Combination #ballet #dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-fouette-saute": {
    "url": "https://www.youtube.com/watch?v=PlEOk3-6jfg",
    "publisher": "Holistic Ballet",
    "title": "Grand Fouetté Sauté: ballet class tutorial (beginner)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-brise": {
    "url": "https://www.youtube.com/watch?v=AXeAVQZxJ6k",
    "publisher": "Mady's Dance Factory",
    "title": "How to do a Brisé in Ballet Class",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-grand-jete": {
    "url": "https://www.youtube.com/watch?v=MKWBPKIxK5M",
    "publisher": "HowcastArtsRec",
    "title": "How to Do a Grand Jete | Ballet Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-double-rond-de-jambe-en-l-air": {
    "url": "https://www.youtube.com/watch?v=ngQxJuFhxHM",
    "publisher": "The Ballet Spot",
    "title": "January Ballet Challenge #3: Double Rond de Jambe En L'air in Relevé",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-sissonne-ferme-e": {
    "url": "https://www.youtube.com/watch?v=SZGkFPfFU2I",
    "publisher": "YouTube (channel credit pending)",
    "title": "Ballet Terminology Dictionary_04-2. Sissonne Fermée / Ouverte Movement Practice",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-ballotte": {
    "url": "https://www.youtube.com/watch?v=mnEM1CSKWUE",
    "publisher": "Ballet West",
    "title": "Ballotté | Ballet West Glossary",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-ballonne": {
    "url": "https://www.youtube.com/watch?v=A2yNqaUEJjU",
    "publisher": "Holistic Ballet",
    "title": "How To Do Ballonné | From Beginner To Advanced | Ballet Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-grand-battement-en-cloche": {
    "url": "https://www.youtube.com/watch?v=ydq-cOVUufI",
    "publisher": "ehow",
    "title": "Grand Battement En Cloche in Ballet Dancing : Ballet 101",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-entrechat-quatre": {
    "url": "https://www.youtube.com/watch?v=QMngSZjDZLE",
    "publisher": "RPM Dance",
    "title": "How To Perform Entrechat Quatre",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-glissade-assemble": {
    "url": "https://www.youtube.com/watch?v=-NAgnPSnuVQ",
    "publisher": "Holistic Ballet",
    "title": "How To Do Glissade-Assemblé: ballet tutorial (beginner)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-grand-assemble": {
    "url": "https://www.youtube.com/watch?v=TVRchgMGkr4",
    "publisher": "Holistic Ballet",
    "title": "Grand Assemblé: Ballet class tutorial (intermediate/advanced)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-cabriole-devant": {
    "url": "https://www.youtube.com/watch?v=wVVJIt7y9oc",
    "publisher": "Sovereign Ballet",
    "title": "Grand Battement with Cabriole (devant)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-grand-pas-de-chat": {
    "url": "https://www.youtube.com/watch?v=WkO85EjpML8",
    "publisher": "Queensland Ballet",
    "title": "How to Grand pas de Chat | Queensland Ballet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-tour-en-l-air": {
    "url": "https://www.youtube.com/watch?v=PQ1F30T2QuE",
    "publisher": "Ballet West",
    "title": "Tour en L’air | Ballet West Glossary",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-saut-de-chat": {
    "url": "https://www.youtube.com/watch?v=Qi2H8zL2kjY",
    "publisher": "BodyKinect by Kendall",
    "title": "How To Do A Ballet Leap I Saut De Chat @MissAuti",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-entrechat-six": {
    "url": "https://www.youtube.com/watch?v=uiS2hqWSDT0",
    "publisher": "Northern Ballet",
    "title": "Northern Ballet | Ballet Step Friday | Entrechat Six with Aaron Kok",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-ciseaux": {
    "url": "https://www.youtube.com/watch?v=T0PMYpUohwE",
    "publisher": "Holistic Ballet",
    "title": "How To Do Pas De Ciseaux: ballet class tutorial (intermediate)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-temps-de-fle-che": {
    "url": "https://www.youtube.com/watch?v=JILzBSuIgrI",
    "publisher": "Dance Studio Syllabus",
    "title": "Temps de Flèche | Demonstration, Pronunciation & Translation",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-tour-jete": {
    "url": "https://www.youtube.com/watch?v=Vr2N1euzP6I",
    "publisher": "Ballet For All",
    "title": "How to Entrelacé/Tour Jeté | Ballet For All Tutorial 2021",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-saut-de-basque": {
    "url": "https://www.youtube.com/watch?v=esioL52jCu8",
    "publisher": "RPM Dance",
    "title": "How to Do a Saut de Basque for Ballet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-italian-fouette": {
    "url": "https://www.youtube.com/watch?v=j0n3d1VMfSc",
    "publisher": "Ballet With Isabella",
    "title": "Italian Fouetté Tutorial! How to do them!",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pirouette-a-la-seconde": {
    "url": "https://www.youtube.com/watch?v=cvSndsC_69A",
    "publisher": "K-BALLET CHANNEL",
    "title": "[Enhance Your Enjoyment of Ballet by Learning These Techniques!] Vol. 2 Pirouette à la seconde | ...",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-hinge": {
    "url": "https://www.youtube.com/watch?v=ZkokKIakba0",
    "publisher": "YouTube (channel credit pending)",
    "title": "УРОК ТАНЦА №14. Hinge (Хинч) |  Modern'jazz. Урок №14.",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-fan-kick": {
    "url": "https://www.youtube.com/watch?v=uv4rtUf1CRA",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Do the Fan Kick | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-pas-de-bourre-e-suivi": {
    "url": "https://www.youtube.com/watch?v=tH3f-Iq6J9A",
    "publisher": "헬로캐리 에듀",
    "title": "[Basic Ballet] #28 Pas de bourrée suivi",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-soutenu-turn": {
    "url": "https://www.youtube.com/watch?v=ielCzUwXjWE",
    "publisher": "RPM Dance",
    "title": "How To Do A Proper Soutenu Turn",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-coupe-turn": {
    "url": "https://www.youtube.com/watch?v=21DY-R-OeTw",
    "publisher": "Fluid Motion Dance Academy",
    "title": "Jazz Coupé Turn Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-side-leap": {
    "url": "https://www.youtube.com/watch?v=tSE2BGX92is",
    "publisher": "Flexibility & Dance",
    "title": "SIDE LEAP TUTORIAL",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-tuck-jump": {
    "url": "https://www.youtube.com/watch?v=yjO8DM7l1N4",
    "publisher": "Abby Lee Miller",
    "title": "ABBY LEE DANCE SECRETS : JAZZ DANCE TUCK JUMP",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-passe-jump": {
    "url": "https://www.youtube.com/watch?v=x4VRTvwsMHk",
    "publisher": "Academia Andréa Sheila",
    "title": "Aula de Jazz - Movimento Passé Jump Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-pike-jump": {
    "url": "https://www.youtube.com/watch?v=gKj-HLcOnZw",
    "publisher": "Zoo Riot - London Dance Co.",
    "title": "How to do a Pike Jump - Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-double-stag-leap": {
    "url": "https://www.youtube.com/watch?v=lYiFmbqBhFU",
    "publisher": "BodyKinect by Kendall",
    "title": "How to Do a Double Stag Leap | 2 Technique Tips for Jazz Dancers",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-pas-de-bourre-e-turn": {
    "url": "https://www.youtube.com/watch?v=kEYvm6YDlHg",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Do the Pas de Bourree Turn | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-split-leap": {
    "url": "https://www.youtube.com/watch?v=8PuqZJ1ndRA",
    "publisher": "BodyKinect by Kendall",
    "title": "Strength and Technique for a High Split Leap",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-stag-leap": {
    "url": "https://www.youtube.com/watch?v=u_MFTpx-Vw4",
    "publisher": "Howcast",
    "title": "How to Do the Stag Leap | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-hitch-kick": {
    "url": "https://www.youtube.com/watch?v=YvmV51CUKkI",
    "publisher": "Howcast",
    "title": "How to Hitch Kick | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-jazz-pas-de-chat": {
    "url": "https://www.youtube.com/watch?v=28obgcklkuc",
    "publisher": "Epic Dance Complex",
    "title": "Jazz Pas de Chat",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-pencil-turn": {
    "url": "https://www.youtube.com/watch?v=JjUHxhrt9Ck",
    "publisher": "LIVESTRONG",
    "title": "How to Pencil Turn in Jazz",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-attitude-turn": {
    "url": "https://www.youtube.com/watch?v=2khOI5UTrsc",
    "publisher": "BodyKinect by Kendall",
    "title": "Dance Turns Tutorial- Double Piqué, Step Up, Attitude Turn, Leg Hold Turn",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-floor-roll": {
    "url": "https://www.youtube.com/watch?v=CfUIq1GP3_s",
    "publisher": "Sami Mangione",
    "title": "Dance Tutorial - Basic Floor Roll",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-multiple-pirouettes": {
    "url": "https://www.youtube.com/watch?v=oSJyNDtW9uM",
    "publisher": "Attitude Dance Project",
    "title": "How to do Multiple Pirouettes | #jazzdance #lyricaldance #dancetutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-layout": {
    "url": "https://www.youtube.com/watch?v=WHMV8bUTHxo",
    "publisher": "Howcast",
    "title": "How to Do the Jazz Layout | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-calypso-leap": {
    "url": "https://www.youtube.com/watch?v=QFJU5yU2Qqk",
    "publisher": "Howcast",
    "title": "How to Do Calypso Leaps | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-leg-hold-turn": {
    "url": "https://www.youtube.com/watch?v=5YGhA42bDN4",
    "publisher": "Attitude Dance Project",
    "title": "Tilt (Side) Leg Hold Turn | #jazzdance #lyricaldance #dancetutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-hop-shuffle-step": {
    "url": "https://www.youtube.com/watch?v=C_E_Ayp9beg",
    "publisher": "mahalodotcom",
    "title": "How to Tap Dance: Hop Shuffle Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-double-shuffle": {
    "url": "https://www.youtube.com/watch?v=_EVX9sYlKLY",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a DOUBLE SHUFFLE",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-shuffle-hop-step": {
    "url": "https://www.youtube.com/watch?v=43UoZ0a4cIA",
    "publisher": "mahalodotcom",
    "title": "How to Tap Dance: Shuffle Hop Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-switch-firebird-leap": {
    "url": "https://www.youtube.com/watch?v=Xd_odWPdikY",
    "publisher": "YouTube (channel credit pending)",
    "title": "Switch Firebird Leap Tutorial (Dance Technique)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-maxie-ford": {
    "url": "https://www.youtube.com/watch?v=mM5izBf_6XQ",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a MAXIE FORD",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-double-shuffle-time-step": {
    "url": "https://www.youtube.com/watch?v=mMAGhlMscn8",
    "publisher": "Tap Dance with Mary Wall",
    "title": "How to Tap Dance Level 2.6, Lesson 2: Double Shuffle Time Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-buffalo": {
    "url": "https://www.youtube.com/watch?v=YjJAXqI6r_0",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a BUFFALO",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-essence": {
    "url": "https://www.youtube.com/watch?v=QV_laG8fDy4",
    "publisher": "Bob Boross -My Jazz and Tap Dance Life",
    "title": "Tap Dance Technique -  Tap \"Essence\" Step - Bob Boross",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-shim-sham-step": {
    "url": "https://www.youtube.com/watch?v=kAWh6wKYNMc",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn the SHIM SHAM- STEP 1",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-single-traveling-time-step": {
    "url": "https://www.youtube.com/watch?v=_FC__scpiMk",
    "publisher": "YouTube (channel credit pending)",
    "title": "LEARN HOW TO DO A SINGLE TRAVELING TIME STEP - TAP DANCE TUTORIAL",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-charleston": {
    "url": "https://www.youtube.com/watch?v=OgvadGat0Vg",
    "publisher": "Still Kicking with Karie-Lee",
    "title": "How to Tap Dance for Beginners - The Tap Charleston",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-shuffle-off-to-buffalo": {
    "url": "https://www.youtube.com/watch?v=evcFoOiCh80",
    "publisher": "Still Kicking with Karie-Lee",
    "title": "How to Tap Dance - Shuffle Off to Buffalo - Step by Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-double-traveling-time-step": {
    "url": "https://www.youtube.com/watch?v=VQrSTPX3HlU",
    "publisher": "YouTube (channel credit pending)",
    "title": "LEARN HOW TO DO A DOUBLE TRAVELING TIME STEP - TAP DANCE TUTORIAL",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-suzie-q": {
    "url": "https://www.youtube.com/watch?v=thDefj9NAKU",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a SUZIE Q",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-cramp-roll-turn": {
    "url": "https://www.youtube.com/watch?v=0TiHQETU1Pw",
    "publisher": "Jenne Vermes",
    "title": "LEARN TO TAP DANCE - CRAMP ROLL TURN - Free online dance class! - Tap Dance Step Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-rhythm-turn": {
    "url": "https://www.youtube.com/watch?v=oUcePftr-iQ",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a RHYTHM TURN",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-buffalo-turn": {
    "url": "https://www.youtube.com/watch?v=nzyOAtl4Gys",
    "publisher": "United Taps - Tap Dance Lessons",
    "title": "Buffalo Turn Tap Dance Move Shown by Rod Howell at unitedtaps.com",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-paddle-turn": {
    "url": "https://www.youtube.com/watch?v=FAFrpEflXYk",
    "publisher": "Janine's Tap Dance Studio",
    "title": "LEARN HOW TO DO A PADDLE TURN - TAP DANCE TUTORIAL",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-compass-turn": {
    "url": "https://www.youtube.com/watch?v=8uPrcM1iJEQ",
    "publisher": "Tapping with Tina's Ballerinas",
    "title": "Compass Turn Walk-thru",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-pick-up-on-two-feet": {
    "url": "https://www.youtube.com/watch?v=vHQjOU7eufE",
    "publisher": "Tap with Rowena",
    "title": "How to pick up on two feet and one foot",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-drawback": {
    "url": "https://www.youtube.com/watch?v=SKS8jS4pJzM",
    "publisher": "Janine's Tap Dance Studio",
    "title": "LEARN HOW TO DO A DRAWBACK - TAP DANCE TUTORIAL",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-cincinnati": {
    "url": "https://www.youtube.com/watch?v=wgpHevkaHDU",
    "publisher": "Shelby Kaufman",
    "title": "Tap Dance TAP-torial: Learn a CINCINNATI",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-single-pullback": {
    "url": "https://www.youtube.com/watch?v=JIDt6RoPI8o",
    "publisher": "Janine's Tap Dance Studio",
    "title": "LEARN HOW TO DO A SINGLE PULLBACK - TAP DANCE TUTORIAL",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-wing-change": {
    "url": "https://www.youtube.com/watch?v=21tN3KnsJ28",
    "publisher": "ExpertVillage Leaf Group",
    "title": "Single, Double & Wing Change Steps in Advanced Tap Dancing",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-riff-time-step": {
    "url": "https://www.youtube.com/watch?v=cyiig6jvVpo",
    "publisher": "Tap Dance with Mary Wall",
    "title": "How to Tap Dance Level 2.7 Lesson 6: Riff Time Step",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-weight-transfer": {
    "url": "https://www.youtube.com/watch?v=2sZ1RPYyX7g",
    "publisher": "Aspirations Dance",
    "title": "000 - Dance Basics  - Transfer of Weight (Learn the basics of weight transfer for all styles)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-lateral-stretch": {
    "url": "https://www.youtube.com/watch?v=LS2oSt8LVWI",
    "publisher": "ExpertVillage Leaf Group",
    "title": "Modern Dance Lateral Stretch Variation",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-cambre": {
    "url": "https://www.youtube.com/watch?v=-kFVPmGGoJw",
    "publisher": "발레테라핏 Ballet TheraFit",
    "title": "Ballet Class For Beginners | How To Do Cambre",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-port-de-bras": {
    "url": "https://www.youtube.com/watch?v=2m7mYKRCxvo",
    "publisher": "Ellen Davis",
    "title": "Teaching Classical Ballet Port de Bras -  with Ellen Davis",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-de-gage": {
    "url": "https://www.youtube.com/watch?v=ghcdC444kOk",
    "publisher": "발레테라핏 Ballet TheraFit",
    "title": "Ballet Class For Beginners | How To Do Dégagé",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-tombe": {
    "url": "https://www.youtube.com/watch?v=7HONEBLiS1c",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Tombé | Ballet Basics Tutorial 2021",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-musical-phrasing": {
    "url": "https://www.youtube.com/watch?v=RGKYOgKJ_mE",
    "publisher": "Steve Morrall",
    "title": "Using musical phrasing to add expression and variation to dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-soutenu-turn": {
    "url": "https://www.youtube.com/watch?v=ielCzUwXjWE",
    "publisher": "RPM Dance",
    "title": "How To Do A Proper Soutenu Turn",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-attitude-balance": {
    "url": "https://www.youtube.com/watch?v=DQri2hXJQac",
    "publisher": "Ballet With Isabella",
    "title": "ATTITUDE BALANCE ✨ #ballettips #vaganova #beginnerballet #pointe #balletfeet #arabesque",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-arabesque-promenade": {
    "url": "https://www.youtube.com/watch?v=JyNilgPRsbw",
    "publisher": "Dance Masterclass",
    "title": "Arabesque Promenade - Maintain lift, turnout, and core control while rotating. dance-masterclass.com",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-leg-hold-turn": {
    "url": "https://www.youtube.com/watch?v=5YGhA42bDN4",
    "publisher": "Attitude Dance Project",
    "title": "Tilt (Side) Leg Hold Turn | #jazzdance #lyricaldance #dancetutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-switch-leap": {
    "url": "https://www.youtube.com/watch?v=M5SOoBMZzwM",
    "publisher": "Dance Labs",
    "title": "Switch Leap Tutorial",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-firebird-leap": {
    "url": "https://www.youtube.com/watch?v=OWS6PZcNTM8",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Do a Firebird Leap (Beginner Dance Tutorial)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-arabesque-turn": {
    "url": "https://www.youtube.com/watch?v=PFGNXCGumrs",
    "publisher": "Jacklyn Dougherty",
    "title": "How to do the Arabesque Turn In Ballet ‪@JacklynDougherty‬",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-spinal-roll-down": {
    "url": "https://www.youtube.com/watch?v=PADTmgKX3nk",
    "publisher": "Tanz mit Anna",
    "title": "Spinal Roll-Down - Dance Movement Basics",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-arm-swing": {
    "url": "https://www.youtube.com/watch?v=PWkKehuS-Sk",
    "publisher": "ExpertVillage Leaf Group",
    "title": "Modern Dance Warm-Ups: Arm Swings",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-roll-up": {
    "url": "https://www.youtube.com/watch?v=oYW5fqp1F7M",
    "publisher": "liza.training",
    "title": "Dance circle. Lesson 1. Roll down and roll up. Contemporary dance technique, variations, combinat...",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-flat-back": {
    "url": "https://www.youtube.com/watch?v=--b3AfBeRzM",
    "publisher": "HortonTechnique",
    "title": "Flat Backs Series Variation with Hinges (Horton Technique) Choreography for Modern Dance Class",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-leg-swing": {
    "url": "https://www.youtube.com/watch?v=mHpKr1_U0tA",
    "publisher": "YouTube (channel credit pending)",
    "title": "Sizzling Standing Leg Swings - Dance Technique Exercise for Modern, Jazz, & Contemporary Ballet",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-lateral-stretch": {
    "url": "https://www.youtube.com/watch?v=LS2oSt8LVWI",
    "publisher": "ExpertVillage Leaf Group",
    "title": "Modern Dance Lateral Stretch Variation",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-coccyx-balance": {
    "url": "https://www.youtube.com/watch?v=fJuZkvMHJfY",
    "publisher": "HortonTechnique",
    "title": "Coccyx balance & floor work  Horton Technique Class (Dance Class Choreography)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-side-roll": {
    "url": "https://www.youtube.com/watch?v=9zuaBVxytWU",
    "publisher": "Do It Like a Dancer by Gillian Rhodes",
    "title": "How to do a side roll: Contemporary Dance Tutorials",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-floor-roll": {
    "url": "https://www.youtube.com/watch?v=CfUIq1GP3_s",
    "publisher": "Sami Mangione",
    "title": "Dance Tutorial - Basic Floor Roll",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-stag-jump": {
    "url": "https://www.youtube.com/watch?v=-vsduVVSCv0",
    "publisher": "YouTube (channel credit pending)",
    "title": "GRAND BATTEMENT - part 3. STAG LEAP & STAG JUMP | Dance lesson #28.",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-balance-study": {
    "url": "https://www.youtube.com/watch?v=N_7er-VsuYs",
    "publisher": "M-Intensive University",
    "title": "Graham Technique with MIU: Combo and Balance Study!",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-roll-up": {
    "url": "https://www.youtube.com/watch?v=oYW5fqp1F7M",
    "publisher": "liza.training",
    "title": "Dance circle. Lesson 1. Roll down and roll up. Contemporary dance technique, variations, combinat...",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-coccyx-balance": {
    "url": "https://www.youtube.com/watch?v=fJuZkvMHJfY",
    "publisher": "HortonTechnique",
    "title": "Coccyx balance & floor work  Horton Technique Class (Dance Class Choreography)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-contemporary-swing": {
    "url": "https://www.youtube.com/watch?v=pw-z5yN6tfM",
    "publisher": "Maria Moretti",
    "title": "15 Min. Modern/Contemporary \"Swing\" Dance Class - Advanced",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-shoulder-isolation": {
    "url": "https://www.youtube.com/watch?v=QPiYDA68Jy8",
    "publisher": "Bob Boross -My Jazz and Tap Dance Life",
    "title": "Shoulder Isolation - Matt Mattox Jazz Dance Technique - with Bob Boross",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-pique-turns": {
    "url": "https://www.youtube.com/watch?v=qH3ng2_ttHU",
    "publisher": "Finis Jhung",
    "title": "Finis Jhung Ballet Technique: Piqué turns (en dedans and en dehors)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-chai-ne-turns": {
    "url": "https://www.youtube.com/watch?v=-rVVxO1jPng",
    "publisher": "Finis Jhung",
    "title": "Finis Jhung Ballet Technique: Chaîné turns for beginners",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-spiral-turn": {
    "url": "https://www.youtube.com/watch?v=TeJ_9a2RHSc",
    "publisher": "体幹トレーニングとダンス Core Training & Dance",
    "title": "コンテンポラリーダンスの動き　スパイラル＆ターン　contemporary dance spiral & turn",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-mirroring": {
    "url": "https://www.youtube.com/watch?v=JvjbHwZ-Ia8",
    "publisher": "Great Ormond Street Hospital and Charity",
    "title": "GOSH Arts - Resident Dance Artist Stella Howard -  Mirroring",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-fan-kick": {
    "url": "https://www.youtube.com/watch?v=uv4rtUf1CRA",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Do the Fan Kick | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-calypso-leap": {
    "url": "https://www.youtube.com/watch?v=QFJU5yU2Qqk",
    "publisher": "Howcast",
    "title": "How to Do Calypso Leaps | Jazz Dance",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "contemporary-illusion-turn": {
    "url": "https://www.youtube.com/watch?v=DXVKquE9Ka0",
    "publisher": "BodyKinect by Kendall",
    "title": "Illusion Turn Tutorial for Dancers",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-vaganova-focus-9": {
    "url": "https://www.youtube.com/watch?v=wpO_-c83DI4",
    "publisher": "Tutorial Classical Ballet",
    "title": "Ballet Tutorial For Beginners - Vaganova Method - Battement Tendu Jeté/ Grand Battement Jeté",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-first-position-of-feet": {
    "url": "https://www.youtube.com/watch?v=1fSa3ESmA1s",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – feet positions",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-first-position-of-arms": {
    "url": "https://www.youtube.com/watch?v=S5HwZJQ8NuA",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – arm positions (Royal Ballet numbering)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-second-position-of-feet": {
    "url": "https://www.youtube.com/watch?v=1fSa3ESmA1s",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – feet positions",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-second-position-of-arms": {
    "url": "https://www.youtube.com/watch?v=S5HwZJQ8NuA",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – arm positions (Royal Ballet numbering)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-third-position-of-feet": {
    "url": "https://www.youtube.com/watch?v=1fSa3ESmA1s",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – feet positions",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-third-position-of-arms": {
    "url": "https://www.youtube.com/watch?v=S5HwZJQ8NuA",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – arm positions (Royal Ballet numbering)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-fourth-position-of-feet": {
    "url": "https://www.youtube.com/watch?v=1fSa3ESmA1s",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – feet positions",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-fourth-position-of-arms": {
    "url": "https://www.youtube.com/watch?v=S5HwZJQ8NuA",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – arm positions (Royal Ballet numbering)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-fifth-position-of-feet": {
    "url": "https://www.youtube.com/watch?v=1fSa3ESmA1s",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – feet positions",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-fifth-position-of-arms": {
    "url": "https://www.youtube.com/watch?v=S5HwZJQ8NuA",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – arm positions (Royal Ballet numbering)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-curtsy-re-ve-rence": {
    "url": "https://www.youtube.com/watch?v=o1eV2Mgc_BI",
    "publisher": "Royal Ballet and Opera",
    "title": "Ballet glossary – révérence",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-rond-de-jambe-a-terre-en-dehors": {
    "url": "https://www.youtube.com/watch?v=0sTSTQHzVGY",
    "publisher": "Ballet for everyone",
    "title": "Rond de jambe à terre / En l'air / En dehors / En dedans",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-rond-de-jambe-a-terre-en-dedans": {
    "url": "https://www.youtube.com/watch?v=0sTSTQHzVGY",
    "publisher": "Ballet for everyone",
    "title": "Rond de jambe à terre / En l'air / En dehors / En dedans",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-cambre-side": {
    "url": "https://www.youtube.com/watch?v=7f8MR8REJI8",
    "publisher": "Core de Ballet",
    "title": "Cambré to the side",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-battement-tendu-en-croix": {
    "url": "https://www.youtube.com/watch?v=fuCOz5c9MiA",
    "publisher": "YouTube (channel credit pending)",
    "title": "Battement Tendu en croix",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-e-carte-devant": {
    "url": "https://www.youtube.com/watch?v=VSZCzMfPalA",
    "publisher": "Dance Ministry TV",
    "title": "The 8 Ballet Positions of the Body",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "ballet-jete-entrelace": {
    "url": "https://www.youtube.com/watch?v=Vr2N1euzP6I",
    "publisher": "Ballet For All",
    "title": "How to Entrelacé/Tour Jeté | Ballet For All Tutorial 2021",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-ball-change": {
    "url": "https://www.youtube.com/watch?v=ow062P5yqsw",
    "publisher": "ArtsCouncilOKC",
    "title": "Beginning Jazz Dance: Step Touch and Ball Change",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-applejack": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=222",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Applejack",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-grapevine": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=582",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Grapevine",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "jazz-shimmy": {
    "url": "https://www.youtube.com/watch?v=xWiAh_EizqI&t=904",
    "publisher": "JazzyFeet",
    "title": "Authentic Jazz Dance Vocabulary – Shimmy",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-hop": {
    "url": "https://www.youtube.com/watch?v=yTBiJr-L1iU",
    "publisher": "ExpertVillage Leaf Group",
    "title": "Hop & Jump in Tap Dancing",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-toe-tip": {
    "url": "https://www.youtube.com/watch?v=SgMAHeJpKZo",
    "publisher": "YouTube (channel credit pending)",
    "title": "Tap steps for beginners: Dig, Tip, Step, Stomp/Stamp, & Toe/Heel Drop",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-stomp": {
    "url": "https://www.youtube.com/watch?v=SgMAHeJpKZo",
    "publisher": "YouTube (channel credit pending)",
    "title": "Tap steps for beginners: Dig, Tip, Step, Stomp/Stamp, & Toe/Heel Drop",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "tap-pick-up-on-one-foot": {
    "url": "https://www.youtube.com/watch?v=vHQjOU7eufE",
    "publisher": "Tap with Rowena",
    "title": "How to pick up on two feet and one foot",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "modern-fall-and-recovery": {
    "url": "https://www.youtube.com/watch?v=gyWrJnp1bJg",
    "publisher": "Do It Like a Dancer by Gillian Rhodes",
    "title": "Limón Technique Based Flow Warmup (fall and recovery)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "double-lock": {
    "url": "https://www.youtube.com/watch?v=OFflTgVBbEw",
    "publisher": "The PSK Studios",
    "title": "How to do 6 Key Pop and Lock Dance Hiphop Dance Moves (Double Lock)",
    "matchReview": "title-or-source-description matched; instructor playback review pending"
  },
  "lyrical-pencil-turn": {
    "url": "https://www.youtube.com/watch?v=JjUHxhrt9Ck",
    "publisher": "LIVESTRONG",
    "title": "How to Pencil Turn in Jazz",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-pique-turn": {
    "url": "https://www.youtube.com/watch?v=PYtJcHmGDaU",
    "publisher": "HowcastArtsRec",
    "title": "How to Do Pique Turns | Ballet Dance",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-fan-kick": {
    "url": "https://www.youtube.com/watch?v=uv4rtUf1CRA",
    "publisher": "YouTube (channel credit pending)",
    "title": "How to Do the Fan Kick | Jazz Dance",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-attitude-turn": {
    "url": "https://www.youtube.com/watch?v=2khOI5UTrsc",
    "publisher": "BodyKinect by Kendall",
    "title": "Dance Turns Tutorial- Double Piqué, Step Up, Attitude Turn, Leg Hold Turn",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-stag-leap": {
    "url": "https://www.youtube.com/watch?v=u_MFTpx-Vw4",
    "publisher": "Howcast",
    "title": "How to Do the Stag Leap | Jazz Dance",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-split-leap": {
    "url": "https://www.youtube.com/watch?v=8PuqZJ1ndRA",
    "publisher": "BodyKinect by Kendall",
    "title": "Strength and Technique for a High Split Leap",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-calypso": {
    "url": "https://www.youtube.com/watch?v=QFJU5yU2Qqk",
    "publisher": "Howcast",
    "title": "How to Do Calypso Leaps | Jazz Dance",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-illusion": {
    "url": "https://www.youtube.com/watch?v=DXVKquE9Ka0",
    "publisher": "BodyKinect by Kendall",
    "title": "Illusion Turn Tutorial for Dancers",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-lyrical-layout": {
    "url": "https://www.youtube.com/watch?v=WHMV8bUTHxo",
    "publisher": "Howcast",
    "title": "How to Do the Jazz Layout | Jazz Dance",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-attitude-promenade": {
    "url": "https://www.youtube.com/watch?v=xIFdXja03ro",
    "publisher": "Finis Jhung",
    "title": "2019 Beginner Ballet Promenade in Attitude",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "lyrical-fall-and-recovery": {
    "url": "https://www.youtube.com/watch?v=gyWrJnp1bJg",
    "publisher": "Do It Like a Dancer by Gillian Rhodes",
    "title": "Limón Technique Based Flow Warmup (fall and recovery)",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "contemporary-fall-and-recovery": {
    "url": "https://www.youtube.com/watch?v=gyWrJnp1bJg",
    "publisher": "Do It Like a Dancer by Gillian Rhodes",
    "title": "Limón Technique Based Flow Warmup (fall and recovery)",
    "matchReview": "shared technique reference; adapt genre-specific execution; instructor playback review pending"
  },
  "jazz-illusion-turn": {
    "url": "https://www.youtube.com/watch?v=DXVKquE9Ka0",
    "publisher": "BodyKinect by Kendall",
    "title": "Illusion Turn Tutorial for Dancers",
    "matchReview": "shared dance technique; instructor playback review pending"
  }
};
  for(const move of Object.values(catalogs).flat()){
    if(!move.tutorial && reviewedCandidates[move.id]) move.tutorial={...reviewedCandidates[move.id]};
  }
  window.TEACH_DEMO_CANDIDATES=reviewedCandidates;
  window.TEACH_CATALOGS=catalogs;
  window.TEACH_MOVEMENTS=catalogs[window.TEACH_GENRE]||catalogs.Ballet;
})();

