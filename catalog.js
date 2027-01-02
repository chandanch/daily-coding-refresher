window.refreshers = [
  {
    date: "2027-01-02",
    file: "2027-01-02-react-state-updaters.html",
    topic: "React.js",
    title: "Why does “Add a pair” add only one seat?",
    summary: "A booking button calls addSeat() twice, but the count goes from 2 to 3. Trace both calls and fix the total with a React state updater.",
    minutes: 2,
    tags: ["useState", "updater functions", "batching"],
    preview: {
      name: "App.jsx",
      code: 'const [seats, setSeats] = useState(2);\nfunction addPair() {\n  setSeats(seats + 1);\n  setSeats(n => n + 1);\n  console.log(seats);\n}',
      question: "The first click calls addPair(). What gets logged and what total appears next?",
      options: ["Logs 2, shows 3", "Logs 4, shows 4", "Logs 2, shows 4"],
      answer: 2,
      why: "The click handler still sees 2, so it logs 2. The first call queues 3. The updater receives that 3 and adds 1, so React displays 4."
    }
  },
  {
    date: "2027-01-01",
    file: "2027-01-01-node-duplicate-listeners.html",
    topic: "Node.js",
    title: "One payment, two receipts. Did the event fire twice?",
    summary: "A worker reconnects and starts sending duplicate receipts. Count the listeners on a Node.js EventEmitter and fix the reconnect path.",
    minutes: 2,
    tags: ["EventEmitter", "listeners", "cleanup"],
    preview: {
      name: "ready.cjs",
      code: 'const { EventEmitter } = require("node:events");\nconst bus = new EventEmitter();\nconst ping = () => console.log("ping");\nbus.on("ready", ping).on("ready", ping);\nbus.off("ready", ping);\nbus.emit("ready");',
      question: "After one off() call, what prints?",
      options: ["Nothing", "ping once", "ping twice"],
      answer: 1,
      why: "Each on() adds a registration, even for the same function. off() removes one matching registration, leaving one to print ping."
    }
  },
  {
    date: "2026-12-31",
    file: "2026-12-31-javascript-report-time-zone.html",
    topic: "JavaScript",
    title: "How did a January order land in December’s report?",
    summary: "An order arrives ten minutes into the new year in Bengaluru. JavaScript gives it a December date. Build a daily report key that respects the store’s time zone.",
    minutes: 2,
    tags: ["Date", "Intl", "time zones"],
    preview: {
      name: "midnight.js",
      code: 'const t = new Date("2027-01-01T00:10:00+05:30");\nconst year = new Intl.DateTimeFormat("en-US", {\n  year: "numeric", timeZone: "Asia/Kolkata"\n});\nconsole.log(t.toISOString().slice(0, 4), year.format(t));',
      question: "Do both calls agree on the year? What prints?",
      options: ["2026 2027", "2027 2027", "2026 2026"],
      answer: 0,
      why: "At 00:10 on 1 January in Bengaluru it’s still 18:40 on 31 December in UTC. The ISO string uses UTC and the formatter uses Asia/Kolkata."
    }
  },
  {
    date: "2026-12-30",
    file: "2026-12-30-fastapi-route-order.html",
    topic: "FastAPI",
    title: "Why does FastAPI think “latest” is a year?",
    summary: "GET /reports/latest returns 422 even though the route exists. Swap two handlers and test that both the latest report and yearly reports still work.",
    minutes: 3,
    tags: ["routing", "path parameters", "TestClient"],
    preview: {
      name: "tickets.py",
      code: 'from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\napp = FastAPI()\n@app.get("/tickets/{number}")\ndef ticket(number: int): return number\nprint(TestClient(app).get("/tickets/open").status_code)',
      question: "There’s no dedicated /tickets/open route. Which status code prints?",
      options: ["404", "200", "422"],
      answer: 2,
      why: "The path matches /tickets/{number}. FastAPI then tries to parse open as an integer. Validation fails, so the response is 422."
    }
  },
  {
    date: "2026-12-29",
    file: "2026-12-29-python-removesuffix.html",
    topic: "Python",
    title: "How did two CSV files become one report?",
    summary: "A Python import turns sale.csv and sales.csv into the same dictionary key. Trace the missing letter and keep both reports with removesuffix().",
    minutes: 2,
    tags: ["strings", "removesuffix", "filenames"],
    preview: {
      name: "names.py",
      code: 'name = "docs.csv"\nprint(name.rstrip(".csv"), name.removesuffix(".csv"))',
      question: "Which two names does Python print?",
      options: ["docs docs", "do docs", "doc docs"],
      answer: 1,
      why: "rstrip keeps going past the dot and removes the s and c in docs. removesuffix stops after one exact .csv match."
    }
  },
  {
    date: "2026-12-28",
    file: "2026-12-28-react-conditional-zero.html",
    topic: "React.js",
    title: "Why does the button say Filters0?",
    summary: "Clear the last filter and a stray zero appears. See what React receives from a short-circuit expression and how to hide the count cleanly.",
    minutes: 2,
    tags: ["JSX", "conditional rendering", "short-circuiting"],
    preview: {
      name: "App.jsx",
      code: 'export default function App() {\n  const n = 0;\n  return <p>[{n && "A"}][{n > 0 && "B"}]</p>;\n}',
      question: "What text appears inside the paragraph?",
      options: ["[][]", "[0][0]", "[0][]"],
      answer: 2,
      why: "The first expression returns the number 0, which React displays. The second returns false, which React skips."
    }
  },
  {
    date: "2026-12-27",
    file: "2026-12-27-node-content-length.html",
    topic: "Node.js",
    title: "How did Café make the closing brace disappear?",
    summary: "A JSON response works for Cafe but breaks for Café. Reproduce the missing byte and set Content-Length correctly in Node.js.",
    minutes: 2,
    tags: ["HTTP", "Buffer", "UTF-8"],
    preview: {
      name: "price.js",
      code: 'const price = "₹99";\nconsole.log(price.length, Buffer.byteLength(price));',
      question: "What two numbers does Node.js print?",
      options: ["3 3", "3 5", "5 5"],
      answer: 1,
      why: "The ₹ symbol takes one UTF-16 code unit and three UTF-8 bytes. Each digit adds one to both counts."
    }
  },
  {
    date: "2026-12-26",
    file: "2026-12-26-javascript-array-fill.html",
    topic: "JavaScript",
    title: "Why did one ticket appear in all three columns?",
    summary: "You added T7 to To do. Why is it in Doing and Done too? See how to give each column its own list of tickets.",
    minutes: 2,
    tags: ["arrays", "fill", "object references"],
    preview: {
      name: "columns.js",
      code: 'const cols = Array(3).fill([]);\ncols[1] = [];\ncols[0].push("T7");\nconsole.log(cols.map(c => c.length).join(","));',
      question: "How many tickets are in each column after you add T7?",
      options: ["1,0,0", "1,1,1", "1,0,1"],
      answer: 2,
      why: "The middle column gets a new, empty list. The first and last still share a list, so both show T7."
    }
  },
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
