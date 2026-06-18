
export function generateStudentId(existingStudents = []) {
  const existingIds = existingStudents.map((s) => s.id);
  let newId;
  do {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    newId = `HE${randomNum}`;
  } while (existingIds.includes(newId));
  return newId;
}
