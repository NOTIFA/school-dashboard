<script setup>
import { computed, ref } from 'vue'

const search = ref('')
const selectedClass = ref('All classes')
const selectedStatus = ref('All statuses')

const students = [
  ['SA', 'Samson Anthony', 'Year 3B', 'Male', 'Present'], ['EA', 'Emmanuel Agba', 'Year 4A', 'Male', 'Absent'],
  ['RR', 'Reuben Robinson', 'Year 2C', 'Male', 'Late'], ['SV', 'Samson Victor', 'Year 5B', 'Male', 'Present'],
  ['SS', 'Sammy Stixx', 'Year 1A', 'Male', 'Present'], ['AB', 'Adaobi Bello', 'Year 6A', 'Female', 'Present'],
  ['JO', 'Joshua Okeke', 'Year 2A', 'Male', 'Absent'], ['CG', 'Chioma Grace', 'Year 1B', 'Female', 'Present'],
  ['DO', 'David Ojo', 'Year 3A', 'Male', 'Present'], ['FA', 'Fatima Abdullahi', 'Year 4B', 'Female', 'Present'],
  ['IK', 'Ifeanyi Kingsley', 'Year 5A', 'Male', 'Late'], ['MO', 'Mary Okafor', 'Year 6B', 'Female', 'Present'],
  ['BA', 'Blessing Adebayo', 'Year 2B', 'Female', 'Present'], ['CH', 'Chinedu Hassan', 'Year 3C', 'Male', 'Absent'],
  ['EO', 'Esther Obi', 'Year 1C', 'Female', 'Present'], ['GA', 'Goodness Adeyemi', 'Year 4A', 'Female', 'Present'],
  ['HN', 'Henry Nwosu', 'Year 5C', 'Male', 'Present'], ['IA', 'Ibrahim Aliyu', 'Year 6A', 'Male', 'Absent'],
  ['JN', 'Joy Nnamdi', 'Year 2A', 'Female', 'Present'], ['KA', 'Kelechi Amaechi', 'Year 3B', 'Female', 'Present'],
  ['LA', 'Lilian Adams', 'Year 4C', 'Female', 'Late'], ['MN', 'Michael Nwankwo', 'Year 1A', 'Male', 'Present'],
  ['NO', 'Naomi Ofor', 'Year 5B', 'Female', 'Present'], ['OP', 'Oluwaseun Peters', 'Year 6B', 'Male', 'Present'],
  ['PA', 'Precious Akin', 'Year 2C', 'Female', 'Absent'], ['RO', 'Ruth Ojo', 'Year 3A', 'Female', 'Present'],
  ['SO', 'Samuel Obi', 'Year 4B', 'Male', 'Present'], ['TA', 'Tosin Adewale', 'Year 5A', 'Female', 'Present'],
  ['UG', 'Uche Godwin', 'Year 6C', 'Male', 'Late'], ['VI', 'Victoria Ike', 'Year 1B', 'Female', 'Present'],
].map(([initials, name, className, gender, status], index) => ({
  id: `GES-${String(index + 1).padStart(3, '0')}`,
  initials, name, className, gender, status,
  guardian: index % 3 === 0 ? 'Parent contact updated' : 'Contact on file',
}))

const classes = ['All classes', ...new Set(students.map(student => student.className))]
const filteredStudents = computed(() => students.filter(student => {
  const term = search.value.trim().toLowerCase()
  const matchesSearch = !term || [student.name, student.id, student.className].some(value => value.toLowerCase().includes(term))
  const matchesClass = selectedClass.value === 'All classes' || student.className === selectedClass.value
  const matchesStatus = selectedStatus.value === 'All statuses' || student.status === selectedStatus.value
  return matchesSearch && matchesClass && matchesStatus
}))

const presentCount = computed(() => students.filter(student => student.status === 'Present').length)
const absentCount = computed(() => students.filter(student => student.status === 'Absent').length)
</script>

<template>
  <main class="student-page">
    <header class="page-header">
      <div>
        <p class="eyebrow">God's-Eye College</p>
        <h1>Students</h1>
        <p class="page-copy">Manage student records and track today’s attendance.</p>
      </div>
      <button class="add-student" type="button">+ Add student</button>
    </header>

    <section class="summary-grid" aria-label="Student summary">
      <article class="summary-card"><span>Total enrolled</span><strong>{{ students.length }}</strong><small>Current school directory</small></article>
      <article class="summary-card present-summary"><span>Present today</span><strong>{{ presentCount }}</strong><small>{{ Math.round((presentCount / students.length) * 100) }}% of listed students</small></article>
      <article class="summary-card absent-summary"><span>Absent today</span><strong>{{ absentCount }}</strong><small>Follow up where needed</small></article>
    </section>

    <section class="directory-card" aria-labelledby="directory-title">
      <div class="directory-header">
        <div>
          <h2 id="directory-title">All students</h2>
          <p>{{ filteredStudents.length }} students shown</p>
        </div>
        <div class="filters">
          <label class="search-field"><span aria-hidden="true">⌕</span><input v-model="search" type="search" placeholder="Search students" /></label>
          <select v-model="selectedClass" aria-label="Filter by class"><option v-for="className in classes" :key="className">{{ className }}</option></select>
          <select v-model="selectedStatus" aria-label="Filter by attendance status"><option>All statuses</option><option>Present</option><option>Absent</option><option>Late</option></select>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Student ID</th><th>Class</th><th>Gender</th><th>Guardian record</th><th>Today</th></tr></thead>
          <tbody>
            <tr v-for="student in filteredStudents" :key="student.id">
              <td><div class="student-cell"><span class="avatar">{{ student.initials }}</span><strong>{{ student.name }}</strong></div></td>
              <td class="muted">{{ student.id }}</td><td>{{ student.className }}</td><td>{{ student.gender }}</td><td class="muted">{{ student.guardian }}</td>
              <td><span class="status" :class="student.status.toLowerCase()">{{ student.status }}</span></td>
            </tr>
            <tr v-if="!filteredStudents.length"><td class="empty-state" colspan="6">No students match these filters.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>
