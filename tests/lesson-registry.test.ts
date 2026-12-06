import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { findLesson, lessonsOfUnit, publishedLessons, validateLessonRegistry, type LessonRegistry } from "../src/lib/lesson-registry";
import { validateBlockKinds, validateLessonPackages, type LessonPackageIndexes } from "../src/lib/lesson-package";
import { assessmentForLesson, practiceForLesson } from "../src/lib/lesson-banks";
import { LESSON_REGISTRY } from "../src/content/lesson-registry";
import type { LessonDraft } from "../src/lib/lesson-publication";
import type { OriginalAssessment } from "../src/lib/assessment";
import type { PracticeBank } from "../src/lib/practice-grading";

const readJson = (path: string) => JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
const lessonOne = readJson("src/content/lesson-1.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentOne = readJson("src/content/assessments/natural-numbers.json") as OriginalAssessment & { lessonId: number };
const practiceOne = readJson("src/content/practice/natural-numbers.json") as PracticeBank & { lessonId: number };
const lessonTwo = readJson("src/content/lesson-2.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentTwo = readJson("src/content/assessments/integers-add-sub.json") as OriginalAssessment & { lessonId: number };
const practiceTwo = readJson("src/content/practice/integers-add-sub.json") as PracticeBank & { lessonId: number };
const lessonThree = readJson("src/content/lesson-3.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentThree = readJson("src/content/assessments/integers-mul-div.json") as OriginalAssessment & { lessonId: number };
const practiceThree = readJson("src/content/practice/integers-mul-div.json") as PracticeBank & { lessonId: number };
const lessonFour = readJson("src/content/lesson-4.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentFour = readJson("src/content/assessments/rational-numbers.json") as OriginalAssessment & { lessonId: number };
const practiceFour = readJson("src/content/practice/rational-numbers.json") as PracticeBank & { lessonId: number };
const lessonFive = readJson("src/content/lesson-5.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentFive = readJson("src/content/assessments/operations-rational.json") as OriginalAssessment & { lessonId: number };
const practiceFive = readJson("src/content/practice/operations-rational.json") as PracticeBank & { lessonId: number };
const lessonSix = readJson("src/content/lesson-6.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentSix = readJson("src/content/assessments/coordinate-plane.json") as OriginalAssessment & { lessonId: number };
const practiceSix = readJson("src/content/practice/coordinate-plane.json") as PracticeBank & { lessonId: number };
const lessonSeven = readJson("src/content/lesson-7.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentSeven = readJson("src/content/assessments/algebraic-expressions.json") as OriginalAssessment & { lessonId: number };
const practiceSeven = readJson("src/content/practice/algebraic-expressions.json") as PracticeBank & { lessonId: number };
const lessonEight = readJson("src/content/lesson-8.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentEight = readJson("src/content/assessments/solving-equations.json") as OriginalAssessment & { lessonId: number };
const practiceEight = readJson("src/content/practice/solving-equations.json") as PracticeBank & { lessonId: number };
const lessonNine = readJson("src/content/lesson-9.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentNine = readJson("src/content/assessments/parallelogram-symmetry.json") as OriginalAssessment & { lessonId: number };
const practiceNine = readJson("src/content/practice/parallelogram-symmetry.json") as PracticeBank & { lessonId: number };
const lessonTen = readJson("src/content/lesson-10.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentTen = readJson("src/content/assessments/parallelogram-area.json") as OriginalAssessment & { lessonId: number };
const practiceTen = readJson("src/content/practice/parallelogram-area.json") as PracticeBank & { lessonId: number };
const lessonEleven = readJson("src/content/lesson-11.json") as LessonDraft & { lessonId: number; assessmentRef: string; practiceRef?: string };
const assessmentEleven = readJson("src/content/assessments/parallel-lines-transversal.json") as OriginalAssessment & { lessonId: number };
const practiceEleven = readJson("src/content/practice/parallel-lines-transversal.json") as PracticeBank & { lessonId: number };

const indexes = (): LessonPackageIndexes => ({
  lessons: {
    "lesson-1.json": structuredClone(lessonOne),
    "lesson-2.json": structuredClone(lessonTwo),
    "lesson-3.json": structuredClone(lessonThree),
    "lesson-4.json": structuredClone(lessonFour),
    "lesson-5.json": structuredClone(lessonFive),
    "lesson-6.json": structuredClone(lessonSix),
    "lesson-7.json": structuredClone(lessonSeven),
    "lesson-8.json": structuredClone(lessonEight),
    "lesson-9.json": structuredClone(lessonNine),
    "lesson-10.json": structuredClone(lessonTen),
    "lesson-12.json": readJson("src/content/lesson-12.json"),
    "lesson-13.json": readJson("src/content/lesson-13.json"),
    "lesson-14.json": readJson("src/content/lesson-14.json"),
    "lesson-15.json": readJson("src/content/lesson-15.json"),
    "lesson-16.json": readJson("src/content/lesson-16.json"),
    "lesson-17.json": readJson("src/content/lesson-17.json"),
    "lesson-18.json": readJson("src/content/lesson-18.json"),
    "lesson-19.json": readJson("src/content/lesson-19.json"),
    "lesson-20.json": readJson("src/content/lesson-20.json"),
    "lesson-21.json": readJson("src/content/lesson-21.json"),
    "lesson-11.json": structuredClone(lessonEleven),
  },
  assessments: {
    "assessments/natural-numbers.json": structuredClone(assessmentOne),
    "assessments/integers-add-sub.json": structuredClone(assessmentTwo),
    "assessments/integers-mul-div.json": structuredClone(assessmentThree),
    "assessments/rational-numbers.json": structuredClone(assessmentFour),
    "assessments/operations-rational.json": structuredClone(assessmentFive),
    "assessments/coordinate-plane.json": structuredClone(assessmentSix),
    "assessments/algebraic-expressions.json": structuredClone(assessmentSeven),
    "assessments/solving-equations.json": structuredClone(assessmentEight),
    "assessments/parallelogram-symmetry.json": structuredClone(assessmentNine),
    "assessments/parallelogram-area.json": structuredClone(assessmentTen),
    "assessments/parallelogram-tests.json": readJson("src/content/assessments/parallelogram-tests.json"),
    "assessments/special-parallelograms.json": readJson("src/content/assessments/special-parallelograms.json"),
    "assessments/central-symmetry.json": readJson("src/content/assessments/central-symmetry.json"),
    "assessments/point-image.json": readJson("src/content/assessments/point-image.json"),
    "assessments/center-axis.json": readJson("src/content/assessments/center-axis.json"),
    "assessments/proportion.json": readJson("src/content/assessments/proportion.json"),
    "assessments/percent.json": readJson("src/content/assessments/percent.json"),
    "assessments/measurement-units.json": readJson("src/content/assessments/measurement-units.json"),
    "assessments/map-scale.json": readJson("src/content/assessments/map-scale.json"),
    "assessments/rate-motion.json": readJson("src/content/assessments/rate-motion.json"),
    "assessments/parallel-lines-transversal.json": structuredClone(assessmentEleven),
  },
  practices: {
    "practice/natural-numbers.json": structuredClone(practiceOne),
    "practice/integers-add-sub.json": structuredClone(practiceTwo),
    "practice/integers-mul-div.json": structuredClone(practiceThree),
    "practice/rational-numbers.json": structuredClone(practiceFour),
    "practice/operations-rational.json": structuredClone(practiceFive),
    "practice/coordinate-plane.json": structuredClone(practiceSix),
    "practice/algebraic-expressions.json": structuredClone(practiceSeven),
    "practice/solving-equations.json": structuredClone(practiceEight),
    "practice/parallelogram-symmetry.json": structuredClone(practiceNine),
    "practice/parallelogram-area.json": structuredClone(practiceTen),
    "practice/parallelogram-tests.json": readJson("src/content/practice/parallelogram-tests.json"),
    "practice/special-parallelograms.json": readJson("src/content/practice/special-parallelograms.json"),
    "practice/central-symmetry.json": readJson("src/content/practice/central-symmetry.json"),
    "practice/point-image.json": readJson("src/content/practice/point-image.json"),
    "practice/center-axis.json": readJson("src/content/practice/center-axis.json"),
    "practice/proportion.json": readJson("src/content/practice/proportion.json"),
    "practice/percent.json": readJson("src/content/practice/percent.json"),
    "practice/measurement-units.json": readJson("src/content/practice/measurement-units.json"),
    "practice/map-scale.json": readJson("src/content/practice/map-scale.json"),
    "practice/rate-motion.json": readJson("src/content/practice/rate-motion.json"),
    "practice/parallel-lines-transversal.json": structuredClone(practiceEleven),
  },
});
const registry = (): LessonRegistry => structuredClone(LESSON_REGISTRY) as LessonRegistry;

const rx = (text: string) => new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const asContent = (indexesValue: LessonPackageIndexes) => indexesValue.lessons["lesson-1.json"] as Record<string, any>;
const asBank = (indexesValue: LessonPackageIndexes) => indexesValue.practices["practice/natural-numbers.json"] as Record<string, any>;
const asAssessment = (indexesValue: LessonPackageIndexes) => indexesValue.assessments["assessments/natural-numbers.json"] as Record<string, any>;

/** يطبق عطلًا اصطناعيًا ويتأكد أن الفشل رسالة مدقق عربية تحدد الملف والمسار، لا خطأ JavaScript خام. */
function expectValidatorFailure(mutate: (indexesValue: LessonPackageIndexes) => void, pathPattern: RegExp, problemPattern?: RegExp) {
  const broken = indexes();
  mutate(broken);
  assert.throws(() => validateLessonPackages(LESSON_REGISTRY, broken), (error: unknown) => {
    const message = (error as Error).message;
    assert.match(message, /^حزمة المحتوى \(.+\) ← .+:/, `رسالة غير منسوبة للملف والمسار: ${message}`);
    assert.doesNotMatch(message, /is not a function|Cannot convert|of undefined|of null|not iterable/, `تسرب خطأ JavaScript خام: ${message}`);
    assert.match(message, pathPattern);
    if (problemPattern) assert.match(message, problemPattern);
    return true;
  });
}

const byId = (source: LessonRegistry) => Object.fromEntries(source.lessons.map(lesson => [lesson.id, [lesson.unitId, lesson.order, lesson.title, lesson.status === "published" ? lesson.key : null]]));

test("السجل الحالي: 8 وحدات و33 درسًا، والدروس حتى الواحد والعشرين منشورة", () => {
  assert.equal(LESSON_REGISTRY.units.length, 8);
  assert.equal(LESSON_REGISTRY.lessons.length, 33);
  assert.deepEqual(LESSON_REGISTRY.lessons.map(lesson => lesson.id), Array.from({ length: 33 }, (_, i) => i + 1));
  assert.deepEqual(publishedLessons(LESSON_REGISTRY).map(lesson => lesson.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);
  const [firstPublished, secondPublished, thirdPublished, fourthPublished, fifthPublished, sixthPublished, seventhPublished, eighthPublished, ninthPublished, tenthPublished, eleventhPublished, twelfthPublished, thirteenthPublished, fourteenthPublished, fifteenthPublished, sixteenthPublished] = publishedLessons(LESSON_REGISTRY);
  assert.equal(firstPublished.key, "natural-numbers");
  assert.equal(firstPublished.contentRef, "lesson-1.json");
  assert.equal(firstPublished.assessmentRef, "assessments/natural-numbers.json");
  assert.equal(firstPublished.practiceRef, "practice/natural-numbers.json");
  assert.equal(findLesson(LESSON_REGISTRY, 1)?.title, "الأعداد الطبيعية");
  assert.equal(secondPublished.key, "integers-add-sub");
  assert.equal(secondPublished.contentRef, "lesson-2.json");
  assert.equal(secondPublished.assessmentRef, "assessments/integers-add-sub.json");
  assert.equal(secondPublished.practiceRef, "practice/integers-add-sub.json");
  assert.equal(findLesson(LESSON_REGISTRY, 2)?.title, "الأعداد الصحيحة (الجمع والطرح)");
  assert.equal(thirdPublished.key, "integers-mul-div");
  assert.equal(thirdPublished.contentRef, "lesson-3.json");
  assert.equal(thirdPublished.assessmentRef, "assessments/integers-mul-div.json");
  assert.equal(thirdPublished.practiceRef, "practice/integers-mul-div.json");
  assert.equal(findLesson(LESSON_REGISTRY, 3)?.title, "الأعداد الصحيحة (الضرب والقسمة)");
  assert.equal(fourthPublished.key, "rational-numbers");
  assert.equal(fourthPublished.contentRef, "lesson-4.json");
  assert.equal(fourthPublished.assessmentRef, "assessments/rational-numbers.json");
  assert.equal(fourthPublished.practiceRef, "practice/rational-numbers.json");
  assert.equal(findLesson(LESSON_REGISTRY, 4)?.title, "الأعداد العادية");
  assert.equal(fifthPublished.key, "operations-rational");
  assert.equal(fifthPublished.contentRef, "lesson-5.json");
  assert.equal(fifthPublished.assessmentRef, "assessments/operations-rational.json");
  assert.equal(fifthPublished.practiceRef, "practice/operations-rational.json");
  assert.equal(findLesson(LESSON_REGISTRY, 5)?.title, "العمليات على الأعداد العادية");
  assert.equal(sixthPublished.key, "coordinate-plane");
  assert.equal(sixthPublished.contentRef, "lesson-6.json");
  assert.equal(sixthPublished.assessmentRef, "assessments/coordinate-plane.json");
  assert.equal(sixthPublished.practiceRef, "practice/coordinate-plane.json");
  assert.equal(findLesson(LESSON_REGISTRY, 6)?.title, "الأعداد العادية ومعلّم المستوي");
  assert.equal(seventhPublished.key, "algebraic-expressions");
  assert.equal(seventhPublished.contentRef, "lesson-7.json");
  assert.equal(seventhPublished.assessmentRef, "assessments/algebraic-expressions.json");
  assert.equal(seventhPublished.practiceRef, "practice/algebraic-expressions.json");
  assert.equal(findLesson(LESSON_REGISTRY, 7)?.title, "العبارات الجبرية");
  assert.equal(eighthPublished.key, "solving-equations");
  assert.equal(eighthPublished.contentRef, "lesson-8.json");
  assert.equal(eighthPublished.assessmentRef, "assessments/solving-equations.json");
  assert.equal(eighthPublished.practiceRef, "practice/solving-equations.json");
  assert.equal(findLesson(LESSON_REGISTRY, 8)?.title, "حل المعادلات");
  assert.equal(ninthPublished.key, "parallelogram-symmetry");
  assert.equal(ninthPublished.contentRef, "lesson-9.json");
  assert.equal(ninthPublished.assessmentRef, "assessments/parallelogram-symmetry.json");
  assert.equal(ninthPublished.practiceRef, "practice/parallelogram-symmetry.json");
  assert.equal(findLesson(LESSON_REGISTRY, 9)?.title, "متوازي الأضلاع ومركز التناظر");
  assert.equal(findLesson(LESSON_REGISTRY, 9)?.sourcePage, 41);
  assert.equal(tenthPublished.key, "parallelogram-area");
  assert.equal(tenthPublished.contentRef, "lesson-10.json");
  assert.equal(tenthPublished.assessmentRef, "assessments/parallelogram-area.json");
  assert.equal(tenthPublished.practiceRef, "practice/parallelogram-area.json");
  assert.equal(findLesson(LESSON_REGISTRY, 10)?.title, "مساحة متوازي الأضلاع");
  assert.equal(findLesson(LESSON_REGISTRY, 10)?.sourcePage, 46);
  assert.equal(eleventhPublished.key, "parallel-lines-transversal");
  assert.equal(eleventhPublished.contentRef, "lesson-11.json");
  assert.equal(eleventhPublished.assessmentRef, "assessments/parallel-lines-transversal.json");
  assert.equal(eleventhPublished.practiceRef, "practice/parallel-lines-transversal.json");
  assert.equal(findLesson(LESSON_REGISTRY, 11)?.title, "مستقيمان متوازيان وثالث قاطع");
  assert.equal(findLesson(LESSON_REGISTRY, 11)?.sourcePage, 49);
  assert.equal(twelfthPublished.key, "parallelogram-tests");
  assert.equal(twelfthPublished.contentRef, "lesson-12.json");
  assert.equal(twelfthPublished.assessmentRef, "assessments/parallelogram-tests.json");
  assert.equal(twelfthPublished.practiceRef, "practice/parallelogram-tests.json");
  assert.equal(findLesson(LESSON_REGISTRY, 12)?.title, "الانتقال من الشكل الرباعي إلى متوازي الأضلاع");
  assert.equal(thirteenthPublished.key, "special-parallelograms");
  assert.equal(thirteenthPublished.contentRef, "lesson-13.json");
  assert.equal(thirteenthPublished.assessmentRef, "assessments/special-parallelograms.json");
  assert.equal(thirteenthPublished.practiceRef, "practice/special-parallelograms.json");
  assert.equal(findLesson(LESSON_REGISTRY, 13)?.title, "حالات خاصة: مستطيل، معين، مربع");
  assert.equal(fourteenthPublished.key, "central-symmetry");
  assert.equal(fourteenthPublished.contentRef, "lesson-14.json");
  assert.equal(fourteenthPublished.assessmentRef, "assessments/central-symmetry.json");
  assert.equal(fourteenthPublished.practiceRef, "practice/central-symmetry.json");
  assert.equal(findLesson(LESSON_REGISTRY, 14)?.title, "التناظر المركزي");
  assert.equal(findLesson(LESSON_REGISTRY, 14)?.sourcePage, 68);
  assert.equal(fifteenthPublished.key, "point-image");
  assert.equal(fifteenthPublished.contentRef, "lesson-15.json");
  assert.equal(fifteenthPublished.assessmentRef, "assessments/point-image.json");
  assert.equal(fifteenthPublished.practiceRef, "practice/point-image.json");
  assert.equal(findLesson(LESSON_REGISTRY, 15)?.title, "إيجاد النظير بالنسبة إلى نقطة");
  assert.equal(findLesson(LESSON_REGISTRY, 15)?.sourcePage, 71);
  assert.equal(sixteenthPublished.key, "center-axis");
  assert.equal(sixteenthPublished.contentRef, "lesson-16.json");
  assert.equal(sixteenthPublished.assessmentRef, "assessments/center-axis.json");
  assert.equal(sixteenthPublished.practiceRef, "practice/center-axis.json");
  assert.equal(findLesson(LESSON_REGISTRY, 16)?.title, "مركز ومحور التناظر");
  assert.equal(findLesson(LESSON_REGISTRY, 16)?.sourcePage, 75);
});

test("معرّفات الدروس الحالية وروابطها ثابتة ومطابقة لحزمها", () => {
  const packages = validateLessonPackages(LESSON_REGISTRY, indexes());
  assert.equal(packages.length, 21);
  const [first, second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth, eleventh, twelfth, thirteenth, fourteenth, fifteenth, sixteenth] = packages;
  assert.equal(first.entry.id, 1);
  assert.equal(first.content.lessonId, 1);
  assert.equal(first.assessment.lessonId, 1);
  assert.equal(first.practice?.lessonId, 1);
  assert.equal(first.content.title, "الأعداد الطبيعية");
  assert.equal(first.assessment.questions.length, 8);
  assert.equal(first.practice?.exercises.length, 6);
  assert.equal(first.content.notebook.length, 4);
  assert.equal(new Set(first.content.notebook.map(section => section.id)).size, 4);

  assert.equal(second.entry.id, 2);
  assert.equal(second.content.lessonId, 2);
  assert.equal(second.assessment.lessonId, 2);
  assert.equal(second.practice?.lessonId, 2);
  assert.equal(second.content.title, "الأعداد الصحيحة (الجمع والطرح)");
  assert.equal(second.assessment.questions.length, 10);
  assert.equal(second.practice?.exercises.length, 8);
  assert.equal(second.content.notebook.length, 4);
  assert.equal(new Set(second.content.notebook.map(section => section.id)).size, 4);

  assert.equal(third.entry.id, 3);
  assert.equal(third.content.lessonId, 3);
  assert.equal(third.assessment.lessonId, 3);
  assert.equal(third.practice?.lessonId, 3);
  assert.equal(third.content.title, "الأعداد الصحيحة (الضرب والقسمة)");
  assert.equal(third.assessment.questions.length, 10);
  assert.equal(third.practice?.exercises.length, 7);
  assert.equal(third.content.notebook.length, 4);
  assert.equal(new Set(third.content.notebook.map(section => section.id)).size, 4);

  assert.equal(fourth.entry.id, 4);
  assert.equal(fourth.content.lessonId, 4);
  assert.equal(fourth.assessment.lessonId, 4);
  assert.equal(fourth.practice?.lessonId, 4);
  assert.equal(fourth.content.title, "الأعداد العادية");
  assert.equal(fourth.assessment.questions.length, 10);
  assert.equal(fourth.practice?.exercises.length, 7);
  assert.equal(fourth.content.notebook.length, 4);
  assert.equal(new Set(fourth.content.notebook.map(section => section.id)).size, 4);

  assert.equal(fifth.entry.id, 5);
  assert.equal(fifth.content.lessonId, 5);
  assert.equal(fifth.assessment.lessonId, 5);
  assert.equal(fifth.practice?.lessonId, 5);
  assert.equal(fifth.content.title, "العمليات على الأعداد العادية");
  assert.equal(fifth.assessment.questions.length, 12);
  assert.equal(fifth.practice?.exercises.length, 13);
  assert.equal(fifth.content.notebook.length, 4);
  assert.equal(new Set(fifth.content.notebook.map(section => section.id)).size, 4);

  assert.equal(sixth.entry.id, 6);
  assert.equal(sixth.content.lessonId, 6);
  assert.equal(sixth.assessment.lessonId, 6);
  assert.equal(sixth.practice?.lessonId, 6);
  assert.equal(sixth.content.title, "الأعداد العادية ومعلّم المستوي");
  assert.equal(sixth.assessment.questions.length, 11);
  assert.equal(sixth.practice?.exercises.length, 6);
  assert.equal(sixth.content.notebook.length, 4);
  assert.equal(new Set(sixth.content.notebook.map(section => section.id)).size, 4);

  assert.equal(seventh.entry.id, 7);
  assert.equal(seventh.content.lessonId, 7);
  assert.equal(seventh.assessment.lessonId, 7);
  assert.equal(seventh.practice?.lessonId, 7);
  assert.equal(seventh.content.title, "العبارات الجبرية");
  assert.equal(seventh.assessment.questions.length, 10);
  assert.equal(seventh.practice?.exercises.length, 8);
  assert.equal(seventh.content.notebook.length, 4);
  assert.equal(new Set(seventh.content.notebook.map(section => section.id)).size, 4);

  assert.equal(eighth.entry.id, 8);
  assert.equal(eighth.content.lessonId, 8);
  assert.equal(eighth.assessment.lessonId, 8);
  assert.equal(eighth.practice?.lessonId, 8);
  assert.equal(eighth.content.title, "حل المعادلات");
  assert.equal(eighth.assessment.questions.length, 10);
  assert.equal(eighth.practice?.exercises.length, 6);
  assert.equal(eighth.content.notebook.length, 4);
  assert.equal(new Set(eighth.content.notebook.map(section => section.id)).size, 4);

  assert.equal(ninth.entry.id, 9);
  assert.equal(ninth.content.lessonId, 9);
  assert.equal(ninth.assessment.lessonId, 9);
  assert.equal(ninth.practice?.lessonId, 9);
  assert.equal(ninth.content.title, "متوازي الأضلاع ومركز التناظر");
  assert.equal(ninth.assessment.questions.length, 10);
  assert.equal(ninth.practice?.exercises.length, 6);
  assert.equal(ninth.content.notebook.length, 4);
  assert.equal(new Set(ninth.content.notebook.map(section => section.id)).size, 4);

  assert.equal(tenth.entry.id, 10);
  assert.equal(tenth.content.lessonId, 10);
  assert.equal(tenth.assessment.lessonId, 10);
  assert.equal(tenth.practice?.lessonId, 10);
  assert.equal(tenth.content.title, "مساحة متوازي الأضلاع");
  assert.equal(tenth.assessment.questions.length, 10);
  assert.equal(tenth.practice?.exercises.length, 6);
  assert.equal(tenth.content.notebook.length, 4);
  assert.equal(new Set(tenth.content.notebook.map(section => section.id)).size, 4);

  assert.equal(eleventh.entry.id, 11);
  assert.equal(eleventh.content.lessonId, 11);
  assert.equal(eleventh.assessment.lessonId, 11);
  assert.equal(eleventh.practice?.lessonId, 11);
  assert.equal(eleventh.content.title, "مستقيمان متوازيان وثالث قاطع");
  assert.equal(eleventh.assessment.questions.length, 10);
  assert.equal(eleventh.practice?.exercises.length, 7);
  assert.equal(eleventh.content.notebook.length, 4);
  assert.equal(new Set(eleventh.content.notebook.map(section => section.id)).size, 4);

  // الروابط المنشورة هي أرقام المعرّفات نفسها، لا مواضع في قائمة.
  assert.equal(`/lessons/${first.entry.id}`, "/lessons/1");
  assert.equal(`/lessons/${second.entry.id}`, "/lessons/2");
  assert.equal(`/lessons/${third.entry.id}`, "/lessons/3");
  assert.equal(`/lessons/${fourth.entry.id}`, "/lessons/4");
  assert.equal(`/lessons/${fifth.entry.id}`, "/lessons/5");
  assert.equal(`/lessons/${sixth.entry.id}`, "/lessons/6");
  assert.equal(`/lessons/${seventh.entry.id}`, "/lessons/7");
  assert.equal(`/lessons/${eighth.entry.id}`, "/lessons/8");
  assert.equal(`/lessons/${ninth.entry.id}`, "/lessons/9");
  assert.equal(`/lessons/${tenth.entry.id}`, "/lessons/10");
  assert.equal(`/lessons/${eleventh.entry.id}`, "/lessons/11");
  assert.deepEqual(lessonsOfUnit(LESSON_REGISTRY, 1).map(lesson => lesson.id), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(lessonsOfUnit(LESSON_REGISTRY, 2).map(lesson => lesson.id), [7, 8]);
  assert.deepEqual(lessonsOfUnit(LESSON_REGISTRY, 3).map(lesson => lesson.id), [9, 10, 11, 12, 13]);
  assert.deepEqual(lessonsOfUnit(LESSON_REGISTRY, 4).map(lesson => lesson.id), [14, 15, 16]);
});

test("إضافة درس تجريبي اصطناعي لا تغيّر معرّفات الدروس الموجودة", () => {
  const before = registry();
  const after = registry();
  after.lessons.push({ id: 34, unitId: 2, order: 3, title: "درس اختباري اصطناعي", sourcePage: 999, status: "pending" });
  assert.doesNotThrow(() => validateLessonRegistry(after));
  // كل درس قائم يحتفظ بمعرّفه ووحدته وموضعه وعنوانه ومفتاحه تمامًا.
  for (const [id, value] of Object.entries(byId(before))) assert.deepEqual(byId(after)[id], value);
  assert.equal(findLesson(after, 1)?.title, "الأعداد الطبيعية");
  assert.equal(findLesson(after, 2)?.title, "الأعداد الصحيحة (الجمع والطرح)");
  assert.equal(findLesson(after, 3)?.title, "الأعداد الصحيحة (الضرب والقسمة)");
  assert.equal(findLesson(after, 7)?.title, "العبارات الجبرية");
  assert.equal(findLesson(after, 8)?.title, "حل المعادلات");
  assert.equal(findLesson(after, 34)?.status, "pending");
  // الصفحات المنشورة لا تتغير من وجود درس إضافي.
  assert.deepEqual(publishedLessons(after).map(lesson => lesson.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);
});

test("تغيير ترتيب الدروس أو قائمتها لا يغيّر هوية أي درس", () => {
  const before = registry();
  const shuffled = registry();
  shuffled.lessons.reverse();
  assert.doesNotThrow(() => validateLessonRegistry(shuffled));
  assert.deepEqual(byId(shuffled), byId(before));
  assert.deepEqual(publishedLessons(shuffled).map(lesson => lesson.id).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);

  const swapped = registry();
  const first = swapped.lessons.find(lesson => lesson.id === 2)!;
  const second = swapped.lessons.find(lesson => lesson.id === 3)!;
  [first.order, second.order] = [second.order, first.order];
  assert.doesNotThrow(() => validateLessonRegistry(swapped));
  assert.deepEqual(lessonsOfUnit(swapped, 1).map(lesson => lesson.id), [1, 3, 2, 4, 5, 6]);
  assert.equal(findLesson(swapped, 2)?.title, "الأعداد الصحيحة (الجمع والطرح)");

  const duplicated = registry();
  const duplicateOrder = duplicated.lessons.find(lesson => lesson.id === 2)!;
  duplicateOrder.order = 1;
  assert.throws(() => validateLessonRegistry(duplicated), /lesson-registry\.json.*lessons\[1\]\.order.*مكرر/);
});

test("ربط اختبار أو تمرين بدرس خاطئ يوقف المدقق", () => {
  const reg = registry();
  reg.lessons.push({ id: 34, unitId: 1, order: 7, title: "درس تجريبي", sourcePage: 5, status: "published", key: "synthetic-two", contentRef: "lesson-34.json", assessmentRef: "assessments/lesson-34.json" });
  const wrongBank = indexes();
  wrongBank.lessons["lesson-34.json"] = { ...structuredClone(lessonOne), lessonId: 34, practiceRef: undefined, assessmentRef: "assessments/lesson-34.json" };
  wrongBank.assessments["assessments/lesson-34.json"] = structuredClone(assessmentOne);
  assert.throws(() => validateLessonPackages(reg, wrongBank), /بنك الاختبار مربوط بالدرس 1 لا بالدرس 34/);

  // مرجع اختبار معلن يخالف ما يعلنه المحتوى نفسه.
  const mismatched = registry();
  const firstEntry = mismatched.lessons.find(lesson => lesson.id === 1)! as { assessmentRef: string };
  firstEntry.assessmentRef = "assessments/other.json";
  const otherBank = indexes();
  otherBank.assessments["assessments/other.json"] = structuredClone(assessmentOne);
  assert.throws(() => validateLessonPackages(mismatched, otherBank), /المحتوى يشير إلى "assessments\/natural-numbers\.json"/);
});

test("مرجع سؤال أو حل أو ملف مفقود يوقف المدقق برسالة تحدد المصدر", () => {
  const missingFile = indexes();
  delete missingFile.assessments["assessments/natural-numbers.json"];
  assert.throws(() => validateLessonPackages(LESSON_REGISTRY, missingFile), /assessments\/natural-numbers\.json.*غير موجود في الفهرس/);

  const missingPractice = indexes();
  const contentWithMissingTask = missingPractice.lessons["lesson-1.json"] as LessonDraft & { content: Record<string, { practiceId?: string }[]> };
  const exerciseBlock = Object.values(contentWithMissingTask.content).flat().find(block => block.practiceId);
  assert.ok(exerciseBlock, "الدرس الأول يجب أن يربط تمارينه بمهام تفاعلية");
  exerciseBlock.practiceId = "no-such-task";
  assert.throws(() => validateLessonPackages(LESSON_REGISTRY, missingPractice), /يشير إلى مهمة غير موجودة في بنك التمارين: "no-such-task"/);

  const missingSolution = indexes();
  const content = missingSolution.lessons["lesson-1.json"] as LessonDraft;
  content.solutions = content.solutions.slice(1);
  assert.throws(() => validateLessonPackages(LESSON_REGISTRY, missingSolution), /النشاط لا يرتبط بسؤال موثّق من المصدر/);

  const missingHint = indexes();
  const hintless = missingHint.practices["practice/natural-numbers.json"] as PracticeBank;
  hintless.exercises[0].hints = [];
  assert.throws(() => validateLessonPackages(LESSON_REGISTRY, missingHint), /hints: كل مهمة تحتاج إلى تلميح واحد على الأقل/);

  const orphan = indexes();
  orphan.assessments["assessments/orphan.json"] = structuredClone(assessmentOne);
  assert.throws(() => validateLessonPackages(LESSON_REGISTRY, orphan), /assessments\/orphan\.json.*لا درس منشورًا يعلنه/);
});

test("نوع كتلة أو قيمة تعداد مجهولة تُرفض ولا تُتجاهل", () => {
  assert.throws(() => validateBlockKinds([{ kind: "mystery", origin: "book", text: "نص" }], "x.json", "content.explain"), /نوع كتلة غير معروف: "mystery"/);
  assert.throws(() => validateBlockKinds([{ kind: "bookFigure", origin: "book", figure: "pie" }], "x.json", "content.discover"), /رسم غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "labtool", origin: "supplement", tool: "laser" }], "x.json", "content.lab"), /أداة مختبر غير معروفة/);
  assert.throws(() => validateBlockKinds([{ kind: "naturalStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "integersStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "integersMulDivStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "rationalStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "algebraStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "equationsStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "parallelogramStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "parallelogramAreaStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "parallelLinesStudio", origin: "supplement", mode: "planets" }], "x.json", "content.lab"), /وضع مختبر غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "explain", origin: "book", text: "نص", extra: 1 }], "x.json", "content.explain"), /حقل غير معروف/);
  assert.throws(() => validateBlockKinds([{ kind: "check", origin: "book", question: "س؟", answer: "ج", options: ["أ", "ب"], correctOption: 5 }], "x.json", "content.check"), /مفتاح السؤال/);
  assert.throws(() => validateBlockKinds([{ kind: "guide", origin: "book", title: "د", sections: [{ title: "ق", blocks: [{ kind: "ghost", origin: "book" }] }] }], "x.json", "content.explain"), /نوع كتلة غير معروف: "ghost"/);
  // المحتوى الحقيقي يمر بكامل أنواعه.
  const stages = (lessonOne as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stages)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-1.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonOne as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-1.json", "notebook[0].blocks"));
  const stagesTwo = (lessonTwo as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesTwo)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-2.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonTwo as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-2.json", "notebook[0].blocks"));
  const stagesThree = (lessonThree as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesThree)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-3.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonThree as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-3.json", "notebook[0].blocks"));
  const stagesFour = (lessonFour as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesFour)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-4.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonFour as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-4.json", "notebook[0].blocks"));
  const stagesFive = (lessonFive as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesFive)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-5.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonFive as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-5.json", "notebook[0].blocks"));
  const stagesSix = (lessonSix as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesSix)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-6.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonSix as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-6.json", "notebook[0].blocks"));
  const stagesSeven = (lessonSeven as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesSeven)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-7.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonSeven as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-7.json", "notebook[0].blocks"));
  const stagesEight = (lessonEight as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesEight)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-8.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonEight as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-8.json", "notebook[0].blocks"));
  const stagesNine = (lessonNine as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesNine)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-9.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonNine as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-9.json", "notebook[0].blocks"));
  const stagesTen = (lessonTen as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesTen)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-10.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonTen as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-10.json", "notebook[0].blocks"));
  const stagesEleven = (lessonEleven as unknown as { content: Record<string, unknown[]> }).content;
  for (const [key, blocks] of Object.entries(stagesEleven)) assert.doesNotThrow(() => validateBlockKinds(blocks, "lesson-11.json", `content.${key}`));
  assert.doesNotThrow(() => validateBlockKinds(structuredClone((lessonEleven as unknown as { notebook: { blocks: unknown[] }[] }).notebook)[0].blocks, "lesson-11.json", "notebook[0].blocks"));
});

test("درس ناقص أو غير مكتمل لا يُنشر ولا يُفهرس", () => {
  // درس يحمل مراجع محتوى لكن حالته «قيد الإعداد» يُرفض في السجل نفسه.
  const premature = registry();
  const pending = premature.lessons.find(lesson => lesson.id === 22)! as unknown as Record<string, unknown>;
  pending.key = "half-built";
  pending.contentRef = "lesson-1.json";
  pending.assessmentRef = "assessments/natural-numbers.json";
  assert.throws(() => validateLessonRegistry(premature), /الدرس غير المنشور لا يحمل مفتاحًا أو مراجع محتوى/);

  // درس منشور بمرحلة تعليمية فارغة يفشل قبل التصدير.
  const incomplete = registry();
  const entry = incomplete.lessons.find(lesson => lesson.id === 1)!;
  assert.equal(entry.status, "published");
  const brokenIndexes = indexes();
  (brokenIndexes.lessons["lesson-1.json"] as LessonDraft).content.explain = [];
  assert.throws(() => validateLessonPackages(incomplete, brokenIndexes), /الشرح التفصيلي/);

  // الصفحات المتوقعة في التصدير تُشتق من المنشور فقط.
  const expected = publishedLessons(LESSON_REGISTRY).flatMap(lesson => [`lessons/${lesson.id}/index.html`, `quizzes/lesson/${lesson.id}/index.html`]);
  assert.deepEqual(expected, [
    "lessons/1/index.html", "quizzes/lesson/1/index.html",
    "lessons/2/index.html", "quizzes/lesson/2/index.html",
    "lessons/3/index.html", "quizzes/lesson/3/index.html",
    "lessons/4/index.html", "quizzes/lesson/4/index.html",
    "lessons/5/index.html", "quizzes/lesson/5/index.html",
    "lessons/6/index.html", "quizzes/lesson/6/index.html",
    "lessons/7/index.html", "quizzes/lesson/7/index.html",
    "lessons/8/index.html", "quizzes/lesson/8/index.html",
    "lessons/9/index.html", "quizzes/lesson/9/index.html",
    "lessons/10/index.html", "quizzes/lesson/10/index.html",
    "lessons/11/index.html", "quizzes/lesson/11/index.html",
    "lessons/12/index.html", "quizzes/lesson/12/index.html",
    "lessons/13/index.html", "quizzes/lesson/13/index.html",
    "lessons/14/index.html", "quizzes/lesson/14/index.html",
    "lessons/15/index.html", "quizzes/lesson/15/index.html",
    "lessons/16/index.html", "quizzes/lesson/16/index.html",
    "lessons/17/index.html", "quizzes/lesson/17/index.html",
    "lessons/18/index.html", "quizzes/lesson/18/index.html",
    "lessons/19/index.html", "quizzes/lesson/19/index.html",
    "lessons/20/index.html", "quizzes/lesson/20/index.html",
    "lessons/21/index.html", "quizzes/lesson/21/index.html",
  ]);
  const unpublished = LESSON_REGISTRY.lessons.filter(lesson => lesson.status !== "published");
  assert.equal(unpublished.length, 12);
  for (const lesson of unpublished) {
    assert.equal("key" in lesson, false);
    assert.equal("assessmentRef" in lesson, false);
  }
});

test("لا توجد افتراضات غير مبررة تربط النظام بالدرس الأول", () => {
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) { walk(path); continue; }
      if (!/\.(ts|tsx)$/.test(path)) continue;
      const source = readFileSync(path, "utf8");
      if (/lessonId\s*[!=]==\s*1|id\s*[!=]==\s*1\b|\blessons\[0\]/.test(source)) offenders.push(`${path}: ثابت مربوط بالدرس الأول`);
      if (/from "@\/content\/lesson-1\.json"/.test(source) && !path.endsWith(join("src", "content", "lesson-index.ts"))) {
        offenders.push(`${path}: استيراد مباشر لملف الدرس الأول`);
      }
      if (/from "@\/content\/(assessments|practice)\/natural-numbers\.json"/.test(source) && !path.includes(join("src", "content"))) {
        offenders.push(`${path}: استيراد مباشر لبنك الدرس الأول`);
      }
    }
  };
  walk("src");
  assert.deepEqual(offenders, []);
});

test("الدروس المنشورة تعمل عبر حزمها، والمعرّف المجهول لا يسقط إلى درس آخر", () => {
  const [pkg1, pkg2, pkg3, pkg4, pkg5, pkg6, pkg7, pkg8, pkg9, pkg10, pkg11] = validateLessonPackages(LESSON_REGISTRY, indexes());
  assert.equal(pkg1.entry.id, 1);
  assert.equal(pkg2.entry.id, 2);
  assert.equal(pkg3.entry.id, 3);
  assert.deepEqual(Object.keys(pkg1.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.deepEqual(Object.keys(pkg2.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.deepEqual(Object.keys(pkg3.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(pkg4.entry.id, 4);
  assert.deepEqual(Object.keys(pkg4.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(assessmentForLesson(1)?.questions.length, 8);
  assert.equal(practiceForLesson(1)?.exercises.length, 6);
  assert.equal(assessmentForLesson(2)?.questions.length, 10);
  assert.equal(practiceForLesson(2)?.exercises.length, 8);
  assert.equal(assessmentForLesson(3)?.questions.length, 10);
  assert.equal(practiceForLesson(3)?.exercises.length, 7);
  assert.equal(assessmentForLesson(4)?.questions.length, 10);
  assert.equal(practiceForLesson(4)?.exercises.length, 7);
  assert.equal(pkg5.entry.id, 5);
  assert.deepEqual(Object.keys(pkg5.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(pkg6.entry.id, 6);
  assert.deepEqual(Object.keys(pkg6.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(assessmentForLesson(5)?.questions.length, 12);
  assert.equal(practiceForLesson(5)?.exercises.length, 13);
  assert.equal(assessmentForLesson(6)?.questions.length, 11);
  assert.equal(practiceForLesson(6)?.exercises.length, 6);
  assert.equal(pkg7.entry.id, 7);
  assert.deepEqual(Object.keys(pkg7.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(pkg8.entry.id, 8);
  assert.deepEqual(Object.keys(pkg8.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(assessmentForLesson(7)?.questions.length, 10);
  assert.equal(practiceForLesson(7)?.exercises.length, 8);
  assert.equal(assessmentForLesson(8)?.questions.length, 10);
  assert.equal(practiceForLesson(8)?.exercises.length, 6);
  assert.equal(pkg9.entry.id, 9);
  assert.deepEqual(Object.keys(pkg9.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(pkg10.entry.id, 10);
  assert.deepEqual(Object.keys(pkg10.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(pkg11.entry.id, 11);
  assert.deepEqual(Object.keys(pkg11.content.content).sort(), ["apply", "check", "discover", "explain", "intro", "lab", "summary"].sort());
  assert.equal(assessmentForLesson(9)?.questions.length, 10);
  assert.equal(practiceForLesson(9)?.exercises.length, 6);
  assert.equal(assessmentForLesson(10)?.questions.length, 10);
  assert.equal(practiceForLesson(10)?.exercises.length, 6);
  assert.equal(assessmentForLesson(11)?.questions.length, 10);
  assert.equal(practiceForLesson(11)?.exercises.length, 7);
  assert.equal(assessmentForLesson(999), null);
  assert.equal(practiceForLesson(999), null);
  assert.equal(findLesson(LESSON_REGISTRY, 999), undefined);
  assert.equal(findLesson(LESSON_REGISTRY, Number.NaN), undefined);
});

test("F1: حقل زائد في أي كائن حزمة يُرفض برسالة تحدد الملف والمسار", () => {
  expectValidatorFailure(i => { asAssessment(i).questions[0].zzz = 1; }, rx("questions[0].zzz"), /حقل غير معروف في سؤال اختبار/);
  expectValidatorFailure(i => { asContent(i).solutions[0].zzz = 1; }, rx("solutions[0].zzz"), /حقل غير معروف في حل مصدر/);
  expectValidatorFailure(i => { asContent(i).notebook[0].zzz = 1; }, rx("notebook[0].zzz"), /حقل غير معروف في ورقة دفتر/);
  expectValidatorFailure(i => { asBank(i).exercises[0].zzz = 1; }, rx("exercises[0] («count-five»).zzz"), /حقل غير معروف في مهمة تفاعلية/);
  expectValidatorFailure(i => { asBank(i).exercises[0].view.zzz = 1; }, rx("»).view.zzz"), /حقل غير معروف في طريقة تفاعل/);
  expectValidatorFailure(i => { asBank(i).exercises[0].view.fields[0].zzz = 1; }, rx("»).view.fields[0].zzz"), /حقل غير معروف في حقل مهمة/);
  expectValidatorFailure(i => { asBank(i).exercises[0].solution.zzz = 1; }, rx("»).solution.zzz"), /حقل غير معروف في حل مهمة تفاعلية/);
  expectValidatorFailure(i => { asBank(i).exercises[0].solution.steps[0].zzz = 1; }, rx("»).solution.steps[0].zzz"), /حقل غير معروف في خطوة حل/);
  expectValidatorFailure(i => { asBank(i).exercises[0].view.fields[0].choices = ["A", 5]; }, rx("»).view.fields[0].choices[1]"));
});

test("F2: حقل أعلى غير معروف في ملفات الحزم الثلاثة يُرفض بموضعه", () => {
  expectValidatorFailure(i => { asContent(i).zzzUnknown = true; }, /← zzzUnknown:/, /حقل غير معروف في ملف الدرس/);
  expectValidatorFailure(i => { asAssessment(i).zzzUnknown = true; }, /← zzzUnknown:/, /حقل غير معروف في ملف بنك الاختبار/);
  expectValidatorFailure(i => { asBank(i).zzzUnknown = true; }, /← zzzUnknown:/, /حقل غير معروف في ملف بنك التمارين/);
});

test("F3: تلميح فارغ أو مسافات فقط يُرفض بعدد التلميح والمهمة", () => {
  expectValidatorFailure(i => { asBank(i).exercises[0].hints[0] = "   "; }, rx("exercises[0] («count-five»).hints[0]: التلميح 1"), /نصًا غير فارغ/);
  expectValidatorFailure(i => { asBank(i).exercises[0].hints[1] = ""; }, rx("exercises[0] («count-five»).hints[1]: التلميح 2"), /نصًا غير فارغ/);
  expectValidatorFailure(i => { asBank(i).exercises[2].hints[1] = " \t "; }, rx("exercises[2] («twin-fives»).hints[1]: التلميح 2"), /نصًا غير فارغ/);
  expectValidatorFailure(i => { asBank(i).exercises[5].hints = []; }, rx("exercises[5] («neptune-code»).hints"), /تلميح واحد على الأقل/);
  expectValidatorFailure(i => { asBank(i).exercises[0].hints = "تلميح"; }, rx("exercises[0] («count-five»).hints:"), /يجب أن تكون قائمة/);
});

test("F4: بنى الحزم غير الصالحة تُرفض برسائل عربية لا بأخطاء JavaScript خام", () => {
  expectValidatorFailure(i => { asBank(i).exercises = {}; }, /← exercises:/, /قائمة "exercises"/);
  expectValidatorFailure(i => { asBank(i).exercises[0] = "مهمة"; }, rx("exercises[0]:"), /مهمة تفاعلية يجب أن يكون كائن JSON/);
  expectValidatorFailure(i => { delete asBank(i).exercises[0].view; }, rx("exercises[0] («count-five»).view:"), /حقل مطلوب مفقود/);
  expectValidatorFailure(i => { asBank(i).exercises[0].view.fields = "حقول"; }, rx("»).view.fields:"), /حقول المهمة يجب أن تكون قائمة/);
  expectValidatorFailure(i => { asBank(i).exercises[0].view.fields[0].choices = "A"; }, rx("»).view.fields[0].choices:"), /خيار يجب أن تكون قائمة/);
  expectValidatorFailure(i => { asBank(i).exercises[0].mistakes = []; }, rx("»).mistakes:"), /أخطاء المهمة المتوقعة يجب أن يكون كائنًا/);
  expectValidatorFailure(i => { asBank(i).exercises[0].solution.steps = "خطوات"; }, rx("»).solution.steps:"), /خطوات الحل يجب أن تكون قائمة/);
  expectValidatorFailure(i => { asBank(i).exercises[0].solution.steps[0] = { title: "خطوة" }; }, rx("»).solution.steps[0].text:"), /حقل مطلوب مفقود/);
  expectValidatorFailure(i => { asBank(i).exercises[0].solution.final = ""; }, rx("»).solution.final:"), /الجواب النهائي يجب أن يكون نصًا غير فارغ/);
  expectValidatorFailure(i => { asAssessment(i).questions = "أسئلة"; }, /← questions:/, /أسئلة الاختبار يجب أن تكون قائمة/);
  expectValidatorFailure(i => { asAssessment(i).questions[0] = null; }, rx("questions[0]:"), /سؤال اختبار يجب أن يكون كائن JSON/);
  expectValidatorFailure(i => { asAssessment(i).questions[0].options = "خيار"; }, rx("questions[0].options:"), /خيارات السؤال يجب أن تكون قائمة/);
  expectValidatorFailure(i => { asAssessment(i).skills = []; }, /← skills:/, /مهارات الاختبار يجب أن يكون كائنًا/);
  expectValidatorFailure(i => { asContent(i).solutions = "حلول"; }, /← solutions:/, /حلول المصدر يجب أن تكون قائمة/);
  expectValidatorFailure(i => { asContent(i).solutions[0].steps = [1, 2]; }, rx("solutions[0].steps[0]:"), /الخطوة 1 يجب أن يكون نصًا غير فارغ/);
  expectValidatorFailure(i => { asContent(i).notebook = "دفتر"; }, /← notebook:/, /دفتر الطالب يجب أن يكون قائمة أوراق/);
  expectValidatorFailure(i => { asContent(i).notebook[0].blocks = "كتل"; }, rx("notebook[0].blocks:"), /كتل الورقة يجب أن تكون قائمة/);
});

test("F1–F4: الحقول الاختيارية الصحيحة المستخدمة حاليًا لا تُرفض", () => {
  assert.doesNotThrow(() => validateLessonPackages(LESSON_REGISTRY, indexes()));
  const content = asContent(indexes());
  const bank = asBank(indexes());
  const assessment = asAssessment(indexes());
  // حقول اختيارية موجودة فعلًا في المحتوى الحالي وتُقبل كما هي.
  assert.ok(content.solutions.some((solution: any) => typeof solution.law === "string"), "قاعدة اختيارية في حل مصدر");
  assert.ok(content.solutions.some((solution: any) => typeof solution.notes === "string"), "ملاحظات اختيارية في حل مصدر");
  assert.ok(content.solutions.some((solution: any) => Array.isArray(solution.commonMistakes)), "أخطاء شائعة اختيارية");
  assert.ok(bank.exercises.some((exercise: any) => exercise.view.number !== undefined && exercise.view.focusDigit !== undefined), "رقم ورقم مطلوب اختياريان");
  assert.ok(bank.exercises.some((exercise: any) => exercise.view.fields.some((field: any) => Array.isArray(field.choices))), "خيارات حقل اختيارية");
  assert.ok(bank.exercises.some((exercise: any) => exercise.view.fields.some((field: any) => typeof field.max === "number")), "أقصى قيمة اختيارية");
  assert.ok(bank.exercises.some((exercise: any) => typeof exercise.solution.point === "number"), "موضع حل اختياري");
  assert.ok(assessment.questions.some((question: any) => Array.isArray(question.options)), "خيارات سؤال اختيارية");

  // حذف الحقول الاختيارية البحتة يبقى مقبولًا (لا فرض زائد).
  const lean = indexes();
  for (const solution of asContent(lean).solutions) delete solution.law, delete solution.notes, delete solution.commonMistakes;
  for (const exercise of asBank(lean).exercises) delete exercise.solution.point;
  assert.doesNotThrow(() => validateLessonPackages(LESSON_REGISTRY, lean));
});
