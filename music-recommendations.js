window.createMusicRecommendations = function({form,content,query,era,addText}) {
  const hipHopSongs = [
    ["Breaking", "Apache", "Incredible Bongo Band", 1973, "High", "Footwork; power moves", "Intermediate", "Instrumental"],
    ["Breaking", "Scorpio", "Dennis Coffey", 1971, "High", "Fast footwork", "Advanced", "Instrumental"],
    ["Breaking", "Take Me to the Mardi Gras", "Bob James", 1975, "Medium", "Toprock; controlled footwork", "Beginner", "Instrumental"],
    ["Popping", "More Bounce to the Ounce", "Zapp", 1980, "Medium", "Hits; grooves", "Beginner", "Screen recording"],
    ["Popping", "Rockit", "Herbie Hancock", 1983, "High", "Robotics; isolations", "Intermediate", "Instrumental"],
    ["Popping", "Robot Rock", "Daft Punk", 2005, "High", "Hits; animation", "Advanced", "Screen recording"],
    ["Locking", "Cissy Strut", "The Meters", 1969, "Medium", "Locks; wrist rolls", "Beginner", "Instrumental"],
    ["Locking", "Pick Up the Pieces", "Average White Band", 1974, "Medium", "Points; locks", "Beginner/Intermediate", "Instrumental"],
    ["Locking", "Dean Town", "Vulfpeck", 2016, "High", "Syncopation; freestyle", "Advanced", "Instrumental"],
    ["House", "Can You Feel It", "Mr. Fingers", 1986, "Medium", "Jacking; weight transfers", "Beginner", "Instrumental version"],
    ["House", "The Whistle Song", "Frankie Knuckles", 1991, "Medium", "Lofting; footwork", "Intermediate", "Instrumental"],
    ["House", "Bar A Thym", "Kerri Chandler", 2005, "High", "Heel toe; footwork", "Intermediate/Advanced", "Instrumental"],
    ["Krump", "Lose Control", "Missy Elliott", 2005, "High", "Jabs; stomps", "Intermediate", "Instrumental version"],
    ["Krump", "Remember the Name", "Fort Minor", 2005, "Medium", "Chest pops; controlled combinations", "Beginner", "Instrumental version"],
    ["Krump", "Ante Up", "M.O.P.", 2000, "High", "Arm swings; freestyle", "Advanced", "Instrumental version"],
    ["Commercial Hip-Hop", "Rhythm Nation", "Janet Jackson", 1989, "High", "Synchronization; formations", "Advanced", "Screen recording"],
    ["Commercial Hip-Hop", "1, 2 Step", "Ciara feat. Missy Elliott", 2004, "Medium", "Footwork; isolations", "Beginner", "Clean edit"],
    ["Commercial Hip-Hop", "Finesse", "Bruno Mars", 2016, "High", "Running Man; New Jack Swing", "Beginner/Intermediate", "Clean edit"],
    ["Commercial Hip-Hop", "Level Up", "Ciara", 2018, "High", "Footwork; stamina", "Intermediate/Advanced", "Screen recording"],
    ["Open Style", "Axel F", "Harold Faltermeyer", 1984, "Medium", "Isolations; character", "Beginner", "Instrumental"],
    ["Open Style", "Loud Pipes", "Ratatat", 2006, "Medium", "Body waves; texture", "Intermediate", "Instrumental"],
    ["Open Style", "Crystallize", "Lindsey Stirling", 2012, "High", "Contemporary fusion; level changes", "Intermediate/Advanced", "Instrumental"],
    ["Litefeet", "Chicken Noodle Soup", "DJ Webstar & Young B", 2006, "High", "Party steps; footwork", "Beginner", "Instrumental version"],
    ["Litefeet", "Aunt Jackie", "Jason Fox", 2007, "High", "Aunt Jackie; freestyle", "Beginner/Intermediate", "Instrumental version"],
    ["Litefeet", "5000", "Swag Kidz", null, "High", "Fast footwork", "Advanced", "Instrumental version"],
    ["Memphis Jookin", "Walk It Out", "Unk", 2006, "Medium", "Grooves; weight transfers", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "Green Onions", "Booker T. & the M.G.'s", 1962, "Low", "Bounce; rock", "Beginner", "Instrumental"],
    ["Hip-Hop Foundations", "Motownphilly", "Boyz II Men", 1991, "High", "Running Man; grooves", "Intermediate", "Screen recording"],
    ["Waacking", "I Feel Love", "Donna Summer", 1977, "High", "Arm patterns; musical accents; posing", "Intermediate", "Instrumental version"],
    ["Waacking", "Le Freak", "Chic", 1978, "High", "Grooves; arm patterns; poses", "Beginner/Intermediate", "Instrumental version"],
    ["Waacking", "Don't Leave Me This Way", "Thelma Houston", 1976, "High", "Phrasing; arm strikes; expressive poses", "Intermediate", "Instrumental version"],
    ["Waacking", "You Make Me Feel (Mighty Real)", "Sylvester", 1978, "High", "Fast arms; character; musicality", "Intermediate/Advanced", "Instrumental version"],
    ["Waacking", "Got to Be Real", "Cheryl Lynn", 1978, "High", "Grooves; posing; arm rotations", "Beginner/Intermediate", "Instrumental version"],
    ["Waacking", "September", "Earth, Wind & Fire", 1978, "Medium", "Disco groove; poses; footwork", "Beginner", "Instrumental version"],
    ["Waacking", "Boogie Oogie Oogie", "A Taste of Honey", 1978, "High", "Arm rotations; footwork; freestyle", "Intermediate", "Instrumental version"],
    ["Waacking", "He's the Greatest Dancer", "Sister Sledge", 1979, "High", "Poses; arm pathways; groove", "Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "It Takes Two", "Rob Base & DJ E-Z Rock", 1988, "High", "Running Man; party grooves", "Beginner/Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "Poison", "Bell Biv DeVoe", 1990, "High", "Running Man; Roger Rabbit; New Jack Swing", "Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "Jump", "Kris Kross", 1992, "Medium", "Bounce; party grooves", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "The Humpty Dance", "Digital Underground", 1990, "Medium", "Humpty Dance; groove", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "This Is How We Do It", "Montell Jordan", 1995, "Medium", "Party grooves; step touch", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "The Message", "Grandmaster Flash & The Furious Five", 1982, "Medium", "Bounce; rock; rhythm", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "Planet Rock", "Afrika Bambaataa & Soulsonic Force", 1982, "High", "Bounce; rock; freestyle", "Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "The Show", "Doug E. Fresh & the Get Fresh Crew", 1985, "Medium", "Bounce; rock; rhythmic accents", "Beginner", "Instrumental version"],
    ["Breaking", "It's Just Begun", "The Jimmy Castor Bunch", 1972, "High", "Toprock; footwork; freezes", "Intermediate", "Instrumental version"],
    ["Breaking", "Give It Up or Turnit a Loose", "James Brown", 1969, "High", "Toprock; freestyle; footwork", "Intermediate", "Instrumental version"],
    ["Popping", "Atomic Dog", "George Clinton", 1982, "Medium", "Hits; waves; grooves", "Beginner/Intermediate", "Instrumental version"],
    ["Popping", "Computer Love", "Zapp", 1985, "Low", "Waves; slow hits; isolations", "Beginner", "Instrumental version"],
    ["Locking", "Get Up Offa That Thing", "James Brown", 1976, "High", "Points; locks; funky grooves", "Intermediate", "Instrumental version"],
    ["Locking", "Chameleon", "Herbie Hancock", 1973, "Medium", "Locks; rhythmic accents", "Beginner", "Instrumental"],
    ["House", "Move Your Body", "Marshall Jefferson", 1986, "High", "Jacking; footwork", "Intermediate", "Instrumental version"],
    ["House", "Show Me Love", "Robin S", 1993, "High", "Footwork; jacking", "Intermediate", "Instrumental version"],
    ["Krump", "Get Back", "Ludacris", 2004, "High", "Stomps; jabs; arm swings", "Advanced", "Instrumental version"],
    ["Krump", "Tear Da Club Up '97", "Three 6 Mafia", 1997, "High", "Stomps; chest pops", "Advanced", "Instrumental version"],
    ["Litefeet", "Pop, Lock & Drop It", "Huey", 2006, "High", "Party groove; footwork; energetic combinations", "Intermediate", "Instrumental version"],
    ["Litefeet", "Lean Wit It, Rock Wit It", "Dem Franchize Boyz", 2006, "Medium", "Party steps; grooves", "Beginner", "Instrumental version"],
    ["Memphis Jookin", "Get Buck", "DJ Spanish Fly", null, "Medium", "Weight transfers; slides; footwork", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Stay Fly", "Three 6 Mafia", 2005, "Medium", "Glides; footwork; grooves", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Ridin' Spinners", "Three 6 Mafia", 2003, "Medium", "Glides; weight shifts", "Intermediate", "Instrumental version"],
    ["Breaking", "The Mexican", "Babe Ruth", 1972, "High", "Toprock; footwork", "Intermediate", "Instrumental version"],
    ["Breaking", "Funky Drummer", "James Brown", 1970, "High", "Toprock; musical accents", "Intermediate", "Instrumental version"],
    ["Breaking", "Think (About It)", "Lyn Collins", 1972, "High", "Footwork; freezes", "Intermediate", "Instrumental version"],
    ["Breaking", "Soul Pride", "James Brown", 1969, "High", "Footwork; power preparation", "Advanced", "Instrumental version"],
    ["Breaking", "Amen, Brother", "The Winstons", 1969, "High", "Toprock; fast footwork", "Intermediate/Advanced", "Instrumental version"],
    ["Breaking", "Express Yourself", "Charles Wright & the Watts 103rd Street Rhythm Band", 1970, "Medium", "Toprock; groove", "Beginner", "Instrumental version"],
    ["Breaking", "Give the People What They Want", "The O'Jays", 1975, "High", "Toprock; transitions", "Intermediate", "Instrumental version"],
    ["Breaking", "The Champ", "The Mohawks", 1968, "High", "Footwork; freezes", "Intermediate", "Instrumental version"],
    ["Breaking", "Listen to Me", "Baby Huey", 1971, "Medium", "Toprock; weight shifts", "Beginner", "Instrumental version"],
    ["Breaking", "The Grunt", "The J.B.'s", 1970, "High", "Toprock; rhythmic accents", "Intermediate", "Instrumental version"],
    ["Popping", "Dance Floor", "Zapp", 1982, "Medium", "Hits; arm waves", "Beginner", "Instrumental version"],
    ["Popping", "I Want to Be Your Man", "Roger", 1987, "Low", "Slow waves; isolations", "Beginner", "Instrumental version"],
    ["Popping", "Flash Light", "Parliament", 1977, "Medium", "Hits; robot; grooves", "Beginner/Intermediate", "Instrumental version"],
    ["Popping", "One Nation Under a Groove", "Funkadelic", 1978, "Medium", "Boogaloo rolls; hits", "Intermediate", "Instrumental version"],
    ["Popping", "Fantastic Voyage", "Lakeside", 1980, "Medium", "Waves; hits; groove", "Intermediate", "Instrumental version"],
    ["Popping", "Let's Groove", "Earth, Wind & Fire", 1981, "High", "Hits; footwork; isolations", "Intermediate", "Instrumental version"],
    ["Popping", "Jam On It", "Newcleus", 1984, "High", "Robotics; animation", "Intermediate/Advanced", "Instrumental version"],
    ["Popping", "Numbers", "Kraftwerk", 1981, "High", "Robot; ticking; dime stops", "Advanced", "Instrumental version"],
    ["Popping", "Around the World", "Daft Punk", 1997, "Medium", "Animation; repeats; hits", "Intermediate", "Instrumental version"],
    ["Popping", "Get Lucky", "Daft Punk feat. Pharrell Williams", 2013, "Medium", "Groove; waves; hits", "Beginner/Intermediate", "Instrumental version"],
    ["Popping", "Harder, Better, Faster, Stronger", "Daft Punk", 2001, "High", "Robot; hits; animation", "Intermediate", "Instrumental version"],
    ["Popping", "Technologic", "Daft Punk", 2005, "High", "Ticking; isolations; robot", "Advanced", "Instrumental version"],
    ["Locking", "Cold Sweat", "James Brown", 1967, "High", "Locks; points; wrist rolls", "Intermediate", "Instrumental version"],
    ["Locking", "I Got You (I Feel Good)", "James Brown", 1965, "High", "Points; funky groove", "Beginner", "Instrumental version"],
    ["Locking", "Papa's Got a Brand New Bag", "James Brown", 1965, "Medium", "Locks; points", "Beginner", "Instrumental version"],
    ["Locking", "Super Bad", "James Brown", 1970, "High", "Locks; funky accents", "Intermediate", "Instrumental version"],
    ["Locking", "Soul Power", "James Brown", 1971, "High", "Points; wrist rolls; freestyle", "Intermediate", "Instrumental version"],
    ["Locking", "Get Up (I Feel Like Being a) Sex Machine", "James Brown", 1970, "High", "Groove; locks; points", "Intermediate", "Instrumental version"],
    ["Locking", "Jungle Boogie", "Kool & the Gang", 1973, "Medium", "Funky groove; points", "Beginner/Intermediate", "Instrumental version"],
    ["Locking", "Hollywood Swinging", "Kool & the Gang", 1974, "Medium", "Locks; wrist rolls", "Beginner", "Instrumental version"],
    ["Locking", "Higher Ground", "Stevie Wonder", 1973, "High", "Locks; rhythmic accents", "Intermediate/Advanced", "Instrumental version"],
    ["Locking", "Superstition", "Stevie Wonder", 1972, "Medium", "Groove; points; stops", "Beginner", "Instrumental version"],
    ["House", "Your Love", "Frankie Knuckles & Jamie Principle", 1987, "High", "Jacking; footwork; lofting", "Intermediate", "Instrumental version"],
    ["House", "Promised Land", "Joe Smooth", 1987, "High", "Footwork; jacking", "Beginner/Intermediate", "Instrumental version"],
    ["House", "Good Life", "Inner City", 1988, "High", "Jacking; traveling footwork", "Intermediate", "Instrumental version"],
    ["House", "Big Fun", "Inner City", 1988, "High", "Footwork; shuffle", "Intermediate", "Instrumental version"],
    ["House", "Gypsy Woman (She's Homeless)", "Crystal Waters", 1991, "Medium", "Jacking; heel toe footwork", "Beginner", "Instrumental version"],
    ["House", "Finally", "CeCe Peniston", 1991, "High", "Jacking; grooves", "Beginner/Intermediate", "Instrumental version"],
    ["House", "Follow Me", "Aly-Us", 1992, "High", "Footwork; improvisation", "Intermediate", "Instrumental version"],
    ["House", "Deep Inside", "Hardrive", 1993, "High", "Fast footwork; jack", "Intermediate/Advanced", "Instrumental version"],
    ["House", "Music Sounds Better with You", "Stardust", 1998, "High", "Footwork; groove", "Intermediate", "Instrumental version"],
    ["House", "Lola's Theme", "The Shapeshifters", 2004, "High", "Jacking; lofting; footwork", "Intermediate", "Instrumental version"],
    ["House", "Where You Are", "John Summit & Hayla", 2023, "High", "Jacking; traveling footwork", "Intermediate", "Instrumental version"],
    ["House", "Losing It", "FISHER", 2018, "High", "Rhythmic footwork; jacking", "Advanced", "Instrumental version"],
    ["Krump", "Krump Anthem", "Tha J-SQUAD", 2006, "High", "Stomps; jabs; chest pops", "Intermediate", "Instrumental version"],
    ["Krump", "Buck Up", "Tha J-SQUAD", 2012, "High", "Arm swings; stomps; freestyle", "Advanced", "Instrumental version"],
    ["Krump", "Rock Out (Ugh Crazy)", "Tha J-SQUAD", 2011, "High", "Chest pops; jabs", "Intermediate/Advanced", "Instrumental version"],
    ["Krump", "Krump", "KPA Battle Squad", 2023, "High", "Stomps; arm swings; accents", "Intermediate", "Instrumental version"],
    ["Krump", "Knuck If You Buck", "Crime Mob", 2004, "High", "Jabs; stomps; controlled energy", "Advanced", "Instrumental version"],
    ["Krump", "Throw It Up", "Lil Jon & The East Side Boyz", 2002, "High", "Stomps; chest pops", "Intermediate", "Instrumental version"],
    ["Krump", "Snap Yo Fingers", "Lil Jon feat. E-40 & Sean P", 2006, "Medium", "Jabs; controlled arm combinations", "Beginner", "Instrumental version"],
    ["Krump", "What U Gon' Do", "Lil Jon & The East Side Boyz", 2004, "High", "Stomps; arm swings", "Advanced", "Instrumental version"],
    ["Krump", "B.O.B. (Bombs Over Baghdad)", "OutKast", 2000, "High", "Fast accents; freestyle", "Advanced", "Instrumental version"],
    ["Krump", "Break Ya Neck", "Busta Rhymes", 2001, "High", "Sharp jabs; chest pops", "Intermediate/Advanced", "Instrumental version"],
    ["Litefeet", "Willy Wrap", "HannBeats", null, "High", "Tone Wop; rhythmic footwork", "Intermediate", "Instrumental version"],
    ["Litefeet", "The Ender", "Kid the Wiz", null, "High", "Lock In; fast footwork", "Advanced", "Instrumental version"],
    ["Litefeet", "Come On", "D. Cole feat. Nino Man", null, "Medium", "Rev Up; grooves", "Beginner/Intermediate", "Instrumental version"],
    ["Litefeet", "Keep It Locked", "HannBeats", null, "High", "Lock In; transitions", "Intermediate", "Instrumental version"],
    ["Litefeet", "Do It for the Vine", "Lil Live & Kid the Wiz", null, "High", "Party grooves; freestyle", "Intermediate", "Instrumental version"],
    ["Litefeet", "Neva Gon Leave (Unstoppable Prelude)", "Paul Gee", null, "Medium", "Tone Wop; weight shifts", "Beginner", "Instrumental version"],
    ["Litefeet", "Litefeet Sound", "Kid the Wiz feat. Voicey", 2021, "High", "Footwork; Bad One; freestyle", "Intermediate", "Instrumental version"],
    ["Litefeet", "METEORITES", "Coma Beats feat. H Rockz", 2026, "High", "Footwork; musical accents", "Intermediate/Advanced", "Instrumental version"],
    ["Litefeet", "Look At Chu", "NewMemBoi", 2026, "Medium", "Tone Wop; party grooves", "Beginner", "Instrumental version"],
    ["Litefeet", "Whomp", "NewMemBoi", 2026, "High", "Lock In; fast transitions", "Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "Rapper's Delight", "The Sugarhill Gang", 1979, "Medium", "Bounce; rock; groove", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "The Breaks", "Kurtis Blow", 1980, "Medium", "Bounce; rock; party groove", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "Jam-Master Jay", "Run-D.M.C.", 1984, "Medium", "Rock; rhythmic accents", "Beginner/Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "It's Like That", "Run-D.M.C.", 1983, "High", "Bounce; rock; freestyle", "Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "Rock the Bells", "LL Cool J", 1985, "High", "Bounce; accents; footwork", "Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "I Know You Got Soul", "Eric B. & Rakim", 1987, "Medium", "Bounce; rock; freestyle", "Beginner/Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "Paid in Full", "Eric B. & Rakim", 1987, "Medium", "Bounce; groove; musicality", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "The Symphony", "Marley Marl feat. Masta Ace, Craig G, Kool G Rap & Big Daddy Kane", 1988, "Medium", "Groove; rhythm", "Intermediate", "Instrumental version"],
    ["Hip-Hop Foundations", "Just a Friend", "Biz Markie", 1989, "Medium", "Bounce; rock", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "Check the Rhime", "A Tribe Called Quest", 1991, "Medium", "Bounce; rock; flow", "Beginner", "Instrumental version"],
    ["Hip-Hop Foundations", "Award Tour", "A Tribe Called Quest", 1993, "Medium", "Bounce; rock; rhythmic phrasing", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "U Can't Touch This", "MC Hammer", 1990, "High", "Running Man; Hammer dance", "Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "Ice Ice Baby", "Vanilla Ice", 1990, "Medium", "Running Man; grooves", "Beginner/Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "Every Little Step", "Bobby Brown", 1988, "High", "Roger Rabbit; New Jack Swing", "Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "My Prerogative", "Bobby Brown", 1988, "High", "Party grooves; Running Man", "Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "Gonna Make You Sweat (Everybody Dance Now)", "C+C Music Factory", 1990, "High", "Party grooves; footwork", "Intermediate", "Instrumental version"],
    ["Hip-Hop Social Dances", "Jump Around", "House of Pain", 1992, "High", "Bounce; party steps", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "Tootsee Roll", "69 Boyz", 1994, "High", "Tootsee Roll; party steps", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "Da Dip", "Freak Nasty", 1996, "Medium", "Party groove; dip", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "Gettin' Jiggy Wit It", "Will Smith", 1997, "Medium", "Party grooves; bounce", "Beginner", "Instrumental version"],
    ["Hip-Hop Social Dances", "Crank That (Soulja Boy)", "Soulja Boy Tell'em", 2007, "Medium", "Crank That; social dance", "Beginner", "Instrumental version"],
    ["Commercial Hip-Hop", "Miss You Much", "Janet Jackson", 1989, "High", "Precision; formations", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Alright", "Janet Jackson", 1989, "High", "New Jack Swing; footwork", "Intermediate/Advanced", "Instrumental version"],
    ["Commercial Hip-Hop", "Remember the Time", "Michael Jackson", 1991, "High", "Groove; formations; isolations", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Scream", "Michael Jackson & Janet Jackson", 1995, "High", "Sharp accents; choreography", "Advanced", "Instrumental version"],
    ["Commercial Hip-Hop", "Work It", "Missy Elliott", 2002, "Medium", "Groove; isolations; coordination", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Get Ur Freak On", "Missy Elliott", 2001, "High", "Footwork; accents; texture", "Intermediate/Advanced", "Instrumental version"],
    ["Commercial Hip-Hop", "Yeah!", "Usher feat. Lil Jon & Ludacris", 2004, "High", "Groove; formations; party steps", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Dance Again", "Jennifer Lopez feat. Pitbull", 2012, "High", "Performance; footwork", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Uptown Funk", "Mark Ronson feat. Bruno Mars", 2014, "High", "Grooves; locks; formations", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "24K Magic", "Bruno Mars", 2016, "High", "New Jack Swing; formations", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "About Damn Time", "Lizzo", 2022, "Medium", "Disco grooves; choreography", "Beginner/Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Get Right", "Jennifer Lopez", 2005, "High", "Isolations; precision", "Intermediate", "Instrumental version"],
    ["Commercial Hip-Hop", "Houdini", "Dua Lipa", 2023, "High", "Groove; formations", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Gangsta Walk", "DJ Spanish Fly", null, "Medium", "Weight transfers; glides", "Beginner", "Instrumental version"],
    ["Memphis Jookin", "2 Thick", "DJ Zirk", null, "Medium", "Glides; footwork", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Comin' Out Hard", "8Ball & MJG", 1993, "Medium", "Traveling glides; slow control", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Nobody Needs Nobody", "Playa Fly", null, "Medium", "Weight shifts; foot articulation", "Beginner/Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Chickenhead", "Project Pat", 2001, "Medium", "Groove; weight transfers", "Beginner", "Instrumental version"],
    ["Memphis Jookin", "Buckin' & Jookin", "Al Kapone", null, "High", "Jookin grooves; footwork", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Late Nite Tip", "Three 6 Mafia", 1997, "Low", "Slow glides; weight shifts", "Beginner", "Instrumental version"],
    ["Memphis Jookin", "Don't Save Her", "Project Pat feat. Crunchy Black", 2001, "Medium", "Glides; controlled footwork", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Where Dem Dollas At", "Gangsta Boo", 1998, "High", "Footwork; musical accents", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Sippin' on Some Syrup", "Three 6 Mafia feat. UGK & Project Pat", 2000, "Medium", "Slow glides; grooves", "Intermediate", "Instrumental version"],
    ["Memphis Jookin", "Poppin' My Collar", "Three 6 Mafia", 2005, "Medium", "Glides; weight transfers", "Beginner/Intermediate", "Instrumental version"],
    ["Open Style", "Teardrop", "Massive Attack", 1998, "Low", "Body waves; texture", "Beginner/Intermediate", "Instrumental version"],
    ["Open Style", "Porcelain", "Moby", 1999, "Low", "Flow; level changes", "Beginner", "Instrumental version"],
    ["Open Style", "Days to Come", "Bonobo", 2006, "Medium", "Musicality; texture", "Intermediate", "Instrumental version"],
    ["Open Style", "Intro", "The xx", 2009, "Low", "Isolations; transitions", "Beginner", "Instrumental version"],
    ["Open Style", "Midnight City", "M83", 2011, "High", "Grooves; traveling patterns", "Intermediate", "Instrumental version"],
    ["Open Style", "A Moment Apart", "ODESZA", 2017, "Medium", "Musicality; dynamic changes", "Intermediate", "Instrumental version"],
    ["Open Style", "Late Night", "ODESZA", 2017, "High", "Texture; energetic footwork", "Intermediate", "Instrumental version"],
    ["Open Style", "Can't Do Without You", "Caribou", 2014, "Medium", "Repetition; groove", "Beginner/Intermediate", "Instrumental version"],
    ["Open Style", "Tadow", "Masego & FKJ", 2017, "Low", "Body waves; groove", "Beginner", "Instrumental version"],
    ["Open Style", "Lone Digger", "Caravan Palace", 2015, "High", "Footwork; contrast", "Intermediate/Advanced", "Instrumental version"],
    ["Open Style", "Experience", "Ludovico Einaudi", 2013, "Medium", "Flow; expressive transitions", "Intermediate", "Instrumental version"],
    ["Open Style", "A Walk", "Tycho", 2011, "Medium", "Flow; texture; improvisation", "Beginner/Intermediate", "Instrumental version"],
    ["Open Style", "Innerbloom", "RÜFÜS DU SOL", 2015, "Medium", "Flow; dynamic transitions", "Intermediate", "Instrumental version"],
    ["Open Style", "Glue", "Bicep", 2017, "Medium", "Footwork; texture", "Intermediate", "Instrumental version"],
    ["Waacking", "Love Is the Message", "MFSB", 1973, "Medium", "Poses; arm pathways", "Beginner", "Instrumental version"],
    ["Waacking", "Disco Inferno", "The Trammps", 1976, "High", "Arm rotations; grooves", "Intermediate", "Instrumental version"],
    ["Waacking", "I Will Survive", "Gloria Gaynor", 1978, "High", "Expressive poses; freestyle", "Intermediate", "Instrumental version"],
    ["Waacking", "Bad Girls", "Donna Summer", 1979, "High", "Arm strikes; character", "Intermediate", "Instrumental version"],
    ["Waacking", "Everybody Dance", "Chic", 1977, "High", "Arm patterns; footwork", "Intermediate/Advanced", "Instrumental version"],
    ["Waacking", "We Are Family", "Sister Sledge", 1979, "High", "Grooves; poses", "Beginner", "Instrumental version"],
    ["Waacking", "Never Can Say Goodbye", "Gloria Gaynor", 1974, "High", "Arm patterns; musical phrasing", "Intermediate", "Instrumental version"],
    ["Waacking", "Don't Start Now", "Dua Lipa", 2019, "High", "Arm patterns; poses; disco groove", "Intermediate", "Instrumental version"],
    ["Waacking", "Levitating", "Dua Lipa", 2020, "High", "Arm pathways; groove", "Beginner/Intermediate", "Instrumental version"],
    ["Waacking", "Magic", "Kylie Minogue", 2020, "Medium", "Posing; expressive arms", "Beginner", "Instrumental version"],
    ["Waacking", "Free Yourself", "Jessie Ware", 2022, "High", "Dramatic posing; freestyle", "Intermediate", "Instrumental version"],
    ["Waacking", "You Should Be Dancing", "Bee Gees", 1976, "High", "Fast arms; disco grooves", "Advanced", "Instrumental version"]
  ];
  const genreCatalogs = {
  "Ballet": [
    [
      "Barre & warm-up",
      "Prelude in C Major, BWV 846",
      "J. S. Bach",
      null,
      "Low",
      "Warm-up; plié; port de bras",
      "Beginner",
      "Instrumental"
    ],
    [
      "Barre & warm-up",
      "Gymnopédie No. 1",
      "Erik Satie",
      null,
      "Low",
      "Plié; slow tendu; articulation",
      "Beginner",
      "Instrumental"
    ],
    [
      "Center & adagio",
      "Clair de lune",
      "Claude Debussy",
      null,
      "Low",
      "Technique; adagio; balance; port de bras",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Center & adagio",
      "The Swan",
      "Camille Saint-Saëns",
      null,
      "Low",
      "Technique; adagio; sustained extensions",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Waltz & traveling",
      "Waltz of the Flowers",
      "Pyotr Ilyich Tchaikovsky",
      null,
      "Medium",
      "Across the floor; waltz steps; traveling turns",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Waltz & traveling",
      "Sleeping Beauty Waltz",
      "Pyotr Ilyich Tchaikovsky",
      null,
      "Medium",
      "Across the floor; waltz; choreography",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Allegro & variations",
      "Dance of the Sugar Plum Fairy",
      "Pyotr Ilyich Tchaikovsky",
      null,
      "Medium",
      "Technique; petit allegro; choreography",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Allegro & variations",
      "Dance of the Hours",
      "Amilcare Ponchielli",
      null,
      "High",
      "Allegro; jumps; choreography",
      "Advanced",
      "Instrumental"
    ]
  ],
  "Jazz": [
    [
      "Broadway jazz",
      "Sing, Sing, Sing",
      "Benny Goodman",
      null,
      "High",
      "Across the floor; kicks; jazz walks; choreography",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Broadway jazz",
      "Take the A Train",
      "Duke Ellington",
      null,
      "Medium",
      "Choreography; jazz walks; turns",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Classical jazz",
      "Take Five",
      "The Dave Brubeck Quartet",
      1959,
      "Medium",
      "Technique; isolations; musicality",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Classical jazz",
      "Blue Rondo à la Turk",
      "The Dave Brubeck Quartet",
      1959,
      "High",
      "Technique; rhythmic isolations; accents",
      "Advanced",
      "Instrumental"
    ],
    [
      "Funk jazz",
      "Cissy Strut",
      "The Meters",
      1969,
      "Medium",
      "Warm-up; isolations; grooves",
      "Beginner",
      "Instrumental"
    ],
    [
      "Funk jazz",
      "Pick Up the Pieces",
      "Average White Band",
      1974,
      "High",
      "Across the floor; jazz squares; choreography",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Commercial jazz",
      "September",
      "Earth, Wind & Fire",
      1978,
      "High",
      "Choreography; turns; performance",
      "Beginner/Intermediate",
      "Instrumental version"
    ],
    [
      "Commercial jazz",
      "Rather Be",
      "Clean Bandit",
      2014,
      "High",
      "Across the floor; traveling combinations",
      "Intermediate",
      "Instrumental version"
    ]
  ],
  "Lyrical": [
    [
      "Expressive piano",
      "River Flows in You",
      "Yiruma",
      2001,
      "Low",
      "Warm-up; extensions; lyrical walks",
      "Beginner",
      "Instrumental"
    ],
    [
      "Expressive piano",
      "Una Mattina",
      "Ludovico Einaudi",
      2004,
      "Low",
      "Technique; sustained movement; balance",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Emotional ballads",
      "A Thousand Years",
      "Christina Perri",
      2011,
      "Low",
      "Choreography; expression; turns",
      "Beginner/Intermediate",
      "Instrumental version"
    ],
    [
      "Emotional ballads",
      "Make You Feel My Love",
      "Adele",
      2008,
      "Low",
      "Choreography; emotional phrasing; gestures",
      "Intermediate",
      "Instrumental version"
    ],
    [
      "Acoustic & gentle",
      "Bloom",
      "The Paper Kites",
      null,
      "Low",
      "Choreography; flow; traveling steps",
      "Beginner",
      "Instrumental version"
    ],
    [
      "Acoustic & gentle",
      "Better Together",
      "Jack Johnson",
      2005,
      "Medium",
      "Warm-up; lyrical phrasing",
      "Beginner",
      "Instrumental version"
    ],
    [
      "Cinematic lyrical",
      "Comptine d'un autre été: L'après-midi",
      "Yann Tiersen",
      2001,
      "Low",
      "Technique; expressive transitions; adagio",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Cinematic lyrical",
      "Experience",
      "Ludovico Einaudi",
      2013,
      "High",
      "Across the floor; leaps; choreography",
      "Advanced",
      "Instrumental"
    ]
  ],
  "Modern": [
    [
      "Percussion & rhythm",
      "Clapping Music",
      "Steve Reich",
      null,
      "Medium",
      "Technique; rhythmic patterns; improvisation",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Percussion & rhythm",
      "Drumming",
      "Steve Reich",
      null,
      "High",
      "Technique; accents; weight shifts",
      "Advanced",
      "Instrumental"
    ],
    [
      "Minimalism",
      "Opening (Glassworks)",
      "Philip Glass",
      1982,
      "Low",
      "Warm-up; contraction and release; floorwork",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Minimalism",
      "Music for 18 Musicians",
      "Steve Reich",
      null,
      "Medium",
      "Across the floor; repetition; patterns",
      "Advanced",
      "Instrumental"
    ],
    [
      "Experimental",
      "Spiegel im Spiegel",
      "Arvo Pärt",
      null,
      "Low",
      "Technique; breath; suspension",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Experimental",
      "In a Landscape",
      "John Cage",
      null,
      "Low",
      "Warm-up; balance; floorwork",
      "Beginner",
      "Instrumental"
    ],
    [
      "World & orchestral",
      "Boléro",
      "Maurice Ravel",
      null,
      "Medium",
      "Choreography; repetition; dynamics",
      "Intermediate",
      "Instrumental"
    ],
    [
      "World & orchestral",
      "Danzón No. 2",
      "Arturo Márquez",
      null,
      "High",
      "Across the floor; weight shifts; choreography",
      "Advanced",
      "Instrumental"
    ]
  ],
  "Contemporary": [
    [
      "Cinematic instrumental",
      "On the Nature of Daylight",
      "Max Richter",
      2004,
      "Low",
      "Choreography; floorwork; sustained movement",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Cinematic instrumental",
      "Arrival of the Birds",
      "The Cinematic Orchestra",
      null,
      "Medium",
      "Choreography; partnering; traveling",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Atmospheric & ambient",
      "Weightless",
      "Marconi Union",
      null,
      "Low",
      "Warm-up; breath; improvisation",
      "Beginner",
      "Instrumental"
    ],
    [
      "Atmospheric & ambient",
      "An Ending (Ascent)",
      "Brian Eno",
      1983,
      "Low",
      "Technique; transitions; release",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Alternative & electronic",
      "A Walk",
      "Tycho",
      2011,
      "Medium",
      "Across the floor; traveling; flow",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Alternative & electronic",
      "Intro",
      "The xx",
      2009,
      "Medium",
      "Technique; isolations; floorwork",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Dynamic & experimental",
      "Says",
      "Nils Frahm",
      2013,
      "High",
      "Choreography; accumulation; dynamics",
      "Advanced",
      "Instrumental"
    ],
    [
      "Dynamic & experimental",
      "Experience",
      "Ludovico Einaudi",
      2013,
      "High",
      "Across the floor; leaps; level changes",
      "Intermediate/Advanced",
      "Instrumental"
    ]
  ],
  "Tap": [
    [
      "Swing & big band",
      "In the Mood",
      "Glenn Miller",
      null,
      "High",
      "Across the floor; shuffles; time steps",
      "Intermediate",
      "Instrumental"
    ],
    [
      "Swing & big band",
      "One O'Clock Jump",
      "Count Basie",
      null,
      "Medium",
      "Technique; swing rhythm; shuffles",
      "Beginner/Intermediate",
      "Instrumental"
    ],
    [
      "Jazz standards",
      "C Jam Blues",
      "Duke Ellington",
      null,
      "Medium",
      "Warm-up; basic steps; improvisation",
      "Beginner",
      "Instrumental"
    ],
    [
      "Jazz standards",
      "Take Five",
      "The Dave Brubeck Quartet",
      1959,
      "Medium",
      "Technique; syncopation; odd meter",
      "Advanced",
      "Instrumental"
    ],
    [
      "Rhythmic instrumentals",
      "The Entertainer",
      "Scott Joplin",
      null,
      "Medium",
      "Technique; flaps; heel drops",
      "Beginner",
      "Instrumental"
    ],
    [
      "Rhythmic instrumentals",
      "Maple Leaf Rag",
      "Scott Joplin",
      null,
      "High",
      "Across the floor; riffs; pullbacks",
      "Intermediate/Advanced",
      "Instrumental"
    ],
    [
      "Broadway tap",
      "I Got Rhythm",
      "George Gershwin",
      null,
      "High",
      "Choreography; time steps; performance",
      "Intermediate",
      "Instrumental version"
    ],
    [
      "Broadway tap",
      "42nd Street",
      "Harry Warren",
      null,
      "High",
      "Choreography; theatrical tap; combinations",
      "Advanced",
      "Instrumental version"
    ]
  ]
};
  const genre = window.TEACH_GENRE || "Ballet";
  const songs = genre === "Hip-Hop" ? hipHopSongs : (genreCatalogs[genre] || []);
  // Preserve existing hip-hop favorites; other genres have independent storage.
  const favoritesKey = genre === "Hip-Hop" ? "teach623-music-favorites-v1" : "teach623-music-favorites-v2-" + genre;
  const fieldset = document.createElement("section");
  fieldset.className = "music-filters";
  addText(fieldset,"h2",genre+" Smart Recommendations");
  const controls = {};
  function select(id,label,options) {
    const box=document.createElement("div");
    const l=addText(box,"label",label);
    const s=document.createElement("select");s.id="music-"+id;l.htmlFor=s.id;
    options.forEach(v=>s.add(new Option(v,v)));
    l.append(s);fieldset.append(box);controls[id]=s;return s;
  }
  const styles=[...new Set(songs.map(s=>s[0]))].sort();
  select("style","Music category",["Any",...styles]);
  select("energy","Energy",["Any","Low","Medium","High"]);
  select("level","Skill level",["Any","Beginner","Beginner/Intermediate","Intermediate","Intermediate/Advanced","Advanced"]);
  select("occasion","Season / occasion",["Any","New Year","Valentine’s Day","Black History Month","Spring","Summer","Back to school","Halloween","Thanksgiving","Christmas","Competition","Recital"]);
  select("age","Age group",["Any","Preschool","Kids","Preteens","Teens","Adults"]);
  if(genre !== "Hip-Hop") select("purpose","Class use",["Any","Warm-up","Technique","Across the floor","Choreography"]);
  const movementLabel=addText(fieldset,"label","Movement (optional)");
  const movement=document.createElement("input");movement.type="text";movement.placeholder=({Ballet:"e.g. plié",Jazz:"e.g. jazz walks",Lyrical:"e.g. extensions",Modern:"e.g. contraction",Contemporary:"e.g. floorwork",Tap:"e.g. shuffles","Hip-Hop":"e.g. Running Man"})[genre]||"e.g. technique";movementLabel.append(movement);
  const cleanLabel=document.createElement("label");
  cleanLabel.className="music-clean";
  const clean=document.createElement("input");clean.type="checkbox";clean.checked=true;
  cleanLabel.append(clean,document.createTextNode(" Instrumental / clean-version candidates only"));fieldset.append(cleanLabel);
  addText(fieldset,"small","Versions are search suggestions, not verified clean recordings. Preview each exact track before class.");
  form.append(fieldset);

  let favorites=[];
  try {const saved=JSON.parse(localStorage.getItem(favoritesKey)||"[]");if(Array.isArray(saved))favorites=saved.filter(i=>Number.isInteger(i)&&songs[i]);}catch{}
  const saved=document.createElement("details");
  addText(saved,"summary","Saved favorites");
  const favList=document.createElement("div");saved.append(favList);content.after(saved);
  const normalize=s=>String(s??"").toLowerCase().replace(/[^a-z0-9]+/g,"");
  const contains=(hay,needle)=>!needle||normalize(hay).includes(normalize(needle));
  const anchor=(parent,label,url)=>{const a=addText(parent,"a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;};
  function links(parent,s) {
    const term=encodeURIComponent([s[1],s[2],s[7]==="Screen recording"?"":s[7]].filter(Boolean).join(" "));
    const row=document.createElement("div");row.className="music-links";
    anchor(row,"YouTube","https://www.youtube.com/results?search_query="+term);
    anchor(row,"Spotify","https://open.spotify.com/search/"+term);
    anchor(row,"Apple Music","https://music.apple.com/us/search?term="+term);
    parent.append(row);
  }
  function toggle(i) {
    favorites=favorites.includes(i)?favorites.filter(x=>x!==i):[...favorites,i];
    try{localStorage.setItem(favoritesKey,JSON.stringify(favorites));}catch{addText(favList,"small","Device storage unavailable.");}
    drawFavorites();
    for(const b of content.querySelectorAll("[data-song-favorite]")){const active=favorites.includes(Number(b.dataset.songFavorite));b.textContent=active?"Remove favorite":"Save favorite";b.setAttribute("aria-pressed",String(active));}
  }
  function card(parent,s,i,compact=false) {
    const a=document.createElement("article");a.className="music-rec-card";
    addText(a,"h3",s[1]);addText(a,"p",s[2]+" · "+(s[3]||"Recording year varies")+" · "+s[4]+" energy");
    if(!compact) {addText(a,"p","Movement match: "+s[5]);addText(a,"p","Suggested level: "+s[6]);}
    addText(a,"small",s[7]==="Screen recording"?"Screen exact recording before class.":"Search for: "+s[7]+" · availability and lyrics not verified");
    links(a,s);
    const b=addText(a,"button",favorites.includes(i)?"Remove favorite":"Save favorite");b.type="button";b.className="music-save";b.dataset.songFavorite=i;b.setAttribute("aria-pressed",String(favorites.includes(i)));b.onclick=()=>toggle(i);parent.append(a);
  }
  function drawFavorites(){favList.replaceChildren();if(!favorites.length)addText(favList,"p","No favorites saved.");for(const i of favorites)card(favList,songs[i],i,true);}
  function value(id){return !controls[id]||controls[id].value==="Any"?"":controls[id].value;}
  function criteria(){return {style:value("style"),energy:value("energy"),level:value("level"),occasion:value("occasion"),age:value("age"),purpose:value("purpose"),movement:movement.value.trim(),clean:clean.checked};}
  function render(){
    const c=criteria(),q=query.value.trim(),d=era.value;
    const root=document.createElement("section");root.setAttribute("aria-label","Smart music recommendations");
    addText(root,"h2",c.style?genre+" · "+c.style+" Recommendations":genre+" Recommendations");
    let results=songs.map((s,i)=>({s,i})).filter(({s})=>
      (!q||q.trim().split(/\s+/).every(t=>contains(s.slice(0,7).join(" "),t)))&&
      contains(s[5],c.movement)&&contains(s[5],c.purpose)&&(!c.style||s[0]===c.style)&&(!d||s[3]&&Math.floor(s[3]/10)*10===Number(d))&&
      (!c.energy||s[4]===c.energy)&&(!c.level||s[6]===c.level)&&(!c.clean||s[7]!=="Screen recording"));
    addText(root,"p",results.length+" curated match"+(results.length===1?"":"es"));
    if(c.occasion||c.age)addText(root,"small","Season and age selections are used for external searches only. Curated tracks have not been screened for age or occasion.");
    if(!results.length)addText(root,"p","No curated matches. Try fewer filters or explore the music searches below.");
    for(const style of styles){
      const group=results.filter(({s})=>s[0]===style);if(!group.length)continue;
      if(c.style){for(const {s,i} of group)card(root,s,i);continue;}
      const details=document.createElement("details");details.className="music-style-group";details.open=genre !== "Hip-Hop" || !!(q||d||c.movement||c.energy||c.level||c.purpose);
      addText(details,"summary",style+" ("+group.length+")");
      for(const {s,i} of group)card(details,s,i);root.append(details);
    }
    content.append(root);
  }
  drawFavorites();
  return {render,criteria,controls,movement,clean};
};


