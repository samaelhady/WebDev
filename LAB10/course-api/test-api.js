// Sample API test script for the Course Management API (Lab 9)
// Usage: start the server (`npm start`), then run `npm test` in another terminal.

const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

const sampleCourses = [
  {
    title: "Complete Web Development Bootcamp",
    description: "Learn HTML, CSS, JavaScript, Node.js, Express, and MongoDB.",
    instructorName: "Angela Yu",
    price: 49.99,
    category: "Web Development",
  },
  {
    title: "UI/UX Design Fundamentals",
    description: "Master wireframing, prototyping, and visual design in Figma.",
    instructorName: "Daniel Scott",
    price: 39.99,
    category: "Design",
  },
  {
    title: "Digital Marketing Masterclass",
    description: "SEO, social media marketing, and analytics from scratch.",
    instructorName: "Phil Ebiner",
    price: 29.99,
    category: "Marketing",
  },
];

async function request(method, path, body) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (body !== undefined) {
    options.body = JSON.stringify(body);
  }
  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();
  return { status: res.status, data };
}

async function runTests() {
  console.log(`Testing Course Management API at ${BASE_URL}\n`);

  // 1. CREATE courses
  const createdIds = [];
  for (const course of sampleCourses) {
    const res = await request("POST", "/courses", course);
    console.log(`POST /courses -> ${res.status}`, res.data.title, `(enrolledStudents: ${res.data.enrolledStudents})`);
    if (res.status !== 201 || res.data.enrolledStudents !== 0) {
      throw new Error(`Expected 201 with enrolledStudents=0, got ${res.status}`);
    }
    createdIds.push(res.data._id);
  }

  // 2. READ all courses
  const allRes = await request("GET", "/courses");
  console.log(`\nGET /courses -> ${allRes.status} (count: ${allRes.data.length})`);
  if (allRes.status !== 200 || allRes.data.length < sampleCourses.length) {
    throw new Error("Failed to fetch all courses");
  }

  // 3. READ with category filter
  const filteredRes = await request("GET", "/courses?category=Design");
  console.log(`GET /courses?category=Design -> ${filteredRes.status} (count: ${filteredRes.data.length})`);
  if (filteredRes.status !== 200 || filteredRes.data.length === 0) {
    throw new Error("Failed to filter courses by category");
  }

  // 4. READ single course by ID
  const targetId = createdIds[0];
  const oneRes = await request("GET", `/courses/${targetId}`);
  console.log(`\nGET /courses/${targetId} -> ${oneRes.status}`, oneRes.data.title);
  if (oneRes.status !== 200 || oneRes.data._id !== targetId) {
    throw new Error("Failed to fetch single course");
  }

  // 5. UPDATE course by ID
  const updateRes = await request("PUT", `/courses/${targetId}`, {
    price: 59.99,
    enrolledStudents: 120,
  });
  console.log(
    `\nPUT /courses/${targetId} -> ${updateRes.status}`,
    `price=${updateRes.data.price}, enrolledStudents=${updateRes.data.enrolledStudents}`
  );
  if (
    updateRes.status !== 200 ||
    updateRes.data.price !== 59.99 ||
    updateRes.data.enrolledStudents !== 120
  ) {
    throw new Error("Failed to update course");
  }

  // 6. DELETE created sample courses
  for (const id of createdIds) {
    const delRes = await request("DELETE", `/courses/${id}`);
    console.log(`DELETE /courses/${id} -> ${delRes.status}`, delRes.data.message);
    if (delRes.status !== 200) {
      throw new Error(`Failed to delete course ${id}`);
    }
  }

  // 7. Verify 404 after deletion & 400 on invalid ID
  const notFoundRes = await request("GET", `/courses/${targetId}`);
  console.log(`\nGET deleted /courses/${targetId} -> ${notFoundRes.status}`, notFoundRes.data);
  if (notFoundRes.status !== 404) {
    throw new Error("Expected 404 for deleted course");
  }

  const invalidIdRes = await request("GET", "/courses/not-a-valid-id");
  console.log(`GET /courses/not-a-valid-id -> ${invalidIdRes.status}`, invalidIdRes.data);
  if (invalidIdRes.status !== 400) {
    throw new Error("Expected 400 for invalid course ID");
  }

  console.log("\nAll CRUD endpoint tests passed!");
}

runTests().catch((err) => {
  console.error("\nTest failed:", err.message);
  process.exit(1);
});
