---
title: "Learning"
permalink: /learning/
layout: single
classes: wide
author_profile: false
---

<style>
.prem-learning-intro {
  margin-bottom: 2rem;
  max-width: 850px;
}

.prem-learning-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  width: 100%;
  margin-top: 2rem;
}

.prem-learning-card {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 1.75rem;

  border: 1px solid rgba(127, 127, 127, 0.3);
  border-radius: 16px;

  display: flex;
  flex-direction: column;

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.prem-learning-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.15);
  border-color: #ff006e;
}

.prem-learning-card h2 {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  line-height: 1.2;
}

.prem-learning-card p {
  margin: 0 0 1.5rem 0;
  line-height: 1.6;
  flex-grow: 1;
}

.prem-learning-button {
  display: inline-block;
  align-self: flex-start;

  padding: 0.7rem 1rem;

  border: 1px solid #ff006e;
  border-radius: 10px;

  color: #ff006e !important;
  text-decoration: none !important;
  font-weight: 700;

  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.prem-learning-button:hover {
  background: #ff006e;
  color: #ffffff !important;
  transform: translateY(-1px);
}

/* Tablet */
@media (max-width: 900px) {
  .prem-learning-grid {
    grid-template-columns: 1fr 1fr;
  }
}

/* Phone */
@media (max-width: 650px) {
  .prem-learning-grid {
    grid-template-columns: 1fr;
  }

  .prem-learning-card {
    padding: 1.4rem;
  }
}
</style>

<div class="prem-learning-intro">

I enjoy learning about science, mathematics, and technology. Explore the subjects I am studying below.

</div>

<div class="prem-learning-grid">

<div class="prem-learning-card">

<h2>Physics</h2>

<p>
Explore what I am learning about physics, from fundamental concepts to more advanced ideas about how the universe works.
</p>

<a class="prem-learning-button" href="/physics/">Explore Physics →</a>

</div>

<div class="prem-learning-card">

<h2>Math</h2>

<p>
Explore the mathematical concepts I am studying, including topics that help me understand science and solve problems.
</p>

<a class="prem-learning-button" href="/math/">Explore Math →</a>

</div>

<div class="prem-learning-card">

<h2>Computer Science</h2>

<p>
Explore my work in programming, technology, software development, and the computer science concepts I am learning.
</p>

<a class="prem-learning-button" href="/computer-science/">Explore Computer Science →</a>

</div>

</div>
