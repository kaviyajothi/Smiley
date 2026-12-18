const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const lineWidth = document.getElementById("lineWidth");
const widthValue = document.getElementById("widthValue");
const colorValue = document.getElementById("colorValue");
const statusText = document.getElementById("statusText");

let currentTool = "pencil";
let drawing = false;
let startX = 0;
let startY = 0;
let snapshot = null;
let history = [];

ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, canvas.width, canvas.height);

function pointFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: (event.clientX - rect.left) * (canvas.width / rect.width),
        y: (event.clientY - rect.top) * (canvas.height / rect.height)
    };
}

function saveHistory() {
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (history.length > 30) history.shift();
}

function applyStyle() {
    ctx.lineWidth = Number(lineWidth.value);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = currentTool === "eraser" ? "#ffffff" : colorPicker.value;
    ctx.fillStyle = ctx.strokeStyle;
}

function drawShape(x, y) {
    ctx.beginPath();
    if (currentTool === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
    } else if (currentTool === "rectangle") {
        ctx.strokeRect(startX, startY, x - startX, y - startY);
    } else if (currentTool === "circle") {
        const radius = Math.hypot(x - startX, y - startY);
        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
}

document.querySelectorAll(".tool").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tool").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        currentTool = button.dataset.tool;
        statusText.textContent = `${button.querySelector("small").textContent} selected`;
        canvas.style.cursor = currentTool === "eraser" ? "cell" : "crosshair";
    });
});

colorPicker.addEventListener("input", () => {
    colorValue.textContent = colorPicker.value.toUpperCase();
});
lineWidth.addEventListener("input", () => {
    widthValue.textContent = `${lineWidth.value} px`;
});

canvas.addEventListener("pointerdown", event => {
    event.preventDefault();
    const point = pointFromEvent(event);
    drawing = true;
    startX = point.x;
    startY = point.y;
    saveHistory();
    applyStyle();
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    if (currentTool === "pencil" || currentTool === "eraser") {
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
    }
    canvas.setPointerCapture(event.pointerId);
    statusText.textContent = "Drawing…";
});

canvas.addEventListener("pointermove", event => {
    if (!drawing) return;
    const point = pointFromEvent(event);
    applyStyle();
    if (currentTool === "pencil" || currentTool === "eraser") {
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
    } else {
        ctx.putImageData(snapshot, 0, 0);
        drawShape(point.x, point.y);
    }
});

function stopDrawing(event) {
    if (!drawing) return;
    if (currentTool !== "pencil" && currentTool !== "eraser") {
        const point = pointFromEvent(event);
        ctx.putImageData(snapshot, 0, 0);
        applyStyle();
        drawShape(point.x, point.y);
    }
    drawing = false;
    snapshot = null;
    statusText.textContent = "Your drawing is ready";
}
canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("pointerleave", event => {
    if (drawing && !canvas.hasPointerCapture(event.pointerId)) stopDrawing(event);
});

document.getElementById("clearBtn").addEventListener("click", () => {
    saveHistory();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    statusText.textContent = "Canvas cleared";
});

document.getElementById("undoBtn").addEventListener("click", () => {
    const previous = history.pop();
    if (previous) {
        ctx.putImageData(previous, 0, 0);
        statusText.textContent = "Last action undone";
    } else {
        statusText.textContent = "Nothing to undo";
    }
});

document.getElementById("downloadBtn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "my-drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    statusText.textContent = "PNG downloaded";
});
