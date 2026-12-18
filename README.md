# Drawing Application (Django)

A browser-based drawing application built with **Django**, **HTML Canvas**, **CSS**, and **JavaScript**.

## Project structure

```text
drawing_application_django/
├── manage.py
├── requirements.txt
├── README.md
├── drawing_project/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── drawing_app/
    ├── __init__.py
    ├── admin.py
    ├── apps.py
    ├── models.py
    ├── tests.py
    ├── urls.py
    ├── views.py
    ├── migrations/
    │   └── __init__.py
    ├── templates/
    │   └── drawing_app/
    │       └── index.html
    └── static/
        └── drawing_app/
            ├── css/
            │   └── style.css
            └── js/
                └── drawing.js
```

## Run in VS Code / terminal

1. Extract the ZIP file.
2. Open the `drawing_application_django` folder in VS Code.
3. Create and activate a virtual environment:

   **Windows**
   ```powershell
   python -m venv venv
   .\venv\Scripts\activate
   ```

   **macOS / Linux**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

4. Install Django:
   ```bash
   pip install -r requirements.txt
   ```
5. Start the development server:
   ```bash
   python manage.py runserver
   ```
6. Open http://127.0.0.1:8000/ in your browser.

## Features

- Canvas drawing area
- Freehand pencil, line, rectangle, and circle tools
- Eraser
- Drawing color picker and line-width control
- Clear canvas
- Undo last completed action
- Download drawing as a PNG image

The drawing is handled in the browser using HTML Canvas and JavaScript. Django serves the page and static files.
