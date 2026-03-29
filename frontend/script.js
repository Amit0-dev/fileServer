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
