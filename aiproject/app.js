/* ==========================================================================
   MINIMALIST MULTI-FILE PROGRAM VAULT (WEB DEV MULTI-FILE SUPPORT)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------------
  // 1. DEFAULT MULTI-FILE PROGRAM DATASETS
  // ------------------------------------------------------------------------
  const DEFAULT_SUBJECT_DATA = {
    subject1: [
      {
        id: 'webpy-mf1',
        title: 'Flask MVC Application with SQLite & Jinja2 Templates',
        desc: 'Complete Flask web application with terminal setup commands, SQLAlchemy database model, route handlers, base template, and login form template.',
        output: 'Terminal: pip install flask flask-sqlalchemy\nServer: Running on http://127.0.0.1:5000/\nGET /login => 200 OK (Rendered Jinja2 HTML)',
        files: [
          {
            name: 'terminal_commands.sh',
            language: 'bash',
            code: `# Create virtual environment and install dependencies
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# Install Flask & Extensions
pip install Flask Flask-SQLAlchemy Flask-Login

# Run Flask Development Server
export FLASK_APP=app.py
export FLASK_ENV=development
flask run --port=5000`
          },
          {
            name: 'app.py',
            language: 'python',
            code: `from flask import Flask, render_template, request, redirect, url_for, flash
from models import db, User

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key-12345'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()

@app.route('/')
def index():
    users = User.query.all()
    return render_template('index.html', users=users)

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        user = User.query.filter_by(email=email).first()
        if user and user.password == password:
            flash('Logged in successfully!', 'success')
            return redirect(url_for('index'))
        flash('Invalid email or password.', 'error')
    return render_template('login.html')

if __name__ == '__main__':
    app.run(debug=True)`
          },
          {
            name: 'models.py',
            language: 'python',
            code: `from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    is_active = db.Column(db.Boolean, default=True)

    def __repr__(self):
        return f'<User {self.username}>'`
          },
          {
            name: 'templates/base.html',
            language: 'html',
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{% block title %}Flask App{% endblock %}</title>
  <style>
    body { background: #050505; color: #f3f4f6; font-family: sans-serif; padding: 20px; }
    .container { max-width: 800px; margin: 0 auto; }
    .alert { padding: 10px; border-radius: 6px; margin-bottom: 15px; }
    .alert-success { background: rgba(16,185,129,0.2); color: #34d399; }
    .alert-error { background: rgba(239,68,68,0.2); color: #fca5a5; }
  </style>
</head>
<body>
  <div class="container">
    {% with messages = get_flashed_messages(with_categories=true) %}
      {% if messages %}
        {% for category, message in messages %}
          <div class="alert alert-{{ category }}">{{ message }}</div>
        {% endfor %}
      {% endif %}
    {% endwith %}

    {% block content %}{% endblock %}
  </div>
</body>
</html>`
          },
          {
            name: 'templates/login.html',
            language: 'html',
            code: `{% extends "base.html" %}

{% block title %}User Login{% endblock %}

{% block content %}
  <h2>Login to Account</h2>
  <form method="POST" action="{{ url_for('login') }}">
    <div style="margin-bottom: 12px;">
      <label>Email Address:</label><br>
      <input type="email" name="email" required style="width:100%; padding:8px;">
    </div>
    <div style="margin-bottom: 12px;">
      <label>Password:</label><br>
      <input type="password" name="password" required style="width:100%; padding:8px;">
    </div>
    <button type="submit" style="padding:8px 16px; background:#00f2fe; border:none; font-weight:bold;">Sign In</button>
  </form>
{% endblock %}`
          }
        ]
      },

      {
        id: 'webpy-mf2',
        title: 'Django Blog Project - Models, Views, URLs & HTML Templates',
        desc: 'Complete Django application featuring setup terminal commands, Article database model, Class-Based Views, URL routing, and Jinja2 HTML templates.',
        output: 'Terminal: python manage.py makemigrations\nTerminal: python manage.py migrate\nServer: Django dev server active on http://127.0.0.1:8000/blog/',
        files: [
          {
            name: 'terminal_commands.sh',
            language: 'bash',
            code: `# Create Django Project & App
pip install django
django-admin startproject myblog .
python manage.py startapp blog

# Create & Apply Database Migrations
python manage.py makemigrations blog
python manage.py migrate

# Create Superuser & Run Server
python manage.py createsuperuser
python manage.py runserver 8000`
          },
          {
            name: 'blog/models.py',
            language: 'python',
            code: `from django.db import models
from django.contrib.auth.models import User

class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='blog_posts')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title`
          },
          {
            name: 'blog/views.py',
            language: 'python',
            code: `from django.views.generic import ListView, DetailView
from .models import Post

class PostListView(ListView):
    model = Post
    template_name = 'blog/post_list.html'
    context_object_name = 'posts'
    paginate_by = 5

class PostDetailView(DetailView):
    model = Post
    template_name = 'blog/post_detail.html'
    context_object_name = 'post'`
          },
          {
            name: 'blog/urls.py',
            language: 'python',
            code: `from django.urls import path
from .views import PostListView, PostDetailView

urlpatterns = [
    path('', PostListView.as_view(), name='post-list'),
    path('post/<slug:slug>/', PostDetailView.as_view(), name='post-detail'),
]`
          },
          {
            name: 'templates/blog/post_list.html',
            language: 'html',
            code: `{% extends "base.html" %}

{% block content %}
  <h1>Latest Blog Posts</h1>
  {% for post in posts %}
    <article class="post-card">
      <h2><a href="{% url 'post-detail' post.slug %}">{{ post.title }}</a></h2>
      <p class="meta">By {{ post.author.username }} on {{ post.created_at|date:"F j, Y" }}</p>
      <p>{{ post.content|truncatewords:30 }}</p>
    </article>
  {% empty %}
    <p>No posts published yet.</p>
  {% endfor %}
{% endblock %}`
          },
          {
            name: 'templates/blog/post_detail.html',
            language: 'html',
            code: `{% extends "base.html" %}

{% block content %}
  <article>
    <h1>{{ post.title }}</h1>
    <p class="meta">Published by {{ post.author.username }}</p>
    <div class="post-body">
      {{ post.content|linebreaks }}
    </div>
    <a href="{% url 'post-list' %}">&larr; Back to all posts</a>
  </article>
{% endblock %}`
          }
        ]
      },

      {
        id: 'webpy-mf3',
        title: 'Flask REST API with JWT Authentication & Config',
        desc: 'Modular Flask REST API setup with terminal commands, configuration module, JWT token auth handler, and resource routes.',
        output: 'POST /api/login => {"access_token": "eyJhbG..."}\nGET /api/protected (with Bearer Token) => 200 OK',
        files: [
          {
            name: 'setup_commands.sh',
            language: 'bash',
            code: `# Install Flask RESTful & PyJWT dependencies
pip install flask flask-restful PyJWT werkzeug

# Run API Server
python run.py`
          },
          {
            name: 'config.py',
            language: 'python',
            code: `import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'super-jwt-secret-key-99'
    JWT_EXPIRATION_HOURS = 24
    DEBUG = True`
          },
          {
            name: 'auth.py',
            language: 'python',
            code: `import jwt
import datetime
from functools import wraps
from flask import request, jsonify
from config import Config

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            token = request.headers['Authorization'].split(" ")[1]
        
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
            
        try:
            data = jwt.decode(token, Config.SECRET_KEY, algorithms=["HS256"])
            current_user = data['username']
        except Exception as e:
            return jsonify({'message': 'Token is invalid or expired!'}), 401
            
        return f(current_user, *args, **kwargs)
    return decorated`
          },
          {
            name: 'routes.py',
            language: 'python',
            code: `from flask import Flask, request, jsonify
import jwt, datetime
from config import Config
from auth import token_required

app = Flask(__name__)

@app.route('/api/login', methods=['POST'])
def login():
    auth = request.get_json()
    if auth and auth.get('username') == 'admin' and auth.get('password') == 'secret':
        token = jwt.encode({
            'username': 'admin',
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=Config.JWT_EXPIRATION_HOURS)
        }, Config.SECRET_KEY, algorithm="HS256")
        return jsonify({'token': token})
    return jsonify({'message': 'Could not verify'}), 401

@app.route('/api/protected', methods=['GET'])
@token_required
def protected_route(current_user):
    return jsonify({'message': f'Welcome {current_user}! You accessed protected data.'})`
          }
        ]
      },

      {
        id: 'webpy-mf4',
        title: 'Django User Registration & Authentication System',
        desc: 'Django user signup and login bundle containing terminal commands, Django User Creation Form, custom views, and HTML templates.',
        output: 'Terminal: python manage.py runserver\nURL /register/ renders custom UserCreationForm template.',
        files: [
          {
            name: 'commands.sh',
            language: 'bash',
            code: `# Run Django Server
python manage.py makemigrations
python manage.py migrate
python manage.py runserver`
          },
          {
            name: 'users/forms.py',
            language: 'python',
            code: `from django import forms
from django.contrib.auth.models import User
from django.contrib.auth.forms import UserCreationForm

class UserRegisterForm(UserCreationForm):
    email = forms.EmailField(required=True)

    class Meta:
        model = User
        fields = ['username', 'email']`
          },
          {
            name: 'users/views.py',
            language: 'python',
            code: `from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import UserRegisterForm

def register(request):
    if request.method == 'POST':
        form = UserRegisterForm(request.POST)
        if form.is_valid():
            form.save()
            username = form.cleaned_data.get('username')
            messages.success(request, f'Account created for {username}! You can now login.')
            return redirect('login')
    else:
        form = UserRegisterForm()
    return render(request, 'users/register.html', {'form': form})`
          },
          {
            name: 'templates/users/register.html',
            language: 'html',
            code: `{% extends "base.html" %}

{% block content %}
  <div class="form-card">
    <h2>Create New Account</h2>
    <form method="POST">
      {% csrf_token %}
      {{ form.as_p }}
      <button type="submit" class="btn-submit">Sign Up</button>
    </form>
  </div>
{% endblock %}`
          }
        ]
      }
    ],

    subject2: [
      {
        id: 'dsr-mf1',
        title: 'R Data Science Project - Data Import, dplyr Cleaning & ggplot2 Visualization',
        desc: 'Multi-file R Data Science project containing R terminal package setup commands, data processing R script, and plotting script.',
        output: 'R Console: Successfully cleaned 500 rows and exported scatterplot_output.png',
        files: [
          {
            name: '01_setup_packages.R',
            language: 'r',
            code: `# Install required Data Science packages
install.packages("tidyverse")
install.packages("dplyr")
install.packages("ggplot2")
install.packages("readr")

# Load Libraries
library(dplyr)
library(ggplot2)
cat("Data Science packages loaded successfully.\\n")`
          },
          {
            name: '02_data_cleaning.R',
            language: 'r',
            code: `library(dplyr)

# Load Raw Sensor Data
raw_data <- read.csv("raw_sensor_log.csv", stringsAsFactors = FALSE)

# Clean and Filter NA values
clean_df <- raw_data %>%
  filter(!is.na(temperature) & !is.na(humidity)) %>%
  mutate(temp_celsius = (temperature - 32) * 5 / 9) %>%
  filter(temp_celsius >= 15.0 & temp_celsius <= 45.0)

# Save Processed Dataset
write.csv(clean_df, "clean_sensor_data.csv", row.names = FALSE)
cat("Processed rows:", nrow(clean_df))`
          },
          {
            name: '03_ggplot_visualization.R',
            language: 'r',
            code: `library(ggplot2)

clean_df <- read.csv("clean_sensor_data.csv")

# Create Scatterplot with Smooth Trendline
p <- ggplot(clean_df, aes(x = temp_celsius, y = humidity)) +
  geom_point(color = "#00f2fe", alpha = 0.7, size = 2.5) +
  geom_smooth(method = "lm", color = "#a855f7", fill = "gray30") +
  theme_minimal() +
  labs(
    title = "Temperature vs Humidity Correlation",
    x = "Temperature (°C)",
    y = "Humidity (%)"
  )

# Export High-Res Image
ggsave("correlation_plot.png", plot = p, width = 8, height = 5, dpi = 300)`
          }
        ]
      }
    ],

    subject3: [
      {
        id: 'dip-mf1',
        title: 'Digital Image Processing Pipeline - OpenCV & PIL',
        language: 'python',
        desc: 'Multi-file Digital Image Processing workspace with setup commands, OpenCV edge detection pipeline, and PIL enhancement script.',
        output: 'Terminal: pip install opencv-python pillow matplotlib\nGenerated: edges_canny.png and enhanced_pil.png',
        files: [
          {
            name: 'setup_env.sh',
            language: 'bash',
            code: `# Install Computer Vision Dependencies
pip install opencv-python pillow matplotlib numpy`
          },
          {
            name: '01_opencv_pipeline.py',
            language: 'python',
            code: `import cv2
import numpy as np

# Load Image
img = cv2.imread('input.jpg')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Gaussian Blur & Canny Edge Detection
blurred = cv2.GaussianBlur(gray, (5, 5), 0)
edges = cv2.Canny(blurred, 50, 150)

cv2.imwrite('edges_canny.png', edges)
print("OpenCV Edge Detection Pipeline Complete.")`
          },
          {
            name: '02_pil_enhancements.py',
            language: 'python',
            code: `from PIL import Image, ImageEnhance

im = Image.open('input.jpg')

# Resize & Rotate
transformed = im.resize((500, 500)).rotate(90)

# Enhance Contrast & Brightness
enhancer = ImageEnhance.Contrast(transformed)
enhanced = enhancer.enhance(1.5)

enhanced.save('enhanced_pil.png')
print("PIL Enhancement Pipeline Complete.")`
          }
        ]
      }
    ]
  };

  // ------------------------------------------------------------------------
  // 2. STATE MANAGEMENT
  // ------------------------------------------------------------------------
  let state = {
    data: {},
    activeSubject: 'subject1',
    activeProgramId: null,
    activeFileIndex: 0,
    searchQuery: ''
  };

  // ------------------------------------------------------------------------
  // 3. DOM ELEMENTS
  // ------------------------------------------------------------------------
  const dom = {
    subjectTabs: document.querySelectorAll('.subject-tabs .tab-btn'),
    countSubject1: document.getElementById('countSubject1'),
    countSubject2: document.getElementById('countSubject2'),
    countSubject3: document.getElementById('countSubject3'),

    programSearch: document.getElementById('programSearch'),
    sidebarSubjectTitle: document.getElementById('sidebarSubjectTitle'),
    programListContainer: document.getElementById('programListContainer'),

    activeProgramContainer: document.getElementById('activeProgramContainer'),
    emptyProgramState: document.getElementById('emptyProgramState'),

    progNumberBadge: document.getElementById('progNumberBadge'),
    progTitle: document.getElementById('progTitle'),
    progLangBadge: document.getElementById('progLangBadge'),
    progDesc: document.getElementById('progDesc'),

    fileTabsContainer: document.getElementById('fileTabsContainer'),
    activeFileNameTitle: document.getElementById('activeFileNameTitle'),
    progLineCount: document.getElementById('progLineCount'),
    codeBlock: document.getElementById('codeBlock'),
    outputBlock: document.getElementById('outputBlock'),

    copyActiveFileBtn: document.getElementById('copyActiveFileBtn'),
    copyBtnLabel: document.getElementById('copyBtnLabel'),
    editProgBtn: document.getElementById('editProgBtn'),
    deleteProgBtn: document.getElementById('deleteProgBtn'),
    openAddModalBtn: document.getElementById('openAddModalBtn'),

    // Modal Builder Elements
    programModal: document.getElementById('programModal'),
    modalHeaderTitle: document.getElementById('modalHeaderTitle'),
    programForm: document.getElementById('programForm'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    cancelFormBtn: document.getElementById('cancelFormBtn'),

    formProgId: document.getElementById('formProgId'),
    formSubject: document.getElementById('formSubject'),
    formTitle: document.getElementById('formTitle'),
    formDesc: document.getElementById('formDesc'),
    modalFilesList: document.getElementById('modalFilesList'),
    addFileEntryBtn: document.getElementById('addFileEntryBtn'),
    formOutput: document.getElementById('formOutput'),

    toast: document.getElementById('toast')
  };

  // ------------------------------------------------------------------------
  // 4. INITIALIZATION & LOCAL STORAGE
  // ------------------------------------------------------------------------
  function initData() {
    const saved = localStorage.getItem('nexus_multifile_data');
    if (saved) {
      try {
        state.data = JSON.parse(saved);
      } catch (e) {
        state.data = DEFAULT_SUBJECT_DATA;
      }
    } else {
      state.data = DEFAULT_SUBJECT_DATA;
      saveToStorage();
    }

    renderSubjectView();
    lucide.createIcons();
  }

  function saveToStorage() {
    localStorage.setItem('nexus_multifile_data', JSON.stringify(state.data));
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.remove('hidden');
    setTimeout(() => dom.toast.classList.add('hidden'), 2500);
  }

  // ------------------------------------------------------------------------
  // 5. ROUTING & RENDER ENGINE
  // ------------------------------------------------------------------------
  function switchSubject(subjectKey) {
    state.activeSubject = subjectKey;
    state.activeProgramId = null;
    state.activeFileIndex = 0;
    state.searchQuery = '';
    dom.programSearch.value = '';

    dom.subjectTabs.forEach(btn => {
      if (btn.getAttribute('data-subject') === subjectKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    renderSubjectView();
  }

  function getSubjectTitle(key) {
    if (key === 'subject1') return 'Subject 1: Web Dev (Django/Flask)';
    if (key === 'subject2') return 'Subject 2: Data Science in R';
    return 'Subject 3: Image Processing (Python)';
  }

  function renderSubjectView() {
    dom.countSubject1.textContent = (state.data.subject1 || []).length;
    dom.countSubject2.textContent = (state.data.subject2 || []).length;
    dom.countSubject3.textContent = (state.data.subject3 || []).length;

    dom.sidebarSubjectTitle.textContent = getSubjectTitle(state.activeSubject);

    let list = state.data[state.activeSubject] || [];
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) ||
        (p.desc && p.desc.toLowerCase().includes(q)) ||
        (p.files && p.files.some(f => f.name.toLowerCase().includes(q) || f.code.toLowerCase().includes(q)))
      );
    }

    dom.programListContainer.innerHTML = '';
    if (list.length === 0) {
      dom.programListContainer.innerHTML = `<div style="padding:20px; color:#555560; font-size:12px; text-align:center;">No programs match search query.</div>`;
      dom.activeProgramContainer.classList.add('hidden');
      dom.emptyProgramState.classList.remove('hidden');
      return;
    }

    dom.emptyProgramState.classList.add('hidden');

    if (!state.activeProgramId || !list.some(p => p.id === state.activeProgramId)) {
      state.activeProgramId = list[0].id;
      state.activeFileIndex = 0;
    }

    list.forEach((prog, index) => {
      const numStr = `#${(index + 1).toString().padStart(2, '0')}`;
      const fileCount = prog.files ? prog.files.length : 1;
      const item = document.createElement('div');
      item.className = `program-item ${prog.id === state.activeProgramId ? 'active' : ''}`;
      item.innerHTML = `
        <span class="prog-num">${numStr}</span>
        <div class="prog-item-info">
          <div class="prog-item-title">${escapeHtml(prog.title)}</div>
          <span class="prog-item-lang">${fileCount} file${fileCount === 1 ? '' : 's'} bundle</span>
        </div>
      `;
      item.onclick = () => {
        state.activeProgramId = prog.id;
        state.activeFileIndex = 0;
        renderSubjectView();
      };
      dom.programListContainer.appendChild(item);
    });

    const activeProg = list.find(p => p.id === state.activeProgramId);
    if (activeProg) {
      renderActiveProgram(activeProg, list.findIndex(p => p.id === state.activeProgramId) + 1);
    }
  }

  function renderActiveProgram(prog, displayNum) {
    dom.activeProgramContainer.classList.remove('hidden');
    dom.progNumberBadge.textContent = `#${displayNum.toString().padStart(2, '0')}`;
    dom.progTitle.textContent = prog.title;
    dom.progLangBadge.textContent = `Project (${prog.files ? prog.files.length : 1} Files)`;
    dom.progDesc.textContent = prog.desc || 'No description provided.';
    dom.outputBlock.textContent = prog.output || 'No terminal output recorded.';

    const files = prog.files && prog.files.length > 0 ? prog.files : [{ name: 'main.py', language: 'python', code: prog.code || '' }];

    if (state.activeFileIndex >= files.length) {
      state.activeFileIndex = 0;
    }

    // Render File Tabs
    dom.fileTabsContainer.innerHTML = '';
    files.forEach((file, fIdx) => {
      const tab = document.createElement('button');
      const ext = file.name.split('.').pop().toLowerCase();
      tab.className = `file-tab tab-${ext} ${fIdx === state.activeFileIndex ? 'active' : ''}`;
      
      let iconName = 'file-code';
      if (ext === 'sh' || ext === 'bash') iconName = 'terminal';
      else if (ext === 'py') iconName = 'code-2';
      else if (ext === 'html') iconName = 'globe';
      else if (ext === 'css') iconName = 'palette';
      else if (ext === 'r') iconName = 'bar-chart-2';

      tab.innerHTML = `<i data-lucide="${iconName}"></i> ${escapeHtml(file.name)}`;
      tab.onclick = () => {
        state.activeFileIndex = fIdx;
        renderActiveFile(files[fIdx]);
        renderSubjectView();
      };
      dom.fileTabsContainer.appendChild(tab);
    });

    renderActiveFile(files[state.activeFileIndex]);
    lucide.createIcons();
  }

  function renderActiveFile(file) {
    dom.activeFileNameTitle.innerHTML = `<i data-lucide="file-text"></i> Active File: <strong>${escapeHtml(file.name)}</strong>`;
    
    const lines = file.code ? file.code.split('\n').length : 0;
    dom.progLineCount.textContent = `${lines} line${lines === 1 ? '' : 's'}`;

    dom.codeBlock.className = `language-${file.language || 'python'}`;
    dom.codeBlock.textContent = file.code || '';

    dom.copyBtnLabel.textContent = `Copy ${file.name}`;

    if (window.Prism) {
      Prism.highlightElement(dom.codeBlock);
    }
  }

  // ------------------------------------------------------------------------
  // 6. MULTI-FILE MODAL BUILDER HANDLERS
  // ------------------------------------------------------------------------
  function createModalFileRow(file = { name: '', language: 'python', code: '' }) {
    const row = document.createElement('div');
    row.className = 'modal-file-row';
    row.innerHTML = `
      <div class="file-row-top">
        <input type="text" class="form-control flex-2 file-name-input" placeholder="File Name (e.g. commands.sh, app.py, index.html)" value="${escapeHtml(file.name)}" required>
        <select class="form-control flex-1 file-lang-select">
          <option value="bash" ${file.language === 'bash' ? 'selected' : ''}>Terminal (.sh)</option>
          <option value="python" ${file.language === 'python' ? 'selected' : ''}>Python (.py)</option>
          <option value="html" ${file.language === 'html' ? 'selected' : ''}>HTML (.html)</option>
          <option value="css" ${file.language === 'css' ? 'selected' : ''}>CSS (.css)</option>
          <option value="r" ${file.language === 'r' ? 'selected' : ''}>R (.R)</option>
        </select>
        <button type="button" class="remove-file-btn" title="Remove File">&times;</button>
      </div>
      <textarea class="form-control code-font file-code-input" rows="5" placeholder="File Code Content..." required>${escapeHtml(file.code)}</textarea>
    `;

    row.querySelector('.remove-file-btn').onclick = () => {
      if (dom.modalFilesList.children.length > 1) {
        row.remove();
      } else {
        showToast('At least 1 file is required');
      }
    };

    return row;
  }

  dom.addFileEntryBtn.onclick = () => {
    dom.modalFilesList.appendChild(createModalFileRow());
  };

  dom.openAddModalBtn.onclick = () => {
    dom.programForm.reset();
    dom.formProgId.value = '';
    dom.formSubject.value = state.activeSubject;
    dom.modalHeaderTitle.textContent = 'Add Multi-File Program';
    
    dom.modalFilesList.innerHTML = '';
    dom.modalFilesList.appendChild(createModalFileRow({ name: 'commands.sh', language: 'bash', code: '# Terminal Commands\n' }));
    dom.modalFilesList.appendChild(createModalFileRow({ name: 'app.py', language: 'python', code: '# Python Code\n' }));
    
    dom.programModal.classList.remove('hidden');
  };

  dom.editProgBtn.onclick = () => {
    const list = state.data[state.activeSubject] || [];
    const prog = list.find(p => p.id === state.activeProgramId);
    if (!prog) return;

    dom.formProgId.value = prog.id;
    dom.formSubject.value = state.activeSubject;
    dom.formTitle.value = prog.title;
    dom.formDesc.value = prog.desc || '';
    dom.formOutput.value = prog.output || '';

    dom.modalFilesList.innerHTML = '';
    const files = prog.files && prog.files.length > 0 ? prog.files : [{ name: 'main.py', language: 'python', code: prog.code || '' }];
    files.forEach(f => {
      dom.modalFilesList.appendChild(createModalFileRow(f));
    });

    dom.modalHeaderTitle.textContent = 'Edit Multi-File Program';
    dom.programModal.classList.remove('hidden');
  };

  dom.copyActiveFileBtn.onclick = () => {
    const list = state.data[state.activeSubject] || [];
    const prog = list.find(p => p.id === state.activeProgramId);
    if (prog && prog.files && prog.files[state.activeFileIndex]) {
      const file = prog.files[state.activeFileIndex];
      navigator.clipboard.writeText(file.code).then(() => {
        showToast(`Copied ${file.name} to clipboard!`);
      });
    }
  };

  dom.deleteProgBtn.onclick = () => {
    if (confirm('Delete this multi-file program?')) {
      state.data[state.activeSubject] = (state.data[state.activeSubject] || []).filter(p => p.id !== state.activeProgramId);
      state.activeProgramId = null;
      saveToStorage();
      renderSubjectView();
      showToast('Program deleted');
    }
  };

  dom.closeModalBtn.onclick = () => dom.programModal.classList.add('hidden');
  dom.cancelFormBtn.onclick = () => dom.programModal.classList.add('hidden');

  dom.programForm.onsubmit = (e) => {
    e.preventDefault();
    const progId = dom.formProgId.value;
    const subjectKey = dom.formSubject.value;
    const title = dom.formTitle.value.trim();
    const desc = dom.formDesc.value.trim();
    const output = dom.formOutput.value;

    const fileRows = dom.modalFilesList.querySelectorAll('.modal-file-row');
    const files = [];
    fileRows.forEach(row => {
      const name = row.querySelector('.file-name-input').value.trim();
      const language = row.querySelector('.file-lang-select').value;
      const code = row.querySelector('.file-code-input').value;
      if (name && code) {
        files.push({ name, language, code });
      }
    });

    if (!title || files.length === 0) {
      showToast('Title and at least 1 valid file are required');
      return;
    }

    if (progId) {
      const list = state.data[state.activeSubject] || [];
      const prog = list.find(p => p.id === progId);
      if (prog) {
        prog.title = title;
        prog.desc = desc;
        prog.output = output;
        prog.files = files;
      }
      showToast('Program project bundle updated');
    } else {
      const newProg = {
        id: 'mf-' + Date.now(),
        title,
        desc,
        output,
        files
      };
      if (!state.data[subjectKey]) state.data[subjectKey] = [];
      state.data[subjectKey].push(newProg);
      state.activeSubject = subjectKey;
      state.activeProgramId = newProg.id;
      state.activeFileIndex = 0;
      showToast('New multi-file program added');
    }

    saveToStorage();
    dom.programModal.classList.add('hidden');
    renderSubjectView();
  };

  dom.programSearch.oninput = (e) => {
    state.searchQuery = e.target.value;
    renderSubjectView();
  };

  dom.subjectTabs.forEach(btn => {
    btn.onclick = () => {
      const subject = btn.getAttribute('data-subject');
      switchSubject(subject);
    };
  });

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  initData();
});
