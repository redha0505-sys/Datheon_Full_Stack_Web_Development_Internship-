'use strict';
const $=id=>document.getElementById(id);
const GEO='https://geocoding-api.open-meteo.com/v1/search';
const WEATHER='https://api.open-meteo.com/v1/forecast';
const defaultCity={name:'Chennai',admin1:'Tamil Nadu',country:'India',latitude:13.0878,longitude:80.2785};
let unit='C',selectedCity=null,weatherData=null,requestController=null,lastAction=null;
function describeWeather(code,isDay=true) {
  if(!Number.isFinite(code))return ['Unknown conditions','☁️','cloud'];
  if(code===0)return isDay?['Clear sky','☀️','clear']:['Clear night','🌙','night'];
  if(code===1||code===2)return [code===1?'Mainly clear':'Partly cloudy',isDay?'🌤️':'☁️',isDay?'cloud':'night'];
  if(code===3)return ['Overcast','☁️',isDay?'cloud':'night'];
  if([45,48].includes(code))return ['Fog','🌫️','cloud'];
  if([51,53,55,56,57].includes(code))return ['Drizzle','🌦️','rain'];
  if([61,63,65,66,67,80,81,82].includes(code))return ['Rain','🌧️','rain'];
  if([71,73,75,77,85,86].includes(code))return ['Snow','🌨️','snow'];
  if([95,96,99].includes(code))return ['Thunderstorm','⛈️','storm'];
  return ['Variable weather','☁️','cloud'];
}
function temperature(value, scale=unit) {return Number.isFinite(value)?Math.round(scale==='F'?value*9/5+32:value)+'°'+scale:'—';}
function metric(value,suffix,digits=0){return Number.isFinite(value)?value.toFixed(digits)+suffix:'—';}
function placeName(city){return [...new Set([city.name,city.admin1,city.country].filter(Boolean))].join(', ');}
function dateLabel(date,options){return new Intl.DateTimeFormat('en-US',options).format(new Date(date+'T12:00:00'));}
function startRequest(text,action) {
  requestController?.abort();const controller=new AbortController();requestController=controller;lastAction=action;
  $('loading-text').textContent=text;$('loading').hidden=false;$('error').hidden=true;$('results').hidden=true;
  $('search-button').disabled=true;return controller;
}
function finishRequest(controller){
  if(requestController!==controller)return;
  $('loading').hidden=true;$('search-button').disabled=false;requestController=null;
}
function showError(message,controller){
  if(requestController!==controller||controller.signal.aborted)return;
  $('error-message').textContent=message;$('error').hidden=false;
}
async function fetchJson(url,controller){
  const timeout=setTimeout(()=>controller.abort('timeout'),15000);
  try{const response=await fetch(url,{signal:controller.signal});if(!response.ok)throw Error('Weather service returned HTTP '+response.status);const data=await response.json();if(data.error)throw Error('Weather service returned an error');return data;}
  catch(error){if(controller.signal.reason==='timeout')throw Error('The request timed out. Please try again.');throw error;}
  finally{clearTimeout(timeout);}
}
function showRequestError(error,controller){
  if(requestController!==controller)return;
  if(controller.signal.reason==='timeout'){
    $('error-message').textContent='The weather service took too long to respond. Please try again.';$('error').hidden=false;
  }else if(!controller.signal.aborted){showError('Could not connect to the weather service. Check your internet connection and try again.',controller);}
}
async function searchCity(name){
  const query=name.trim();if(query.length<2){$('city').reportValidity();return;}
  const controller=startRequest('Finding matching cities…',()=>searchCity(query));
  try{
    const url=new URL(GEO);url.search=new URLSearchParams({name:query,count:'8',language:'en',format:'json'});
    const response=await fetchJson(url,controller);
    if(controller.signal.aborted||requestController!==controller)return;
    const matches=(response.results||[]).filter(c=>Number.isFinite(c.latitude)&&Number.isFinite(c.longitude));
    if(!matches.length){showError('No cities found for “'+query+'”. Check the spelling or try a nearby city.',controller);return;}
    if(matches.length===1){await loadWeather(matches[0]);return;}
    const list=$('locations');list.replaceChildren();
    for(const city of matches){const button=document.createElement('button');button.type='button';button.textContent=placeName(city);button.addEventListener('click',()=>loadWeather(city));list.append(button);}
    $('results').hidden=false;
  }catch(error){showRequestError(error,controller);}finally{finishRequest(controller);}
}
async function loadWeather(city){
  const controller=startRequest('Loading weather for '+city.name+'…',()=>loadWeather(city));
  try{
    const url=new URL(WEATHER);url.search=new URLSearchParams({
      latitude:String(city.latitude),longitude:String(city.longitude),timezone:'auto',
      current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m',
      daily:'weather_code,temperature_2m_max,temperature_2m_min',forecast_days:'5',temperature_unit:'celsius',wind_speed_unit:'kmh',precipitation_unit:'mm'
    });
    const data=await fetchJson(url,controller);
    if(controller.signal.aborted||requestController!==controller)return;
    if(!data.current||!Array.isArray(data.daily?.time)||data.daily.time.length<5)throw Error('Incomplete weather response');
    if(!Number.isFinite(data.current.temperature_2m)||!data.current.time)throw Error('Missing current weather');
    selectedCity=city;weatherData=data;$('city').value=city.name;renderWeather();
  }catch(error){showRequestError(error,controller);}finally{finishRequest(controller);}
}
function renderWeather(){
  if(!selectedCity||!weatherData)return;const {current:c,daily:d}=weatherData;
  const [label,icon,condition]=describeWeather(c.weather_code,c.is_day===1);
  $('weather-hero').dataset.condition=condition;
  $('location').textContent=placeName(selectedCity);
  $('temp').textContent=temperature(c.temperature_2m);
  $('condition').textContent=label;$('hero-icon').textContent=icon;
  $('feels-like').textContent='Feels like '+temperature(c.apparent_temperature);
  $('local-date').textContent=dateLabel(c.time.split('T')[0],{weekday:'long',month:'long',day:'numeric'});
  $('updated').textContent='Weather time: '+c.time.split('T')[1]+' local';
  $('timezone').textContent=weatherData.timezone_abbreviation||weatherData.timezone||'Local time';
  $('high-low').textContent='Today · High '+temperature(d.temperature_2m_max?.[0])+' / Low '+temperature(d.temperature_2m_min?.[0]);
  $('humidity').textContent=metric(c.relative_humidity_2m,'%');
  $('wind').textContent=metric(c.wind_speed_10m,' km/h',1);
  $('pressure').textContent=metric(c.surface_pressure,' hPa',1);
  $('precip').textContent=metric(c.precipitation,' mm',1);
  const dailyCards=d.time.slice(0,5).map((date,index)=>{
    const [label,icon]=describeWeather(d.weather_code?.[index]);
    const card=document.createElement('article');card.className='day';
    const heading=document.createElement('h3');heading.textContent=index===0?'Today':dateLabel(date,{weekday:'short'});
    const caption=document.createElement('p');caption.className='day-date';caption.textContent=dateLabel(date,{month:'short',day:'numeric'});
    const symbol=document.createElement('span');symbol.className='day-icon';symbol.setAttribute('aria-hidden','true');symbol.textContent=icon;
    const description=document.createElement('p');description.className='day-condition';description.textContent=label;
    const temperatures=document.createElement('div');temperatures.className='day-temperatures';
    const high=document.createElement('span'),low=document.createElement('span');high.textContent=temperature(d.temperature_2m_max?.[index]);low.textContent=temperature(d.temperature_2m_min?.[index]);high.setAttribute('aria-label','High '+high.textContent);low.setAttribute('aria-label','Low '+low.textContent);temperatures.append(high,low);
    card.append(heading,caption,symbol,description,temperatures);return card;
  });
  $('forecast').replaceChildren(...dailyCards);$('dashboard').hidden=false;$('welcome').hidden=true;
}
$('city-form').addEventListener('submit',event=>{event.preventDefault();searchCity($('city').value);});
document.querySelectorAll('[data-city]').forEach(button=>button.addEventListener('click',()=>{$('city').value=button.dataset.city;searchCity(button.dataset.city);}));
$('retry').addEventListener('click',()=>lastAction?.());
$('refresh').addEventListener('click',()=>{if(selectedCity)loadWeather(selectedCity);});
function changeUnit(next){unit=next;$('celsius').setAttribute('aria-pressed',String(unit==='C'));$('fahrenheit').setAttribute('aria-pressed',String(unit==='F'));renderWeather();}
$('celsius').addEventListener('click',()=>changeUnit('C'));$('fahrenheit').addEventListener('click',()=>changeUnit('F'));
loadWeather(defaultCity);
