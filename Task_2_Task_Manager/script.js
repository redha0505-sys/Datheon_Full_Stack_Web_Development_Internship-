'use strict';
const STORAGE_KEY = 'daylist-redha-tasks-v1';
const $ = id => document.getElementById(id);
const allowedCategories = ['Work','Personal','Study'];
let storageAvailable = true;
function loadFromLocalStorage() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string' && allowedCategories.includes(t.category) && typeof t.completed === 'boolean' && typeof t.due === 'string' && Number.isFinite(t.created));
  } catch (_) { storageAvailable = false; return []; }
}
function saveToLocalStorage() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); storageAvailable = true; }
  catch (_) { storageAvailable = false; }
}
function localDate() {
  const now = new Date();
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
}
function displayDate(value) {
  return new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',year:'numeric'}).format(new Date(value+'T12:00:00'));
}
function getVisibleTasks(items,status,category,search,sort) {
  const query=search.trim().toLowerCase();
  const filtered=items.filter(t => (status==='all'||(status==='active'&&!t.completed)||(status==='completed'&&t.completed)) && (category==='all'||t.category===category) && (!query||[t.title,t.category,t.due].some(v=>v.toLowerCase().includes(query))));
  if(sort==='due') return filtered.sort((a,b)=>(a.due||'9999-12-31').localeCompare(b.due||'9999-12-31')||b.created-a.created);
  if(sort==='alpha') return filtered.sort((a,b)=>a.title.localeCompare(b.title));
  return filtered.sort((a,b)=>b.created-a.created);
}
let tasks = loadFromLocalStorage(), status='all', categoryFilter='all', editingId=null, deletingId=null;
function feedback(message='') {
  $('feedback').textContent = message + (storageAvailable ? '' : ' Browser storage is unavailable; changes may be lost after reload.');
}
function render() {
  const completed=tasks.filter(t=>t.completed).length, active=tasks.length-completed, percentage=tasks.length?Math.round(100*completed/tasks.length):0;
  $('total').textContent=$('nav-all').textContent=tasks.length;
  $('active').textContent=$('nav-active').textContent=active;
  $('completed').textContent=$('nav-completed').textContent=completed;
  $('percent').textContent=percentage+'%'; $('progress').value=percentage;
  const visible=getVisibleTasks(tasks,status,categoryFilter,$('search').value,$('sort').value);
  $('list-title').textContent=({all:'All tasks',active:'Active tasks',completed:'Completed tasks'})[status]+(categoryFilter==='all'?'':' · '+categoryFilter);
  $('list-summary').textContent=visible.length+' '+(visible.length===1?'task':'tasks');
  $('task-list').replaceChildren();
  for(const task of visible) {
    const li=document.createElement('li'); li.className='task-row'+(task.completed?' completed':'');
    const checkbox=document.createElement('input'); checkbox.type='checkbox'; checkbox.className='task-check'; checkbox.checked=task.completed; checkbox.setAttribute('aria-label','Mark '+task.title+' '+(task.completed?'active':'complete'));
    checkbox.addEventListener('change',()=>{task.completed=checkbox.checked;saveToLocalStorage();render();feedback(task.completed?'Task completed.':'Task reopened.'); const next=document.querySelector('[data-task-id="'+CSS.escape(task.id)+'"] .task-check'); (next||$('search')).focus();});
    li.dataset.taskId=task.id;
    const info=document.createElement('div'),title=document.createElement('div'),meta=document.createElement('div'),chip=document.createElement('span'),due=document.createElement('span');
    title.className='task-title';title.textContent=task.title;meta.className='meta';chip.className='chip '+task.category.toLowerCase();chip.textContent=task.category;
    due.className='due';due.textContent=task.due?'Due '+displayDate(task.due):'No due date';
    if(task.due&&task.due<localDate()&&!task.completed){due.classList.add('overdue');due.textContent='Overdue · '+displayDate(task.due);}
    meta.append(chip,due);info.append(title,meta);
    const actions=document.createElement('div');actions.className='task-actions';
    const edit=document.createElement('button');edit.type='button';edit.textContent='Edit';edit.setAttribute('aria-label','Edit '+task.title);edit.addEventListener('click',()=>beginEdit(task.id));
    const del=document.createElement('button');del.type='button';del.className='delete';del.textContent='Delete';del.setAttribute('aria-label','Delete '+task.title);del.addEventListener('click',()=>{deletingId=task.id;$('delete-message').textContent='Remove “'+task.title+'” from your list?';$('confirm-delete').returnValue='cancel';$('confirm-delete').showModal();});
    actions.append(edit,del);li.append(checkbox,info,actions);$('task-list').append(li);
  }
  $('empty').hidden=visible.length>0;
  $('empty-title').textContent=tasks.length?'No matching tasks':'Nothing on your list yet';
  $('empty-copy').textContent=tasks.length?'Try changing the filters or search.':'Add your first task above and start planning your day.';
}
function resetForm(){editingId=null;$('task-form').reset();$('form-heading').textContent='Add a task';$('save-task').textContent='Add task';$('cancel-edit').hidden=true;}
function beginEdit(id){const task=tasks.find(t=>t.id===id);if(!task)return;editingId=id;$('title').value=task.title;$('category').value=task.category;$('due').value=task.due;$('form-heading').textContent='Edit task';$('save-task').textContent='Save changes';$('cancel-edit').hidden=false;$('title').focus();}
$('task-form').addEventListener('submit',event=>{
  event.preventDefault();const title=$('title').value.trim();if(!title){$('title').setCustomValidity('Enter a task name.');$('title').reportValidity();return;}const updated={title,category:$('category').value,due:$('due').value};
  const existing=tasks.find(t=>t.id===editingId);
  if(existing) Object.assign(existing,updated);else tasks.unshift({...updated,id:globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2),completed:false,created:Date.now()});
  saveToLocalStorage();resetForm();render();feedback(existing?'Task updated.':'Task added.');$('title').focus();
});
$('title').addEventListener('input',()=>$('title').setCustomValidity(''));
$('cancel-edit').addEventListener('click',()=>{resetForm();$('title').focus();});
$('new-task').addEventListener('click',()=>{resetForm();$('title').focus();});
$('confirm-delete').addEventListener('close',()=>{if($('confirm-delete').returnValue==='delete'&&deletingId){tasks=tasks.filter(t=>t.id!==deletingId);if(editingId===deletingId)resetForm();saveToLocalStorage();render();feedback('Task deleted.');$('search').focus();}deletingId=null;});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{status=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render();}));
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{categoryFilter=button.dataset.category;document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render();}));
$('search').addEventListener('input',render);$('sort').addEventListener('change',render);
$('today-label').textContent=new Intl.DateTimeFormat(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date());
render();feedback();
