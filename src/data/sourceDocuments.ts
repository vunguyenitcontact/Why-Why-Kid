import type { SourceDocument } from "@/types/source";

/**
 * Mock approved source documents for the local source library.
 *
 * Phase 9: no real PDF upload, no remote fetch. These are stand-ins for the
 * curated, parent-approved library that will eventually live in Supabase +
 * vector storage. Children never see these titles directly — only parents do,
 * inside the small references block under each answer.
 */
export const sourceDocuments: SourceDocument[] = [
  {
    id: "doc-science-basics",
    title: "Children's Big Book of Science Basics",
    language: "en",
    sourceType: "book",
    ageRange: { min: 4, max: 10 },
    status: "published",
    fileName: "childrens-big-book-of-science-basics.pdf",
    description:
      "A friendly first science book covering the human body, weather, space, and food.",
    createdAt: "2026-01-15",
  },
  {
    id: "doc-animals-nature",
    title: "Bách Khoa Động Vật & Thiên Nhiên Cho Bé",
    language: "vi",
    sourceType: "encyclopedia",
    ageRange: { min: 5, max: 10 },
    status: "published",
    fileName: "bach-khoa-dong-vat-va-thien-nhien-cho-be.pdf",
    description:
      "Bộ sách bách khoa thân thiện về thế giới động vật và thiên nhiên, dành cho trẻ 5–10 tuổi.",
    createdAt: "2026-02-02",
  },
  {
    id: "doc-feelings-daily",
    title: "Feelings & Everyday Life: A Gentle Guide for Kids",
    language: "en",
    sourceType: "book",
    ageRange: { min: 4, max: 9 },
    status: "published",
    fileName: "feelings-and-everyday-life-a-gentle-guide-for-kids.pdf",
    description:
      "A calm, kid-friendly guide to naming feelings and learning daily habits like sleep, brushing teeth, and eating well.",
    createdAt: "2026-03-10",
  },
];
