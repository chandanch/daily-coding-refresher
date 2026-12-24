window.refreshers = [
  {
    date: "2026-12-24",
    file: "2026-12-24-python-strict-zip.html",
    topic: "Python",
    title: "Catch mismatched lists with zip(strict=True)",
    summary: "Three invoices, two amounts. A regular zip() quietly drops the last invoice. Make the import fail before it writes a single row.",
    minutes: 2,
    tags: ["iterators", "validation", "data imports"],
    preview: {
      name: "invoices.py",
      code: 'ids = ["A", "B", "C"]\namounts = [80, 45]\n\npairs = zip(ids, amounts, strict=True)\nprint(next(pairs))',
      question: "What does this print?",
      options: ["('A', 80)", "ValueError", "None"],
      answer: 0,
      why: "zip() is lazy. It returns the first pair normally. The mismatch only surfaces when you ask for the third pair."
    }
  }
];
