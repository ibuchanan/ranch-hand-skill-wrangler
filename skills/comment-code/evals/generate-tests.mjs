import { createTests } from "../../../promptfoo/promptfoo.generate-tests.mjs";

export function createCommentCodeTests() {
  return createTests().filter(
    (test) => test.vars.skill_path === "src/skills/comment-code/SKILL.md",
  );
}
