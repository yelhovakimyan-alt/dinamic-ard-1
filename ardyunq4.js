const http = require("http");
const fs = require("fs");

let names = [];

let books = [];

function hello() {
    console.log("Գրքերի համակարգը աշխատում է");
}

function checkBook(book) {
    return book != "" ? "Գիրքը գրանցված է" : "Սխալ";
}
const server = http.createServer((req, res) => {

    if (req.url == "/") {
        res.end(fs.readFileSync("ardyunq4.html"));
    } else if (req.url == "/books") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(books));
    } else if (req.url == "/add" && req.method == "POST") {
        let body = "";
        req.on("data", data => body += data);
        req.on("end", () => {
            let data = JSON.parse(body);
            if (data.book != "" && data.author != "") {
                names.push(data.book);
                books.push([
                    data.book,
                    data.author
                ]);
                console.log(checkBook(data.book));
            }
            res.end("Ավելացվեց");
        });
    }
});
hello();
server.listen(3000, () => {
    console.log("Սերվերը աշխատում է");
});