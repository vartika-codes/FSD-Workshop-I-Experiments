const http = require("http");

const PORT = 3000;

let students = [{ id: 1, name: "Aarav", age: 20 }];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (method === "GET" && url === "/students") {
    return sendJSON(res, 200, students);
  }

  if (method === "POST" && url === "/students") {
    try {
      const data = await parseBody(req);
      if (!data.name || typeof data.age !== "number") {
        return sendJSON(res, 400, { error: "Invalid student data. 'name' and numeric 'age' are required." });
      }
      const newStudent = { id: Date.now(), name: data.name, age: data.age };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  if (url.startsWith("/students/")) {
    const id = Number(url.split("/")[2]);
    if (Number.isNaN(id)) {
      return sendJSON(res, 400, { error: "Invalid student ID" });
    }

    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "Student not found" });
    }

    if (method === "PUT") {
      try {
        const data = await parseBody(req);
        if (!data.name && typeof data.age !== "number") {
          return sendJSON(res, 400, { error: "Provide 'name' or numeric 'age' to update." });
        }
        students[index] = {
          ...students[index],
          ...(data.name !== undefined ? { name: data.name } : {}),
          ...(data.age !== undefined ? { age: data.age } : {})
        };
        return sendJSON(res, 200, students[index]);
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    if (method === "DELETE") {
      students.splice(index, 1);
      return sendJSON(res, 200, { message: "Student deleted" });
    }
  }

  return sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
