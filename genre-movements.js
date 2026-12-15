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
  window.TEACH_CATALOGS=catalogs;
  window.TEACH_MOVEMENTS=catalogs[window.TEACH_GENRE]||catalogs.Ballet;
})();
