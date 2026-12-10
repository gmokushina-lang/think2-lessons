export const storyCharacters=[
 {id:'mia',name:'Mia',portrait:0,pronoun:'she',sentences:['Mia sent her final science project to the wrong email address.','Her teacher did not receive it before the deadline.','Mia sent it again the next day, but it was too late.']},
 {id:'leo',name:'Leo',portrait:1,pronoun:'he',sentences:['This week, Leo has washed the dishes and cleaned the kitchen.','He has also taken out the rubbish.','His parents are pleased with his help.']},
 {id:'zoe',name:'Zoe',portrait:2,pronoun:'she',sentences:['Zoe wanted a weekend job at a bookshop.','She had an interview on Saturday.','The manager offered her the job, and she starts next week.']},
 {id:'ben',name:'Ben',portrait:3,pronoun:'he',sentences:['Ben put his house keys in his jacket pocket.','When he got home, the pocket was empty.','He looked everywhere but could not find the keys.']},
 {id:'ana',name:'Ana',portrait:4,pronoun:'she',sentences:['Ana chose to give a short speech in front of 200 people.','She was nervous and knew she might forget her words.','She decided to try anyway.']},
 {id:'sam',name:'Sam',portrait:5,pronoun:'he',sentences:['Sam invited four classmates to make music together.','They chose a band name and meet every Friday.','Sam plays the guitar in their new band.']}
];
export function adaptCharacterInterview(lesson){const s=lesson.screens.find(x=>x.kind==='interview');
 s.originalInstruction=s.instruction;
 s.title='Who fits the phrase?';s.instruction='Read the stories. Choose a character and show why.';
 s.source='SB p.17 · ex.9 · one-to-one adaptation';
 s.characters=storyCharacters;
 const candidates=[['leo','mia','ben'],['zoe','ana','leo'],['zoe','mia','sam'],['mia','ben','ana'],['sam','ana','zoe'],['ben','leo','sam']];
 s.storyMatches=storyCharacters.map((p,i)=>({answer:p.id,candidates:candidates[i]}));
 s.stageAim='Recognise the six original collocations in short fictional contexts, select textual evidence, and explain a match using Present Perfect plus a Past Simple detail where appropriate.';
 s.interaction='Individual reading and choice → teacher–learner explanation; no classroom mingling or personal disclosure.';
 s.notes='This is the one-to-one character adaptation explicitly requested by the user. Keep all six original ex.9 phrases in their original order. Each item displays three fictional characters, each with exactly three short story sentences. The six target matches are unique within this set. Set the phrase first; allow silent reading and a choice without interrupting. The learner can choose a name or click a sentence as evidence. Highlighting records her idea, not automatic correctness. Ask “Why this person?” and elicit “Mia has made a big mistake. She sent …” or the simpler “I think it’s Mia because …”. If she is quiet: point → hear a model → echo → finish one short stem. Accept an evidence quote as a first response, then invite a short explanation. Reveal the teacher key only after an attempt. Allow justified alternative interpretations; the public-speaking story illustrates a social/emotional risk, not physical danger. Do not ask for the learner’s private mistakes, losses, jobs or risks. Optional notes are not compulsory. The Who?/Details table records character choices and evidence. These stories are Teaching & Joy material, not text or factual characters from the Student’s Book.';
 s.icq='Are you looking for a classmate or a person in the stories? — A story character. How many people do you choose for the phrase? — One. What shows why? — A sentence or detail from the story.';
 s.ccq='Mia: Was the first email address correct? — No. Leo: Has he helped with jobs at home this week? — Yes. Zoe: Has someone offered her work? — Yes. Ben: Can he find his important keys? — No. Ana: Was there a chance the speech could go wrong? — Yes. Sam: Is he making music alone? — No; they have a band.';
 s.answers='1 Mia — sent her project to the wrong address (made a big mistake). 2 Leo — washed dishes, cleaned the kitchen and taken out rubbish this week (done some chores). 3 Zoe — the manager offered her the bookshop job (got a job). 4 Ben — cannot find his house keys (lost something important). 5 Ana — chose to speak to 200 people despite the chance of forgetting her words (taken a big risk). 6 Sam — brought classmates together into a band (formed a group). Accept equivalent source-supported explanations.';
 s.support='Keep the phrase and short story visible. Use “I think it’s … because …” and “… has … . He/She …” as optional response routes. Teacher can model a short clause after the learner has chosen. A full personal answer is not required.';
 s.challenge='Ask a Past Simple follow-up about the chosen story: What happened? What did she/he do? Ask why one of the other stories does not fit, without adding a new personal interview.';
 s.problems='Do not confuse the evidence highlight with automatic grading. For the risk item, explain that risk can be social: Ana could forget her words in front of an audience. If another interpretation is plausible, discuss the story evidence rather than rejecting the learner mechanically. The chores story deliberately retains this week.';
 s.feedback='Ask for the story clue first, then the full collocation. Briefly recast the auxiliary or participle only after meaning is clear. Note actual useful language and errors for the existing delayed-feedback stage.';
 s.extension='Teaching & Joy one-to-one adaptation requested by the user: original six ex.9 target phrases retained; fictional stories, character portraits, matching and evidence selection added. No classroom mingling is required.';
 s.learnerAction='Read three short stories, choose one character, select a supporting sentence and explain the match orally or with optional notes.';
 return lesson;
}
