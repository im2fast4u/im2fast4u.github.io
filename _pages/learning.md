---
title: "Learning"
permalink: /learning/
layout: single
author_profile: false
---

<style>
.learning-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.learning-card {
  border: 1px solid rgba(127, 127, 127, 0.25);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.learning-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
}

.learning-card h2 {
  margin-top: 0;
}

.learning-button {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.65rem 1.1rem;
  border-radius: 10px;
  text-decoration: none !important;
  font-weight: 600;
  border: 1px solid currentColor;
}

@media (max-width: 800px) {
  .learning-grid {
    grid-template-columns: 1fr;
  }
}
</style>

I enjoy learning about science, mathematics, and technology. Explore the subjects I am studying below.

<div class="learning-grid">

  <div class="learning-card">
    <h2>Physics</h2>
    <p>
      Explore what I am learning about physics, from fundamental concepts
      to more advanced ideas about how the universe works.
    </p>
    <a class="learning-button" href="/physics/">Explore Physics →</a>
  </div>

  <div class="learning-card">
    <h2>Math</h2>
    <p>
      Explore the mathematical concepts I am studying, including topics
      that help me understand science and problem solving.
    </p>
    <a class="learning-button" href="/math/">Explore Math →</a>
  </div>

  <div class="learning-card">
    <h2>Computer Science</h2>
    <p>
      Explore my work in programming, technology, software development,
      and the computer science concepts I am learning.
    </p>
    <a class="learning-button" href="/computer-science/">Explore Computer Science →</a>
  </div>

</div>
