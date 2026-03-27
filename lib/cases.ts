import { cache } from "react";
import { promises as fs } from "node:fs";
import path from "node:path";

export interface CaseTimelineEntry {
  label: string;
  date: string;
  detail: string;
}

export interface CaseTerm {
  term: string;
  definition: string;
  caseValue: string;
  note: string;
}

export interface CaseSelfCheckOption {
  value: string;
  label: string;
  feedback: string;
}

export interface CaseSelfCheck {
  question: string;
  options: CaseSelfCheckOption[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  marketSymbol: string;
  decisionType: string;
  publishedAt: string;
  featured: boolean;
  summary: string;
  oneLineLesson: string;
  tags: string[];
  timeline: CaseTimelineEntry[];
  terms: CaseTerm[];
  situation: string[];
  facts: string[];
  interpretation: string[];
  decision: string[];
  risks: string[];
  reflection: string[];
  selfCheck: CaseSelfCheck;
}

const CASE_DIRECTORY = path.join(process.cwd(), "data", "cases");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(
  record: Record<string, unknown>,
  key: string,
  source: string,
): string {
  const value = record[key];

  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${source}: "${key}" must be a non-empty string.`);
  }

  return value;
}

function readBoolean(
  record: Record<string, unknown>,
  key: string,
  source: string,
): boolean {
  const value = record[key];

  if (typeof value !== "boolean") {
    throw new Error(`${source}: "${key}" must be a boolean.`);
  }

  return value;
}

function readStringArray(
  record: Record<string, unknown>,
  key: string,
  source: string,
): string[] {
  const value = record[key];

  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${source}: "${key}" must be a non-empty array.`);
  }

  return value.map((item, index) => {
    if (typeof item !== "string" || item.trim() === "") {
      throw new Error(`${source}: "${key}[${index}]" must be a non-empty string.`);
    }

    return item;
  });
}

function readTimeline(source: string, value: unknown): CaseTimelineEntry[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${source}: "timeline" must be a non-empty array.`);
  }

  return value.map((item, index) => {
    if (!isRecord(item)) {
      throw new Error(`${source}: "timeline[${index}]" must be an object.`);
    }

    return {
      label: readString(item, "label", `${source} timeline[${index}]`),
      date: readString(item, "date", `${source} timeline[${index}]`),
      detail: readString(item, "detail", `${source} timeline[${index}]`),
    };
  });
}

function readTerms(source: string, value: unknown): CaseTerm[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${source}: "terms" must be a non-empty array.`);
  }

  return value.map((item, index) => {
    if (!isRecord(item)) {
      throw new Error(`${source}: "terms[${index}]" must be an object.`);
    }

    return {
      term: readString(item, "term", `${source} terms[${index}]`),
      definition: readString(item, "definition", `${source} terms[${index}]`),
      caseValue: readString(item, "caseValue", `${source} terms[${index}]`),
      note: readString(item, "note", `${source} terms[${index}]`),
    };
  });
}

function readSelfCheck(source: string, value: unknown): CaseSelfCheck {
  if (!isRecord(value)) {
    throw new Error(`${source}: "selfCheck" must be an object.`);
  }

  const options = value.options;

  if (!Array.isArray(options) || options.length < 2) {
    throw new Error(`${source}: "selfCheck.options" must contain at least two options.`);
  }

  return {
    question: readString(value, "question", `${source} selfCheck`),
    options: options.map((item, index) => {
      if (!isRecord(item)) {
        throw new Error(`${source}: "selfCheck.options[${index}]" must be an object.`);
      }

      return {
        value: readString(item, "value", `${source} selfCheck.options[${index}]`),
        label: readString(item, "label", `${source} selfCheck.options[${index}]`),
        feedback: readString(item, "feedback", `${source} selfCheck.options[${index}]`),
      };
    }),
  };
}

function parseCaseStudy(source: string, raw: unknown): CaseStudy {
  if (!isRecord(raw)) {
    throw new Error(`${source}: case JSON must be an object.`);
  }

  return {
    slug: readString(raw, "slug", source),
    title: readString(raw, "title", source),
    company: readString(raw, "company", source),
    marketSymbol: readString(raw, "marketSymbol", source),
    decisionType: readString(raw, "decisionType", source),
    publishedAt: readString(raw, "publishedAt", source),
    featured: readBoolean(raw, "featured", source),
    summary: readString(raw, "summary", source),
    oneLineLesson: readString(raw, "oneLineLesson", source),
    tags: readStringArray(raw, "tags", source),
    timeline: readTimeline(source, raw.timeline),
    terms: readTerms(source, raw.terms),
    situation: readStringArray(raw, "situation", source),
    facts: readStringArray(raw, "facts", source),
    interpretation: readStringArray(raw, "interpretation", source),
    decision: readStringArray(raw, "decision", source),
    risks: readStringArray(raw, "risks", source),
    reflection: readStringArray(raw, "reflection", source),
    selfCheck: readSelfCheck(source, raw.selfCheck),
  };
}

async function readCaseFile(fileName: string): Promise<CaseStudy> {
  const fullPath = path.join(CASE_DIRECTORY, fileName);
  const fileContents = await fs.readFile(fullPath, "utf8");
  const parsed = JSON.parse(fileContents) as unknown;

  return parseCaseStudy(fileName, parsed);
}

export const getAllCaseStudies = cache(async (): Promise<CaseStudy[]> => {
  const files = await fs.readdir(CASE_DIRECTORY);
  const caseFiles = files.filter((file) => file.endsWith(".json")).sort();

  const cases = await Promise.all(caseFiles.map(readCaseFile));

  return cases.sort((left, right) =>
    right.publishedAt.localeCompare(left.publishedAt, "ja"),
  );
});

export const getCaseStudyBySlug = cache(
  async (slug: string): Promise<CaseStudy | undefined> => {
    const cases = await getAllCaseStudies();

    return cases.find((caseStudy) => caseStudy.slug === slug);
  },
);

export async function getFeaturedCaseStudies(limit = 3): Promise<CaseStudy[]> {
  const cases = await getAllCaseStudies();

  return cases.filter((caseStudy) => caseStudy.featured).slice(0, limit);
}

export async function getLatestCaseStudies(limit = 2): Promise<CaseStudy[]> {
  const cases = await getAllCaseStudies();

  return cases.slice(0, limit);
}

export function formatCaseDate(value: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
}
