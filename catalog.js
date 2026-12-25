window.refreshers = [
  {
    date: "2026-12-25",
    file: "2026-12-25-fastapi-patch-exclude-unset.html",
    topic: "FastAPI",
    title: "Why did PATCH erase the room?",
    summary: "You changed the meeting time and lost the room booking. Keep omitted fields intact while still letting clients clear a value.",
    minutes: 2,
    tags: ["PATCH", "Pydantic", "partial updates"],
    preview: {
      name: "room.py",
      code: 'from pydantic import BaseModel\nclass Edit(BaseModel):\n    room: str | None = None\n\nedit = Edit(room=None)\nprint(edit.model_dump(exclude_unset=True))',
      question: "The default is None. What gets printed?",
      options: ["{}", "{'room': None}", "ValidationError"],
      answer: 1,
      why: "The caller supplied room explicitly. exclude_unset keeps it even when the value matches the default. Edit() would produce {}."
    }
  },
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
