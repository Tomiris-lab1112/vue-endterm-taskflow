<template>
  <div class="page-container">
    <div class="eyebrow">ABOUT THE APPLICATION</div>
    <h1>TaskFlow · Vue 3 Endterm Group Project</h1>
    <p class="page-subtitle">
      Task Management System built with Vue 3, Vue Router, Pinia, Axios, and Ant Design Vue.
    </p>

    <section class="panel about-panel">
      <h2>How it works</h2>
      <p>
        Plan weekly schedules across 3+ months, open daily task views, set monthly and yearly goals,
        manage tasks with search/filtering, and test Axios GET/POST API requests under role-based
        authorization.
      </p>
      <div class="tech-grid">
        <div>
          <span>01</span>
          <h3>Vue 3 &amp; Router</h3>
          <p>Composition API, lazy-loaded routes, dynamic day route, and navigation guards.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Pinia Stores</h3>
          <p>Centralized auth, tasks, and goals state with localStorage token persistence.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Ant Design Vue</h3>
          <p>Forms with validation rules, modals, cards, alerts, spinners, and tags.</p>
        </div>
        <div>
          <span>04</span>
          <h3>Axios &amp; Composables</h3>
          <p>Reusable useCalendar, useTaskFilters, and useApiTasks with loading and error states.</p>
        </div>
      </div>
    </section>
  </div>
</template>