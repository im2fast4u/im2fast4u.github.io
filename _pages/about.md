---
layout: single
title: "About Me"
permalink: /about/
author_profile: false
classes: wide
---

<style>
.prem-about {
  width: 100%;
  margin: 0 auto;
  line-height: 1.7;
}

.prem-about p {
  margin: 0 0 0.8rem;
}

.prem-about hr {
  border: 0;
  border-top: 1px solid rgba(127, 127, 127, 0.3);
  margin: 1.5rem 0;
}

.prem-about h2 {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 1rem;
  padding: 0;
  border: none;
}

.prem-about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 12px;
  width: 100%;
}

.prem-about-card {
  display: flex;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  padding: 14px;
  border: 1px solid rgba(127, 127, 127, 0.3);
  border-radius: 12px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.prem-about-card:hover {
  border-color: #ff006e;
  transform: translateY(-2px);
}

.prem-about-card-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
  line-height: 1;
}

.prem-about-card-info {
  min-width: 0;
}

.prem-about-card-info h3 {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  margin: 0 0 4px;
  padding: 0;
  border: none;
}

.prem-about-card-info p {
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
  opacity: 0.85;
}

@media (max-width: 600px) {
  .prem-about-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<div class="prem-about">

<p>Hi! I'm <strong>Prem Mehta</strong>.</p>

<p>
I'm a student interested in physics, mathematics,
computer science, and engineering.
</p>

<hr>

<h2>Currently Learning</h2>

<div class="prem-about-grid">

<div class="prem-about-card">
<div class="prem-about-card-icon">⚛️</div>
<div class="prem-about-card-info">
<h3>Physics</h3>
<p>Quantum Mechanics</p>
</div>
</div>

<div class="prem-about-card">
<div class="prem-about-card-icon">∫</div>
<div class="prem-about-card-info">
<h3>Mathematics</h3>
<p>Calculus</p>
</div>
</div>

<div class="prem-about-card">
<div class="prem-about-card-icon">💻</div>
<div class="prem-about-card-info">
<h3>Computer Science</h3>
<p>AI Algorithms &amp; Projects</p>
</div>
</div>

<div class="prem-about-card">
<div class="prem-about-card-icon">📚</div>
<div class="prem-about-card-info">
<h3>Reading</h3>
<p>Sapiens: A Brief History of Humankind</p>
</div>
</div>

</div>

<hr>

<h2>Why I Built This Site</h2>

<p>
I like learning how things work. From understanding the
laws of physics to exploring mathematics and building
software, I use this website to document what I'm learning,
share my projects, and explain interesting ideas in my own words.
</p>

</div>
