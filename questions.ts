export interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  fact: string;
  category: string;
}

export const questionBank: Question[] = [
  // Veterans Day History (30 questions)
  {
    question: "When is Veterans Day observed in the United States?",
    options: ["November 11th", "July 4th", "May 30th", "December 7th"],
    correctAnswer: 0,
    fact: "Veterans Day is observed on November 11th to commemorate the armistice signed ending World War I, which took effect at the 11th hour of the 11th day of the 11th month of 1918.",
    category: "Veterans Day"
  },
  {
    question: "What was Veterans Day originally called?",
    options: ["Memorial Day", "Armistice Day", "Remembrance Day", "Victory Day"],
    correctAnswer: 1,
    fact: "Veterans Day was originally called Armistice Day, established to honor the end of World War I. It was renamed Veterans Day in 1954 to honor all American veterans.",
    category: "Veterans Day"
  },
  {
    question: "Which president signed the legislation to change Armistice Day to Veterans Day?",
    options: ["Harry S. Truman", "Franklin D. Roosevelt", "Dwight D. Eisenhower", "John F. Kennedy"],
    correctAnswer: 2,
    fact: "President Dwight D. Eisenhower signed the legislation on June 1, 1954, officially changing the holiday to Veterans Day.",
    category: "Veterans Day"
  },
  {
    question: "Veterans Day honors which group of people?",
    options: ["Only those who died in service", "All who served in the U.S. military", "Only active duty military", "Only retired military"],
    correctAnswer: 1,
    fact: "Veterans Day honors ALL American veterans – both living and deceased – who served honorably in the military during wartime or peacetime.",
    category: "Veterans Day"
  },
  {
    question: "What is the difference between Veterans Day and Memorial Day?",
    options: ["There is no difference", "Veterans Day honors all veterans; Memorial Day honors those who died in service", "Memorial Day is only for Navy personnel", "Veterans Day is only for Army personnel"],
    correctAnswer: 1,
    fact: "Memorial Day specifically honors those who died while serving in the U.S. military, while Veterans Day celebrates the service of all U.S. military veterans.",
    category: "Veterans Day"
  },
  {
    question: "At what time is the national moment of silence on Veterans Day?",
    options: ["12:00 PM", "11:00 AM", "2:20 PM", "3:00 PM"],
    correctAnswer: 2,
    fact: "The national moment of silence is observed at 2:20 PM EST on Veterans Day, though many ceremonies also include a moment of silence at 11:00 AM.",
    category: "Veterans Day"
  },
  {
    question: "What flower is traditionally associated with honoring veterans?",
    options: ["Rose", "Lily", "Poppy", "Carnation"],
    correctAnswer: 2,
    fact: "The red poppy became a symbol of remembrance for fallen soldiers after WWI, inspired by the poem 'In Flanders Fields' by John McCrae.",
    category: "Veterans Day"
  },
  {
    question: "Approximately how many veterans live in the United States?",
    options: ["5 million", "19 million", "35 million", "50 million"],
    correctAnswer: 1,
    fact: "There are approximately 19 million veterans living in the United States, representing about 7% of the adult population.",
    category: "Veterans Day"
  },
  {
    question: "In what year was the first Armistice Day celebrated?",
    options: ["1918", "1919", "1920", "1921"],
    correctAnswer: 1,
    fact: "The first Armistice Day was celebrated on November 11, 1919, one year after the end of World War I.",
    category: "Veterans Day"
  },
  {
    question: "Which war ended on the date now celebrated as Veterans Day?",
    options: ["World War II", "World War I", "Korean War", "Vietnam War"],
    correctAnswer: 1,
    fact: "World War I ended with the armistice on November 11, 1918, at 11:00 AM, which is why we celebrate Veterans Day on this date.",
    category: "Veterans Day"
  },
  {
    question: "What is the official Veterans Day ceremony location?",
    options: ["Lincoln Memorial", "Arlington National Cemetery", "The White House", "National Mall"],
    correctAnswer: 1,
    fact: "The official Veterans Day ceremony is held at Arlington National Cemetery, where a wreath is laid at the Tomb of the Unknown Soldier.",
    category: "Veterans Day"
  },
  {
    question: "Is Veterans Day a federal holiday?",
    options: ["Yes", "No", "Only in some states", "Only for federal employees"],
    correctAnswer: 0,
    fact: "Veterans Day is an official federal holiday in the United States, meaning federal offices, including the post office, are closed.",
    category: "Veterans Day"
  },
  {
    question: "Who wrote the poem 'In Flanders Fields' that inspired the poppy symbol?",
    options: ["Wilfred Owen", "Rupert Brooke", "John McCrae", "Siegfried Sassoon"],
    correctAnswer: 2,
    fact: "Lieutenant Colonel John McCrae, a Canadian physician, wrote 'In Flanders Fields' in 1915 after witnessing the death of his friend in WWI.",
    category: "Veterans Day"
  },
  {
    question: "Between 1971 and 1977, Veterans Day was moved to which Monday?",
    options: ["Second Monday in November", "Fourth Monday in October", "First Monday in November", "Third Monday in October"],
    correctAnswer: 1,
    fact: "From 1971 to 1977, Veterans Day was moved to the fourth Monday in October under the Uniform Monday Holiday Act, but was moved back to November 11 in 1978.",
    category: "Veterans Day"
  },
  {
    question: "How do you spell Veterans Day?",
    options: ["Veteran's Day (apostrophe before s)", "Veterans Day (no apostrophe)", "Veterans' Day (apostrophe after s)", "All are correct"],
    correctAnswer: 1,
    fact: "The official spelling is 'Veterans Day' with no apostrophe, as it honors all veterans, not just one.",
    category: "Veterans Day"
  },
  {
    question: "What color are the poppies worn on Veterans Day?",
    options: ["White", "Red", "Purple", "Blue"],
    correctAnswer: 1,
    fact: "Red poppies are worn on Veterans Day and Remembrance Day to honor fallen soldiers, inspired by the red poppies that grew in Flanders Fields.",
    category: "Veterans Day"
  },
  {
    question: "What time did World War I officially end on November 11, 1918?",
    options: ["11:00 AM", "12:00 PM", "9:00 AM", "3:00 PM"],
    correctAnswer: 0,
    fact: "The armistice ending World War I took effect at the 11th hour of the 11th day of the 11th month in 1918.",
    category: "Veterans Day"
  },
  {
    question: "Which country also celebrates Remembrance Day on November 11?",
    options: ["France", "Canada", "Germany", "Japan"],
    correctAnswer: 1,
    fact: "Canada, along with other Commonwealth countries, observes Remembrance Day on November 11 to honor those who served.",
    category: "Veterans Day"
  },
  {
    question: "What is the purpose of the two-minute silence on Veterans Day?",
    options: ["To pray", "To remember and honor veterans", "To sing the national anthem", "To read poetry"],
    correctAnswer: 1,
    fact: "The moment of silence allows Americans to pause and remember the sacrifices made by veterans and those who gave their lives in service.",
    category: "Veterans Day"
  },
  {
    question: "When did Armistice Day officially become Veterans Day?",
    options: ["1945", "1954", "1962", "1971"],
    correctAnswer: 1,
    fact: "Congress officially changed Armistice Day to Veterans Day in 1954 to honor all American veterans, not just those from WWI.",
    category: "Veterans Day"
  },
  {
    question: "What do many businesses offer to veterans on Veterans Day?",
    options: ["Free meals", "Discounts", "Special recognition", "All of the above"],
    correctAnswer: 3,
    fact: "Many restaurants, retailers, and businesses offer free meals, discounts, and special recognition to veterans on Veterans Day as a thank you for their service.",
    category: "Veterans Day"
  },
  {
    question: "What is the Tomb of the Unknown Soldier?",
    options: ["A memorial for unidentified soldiers", "A museum", "A battlefield", "A training facility"],
    correctAnswer: 0,
    fact: "The Tomb of the Unknown Soldier at Arlington National Cemetery honors unidentified American service members and is guarded 24/7 by the U.S. Army.",
    category: "Veterans Day"
  },
  {
    question: "How many branches of the U.S. military are there?",
    options: ["4", "5", "6", "7"],
    correctAnswer: 2,
    fact: "The six branches are: Army, Navy, Air Force, Marine Corps, Coast Guard, and Space Force (established in 2019).",
    category: "Veterans Day"
  },
  {
    question: "What does the bugle call 'Taps' signify?",
    options: ["Wake up", "Meal time", "Lights out/Farewell", "Assembly"],
    correctAnswer: 2,
    fact: "'Taps' is played at military funerals and memorial services to honor those who have served and is a final farewell.",
    category: "Veterans Day"
  },
  {
    question: "What is the oldest veterans organization in the U.S.?",
    options: ["Veterans of Foreign Wars (VFW)", "American Legion", "Disabled American Veterans (DAV)", "Military Order of the Purple Heart"],
    correctAnswer: 0,
    fact: "The Veterans of Foreign Wars (VFW) was founded in 1899 and is one of the oldest and largest veterans organizations in America.",
    category: "Veterans Day"
  },
  {
    question: "What does the 21-gun salute represent?",
    options: ["21 battles won", "The highest honor", "21 fallen soldiers", "21 years of service"],
    correctAnswer: 1,
    fact: "The 21-gun salute is the highest honor rendered and is reserved for national holidays, presidents, and foreign dignitaries.",
    category: "Veterans Day"
  },
  {
    question: "When was the GI Bill first enacted?",
    options: ["1918", "1944", "1954", "1973"],
    correctAnswer: 1,
    fact: "The GI Bill was signed into law in 1944 to provide education and other benefits to returning WWII veterans, transforming American society.",
    category: "Veterans Day"
  },
  {
    question: "What do the stripes on the American flag represent?",
    options: ["13 original colonies", "50 states", "Years of independence", "Military branches"],
    correctAnswer: 0,
    fact: "The 13 stripes on the American flag represent the 13 original colonies that declared independence from Britain.",
    category: "Veterans Day"
  },
  {
    question: "What is the proper way to display the American flag?",
    options: ["Stars on the right", "Stars on the upper left", "Stripes vertical", "Any way is fine"],
    correctAnswer: 1,
    fact: "When displayed on a wall, the American flag should have the union (stars) at the top left, whether hung horizontally or vertically.",
    category: "Veterans Day"
  },
  {
    question: "What percentage of Americans have served in the military?",
    options: ["About 3%", "About 7%", "About 15%", "About 25%"],
    correctAnswer: 1,
    fact: "Approximately 7% of all living Americans have served in the military at some point in their lives.",
    category: "Veterans Day"
  },

  // World War II (40 questions)
  {
    question: "When did World War II begin?",
    options: ["1937", "1939", "1941", "1943"],
    correctAnswer: 1,
    fact: "World War II officially began on September 1, 1939, when Germany invaded Poland, though some historians cite earlier conflicts.",
    category: "World War II"
  },
  {
    question: "What was D-Day?",
    options: ["Allied invasion of Normandy", "Attack on Pearl Harbor", "Battle of Midway", "V-E Day"],
    correctAnswer: 0,
    fact: "D-Day, June 6, 1944, was the Allied invasion of Normandy, France, the largest amphibious military assault in history.",
    category: "World War II"
  },
  {
    question: "When did the U.S. enter World War II?",
    options: ["1939", "1940", "1941", "1942"],
    correctAnswer: 2,
    fact: "The United States entered WWII on December 8, 1941, the day after the Japanese attack on Pearl Harbor.",
    category: "World War II"
  },
  {
    question: "What does V-E Day stand for?",
    options: ["Victory in Europe Day", "Veterans Excellence Day", "Victory Engagement Day", "Veterans Enlistment Day"],
    correctAnswer: 0,
    fact: "V-E Day, May 8, 1945, marked the formal acceptance by the Allies of Nazi Germany's unconditional surrender.",
    category: "World War II"
  },
  {
    question: "What does V-J Day stand for?",
    options: ["Victory in Japan Day", "Veterans of Japan Day", "Victory Journey Day", "Veterans Justice Day"],
    correctAnswer: 0,
    fact: "V-J Day, August 15, 1945, marked Japan's surrender and the end of World War II.",
    category: "World War II"
  },
  {
    question: "Who was the Supreme Commander of Allied Forces in Europe during WWII?",
    options: ["George Patton", "Dwight D. Eisenhower", "Douglas MacArthur", "Omar Bradley"],
    correctAnswer: 1,
    fact: "General Dwight D. Eisenhower commanded all Allied forces in Europe and later became the 34th President of the United States.",
    category: "World War II"
  },
  {
    question: "What was Operation Overlord?",
    options: ["The Battle of Britain", "The D-Day invasion", "The Pacific campaign", "The North Africa campaign"],
    correctAnswer: 1,
    fact: "Operation Overlord was the codename for the Allied invasion of Normandy on D-Day, involving over 156,000 troops.",
    category: "World War II"
  },
  {
    question: "Where did the U.S. Marines raise the flag in the iconic photo by Joe Rosenthal?",
    options: ["Guadalcanal", "Iwo Jima", "Okinawa", "Midway"],
    correctAnswer: 1,
    fact: "The famous flag-raising photo was taken on Mount Suribachi during the Battle of Iwo Jima on February 23, 1945.",
    category: "World War II"
  },
  {
    question: "What was the Manhattan Project?",
    options: ["A spy operation", "Development of the atomic bomb", "A naval strategy", "An evacuation plan"],
    correctAnswer: 1,
    fact: "The Manhattan Project was the secret U.S. program to develop the atomic bomb during World War II.",
    category: "World War II"
  },
  {
    question: "Which battle is considered the turning point in the Pacific Theater?",
    options: ["Battle of the Coral Sea", "Battle of Midway", "Battle of Guadalcanal", "Battle of Leyte Gulf"],
    correctAnswer: 1,
    fact: "The Battle of Midway in June 1942 was a decisive naval victory that shifted momentum to the Allies in the Pacific.",
    category: "World War II"
  },
  {
    question: "What was the code name for the atomic bomb dropped on Hiroshima?",
    options: ["Fat Man", "Little Boy", "Trinity", "Big Boy"],
    correctAnswer: 1,
    fact: "'Little Boy' was dropped on Hiroshima on August 6, 1945, becoming the first atomic bomb used in warfare.",
    category: "World War II"
  },
  {
    question: "Who was the famous female pilot who led the Women Airforce Service Pilots (WASP)?",
    options: ["Amelia Earhart", "Jacqueline Cochran", "Bessie Coleman", "Harriet Quimby"],
    correctAnswer: 1,
    fact: "Jacqueline Cochran led the WASP program, where more than 1,000 women flew military aircraft during WWII.",
    category: "World War II"
  },
  {
    question: "What was the Battle of the Bulge?",
    options: ["Germany's last major offensive", "First Allied victory", "Pacific naval battle", "North African campaign"],
    correctAnswer: 0,
    fact: "The Battle of the Bulge (December 1944-January 1945) was Germany's last major offensive on the Western Front.",
    category: "World War II"
  },
  {
    question: "Where was Pearl Harbor located?",
    options: ["California", "Hawaii", "Guam", "Philippines"],
    correctAnswer: 1,
    fact: "Pearl Harbor is a U.S. naval base near Honolulu, Hawaii, attacked by Japan on December 7, 1941.",
    category: "World War II"
  },
  {
    question: "What were the Navajo Code Talkers?",
    options: ["Radio operators", "Spies", "Native Americans who used their language for secret communications", "Translators"],
    correctAnswer: 2,
    fact: "Navajo Code Talkers used their native language to create an unbreakable code, playing a crucial role in the Pacific Theater.",
    category: "World War II"
  },
  {
    question: "What was Rosie the Riveter?",
    options: ["A ship name", "Symbol of women workers", "A code name", "A military unit"],
    correctAnswer: 1,
    fact: "Rosie the Riveter became an iconic symbol representing American women who worked in factories during WWII.",
    category: "World War II"
  },
  {
    question: "What famous general said 'I shall return' when leaving the Philippines?",
    options: ["George Patton", "Omar Bradley", "Douglas MacArthur", "Dwight Eisenhower"],
    correctAnswer: 2,
    fact: "General Douglas MacArthur made this famous promise in 1942 and kept it when he returned to liberate the Philippines in 1944.",
    category: "World War II"
  },
  {
    question: "What was the Tuskegee Airmen?",
    options: ["African American military pilots", "Bomber crew", "Naval unit", "Infantry division"],
    correctAnswer: 0,
    fact: "The Tuskegee Airmen were the first African American military aviators in the U.S. Armed Forces, who served with distinction in WWII.",
    category: "World War II"
  },
  {
    question: "When did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    correctAnswer: 1,
    fact: "World War II ended on September 2, 1945, when Japan formally surrendered aboard the USS Missouri.",
    category: "World War II"
  },
  {
    question: "What was the largest amphibious invasion in history?",
    options: ["Invasion of Sicily", "D-Day Normandy invasion", "Battle of Okinawa", "Invasion of Philippines"],
    correctAnswer: 1,
    fact: "The D-Day invasion of Normandy on June 6, 1944, involved over 156,000 Allied troops and remains the largest amphibious assault ever.",
    category: "World War II"
  },
  {
    question: "What ship was sunk at Pearl Harbor and now serves as a memorial?",
    options: ["USS Arizona", "USS Missouri", "USS Enterprise", "USS Yorktown"],
    correctAnswer: 0,
    fact: "The USS Arizona Memorial honors the 1,177 sailors and Marines who died when the ship was sunk at Pearl Harbor.",
    category: "World War II"
  },
  {
    question: "What was the 'island hopping' strategy?",
    options: ["Naval blockade", "Bypassing heavily fortified islands", "Air superiority tactic", "Submarine warfare"],
    correctAnswer: 1,
    fact: "Island hopping involved capturing strategic islands while bypassing others, gradually moving closer to Japan.",
    category: "World War II"
  },
  {
    question: "What division was known as the 'Screaming Eagles'?",
    options: ["82nd Airborne", "101st Airborne", "1st Infantry", "3rd Armored"],
    correctAnswer: 1,
    fact: "The 101st Airborne Division, the 'Screaming Eagles,' played crucial roles in D-Day and the Battle of the Bulge.",
    category: "World War II"
  },
  {
    question: "What was Operation Market Garden?",
    options: ["Failed Allied airborne operation", "D-Day invasion", "Pacific campaign", "Italian campaign"],
    correctAnswer: 0,
    fact: "Operation Market Garden was an ambitious but ultimately unsuccessful Allied operation in the Netherlands in September 1944.",
    category: "World War II"
  },
  {
    question: "Who was known as 'Old Blood and Guts'?",
    options: ["Dwight Eisenhower", "Douglas MacArthur", "George Patton", "Omar Bradley"],
    correctAnswer: 2,
    fact: "General George S. Patton earned this nickname for his aggressive and bold leadership style during WWII.",
    category: "World War II"
  },
  {
    question: "What were Liberty Ships?",
    options: ["Warships", "Mass-produced cargo ships", "Aircraft carriers", "Submarines"],
    correctAnswer: 1,
    fact: "Liberty Ships were mass-produced cargo ships that were crucial to the war effort, with 2,710 built during WWII.",
    category: "World War II"
  },
  {
    question: "What was the Bataan Death March?",
    options: ["Victory parade", "Forced march of POWs", "Military exercise", "Evacuation route"],
    correctAnswer: 1,
    fact: "The Bataan Death March was a brutal forced march of American and Filipino POWs by the Japanese in 1942, resulting in thousands of deaths.",
    category: "World War II"
  },
  {
    question: "What was the largest naval battle of WWII?",
    options: ["Battle of Midway", "Battle of the Coral Sea", "Battle of Leyte Gulf", "Battle of the Atlantic"],
    correctAnswer: 2,
    fact: "The Battle of Leyte Gulf in October 1944 was the largest naval battle in history, involving over 200,000 personnel.",
    category: "World War II"
  },
  {
    question: "What were kamikaze pilots?",
    options: ["Elite fighters", "Suicide attackers", "Reconnaissance pilots", "Bomber crews"],
    correctAnswer: 1,
    fact: "Kamikaze pilots conducted suicide attacks by crashing their planes into Allied ships, particularly in the final years of the war.",
    category: "World War II"
  },
  {
    question: "What was the significance of the Battle of Stalingrad?",
    options: ["Germany's first defeat", "Turning point on Eastern Front", "End of the war", "Allied invasion"],
    correctAnswer: 1,
    fact: "The Battle of Stalingrad (1942-1943) was a turning point on the Eastern Front, with the Soviet victory marking Germany's first major defeat.",
    category: "World War II"
  },
  {
    question: "What was the Doolittle Raid?",
    options: ["First U.S. air raid on Japan", "D-Day bombing", "Pearl Harbor attack", "Battle of Britain"],
    correctAnswer: 0,
    fact: "The Doolittle Raid on April 18, 1942, was the first U.S. air raid on the Japanese homeland, boosting American morale.",
    category: "World War II"
  },
  {
    question: "What famous nurse was known as 'The Angel of Bataan'?",
    options: ["Florence Nightingale", "Clara Barton", "Edith Cavell", "No single person - refers to all nurses"],
    correctAnswer: 3,
    fact: "'Angels of Bataan' refers to the brave military nurses who cared for wounded soldiers in the Philippines during WWII.",
    category: "World War II"
  },
  {
    question: "What was the 442nd Regimental Combat Team known for?",
    options: ["Most decorated unit for its size", "First integrated unit", "Largest unit", "Special forces"],
    correctAnswer: 0,
    fact: "The 442nd RCT, composed mainly of Japanese Americans, became the most decorated unit for its size and length of service in U.S. military history.",
    category: "World War II"
  },
  {
    question: "What was Operation Torch?",
    options: ["Invasion of North Africa", "D-Day", "Pacific campaign", "Italy invasion"],
    correctAnswer: 0,
    fact: "Operation Torch was the Allied invasion of North Africa in November 1942, marking the first major Allied offensive.",
    category: "World War II"
  },
  {
    question: "What was the Atlantic Wall?",
    options: ["German coastal defenses", "Allied blockade", "Trade route", "Naval formation"],
    correctAnswer: 0,
    fact: "The Atlantic Wall was an extensive system of German coastal defenses along Western Europe to defend against Allied invasion.",
    category: "World War II"
  },
  {
    question: "What was the significance of the Battle of Britain?",
    options: ["Germany's air superiority", "Britain's successful defense", "U.S. entry to war", "End of the war"],
    correctAnswer: 1,
    fact: "The Battle of Britain (1940) was won by the Royal Air Force, preventing a German invasion of Britain.",
    category: "World War II"
  },
  {
    question: "What were PT boats?",
    options: ["Patrol torpedo boats", "Personnel transport boats", "Pacific transport boats", "Protective training boats"],
    correctAnswer: 0,
    fact: "PT (Patrol Torpedo) boats were small, fast attack craft used by the U.S. Navy. JFK commanded PT-109 in the Pacific.",
    category: "World War II"
  },
  {
    question: "What was the Siegfried Line?",
    options: ["German defensive line", "Allied advance route", "Communication line", "Supply route"],
    correctAnswer: 0,
    fact: "The Siegfried Line was a German defensive line along its western border, which the Allies had to breach in 1944-1945.",
    category: "World War II"
  },
  {
    question: "What was the role of the Merchant Marine in WWII?",
    options: ["Combat operations", "Transporting supplies and troops", "Intelligence gathering", "Training soldiers"],
    correctAnswer: 1,
    fact: "The U.S. Merchant Marine transported vital supplies and troops across dangerous waters, suffering one of the highest casualty rates.",
    category: "World War II"
  },
  {
    question: "What was the significance of the Yalta Conference?",
    options: ["War declaration", "Post-war planning", "Battle strategy", "Peace treaty"],
    correctAnswer: 1,
    fact: "The Yalta Conference in February 1945 brought together Churchill, Roosevelt, and Stalin to plan post-war Europe.",
    category: "World War II"
  },

  // Vietnam War (30 questions)
  {
    question: "When did the Vietnam War officially end for the U.S.?",
    options: ["1973", "1975", "1971", "1969"],
    correctAnswer: 0,
    fact: "U.S. combat involvement officially ended with the Paris Peace Accords on January 27, 1973, though South Vietnam fell in 1975.",
    category: "Vietnam War"
  },
  {
    question: "What was the Tet Offensive?",
    options: ["U.S. invasion", "Major North Vietnamese attack", "Peace initiative", "Evacuation operation"],
    correctAnswer: 1,
    fact: "The Tet Offensive in January 1968 was a major coordinated attack by North Vietnamese and Viet Cong forces that shocked Americans.",
    category: "Vietnam War"
  },
  {
    question: "What was Agent Orange?",
    options: ["Code name for operation", "Herbicide used in Vietnam", "Communication device", "Type of ammunition"],
    correctAnswer: 1,
    fact: "Agent Orange was a herbicide used to destroy forest cover, which later caused serious health problems for many veterans.",
    category: "Vietnam War"
  },
  {
    question: "What does POW/MIA stand for?",
    options: ["Prisoner of War/Missing in Action", "Peace Operations Worldwide/Military Intelligence Agency", "Protected Operations War/Military Investigation Area", "Prisoner Oversight/Military Intervention Action"],
    correctAnswer: 0,
    fact: "POW/MIA honors those who were prisoners of war or remain missing in action, with over 1,500 still unaccounted for from Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "What was the Ho Chi Minh Trail?",
    options: ["River route", "Supply route through Laos and Cambodia", "Highway in South Vietnam", "Mountain pass"],
    correctAnswer: 1,
    fact: "The Ho Chi Minh Trail was a network of paths used by North Vietnam to transport supplies and troops to the south.",
    category: "Vietnam War"
  },
  {
    question: "What were 'tunnel rats'?",
    options: ["Enemy fighters", "Soldiers who cleared Viet Cong tunnels", "Messengers", "Reconnaissance teams"],
    correctAnswer: 1,
    fact: "Tunnel rats were brave soldiers who ventured into the dangerous Viet Cong tunnel systems to clear them.",
    category: "Vietnam War"
  },
  {
    question: "What was Operation Rolling Thunder?",
    options: ["Ground invasion", "Sustained bombing campaign", "Naval blockade", "Evacuation plan"],
    correctAnswer: 1,
    fact: "Operation Rolling Thunder was a sustained bombing campaign against North Vietnam from 1965 to 1968.",
    category: "Vietnam War"
  },
  {
    question: "What was the Gulf of Tonkin incident?",
    options: ["Naval engagement that escalated U.S. involvement", "Peace talks", "Major battle", "Evacuation"],
    correctAnswer: 0,
    fact: "The Gulf of Tonkin incident in 1964 led to the Gulf of Tonkin Resolution, which greatly expanded U.S. involvement in Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "What was the average age of American soldiers in Vietnam?",
    options: ["19", "22", "25", "27"],
    correctAnswer: 0,
    fact: "The average age of U.S. soldiers in Vietnam was 19, compared to 26 in World War II.",
    category: "Vietnam War"
  },
  {
    question: "What was Hamburger Hill?",
    options: ["Supply depot", "Bloody 10-day battle", "Strategic base", "Training facility"],
    correctAnswer: 1,
    fact: "Hamburger Hill was a brutal 10-day battle in May 1969 where U.S. forces suffered heavy casualties taking Hill 937.",
    category: "Vietnam War"
  },
  {
    question: "What were 'Hueys'?",
    options: ["Rifles", "Helicopters", "Tanks", "Boats"],
    correctAnswer: 1,
    fact: "The UH-1 'Huey' helicopter became an iconic symbol of the Vietnam War, used for transport, medical evacuation, and combat.",
    category: "Vietnam War"
  },
  {
    question: "What was the My Lai incident?",
    options: ["Victory", "Tragic massacre of civilians", "Rescue operation", "Peace negotiation"],
    correctAnswer: 1,
    fact: "The My Lai massacre in 1968 was a tragic event where U.S. soldiers killed hundreds of unarmed civilians, shocking the nation.",
    category: "Vietnam War"
  },
  {
    question: "What was the DMZ in Vietnam?",
    options: ["Demilitarized Zone", "Defense Management Zone", "Delta Military Zone", "Danger Monitoring Zone"],
    correctAnswer: 0,
    fact: "The DMZ (Demilitarized Zone) was the area near the 17th parallel separating North and South Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "When did the fall of Saigon occur?",
    options: ["1973", "1974", "1975", "1976"],
    correctAnswer: 2,
    fact: "Saigon fell to North Vietnamese forces on April 30, 1975, marking the end of the Vietnam War.",
    category: "Vietnam War"
  },
  {
    question: "What was Operation Linebacker II?",
    options: ["Ground offensive", "Christmas bombing campaign", "Evacuation plan", "Naval operation"],
    correctAnswer: 1,
    fact: "Operation Linebacker II, the 'Christmas Bombing' of December 1972, was an intense 11-day bombing campaign against North Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "What were 'fire bases'?",
    options: ["Artillery positions", "Training camps", "Supply depots", "Communication centers"],
    correctAnswer: 0,
    fact: "Fire bases were temporary artillery positions set up to provide fire support for ground operations in the field.",
    category: "Vietnam War"
  },
  {
    question: "What was the significance of the Battle of Ia Drang?",
    options: ["First major battle", "Last battle", "Naval engagement", "Air battle"],
    correctAnswer: 0,
    fact: "The Battle of Ia Drang in 1965 was the first major engagement between U.S. and North Vietnamese forces.",
    category: "Vietnam War"
  },
  {
    question: "What were 'dustoff' missions?",
    options: ["Bombing runs", "Medical evacuations", "Supply drops", "Reconnaissance"],
    correctAnswer: 1,
    fact: "'Dustoff' was the radio call sign for medical evacuation helicopters that saved countless lives in Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "What was the Phoenix Program?",
    options: ["Air campaign", "Intelligence and pacification effort", "Training program", "Naval operation"],
    correctAnswer: 1,
    fact: "The Phoenix Program was a controversial intelligence operation aimed at neutralizing Viet Cong infrastructure.",
    category: "Vietnam War"
  },
  {
    question: "How many Americans served in the Vietnam War?",
    options: ["1 million", "2.7 million", "5 million", "8 million"],
    correctAnswer: 1,
    fact: "Approximately 2.7 million Americans served in the Vietnam War between 1964 and 1973.",
    category: "Vietnam War"
  },
  {
    question: "What was the significance of Khe Sanh?",
    options: ["Quick victory", "77-day siege", "Peace talks location", "Supply base"],
    correctAnswer: 1,
    fact: "The siege of Khe Sanh lasted 77 days in early 1968 and became one of the most publicized battles of the war.",
    category: "Vietnam War"
  },
  {
    question: "What were 'booby traps' in Vietnam?",
    options: ["Hidden explosives", "Communication devices", "Supply caches", "Observation posts"],
    correctAnswer: 0,
    fact: "Viet Cong booby traps, including punji stakes and explosive devices, caused many U.S. casualties.",
    category: "Vietnam War"
  },
  {
    question: "What was MACV?",
    options: ["Military Assistance Command, Vietnam", "Marine Air Combat Vietnam", "Mobile Artillery Command Vietnam", "Military Aviation Corps Vietnam"],
    correctAnswer: 0,
    fact: "MACV (Military Assistance Command, Vietnam) was the unified command for all U.S. forces in Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "What was 'Vietnamization'?",
    options: ["U.S. escalation", "Transferring combat role to South Vietnamese", "Peace process", "Training program"],
    correctAnswer: 1,
    fact: "Vietnamization was President Nixon's policy of gradually transferring combat responsibilities to South Vietnamese forces.",
    category: "Vietnam War"
  },
  {
    question: "What were the Cu Chi Tunnels?",
    options: ["Supply route", "Underground network", "Prison camp", "Command center"],
    correctAnswer: 1,
    fact: "The Cu Chi Tunnels were an extensive underground network used by the Viet Cong for hiding, living, and fighting.",
    category: "Vietnam War"
  },
  {
    question: "What was a 'free-fire zone'?",
    options: ["Safe area", "Area where any target could be engaged", "Training area", "Neutral zone"],
    correctAnswer: 1,
    fact: "Free-fire zones were areas where any person or structure could be targeted, as they were assumed to be enemy territory.",
    category: "Vietnam War"
  },
  {
    question: "What medal did many Vietnam veterans receive?",
    options: ["Medal of Honor", "Vietnam Service Medal", "Purple Heart", "All of these"],
    correctAnswer: 3,
    fact: "Vietnam veterans received various medals including the Vietnam Service Medal, and many earned Purple Hearts and Medals of Honor.",
    category: "Vietnam War"
  },
  {
    question: "What was the Paris Peace Accords?",
    options: ["War declaration", "Peace agreement ending U.S. involvement", "Alliance treaty", "Trade agreement"],
    correctAnswer: 1,
    fact: "The Paris Peace Accords, signed in January 1973, officially ended direct U.S. military involvement in Vietnam.",
    category: "Vietnam War"
  },
  {
    question: "What was Operation Frequent Wind?",
    options: ["Bombing campaign", "Final evacuation of Saigon", "First operation", "Supply mission"],
    correctAnswer: 1,
    fact: "Operation Frequent Wind was the final U.S. evacuation of Saigon by helicopter on April 29-30, 1975.",
    category: "Vietnam War"
  },
  {
    question: "What is the Vietnam Veterans Memorial in Washington, D.C.?",
    options: ["Statue", "Wall with names of fallen", "Museum", "Park"],
    correctAnswer: 1,
    fact: "The Vietnam Veterans Memorial, designed by Maya Lin, is a black granite wall inscribed with the names of over 58,000 Americans who died or went missing.",
    category: "Vietnam War"
  },

  // Korean War (25 questions)
  {
    question: "When did the Korean War begin?",
    options: ["1948", "1950", "1952", "1954"],
    correctAnswer: 1,
    fact: "The Korean War began on June 25, 1950, when North Korea invaded South Korea across the 38th parallel.",
    category: "Korean War"
  },
  {
    question: "Why is the Korean War sometimes called 'The Forgotten War'?",
    options: ["It was secret", "Overshadowed by WWII and Vietnam", "No casualties", "Very short duration"],
    correctAnswer: 1,
    fact: "The Korean War is often called 'The Forgotten War' because it's overshadowed by WWII and the Vietnam War in American memory.",
    category: "Korean War"
  },
  {
    question: "What was the 38th parallel?",
    options: ["Mountain range", "Dividing line between North and South Korea", "Battle line", "Treaty boundary"],
    correctAnswer: 1,
    fact: "The 38th parallel was the latitude line that divided North and South Korea before and after the war.",
    category: "Korean War"
  },
  {
    question: "Who commanded UN forces in Korea?",
    options: ["Dwight Eisenhower", "Douglas MacArthur", "George Patton", "Omar Bradley"],
    correctAnswer: 1,
    fact: "General Douglas MacArthur commanded UN forces until he was relieved by President Truman in 1951.",
    category: "Korean War"
  },
  {
    question: "What was the Inchon Landing?",
    options: ["Failed invasion", "Successful amphibious assault", "Evacuation", "Supply operation"],
    correctAnswer: 1,
    fact: "The Inchon Landing in September 1950 was a brilliant amphibious assault that turned the tide of the war.",
    category: "Korean War"
  },
  {
    question: "When was the armistice signed ending the Korean War?",
    options: ["1951", "1952", "1953", "1954"],
    correctAnswer: 2,
    fact: "The Korean Armistice Agreement was signed on July 27, 1953, establishing the Korean Demilitarized Zone.",
    category: "Korean War"
  },
  {
    question: "What was the Chosin Reservoir?",
    options: ["Supply depot", "Site of brutal winter battle", "Training base", "Peace talks location"],
    correctAnswer: 1,
    fact: "The Battle of Chosin Reservoir was a brutal 17-day battle in freezing conditions in November-December 1950.",
    category: "Korean War"
  },
  {
    question: "Which country intervened on North Korea's behalf?",
    options: ["Soviet Union", "China", "Japan", "Vietnam"],
    correctAnswer: 1,
    fact: "China entered the war in October 1950, sending hundreds of thousands of troops to support North Korea.",
    category: "Korean War"
  },
  {
    question: "What was MiG Alley?",
    options: ["Ground battle area", "Airspace where jets fought", "Supply route", "Prison camp"],
    correctAnswer: 1,
    fact: "MiG Alley was the nickname for airspace over northwestern North Korea where American and Communist jets engaged in dogfights.",
    category: "Korean War"
  },
  {
    question: "What is the DMZ in Korea?",
    options: ["Demilitarized Zone", "Defense Military Zone", "Danger Management Zone", "Delta Monitoring Zone"],
    correctAnswer: 0,
    fact: "The Korean DMZ is a 2.5-mile-wide buffer zone between North and South Korea established by the armistice.",
    category: "Korean War"
  },
  {
    question: "How many Americans died in the Korean War?",
    options: ["About 15,000", "About 37,000", "About 58,000", "About 100,000"],
    correctAnswer: 1,
    fact: "Approximately 36,574 Americans died in the Korean War, with many more wounded or missing.",
    category: "Korean War"
  },
  {
    question: "What was Pork Chop Hill?",
    options: ["Training facility", "Site of intense battle", "Supply depot", "Command post"],
    correctAnswer: 1,
    fact: "Pork Chop Hill was the site of intense fighting in 1953, with both sides suffering heavy casualties for strategic position.",
    category: "Korean War"
  },
  {
    question: "What jets did U.S. pilots fly in Korea?",
    options: ["F-86 Sabres", "P-51 Mustangs", "F-4 Phantoms", "B-52 Bombers"],
    correctAnswer: 0,
    fact: "The F-86 Sabre jet was the primary U.S. fighter, engaging Soviet MiG-15s in the first large-scale jet-vs-jet combat.",
    category: "Korean War"
  },
  {
    question: "What was Operation Chromite?",
    options: ["Air campaign", "Inchon Landing", "Evacuation", "Peace initiative"],
    correctAnswer: 1,
    fact: "Operation Chromite was the codename for the Inchon Landing, one of the most successful amphibious operations in military history.",
    category: "Korean War"
  },
  {
    question: "What was the Pusan Perimeter?",
    options: ["UN defensive line", "Attack strategy", "Peace talks boundary", "Supply route"],
    correctAnswer: 0,
    fact: "The Pusan Perimeter was the defensive line around the port city where UN forces made their stand in 1950.",
    category: "Korean War"
  },
  {
    question: "Is the Korean War technically over?",
    options: ["Yes, ended in 1953", "No, only an armistice was signed", "Yes, peace treaty signed in 1960", "Yes, ended in 1975"],
    correctAnswer: 1,
    fact: "The Korean War never officially ended - only an armistice was signed. North and South Korea are technically still at war.",
    category: "Korean War"
  },
  {
    question: "What was Heartbreak Ridge?",
    options: ["Mountain pass", "Site of month-long battle", "Supply route", "Command center"],
    correctAnswer: 1,
    fact: "Heartbreak Ridge was the site of a brutal month-long battle in 1951 that cost thousands of casualties.",
    category: "Korean War"
  },
  {
    question: "What role did helicopters play in Korea?",
    options: ["Combat operations", "Medical evacuation", "Bombing runs", "Transportation only"],
    correctAnswer: 1,
    fact: "Helicopters were first used extensively in Korea for medical evacuation (MEDEVAC), saving countless lives.",
    category: "Korean War"
  },
  {
    question: "What was the significance of the Battle of Bloody Ridge?",
    options: ["Quick victory", "Grueling 2-week battle", "Naval engagement", "Peace talks"],
    correctAnswer: 1,
    fact: "The Battle of Bloody Ridge in August-September 1951 was a grueling fight that preceded Heartbreak Ridge.",
    category: "Korean War"
  },
  {
    question: "What was Operation Little Switch?",
    options: ["Attack plan", "Exchange of sick and wounded POWs", "Evacuation", "Supply mission"],
    correctAnswer: 1,
    fact: "Operation Little Switch in 1953 was the exchange of sick and wounded prisoners of war.",
    category: "Korean War"
  },
  {
    question: "What was Operation Big Switch?",
    options: ["Major offensive", "Main POW exchange after armistice", "Evacuation", "Peace talks"],
    correctAnswer: 1,
    fact: "Operation Big Switch was the main exchange of prisoners of war following the armistice in 1953.",
    category: "Korean War"
  },
  {
    question: "What were 'human wave' attacks?",
    options: ["Naval tactics", "Mass infantry charges", "Air strategy", "Psychological warfare"],
    correctAnswer: 1,
    fact: "Chinese forces often used 'human wave' attacks, sending massive numbers of troops in overwhelming assaults.",
    category: "Korean War"
  },
  {
    question: "Where were peace talks held during the Korean War?",
    options: ["Seoul", "Pyongyang", "Panmunjom", "Tokyo"],
    correctAnswer: 2,
    fact: "Peace talks were held at Panmunjom in the DMZ, where the armistice was ultimately signed.",
    category: "Korean War"
  },
  {
    question: "What was the winter of 1950-51 known for?",
    options: ["Mild weather", "Extremely harsh cold", "Heavy rain", "Early spring"],
    correctAnswer: 1,
    fact: "The winter of 1950-51 was brutally cold, with temperatures dropping to -35°F, causing severe hardship for troops.",
    category: "Korean War"
  },
  {
    question: "What is the Korean War Veterans Memorial in Washington, D.C.?",
    options: ["A wall", "Statues of soldiers in formation", "A museum", "A bell tower"],
    correctAnswer: 1,
    fact: "The Korean War Veterans Memorial features 19 stainless steel statues representing a squad on patrol.",
    category: "Korean War"
  },

  // Military Branches (30 questions)
  {
    question: "When was the U.S. Army established?",
    options: ["1775", "1783", "1789", "1812"],
    correctAnswer: 0,
    fact: "The U.S. Army was established on June 14, 1775, making it the oldest branch of the U.S. military.",
    category: "Military Branches"
  },
  {
    question: "What is the Army's motto?",
    options: ["Semper Fi", "This We'll Defend", "Aim High", "Always Ready"],
    correctAnswer: 1,
    fact: "The U.S. Army's motto is 'This We'll Defend,' representing its commitment to defending the nation.",
    category: "Military Branches"
  },
  {
    question: "When was the U.S. Navy established?",
    options: ["1775", "1794", "1798", "1812"],
    correctAnswer: 1,
    fact: "The U.S. Navy was officially established on October 13, 1775, though it was reorganized in 1794.",
    category: "Military Branches"
  },
  {
    question: "What is the Navy's core value motto?",
    options: ["Honor, Courage, Commitment", "Semper Fortis", "Ready to Lead", "Forward Deployed"],
    correctAnswer: 0,
    fact: "The Navy's core values are Honor, Courage, and Commitment.",
    category: "Military Branches"
  },
  {
    question: "When was the Marine Corps established?",
    options: ["1775", "1783", "1798", "1812"],
    correctAnswer: 0,
    fact: "The U.S. Marine Corps was established on November 10, 1775, at Tun Tavern in Philadelphia.",
    category: "Military Branches"
  },
  {
    question: "What is the Marine Corps motto?",
    options: ["This We'll Defend", "Semper Fidelis", "Aim High", "Always Ready"],
    correctAnswer: 1,
    fact: "Semper Fidelis (Always Faithful) has been the Marine Corps motto since 1883.",
    category: "Military Branches"
  },
  {
    question: "When did the Air Force become independent?",
    options: ["1941", "1947", "1952", "1960"],
    correctAnswer: 1,
    fact: "The U.S. Air Force became an independent branch on September 18, 1947, separating from the Army.",
    category: "Military Branches"
  },
  {
    question: "What is the Air Force motto?",
    options: ["Semper Fi", "This We'll Defend", "Aim High... Fly-Fight-Win", "Always Ready"],
    correctAnswer: 2,
    fact: "The Air Force motto is 'Aim High... Fly-Fight-Win,' representing its mission in air and space.",
    category: "Military Branches"
  },
  {
    question: "When was the Coast Guard established?",
    options: ["1775", "1790", "1915", "1940"],
    correctAnswer: 1,
    fact: "The Coast Guard traces its origins to the Revenue Cutter Service, established on August 4, 1790.",
    category: "Military Branches"
  },
  {
    question: "What is the Coast Guard motto?",
    options: ["Semper Fi", "Semper Paratus", "Always Ready", "Both B and C"],
    correctAnswer: 3,
    fact: "The Coast Guard motto is 'Semper Paratus,' which is Latin for 'Always Ready.'",
    category: "Military Branches"
  },
  {
    question: "When was the Space Force established?",
    options: ["2010", "2015", "2019", "2020"],
    correctAnswer: 2,
    fact: "The U.S. Space Force was established on December 20, 2019, making it the newest military branch.",
    category: "Military Branches"
  },
  {
    question: "What is the Space Force motto?",
    options: ["Semper Supra", "Always Above", "Guardians of Space", "To Infinity"],
    correctAnswer: 0,
    fact: "The Space Force motto is 'Semper Supra,' Latin for 'Always Above.'",
    category: "Military Branches"
  },
  {
    question: "Which branch is part of the Department of Homeland Security during peacetime?",
    options: ["Navy", "Marine Corps", "Coast Guard", "Air Force"],
    correctAnswer: 2,
    fact: "The Coast Guard operates under the Department of Homeland Security in peacetime but can transfer to the Navy during war.",
    category: "Military Branches"
  },
  {
    question: "What are members of the Space Force called?",
    options: ["Spacemen", "Guardians", "Space Force Personnel", "Astronauts"],
    correctAnswer: 1,
    fact: "Members of the U.S. Space Force are called 'Guardians,' announced in December 2020.",
    category: "Military Branches"
  },
  {
    question: "What is a Marine's birthday considered?",
    options: ["November 11", "November 10", "July 4", "December 7"],
    correctAnswer: 1,
    fact: "November 10, 1775, is considered the Marine Corps' birthday and is celebrated annually by all Marines.",
    category: "Military Branches"
  },
  {
    question: "What is the highest enlisted rank in the military?",
    options: ["Master Sergeant", "Sergeant Major", "Command Sergeant Major", "Varies by branch"],
    correctAnswer: 3,
    fact: "Each branch has its own highest enlisted rank: Sergeant Major of the Army, Master Chief Petty Officer of the Navy, etc.",
    category: "Military Branches"
  },
  {
    question: "What does 'Semper Fi' mean?",
    options: ["Always First", "Always Faithful", "Always Forward", "Always Fighting"],
    correctAnswer: 1,
    fact: "Semper Fidelis (Semper Fi) is Latin for 'Always Faithful,' the Marine Corps motto.",
    category: "Military Branches"
  },
  {
    question: "Which branch operates the nation's fleet of submarines?",
    options: ["Coast Guard", "Navy", "Marines", "Army"],
    correctAnswer: 1,
    fact: "The U.S. Navy operates all submarines, including ballistic missile submarines and attack submarines.",
    category: "Military Branches"
  },
  {
    question: "What is the Navy SEALs?",
    options: ["Submarine crew", "Elite special operations force", "Naval pilots", "Ship maintenance"],
    correctAnswer: 1,
    fact: "Navy SEALs (Sea, Air, and Land) are elite special operations forces trained for unconventional warfare.",
    category: "Military Branches"
  },
  {
    question: "What is Army Rangers?",
    options: ["Park service", "Elite light infantry", "Tank crews", "Military police"],
    correctAnswer: 1,
    fact: "The 75th Ranger Regiment is the Army's premier light infantry unit, trained for special operations.",
    category: "Military Branches"
  },
  {
    question: "What is the Green Berets' official name?",
    options: ["Special Forces", "Delta Force", "Rangers", "Airborne"],
    correctAnswer: 0,
    fact: "The Green Berets are officially known as U.S. Army Special Forces, specializing in unconventional warfare.",
    category: "Military Branches"
  },
  {
    question: "What is the Air Force's special operations component?",
    options: ["Air Commandos", "Pararescue", "Combat Controllers", "All of these"],
    correctAnswer: 3,
    fact: "Air Force Special Operations includes Pararescue (PJs), Combat Controllers (CCT), and other specialized units.",
    category: "Military Branches"
  },
  {
    question: "What is the Marine Corps' relationship with the Navy?",
    options: ["Completely independent", "Operates under Department of the Navy", "Temporary alliance", "No relationship"],
    correctAnswer: 1,
    fact: "The Marine Corps operates under the Department of the Navy but is a separate and distinct branch.",
    category: "Military Branches"
  },
  {
    question: "What is the difference between active duty and reserves?",
    options: ["Pay scale", "Active duty is full-time, reserves part-time", "Uniform", "Training"],
    correctAnswer: 1,
    fact: "Active duty service members serve full-time, while reservists serve part-time and can be called to active duty.",
    category: "Military Branches"
  },
  {
    question: "What is the National Guard?",
    options: ["Private security", "Reserve component under state control", "Foreign military", "Federal police"],
    correctAnswer: 1,
    fact: "The National Guard serves both state and federal missions and can be called up for active duty.",
    category: "Military Branches"
  },
  {
    question: "What are the service academies?",
    options: ["Training schools", "Universities for officer training", "Museums", "Research centers"],
    correctAnswer: 1,
    fact: "The service academies (West Point, Annapolis, Air Force Academy, Coast Guard Academy, Merchant Marine Academy) train future officers.",
    category: "Military Branches"
  },
  {
    question: "What is OCS?",
    options: ["Officer Candidate School", "Operational Command Structure", "Overseas Combat Service", "Ordnance Control System"],
    correctAnswer: 0,
    fact: "Officer Candidate School (OCS) is a program for college graduates to become commissioned officers.",
    category: "Military Branches"
  },
  {
    question: "What is ROTC?",
    options: ["Reserve Officers' Training Corps", "Rapid Operational Tactical Command", "Recon Operations Training Center", "Reserve Officer Transfer Course"],
    correctAnswer: 0,
    fact: "ROTC (Reserve Officers' Training Corps) is a college program that prepares students to become military officers.",
    category: "Military Branches"
  },
  {
    question: "What does 'boot camp' refer to?",
    options: ["Winter gear", "Basic training", "Advanced school", "Deployment"],
    correctAnswer: 1,
    fact: "Boot camp is slang for basic training, where recruits learn military fundamentals and discipline.",
    category: "Military Branches"
  },
  {
    question: "What is the purpose of the Uniform Code of Military Justice (UCMJ)?",
    options: ["Dress standards", "Military legal system", "Training manual", "Promotion guidelines"],
    correctAnswer: 1,
    fact: "The UCMJ is the foundation of military law, governing the conduct of all service members.",
    category: "Military Branches"
  },

  // Awards and Medals (25 questions)
  {
    question: "What is the highest military decoration in the U.S.?",
    options: ["Silver Star", "Medal of Honor", "Purple Heart", "Distinguished Service Cross"],
    correctAnswer: 1,
    fact: "The Medal of Honor is the highest military decoration, awarded for conspicuous gallantry at the risk of life.",
    category: "Awards & Medals"
  },
  {
    question: "Who awards the Medal of Honor?",
    options: ["Secretary of Defense", "President of the United States", "Joint Chiefs", "Congress"],
    correctAnswer: 1,
    fact: "The Medal of Honor is presented by the President of the United States in the name of Congress.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Purple Heart awarded for?",
    options: ["Bravery", "Being wounded or killed in action", "Long service", "Marksmanship"],
    correctAnswer: 1,
    fact: "The Purple Heart is awarded to those wounded or killed while serving with the U.S. military.",
    category: "Awards & Medals"
  },
  {
    question: "Who originally established the Purple Heart?",
    options: ["Abraham Lincoln", "George Washington", "Theodore Roosevelt", "Dwight Eisenhower"],
    correctAnswer: 1,
    fact: "George Washington established the Badge of Military Merit in 1782, which became the modern Purple Heart.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Bronze Star awarded for?",
    options: ["Only heroism", "Heroic or meritorious service", "Long service", "Combat wounds"],
    correctAnswer: 1,
    fact: "The Bronze Star Medal is awarded for heroic or meritorious achievement or service in a combat zone.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Silver Star awarded for?",
    options: ["25 years service", "Gallantry in action", "Aviation achievement", "Marksmanship"],
    correctAnswer: 1,
    fact: "The Silver Star is awarded for gallantry in action against an enemy of the United States.",
    category: "Awards & Medals"
  },
  {
    question: "What does a 'V device' on a medal indicate?",
    options: ["Victory", "Valor in combat", "Veteran status", "Vietnam service"],
    correctAnswer: 1,
    fact: "The 'V' device (for Valor) is worn on certain medals to denote acts of heroism involving conflict with an enemy.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Distinguished Service Cross?",
    options: ["Navy medal", "Army's second-highest medal", "Achievement award", "Service ribbon"],
    correctAnswer: 1,
    fact: "The Distinguished Service Cross is the Army's second-highest medal, awarded for extraordinary heroism.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Navy Cross?",
    options: ["Navigation award", "Navy's second-highest medal", "Service ribbon", "Ship decoration"],
    correctAnswer: 1,
    fact: "The Navy Cross is the Navy and Marine Corps' second-highest decoration for extraordinary heroism.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Air Force Cross?",
    options: ["Aviation badge", "Air Force's second-highest medal", "Flight achievement", "Service ribbon"],
    correctAnswer: 1,
    fact: "The Air Force Cross is the Air Force's second-highest medal, awarded for extraordinary heroism.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Distinguished Flying Cross?",
    options: ["Navigation award", "Award for heroism or achievement in flight", "Pilot certification", "Aviation safety"],
    correctAnswer: 1,
    fact: "The Distinguished Flying Cross is awarded for heroism or extraordinary achievement while participating in aerial flight.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Soldier's Medal awarded for?",
    options: ["Combat bravery", "Heroism not involving combat", "Long service", "Training excellence"],
    correctAnswer: 1,
    fact: "The Soldier's Medal is awarded for heroism not involving actual conflict with an enemy.",
    category: "Awards & Medals"
  },
  {
    question: "What are campaign medals?",
    options: ["Political awards", "Service in specific campaigns or wars", "Combat wounds", "Promotions"],
    correctAnswer: 1,
    fact: "Campaign medals (or service medals) are awarded for service in specific military campaigns or operations.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Good Conduct Medal?",
    options: ["Perfect attendance", "Exemplary behavior and service", "Combat achievement", "Marksmanship"],
    correctAnswer: 1,
    fact: "The Good Conduct Medal is awarded to enlisted personnel for exemplary behavior, efficiency, and fidelity.",
    category: "Awards & Medals"
  },
  {
    question: "Can you receive multiple Medals of Honor?",
    options: ["No, only one per person", "Yes, it's possible", "Yes, but only in different wars", "Only officers can"],
    correctAnswer: 1,
    fact: "It's possible to receive multiple Medals of Honor. 19 service members have received two Medals of Honor.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Combat Action Badge?",
    options: ["Marksmanship award", "Awarded for engaging the enemy", "Training completion", "Leadership award"],
    correctAnswer: 1,
    fact: "The Combat Action Badge is awarded to Army soldiers who personally engage the enemy in combat.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Combat Infantryman Badge?",
    options: ["Training award", "Badge for infantry engaging in combat", "Marksmanship badge", "Unit award"],
    correctAnswer: 1,
    fact: "The Combat Infantryman Badge is awarded to infantry soldiers who engage in active ground combat.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Meritorious Service Medal?",
    options: ["Combat medal", "Non-combat meritorious achievement", "Training award", "Attendance award"],
    correctAnswer: 1,
    fact: "The Meritorious Service Medal is awarded for outstanding non-combat meritorious achievement or service.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Legion of Merit?",
    options: ["Service ribbon", "Award for exceptional service", "Combat medal", "Foreign award"],
    correctAnswer: 1,
    fact: "The Legion of Merit is awarded for exceptionally meritorious conduct in the performance of outstanding services.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Prisoner of War Medal?",
    options: ["Liberation medal", "Awarded to former POWs", "Rescue medal", "Survival medal"],
    correctAnswer: 1,
    fact: "The Prisoner of War Medal is awarded to any person who was taken prisoner and held captive while serving.",
    category: "Awards & Medals"
  },
  {
    question: "What are 'oak leaf clusters'?",
    options: ["Plant identification", "Indicate additional awards of same medal", "Unit insignia", "Rank insignia"],
    correctAnswer: 1,
    fact: "Oak leaf clusters (or stars for Navy/Marines) are worn on medals to indicate additional awards of the same medal.",
    category: "Awards & Medals"
  },
  {
    question: "What is the National Defense Service Medal?",
    options: ["Combat medal", "Awarded during designated periods", "Homeland security", "Training completion"],
    correctAnswer: 1,
    fact: "The National Defense Service Medal is awarded for honorable service during designated periods of national emergency.",
    category: "Awards & Medals"
  },
  {
    question: "What is the difference between a medal and a ribbon?",
    options: ["No difference", "Medal is full decoration, ribbon is bar representation", "Medal is higher honor", "Ribbon is temporary"],
    correctAnswer: 1,
    fact: "The medal is the full decoration with medallion, while the ribbon is a small colored bar representing the same award.",
    category: "Awards & Medals"
  },
  {
    question: "What is a unit citation?",
    options: ["Individual award", "Award to entire unit for achievement", "Reprimand", "Training certificate"],
    correctAnswer: 1,
    fact: "Unit citations are awarded to entire military units for exceptional performance, with members wearing the award.",
    category: "Awards & Medals"
  },
  {
    question: "What is the Humanitarian Service Medal?",
    options: ["Medical service", "Participation in humanitarian operations", "Charity work", "Peacekeeping"],
    correctAnswer: 1,
    fact: "The Humanitarian Service Medal is awarded for direct participation in specific humanitarian relief operations.",
    category: "Awards & Medals"
  },

  // Military History & General (30 questions)
  {
    question: "What was the Continental Army?",
    options: ["British force", "First American army during Revolution", "Naval force", "State militia"],
    correctAnswer: 1,
    fact: "The Continental Army was formed in 1775 and commanded by George Washington during the American Revolution.",
    category: "Military History"
  },
  {
    question: "Who said 'I have not yet begun to fight'?",
    options: ["George Washington", "John Paul Jones", "Nathan Hale", "Paul Revere"],
    correctAnswer: 1,
    fact: "Naval commander John Paul Jones reportedly said this during a naval battle in 1779.",
    category: "Military History"
  },
  {
    question: "What was the first American military submarine?",
    options: ["Turtle", "Monitor", "Nautilus", "Holland"],
    correctAnswer: 0,
    fact: "The Turtle was a hand-powered submarine used during the American Revolution in 1776.",
    category: "Military History"
  },
  {
    question: "What was the USS Constitution's nickname?",
    options: ["Old Glory", "Old Ironsides", "The Eagle", "Liberty Ship"],
    correctAnswer: 1,
    fact: "USS Constitution earned the nickname 'Old Ironsides' during the War of 1812 when cannonballs appeared to bounce off her strong hull.",
    category: "Military History"
  },
  {
    question: "When was the Pentagon completed?",
    options: ["1941", "1943", "1945", "1950"],
    correctAnswer: 1,
    fact: "The Pentagon was completed on January 15, 1943, and remains the world's largest office building.",
    category: "Military History"
  },
  {
    question: "What does NATO stand for?",
    options: ["North Atlantic Treaty Organization", "National Army Training Operation", "Naval Air Tactical Operations", "North American Trade Organization"],
    correctAnswer: 0,
    fact: "NATO (North Atlantic Treaty Organization) was formed in 1949 as a collective defense alliance.",
    category: "Military History"
  },
  {
    question: "What was the first war America fought after independence?",
    options: ["War of 1812", "Barbary Wars", "Mexican-American War", "Civil War"],
    correctAnswer: 1,
    fact: "The Barbary Wars (1801-1805, 1815) against North African pirates were America's first foreign wars.",
    category: "Military History"
  },
  {
    question: "What was the Monitor vs. Merrimack?",
    options: ["Army battle", "First ironclad ship battle", "Air battle", "Submarine engagement"],
    correctAnswer: 1,
    fact: "The Battle of Hampton Roads (1862) featured the first engagement between ironclad warships, the Monitor and the Merrimack (CSS Virginia).",
    category: "Military History"
  },
  {
    question: "What was the Zimmermann Telegram?",
    options: ["Peace offer", "German proposal to Mexico", "Battle plan", "Surrender document"],
    correctAnswer: 1,
    fact: "The Zimmermann Telegram was Germany's secret proposal to Mexico to join WWI against the U.S., helping push America into the war.",
    category: "Military History"
  },
  {
    question: "What was the Cold War?",
    options: ["War in Arctic", "Political/military tension with Soviet Union", "Winter conflict", "Economic competition"],
    correctAnswer: 1,
    fact: "The Cold War (1947-1991) was a period of geopolitical tension between the U.S. and Soviet Union.",
    category: "Military History"
  },
  {
    question: "What was the Berlin Airlift?",
    options: ["Evacuation", "Supply operation to blockaded Berlin", "Military exercise", "Reconnaissance mission"],
    correctAnswer: 1,
    fact: "The Berlin Airlift (1948-1949) supplied West Berlin by air after the Soviet Union blockaded the city.",
    category: "Military History"
  },
  {
    question: "What was Operation Desert Storm?",
    options: ["Training exercise", "Gulf War combat operation", "Peacekeeping mission", "Humanitarian aid"],
    correctAnswer: 1,
    fact: "Operation Desert Storm was the 1991 combat phase of the Gulf War to liberate Kuwait from Iraqi occupation.",
    category: "Military History"
  },
  {
    question: "What is Arlington National Cemetery?",
    options: ["Museum", "Military burial ground", "Memorial park", "Historic site"],
    correctAnswer: 1,
    fact: "Arlington National Cemetery is the nation's most prestigious military burial ground, established in 1864.",
    category: "Military History"
  },
  {
    question: "What is the Tomb of the Unknown Soldier guarded by?",
    options: ["Marines", "The Old Guard", "Navy SEALs", "Secret Service"],
    correctAnswer: 1,
    fact: "The 3rd U.S. Infantry Regiment, known as 'The Old Guard,' guards the Tomb of the Unknown Soldier 24/7/365.",
    category: "Military History"
  },
  {
    question: "How long is a sentinel's walk at the Tomb of the Unknown Soldier?",
    options: ["15 steps", "21 steps", "30 steps", "50 steps"],
    correctAnswer: 1,
    fact: "Sentinels take exactly 21 steps during their walk, symbolizing the 21-gun salute, the highest honor.",
    category: "Military History"
  },
  {
    question: "What does MIA stand for?",
    options: ["Military in Action", "Missing in Action", "Medical Injury Assessment", "Mission in Afghanistan"],
    correctAnswer: 1,
    fact: "MIA (Missing in Action) refers to military personnel whose whereabouts are unknown, often in combat zones.",
    category: "Military History"
  },
  {
    question: "What does KIA stand for?",
    options: ["Known in Action", "Killed in Action", "Kept in Area", "Korean Infantry Association"],
    correctAnswer: 1,
    fact: "KIA (Killed in Action) refers to military personnel who died during combat operations.",
    category: "Military History"
  },
  {
    question: "What is the oldest active U.S. military installation?",
    options: ["Fort Hood", "West Point", "Fort Leavenworth", "Presidio"],
    correctAnswer: 1,
    fact: "West Point, established in 1778, is the oldest continuously occupied military post in the United States.",
    category: "Military History"
  },
  {
    question: "What was Iwo Jima famous for?",
    options: ["Naval battle", "Marine Corps flag-raising", "Submarine base", "Peace talks"],
    correctAnswer: 1,
    fact: "Iwo Jima is famous for the iconic Marine Corps flag-raising photo on Mount Suribachi in 1945.",
    category: "Military History"
  },
  {
    question: "What does the American flag folded into a triangle represent?",
    options: ["Three branches", "Tricorn hat", "Holy Trinity", "Three wars"],
    correctAnswer: 1,
    fact: "The triangular fold of the American flag is said to represent the tricorn hats worn by colonial soldiers.",
    category: "Military History"
  },
  {
    question: "How many times is the flag folded in a military ceremony?",
    options: ["7", "10", "13", "21"],
    correctAnswer: 2,
    fact: "The American flag is folded exactly 13 times during military ceremonies, each fold having symbolic meaning.",
    category: "Military History"
  },
  {
    question: "What is the significance of a 21-gun salute?",
    options: ["21 battles", "Highest military honor", "21 states", "21-year tradition"],
    correctAnswer: 1,
    fact: "The 21-gun salute is the highest honor, reserved for national holidays, presidents, and foreign dignitaries.",
    category: "Military History"
  },
  {
    question: "What is 'Reveille'?",
    options: ["Bedtime call", "Morning wake-up call", "Mealtime", "Flag ceremony"],
    correctAnswer: 1,
    fact: "Reveille is the bugle call played at sunrise to wake military personnel and begin the day.",
    category: "Military History"
  },
  {
    question: "What is 'Taps' traditionally played for?",
    options: ["Wake up", "Lights out and military funerals", "Meals", "Ceremonies"],
    correctAnswer: 1,
    fact: "Taps is played at dusk, to signal lights out, and at military funerals and memorial services.",
    category: "Military History"
  },
  {
    question: "What is the oldest continuously serving regiment in the U.S. Army?",
    options: ["1st Infantry", "3rd Infantry (The Old Guard)", "82nd Airborne", "101st Airborne"],
    correctAnswer: 1,
    fact: "The 3rd U.S. Infantry Regiment, 'The Old Guard,' founded in 1784, is the oldest active infantry unit in the Army.",
    category: "Military History"
  },
  {
    question: "What is the purpose of dog tags?",
    options: ["Pet identification", "Identification of service members", "Security clearance", "Unit assignment"],
    correctAnswer: 1,
    fact: "Dog tags are identification tags worn by military personnel for identification in case of injury or death.",
    category: "Military History"
  },
  {
    question: "What is AWOL?",
    options: ["Award of Leadership", "Absent Without Leave", "Always Working On Leave", "Army Warrant Officer List"],
    correctAnswer: 1,
    fact: "AWOL (Absent Without Leave) is when a service member is absent from duty without permission.",
    category: "Military History"
  },
  {
    question: "What is the difference between AWOL and desertion?",
    options: ["No difference", "Desertion is longer absence with intent not to return", "AWOL is worse", "Desertion is only in wartime"],
    correctAnswer: 1,
    fact: "Desertion is absence with the intent to remain away permanently, while AWOL is temporary unauthorized absence.",
    category: "Military History"
  },
  {
    question: "What is the U.S. military's phonetic alphabet called?",
    options: ["Military alphabet", "NATO phonetic alphabet", "Army code", "Radio alphabet"],
    correctAnswer: 1,
    fact: "The NATO phonetic alphabet (Alpha, Bravo, Charlie, etc.) is used for clear radio communication.",
    category: "Military History"
  },
  {
    question: "What does 'Oscar Mike' mean in military terms?",
    options: ["Officer missing", "On the move", "Operation complete", "Order received"],
    correctAnswer: 1,
    fact: "'Oscar Mike' uses the phonetic alphabet for 'OM,' meaning 'On the Move' or 'On Mission.'",
    category: "Military History"
  },

  // Gulf War & Recent Conflicts (20 questions)
  {
    question: "When did the Gulf War begin?",
    options: ["1989", "1990", "1991", "1992"],
    correctAnswer: 1,
    fact: "The Gulf War began on August 2, 1990, when Iraq invaded Kuwait.",
    category: "Gulf War"
  },
  {
    question: "What was the air campaign of the Gulf War called?",
    options: ["Operation Desert Shield", "Operation Desert Storm", "Operation Iraqi Freedom", "Operation Enduring Freedom"],
    correctAnswer: 1,
    fact: "Operation Desert Storm was the combat phase, beginning with an intense air campaign in January 1991.",
    category: "Gulf War"
  },
  {
    question: "What was Operation Desert Shield?",
    options: ["Air campaign", "Buildup and defensive phase", "Ground invasion", "Naval blockade"],
    correctAnswer: 1,
    fact: "Operation Desert Shield was the buildup of forces and defensive phase before Operation Desert Storm.",
    category: "Gulf War"
  },
  {
    question: "How long did the ground war in Desert Storm last?",
    options: ["24 hours", "100 hours", "1 week", "1 month"],
    correctAnswer: 1,
    fact: "The ground campaign of Desert Storm lasted only 100 hours, from February 24-28, 1991.",
    category: "Gulf War"
  },
  {
    question: "Who commanded coalition forces in the Gulf War?",
    options: ["Colin Powell", "Norman Schwarzkopf", "Tommy Franks", "David Petraeus"],
    correctAnswer: 1,
    fact: "General Norman Schwarzkopf commanded coalition forces during Operations Desert Shield and Desert Storm.",
    category: "Gulf War"
  },
  {
    question: "What were Scud missiles?",
    options: ["U.S. weapons", "Iraqi ballistic missiles", "Anti-aircraft guns", "Naval weapons"],
    correctAnswer: 1,
    fact: "Scud missiles were Soviet-made ballistic missiles used by Iraq against coalition forces and Israel.",
    category: "Gulf War"
  },
  {
    question: "What was the 'Highway of Death'?",
    options: ["Dangerous road", "Retreating Iraqi convoy destroyed", "Supply route", "Invasion path"],
    correctAnswer: 1,
    fact: "The 'Highway of Death' was the result of coalition air attacks on retreating Iraqi forces leaving Kuwait.",
    category: "Gulf War"
  },
  {
    question: "What syndrome affected some Gulf War veterans?",
    options: ["Post-traumatic stress", "Gulf War Syndrome", "Combat fatigue", "Desert fever"],
    correctAnswer: 1,
    fact: "Gulf War Syndrome refers to unexplained illnesses affecting some veterans, possibly from chemical exposure.",
    category: "Gulf War"
  },
  {
    question: "When did Operation Iraqi Freedom begin?",
    options: ["2001", "2002", "2003", "2004"],
    correctAnswer: 2,
    fact: "Operation Iraqi Freedom began on March 20, 2003, with the invasion of Iraq.",
    category: "Gulf War"
  },
  {
    question: "When did Operation Enduring Freedom in Afghanistan begin?",
    options: ["2000", "2001", "2002", "2003"],
    correctAnswer: 1,
    fact: "Operation Enduring Freedom began on October 7, 2001, in response to the 9/11 terrorist attacks.",
    category: "Gulf War"
  },
  {
    question: "What happened on September 11, 2001?",
    options: ["Pearl Harbor", "Terrorist attacks on U.S.", "Gulf War start", "Berlin Wall fall"],
    correctAnswer: 1,
    fact: "September 11, 2001, saw coordinated terrorist attacks on the World Trade Center and Pentagon, killing nearly 3,000 people.",
    category: "Gulf War"
  },
  {
    question: "What is PTSD?",
    options: ["Training program", "Post-Traumatic Stress Disorder", "Promotion standard", "Physical test"],
    correctAnswer: 1,
    fact: "PTSD (Post-Traumatic Stress Disorder) is a mental health condition triggered by traumatic events, common among combat veterans.",
    category: "Gulf War"
  },
  {
    question: "What are IEDs?",
    options: ["Infantry equipment", "Improvised Explosive Devices", "Intelligence evaluation documents", "Infantry engagement drills"],
    correctAnswer: 1,
    fact: "IEDs (Improvised Explosive Devices) were makeshift bombs widely used against coalition forces in Iraq and Afghanistan.",
    category: "Gulf War"
  },
  {
    question: "What was the 'Surge' in Iraq?",
    options: ["Initial invasion", "Troop increase in 2007", "Withdrawal", "Air campaign"],
    correctAnswer: 1,
    fact: "The 'Surge' was the deployment of additional U.S. troops to Iraq in 2007 to improve security.",
    category: "Gulf War"
  },
  {
    question: "When did the U.S. officially end combat operations in Iraq?",
    options: ["2008", "2010", "2011", "2014"],
    correctAnswer: 2,
    fact: "U.S. combat operations in Iraq officially ended on August 31, 2010, with full withdrawal in December 2011.",
    category: "Gulf War"
  },
  {
    question: "What is the Global War on Terror?",
    options: ["WWII campaign", "Military campaigns after 9/11", "Training operation", "Peacekeeping mission"],
    correctAnswer: 1,
    fact: "The Global War on Terror refers to U.S. military campaigns following the September 11 attacks.",
    category: "Gulf War"
  },
  {
    question: "What special operations raid killed Osama bin Laden?",
    options: ["Operation Red Wings", "Operation Neptune Spear", "Operation Anaconda", "Operation Phantom Fury"],
    correctAnswer: 1,
    fact: "Operation Neptune Spear was the Navy SEAL raid on May 2, 2011, that killed Osama bin Laden in Pakistan.",
    category: "Gulf War"
  },
  {
    question: "What were MRAPs?",
    options: ["Missiles", "Mine-Resistant Ambush Protected vehicles", "Radio systems", "Medical supplies"],
    correctAnswer: 1,
    fact: "MRAPs were heavily armored vehicles designed to protect troops from IEDs and ambushes.",
    category: "Gulf War"
  },
  {
    question: "What is the difference between Iraq and Afghanistan wars?",
    options: ["No difference", "Different regions and objectives", "Same conflict", "Only timing"],
    correctAnswer: 1,
    fact: "The Afghanistan war targeted al-Qaeda and Taliban, while the Iraq war focused on removing Saddam Hussein's regime.",
    category: "Gulf War"
  },
  {
    question: "What were 'Green Zones'?",
    options: ["Training areas", "Secured areas in Iraq", "Agricultural zones", "Safe countries"],
    correctAnswer: 1,
    fact: "The Green Zone in Baghdad was a highly fortified area housing coalition forces and Iraqi government.",
    category: "Gulf War"
  },

  // Women in Military (15 questions)
  {
    question: "When were women officially allowed to serve in the military?",
    options: ["WWI", "WWII", "Vietnam", "Always allowed"],
    correctAnswer: 1,
    fact: "Women were officially allowed to serve in the military starting in WWII with organizations like the WACs and WAVES.",
    category: "Women in Military"
  },
  {
    question: "What does WAC stand for?",
    options: ["Women's Army Corps", "Women's Aviation Command", "Women's Artillery Command", "War Administration Corps"],
    correctAnswer: 0,
    fact: "The Women's Army Corps (WAC) was the women's branch of the U.S. Army during WWII.",
    category: "Women in Military"
  },
  {
    question: "What does WAVES stand for?",
    options: ["Women's Aviation Volunteer Emergency Service", "Women Accepted for Volunteer Emergency Service", "Women's Army Volunteer Enlisted Service", "War Aid Volunteer Emergency Service"],
    correctAnswer: 1,
    fact: "WAVES (Women Accepted for Volunteer Emergency Service) was the women's branch of the Naval Reserve during WWII.",
    category: "Women in Military"
  },
  {
    question: "When were women allowed in combat roles?",
    options: ["1948", "1975", "2013", "Always allowed"],
    correctAnswer: 2,
    fact: "The ban on women in combat roles was officially lifted in 2013, opening all military positions to women.",
    category: "Women in Military"
  },
  {
    question: "Who was the first woman to graduate from a U.S. service academy?",
    options: ["In 1976", "In 1980", "In 1990", "In 2000"],
    correctAnswer: 0,
    fact: "In 1976, the first women graduated from the service academies when they were opened to female cadets.",
    category: "Women in Military"
  },
  {
    question: "Who was the first female four-star general?",
    options: ["Ann E. Dunwoody", "Lori Robinson", "Janet Wolfenbarger", "Michelle Howard"],
    correctAnswer: 0,
    fact: "General Ann E. Dunwoody became the first female four-star general in the U.S. military in 2008.",
    category: "Women in Military"
  },
  {
    question: "When did women first fly combat missions?",
    options: ["WWII", "Vietnam", "Gulf War", "Iraq War"],
    correctAnswer: 2,
    fact: "Women first flew combat missions during the Gulf War in 1991.",
    category: "Women in Military"
  },
  {
    question: "When were women allowed to serve on Navy combat ships?",
    options: ["1978", "1986", "1994", "2000"],
    correctAnswer: 2,
    fact: "Women were allowed to serve on combat ships starting in 1994 when the combat exclusion policy was lifted for Navy vessels.",
    category: "Women in Military"
  },
  {
    question: "Who was the first woman to command a Navy warship?",
    options: ["Commander Kathleen McGrath", "Admiral Michelle Howard", "Captain Rosemary Mariner", "Commander Maureen Farren"],
    correctAnswer: 0,
    fact: "Commander Kathleen McGrath became the first woman to command a Navy warship, USS Jarrett, in 1998.",
    category: "Women in Military"
  },
  {
    question: "When did the first women graduate from Army Ranger School?",
    options: ["2010", "2013", "2015", "2018"],
    correctAnswer: 2,
    fact: "In 2015, Captain Kristen Griest and First Lieutenant Shaye Haver became the first women to graduate from Army Ranger School.",
    category: "Women in Military"
  },
  {
    question: "What percentage of the military is female today?",
    options: ["5%", "10%", "17%", "25%"],
    correctAnswer: 2,
    fact: "Women make up approximately 17% of the active-duty military as of recent years.",
    category: "Women in Military"
  },
  {
    question: "Who was the first female fighter pilot?",
    options: ["Kara Hultgreen", "Jeannie Leavitt", "Kelly Flinn", "Martha McSally"],
    correctAnswer: 1,
    fact: "Lieutenant Colonel Jeannie Leavitt became the Air Force's first female fighter pilot in 1993.",
    category: "Women in Military"
  },
  {
    question: "Who was the first woman to earn the Silver Star since WWII?",
    options: ["Monica Brown", "Leigh Ann Hester", "Mary Edwards Walker", "Jessica Lynch"],
    correctAnswer: 1,
    fact: "Sergeant Leigh Ann Hester earned the Silver Star in 2005 for heroism in Iraq, the first woman since WWII.",
    category: "Women in Military"
  },
  {
    question: "When were women allowed to serve in submarines?",
    options: ["2000", "2010", "2015", "2020"],
    correctAnswer: 1,
    fact: "Women were allowed to serve on submarines starting in 2010, with the first female officers joining in 2011.",
    category: "Women in Military"
  },
  {
    question: "Who was the only woman to receive the Medal of Honor?",
    options: ["Harriet Tubman", "Clara Barton", "Mary Edwards Walker", "Florence Nightingale"],
    correctAnswer: 2,
    fact: "Dr. Mary Edwards Walker is the only woman to receive the Medal of Honor, for her service as a Civil War surgeon.",
    category: "Women in Military"
  },

  // Notable Veterans (25 questions)
  {
    question: "Which president served as Supreme Allied Commander in WWII?",
    options: ["Harry Truman", "Dwight Eisenhower", "John F. Kennedy", "Gerald Ford"],
    correctAnswer: 1,
    fact: "Dwight D. Eisenhower was Supreme Allied Commander in Europe during WWII before becoming the 34th President.",
    category: "Notable Veterans"
  },
  {
    question: "Which president was a PT boat commander in WWII?",
    options: ["John F. Kennedy", "Lyndon Johnson", "Richard Nixon", "Gerald Ford"],
    correctAnswer: 0,
    fact: "JFK commanded PT-109 in the Pacific, earning the Navy and Marine Corps Medal for heroism.",
    category: "Notable Veterans"
  },
  {
    question: "Which president was a naval aviator in WWII?",
    options: ["Harry Truman", "Gerald Ford", "Jimmy Carter", "Ronald Reagan"],
    correctAnswer: 1,
    fact: "Gerald Ford served as a naval aviator in WWII aboard the aircraft carrier USS Monterey.",
    category: "Notable Veterans"
  },
  {
    question: "Which president earned a Purple Heart?",
    options: ["Dwight Eisenhower", "John F. Kennedy", "Lyndon Johnson", "Richard Nixon"],
    correctAnswer: 1,
    fact: "John F. Kennedy earned the Purple Heart after PT-109 was rammed and sunk by a Japanese destroyer.",
    category: "Notable Veterans"
  },
  {
    question: "Which famous actor served in the Marines and earned a Purple Heart on Iwo Jima?",
    options: ["John Wayne", "Jimmy Stewart", "Lee Marvin", "Clark Gable"],
    correctAnswer: 2,
    fact: "Lee Marvin was wounded and earned a Purple Heart during the Battle of Saipan in WWII.",
    category: "Notable Veterans"
  },
  {
    question: "Which actor flew 20 combat missions as a bomber pilot in WWII?",
    options: ["Clark Gable", "James Stewart", "Henry Fonda", "Ronald Reagan"],
    correctAnswer: 1,
    fact: "James Stewart flew 20 combat missions over Europe as a B-24 bomber pilot and reached the rank of Brigadier General.",
    category: "Notable Veterans"
  },
  {
    question: "Which Star Wars actor served in the Air Force during the Korean War?",
    options: ["Harrison Ford", "Mark Hamill", "James Earl Jones", "Alec Guinness"],
    correctAnswer: 2,
    fact: "James Earl Jones (voice of Darth Vader) served as a Ranger-qualified officer in the U.S. Army during the Korean War.",
    category: "Notable Veterans"
  },
  {
    question: "Which children's TV host was a Marine sniper in Vietnam?",
    options: ["Fred Rogers", "Bob Keeshan", "Bob Ross", "LeVar Burton"],
    correctAnswer: 1,
    fact: "Bob Keeshan (Captain Kangaroo) did serve in the Marines, though not as a sniper or in combat.",
    category: "Notable Veterans"
  },
  {
    question: "Which famous painter and TV host served in the Air Force?",
    options: ["Bob Ross", "Andy Warhol", "Norman Rockwell", "Jackson Pollock"],
    correctAnswer: 0,
    fact: "Bob Ross served 20 years in the Air Force, reaching the rank of Master Sergeant before becoming a beloved TV painter.",
    category: "Notable Veterans"
  },
  {
    question: "Which famous author served in WWI and was wounded?",
    options: ["F. Scott Fitzgerald", "Ernest Hemingway", "John Steinbeck", "William Faulkner"],
    correctAnswer: 1,
    fact: "Ernest Hemingway served as an ambulance driver in WWI and was severely wounded in Italy.",
    category: "Notable Veterans"
  },
  {
    question: "Which Supreme Court Justice was wounded on Iwo Jima?",
    options: ["Earl Warren", "William Rehnquist", "John Paul Stevens", "Antonin Scalia"],
    correctAnswer: 2,
    fact: "Justice John Paul Stevens served in the Navy during WWII and earned a Bronze Star.",
    category: "Notable Veterans"
  },
  {
    question: "Which baseball legend was a Marine fighter pilot?",
    options: ["Joe DiMaggio", "Ted Williams", "Mickey Mantle", "Yogi Berra"],
    correctAnswer: 1,
    fact: "Ted Williams served as a Marine fighter pilot in WWII and Korea, flying 39 combat missions in Korea.",
    category: "Notable Veterans"
  },
  {
    question: "Which baseball player served as a Navy frogman in WWII?",
    options: ["Yogi Berra", "Jackie Robinson", "Hank Aaron", "Willie Mays"],
    correctAnswer: 0,
    fact: "Yogi Berra served in the Navy during WWII and participated in the D-Day invasion at Normandy.",
    category: "Notable Veterans"
  },
  {
    question: "Which heavyweight boxing champion served in WWII?",
    options: ["Muhammad Ali", "Joe Louis", "Rocky Marciano", "Mike Tyson"],
    correctAnswer: 1,
    fact: "Joe Louis served in the Army during WWII and participated in morale-boosting exhibitions for troops.",
    category: "Notable Veterans"
  },
  {
    question: "Which astronaut was a Naval aviator and flew combat missions in Korea?",
    options: ["Neil Armstrong", "Buzz Aldrin", "John Glenn", "All of these"],
    correctAnswer: 3,
    fact: "Neil Armstrong, John Glenn, and many other astronauts were combat pilots before joining the space program.",
    category: "Notable Veterans"
  },
  {
    question: "Who was the first American in space and a Marine pilot?",
    options: ["Neil Armstrong", "Buzz Aldrin", "John Glenn", "Alan Shepard"],
    correctAnswer: 3,
    fact: "Alan Shepard, a Naval aviator, became the first American in space in 1961.",
    category: "Notable Veterans"
  },
  {
    question: "Which Star Trek actor served in the Army Air Forces in WWII?",
    options: ["Leonard Nimoy", "William Shatner", "James Doohan", "DeForest Kelley"],
    correctAnswer: 2,
    fact: "James Doohan (Scotty) stormed Juno Beach on D-Day and was wounded, losing a finger from friendly fire.",
    category: "Notable Veterans"
  },
  {
    question: "Which country music star served in the Army?",
    options: ["Johnny Cash", "Willie Nelson", "Kris Kristofferson", "All of these"],
    correctAnswer: 2,
    fact: "Kris Kristofferson was an Army Ranger and helicopter pilot who served in Germany.",
    category: "Notable Veterans"
  },
  {
    question: "Which TV host served as a Navy SEAL?",
    options: ["Steve Harvey", "Montel Williams", "Pat Sajak", "Jesse Ventura"],
    correctAnswer: 3,
    fact: "Jesse Ventura served in the Navy during the Vietnam era as part of the Underwater Demolition Teams, precursor to SEALs.",
    category: "Notable Veterans"
  },
  {
    question: "Which talk show host served in the Marine Corps?",
    options: ["Montel Williams", "Drew Carey", "Steve Harvey", "Both A and B"],
    correctAnswer: 3,
    fact: "Both Montel Williams (Navy/Marines) and Drew Carey (Marines) served in the military.",
    category: "Notable Veterans"
  },
  {
    question: "Which famous director served in WWII?",
    options: ["Steven Spielberg", "Frank Capra", "Martin Scorsese", "George Lucas"],
    correctAnswer: 1,
    fact: "Frank Capra created the 'Why We Fight' documentary series for the Army during WWII.",
    category: "Notable Veterans"
  },
  {
    question: "Which senator was a Navy pilot and POW in Vietnam?",
    options: ["John Kerry", "John McCain", "Bob Dole", "Daniel Inouye"],
    correctAnswer: 1,
    fact: "John McCain was a Navy pilot who was shot down and held as a POW in Vietnam for over 5 years.",
    category: "Notable Veterans"
  },
  {
    question: "Which senator lost an arm in WWII combat?",
    options: ["John McCain", "Bob Dole", "John Kerry", "Max Cleland"],
    correctAnswer: 1,
    fact: "Bob Dole was severely wounded in Italy during WWII, losing the use of his right arm.",
    category: "Notable Veterans"
  },
  {
    question: "Which senator received the Medal of Honor in WWII?",
    options: ["John Glenn", "Daniel Inouye", "Bob Kerrey", "John McCain"],
    correctAnswer: 1,
    fact: "Senator Daniel Inouye received the Medal of Honor for his heroism in Italy during WWII, where he lost his right arm.",
    category: "Notable Veterans"
  },
  {
    question: "Which Jeopardy! host served in the Army?",
    options: ["Alex Trebek", "Pat Sajak", "Ken Jennings", "None"],
    correctAnswer: 1,
    fact: "Pat Sajak (Wheel of Fortune) served in the Army in Vietnam as a disc jockey for Armed Forces Radio.",
    category: "Notable Veterans"
  }
];

// Function to get random questions
export function getRandomQuestions(count: number): Question[] {
  const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
