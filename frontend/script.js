const filesCont = document.getElementById("files");

document.addEventListener("DOMContentLoaded", () => {
    fetch("http://localhost:8080/files", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then((res) => res.json())
        .then((files) => {
            files.forEach((file) => {
                const li = document.createElement("li");
                li.textContent = file;
                li.addEventListener("click", () => downloadFile(file));
                li.classList.add(
                    "border",
                    "border-gray-300",
                    "rounded-md",
                    "py-2",
                    "px-4",
                    "mb-2",
                    "hover:bg-gray-100",
                    "hover:cursor-pointer",
                    "text-sm",
                );
                filesCont.appendChild(li);
            });
        })
        .catch((err) => {
            console.error("Error fetching files:", err);
        });
});

async function downloadFile(filename) {
    const res = fetch(`http://localhost:8080/download/${encodeURIComponent(filename)}`, {
        method: "GET",
    });

    const size = (await res).headers.get("Content-Length");
    const reader = (await res).body.getReader();

    let received = 0;
    let chunk = [];

    while (true) {
        const { done, value } = await reader.read();

        if (done) {
            break;
        }

        chunk.push(value);
        received += value.length;

        console.log(
            `Received ${received} of ${size} bytes (${((received / size) * 100).toFixed(2)}%)`,
        );
    }

    const blob = new Blob(chunk);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
}
