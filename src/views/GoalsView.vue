<script setup>
import { computed, reactive, ref, watch, onMounted } from 'vue'
import { useGoalsStore } from '../stores/goals.js'
import { message } from 'ant-design-vue'
const store=useGoalsStore()
const now=new Date()
const year=ref(now.getFullYear())
const month=ref(String(now.getMonth()+1).padStart(2,'0'))
const form=reactive({yearGoal:'',monthGoal:''})
const monthKey=computed(()=>`${year.value}-${month.value}`)
const months=Array.from({length:12},(_,i)=>({value:String(i+1).padStart(2,'0'),label:new Date(2026,i,1).toLocaleDateString('en-US',{month:'long'})}))
function fill(){form.yearGoal=store.goals[String(year.value)]||'';form.monthGoal=store.goals[monthKey.value]||''}
watch([year,month],fill)
onMounted(fill)
function save(){store.setGoal(String(year.value),form.yearGoal);store.setGoal(monthKey.value,form.monthGoal);message.success('Goals saved')}
</script>
<template><section class="endterm-content"><div class="endterm-heading"><div><p class="eyebrow">MONTHLY + YEARLY GOALS</p><h1>My Goals</h1><p>Plan your future with a goal for every month and year.</p></div></div>
<a-card><a-form :model="form" layout="vertical" @finish="save">
<div class="form-grid"><a-form-item label="Year"><a-input-number v-model:value="year" :min="2020" :max="2100" style="width:100%" /></a-form-item><a-form-item label="Month"><a-select v-model:value="month" :options="months" /></a-form-item></div>
<a-form-item label="Goal for the year"><a-textarea v-model:value="form.yearGoal" :rows="3" :maxlength="250" show-count placeholder="Finish all semester projects..." /></a-form-item>
<a-form-item label="Goal for this month"><a-textarea v-model:value="form.monthGoal" :rows="3" :maxlength="250" show-count placeholder="Review Vue and deliver the endterm..." /></a-form-item>
<a-button type="primary" html-type="submit">Save goals</a-button></a-form></a-card></section></template>
