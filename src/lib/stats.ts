import familyCounts from "../../content/family/counts.json";
import { ALL_PACK_WORDS } from "./word-packs";
import { ALL_TIPS, ALL_TIP_CATS } from "./study-tips-all";
import { IDIOMS } from "./idioms";
import { PHRASAL_VERBS } from "./phrasal-verbs";
import { CONFUSING_PAIRS } from "./confusing-words";
import { TENSES12 } from "./tenses12";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { MISTAKES } from "./mistakes";
import { COLLOCATIONS } from "./collocations";
import { PREPOSITIONS } from "./prepositions";
import { LINKING_WORDS } from "./linking-words";
import { VERB_PATTERNS } from "./verb-patterns";
import { SENTENCE_BUILDERS } from "./sentence-builders";
import { WORD_FORMS } from "./word-formation";
import { SPELLING_ITEMS } from "./spelling";
import { MINIMAL_PAIRS } from "./minimal-pairs";
import { WRITING_TEMPLATES } from "./writing-templates";
import { READING_PASSAGES } from "./reading-passages";
import { GRAMMAR_CARDS } from "./grammar-plus";
import { SITUATIONS } from "./situations";
import { ESSENTIAL_PHRASES } from "./essential-phrases";
import { MORE_PHRASES } from "./essential-phrases-more";
import { MORE2_PHRASES } from "./essential-phrases-more2";
import { MORE3_PHRASES } from "./essential-phrases-more3";
import { MORE4_PHRASES } from "./essential-phrases-more4";
import { MORE5_PHRASES } from "./essential-phrases-more5";
import { MORE6_PHRASES } from "./essential-phrases-more6";
import { WRITING_PROMPTS } from "./writing";
import { US_UK_ITEMS } from "./us-vs-uk";
import { CONNECTED_ITEMS } from "./connected-speech";
import { ACADEMIC_WORDS } from "./academic-words";
import { CAN_DO_MISSIONS } from "./can-do";
import { ROLEPLAYS_ALL } from "./roleplay";
import { SMALL_TALK } from "./small-talk";
import { FUNCTIONS } from "./functions";
import { STRESS_RULES } from "./stress-rules";
import { METHODS } from "./methods";
import { COURSE_STEPS, COURSE_STAGES } from "./course";
import { CORE_WORDS } from "./core-words";
import { EXAM_LEVELS } from "./mock-exams";
import { TRANSFORM_ITEMS } from "./transform";
import { TIPS_STRATEGIES } from "./tips-strategies";
import { HOMOPHONES } from "./homophones";
import { COLORING_SCENES } from "./coloring-scenes";
import { VIDEO_LESSONS, VIDEO_TOTAL_STEPS } from "./video-lessons";
import { KIDS_ALPHABET, KIDS_NUMBERS, KIDS_ORDINALS, KIDS_COLORS, KIDS_DAYS, KIDS_MONTHS, KIDS_SHAPES, KIDS_FAMILY, KIDS_PHRASES, KIDS_POEMS } from "./kids";

function compute() {
  const { books, lessons, stories, bookWords, questions, practiceSentences, dictationSentences, translateSentences, worksheetSources } = familyCounts;
  return {
    books,
    lessons,
    stories,
    bookWords,
    packWords: ALL_PACK_WORDS.length,
    words: bookWords + ALL_PACK_WORDS.length,
    questions,
    tips: ALL_TIPS.length,
    tipCats: ALL_TIP_CATS.length,
    strategies: TIPS_STRATEGIES.length,
    idioms: IDIOMS.length,
    idiomsPhrasal: IDIOMS.filter((i) => i.kind === "فعل عبارتی").length,
    phrasalVerbs: PHRASAL_VERBS.length,
    phrasalAll: PHRASAL_VERBS.length + IDIOMS.filter((i) => i.kind === "فعل عبارتی").length,
    confusingPairs: CONFUSING_PAIRS.length,
    tenses: TENSES12.length,
    irregular: IRREGULAR_VERBS.length,
    mistakes: MISTAKES.length,
    collocations: COLLOCATIONS.length,
    prepositions: PREPOSITIONS.length,
    linkingWords: LINKING_WORDS.length,
    verbPatterns: VERB_PATTERNS.length,
    sentenceBuilders: SENTENCE_BUILDERS.length,
    wordForms: WORD_FORMS.length,
    spelling: SPELLING_ITEMS.length,
    minimalPairs: MINIMAL_PAIRS.length,
    homophones: HOMOPHONES.length,
    writingTemplates: WRITING_TEMPLATES.length,
    readingPassages: READING_PASSAGES.length,
    readingQuestions: READING_PASSAGES.reduce((n, p) => n + p.questions.length, 0),
    grammarCards: GRAMMAR_CARDS.length,
    situations: SITUATIONS.length,
    situationLines: SITUATIONS.reduce((n, s) => n + s.lines.length, 0),
    phrases: ESSENTIAL_PHRASES.length + MORE_PHRASES.length + MORE2_PHRASES.length + MORE3_PHRASES.length + MORE4_PHRASES.length + MORE5_PHRASES.length + MORE6_PHRASES.length,
    writing: WRITING_PROMPTS.length,
    usUk: US_UK_ITEMS.length,
    connectedSpeech: CONNECTED_ITEMS.length,
    academicWords: ACADEMIC_WORDS.length,
    missions: CAN_DO_MISSIONS.length,
    roleplays: ROLEPLAYS_ALL.length,
    practiceSentences,
    dictationSentences,
    translateSentences,
    worksheetSources,
    coreWords: CORE_WORDS.length,
    speakingSentences: practiceSentences,
    examLevels: EXAM_LEVELS.length,
    transformItems: TRANSFORM_ITEMS.length,
    smallTalk: SMALL_TALK.length,
    functions: FUNCTIONS.length,
    stressRules: STRESS_RULES.length,
    methods: METHODS.length,
    coloringScenes: COLORING_SCENES.length,
    videoLessons: VIDEO_LESSONS.length,
    videoSteps: VIDEO_TOTAL_STEPS,
    courseSteps: COURSE_STEPS.length,
    courseStages: COURSE_STAGES.length,
    kidsLetters: KIDS_ALPHABET.length,
    kidsNumbers: KIDS_NUMBERS.length,
    kidsOrdinals: KIDS_ORDINALS.length,
    kidsColors: KIDS_COLORS.length,
    kidsDays: KIDS_DAYS.length,
    kidsMonths: KIDS_MONTHS.length,
    kidsShapes: KIDS_SHAPES.length,
    kidsFamily: KIDS_FAMILY.length,
    kidsPhrases: KIDS_PHRASES.length,
    kidsPoems: KIDS_POEMS.length,
  };
}

/** آمار پویای همهٔ بخش‌های اپ — یک منبع واحد تا هیچ عددی در متن‌ها قدیمی نشود. */
export const STATS = compute();

export { faNum } from "./fa-num";
