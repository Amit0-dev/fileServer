const filesCont = document.getElementById("files");
const form = document.getElementById("upload-form");

document.addEventListener("DOMContentLoaded", () => {
    fetch("http://localhost:8080/files", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then((res) => res.json())
        .then((files) => {
            files.forEach((o) => {
                const fileArr = o.objectList;

                fileArr.forEach((file) => {
                    const li = document.createElement("li");
                    li.textContent = file;

                    li.addEventListener("click", () => {
                        li.appendChild(addProgressBar());
                        downloadFile(file);
                    });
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
            });
        })
        .catch((err) => {
            console.error("Error fetching files:", err);
        });
});

async function downloadFile(filename) {
    console.log(`Downloading file: ${filename}`);
    const res = await fetch(`http://localhost:8080/download/${encodeURIComponent(filename)}`, {
        method: "GET",
    });

    const data = await res.json();
    if (data.error) {
        console.error("Error downloading file:", data.error);
        return;
    }

    // const size = Number(res.headers.get("Content-Length")) || 0;
    // const reader = res.body.getReader();

    // let received = 0;
    // let chunks = [];
    // let progress = 0;

    // while (true) {
    //     const { done, value } = await reader.read();

    //     if (done) {
    //         break;
    //     }

    //     chunks.push(value);
    //     received += value.length;

    //     if (size) {
    //         progress = Math.round((received / size) * 100);
    //         document.getElementById("progress-bar").style.width = `${progress}%`;
    //     }

    //     if (progress >= 100) {
    //         document.getElementById("progress-bar").style.width = `100%`;
    //     }
    // }

    setTimeout(() => {
        try {
            document.getElementById("progress-cont").remove();
        } catch (error) {
            console.error("Error removing progress bar:", error);
        }
    }, 500);

    // const blob = new Blob(chunks);
    // const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = data.url;
    console.log(a)
    a.download = filename;
    a.click();

    // URL.revokeObjectURL(url);
}

function addProgressBar() {
    const progressCont = document.createElement("div");
    progressCont.id = "progress-cont";
    progressCont.classList.add("my-3");

    const progressTrack = document.createElement("div");
    progressTrack.id = "progress-track";
    progressTrack.classList.add("w-full", "h-3", "rounded-md", "bg-neutral-200", "overflow-hidden");

    const progressBar = document.createElement("div");
    progressBar.id = "progress-bar";
    progressBar.classList.add(
        "h-full",
        "rounded-md",
        "bg-green-500",
        "transition-all",
        "duration-300",
    );
    progressBar.style.width = "0%";

    progressTrack.appendChild(progressBar);
    progressCont.appendChild(progressTrack);

    return progressCont;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const xhr = new XMLHttpRequest();
    xhr.timeout = 2000; // 2 seconds

    const file = document.getElementById("file-input").files[0];
    const maxSizeBytes = 4 * 1024 * 1024; // 4 MB in bytes

    if (file.size > maxSizeBytes) {
        document.getElementById("prog-upload").textContent = "File size must be below 4 MB";
        return;
    }

    xhr.upload.addEventListener("loadstart", (event) => {
        document.getElementById("prog-upload").appendChild(addProgressBar());
    });

    xhr.upload.addEventListener("progress", (event) => {
        document.getElementById("progress-bar").style.width = `${
            (event.loaded / event.total) * 100
        }%`;
    });

    xhr.upload.addEventListener("loadend", () => {
        document.getElementById("progress-cont").remove();
    });

    function errorAction() {
        document.getElementById("progress-cont").remove();
    }

    xhr.upload.addEventListener("error", () => errorAction());
    xhr.upload.addEventListener("timeout", () => errorAction());
    xhr.upload.addEventListener("abort", () => errorAction());

    const fileData = new FormData();

    fileData.append("file", file);

    xhr.open("POST", "http://localhost:8080/upload");

    xhr.send(fileData);
});
