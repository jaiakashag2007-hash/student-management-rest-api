import fs from "fs";

const file = "./students.json";

export function getStudents() {
    return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function saveStudents(students) {
    fs.writeFileSync(file, JSON.stringify(students, null, 2));
}