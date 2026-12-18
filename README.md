# Ex07 Smiley Drawing using HTML5 Canvas
## Date:19/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

# Drawing Studio - Django Drawing Application

## HTML Canvas Code

```html
{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drawing Studio</title>

    <link rel="stylesheet" href="{% static 'drawing_app/css/style.css' %}">
</head>
<body>

    <main class="app-shell">

        <header class="topbar">
            <div>
                <p class="eyebrow">CREATIVE CANVAS</p>
                <h1>Drawing Studio</h1>
                <p class="subtitle">
                    A simple space to sketch, create and experiment.
                </p>
            </div>

            <button id="downloadBtn" class="download-btn" type="button">
                Download PNG
            </button>
        </header>

        <section class="workspace">

            <aside class="toolbar">
                <div class="toolbar-heading">TOOLS</div>

                <div class="tool-grid">

                    <button class="tool active" data-tool="pencil" type="button">
                        <span>✎</span>
                        <small>Pencil</small>
                    </button>

                    <button class="tool" data-tool="line" type="button">
                        <span>／</span>
                        <small>Line</small>
                    </button>

                    <button class="tool" data-tool="rectangle" type="button">
                        <span>▱</span>
                        <small>Rectangle</small>
                    </button>

                    <button class="tool" data-tool="circle" type="button">
                        <span>◯</span>
                        <small>Circle</small>
                    </button>

                    <button class="tool" data-tool="eraser" type="button">
                        <span>▰</span>
                        <small>Eraser</small>
                    </button>

                </div>

                <div class="control-group">
                    <label for="colorPicker">DRAWING COLOR</label>

                    <div class="color-control">
                        <input type="color" id="colorPicker" value="#3457d5">
                        <span id="colorValue">#3457D5</span>
                    </div>
                </div>

                <div class="control-group">
                    <div class="label-row">
                        <label for="lineWidth">LINE WIDTH</label>
                        <strong id="widthValue">5 px</strong>
                    </div>

                    <input
                        type="range"
                        id="lineWidth"
                        min="1"
                        max="30"
                        value="5"
                    >
                </div>

                <div class="toolbar-actions">
                    <button id="undoBtn" type="button">
                        Undo
                    </button>

                    <button id="clearBtn" type="button">
                        Clear Canvas
                    </button>
                </div>

            </aside>

            <section class="canvas-panel">

                <div class="canvas-heading">
                    <div>YOUR CANVAS</div>
                    <span id="statusText">Ready to create</span>
                </div>

                <div class="canvas-wrap">

                    <canvas
                        id="drawingCanvas"
                        width="1200"
                        height="700">
                    </canvas>

                </div>

                <div class="canvas-footer">
                    <span>HTML Canvas · JavaScript</span>
                    <span>1200 × 700 px</span>
                </div>

            </section>

        </section>

        <footer>
            Made with HTML, CSS, JavaScript and Django
        </footer>

    </main>

    <script src="{% static 'drawing_app/js/drawing.js' %}"></script>

</body>
</html>
```





## OUTPUT
<img width="1885" height="951" alt="Screenshot 2026-12-19 010235" src="https://github.com/user-attachments/assets/84b3f7d6-2004-40e5-81c6-d0aba0bd8f31" />
<img width="1885" height="952" alt="Screenshot 2026-12-19 010301" src="https://github.com/user-attachments/assets/39fd7b1e-8988-49e8-afa1-413a084f149a" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
